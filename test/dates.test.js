// The dates the sitemaps give search engines (build/dates.js).

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { changeDates, dateSitemap } from '../build/dates.js';
import { docsFiles } from '../build/docs.js';
import { themesRepo } from './themes-repo.js';

function repository(t) {
  const { dir, cleanup } = themesRepo([
    { date: '2026-01-02T00:00:00Z', files: { 'old.md': '1', 'merged.md': '1' } },
    { date: '2026-01-05T00:00:00Z', prDate: '2026-01-03T00:00:00Z', files: { 'merged.md': '2' } },
  ]);
  t.after(cleanup);
  return dir;
}

const days = (dates) => Object.fromEntries([...dates].map(([path, date]) => [path, date.slice(0, 10)]));
const EXPECTED = { 'merged.md': '2026-01-05', 'old.md': '2026-01-02' };

test('a file changed when its PR was merged, not when the PR was written', (t) => {
  assert.deepEqual(days(changeDates(repository(t), ['.'])), EXPECTED);
});

test('a shallow clone gets its history first, so old files keep their dates', (t) => {
  const clone = mkdtempSync(join(tmpdir(), 'sshterm-dates-'));
  t.after(() => rmSync(clone, { recursive: true, force: true }));
  execFileSync('git', ['clone', '-q', '--depth', '1', pathToFileURL(repository(t)).href, clone], { stdio: 'pipe' });
  assert.deepEqual(days(changeDates(clone, ['.'])), EXPECTED);
});

test('a guide page is dated by its own source', () => {
  const publicDir = fileURLToPath(new URL('../public', import.meta.url));
  const date = '2026-01-05T00:00:00Z';
  const files = docsFiles({ publicDir, dates: new Map([['docs/mobile/ja/typing.md', date]]) });
  assert.deepEqual(files.get('mobile/docs/sitemap.xml').match(/.*<lastmod>.*/g),
    [`  <url><loc>https://sshterm.iru-yo.com/ja/mobile/docs/typing</loc><lastmod>${date}</lastmod></url>`]);
});

test('a sitemap URL whose page was never committed stops the build', () => {
  assert.throws(() => dateSitemap('<url><loc>https://a/x</loc></url>', () => undefined), /no commit adds the page of https:\/\/a\/x/);
});
