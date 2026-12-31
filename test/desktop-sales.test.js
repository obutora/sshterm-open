// The SSH Term Desktop sales page (/desktop, /ja/desktop, /ko/desktop, /zh-tw/desktop): it must work under
// the site's CSP (only local assets, no inline script or style),
// keep the live download and Payment Links of its language, and be findable:
// indexable, canonical, in the sitemap, with a card for link previews.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { headersFor } from './headers.js';

const path = (p) => new URL(`../public/${p}`, import.meta.url);
const read = (p) => readFileSync(path(p), 'utf8');

const DMG = 'https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop.dmg';
const EXE = 'https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-Setup.exe';
const TGZ = 'https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-linux-x86_64.tar.gz';
const PAGES = {
  en: { lang: 'en', file: 'desktop.html', buy: 'https://buy.stripe.com/5kQcMYgbjfLn8us9woffy01?locale=en' },
  ja: { lang: 'ja', file: 'ja/desktop.html', buy: 'https://buy.stripe.com/9B64gs7EN2YBeSQcIAffy02?locale=ja' },
  // Korean and Traditional Chinese buy with the English Payment Link (in USD), the checkout in their language.
  ko: { lang: 'ko', file: 'ko/desktop.html', buy: 'https://buy.stripe.com/5kQcMYgbjfLn8us9woffy01?locale=ko' },
  'zh-Hant': { lang: 'zh-Hant', file: 'zh-tw/desktop.html', buy: 'https://buy.stripe.com/5kQcMYgbjfLn8us9woffy01?locale=zh-TW' },
  enFromMobile: { lang: 'en', file: 'desktop/from-mobile.html', buy: 'https://buy.stripe.com/5kQcMYgbjfLn8us9woffy01?locale=en' },
  jaFromMobile: { lang: 'ja', file: 'ja/desktop/from-mobile.html', buy: 'https://buy.stripe.com/9B64gs7EN2YBeSQcIAffy02?locale=ja' },
};

// The JSON-LD block is data the browser never runs, so the CSP does not apply to it.
const JSON_LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;

test('sales pages only run the local demo module and use no inline code', () => {
  for (const { file } of Object.values(PAGES)) {
    const html = read(file).replace(JSON_LD, '');
    const demo = '<script type="module" src="/desktop/demo.js"></script>';
    const scripts = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(([tag]) => tag);
    assert.deepEqual(scripts, file.endsWith('/from-mobile.html') ? [] : [demo], file);
    assert.doesNotMatch(html.replace(demo, ''), /<script|<style|\sstyle=|\son\w+=/i, file);
    assert.ok(existsSync(path('desktop/demo.js')));
  }
});

