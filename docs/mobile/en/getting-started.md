---
title: Install and connect
description: Install the app, see what the host needs, make your first connection step by step, and try the demo mode without a server.
---
No account is needed. Install the app, save a host name and a user name, and you can open a terminal.

## Install the app {#install}

| Device | Where to get it | Name of the app |
|---|---|---|
| iPhone, iPad (iOS 15 or later) | [App Store](https://apps.apple.com/app/id6759213045) | SSH Term X |
| Android phones and tablets | [Google Play](https://play.google.com/store/apps/details?id=com.obuto.sshterm) | SSH Term |

The first launch asks “Use the features for AI coding agents?”.

- “Use them”: you get the agent list, the chat view, kept shells and more. When you use them, a small helper program called stagent is installed in `~/.ssh-term/agent` on the host.
- “Don't use”: the app is a plain SSH client and installs nothing on your hosts. Closing the question without answering does the same.

You can change your mind later with “Agent features” in the settings.

## What the host needs {#host}

The machine you connect to (the host) must be running an SSH server.

| Host | SSH server |
|---|---|
| Linux | Install and start an OpenSSH server (such as `openssh-server`) |
| Mac | Turn on “Remote Login” in System Settings, under “General” → “Sharing” |
| Windows | Install and start the OpenSSH Server of Windows |

Your phone must also be able to reach the host: over the same Wi-Fi, through a VPN, or at an address reachable from the internet. To reach a PC at home from outside, [Tailscale](connections#tailscale) is an easy way.

Have these three ready:

- The host name or IP address
- The user name you log in with on the host
- A password or an SSH key. You can [make a key in the app](keys#generate)

## Make your first connection {#first-connection}

1. Tap “Add Connection” on the home screen.
2. Enter any name in “Name”, the host name or IP address in “Host”, and the user name you log in with in “Username”. “Port” can usually stay at 22.
3. Under “Authentication”, choose “Password” and enter it, or choose “Public Key” and pick a key.
4. Tap “Create”.
5. Tap the new connection on the home screen. A terminal opens.
6. When “Verify the server's identity” appears, check the fingerprint and tap “Trust”. You are not asked again while the host keeps the same key.

![The New Connection screen: name, host, port and username, then the ways to authenticate](/mobile/img/getting-started-form-en.webp "300x649")
![The “Verify the server's identity” dialog with the fingerprint and the Trust button](/mobile/img/getting-started-host-key-en.webp "300x478")

If the connection fails, the screen tells you why. See [Troubleshooting](troubleshooting) for what to do. The other fields of the form are explained in [Connections](connections).

## Try without a server {#demo}

Under “Demo Mode” on the home screen (“Try without a server” while you have no connections), tap “Terminal” or “Filer”. A sample opens that runs entirely on your phone.

![The home screen without connections: Add Connection, and below it two buttons under “Try without a server”](/mobile/img/getting-started-home-en.webp "300x431")

The sample terminal knows commands such as `ls`, `cd`, `cat` and `grep`. Type `help` to list them. It is not a real server, so the chat view is not available.

To hide it, turn off “Show Demo Mode on Home” under “General” in the settings.

## Where to go next {#next}

- [Typing](typing): input methods, keys such as Esc and Ctrl, and command suggestions
- [The terminal](terminal): scroll back, copy and search
- [Kept shells](kept-shells): keep your work when the connection drops
- [Prepare a host](host-setup) and [Agents](agents): follow Claude Code or Codex from your phone

<!-- digest -->
- Install: App Store on iOS 15 or later (named SSH Term X), Google Play on Android (SSH Term). No account.
- The first launch asks “Use the features for AI coding agents?”. “Use them” enables the agent list, chat view, kept shells and more, and installs stagent in `~/.ssh-term/agent` on a host when they are used. “Don't use”, or closing the question, installs nothing. Change it with “Agent features” in the settings.
- The host needs a running SSH server and must be reachable from the phone (same Wi-Fi, VPN, Tailscale and so on). On Mac, turn on “Remote Login”.
- First connection: “Add Connection” on the home screen → name, host, user name, authentication → “Create” → tap the connection → check the fingerprint and “Trust”. The port defaults to 22, the user name to root.
- Demo mode: a sample terminal and filer from the home screen, without a server. `help` lists its commands. No chat view. Hide it under “General” in the settings.
