// The guides' search: finds the sections of the guide that have every word
// typed. The index (<app>/docs/search.js, made by build/docs.js) is a module,
// loaded when the box is first used. Without this script the box stays hidden.

const STRINGS = {
  en: { none: 'Nothing found. Try a shorter or different word.', count: (n) => (n === 1 ? '1 result' : `${n} results`), near: (n) => `No exact match. ${n} close:`, failed: 'Could not load the search. Reload the page to try again.' },
  ja: { none: '見つかりませんでした。短い言葉や、別の言い方で試してください。', count: (n) => `${n} 件`, near: (n) => `ぴったりの言葉はありません。近いもの ${n} 件`, failed: '検索を読み込めませんでした。ページを読み込み直してください。' },
};
const SHOWN = 20;

/** [text] with case, full-width letters and hiragana / katakana alike; every character keeps its place. */
export const fold = (text) => text
  .replace(/[\uff01-\uff5e]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
  .replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
  .toLowerCase();

/** The words of [query]: the pages write "SSH 鍵", so "SSH鍵" is two words. */
export const wordsOf = (query) => [...new Set(fold(query.normalize('NFKC'))
  .replace(/[!-~](?=[^\0-\x7f])|[^\0-\x7f](?=[!-~])/g, '$& ')
  .split(/\s+/).filter(Boolean))];

/**
 * [words] in pieces of two characters where they are Japanese: the pages may
 * say "日本語を打つ" for "日本語入力". Other words stay whole.
 */
export const piecesOf = (words) => [...new Set(words.flatMap((w) => (w.length < 3 || /^[!-~]/.test(w)
  ? [w] : Array.from({ length: w.length - 1 }, (_, i) => w.slice(i, i + 2)))))];

/**
 * The [entries] that have at least [share] of [words] (by default every one),
 * and all of those that are not Japanese, best first: a heading counts more
 * than the text.
 */
export function search(entries, words, share = 1) {
  if (!words.length) return [];
  const hits = [];
  for (const entry of entries) {
    const title = fold(entry.title);
    const heading = fold(entry.heading);
    const text = fold(entry.text);
    let score = 0;
    let has = 0;
    const kept = words.every((w) => {
      const points = (heading.includes(w) ? 10 : 0)
        + (title.includes(w) ? (heading ? 4 : 12) : 0)
        + Math.min(text.split(w).length - 1, 3);
      score += points;
      if (points) has += 1;
      return points > 0 || (share < 1 && !/^[!-~]/.test(w));
    });
    if (kept && has >= words.length * share) hits.push({ entry, has, score });
  }
  return hits.sort((a, b) => b.has - a.has || b.score - a.score).map((h) => h.entry);
}

/** [text] around the first of [words], as [part, isWord] pairs; [whole]: all of it. */
export function marked(text, words, whole = false) {
  const folded = fold(text);
  const at = Math.min(...words.map((w) => folded.indexOf(w)).filter((i) => i >= 0), text.length);
  let from = whole || at === text.length || at < 30 ? 0 : at - 24;
  // Not from the middle of a Latin word.
  while (from && from < at && /\w\w/.test(text.slice(from - 1, from + 1))) from += 1;
  const to = whole ? text.length : Math.min(text.length, from + 110);
  const parts = [];
  if (from) parts.push(['…', false]);
  let plain = from;
  for (let i = from; i < to;) {
    // Words that overlap or touch are one mark.
    let end = i;
    for (let j = i; j <= end; j += 1) {
      for (const w of words) if (folded.startsWith(w, j)) end = Math.max(end, j + w.length);
    }
    if (end === i) { i += 1; continue; }
    if (i > plain) parts.push([text.slice(plain, i), false]);
    parts.push([text.slice(i, end), true]);
    plain = end;
    i = end;
  }
  if (plain < to) parts.push([text.slice(plain, to), false]);
  if (to < text.length) parts.push(['…', false]);
  return parts;
}

/** Turns on the search box of [document]; [load] gives the index's entries. */
export function run({ document, load: read }) {
  const t = STRINGS[document.documentElement.lang];
  const form = document.getElementById('docs-search');
  const input = document.getElementById('docs-search-input');
  const panel = document.getElementById('docs-search-panel');
  const status = document.getElementById('docs-search-status');
  const list = document.getElementById('docs-search-results');
  let index;
  const load = () => (index ??= read(form.dataset.src));

  const put = (parent, tag, parts) => {
    const element = parent.appendChild(document.createElement(tag));
    for (const [text, word] of parts) {
      if (word) element.appendChild(document.createElement('mark')).textContent = text;
      else element.append(text);
    }
  };
  // Closing, or typing on, also drops a search still waiting for the index.
  let latest = 0;
  const close = () => { latest += 1; panel.hidden = true; };
  /** Shows what is found for the box; false when there is nothing to show, or no longer. */
  const show = async () => {
    let words = wordsOf(input.value);
    if (!words.length) { close(); return false; }
    const mine = latest += 1;
    let found;
    let exact = true;
    try {
      const entries = await load();
      found = search(entries, words);
      if (!found.length) {
        exact = false;
        words = piecesOf(words);
        found = search(entries, words, 0.5);
      }
    } catch {
      if (mine !== latest) return false;
      list.replaceChildren();
      status.textContent = t.failed;
      panel.hidden = false;
      return false;
    }
    if (mine !== latest) return false;
    list.replaceChildren(...found.slice(0, SHOWN).map((entry) => {
      const item = document.createElement('li');
      const link = item.appendChild(document.createElement('a'));
      link.href = entry.url;
      if (entry.heading) put(link, 'small', [[entry.title, false]]);
      put(link, 'b', marked(entry.heading || entry.title, words, true));
      put(link, 'span', marked(entry.text, words));
      return item;
    }));
    status.textContent = found.length ? (exact ? t.count : t.near)(found.length) : t.none;
    panel.hidden = false;
    return true;
  };

  input.addEventListener('focus', () => { load().catch(() => {}); });
  input.addEventListener('click', show);
  input.addEventListener('input', show);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (await show()) list.querySelector('a')?.click();
  });
  form.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') { close(); input.focus(); return; }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step || panel.hidden) return;
    const stops = [input, ...list.querySelectorAll('a')];
    const next = stops[stops.indexOf(document.activeElement) + step];
    if (next) { event.preventDefault(); next.focus(); }
  });
  // A result on this same page only moves the page.
  list.addEventListener('click', close);
  document.addEventListener('pointerdown', (event) => { if (!form.contains(event.target)) close(); });
  form.addEventListener('focusout', (event) => { if (event.relatedTarget && !form.contains(event.relatedTarget)) close(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input, textarea, select')) return;
    event.preventDefault();
    input.focus();
  });
  form.hidden = false;
}

if (typeof document !== 'undefined') run({ document, load: (src) => import(src).then((m) => m.default) });
