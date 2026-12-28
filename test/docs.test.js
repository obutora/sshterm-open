// The user guides (/desktop/docs, /mobile/docs and the same under /ja): what
// the build refuses, the pages it writes, the digests, and the copy button.

import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GUIDES, SOURCE, docsFiles, pagesOf } from '../build/docs.js';
import { run } from '../public/docs.js';
import { marked, piecesOf, run as runSearch, search, wordsOf } from '../public/docs-search.js';
import { headersFor } from './headers.js';

const SITE = 'https://sshterm.iru-yo.com';
const publicDir = fileURLToPath(new URL('../public', import.meta.url));
const files = docsFiles({ publicDir });
const dirs = [];
after(() => dirs.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** Builds a copy of the sources with [name] rewritten by [edit]. */
function buildWith(name, edit) {
  const source = mkdtempSync(join(tmpdir(), 'sshterm-docs-'));
  dirs.push(source);
  cpSync(SOURCE, source, { recursive: true });
  const file = join(source, name);
  writeFileSync(file, edit(readFileSync(file, 'utf8')));
  return docsFiles({ source, publicDir });
}

const pages = [...files].filter(([path]) => path.endsWith('.html'));

test('the build refuses a page that is missing a digest, or whose link, anchor or image leads nowhere', () => {
  const add = (text) => (page) => page.replace('\n<!-- digest -->\n', `\n${text}\n\n<!-- digest -->\n`);
  assert.throws(() => buildWith('mobile/en/chat.md', (p) => p.split('<!-- digest -->')[0]), /mobile\/en\/chat\.md needs one digest/);
  assert.throws(() => buildWith('desktop/ja/chat.md', add('[x](nowhere)')), /desktop\/ja\/chat\.md links to nowhere/);
  assert.throws(() => buildWith('desktop/ja/chat.md', add('[x](hosts#nowhere)')), /links to hosts#nowhere/);
  // A page of the other guide is not one of this guide's.
  assert.throws(() => buildWith('mobile/ja/chat.md', add('[x](hosts)')), /links to hosts, which does not exist/);
  assert.throws(() => buildWith('desktop/en/chat.md', add('![x](/desktop/img/none.webp "1x1")')), /none\.webp, which does not exist/);
  assert.throws(() => buildWith('desktop/en/chat.md', add('## No anchor')), /"No anchor" names no anchor/);
  assert.throws(() => buildWith('desktop/en/chat.md', add('Run ssh <host> now')), /<host> is HTML/);
  assert.throws(() => buildWith('desktop/en/index.md', (p) => p.replace('title: ', 'name: ')), /does not start with its title/);
});

test('a page with a search title has it in <title> and the link preview, and keeps its short title on the page', () => {
  const built = buildWith('desktop/en/chat.md', (p) => p.replace(/^title: .*\n(search: .*\n)?/m, 'title: Short\nsearch: What people look for\n')).get('desktop/docs/chat.html');
  assert.match(built, /<title>What people look for \| SSH Term Desktop Docs<\/title>/);
  assert.match(built, /<meta property="og:title" content="What people look for \| SSH Term Desktop Docs">/);
  assert.match(built, /<h1>Short<\/h1>/);
  assert.match(built, /aria-current="page">Short<\/a>/);
  const plain = buildWith('desktop/en/chat.md', (p) => p.replace(/^title: .*\n(search: .*\n)?/m, 'title: Short\n')).get('desktop/docs/chat.html');
  assert.match(plain, /<title>Short \| SSH Term Desktop Docs<\/title>/);
});

test('no two pages of a language share a <title>', () => {
  for (const ja of [true, false]) {
    const titles = pages.filter(([path]) => path.startsWith('ja/') === ja).map(([, html]) => html.match(/<title>(.*)<\/title>/)[1]);
    assert.equal(new Set(titles).size, titles.length);
  }
});

test('both languages have the same headings, so a link works in either', () => {
  const ids = (path) => [...files.get(path).matchAll(/<h[23] id="([^"]+)"/g)].map((m) => m[1]);
  for (const app of Object.keys(GUIDES)) {
    for (const page of pagesOf(app)) assert.deepEqual(ids(`ja/${app}/docs/${page}.html`), ids(`${app}/docs/${page}.html`), `${app}: ${page}`);
  }
});

test('the pages run no inline code, and every link to the site leads to a page, a file or an anchor', () => {
  const ids = new Map(pages.map(([path, html]) => [path, [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
  for (const [path, html] of pages) {
    assert.equal(new Set(ids.get(path)).size, ids.get(path).length, `${path} uses an id twice`);
    const image = html.match(/<meta property="og:image" content="([^"]+)">/)[1];
    assert.ok(image.startsWith(`${SITE}/`) && existsSync(join(publicDir, image.slice(SITE.length))), `${path}: ${image}`);
    assert.doesNotMatch(html.replace(/<script type="module" src="\/docs(?:-search)?\.js"><\/script>/g, ''), /<script|<style|\sstyle=|\son\w+=/i, path);
    for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (url.startsWith('https://') && !url.startsWith(`${SITE}/`)) continue;
      const [target, id] = url.replace(SITE, '').split('#');
      const file = target ? target.slice(1) : path.replace(/\.html$/, '');
      const built = [file, `${file}.html`].find((f) => files.has(f));
      // /themes/ is the gallery's build, not this one's.
      assert.ok(built || file === 'themes/' || existsSync(join(publicDir, file)) || existsSync(join(publicDir, `${file}.html`)), `${path}: ${url}`);
      if (id && built) assert.ok(ids.get(built).includes(id), `${path}: ${url}`);
    }
  }
});

test('the guides and the sales pages of the two apps link to one another in the reader\'s language', () => {
  for (const [path, page] of pages) {
    const lang = path.startsWith('ja/') ? 'ja' : 'en';
    const prefix = lang === 'ja' ? '/ja' : '';
    for (const app of ['desktop', 'mobile']) {
      for (const url of [GUIDES[app][lang].home, `${prefix}/${app}/docs`]) assert.ok(page.includes(`<a href="${url}">`), `${path}: ${url}`);
    }
  }
  for (const [file, lang, prefix] of [['desktop.html', 'en', ''], ['ja/desktop.html', 'ja', '/ja']]) {
    const page = readFileSync(join(publicDir, file), 'utf8');
    for (const url of [GUIDES.mobile[lang].home, `${prefix}/mobile/docs`, `${prefix}/desktop/docs`]) assert.ok(page.includes(`<a href="${url}">`), `${file}: ${url}`);
  }
});

test('a contents page links every page with a picture; its video and poster exist and may play there', () => {
  for (const [path, html] of pages.filter(([p]) => p.endsWith('/docs.html'))) {
    const app = path.includes('mobile') ? 'mobile' : 'desktop';
    const cards = [...html.matchAll(/<li><a href="([^"]+)"><span class="docs-shot"><img /g)].map((m) => m[1]);
    assert.deepEqual(cards, pagesOf(app).map((p) => `/${path.replace(/\.html$/, '')}/${p}`), path);
    const [, video, poster] = html.match(/<video src="([^"]+)" poster="([^"]+)"/) ?? [];
    assert.equal(Boolean(video), app === 'mobile', path);
    if (!video) continue;
    for (const file of [video, poster]) assert.ok(existsSync(join(publicDir, file)), `${path}: ${file}`);
    assert.match(headersFor(`/${path.replace(/\.html$/, '')}`).get('content-security-policy'), /^[^,]*media-src 'self'[^,]*$/, path);
  }
});

test('the text to copy is the served Markdown file; the contents page has every page\'s digest', () => {
  const unescape = (s) => s.replace(/&(lt|gt|quot|#x27|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', '#x27': "'", amp: '&' })[e]);
  for (const [app, base] of Object.keys(GUIDES).flatMap((a) => [[a, `${a}/docs`], [a, `ja/${a}/docs`]])) {
    const shown = (path) => unescape(files.get(path).match(/<pre id="digest-text"[^>]*>([\s\S]*?)<\/pre>/)[1]);
    const all = files.get(`${base}/md/all.md`);
    assert.equal(shown(`${base}.html`), all);
    for (const page of pagesOf(app)) {
      const digest = files.get(`${base}/md/${page}.md`);
      assert.equal(shown(`${base}/${page}.html`), digest, page);
      const facts = digest.split('\n').filter((l) => l.startsWith('- '));
      assert.ok(facts.length > 0, page);
      for (const fact of facts) assert.ok(all.includes(fact), `${page}: ${fact}`);
      assert.ok(all.includes(`${SITE}/${base}/${page}\n`), page);
    }
  }
});

test('search engines get the pages, listed in the sitemap; the digests are UTF-8 Markdown and stay out', () => {
  const robots = readFileSync(join(publicDir, 'robots.txt'), 'utf8').split('\n');
  const locs = Object.keys(GUIDES).flatMap((app) => {
    assert.ok(robots.includes(`Sitemap: ${SITE}/${app}/docs/sitemap.xml`), app);
    return [...files.get(`${app}/docs/sitemap.xml`).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  });
  assert.deepEqual(locs.sort(), pages.map(([path]) => `${SITE}/${path.replace(/\.html$/, '')}`).sort());
  for (const loc of locs) assert.equal(headersFor(loc.slice(SITE.length)).has('x-robots-tag'), false, loc);
  for (const path of [...files.keys()].filter((p) => p.endsWith('.md'))) {
    const headers = headersFor(`/${path}`);
    assert.equal(headers.get('x-robots-tag'), 'noindex', path);
    assert.equal(headers.get('content-type'), 'text/markdown; charset=utf-8', path);
  }
});

/** The parts of a page the copy button touches; a click runs the handler. */
function fakePage(writeText) {
  const elements = {
    'digest-copy': { hidden: true, addEventListener: (_, f) => { elements['digest-copy'].click = f; } },
    'digest-text': { textContent: '# 要約' },
    'digest-status': { textContent: '' },
    digest: { open: false },
  };
  let selected = null;
  run({
    document: { documentElement: { lang: 'ja' }, getElementById: (id) => elements[id] },
    navigator: { clipboard: { writeText } },
    getSelection: () => ({ selectAllChildren: (e) => { selected = e; } }),
  });
  return { elements, selected: () => selected };
}

test('the copy button copies the digest; when it cannot, it opens and selects the text', async () => {
  let copied;
  const ok = fakePage(async (text) => { copied = text; });
  assert.equal(ok.elements['digest-copy'].hidden, false);
  await ok.elements['digest-copy'].click();
  assert.equal(copied, '# 要約');
  assert.match(ok.elements['digest-status'].textContent, /^コピーしました/);

  const refused = fakePage(async () => { throw new Error('NotAllowedError'); });
  await refused.elements['digest-copy'].click();
  assert.equal(refused.elements.digest.open, true);
  assert.equal(refused.selected(), refused.elements['digest-text']);
  assert.match(refused.elements['digest-status'].textContent, /^コピーできませんでした/);
});

const indexOf = (path) => JSON.parse(files.get(path).replace(/^export default ([\s\S]*);\n$/, '$1'));

test('the search index covers every page, and each result leads to its section', () => {
  for (const [app, base] of Object.keys(GUIDES).flatMap((a) => [[a, `${a}/docs`], [a, `ja/${a}/docs`]])) {
    const entries = indexOf(`${base}/search.js`);
    for (const page of pagesOf(app)) assert.ok(entries.some((e) => e.url === `/${base}/${page}`), page);
    for (const { url, text } of entries) {
      const [page, id] = url.slice(1).split('#');
      const html = files.get(`${page}.html`);
      assert.ok(html && (!id || html.includes(` id="${id}"`)), url);
      assert.doesNotMatch(text, /<\/?(?:p|td|img|code|a)\b|&(?:lt|gt|amp|quot|#\w+);/, url);
    }
    assert.ok(files.get(`${base}.html`).includes(`data-src="/${base}/search.js"`), base);
  }
});

test('the search needs every word, and does not mind case, width, kana or a missing space', () => {
  const ja = indexOf('ja/mobile/docs/search.js');
  const urls = (query) => search(ja, wordsOf(query)).map((e) => e.url);
  assert.deepEqual(wordsOf('ＳＳＨ鍵　たぶ'), ['ssh', '鍵', 'タブ']);
  assert.match(urls('SSH鍵')[0], /\/keys/);
  assert.deepEqual(urls('ｓｓｈ　鍵'), urls('SSH鍵'));
  assert.deepEqual(urls('たぶ'), urls('タブ'));
  assert.deepEqual(urls('ﾀｰﾐﾅﾙ ﾀﾌﾞ'), urls('ターミナル タブ'));
  assert.ok(urls('通知 届かない').length > 0 && urls('通知 届かない').length < urls('通知').length);
  assert.deepEqual([urls('通知 zzzz'), urls(' ')], [[], []]);
  // What a reader types is text, not a pattern.
  assert.doesNotThrow(() => urls('(*[\\'));
});

test('Japanese words the guide puts another way still find what is close; Latin words must be there', () => {
  const ja = indexOf('ja/mobile/docs/search.js');
  const near = (query) => search(ja, piecesOf(wordsOf(query)), 0.5);
  assert.equal(search(ja, wordsOf('日本語入力')).length, 0);
  assert.match(near('日本語入力')[0].url, /\/typing/);
  assert.deepEqual([near('zzzz'), near('zzzz 日本語入力')], [[], []]);
});

test('a result shows the words where they are in the text', () => {
  assert.deepEqual(marked('SSH の鍵を作る', ['ssh', '鍵']), [['SSH', true], [' の', false], ['鍵', true], ['を作る', false]]);
  assert.deepEqual(marked('日本語を打つ', ['日本', '本語']), [['日本語', true], ['を打つ', false]]);
  const long = marked(`${'a'.repeat(100)}鍵${'b'.repeat(200)}`, ['鍵']);
  assert.deepEqual([long[0], long.at(-1), long.filter((p) => p[1])], [['…', false], ['…', false], [['鍵', true]]]);
});

/** The search box in a page; [load] gives the index. A click on a result is recorded in `opened`. */
function fakeSearch(load) {
  const opened = [];
  const element = () => ({
    children: [], listeners: {}, dataset: {}, hidden: true, textContent: '', value: '',
    append(...nodes) { this.children.push(...nodes); },
    appendChild(node) { this.children.push(node); return node; },
    replaceChildren(...nodes) { this.children = nodes; },
    addEventListener(type, fn) { this.listeners[type] = fn; },
    querySelector() { return this.children[0]?.children[0] ?? null; },
    focus() {},
    click() { opened.push(this.href); },
  });
  const byId = {};
  runSearch({
    document: {
      documentElement: { lang: 'ja' },
      getElementById: (id) => (byId[id] ??= element()),
      createElement: element,
      addEventListener() {},
    },
    load,
  });
  const $ = (name) => byId[`docs-search${name}`];
  const event = { preventDefault() {} };
  return {
    opened,
    form: $(''),
    panel: $('-panel'),
    status: $('-status'),
    type: (value) => { $('-input').value = value; return $('-input').listeners.input(); },
    enter: () => $('').listeners.submit(event),
    escape: () => $('').listeners.keydown({ ...event, key: 'Escape' }),
  };
}

test('Enter opens the first result for what is in the box now, and nothing for an empty box', async () => {
  const box = fakeSearch(async () => [{ url: '/a', title: 'SSH', heading: '', text: '' }, { url: '/b', title: 'タブ', heading: '', text: '' }]);
  assert.equal(box.form.hidden, false);
  await box.type('ssh');
  assert.deepEqual([box.panel.hidden, box.status.textContent], [false, '1 件']);
  await box.type('');
  assert.equal(box.panel.hidden, true);
  await box.enter();
  assert.deepEqual(box.opened, []);
  await box.type('タブ');
  await box.enter();
  assert.deepEqual(box.opened, ['/b']);
});

test('results closed before the index has loaded stay closed; a failure to load it is said', async () => {
  let loaded;
  const box = fakeSearch(() => new Promise((resolve) => { loaded = resolve; }));
  const typed = box.type('ssh');
  box.escape();
  loaded([{ url: '/a', title: 'SSH', heading: '', text: '' }]);
  await typed;
  assert.equal(box.panel.hidden, true);

  const broken = fakeSearch(async () => { throw new Error('offline'); });
  await broken.type('ssh');
  assert.equal(broken.panel.hidden, false);
  assert.match(broken.status.textContent, /^検索を読み込めませんでした/);
});
