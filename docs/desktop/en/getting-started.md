---
title: Install and start
description: Install SSH Term Desktop on Mac, Windows or Linux, and get your first agent into the list.
---
No sign-up and no card. Every feature works for 14 days from the first launch.

## Install on Mac {#mac}

Needs macOS 13 or later (Apple Silicon or Intel).

1. Download and open [SSHTermDesktop.dmg](https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop.dmg), and put the app in Applications.
2. Start it from Applications. If you open it from anywhere else, it offers to move itself. Until it is moved, it does not update itself or launch at login.

## Install on Windows {#windows}

Needs Windows 11 (x64). Admin rights are not needed.

1. Run [SSHTermDesktop-Setup.exe](https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-Setup.exe).
2. If you see “Windows protected your PC”, choose “More info”, then “Run anyway”. Windows asks because the installer is not signed.

You can also install it from the [Microsoft Store](https://apps.microsoft.com/detail/9P4D7JP4VDQ7). That warning does not appear, and the Store updates the app. New versions can arrive there later.

If Windows blocks `stagent.exe`, see [Troubleshooting](troubleshooting#windows-blocked).

## Install on Linux {#linux}

Needs x86_64 and glibc 2.39 or later (Ubuntu 24.04+, Fedora 40+, Arch and others), on Wayland or X11. Run these one line at a time:

```
mkdir -p ~/.local/share
curl -fsSL -o /tmp/sshterm.tar.gz https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-linux-x86_64.tar.gz
tar -xzf /tmp/sshterm.tar.gz -C ~/.local/share
~/.local/share/sshterm-desktop/sshterm-desktop
```

After the first start, you can also open it from your app launcher. The Linux version does not have:

- OS notifications or a tray icon
- Launch at login
- Saved passwords (it does not use an OS keychain, so it asks each time you connect)
- Window transparency and blur

## First launch {#first-run}

The list on the left shows “Local machine” and the hosts in `~/.ssh/config`. The app connects to the local machine by itself and installs its helper, stagent, in `~/.ssh-term/agent`.

![The app window: agents under their hosts on the left, one agent's conversation with its approval buttons on the right](/desktop/img/docs/getting-started-window-en.webp "800x497")

To see your agents, prepare the host once:

1. Open the host page of “Local machine” from the list.
2. Under “Prepare this host”, choose “Make the agents on this host available”.
3. Check the files that will change (your shell's settings and the agents' hooks), then choose “Set up”.
4. Start `claude` or `codex` in a new terminal. It appears in the list.

![“Prepare this host” on the host page, with the files to change and “Set up”](/desktop/img/docs/getting-started-prepare-en.webp "800x449")

[Prepare a host](hosts#prepare) explains what this does.

## Grant permissions on Mac {#mac-permissions}

“System permissions” opens on the first launch. Later, open it from “Grant System Permissions…” in the app menu, or from “Permissions” in the settings.

![“Permissions” in the settings: notifications and Full Disk Access granted, screen recording not granted](/desktop/img/docs/getting-started-permissions-en.webp "672x279")

| Permission | Granted to | Used for |
|---|---|---|
| Notifications | SSH Term Desktop | Telling you when an agent needs you or finishes |
| Full Disk Access | SSH Term Agent | Letting local shells and agents read and write Documents, Desktop, external disks and so on |
| Screen & System Audio Recording | SSH Term Agent | Letting local agents take screenshots and the like |

You can skip the ones you don't need. Sessions started by an earlier version of the app get the permissions once you reopen them.

## Change the language {#language}

The app follows your OS at first. Under “Language” in the settings you can pick English, Japanese, Korean, Simplified Chinese, Traditional Chinese or Vietnamese.

<!-- digest -->
- Mac (macOS 13+): open the DMG and put the app in Applications. Elsewhere, self-update and launch at login do not work.
- Windows 11 (x64): run Setup.exe. No admin rights. For SmartScreen, choose “More info” → “Run anyway”. Also in the Microsoft Store, without that warning.
- Linux (x86_64, glibc 2.39+): unpack the tar.gz into `~/.local/share` and run `sshterm-desktop/sshterm-desktop`. No OS notifications, tray icon, launch at login, saved passwords or transparency.
- First step: host page → “Make the agents on this host available” → check the files to change → “Set up” → start an agent in a new terminal, and it appears in the list.
- Mac permissions, all optional: Notifications for SSH Term Desktop; Full Disk Access and screen recording for SSH Term Agent.
- Six interface languages, under “Language” in the settings.
