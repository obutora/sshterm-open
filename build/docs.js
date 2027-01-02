// The user guides, one per app (GUIDES: SSH Term Desktop and the mobile SSH
// Term): docs/<app>/<lang>/<page>.md becomes, under public/ (English) and
// public/ja/ (Japanese):
//
//   <app>/docs.html            the contents, from index.md
//   <app>/docs/<page>.html     one page per feature or use case
//   <app>/docs/md/<page>.md    the page's digest: compact Markdown to hand to
//                              an AI, also on the page with a copy button
//   <app>/docs/md/all.md       every digest in one file, on the contents page
//   <app>/docs/search.js       the sections' text, for the search box
//                              (public/docs-search.js)
//
// and, once for both languages, <app>/docs/sitemap.xml.
//
// A source file is front matter (title, search, description), the page, a line
// `<!-- digest -->` and the digest. `search` is optional: the page's title in
// search results (<title>), in the words people search with, when the short
// `title` of the heading and the contents does not say what the page answers. Headings from level 2 name their anchor,
// `## Title {#id}`, so both languages share the links. A link to another page
// is `[text](page)` or `[text](page#id)`; an image gives its size as its
// title, `![alt](/desktop/img/x.webp "636x420")`. HTML is refused: write
// `<name>` as code. The build fails, before it writes anything, when a page is
// missing in a language or has no digest, or when a link to another page or an
// image leads nowhere (test/docs.test.js checks the links to the rest of the
// site).

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { SITE } from './gallery.js';
import { Html, escapeHtml, html } from './html.js';

const DIGEST = '\n<!-- digest -->\n';
export const SOURCE = fileURLToPath(new URL('../docs', import.meta.url));

/**
 * The guides by the name of their directory. `sections` holds the pages in
 * reading order; per language, `home` is the app's sales page, `get` the button
 * in the top bar and `image` the picture for link previews (the app's icon when
 * there is none).
 *
 * The contents page opens with `hero` (a picture, or a video with the picture as
 * its poster), then the pages of `start` as numbered steps (`when`: whom a step
 * is for, if not everyone). A page's card there
 * shows the page's first picture, or the one of its pictures `covers` names.
 *
 * `invite` is how the other app's guide points here: a block at the end of its
 * contents page and two links at the foot of every page, to `home` and to this
 * guide.
 */
