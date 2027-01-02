---
title: Network activity
search: Where SSH Term connects, what it sends, and how to stop it
description: Where SSH Term, SSH Term Desktop and stagent connect, when, what they send and how to stop it, and how to watch the connections yourself.
---
Where SSH Term, SSH Term Desktop and stagent connect, what they send, and how to stop it. License checks and the notification services you set up are listed too. The same list is in the app, under “Network activity” in the settings.

![“Network activity” in the settings: each entry with whether it is on, the last time, the destination, what is sent and how to stop it](/desktop/img/docs/network-settings-en.webp "672x652")

## What the apps and stagent send {#requests}

### SSH connections {#ssh}

**Mobile app, SSH Term Desktop**

- **To**: The hosts you added, and the jump hosts on the way
- **When**: When you open a host, and while the app watches its agents or reconnects, including at launch
- **What is sent**: What you type, files, commands and replies to agents, encrypted by SSH and sent straight to the host
- **How to stop it**: Disconnect the host, or delete it from the app

### Move to a New Phone {#phone-transfer}

**Mobile app**

- **To**: Your other phone, on the same local network
- **When**: Only while you move to a new phone
- **What is sent**: Hosts with their passwords, SSH keys, settings and command history, end-to-end encrypted
- **How to stop it**: Close the screen

### Polls and announcements {#polls}

**Mobile app** — Happens without you doing anything

- **To**: The SSH Term site (`sshterm.iru-yo.com`)
- **When**: At launch or when you return to the app, at most once a day
- **What is sent**: Only the request for one file (/polls/current.json)
- **How to stop it**: Turn off “Show polls” in Settings › About

### Google Fonts {#fonts}

**Mobile app** — Happens without you doing anything

- **To**: Google (`fonts.gstatic.com`)
- **When**: The first time a font is needed, including the app's own font at first launch. It is then kept on the device
- **What is sent**: Only the request for the font file
- **How to stop it**: There is no switch. Without a connection, the device's own fonts are used

### App Store and Google Play {#store}

**Mobile app** — Happens without you doing anything

- **To**: The store of your device, through the OS
- **When**: At launch, to finish a tip that was left unfinished. Also when you open Support Development or rate the app
- **What is sent**: The question about unfinished purchases and products, and the purchase you make. Apple or Google handles the payment
- **How to stop it**: There is no switch for the check at launch. Nothing is bought unless you buy it

### Diagnostics of Google's libraries (Android) {#google-diagnostics}

**Mobile app** — Happens without you doing anything

- **To**: Google (`firebaselogging.googleapis.com`)
- **When**: When Google's parts for purchases (Play Billing, also used at launch) or for reading QR codes (ML Kit) run. Google's code decides when to send
- **What is sent**: Usage and performance of those parts, with device and app information, as Google defines. SSH Term does not hand them your hosts, keys or terminal contents
- **How to stop it**: SSH Term has no switch for it. The iOS version does not include these parts

### Trial check {#trial}

**SSH Term Desktop** — Happens without you doing anything

- **To**: The SSH Term license server (`sshterm.iru-yo.com`)
- **When**: At launch, until this machine has its trial certificate (normally once)
- **What is sent**: A machine ID made from the identifier your OS gives the machine
- **How to stop it**: There is no switch. Without a connection, the trial is counted on this machine and the check is tried again at the next launch

### License check {#registration}

**SSH Term Desktop**

- **To**: The SSH Term license server (`sshterm.iru-yo.com`)
- **When**: While a license key is entered: at launch, at most once a day, and when you press the check button
- **What is sent**: Your license key and the machine ID
- **How to stop it**: It is needed to use a license key, so there is no switch

### List of refunded purchases {#revocations}

**SSH Term Desktop**

- **To**: The SSH Term license server (`sshterm.iru-yo.com`)
- **When**: While a license key is entered: at launch, at most once a day
- **What is sent**: Only the request for the list. The app checks on this machine whether your key is on it
- **How to stop it**: There is no switch

### App updates {#update}

**SSH Term Desktop** — Happens without you doing anything

