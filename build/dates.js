// When the site's source files last changed, for the sitemaps' <lastmod>.

import { git } from './git.js';

/**
 * When each file under [paths] of the repository at [root] last changed on the
 * checked-out branch itself: Map path → ISO date. A merged PR counts from its
 * merge, when the page came out, not from the PR's own commits. A shallow
 * clone (Pages may make one) gets its whole history first: without it, every
 * file would seem to change in the oldest commit there.
 */
export function changeDates(root, paths) {
  if (git(root, ['rev-parse', '--is-shallow-repository']).toString().trim() === 'true') {
    // By commit, not by branch: Pages checks out a commit.
    git(root, ['fetch', '--quiet', '--unshallow', 'origin', git(root, ['rev-parse', 'HEAD']).toString().trim()]);
  }
  const log = git(root, ['-c', 'core.quotePath=false', 'log', '--first-parent', '-m', '--no-renames',
    '--format=\x01%cI', '--name-only', '--', ...paths]).toString('utf8');
  const dates = new Map();
  let date = null;
  for (const line of log.split('\n')) {
    if (line.startsWith('\x01')) date = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, date);
  }
  return dates;
}

/** The sitemap [xml] with the date [dateOf](loc) gives each URL. */
export function dateSitemap(xml, dateOf) {
  return xml.replace(/<loc>([^<]+)<\/loc>/g, (loc, url) => {
    const date = dateOf(url);
    if (!date) throw new Error(`no commit adds the page of ${url}`);
    return `${loc}<lastmod>${date}</lastmod>`;
  });
}
