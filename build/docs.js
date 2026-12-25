// The user guide of SSH Term Desktop: docs/desktop/<lang>/<page>.md becomes,
// under public/ (English) and public/ja/ (Japanese):
//
//   desktop/docs.html            the contents, from index.md
//   desktop/docs/<page>.html     one page per feature
//   desktop/docs/md/<page>.md    the page's digest: compact Markdown to hand to
//                                an AI, also on the page with a copy button
//   desktop/docs/md/all.md       every digest in one file, on the contents page
//
// and, once for both, desktop/docs/sitemap.xml.
//
// A source file is front matter (title, description), the page, a line
// `<!-- digest -->` and the digest. Headings from level 2 name their anchor,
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
export const SOURCE = fileURLToPath(new URL('../docs/desktop', import.meta.url));

/** The pages in reading order, by section. */
export const SECTIONS = [
  { title: { en: 'Get started', ja: 'はじめる' }, pages: ['getting-started', 'hosts', 'import'] },
  { title: { en: 'Agents', ja: 'agent を見守る・返す' }, pages: ['agents', 'notifications', 'chat', 'limits'] },
  { title: { en: 'Terminals and files', ja: '端末とファイル' }, pages: ['terminal', 'panes', 'filer', 'ports'] },
  { title: { en: 'Hand off work', ja: '作業を任せる' }, pages: ['tasks', 'relay', 'schedules'] },
  { title: { en: 'Settings and help', ja: '設定・困ったとき' }, pages: ['appearance', 'shortcuts', 'license', 'troubleshooting'] },
];
export const PAGES = SECTIONS.flatMap((s) => s.pages);

export const LANGS = {
  en: {
    base: '/desktop',
    locale: 'en_US',
    suffix: ' | SSH Term Desktop Docs',
    docs: 'Docs',
    contents: 'Contents',
    onPage: 'On this page',
    try: 'Try free for 14 days',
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
    card: 'SSH Term Desktop: agents listed by status on the left, a Claude Code chat on the right',
  },
  ja: {
    base: '/ja/desktop',
    locale: 'ja_JP',
    suffix: '｜SSH Term Desktop の使い方',
    docs: '使い方',
    contents: '目次',
    onPage: 'このページの内容',
    try: '14日間 無料',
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
    foot: [
      ['/ja/terms', '利用規約'], ['/ja/privacy', 'プライバシーポリシー'], ['/ja/contact', 'お問い合わせ'],
      ['https://iru-yo.com/tokushoho/', '特定商取引法に基づく表記'],
    ],
    card: 'SSH Term Desktop の画面。左にステータス別の agent の一覧、右に Claude Code のチャット表示',
  },
};

/** The address of [page] ('index': the contents) in [lang]. */
export const docsUrl = (lang, page) => `${LANGS[lang].base}/docs${page === 'index' ? '' : `/${page}`}`;
const digestUrl = (lang, page) => `${LANGS[lang].base}/docs/md/${page === 'index' ? 'all' : page}.md`;

function readSource(source, lang, page) {
  const name = `${lang}/${page}.md`;
  const text = readFileSync(join(source, name), 'utf8');
  const parts = text.match(/^---\ntitle: (.+)\ndescription: (.+)\n---\n([\s\S]*)$/);
  if (!parts) throw new Error(`docs: ${name} does not start with its title and description`);
  const [body, digest, ...more] = parts[3].split(DIGEST);
  if (!digest?.trim() || more.length) throw new Error(`docs: ${name} needs one digest`);
  return { lang, page, name, title: parts[1], description: parts[2], body, digest: digest.trim() };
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
          url = page ? docsUrl(doc.lang, page) + (id ? `#${id}` : '') : href;
        }
        return `<a href="${escapeHtml(url)}">${this.parser.parseInline(tokens)}</a>`;
      },
      image({ href, title, text }) {
        const size = title?.match(/^(\d+)x(\d+)$/);
        if (!size) throw new Error(`docs: ${doc.name}: ${href} gives no size`);
        images.push(href);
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
  return `# SSH Term Desktop: ${doc.title}\n\n${doc.digest}\n\n${t.details}: ${SITE}${docsUrl(doc.lang, doc.page)}\n`;
}

function allDigests(docs) {
  const [index, ...pages] = docs;
  const t = LANGS[index.lang];
  return `# SSH Term Desktop\n\n${index.digest}\n\n${pages
    .map((d) => `## ${d.title}\n${t.details}: ${SITE}${docsUrl(d.lang, d.page)}\n\n${d.digest}\n`).join('\n')}`;
}