- **To**: GitHub (releases of obutora/sshterm-desktop) (`api.github.com`, `github.com`, `*.githubusercontent.com`)
- **When**: At launch, every 6 hours, and when you press Check Now. A newer version is downloaded
- **What is sent**: Only the requests for the release list and the download
- **How to stop it**: There is no switch. A copy from the Microsoft Store does not do this; the Store updates it

### Downloading stagent with the app {#stagent-by-app}

**Mobile app, SSH Term Desktop**

- **To**: GitHub (releases of obutora/stagent) (`github.com`, `*.githubusercontent.com`)
- **When**: When stagent is set up or updated and your host could not download it
- **What is sent**: Only the request for the file. The app then sends the file to your host over SSH
- **How to stop it**: Do not set up or update stagent on the host

### Downloading stagent with the host {#stagent-by-host}

**stagent (on your host)**

- **To**: GitHub (releases of obutora/stagent) (`github.com`, `*.githubusercontent.com`)
- **When**: When the app sets up or updates stagent on your host. stagent itself never looks for updates
- **What is sent**: Only the request for the file, made with curl, wget or PowerShell on the host
- **How to stop it**: Do not set up or update stagent on the host

### Push notifications through ntfy {#ntfy}

**stagent (on your host)**

- **To**: ntfy.sh, or the ntfy server you set (`ntfy.sh`)
- **When**: While push notifications are on, when an agent needs you, finishes or fails, and for the other kinds you chose
- **What is sent**: The names of the connection, task, scheduled run, agent and folder, the nickname (often the first line of the first prompt) and a short text, such as the tool waiting for approval or the start of the agent's question. Also IDs of the host and session. “What notifications carry” in the push notification settings can leave out the names and the text.
- **How to stop it**: Turn off push notifications in the mobile app, or remove ntfy there

### Notifications to Discord, Slack or Telegram {#chat}

**stagent (on your host)**

- **To**: The one service you set up (`discord.com`, `hooks.slack.com`, `api.telegram.org`)
- **When**: When a push notification is sent, and to mark it as done once you have answered
- **What is sent**: The same as ntfy
- **How to stop it**: Remove the chat destination in the mobile app's push notification settings

### Notifications to a webhook {#webhook}

**stagent (on your host)**

- **To**: The URL you wrote in stagent's config file
- **When**: When a push notification is sent
- **What is sent**: The same as ntfy, as JSON, with the headers you wrote
- **How to stop it**: Turn off notify.webhook in stagent's config file

### Measuring limits with the private API {#private-api}

**stagent (on your host)**

- **To**: Anthropic for Claude, OpenAI for Codex (`api.anthropic.com`, `chatgpt.com`)
- **When**: Only if you turned it on for that agent: while the app is in front, at most every 15 minutes, or when you open the usage screen
- **What is sent**: That agent's login token, sent to its own provider
- **How to stop it**: Turn off the private API under Usage in the mobile app

### Ports, browsers and emulators on the same machine {#loopback}

**Mobile app, SSH Term Desktop, stagent (on your host)**

- **To**: The machine itself (127.0.0.1). It does not leave the machine; between the app and the host it goes through SSH
- **When**: When a session on the host listens on a port, and when you use port forwards or the host's screen
- **What is sent**: A request that checks whether the port shows a page, and what you do in the page, browser or emulator
- **How to stop it**: Close the forward or the host's screen

## Links that only open your browser {#links}

### SSH Term site {#site}

**Mobile app, SSH Term Desktop**

- **To**: User guide, themes, purchase, contact, terms and polls (`sshterm.iru-yo.com`)
- **When**: When you tap or click the link
- **What is sent**: An ordinary page view. A poll's link also carries a token made for that poll alone, so that an answer counts once
- **How to stop it**: Do not open the link

### Registering a license {#license-pages}

**SSH Term Desktop**

- **To**: The SSH Term license server, then Google or GitHub to sign in (`sshterm.iru-yo.com`)
- **When**: When you link a purchase or open the list of registered machines
- **What is sent**: Your license key, the machine ID, the OS, the model name and the language
- **How to stop it**: Do not open the link

### Other sites the app links to {#other-pages}

**Mobile app, SSH Term Desktop**