export const GUIDES = {
  desktop: {
    product: 'SSH Term Desktop',
    start: [{ page: 'getting-started' }, { page: 'hosts' }, { page: 'agents' }],
    covers: {},
    sections: [
      { title: { en: 'Get started', ja: 'はじめる' }, pages: ['getting-started', 'hosts', 'import'] },
      { title: { en: 'Agents', ja: 'agent を見守る・返す' }, pages: ['agents', 'notifications', 'chat', 'limits'] },
      { title: { en: 'Terminals and files', ja: '端末とファイル' }, pages: ['terminal', 'panes', '3d-view', 'filer', 'ports'] },
      { title: { en: 'Hand off work', ja: '作業を任せる' }, pages: ['tasks', 'relay', 'schedules'] },
      { title: { en: 'Use cases', ja: '使いどころ' }, pages: ['claude-code-codex-over-ssh', 'japanese-ime', 'move-claude-code-session'] },
      { title: { en: 'Settings and help', ja: '設定・困ったとき' }, pages: ['appearance', 'shortcuts', 'license', 'network', 'leave', 'troubleshooting'] },
    ],
    en: {
      home: '/desktop',
      get: ['/desktop#price', 'Try free for 14 days'],
      image: ['/desktop/img/og-en.jpg', 'SSH Term Desktop: agents listed by status on the left, a Claude Code chat on the right'],
      hero: { picture: '/desktop/img/docs/panes-split-en.webp', width: 1600, height: 994, label: 'SSH Term Desktop: hosts and agents on the left, a Claude Code conversation and two terminals on the right' },
      invite: { name: 'SSH Term Desktop', title: 'Also on your Mac or PC', lead: 'SSH Term Desktop shows the same hosts and agents in one window on Mac, Windows and Linux. Try it free for 14 days.', see: 'See SSH Term Desktop', docs: 'Docs of SSH Term Desktop' },
      foot: [],
    },
    ja: {
      home: '/ja/desktop',
      get: ['/ja/desktop#price', '14日間 無料'],
      image: ['/desktop/img/og-ja.jpg', 'SSH Term Desktop の画面。左にステータス別の agent の一覧、右に Claude Code のチャット表示'],
      hero: { picture: '/desktop/img/docs/panes-split-ja.webp', width: 1600, height: 994, label: 'SSH Term Desktop の画面。左にホストと agent の一覧、右に Claude Code との会話と 2 つの端末' },
      invite: { name: 'デスクトップ版', title: 'PC で使うなら、デスクトップ版', lead: '同じホストと agent を、Mac・Windows・Linux の 1 つのウィンドウで見守れます。14 日間は無料です。', see: 'デスクトップ版を見る', docs: 'デスクトップ版の使い方' },
      foot: [['https://iru-yo.com/tokushoho/', '特定商取引法に基づく表記']],
    },
  },
  mobile: {
    product: 'SSH Term',
    start: [{ page: 'getting-started' }, { page: 'typing' }, { page: 'kept-shells' }, { page: 'host-setup', when: { en: 'To watch agents', ja: 'agent を見守るなら' } }],
    covers: {
      typing: 'typing-suggestions',
      'kept-shells': 'kept-shells-list',
      ports: 'ports-list',
      chat: 'chat-question',
      usage: 'usage-limits',
      transfer: 'transfer-desktop',
      troubleshooting: 'troubleshooting-missing',
    },
    sections: [
      { title: { en: 'Get started', ja: 'はじめる' }, pages: ['getting-started', 'connections', 'keys'] },
      { title: { en: 'Terminal', ja: '端末' }, pages: ['typing', 'tabs', 'terminal', 'kept-shells', 'ports'] },
      { title: { en: 'Agents', ja: 'agent を見守る・返す' }, pages: ['host-setup', 'agents', 'chat', 'playback', 'notifications', 'host-questions', 'usage'] },
      { title: { en: 'Hand off work', ja: '作業を任せる' }, pages: ['tasks', 'relay', 'schedules'] },
      { title: { en: 'Files, screen and look', ja: 'ファイル・画面・見た目' }, pages: ['filer', 'host-screen', 'appearance', 'wide'] },
      { title: { en: 'Use cases', ja: '使いどころ' }, pages: ['remote-control-or-ssh'] },
      { title: { en: 'Safety and help', ja: '安全・困ったとき' }, pages: ['security', 'network', 'transfer', 'leave', 'troubleshooting'] },
    ],
    en: {
      home: 'https://iru-yo.com/en/ssh-term/',
      get: ['https://iru-yo.com/en/ssh-term/', 'Get the app'],
      hero: { video: '/mobile/video/promo-en.mp4', picture: '/mobile/video/promo-en.webp', width: 1280, height: 720, label: 'SSH Term introduction video', caption: 'SSH Term in 32 seconds (with sound)' },
      invite: { name: 'Mobile app', title: 'Also on your phone', lead: 'SSH Term for iPhone, iPad and Android opens the same hosts and agents, so you can answer them away from your desk.', see: 'See the mobile app', docs: 'Docs of the mobile app' },
      foot: [],
    },
    ja: {
      home: 'https://iru-yo.com/ssh-term/',
      get: ['https://iru-yo.com/ssh-term/', 'アプリを入手'],
      hero: { video: '/mobile/video/promo-ja.mp4', picture: '/mobile/video/promo-ja.webp', width: 1280, height: 720, label: 'SSH Term の紹介動画', caption: '32 秒でわかる SSH Term（音が出ます）' },
      invite: { name: 'スマホ版', title: '外で使うなら、スマホ版', lead: 'iPhone・iPad・Android から同じホストと agent を開けます。席を離れていても、承認や質問に答えられます。', see: 'スマホ版を見る', docs: 'スマホ版の使い方' },
      foot: [],
    },
  },
};