function digestBlock(lang, page, text) {
  const t = LANGS[lang];
  const whole = page === 'index';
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
  <p class="digest-links"><a href="${digestUrl(lang, page)}">${t.file}</a>${whole ? '' : html` <a href="${docsUrl(lang, 'index')}#digest-title">${t.allLink}</a>`}</p>
</section>`;
}

const contents = (lang, current, titles) => SECTIONS.map((s) => html`<p>${s.title[lang]}</p>
<ul>
${s.pages.map((p) => html`<li><a href="${docsUrl(lang, p)}"${p === current ? new Html(' aria-current="page"') : ''}>${titles.get(p)}</a></li>
`)}</ul>
`);

function pageHtml(doc, docs) {
  const { lang, page } = doc;
  const t = LANGS[lang];
  const other = lang === 'en' ? 'ja' : 'en';
  const index = page === 'index';
  const byPage = new Map(docs.map((d) => [d.page, d]));
  const titles = new Map(docs.map((d) => [d.page, d.title]));
  const title = index ? doc.title : doc.title + t.suffix;
  const url = SITE + docsUrl(lang, page);
  const at = PAGES.indexOf(page);
  const step = (p, label, rel) => p && html`<a rel="${rel}" href="${docsUrl(lang, p)}"><small>${label}</small>${titles.get(p)}</a>`;
  const nav = contents(lang, page, titles);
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
<link rel="alternate" hreflang="en" href="${SITE}${docsUrl('en', page)}">
<link rel="alternate" hreflang="ja" href="${SITE}${docsUrl('ja', page)}">
<link rel="alternate" hreflang="x-default" href="${SITE}${docsUrl('en', page)}">
<link rel="alternate" type="text/markdown" href="${digestUrl(lang, page)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="SSH Term">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${doc.description}">
<meta property="og:image" content="${SITE}/desktop/img/og-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t.card}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.png">
<link rel="stylesheet" href="/sales.css">
<link rel="stylesheet" href="/desktop/docs.css">
<script type="module" src="/desktop/docs.js"></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="${t.base}"><img src="/desktop/img/app-icon.png" alt="" width="30" height="30">SSH Term Desktop</a>
    <nav>
      <a href="${docsUrl(lang, 'index')}">${t.docs}</a>
      <a class="nav-lang" href="${docsUrl(other, page)}" hreflang="${other}" lang="${other}">${LANGS[other].other}</a>
      <a class="btn btn-sm" href="${t.base}#price">${t.try}</a>
    </nav>
  </div>
</header>
<div class="wrap docs">
  <nav class="docs-side" aria-label="${t.contents}">
${nav}  </nav>
  <main class="docs-main">
    <details class="docs-menu">
      <summary>${t.contents}</summary>
      <nav aria-label="${t.contents}">
${nav}      </nav>
    </details>
    <h1>${doc.title}</h1>
    <p class="docs-lead">${doc.description}</p>
    ${digestBlock(lang, page, index ? allDigests(docs) : digestText(doc))}
${!index && toc.length > 1 ? html`    <nav class="docs-toc" aria-label="${t.onPage}">
      <p>${t.onPage}</p>
      <ul>
${toc.map((h) => html`        <li><a href="#${h.id}">${new Html(h.inner)}</a></li>
`)}      </ul>
    </nav>
` : ''}    <article class="docs-body">
${doc.content}    </article>
${index ? SECTIONS.map((s) => html`    <section class="docs-cards">
      <h2>${s.title[lang]}</h2>
      <ul>
${s.pages.map((p) => html`        <li><a href="${docsUrl(lang, p)}"><b>${titles.get(p)}</b>${byPage.get(p).description}</a></li>
`)}      </ul>
    </section>
`) : html`    <nav class="docs-step" aria-label="${t.previous} / ${t.next}">
      ${step(PAGES[at - 1], t.previous, 'prev')}
      ${step(PAGES[at + 1], t.next, 'next')}
    </nav>
`}  </main>
</div>
<footer class="foot">
  <div class="wrap">
    <a href="${t.base}">SSH Term Desktop</a>
${t.foot.map(([href, label]) => html`    <a href="${href}">${label}</a>
`)}    <a href="${docsUrl(other, page)}" hreflang="${other}" lang="${other}">${LANGS[other].other}</a>
  </div>
</footer>
</body>
</html>
`;
}

/** Every link and image of [docs] (one language) must lead somewhere. */
function check(docs, publicDir) {
  const ids = new Map(docs.map((d) => [d.page, new Set(d.headings.map((h) => h.id))]));
  for (const doc of docs) {
    for (const { page, id } of doc.links) {
      if (!ids.has(page) || (id && !ids.get(page).has(id))) {
        throw new Error(`docs: ${doc.name} links to ${page}${id ? `#${id}` : ''}, which does not exist`);
      }
    }
    for (const src of doc.images) {
      if (!existsSync(join(publicDir, src))) throw new Error(`docs: ${doc.name} shows ${src}, which does not exist`);
    }
  }
}

/** The guide as {path under public/: content}. */
export function docsFiles({ source = SOURCE, publicDir }) {
  const files = new Map();
  for (const lang of Object.keys(LANGS)) {
    const docs = ['index', ...PAGES].map((page) => render(readSource(source, lang, page)));
    check(docs, publicDir);
    for (const doc of docs) {
      files.set(`${docsUrl(lang, doc.page).slice(1)}.html`, String(pageHtml(doc, docs)));
      files.set(digestUrl(lang, doc.page).slice(1), doc.page === 'index' ? allDigests(docs) : digestText(doc));
    }
    const unknown = readdirSync(join(source, lang)).filter((f) => !docs.some((d) => d.name === `${lang}/${f}`));
    if (unknown.length) throw new Error(`docs: ${lang}/${unknown[0]} is not in SECTIONS (build/docs.js)`);
  }
  const urls = Object.keys(LANGS).flatMap((lang) => ['index', ...PAGES].map((p) => SITE + docsUrl(lang, p)));
  files.set('desktop/docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>\n`).join('')}</urlset>
`);
  return files;
}

/** Writes docsFiles()'s [files], replacing the guide built before. */
export function writeDocs({ files, publicDir, log = console.log }) {
  for (const { base } of Object.values(LANGS)) rmSync(join(publicDir, base, 'docs'), { recursive: true, force: true });
  for (const [path, content] of files) {
    mkdirSync(dirname(join(publicDir, path)), { recursive: true });
    writeFileSync(join(publicDir, path), content);
  }
  log(`The desktop guide: ${PAGES.length + 1} page(s) in ${Object.keys(LANGS).length} languages.`);
}