- **To**: The contact form, stores, X, and the pages of the tools the app mentions (`docs.google.com`, `iru-yo.com`, `apps.apple.com`, `play.google.com`, `x.com`, `github.com`, `zellij.dev`, `tailscale.com`, `iterm2colorschemes.com`, `windowsterminalthemes.dev`, `discord.gg`, `discord.com`)
- **When**: When you tap or click the link
- **What is sent**: An ordinary page view. Writing on X also fills in the text you can edit
- **How to stop it**: Do not open the link

### Links in the terminal and chat {#your-links}

**Mobile app, SSH Term Desktop**

- **To**: The page the link names
- **When**: When you open the link, or a program on the host asks the app to open one
- **What is sent**: An ordinary page view. Images in replies are not loaded
- **How to stop it**: Do not open the link

## Sent by other programs {#other-programs}

### gh and git {#gh-git}

**stagent (on your host)**

- **To**: GitHub, or the server your repository uses
- **When**: When you open Issues or PRs, or create, relay or clean up a task
- **What is sent**: The programs' own requests, with the login they already have on the host
- **How to stop it**: Do not use these features, or log gh out on the host

### Coding agents {#agents}

**stagent (on your host)**

- **To**: The provider of each agent, such as Anthropic or OpenAI
- **When**: While the agent works on your host
- **What is sent**: What the agent itself sends. It does not pass through SSH Term's servers
- **How to stop it**: Follow the settings of each agent

### Limits reported by agy and omp {#agent-usage}

**stagent (on your host)**

- **To**: Google for agy, and the providers omp is logged in to
- **When**: If agy or omp is installed on the host: while the app is in front, at most every 15 minutes, or when you open the usage screen
- **What is sent**: What those programs send when stagent runs their usage command
- **How to stop it**: There is no switch. It does not happen if neither program is installed

### The OS and the stores {#os}

**Mobile app, SSH Term Desktop**

- **To**: Apple, Google or Microsoft
- **When**: When the store updates the app, and when the app crashes if you allowed sharing
- **What is sent**: What the OS decides, such as crash reports. SSH Term includes no crash-reporting library
- **How to stop it**: Change the sharing and update settings of the OS or the store

## Check it yourself {#check}

“Network activity” in the app says whether each is on and when the app last connected. To watch the connections themselves:

- **iPhone and iPad**: turn on Settings › Privacy & Security › App Privacy Report and use the app for a while. It lists the domains SSH Term contacted.
- **Android**: use a firewall app that shows connections, such as PCAPdroid, and pick SSH Term. What Google's libraries send shows there too.
- **Mac**: run `lsof -nP -i -a -c sshterm` in Terminal to list the open connections.
- **Linux**: run `ss -tnp | grep sshterm`.
- **Windows**: open Resource Monitor, Network, and select sshterm-desktop.
- **stagent on a host**: run `lsof -nP -i -a -c stagent` on a Mac or `ss -tnp | grep stagent` on Linux. The notification destinations and the private API setting are in `~/.ssh-term/agent/config.json` on the host.

You can also see where SSH Term Desktop sends HTTP with a proxy. Run one such as [mitmproxy](https://mitmproxy.org/), quit the app, and start it with the proxy's address. SSH connections do not go through it.

```sh
HTTPS_PROXY=http://127.0.0.1:8080 "/Applications/SSH Term Desktop.app/Contents/MacOS/sshterm-desktop"
```

The contents are encrypted and the app does not trust the proxy's certificate, so you see the destination hosts only and the requests fail. Start the app normally afterwards.

In the source code, an automated test fails when a change sends to a destination that is not on this list. It cannot stop what the OS, the stores or Google's libraries send on their own.

<!-- digest -->
- Settings › Network activity (under About in the mobile app) lists where the app connects, what it sends, how to stop it, whether it is on, and the last time.
- Without you doing anything: the mobile app reads the poll file (can be turned off), fetches Google Fonts, asks the store, and on Android Google's libraries may send diagnostics. SSH Term Desktop checks the trial and looks for updates on GitHub.
- With a license key entered, the key and a machine ID go to the license server.
- Notifications are sent by stagent on your host to the ntfy, Discord, Slack, Telegram or webhook you set up. By default it sends none.
