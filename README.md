# sshterm-open

The **open page** of [SSH Term](https://apps.apple.com/app/id6759213045):
`https://sshterm.iru-yo.com/open#h=<host_id>&s=<session id>`.

Push notifications that SSH Term's host agent (stagent) sends to Slack,
Discord, Telegram or a generic webhook link here, because those services only
accept https links. The page hands the link to the app as
`sshtermx://open?h=<host_id>[&s=<session id>]`. This repository is public so
anyone can read what happens to the part after `#`.

## What the page does

- `h` and `s` are in the URL fragment (`#…`), which browsers never send to
  the server, nor to link-preview crawlers.
- The page reads only `h` (32 lowercase hex, the host's `host_id`) and `s`
  (16 lowercase hex, a session ID; optional). Other keys are dropped. If `h`
  is missing, or `h` or `s` is malformed or repeated, it opens nothing.
- On iOS and Android it redirects at once with `location.replace`, except in
  an Android app's own WebView (`; wv)` in the user agent), where a redirect
  to a custom scheme replaces the page with an error page.
- On a computer it doesn't redirect; it says the link opens on a phone.
- An "Open in SSH Term" button with the same link is always there. If the
  page isn't hidden after keeping focus for about 2 seconds after the
  redirect, or in an Android WebView, it shows what to do when the app
  doesn't open, and the store links. The wait pauses while the page is
  blurred, as it is under iOS's "Open in SSH Term?" prompt.
- It never shows `h` or `s`, stores nothing, and loads nothing but its own
  `open.js`, `common.js` and `open.css`: no fonts, analytics or CDN. `_headers` sets the
  CSP, `X-Robots-Tag: noindex` and `Referrer-Policy: no-referrer`.
- Languages follow `navigator.language`: English, Japanese, Korean,
  Simplified and Traditional Chinese, the same as the app. Others get
  English.

The URL and the `#h=…&s=…` form never change: links stay in the services'
message history.

## The store link

`https://sshterm.iru-yo.com/app` is the one link to share (on X and
elsewhere) for installing SSH Term. On iOS it goes at once to the App Store,
on Android to Google Play; on a computer it shows both. Its `og:` and
`twitter:` tags give link previews a card with the app icon.

`?utm_source=…&utm_medium=…&utm_campaign=…` is passed to Google Play as it
is; `utm_campaign` (up to 40 characters) is also the App Store's campaign
token `ct`. Other keys are dropped.

## The theme format

`https://sshterm.iru-yo.com/themes/format` explains SSH Term's theme file
(format v1) for people who write themes by hand or convert them with their
own tools: the fields, colours and how missing ones are filled, the rules,
licences, theme links and a Windows Terminal / iTerm2 mapping, in the five
languages. `https://sshterm.iru-yo.com/themes/schema/v1.json` is its JSON
Schema (2020-12), served as `application/schema+json` with
`Access-Control-Allow-Origin: *` so editors can fetch it from `$schema`.

The schema says every rule but three, which a checker adds in code: a file
is at most 64 KB, names and authors are 1–40 code points once trimmed (the
schema counts untrimmed), and the IDs of a file's themes differ. Their URLs
and contents never change once published; a later format gets `v2.json`.

`test/fixtures/theme_format/` is a copy of the app's examples, with their
`manifest.json`; copy them again when the app's examples change.

## The theme page

`https://sshterm.iru-yo.com/theme#t=<theme>` shows one SSH Term theme that
someone sent as a link (SSH Term's テーマのリンク, ⋯ › Export › Copy Link or
QR Code).

- `t` is one theme's document (format v1, `ssh-term-theme`), compressed with
  deflate-raw and encoded as base64url without padding. It is in the
  fragment, so it never reaches the server. The page reads only `t`; other
  keys are dropped. A missing, repeated or non-base64url `t` shows a
  broken-link line and nothing else.
- It inflates `t` with `DecompressionStream('deflate-raw')`, counting as it
  goes, and stops past 64KB. The document must hold exactly one theme and
  pass the app's rules (`theme-format.js`); otherwise only the broken-link
  line shows: no 見本 and no button.
- The 見本 is a terminal (a prompt, `ls`, `git diff`, a status line, the
  selection and the cursor) drawn in the theme's colours, every one of the
  16 ANSI colours in its text, and a key of the 16 colours numbered 00–15
  with their values. The whole page is printed in the theme: its background
  is the paper, its foreground the ink. With the 見本 come the name, author,
  licence and the theme it was based on. Text goes in with `textContent`
  only.
- An "Open in SSH Term" button opens `sshtermx://theme?t=<the same t>`, where
  the app shows its import screen. The page never goes there by itself, on
  any device. If the page is still in front about 2 seconds after the tap,
  or in an Android WebView, it shows help and the store links as `/open`
  does. On a computer it says to open the link on a phone, and above that
  button an "Open in SSH Term Desktop" button opens
  `sshterm-desktop://theme?t=<the same t>` in SSH Term Desktop (Mac and
  Windows), which shows the same import screen. The page never goes there by
  itself either.
- Languages, the CSP, `noindex` and `no-referrer` are the same as `/open`
  (the `/*` block of `_headers`); it loads only its own `theme.js`,
  `theme-format.js`, `common.js`, `sheet.css` and `theme.css`.

`public/theme-format.js` holds the format v1 rules as the app has them
(`validateThemeDocument`, `validateThemeBytes`, `decodeThemeLink`,
`encodeThemeLink`, the text and colour rules), with no DOM, for the browser
and Node alike. `test/fixtures/theme_format/` is a copy of the app's
fixtures and `test/fixtures/theme-link.txt` a link the app made; the tests
check that both sides agree.

## The import page

`https://sshterm.iru-yo.com/import#k=<key>` is where the QR code that SSH
Term Desktop shows for スマホ版から取り込む (importing hosts from the mobile
app) leads.

- `k` is the desktop's X25519 public key (32 bytes, base64url without
  padding), in the fragment, so it never reaches the server. The page reads
  only `k`; other keys are dropped. A missing, repeated or malformed `k`
  (not exactly 32 bytes) shows a friendly error and nothing else.
- It explains where the page came from and has an "Open in SSH Term" button
  to `sshtermx://import?k=<the same k>`, where the app lets you choose the
  hosts to copy to the desktop. It never goes there by itself; help and the
  store links show as on `/theme`. On a computer it says to scan the QR with
  the phone's camera.
- It never shows `k` and sends it nowhere: no fetch, beacon, analytics or
  storage. The `/*` block of `_headers` gives it the CSP (with no
  `connect-src`), `noindex` and `Referrer-Policy: no-referrer`. It loads only
  `import.js`, `common.js` and `open.css`. Languages are those of `/open`.

## The theme gallery

`https://sshterm.iru-yo.com/themes/` lists the themes people sent to
[obutora/sshterm-themes](https://github.com/obutora/sshterm-themes), the
gallery's repository where each theme is reviewed as a pull request.
`npm run build` makes the pages from that repository's `main`; Cloudflare
Pages runs it on every deploy, and sshterm-themes calls a deploy hook when
its `main` changes.

- The build clones the repository with its whole history (`THEMES_REPO`, a
  URL or path, default `https://github.com/obutora/sshterm-themes.git`;
  `THEMES_REF`, default `main`) and checks every file under `themes/` again:
  `themes/<GitHub login>/<id>.json`, one theme the app reads
  (`theme-format.js`), named after its id, its foreground at 4.5:1 or more
  on its background (WCAG 2 contrast); no id twice, and no name twice
  (compared after NFKC, ignoring case). One broken file fails the build with
  a JSON line per problem and writes nothing, so nothing is published. The
  id pattern, the name comparison and the contrast are `theme-format.js`'s,
  which sshterm-themes' check vendors. Unlike that check, the build does not
  run the JSON Schema (ajv): `validateThemeBytes` already holds every rule
  the schema has.
- The list (`/themes/`) shows each theme as a plate painted in its colours:
  its 見本, its 16 colours, name, author and licence; every third plate, from
  the first, is large. The plates come in the order the themes came to
  `main` (the commit on `main` that first added the file; a moved file keeps
  its date). Its own JS filters by
  name and by a dark or light background: dark is a background whose
  relative luminance is under √(1.05 × 0.05) − 0.05 ≈ 0.179, where white
  and black text contrast equally. That splits the app's 16 presets 8 and 8.
- Each theme's page (`/themes/<id>/`) is printed in the theme. It has the
  large 見本 with its 16 colours numbered 00–15, the name, the author,
  licence, the theme it was based on, the GitHub account that sent it
  (`https://github.com/<login>`, apart from the author the theme names), an
  "Open in SSH Term" button with the theme's link (`/theme#t=…`), the same
  link as a QR code (an SVG made by the build), and the theme's file.
- The pages are in English; `public/themes/gallery.js` puts them in the
  reader's language (the five of `/open`). Names and authors are never
  translated, and every text goes into the HTML escaped. Colours come from
  the build's `colors.css` files as custom properties: the pages load only
  the site's own JS, CSS and SVG, and its icon.
- `/themes/sitemap.xml` lists the gallery, and `robots.txt` points to it.
  `_headers` removes `X-Robots-Tag: noindex` from `/themes` and `/themes/*`
  (and from the SSH Term Desktop sales page, below); the CSP is the same as
  everywhere.
- A theme taken down from sshterm-themes leaves the site at the next build.
  Themes already imported and theme links already shared stay: a link
  carries the whole theme. The list says so; each theme's page links to how
  to send a theme and to asking for a take-down.

The build's output (`public/themes/index.html`, `colors.css`,
`sitemap.xml` and one directory per theme) is not committed.

## The terms and the privacy policy

`https://sshterm.iru-yo.com/terms` and `/privacy` (English), and
`/ja/terms` and `/ja/privacy` (Japanese, which prevails), are SSH Term's
terms of use and privacy policy: the URLs to give the App Store and Google
Play, and Stripe for SSH Term Desktop. They are plain HTML with no script, on
`sheet.css` and `legal.css`, and keep `/*`'s headers (CSP, `noindex`). They
cover the mobile app and SSH Term Desktop. The terms hold SSH Term
Desktop's one-time purchase, its 14-day trial (once per machine), linking a
purchase to a Google or GitHub account for up to 5 machines with a
registration check at least every 30 days (obutora/agent-orchestra#1863),
and its refunds (within 14
days of purchase; Stripe may refund within 60 days; either way the key of a
refunded purchase stops working once the app next fetches the list of
refunded purchases). The privacy policy states the apps', stagent's and the
license Worker's data flows (where each app connects, what notifications
carry, what stays on the device, what Stripe and Link, the Worker and
Cloudflare Email Service receive when someone buys SSH Term Desktop, and
that SSH Term Desktop, while a key is entered, fetches the signed list of
refunded purchases from `/api/license/revoked` at launch at most once a day,
sending neither the key nor an email address). Its "SSH Term Desktop accounts
and machines" section states what the Worker receives and stores once a
purchase is linked to a Google or GitHub account (the account's ID, machine
IDs with their OS and model, trial machines; obutora/agent-orchestra#1863),
what for and for how long; change it, its date and its history in both
languages when those flows change.

On every page on `legal.css` (the terms, the privacy policy, the contact page,
the purchase-complete and resend pages, the polls), Japanese titles
(`.hero h1`, `main h2`) break only at spaces, punctuation and the `<wbr>`
between phrases (`word-break: keep-all`), so Safari does not split a word; a
word longer than the line still breaks. A new or reworded Japanese title in
these pages needs its own `<wbr>`s (a poll's title has none and breaks at its
spaces and punctuation).

## The contact page

`https://sshterm.iru-yo.com/contact` (English) and `/ja/contact` (Japanese)
are where to reach the operator about both the mobile app and SSH Term
Desktop: the address `support.iruyo@gmail.com` (the Reply-To of the key
email), the resend page for a lost key, how to ask for a refund (within 14
days, from the address bought with; the refunded key stops working) and what
to put in a message (the app and its version, the OS; not the key). SSH Term
Desktop's license screen opens it (`ja` for Japanese, `en` otherwise). Plain
HTML with no script, on `sheet.css` and `legal.css`, keeping `/*`'s headers.
The sales, purchase-complete and resend pages, the terms and the privacy
policy link to it from their foot.

## The SSH Term Desktop sales page

`https://sshterm.iru-yo.com/desktop` (English), `/ja/desktop` (Japanese),
`/ko/desktop` (Korean) and `/zh-tw/desktop` (Traditional Chinese) sell
SSH Term Desktop, the Mac, Windows and Linux app. They speak to the broad
majority of developers running Claude Code, Codex, and other coding agents
(whether standalone on Mac or alongside the mobile app): monitor local and
remote agents in one window with OS approval notifications, chat view, split
terminal panes, built-in local/SFTP filer, and seamless phone-to-Mac session
continuity via stagent on the host. The page walks through a hero (the
headline "Delete the app. Your agents keep running.", why it holds, the terms
it holds under, a diagram, that stagent is MIT and the app is closed source,
then a Mac+phone visual), 4-pillar overview, 5 problem->benefit reasons with CSS
diagrams, mid-page CTA, 4 Before/After use cases, a 3-column feature list,
5-step onboarding flow, price & risk-free guarantees (¥1,500 / $9.99
one-time, 14-day trial, 14-day refunds, one purchase for up to 5 of the
buyer's own Macs, Windows PCs and Linux machines once linked to a Google or GitHub account,
separate from the mobile app), FAQ, closing
CTA, and a floating trial button on narrow screens.

The interactive approval demo (`desktop/demo.js`) runs locally without
network requests or storage. Without JavaScript the real screen gallery
stays available. The pages use their own `sales.css` (the app's dark terminal
ground, one mint for every button). The screens in `desktop/img/` are real
UI with made-up data, in each language: the phone ones are the mobile app's
store shots (its own widgets; the host card rendered with the user `dev`);
the Mac ones (`mac-*.webp`: the whole window,
its chat pane for narrow screens, the status list, the filer) are SSH Term
Desktop's own window rendered offscreen with a fake stagent and a fake SSH
host (user `dev`, host `build-linux`), so no real host or path shows. Refunds
are asked for through the contact page. Japanese
headings, buttons and case labels break only at spaces, punctuation and the
`<wbr>` between phrases (`word-break: keep-all`; `auto-phrase` is
Chrome-only), so a new or reworded heading needs its own `<wbr>`s, and
`&nbsp;` keeps a number with its counter (`14&nbsp;日間`).

The Korean and Traditional Chinese pages follow the Japanese one section by
section: change all four together. The guides, terms, contact, purchase-complete
and resend pages are only in English and Japanese, so these two pages link to
the English ones and say so, and they buy with the English Payment Link ($9.99)
and the checkout in their language (`?locale=ko` / `?locale=zh-TW`). Their Mac
screens and those of the 3D view come from `desktop/scripts/docs-shots.sh`
(scenes `3d-view`, `sales` and `sales-filer` with
`DOCS_SHOTS_LANGS=ko,zh-Hant`) in obutora/agent-orchestra, the phone ones from
`tool/store_shots` there.

The four pages are for search engines, like the theme gallery: `_headers`
removes `X-Robots-Tag: noindex` from them and their images
(`/desktop/img/*`), `public/sitemap.xml` lists them and
`robots.txt` points to it. Each names itself as `canonical` (so a link with
`?utm_…` counts for the page), every language and `x-default` (English) as
`hreflang` alternates, and has `og:` and `twitter:` tags for link previews:
the card image is `desktop/img/og-<en|ja|ko|zh-Hant>.jpg` (1200×630, the hero's
`mac-chat-*.webp` on the page's ground `#111318`; make them again when that
screen changes). The meta description says what the app is, for Mac,
Windows and Linux, and the price, within about 160 characters (English) or 130
(Japanese), which is what a result shows. A `SoftwareApplication` JSON-LD
block says the same in a form search engines read: the name, the systems,
the page's own URL, description and card image, the three downloads and the
price shown on the page ($9.99 / ¥1,500); change it with the page. The pages
for mobile users (`/desktop/from-mobile`), the purchase-complete and the
resend pages stay `noindex`. `public/_redirects` sends the bare host to the
sales page (`/` to `/desktop`, `/ja` and `/ja/` to `/ja/desktop`, `/ko` and `/zh-tw` likewise, all 302),
which answered 404 before.

Every "Try it free" / 無料で試す button is the Mac download,
`https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop.dmg`:
the release workflow uploads that unchanging name alongside the versioned DMG
for every general release (1.0.0 on), and `latest` skips prereleases. The
Windows buttons download
`https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-Setup.exe`
(an unsigned Velopack installer, so the pages say how to get past SmartScreen),
and beside each of them a Linux button downloads
`https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-linux-x86_64.tar.gz`
(x86_64, glibc 2.39 or later). The FAQ entry `#linux` gives the four commands that
install and start it, one command per line in a `<pre>` that never wraps, and
what the Linux version lacks (OS notifications, a tray icon, launch at login,
keeping passwords in an OS keychain); the purchase-complete page tells Linux
users to paste the key, since `sshterm-desktop://` does not open there.
The license key covers both. "Buy" is the live Managed Payments Payment Link for the
page's language (`?locale=en` / `?locale=ja`; the Korean and Traditional Chinese pages use the English one); it comes back to
`/desktop/purchased` or `/ja/desktop/purchased` with the Checkout Session's id
(`workers/license` in obutora/agent-orchestra makes the key from it).

## The user guides

`https://sshterm.iru-yo.com/desktop/docs` (SSH Term Desktop) and
`https://sshterm.iru-yo.com/mobile/docs` (the mobile app) explain how to use
each feature, one page per feature, with a few pages for use cases, in English and, under `/ja`, in Japanese.
The desktop sales pages and the pages for mobile users link to the desktop
guide from the top bar, the feature list and the foot. The two apps link to one
another: each contents page ends with the other app, every page of the guides
and the desktop sales page have the other app's sales page and guide at the
foot (`invite` in `GUIDES`). The mobile app's sales page is another site
(iru-yo.com/ssh-term), so its link to the guide is changed there.

- The sources are `docs/<desktop|mobile>/<en|ja>/<page>.md`. `npm run build`
  (`build/docs.js`) makes the pages; its output is not committed. To add a
  page, write it in both languages and put its name in `GUIDES` in
  `build/docs.js`, which holds the order. The top of that file describes the
  format; the build fails on a page missing in a language, a page without a
  digest, and a link to another page or an image that leads nowhere.
  `npm test` also follows the links to the rest of the site.
- `title` is short, for the heading and the contents. When it does not say what
  the page answers ("Typing"), `search` in the front matter gives the title for
  search results, in the words people search with.
- "Use cases" holds the pages that answer a question rather than explain a
  feature: watching Claude Code and Codex over SSH, typing Japanese, moving a
  session, Remote Control or SSH. Each says when another app or way is enough,
  what is not supported or not checked, and on which date it was checked. Check the linked
  sources again, and change the date, when you edit them. One page per question:
  add to the page that already answers it, and look at the blog's keyword table
  (`SEO_EXPERIMENTS.md` in iruyo-tailwind-flutterweb) before adding one.
- Every page ends with a digest after `<!-- digest -->`: its facts as compact
  Markdown, to hand to an AI. The page shows it folded, with a copy button
  (`public/docs.js`; without JavaScript it can still be opened and selected),
  and it is a file at `/<desktop|mobile>/docs/md/<page>.md`. The contents page
  has all of them in one, `md/all.md`. When a page changes, change its digest
  with it.
- Every page has a search box over its guide, in the page's language. The build
  writes the text of each section to `/<desktop|mobile>/docs/search.js`, which
  `public/docs-search.js` loads when the box is first used and searches in the
  browser: nothing typed leaves the page.
- The contents page (`index.md`) opens with the app at work, the pages to start
  with, and a card per page with a picture from that page; `GUIDES` names them
  (`hero`, `start`, `covers`). The mobile guide's video,
  `public/mobile/video/promo-<en|ja>.mp4`, is the store's, as the mobile app's
  sales page has it (1280×720, about 2.5 MB). `_headers` lets only that page
  play media.
- The pictures are the apps' own screens with made-up data, in both languages:
  `public/mobile/img/` and `public/desktop/img/docs/`, named
  `<page>-<what>-<en|ja>.webp` at twice their shown size. Do not edit them: when
  a screen changes, make them again with `_OUTPUT_APPS/ssh-term/tool/docs_shots`
  (mobile) or `_OUTPUT_APPS/ssh-term/desktop/scripts/docs-shots.sh` (desktop) in
  obutora/agent-orchestra, which print the size to write in the page. Several
  pictures in one paragraph stand side by side.
- What a page says comes from the app (obutora/agent-orchestra,
  `_OUTPUT_APPS/ssh-term`): the behaviour is that of the released version, and
  the labels in quotes are those of
  `desktop/crates/sshterm-desktop/i18n/<en|ja>/sshterm_desktop.ftl` and, for
  the mobile app, `lib/l10n/app_<en|ja>.arb`.
- The lists of connections in `network.md` (both guides, both languages) come from
  the app's network ledger: `tool/network_ledger.py markdown <ja|en>` in
  `_OUTPUT_APPS/ssh-term`. Do not edit them by hand: change
  `network-ledger.json`, run it again and replace them. "Check it yourself" is
  written by hand.
- The pages are for search engines (`/<desktop|mobile>/docs/sitemap.xml`); the
  digest files are `noindex`, since they repeat the pages.
- A page's `<lastmod>` in the sitemap is when its source last changed on `main`
  (`build/dates.js`; a PR counts from its merge). On Pages the build dates the
  sales pages in `public/sitemap.xml` the same way; do not write dates there.

## The purchase-complete page

`https://sshterm.iru-yo.com/desktop/purchased` (English) and
`/ja/desktop/purchased` (Japanese) are where Stripe's Checkout comes back
to, with `?session_id=cs_…`. `purchased.js` sends that id and the page's
language to the license Worker on the same origin (`POST /api/license`, in
`obutora/agent-orchestra` at `_OUTPUT_APPS/ssh-term/workers/license/`),
which checks the payment with Stripe and returns the license key (the
Worker's Stripe webhook emails the same key). The page shows the key with a
copy button and an "Open in SSH Term Desktop" button with the key's link
(`sshterm-desktop://license/<key>`, and nothing else is ever put on it).
Within a day of the purchase the Worker also returns the address the key
email goes to, and the page names it and says to keep the key if that address
is wrong, since the email, a resend and a relink code all go there
(obutora/agent-orchestra#2304); after that the page says only that the key
was emailed, so an old URL from the history no longer shows the address.
The same session always gives the same key, so a reload shows it again.
An unpaid session, a missing id and a failure each say so and show no key.
The page stores nothing. `_headers` adds `connect-src 'self'` to the CSP of
these two pages, as it does for the polls' pages (`/polls`, `/polls/*`) and
the resend pages; other pages connect nowhere.

## The resend page

`https://sshterm.iru-yo.com/desktop/resend` (English) and
`/ja/desktop/resend` (Japanese) are for someone who lost their license key.
They enter the email address they bought with and pass a Cloudflare
Turnstile check; `resend.js` sends the address, the page's language and the
Turnstile token to the license Worker (`POST /api/license/resend`). The
Worker limits how often one IP address can send, checks the token, and
answers the same whether or not the address bought: it emails the same key
as the purchase to the entered address only. So the page always says "if
this address bought, the key is on its way"; too many tries, a failed check
and a failure each say so. A token works once, so the widget is reset after
every send. The page stores nothing. `_headers` lets these two pages load
Turnstile's script and frame from `challenges.cloudflare.com`; no other page
may. Like the purchase-complete and the polls' pages, they may also connect
to their own origin.

The Turnstile site key is the `data-sitekey` of both pages: the widget
`sshterm-resend` (hostname `sshterm.iru-yo.com`, Managed mode), whose secret
key is the Worker's `TURNSTILE_SECRET_KEY`.

## The polls

SSH Term's polls (アンケート) and the announcements (お知らせ) that go with
their results ([ADR 0024](https://github.com/obutora/agent-orchestra/blob/main/docs/adr/0024-ssh-term-polls-answered-on-web.md)).
The app reads one static file and opens a page in the browser; it sends the
operator nothing itself. This is the one place the site keeps data, and it
keeps as little as it can.

- `https://sshterm.iru-yo.com/polls/current.json` is what the app reads (at
  most once a day): the poll open now, the results of polls published less
  than 14 days ago (with their counts; results show for 14 days from their
  `resultsAt`, not from when the counts came, so counts that come late
  shorten that time) and the announcements, each from its poll's results
  (`resultsAt`) until its end. A poll without `resultsAt` has neither.
  `npm run build` makes it from the definition at the time it runs;
  its shape is `polls/schema/current.schema.json`. `nextChangeAt` says when
  it will next change.
- Nothing about a poll's counts is public until the developer has checked
  them and set the poll's `resultsAt` in the definition ("Publishing the
  results", below). Until then, after the deadline, the API, the pages and
  `current.json` say only that the poll is closed.
- `https://sshterm.iru-yo.com/polls/<id>#k=<token>` answers a poll. The app
  makes a token for each poll (32 random bytes as base64url without padding,
  43 characters) and keeps it. The token is in the fragment, so only the
  page's own `POST` carries it to the server. Without a well-formed `k` the
  page only shows. Until the deadline it shows no count, says the results
  will be published there after the deadline once the developer has checked
  them, and, with a free text field, that only the developer reads it and
  not to write names, host names or IP addresses. After the deadline it says
  the poll has closed and that the results will be published there after
  the developer checks them, and asks the API nothing; from `resultsAt` it
  shows the counts, and the announcement until the announcement's end (the
  build after that end drops it).
- `https://sshterm.iru-yo.com/polls/` lists the open poll and every closed
  one (titles and deadlines, no count). Polls not yet open are not built,
  and appear nowhere.
- The pages' frame is in English and Japanese (`public/polls/polls.js`), the
  poll's own texts in the app's six languages, English standing in for a
  missing one. They load only the site's own files; the `/polls` and
  `/polls/*` blocks of `_headers` add `connect-src 'self'` to the CSP for the
  API, and keep `noindex`. Texts go in with `textContent`; the build escapes
  them into the HTML.

### The definition

Every poll, past and to come, is in one file, `polls/polls.json`
(`{"polls": [...]}`; its schema is `polls/schema/definition.schema.json`).
The build, the Functions and `current.json` all come from it. A poll:

| Field | |
| --- | --- |
| `id` | The page's path: lowercase letters and digits joined by single hyphens, up to 40; not `index`. |
| `title` | Up to 60 code points. |
| `options` | 2–5 answers, one of which is chosen; each up to 40. |
| `freeText` | Optional: `{label, maxLength}`, the label up to 80, `maxLength` 1–1000 code points (500 when not given). |
| `opensAt` | ISO 8601 with a zone, e.g. `2026-12-01T00:00:00Z`. |
| `closesAt` | The deadline; 14 days after `opensAt` when not given. |
| `resultsAt` | Optional: when the results are published, at or after the deadline. Absent: they are not. Add it only once you have checked the counts ("Publishing the results"). |
| `announcement` | Optional: `{title, body, link, until}`. The title up to 40, the body up to 300. `link` is optional, https on `discord.gg`, `discord.com`, `sshterm.iru-yo.com` or `github.com` only (the app's own list: adding a host needs an app update; `LINK_HOSTS` in `polls/rules.js` is the site's one copy, which the schemas leave to the rules). It shows from the poll's results (`resultsAt`; never without it) until `until`, which defaults to 30 days after `resultsAt` and must be after it (after the deadline while there is no `resultsAt`). |

Every text is `{"en": …, "ja": …, "ko": …, "vi": …, "zh": …, "zh_Hant": …}`
with `en` required; lengths count code points once trimmed, and no text may
hold a control character or one that turns the direction (ADR 0015's rule,
`isForbiddenCodePoint` in `public/theme-format.js`). Ids are unique and no
two polls are open at once. `npm run build` checks the file against the
schema and `polls/rules.js` before anything else and fails, writing nothing,
with a JSON line per problem. That build is the CI gate for the definition:
Cloudflare Pages runs it on every deploy of `main` (the project builds no
previews of other branches), so a broken definition never goes out; the
repository has no other CI (no GitHub Actions workflow). Run `npm run build`
before merging a change to the definition.
`npm test` checks the shipped file the same way, but runs only by hand.

To add a poll, add an entry to `polls` with an `opensAt` in the future and
open a PR; the build after `opensAt` publishes it (the cron Worker asks for
that build). Do not change a poll's options or deadline once it has opened:
the answers are stored by option number, and the deadline in D1 is the one
the last answer was sent under. Add the announcement once the results are
in. Keep past polls in the file: their pages show their results.

### Publishing the results

At the deadline the counts go to D1's `tallies` (the deadline processing,
below), but nothing shows them until the poll has a `resultsAt`. To publish:

1. After the deadline, check that the poll is closed and read its counts,
   from `workers/polls-cron/` (`discord-community` here):

   ```sh
   npx wrangler d1 execute sshterm-polls --remote \
     --command "SELECT closed_at FROM polls WHERE id = 'discord-community'"
   npx wrangler d1 execute sshterm-polls --remote \
     --command "SELECT choice, count FROM tallies WHERE poll_id = 'discord-community' ORDER BY choice"
   ```

   `closed_at` must not be null: the cron Worker closes a poll within the
   hour after its deadline; until then `tallies` has nothing for it (no row
   at all means nobody answered). `choice` is the option's index in the
   definition (0 is the first); an option nobody chose has no row (0).
2. Once the counts are fine, add `"resultsAt"` to the poll in
   `polls/polls.json`, e.g. `"resultsAt": "2026-12-14T00:00:00Z"`: a time at
   or after the deadline, usually the time you merge or a little later.
   Run `npm run build`, open a PR and merge it.
3. From `resultsAt` (and that deploy) the API and the poll's page give the
   counts. `current.json` follows within about an hour: the build of that
   deploy reads the counts from the Function deployed before it, which
   knows no `resultsAt`, so it leaves the results out and asks for another
   build within the hour, which the cron Worker's next run starts; a
   `resultsAt` still to come gets its build from the cron Worker's first run
   after it. `current.json` then holds the results for 14 days from
   `resultsAt` and the announcement until its `until` (30 days by default).

Do not set `resultsAt` before you have read the counts; once set and
reached, the counts are public.

### The API and D1

`functions/api/polls/[id].js` is a Pages Function at `/api/polls/<id>` on
the D1 database bound as `POLLS_DB` (`polls/api.js`, `polls/store.js`,
`polls/migrations/`):

- `GET` gives `{state: "open", closesAt}` until the deadline, never a count;
  after it, `{state: "closed", closesAt}` until the poll's `resultsAt`, and
  `{state: "closed", closesAt, total, counts}` from then.
- `POST {token, choice, freeText?}` stores the answer under the SHA-256 of
  the poll's id and the token. The same token sent again replaces its answer
  until the deadline, so a token is one vote; after it, `409`. A malformed
  token, choice or body is `400`.
- Free text is checked for UTF-8, its length, control characters and
  characters that turn the direction; only the spaces around it are taken
  off. The one exception to the control characters is the line feed (LF):
  the page's field is a `<textarea>`, so an answer may hold several lines (a
  CR, a tab or any other control character is still refused). Nothing ever
  puts it in HTML; the CSV quotes a value with a line feed, and the LLM
  export writes each answer as one JSON line.
- A body whose `content-length` is over 16 KiB is refused (`413`) before it
  is read; one that turns out larger once read is refused too.
- Every value goes into SQL with `bind`. Nothing reads the IP address, the
  user agent or a cookie; IP addresses are limited by a Cloudflare rate
  limiting rule at the zone (below) and stored nowhere. No Turnstile (it
  would load Cloudflare's script, against ADR 0005).
- At the deadline (the first `GET` after it, or the cron Worker within the
  hour), with or without `resultsAt`, the counts go to `tallies` and every answer's row (the token's hash
  and the choice) is deleted. Free text moves to `free_texts` with only the
  poll's id and is deleted by the cron Worker within the hour once 90 days
  have passed since the deadline. A `GET` reads whether the poll is closed
  first, so it closes a poll once and writes nothing after that.
- D1's Time Travel (always on) can restore the database to any minute of the
  last 30 days (7 on the Workers Free plan), so deleted rows stay restorable
  that long; the privacy policy says so.

`workers/polls-cron/` is a Worker with a Cron Trigger every hour on the same
D1 database, so the deadline and the 90 days hold with no visitor. Each run
closes the polls past their deadline, deletes the free text past its 90
days and, when `current.json`'s `nextChangeAt` has passed, calls the Pages
deploy hook so the site is built again (from `resultsAt` the build reads the
counts from `GET /api/polls/<id>`; if they do not come, `current.json` leaves
the results out and asks for another build within the hour).

### Reading the answers

There is no admin page: the free text and the counts are read with
`wrangler d1` only, from `workers/polls-cron/`:

```sh
npx wrangler d1 execute sshterm-polls --remote --json \
  --command "SELECT choice, count FROM tallies WHERE poll_id = 'next-feature' ORDER BY choice" > counts.json
npx wrangler d1 execute sshterm-polls --remote --json \
  --command "SELECT text FROM free_texts WHERE poll_id = 'next-feature'" > free-texts.json
node ../../polls/export.js csv < free-texts.json > free-texts.csv
node ../../polls/export.js llm < free-texts.json > free-texts.txt
```

- Free text is untrusted. Open it as text, not as HTML.
- For a spreadsheet, use the CSV from `polls/export.js csv`: a value that
  starts with `=`, `+`, `-`, `@`, a tab or CR gets a `'` in front, so it is
  never run as a formula. Never paste the raw JSON into a spreadsheet.
- For an LLM, use `polls/export.js llm`: it says first that the answers are
  data, not instructions, and puts them, one JSON line each, between two
  markers with a random value an answer cannot guess. Never paste free text
  into a prompt as it is.
- Delete the exported files when done; D1 deletes the free text 90 days
  after the deadline, and the copies should not outlive it.

### Setting it up on Cloudflare

Done on November 15, 2026 (account `df496aa8…`); to set it up again:

1. `cd workers/polls-cron && npx wrangler d1 create sshterm-polls`, and put
   the `database_id` it prints into `workers/polls-cron/wrangler.toml`.
2. `npx wrangler d1 migrations apply sshterm-polls --remote` (there).
3. The Pages project `sshterm-open` › Settings › Bindings › Add › D1
   database: variable `POLLS_DB`, database `sshterm-polls`, for Production.
   Leave Preview without it, or bind a separate database, so previews never
   write to the real one.
4. The Pages project › Settings › Builds › Deploy hooks: add one for the
   branch `main` (named `sshterm-polls-cron`), and
   `npx wrangler secret put PAGES_DEPLOY_HOOK` (in `workers/polls-cron/`)
   with its URL.
5. `npx wrangler deploy` (in `workers/polls-cron/`).
6. The zone `iru-yo.com` › Security › Security rules › Rate limiting rules.
   The Free plan has one rule, which Meishi Next's `/v1/usage` already
   uses, so the polls share it: its expression is
   `(http.request.uri.path eq "/v1/usage") or (http.host eq "sshterm.iru-yo.com" and starts_with(http.request.uri.path, "/api/polls/") and http.request.method eq "POST")`,
   counting by IP, 20 requests per 10 seconds, block for 10 seconds
   (response 429, which the page reads as too many tries). Both count
   against the same per-IP counter.

## Layout

- `public/`: the site, deployed to Cloudflare Pages (build command
  `npm run build`, output directory `public`). `/open` serves `open.html`,
  `/app` serves `app.html`, `/theme` serves `theme.html`, `/terms`,
  `/privacy`, `/contact` and `/desktop` serve `terms.html`, `privacy.html`,
  `contact.html` and `desktop.html` (`ja/` the Japanese).
  `common.js` holds what the pages share: the platform by user agent, the
  language and filling in the strings. `sheet.css` is the look the theme
  pages share (`/theme`, the gallery and the format page) and the terms,
  privacy policy, contact page and sales page use: the paper, the rules, the type, the
  button and the 見本.
- Versions: the zone lets browsers keep `.css`, `.js`, `.png` and `.svg` for
  4 hours without asking (a lower `Cache-Control` from Pages cannot shorten
  it), while pages are asked for every time. So on Pages (`CF_PAGES` set)
  `npm run build` ends with `build/stamp.js`: every page's root-relative
  link to those files and every module's relative import gets
  `?v=<hash of the file as served>`, a module's hash covering its imports'.
  A changed file gets a new URL and the browser loads it; an unchanged one
  keeps its URL and stays cached. It rewrites `public/` in place, so a local
  `npm run build` skips it; a link to a missing file fails the build.
- `test/`: `npm test` (Node 22.13+, for `node:sqlite`) checks the link,
  platform and language rules in `public/open.js` and `public/common.js`,
  and the store URLs in `public/app.js`; the theme page and
  `public/theme-format.js` (with `test/fake-dom.js`, a minimal stand-in for
  the page's DOM).
- `polls/`: the polls' definition (`polls.json`), its rules (`rules.js`),
  the JSON Schemas of the definition and `current.json` (`schema/`), the API
  (`api.js`), the D1 queries (`store.js`) and schema (`migrations/`), and
  the export (`export.js`). `functions/` holds the Pages Function,
  `workers/polls-cron/` the cron Worker; both import `polls/`.
- `public/polls/`: the pages' own `polls.js` and `polls.css`, and
  `token.js`, the token's pattern, which the Functions import too; the build adds
  `current.json`, `index.html` and `<id>.html` (not committed).
- `public/themes/`: `/themes/format` serves `format.html` (with `format.js`
  and `format.css`); `schema/v1.json` is the schema and `example.json` the
  example file shown on the page. `gallery.js` and `gallery.css` are the
  gallery's.
- `docs/`: the sources of the user guides.
- `build/`: the gallery's build (`gallery.js`), the polls' (`polls.js`), the
  guides' (`docs.js`), the HTML template they use (`html.js`), the links'
  versions (`stamp.js`);
  `main.js` is `npm run build`.
- `test/theme-schema.test.js` replays the app's examples against the schema
  (skipping those the manifest marks `not-expressible`);
  `test/theme-format-page.test.js` checks the page's strings, that it loads
  only its own files, its example and theme-link code, and the schema's
  headers. Both use `ajv` (`npm install` first).
- `test/gallery-build.test.js` builds throwaway git repositories
  (`test/themes-repo.js`) into a temporary `public/`;
  `test/gallery-rules.test.js` checks the rules one by one;
  `test/gallery-page.test.js` the strings, the filters and `_headers` as
  Pages applies it. `test/fixtures/presets.json` holds the colours of the
  app's 16 presets. `test/stamp.test.js` checks the versions, also on a
  copy of `public/` with a built gallery.
- `test/polls-*.test.js` check the polls: the definition's rules and both
  schemas (`test/fixtures/polls/` holds a valid definition with `resultsAt`, one with a link
  off the allowed hosts and one with a title too long, which `npm run build`
  must refuse), `current.json` over time, the API and the deadline
  processing on `test/fake-d1.js` (D1's API on `node:sqlite` with the real
  migrations, the clock given), the cron Worker, the pages as a browser runs
  them, `_headers` (`test/headers.js`) and the export. No poll is published
  by the tests: they build into temporary directories.