/** The pages of [app] in reading order, without the contents. */
export const pagesOf = (app) => GUIDES[app].sections.flatMap((s) => s.pages);

export const LANGS = {
  en: {
    prefix: '',
    locale: 'en_US',
    suffix: (product) => ` | ${product} Docs`,
    docs: 'Docs',
    contents: 'Contents',
    onPage: 'On this page',
    start: 'New here? Start in this order',
    begin: 'Get started',
    features: 'Find a feature',
    search: 'Search the docs',
    other: 'English',
    previous: 'Previous',
    next: 'Next',
    digestTitle: 'Give this page to an AI',
    digestLead: 'A compact Markdown digest of this page. Copy it into Claude, ChatGPT or another AI to summarize or ask about it.',
    allTitle: 'Give the whole guide to an AI',
    allLead: 'Every feature in one compact Markdown file. Copy it into Claude, ChatGPT or another AI to summarize or ask about it.',
    copy: 'Copy Markdown',
    show: 'Show the Markdown',
    file: 'Open as a file',
    allLink: 'Digest of the whole guide',
    details: 'Details',
    foot: [['/terms', 'Terms of Use'], ['/privacy', 'Privacy Policy'], ['/contact', 'Contact']],
  },
  ja: {
    prefix: '/ja',
    locale: 'ja_JP',
    suffix: (product) => `｜${product} の使い方`,
    docs: '使い方',
    contents: '目次',
    onPage: 'このページの内容',
    start: '初めてなら、この順に',
    begin: '使い始める',
    features: '機能から探す',
    search: '使い方を検索',
    other: '日本語',
    previous: '前',
    next: '次',
    digestTitle: 'このページを AI に渡す',
    digestLead: 'このページの要点だけの Markdown です。Claude や ChatGPT などに貼り付けると、要約や質問にそのまま使えます。',
    allTitle: '全機能をまとめて AI に渡す',
    allLead: '全ページの要点を 1 つにした Markdown です。Claude や ChatGPT などに貼り付けると、要約や質問にそのまま使えます。',
    copy: 'Markdown をコピー',
    show: 'Markdown を表示',
    file: 'ファイルで開く',
    allLink: '全機能の要約',
    details: '詳しく',
    foot: [['/ja/terms', '利用規約'], ['/ja/privacy', 'プライバシーポリシー'], ['/ja/contact', 'お問い合わせ']],
  },
};

const docsBase = (app, lang) => `${LANGS[lang].prefix}/${app}/docs`;
/** The address of [app]'s [page] ('index': the contents) in [lang]. */
const docsUrl = ({ app, lang, page }) => `${docsBase(app, lang)}${page === 'index' ? '' : `/${page}`}`;
const digestUrl = ({ app, lang, page }) => `${docsBase(app, lang)}/md/${page === 'index' ? 'all' : page}.md`;

const searchUrl = ({ app, lang }) => `${docsBase(app, lang)}/search.js`;

function readSource(source, app, lang, page) {
  const name = `${app}/${lang}/${page}.md`;
  const text = readFileSync(join(source, name), 'utf8');
  const parts = text.match(/^---\ntitle: (.+)\n(?:search: (.+)\n)?description: (.+)\n---\n([\s\S]*)$/);
  if (!parts) throw new Error(`docs: ${name} does not start with its title and description`);
  const [body, digest, ...more] = parts[4].split(DIGEST);
  if (!digest?.trim() || more.length) throw new Error(`docs: ${name} needs one digest`);
  if (page === 'index' && parts[2]) throw new Error(`docs: ${name} is titled by its title; it takes no search title`);
  return { app, lang, page, name, title: parts[1], search: parts[2] ?? parts[1], description: parts[3], body, digest: digest.trim() };
}