// A <source>'s srcset too: the narrow screen's picture and the still shown
// instead of a moving one under prefers-reduced-motion.
test('every image and stylesheet on the sales page is one of the site\'s own files', () => {
  for (const { file } of Object.values(PAGES)) {
    const html = read(file);
    const refs = [...html.matchAll(/<(?:img|link|source)\b[^>]*\s(?:src|href|srcset)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((ref) => !ref.startsWith('https://sshterm.iru-yo.com/'));
    assert.ok(refs.length > 0, file);
    for (const ref of refs) {
      assert.match(ref, /^\//, `${file}: ${ref}`);
      assert.ok(existsSync(path(ref.slice(1))), `${file}: ${ref} is missing`);
    }
  }
});

test('the sales page downloads the Mac DMG, the Windows installer and the Linux archive and buys with the Payment Link of its language', () => {
  for (const { lang, file, buy } of Object.values(PAGES)) {
    const html = read(file);
    assert.match(html, new RegExp(`<html lang="${lang}">`), file);
    assert.ok(html.includes(`href="${DMG}"`), `${file}: download`);
    assert.ok(html.includes(`href="${EXE}"`), `${file}: Windows download`);
    assert.ok(html.includes(`href="${TGZ}"`), `${file}: Linux download`);
    assert.doesNotMatch(html, /is-soon|Coming soon|近日/, `${file}: Windows is no longer coming soon`);
    const buys = [...html.matchAll(/href="(https:\/\/buy\.stripe\.com\/[^"]+)"/g)].map((m) => m[1]);
    assert.ok(buys.length > 0, `${file}: buy`);
    for (const link of buys) assert.equal(link.replaceAll('&amp;', '&'), buy, file);
  }
});

// A Windows or Linux visitor must never meet a download button that only fits a Mac.
test('every Mac download button on the sales page has a Windows and a Linux one beside it', () => {
  for (const { file } of Object.values(PAGES)) {
    const html = read(file);
    const mac = html.split(`<a class="btn btn-primary" href="${DMG}">`).length - 1;
    const windows = html.split(`<a class="btn btn-primary" href="${EXE}">`).length - 1;
    assert.ok(mac > 0, file);
    assert.equal(windows, mac, file);
    assert.equal(html.split(`<a class="btn btn-primary" href="${TGZ}">`).length - 1, mac, file);
    assert.ok(!html.includes(`<a class="btn btn-sm" href="${DMG}"`), `${file}: the header button downloads the DMG`);
  }
});

// Pasted into a terminal, every line must be one whole command: no line
// continuation, no command split over two lines.
test('the sales page gives the Linux install as one command per line', () => {
  const steps = [
    'mkdir -p ~/.local/share',
    `curl -fsSL -o /tmp/sshterm.tar.gz ${TGZ}`,
    'tar -xzf /tmp/sshterm.tar.gz -C ~/.local/share',
    '~/.local/share/sshterm-desktop/sshterm-desktop',
  ];
  for (const { file } of Object.values(PAGES)) {
    const html = read(file);
    assert.match(html, /<details id="linux">/, file);
    assert.deepEqual([...html.matchAll(/<pre>([^<]*)<\/pre>/g)].map((m) => m[1].split('\n')), [steps], file);
  }
});

test('every in-page anchor on the sales page points to an existing id', () => {
  for (const { file } of Object.values(PAGES)) {
    const html = read(file);
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(anchors.length > 0, file);
    for (const target of anchors) {
      assert.ok(ids.has(target), `${file}: missing #${target}`);
    }
  }
});

// Search engines and link previews: the sales page of each language only. The pages
// for mobile users, the purchase-complete and the resend pages stay noindex.
const SITE = 'https://sshterm.iru-yo.com';
const SEARCHABLE = { en: '/desktop', ja: '/ja/desktop', ko: '/ko/desktop', 'zh-Hant': '/zh-tw/desktop' };
const meta = (html, key) => html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)">`))?.[1];

test('_headers lets search engines index the sales page and its images, and no other page under /desktop', () => {
  for (const p of [...Object.values(SEARCHABLE), '/desktop/img/og-en.jpg']) {
    const headers = headersFor(p);
    assert.equal(headers.has('x-robots-tag'), false, p);
    assert.match(headers.get('content-security-policy'), /^default-src 'none'; script-src 'self';/, p);
  }
  for (const p of ['/desktop/from-mobile', '/ja/desktop/from-mobile', '/desktop/purchased', '/ja/desktop/purchased', '/desktop/resend', '/ja/desktop/resend']) {
    assert.equal(headersFor(p).get('x-robots-tag'), 'noindex', p);
  }
});

test('the sales page names itself as canonical, every language as alternates, and a card image that exists', () => {
  for (const [lang, url] of Object.entries(SEARCHABLE)) {
    const html = read(PAGES[lang].file);
    const self = SITE + url;
    assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map((m) => m[1]), [self], url);
    const alternates = Object.fromEntries(
      [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]));
    assert.deepEqual(alternates, { ...Object.fromEntries(Object.entries(SEARCHABLE).map(([l, to]) => [l, SITE + to])), 'x-default': SITE + SEARCHABLE.en }, url);
    // The top bar and the foot lead to the page in the other languages.
    for (const [other, to] of Object.entries(SEARCHABLE)) {
      const links = html.split(`<a href="${to}" hreflang="${other}" lang="${other}">`).length - 1;
      assert.equal(links, other === lang ? 0 : 2, `${url} to ${to}`);
    }
    assert.equal(meta(html, 'og:url'), self, url);
    assert.equal(meta(html, 'og:title'), html.match(/<title>(.*)<\/title>/)[1], url);
    assert.equal(meta(html, 'og:description'), meta(html, 'description'), url);
    const image = meta(html, 'og:image');
    assert.ok(image.startsWith(`${SITE}/desktop/img/`), `${url}: ${image}`);
    assert.ok(existsSync(path(image.slice(SITE.length + 1))), `${url}: ${image} is missing`);
  }
});

test('sitemap.xml lists the sales page of each language, and robots.txt points to it', () => {
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, Object.values(SEARCHABLE).map((url) => SITE + url));
  assert.match(read('robots.txt'), /^Sitemap: https:\/\/sshterm\.iru-yo\.com\/sitemap\.xml$/m);
});

// What the structured data says must be what the page says: a price that
// differs from the one shown is against the search engines' rules.
test('the sales page describes the app as JSON-LD with its own URL, description, card image and shown price', () => {
  const shown = { USD: (price) => `$${price}`, JPY: (price) => `¥${Number(price).toLocaleString('en-US')}` };
  for (const [lang, url] of Object.entries(SEARCHABLE)) {
    const html = read(PAGES[lang].file);
    const blocks = [...html.matchAll(JSON_LD)].map((m) => JSON.parse(m[1]));
    assert.equal(blocks.length, 1, url);
    const [app] = blocks;
    assert.equal(app['@type'], 'SoftwareApplication', url);
    assert.equal(app.url, SITE + url, url);
    assert.equal(app.description, meta(html, 'description'), url);
    assert.equal(app.image, meta(html, 'og:image'), url);
    assert.deepEqual(app.downloadUrl, [DMG, EXE, TGZ], url);
    const body = html.slice(html.indexOf('<body>'));
    assert.ok(body.includes(shown[app.offers.priceCurrency](app.offers.price)), `${url}: ${app.offers.price} ${app.offers.priceCurrency} is not on the page`);
  }
  for (const file of [PAGES.enFromMobile.file, PAGES.jaFromMobile.file]) {
    assert.equal([...read(file).matchAll(JSON_LD)].length, 0, file);
  }
});

test('_redirects sends the bare host to the sales page of each language', () => {
  const rules = read('_redirects').trim().split('\n').map((line) => line.split(/\s+/));
  assert.deepEqual(rules, [
    ['/', '/desktop', '302'],
    ...['ja', 'ko', 'zh-tw'].flatMap((dir) => [[`/${dir}`, `/${dir}/desktop`, '302'], [`/${dir}/`, `/${dir}/desktop`, '302']]),
  ]);
  for (const [, to] of rules) assert.ok(Object.values(SEARCHABLE).includes(to), to);
});
