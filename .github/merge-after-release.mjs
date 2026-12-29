// Merges the PRs that wait for a release of the app, once it is out.
//
// A PR says what it waits for in its body, a line each:
//
//   Merge-After: mobile 2.101.1     on both the App Store and Google Play
//   Merge-After: desktop 1.21.2     on GitHub, for Mac, Windows and Linux
//
// That version or a later one will do; all lines must hold. Only the owner's
// PRs from this repository count: anyone may open one from a fork.
// What can't be merged (a conflict, a failing test) gets one comment.
//
//   node .github/merge-after-release.mjs           # merges
//   node .github/merge-after-release.mjs --check   # only says what it would do

import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const APP_STORE_ID = '6759213045';
const PLAY_ID = 'com.obuto.sshterm';
const DESKTOP = 'obutora/sshterm-desktop';
const DESKTOP_FILES = ['SSHTermDesktop.dmg', 'SSHTermDesktop-Setup.exe', 'SSHTermDesktop-linux-x86_64.tar.gz'];

/** What `body` waits for, or null if it has no such line. */
export function waitsFor(body) {
  const lines = (body ?? '').split(/\r?\n/).filter((l) => /^Merge-After:/i.test(l));
  if (lines.length === 0) return null;
  return lines.map((line) => {
    const m = line.match(/^Merge-After:\s*(mobile|desktop)\s+(\d+\.\d+\.\d+)\s*$/i);
    if (!m) throw new Error(`Can't read "${line}"`);
    return { app: m[1].toLowerCase(), version: m[2] };
  });
}

export function atLeast(version, wanted) {
  const a = version.split('.').map(Number), b = wanted.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
}

export const playVersion = (html) => html.match(/\[\[\["(\d+\.\d+\.\d+)"\]\]/)?.[1];

/** The version of a desktop release, or null while files are still to come. */
export function desktopVersion(release) {
  const names = release.assets.map((a) => a.name);
  if (!DESKTOP_FILES.every((f) => names.includes(f))) return null;
  return release.tag_name.match(/v(\d+\.\d+\.\d+)$/)?.[1] ?? null;
}

async function page(url) {
  const res = await fetch(url, { headers: { 'accept-language': 'en' } });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res;
}

const read = {
  async mobile() {
    // The lookup is cached; the extra key asks for a fresh one.
    const store = await (await page(`https://itunes.apple.com/lookup?id=${APP_STORE_ID}&country=jp&t=${Date.now()}`)).json();
    const play = playVersion(await (await page(`https://play.google.com/store/apps/details?id=${PLAY_ID}&hl=en`)).text());
    const versions = [store.results[0]?.version, play];
    if (!versions.every((v) => /^\d+\.\d+\.\d+$/.test(v ?? ''))) throw new Error(`Can't read the stores' versions: ${versions}`);
    return versions;
  },
  async desktop() {
    return [desktopVersion(JSON.parse(gh('api', `repos/${DESKTOP}/releases/latest`)))];
  },
};

function run(cmd, args, env = process.env) {
  return execFileSync(cmd, args, { encoding: 'utf8', env, maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe'] });
}
const gh = (...args) => run('gh', args);

/** Tests the PR's `head` as merged into the newest main. */
function tryMerged(number, head) {
  // The tests need no token.
  const { GH_TOKEN, ...env } = process.env;
  run('git', ['fetch', '-q', 'origin', 'main', `pull/${number}/head`]);
  run('git', ['checkout', '-q', '--force', '--detach', 'origin/main']);
  try {
    run('git', ['-c', 'user.name=x', '-c', 'user.email=x@example.com', 'merge', '-q', '--no-edit', head]);
  } catch (e) {
    throw new Error(`It conflicts with main.\n${e.stdout}`);
  }
  for (const args of [['ci'], ['test'], ['run', 'build']]) {
    try {
      run('npm', args, env);
    } catch (e) {
      throw new Error(`npm ${args.join(' ')} failed.\n${`${e.stdout}${e.stderr}`.slice(-1500)}`);
    }
  }
}

/** Says why `pr` was not merged, once for each head. */
function tell(pr, why) {
  const mark = `<!-- merge-after-release ${pr.headRefOid} -->`;
  const { comments } = JSON.parse(gh('pr', 'view', `${pr.number}`, '--json', 'comments'));
  if (comments.some((c) => c.body.includes(mark))) return;
  gh('pr', 'comment', `${pr.number}`, '--body', `${mark}\n@obutora 待っていた版は出ましたが、自動でマージできませんでした。1 時間ごとに試し続けるので、直して push すればマージされます。\n\n\`\`\`\n${why}\n\`\`\``);
}

async function main(check) {
  const owner = process.env.GITHUB_REPOSITORY_OWNER ?? 'obutora';
  const prs = JSON.parse(gh('pr', 'list', '--base', 'main', '--limit', '100', '--json', 'number,body,headRefOid,isCrossRepository,isDraft,author'));
  const out = {};
  for (const pr of prs.sort((a, b) => a.number - b.number)) {
    if (pr.isCrossRepository || pr.isDraft || pr.author.login !== owner) continue;
    let wanted;
    try {
      wanted = waitsFor(pr.body);
    } catch (e) {
      console.log(`#${pr.number}: ${e.message}`);
      if (!check) tell(pr, e.message);
      continue;
    }
    if (!wanted) continue;
    for (const { app } of wanted) out[app] ??= await read[app]();
    const waiting = wanted.filter(({ app, version }) => !out[app].every((v) => v && atLeast(v, version)));
    if (waiting.length > 0) {
      console.log(`#${pr.number} waits: ${waiting.map(({ app, version }) => `${app} ${version} (out: ${out[app].map((v) => v ?? 'not all files').join(', ')})`).join('; ')}`);
      continue;
    }
    if (check) {
      console.log(`#${pr.number} would be merged`);
      continue;
    }
    try {
      tryMerged(pr.number, pr.headRefOid);
      gh('pr', 'merge', `${pr.number}`, '--squash', '--match-head-commit', pr.headRefOid);
      console.log(`#${pr.number} merged`);
    } catch (e) {
      const why = `${e.message}\n${e.stderr ?? ''}`.trim();
      console.log(`#${pr.number}: ${why}`);
      tell(pr, why);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.includes('--check'));