/** Renders [doc]'s body; gives its headings and the links to other pages to check. */
function render(doc) {
  const headings = [];
  const links = [];
  const images = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = text.match(/ \{#([a-z0-9-]+)\}$/)?.[1];
        if (!id) throw new Error(`docs: ${doc.name}: the heading "${text}" names no anchor`);
        if (headings.some((h) => h.id === id)) throw new Error(`docs: ${doc.name}: #${id} is used twice`);
        const inner = this.parser.parseInline(tokens).replace(/ \{#[a-z0-9-]+\}$/, '');
        headings.push({ id, depth, inner });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, tokens }) {
        let url = href;
        if (!/^(https:\/\/|\/)/.test(href)) {
          const [page, id] = href.split('#');
          links.push({ page: page || doc.page, id });
          url = page ? docsUrl({ ...doc, page }) + (id ? `#${id}` : '') : href;
        }
        return `<a href="${escapeHtml(url)}">${this.parser.parseInline(tokens)}</a>`;
      },
      image({ href, title, text }) {
        const size = title?.match(/^(\d+)x(\d+)$/);
        if (!size) throw new Error(`docs: ${doc.name}: ${href} gives no size`);
        images.push({ src: href, width: size[1], height: size[2] });
        return `<img src="${escapeHtml(href)}" width="${size[1]}" height="${size[2]}" alt="${escapeHtml(text)}" loading="lazy">`;
      },
      html({ text }) {
        throw new Error(`docs: ${doc.name}: ${text.trim()} is HTML; write it as code`);
      },
      table(token) {
        const label = token.header.map((c) => c.text).join(' / ');
        const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>\n`;
        return `<div class="table" role="group" aria-label="${escapeHtml(label)}" tabindex="0"><table>\n<thead>${row(token.header, 'th')}</thead>\n<tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody>\n</table></div>\n`;
      },
    },
  });
  return { ...doc, content: new Html(marked.parse(doc.body)), headings, links, images };
}

/** The digest as it is handed over: what it is about, the facts, where the page is. */
function digestText(doc) {
  const t = LANGS[doc.lang];
  return `# ${GUIDES[doc.app].product}: ${doc.title}\n\n${doc.digest}\n\n${t.details}: ${SITE}${docsUrl(doc)}\n`;
}

function allDigests(docs) {
  const [index, ...pages] = docs;
  const t = LANGS[index.lang];
  return `# ${GUIDES[index.app].product}\n\n${index.digest}\n\n${pages
    .map((d) => `## ${d.title}\n${t.details}: ${SITE}${docsUrl(d)}\n\n${d.digest}\n`).join('\n')}`;
}

function digestBlock(doc, text) {
  const t = LANGS[doc.lang];
  const whole = doc.page === 'index';
  return html`<section class="digest" aria-labelledby="digest-title">
  <div class="digest-head">
    <div>
      <h2 id="digest-title">${whole ? t.allTitle : t.digestTitle}</h2>
      <p>${whole ? t.allLead : t.digestLead}</p>
    </div>
    <button class="btn btn-sm" id="digest-copy" type="button" hidden>${t.copy}</button>
  </div>
  <p class="digest-status" id="digest-status" role="status"></p>
  <details id="digest">
    <summary>${t.show}</summary>
    <pre id="digest-text" role="group" aria-labelledby="digest-title" tabindex="0">${text}</pre>
  </details>
  <p class="digest-links"><a href="${digestUrl(doc)}">${t.file}</a>${whole ? '' : html` <a href="${docsUrl({ ...doc, page: 'index' })}#digest-title">${t.allLink}</a>`}</p>
</section>`;
}

/** The picture of a link preview: the guide's, or a small card with the app's icon. */
function previewImage([src, alt] = []) {
  if (!src) {
    return html`<meta property="og:image" content="${SITE}/icon.png">
<meta name="twitter:card" content="summary">`;
  }
  return html`<meta property="og:image" content="${SITE}${src}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">`;
}

/** Rendered [content] as plain text on one line. */
const plain = (content) => content
  .replace(/<\/?(?:code|a|strong|em|del)\b[^>]*>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(lt|gt|quot|#39|#x27|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", amp: '&' })[e])
  .replace(/\s+/g, ' ').trim();

/** What the search box finds: the opening of each page of [docs] and each of its sections. */
function searchIndex(docs) {
  const entries = docs.filter((d) => d.page !== 'index').flatMap((doc) => {
    const [opening, ...sections] = String(doc.content).split(/(?=<h[2-6] id=)/);
    return [
      { url: docsUrl(doc), title: doc.title, heading: '', text: plain(`${escapeHtml(doc.description)} ${opening}`) },
      ...sections.map((section) => {
        const [, id, heading, text] = section.match(/^<h\d id="([^"]+)">([\s\S]*?)<\/h\d>([\s\S]*)$/);
        return { url: `${docsUrl(doc)}#${id}`, title: doc.title, heading: plain(heading), text: plain(text) };
      }),
    ];
  });
  return `export default ${JSON.stringify(entries)};\n`;
}

/** The search box; public/docs-search.js shows it. `data-src` gets its version from build/stamp.js. */
function searchBox(doc) {
  const t = LANGS[doc.lang];
  return html`<form class="docs-search" id="docs-search" role="search" data-src="${searchUrl(doc)}" hidden>
      <input id="docs-search-input" type="search" placeholder="${t.search}" aria-label="${t.search}" autocomplete="off" enterkeyhint="search">
      <div class="docs-found" id="docs-search-panel" hidden>
        <p id="docs-search-status" role="status"></p>
        <ul id="docs-search-results" role="list"></ul>
      </div>
    </form>`;
}

/** The top of the contents page: what the guide is, and the app at work. */
function heroBlock({ app, lang, title, description }) {
  const { start, [lang]: { hero } } = GUIDES[app];
  const t = LANGS[lang];
  const size = html`width="${hero.width}" height="${hero.height}"`;
  return html`<section class="docs-hero">
      <div>
        <h1>${title}</h1>
        <p class="docs-lead">${description}</p>
        <p class="docs-go"><a class="btn" href="${docsUrl({ app, lang, page: start[0].page })}">${t.begin}</a> <a class="btn btn-light" href="#features">${t.features}</a></p>
      </div>
      <figure>
        ${hero.video
    ? html`<video src="${hero.video}" poster="${hero.picture}" ${size} controls playsinline preload="none" aria-label="${hero.label}"></video>
        <figcaption>${hero.caption}</figcaption>`
    : html`<img src="${hero.picture}" ${size} alt="${hero.label}">`}
      </figure>
    </section>`;
}

/** The app of the other guide. */
const peerOf = (app) => Object.keys(GUIDES).find((a) => a !== app);

/** The end of the contents page: the other app, its sales page and its guide. */
function peerBlock({ app, lang }) {
  const peer = peerOf(app);
  const { home, hero, invite } = GUIDES[peer][lang];
  return html`<section class="docs-peer" aria-labelledby="peer">
      <div>
        <h2 id="peer">${invite.title}</h2>
        <p>${invite.lead}</p>
        <p class="docs-go"><a class="btn" href="${home}">${invite.see}</a> <a class="btn btn-light" href="${docsUrl({ app: peer, lang, page: 'index' })}">${invite.docs}</a></p>
      </div>
      <img src="${hero.picture}" width="${hero.width}" height="${hero.height}" alt="" loading="lazy">
    </section>`;
}

/** The picture on the card of [doc]: its first, or the one GUIDES names. */
function cover(doc) {
  const name = GUIDES[doc.app].covers[doc.page];
  const image = name ? doc.images.find(({ src }) => src.endsWith(`/${name}-${doc.lang}.webp`)) : doc.images[0];
  if (!image) throw new Error(`docs: ${doc.name} has no picture${name ? ` ${name}` : ''} for its card`);
  return html`<span class="docs-shot"><img src="${image.src}" width="${image.width}" height="${image.height}" alt="" loading="lazy"></span>`;
}

function pageHtml(doc, docs) {
  const { app, lang, page } = doc;
  const { product, sections, [lang]: guide } = GUIDES[app];
  const t = LANGS[lang];
  const other = lang === 'en' ? 'ja' : 'en';
  const peer = GUIDES[peerOf(app)][lang];
  const index = page === 'index';
  const byPage = new Map(docs.map((d) => [d.page, d]));
  const title = index ? doc.title : doc.search + t.suffix(product);
  const url = SITE + docsUrl(doc);
  const pages = pagesOf(app);
  const at = pages.indexOf(page);
  const to = (p) => docsUrl({ app, lang, page: p });
  const inLang = (l) => docsUrl({ app, lang: l, page });
  const step = (p, label, rel) => p && html`<a rel="${rel}" href="${to(p)}"><small>${label}</small>${byPage.get(p).title}</a>`;
  const nav = sections.map((s) => html`<p>${s.title[lang]}</p>
<ul>
${s.pages.map((p) => html`<li><a href="${to(p)}"${p === page ? new Html(' aria-current="page"') : ''}>${byPage.get(p).title}</a></li>
`)}</ul>
`);
  const toc = doc.headings.filter((h) => h.depth === 2);

  return html`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${title}</title>
<meta name="description" content="${doc.description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}${inLang('en')}">
<link rel="alternate" hreflang="ja" href="${SITE}${inLang('ja')}">
<link rel="alternate" hreflang="x-default" href="${SITE}${inLang('en')}">
<link rel="alternate" type="text/markdown" href="${digestUrl(doc)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="SSH Term">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${doc.description}">
${previewImage(guide.image)}
<link rel="icon" href="/icon.png">
<link rel="stylesheet" href="/sales.css">
<link rel="stylesheet" href="/docs.css">
<script type="module" src="/docs.js"></script>
<script type="module" src="/docs-search.js"></script>
</head>
<body class="docs-${app}">
<header class="top">
  <div class="wrap">
    <a class="brand" href="${guide.home}"><img src="/desktop/img/app-icon.png" alt="" width="30" height="30">${product}</a>
    <nav>
      <a href="${to('index')}">${t.docs}</a>
      <a class="nav-lang" href="${inLang(other)}" hreflang="${other}" lang="${other}">${LANGS[other].other}</a>
      <a class="btn btn-sm" href="${guide.get[0]}">${guide.get[1]}</a>
    </nav>
  </div>
</header>
${index ? html`<main class="wrap docs-home">
    ${heroBlock(doc)}
    ${searchBox(doc)}
    <section class="docs-start" aria-labelledby="start">
      <h2 id="start">${t.start}</h2>
      <ol role="list">
${GUIDES[app].start.map(({ page: p, when }) => html`        <li><a href="${to(p)}"><span>${when ? html`<small>${when[lang]}</small>` : ''}${byPage.get(p).title}</span></a></li>
`)}      </ol>
    </section>
    ${digestBlock(doc, allDigests(docs))}
    <h2 id="features">${t.features}</h2>
${sections.map((s) => html`    <section class="docs-cards">
      <h3>${s.title[lang]}</h3>
      <ul>
${s.pages.map((p) => html`        <li><a href="${to(p)}">${cover(byPage.get(p))}<b>${byPage.get(p).title}</b>${byPage.get(p).description}</a></li>
`)}      </ul>
    </section>
`)}    <article class="docs-body">
${doc.content}    </article>
    ${peerBlock(doc)}
</main>` : html`<div class="wrap docs">
  <nav class="docs-side" aria-label="${t.contents}">
${nav}  </nav>
  <main class="docs-main">
    ${searchBox(doc)}
    <details class="docs-menu">
      <summary>${t.contents}</summary>
      <nav aria-label="${t.contents}">
${nav}      </nav>
    </details>
    <h1>${doc.title}</h1>
    <p class="docs-lead">${doc.description}</p>
    ${digestBlock(doc, digestText(doc))}
${toc.length > 1 ? html`    <nav class="docs-toc" aria-label="${t.onPage}">
      <p>${t.onPage}</p>
      <ul>
${toc.map((h) => html`        <li><a href="#${h.id}">${new Html(h.inner)}</a></li>
`)}      </ul>
    </nav>
` : ''}    <article class="docs-body">
${doc.content}    </article>
    <nav class="docs-step" aria-label="${t.previous} / ${t.next}">
      ${step(pages[at - 1], t.previous, 'prev')}
      ${step(pages[at + 1], t.next, 'next')}
    </nav>
  </main>
</div>`}
<footer class="foot">
  <div class="wrap">
    <a href="${guide.home}">${product}</a>
${[[peer.home, peer.invite.name], [docsUrl({ app: peerOf(app), lang, page: 'index' }), peer.invite.docs], ...t.foot, ...guide.foot].map(([href, label]) => html`    <a href="${href}">${label}</a>
`)}    <a href="${inLang(other)}" hreflang="${other}" lang="${other}">${LANGS[other].other}</a>
  </div>
</footer>
</body>
</html>
`;
}

/** Every link and image of [docs] (one guide in one language) must lead somewhere. */
function check(docs, publicDir) {
  const ids = new Map(docs.map((d) => [d.page, new Set(d.headings.map((h) => h.id))]));
  for (const doc of docs) {
    for (const { page, id } of doc.links) {
      if (!ids.has(page) || (id && !ids.get(page).has(id))) {
        throw new Error(`docs: ${doc.name} links to ${page}${id ? `#${id}` : ''}, which does not exist`);
      }
    }
    for (const { src } of doc.images) {
      if (!existsSync(join(publicDir, src))) throw new Error(`docs: ${doc.name} shows ${src}, which does not exist`);
    }
  }
}

/**
 * The guides as {path under public/: content}. [dates] (changeDates(), by path
 * from the repository's root) gives the sitemaps' <lastmod>; a page not yet
 * committed has none.
 */
export function docsFiles({ source = SOURCE, publicDir, dates = new Map() }) {
  const files = new Map();
  for (const app of Object.keys(GUIDES)) {
    const urls = [];
    for (const lang of Object.keys(LANGS)) {
      const docs = ['index', ...pagesOf(app)].map((page) => render(readSource(source, app, lang, page)));
      check(docs, publicDir);
      files.set(searchUrl({ app, lang }).slice(1), searchIndex(docs));
      for (const doc of docs) {
        files.set(`${docsUrl(doc).slice(1)}.html`, String(pageHtml(doc, docs)));
        files.set(digestUrl(doc).slice(1), doc.page === 'index' ? allDigests(docs) : digestText(doc));
        const date = dates.get(`docs/${app}/${lang}/${doc.page}.md`);
        urls.push(`  <url><loc>${SITE}${docsUrl(doc)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>\n`);
      }
      const unknown = readdirSync(join(source, app, lang)).filter((f) => !docs.some((d) => `${d.page}.md` === f));
      if (unknown.length) throw new Error(`docs: ${app}/${lang}/${unknown[0]} is not in GUIDES (build/docs.js)`);
    }
    files.set(`${app}/docs/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('')}</urlset>
`);
  }
  return files;
}

/** Writes docsFiles()'s [files], replacing the guides built before. */
export function writeDocs({ files, publicDir, log = console.log }) {
  for (const app of Object.keys(GUIDES)) {
    for (const lang of Object.keys(LANGS)) rmSync(join(publicDir, docsBase(app, lang)), { recursive: true, force: true });
  }
  for (const [path, content] of files) {
    mkdirSync(dirname(join(publicDir, path)), { recursive: true });
    writeFileSync(join(publicDir, path), content);
  }
  for (const app of Object.keys(GUIDES)) log(`The ${app} guide: ${pagesOf(app).length + 1} page(s) in ${Object.keys(LANGS).length} languages.`);
}
