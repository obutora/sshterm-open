---
title: SSH Term Docs
description: How to use SSH Term on your phone or tablet, feature by feature, from the first connection to typing, kept shells, watching agents, tasks and scheduled runs.
---
New here? Read [Install and connect](getting-started), [Typing](typing) and [Kept shells](kept-shells) in that order, and you can work on your server. To watch Claude Code or Codex from your phone, go on to [Prepare a host](host-setup). If you know what you are looking for, open it from the list below.

Where iOS and Android differ, the page says so. The names of buttons and menus are those of the app in English. For Mac, Windows and Linux, see the [SSH Term Desktop Docs](/desktop/docs).

<!-- digest -->
- What it is: an SSH client for iOS (named SSH Term X) and Android (SSH Term). Besides a terminal and an SFTP file browser, it watches the coding agents on your hosts (Claude Code, Codex and others) and lets you reply and approve.
- How it works: it connects to the host directly over standard SSH, with no relay server and no account. Kept shells and the agent features are handled by stagent, a small helper program installed on the host. Without it, the app works as an ordinary SSH client.
- Terms: host = the machine you connect to. Kept shell = a shell that keeps running on the host when the connection drops. Agent features = the agent list, chat view, notifications and so on. Task = a working folder and branch tied to an issue, a PR or a name.
- SSH Term Desktop is a separate app with its own docs.
