---
title: Security and privacy
description: App lock, how passwords and keys are stored, checking a server's key, and what leaves the app.
---
SSH connections go straight from your phone to the host, or through the jump host you chose. They never pass through the developer's servers.

## Turn on the app lock {#app-lock}

Open “App Lock” under “Security” in the settings, turn on the switch and enter a PIN of 4 to 8 digits twice. It is off at first.

The app locks:

- when you start it
- when you come back after being away for the number of seconds you set

The lock screen appears over whatever page is open. Once you unlock, you are back on that page.

> Up to version 2.97.0, leaving the app and coming back does not lock it. Update the app, or close it before you put the phone down.

Unlock with the PIN. On devices that support it, you can also tap the button on the screen and use biometrics or the device's passcode.

![The lock screen: the PIN field, the Verify button and the biometrics button below](/mobile/img/security-lock-en.webp "300x338")
![The App Lock page: the switch, Change PIN, the background threshold and the maximum attempts](/mobile/img/security-app-lock-en.webp "300x338")

| Item | Range | Default |
|---|---|---|
| Background threshold | 10–300 s | 30 s |
| Max attempts | 3–10 | 5 |
| Lock after too many tries | Fixed | 5 min |

If you reach the limit of wrong PINs, you cannot try for 5 minutes. The biometrics button is not shown during that time either. After the 5 minutes, enter the right PIN or use biometrics: one more wrong PIN starts another 5 minutes.

With the app lock on, the app also asks for biometrics or the device's passcode before it backs up a private key, exports to the desktop app, or moves to a new phone with a registered transfer password.

## If you forget the PIN {#forgot-pin}

There is no way to reset the PIN. Changing it and turning the app lock off both need the current one.

- **If biometrics or the passcode still opens the app**: open it, then [move to a new phone](transfer#new-phone) or back up the settings and keys you need. The app lock does not move with them.
- **If you cannot open it**: there is no way in without the PIN. Erasing the app's data lets you start over, but also erases the saved connections, passwords, keys and settings.

## How passwords and keys are stored {#storage}

Saved connections, passwords, private keys, the command history and push notification destinations are stored encrypted on the phone. The encryption key is in the OS keychain on iPhone and iPad, and in storage protected by the Keystore on Android.

- A private key leaves the phone when you back it up, move to a new phone or export it to the desktop app. See [Keys](keys). Apart from that, the device backup your OS makes may include the data, still encrypted.
- A settings backup has no passwords or keys in it.
- On Android, encrypted data may not open after it is restored from a device backup. When you change phones, use [Move to a New Phone](transfer#new-phone).

If you do not want a command history, turn off “Save Command History” under “Command History” in the settings.

## Check a server's key {#host-keys}

The first time you connect to a server, “Verify the server's identity” appears. Check that the fingerprint is the server's own, then tap “Trust”. This command on the server prints the values to compare:

```
ssh-keygen -lf /etc/ssh/ssh_host_*_key.pub
```

A key you trust is checked on every connection. If the server shows a different one, the connection is blocked and “Server key changed” appears.

- Tap “Trust the new key” only if you know why it changed, for example because the server was reinstalled or its keys were made again.
- If you do not know why, tap “Cancel” and ask the server's administrator. Someone may be intercepting the connection.

## What leaves the app {#network}

The app does not collect or send usage data or crash reports. Besides SSH, the app or your host connects mainly in these cases. [Network activity](network) lists every destination, what is sent, how to stop it and how to check it yourself.

| To | When | What |
|---|---|---|
| ntfy, Slack, Discord, Telegram | When [push notifications](notifications) are on | The host sends notifications. They carry what you chose under “[What notifications carry](notifications#content)”: at most the names of the host, project, task and schedule, the nickname (which may be the first line of your first prompt), tool names and an agent's question. The IDs of the host and the session are always there |
| sshterm.iru-yo.com | At most once a day | Reads a file of polls and announcements. Nothing is sent |
| GitHub | When stagent, a small helper program, is installed on a host | Downloads stagent, on the host or, if that fails, on the phone |
| GitHub | When you use the [GitHub screen or tasks](tasks) | `gh` on the host talks to GitHub |
| Anthropic, OpenAI, Google | When [usage limits](usage) are measured | The host asks for them. Measuring with the private API, off at first, uses the agent's login token |
| App Store, Google Play | At launch, to finish tips left unfinished, and for tips and reviews | Handles the purchase or review |
| Google (Android only) | When the Google libraries for purchases or for reading QR codes run | Diagnostics on how the library is used and performs. Google decides what is in them |
| Google Fonts | The first time you use a font that does not come with the app | Downloads the font. Even with the default settings, this includes the fonts for the app's screens, Japanese and similar text, and symbols (Noto Sans) |

To stop reading the polls file, turn off “Show polls” under “About” in the settings. Tapping a poll opens your browser, and you answer on that page. The link has a random string, different for each poll, so that one person is not counted twice.

The theme gallery, the contact form and the terms open in your browser when you tap them.

## What goes on your hosts {#on-host}

Using the agent features or kept shells puts stagent on the host, in `~/.ssh-term/agent`. Preparing a host also adds lines to the settings files of the shell and the agents, after showing you the changes. With the agent features off, nothing is installed on your hosts. To remove everything, use [“Leave SSH Term”](leave).

Each time an agent's turn starts, the tracked and untracked files of its work tree (not the ignored ones) are recorded in that repository under `refs/stagent/`, so that you can [restore them](playback#restore). By default they are deleted after 3 days, and also when you clean up the host in “Leave SSH Term”. They are not sent off the host.

## Connections from other apps (Android) {#external}

With “Connect via Intent” on, under “External App Integration” in the settings, apps such as Tasker can open a saved connection. It is off at first, and requests are ignored while it is off. If the app lock is on, you unlock first.

<!-- digest -->
- SSH goes straight from the phone to the host, never through the developer's servers. No usage data or crash reports are sent.
- App lock: “App Lock” under “Security” in the settings. Off at first. PIN of 4–8 digits; biometrics or the device's passcode also unlock.
- Locks at start and after 30 s away (10–300 s). The lock screen covers any open page, and unlocking returns to it. Up to 2.97.0, coming back does not lock it. 5 wrong PINs (3–10) mean a 5-minute wait.
- A forgotten PIN cannot be reset. If biometrics still opens the app, transfer or back up. If not, the only way is to erase the app's data, connections and keys included.
- Connections, passwords, private keys and the command history are stored encrypted; the encryption key is in the iOS keychain or the Android Keystore. The OS's device backup may include them, still encrypted.
- Server keys: you trust one the first time, and it is checked every time after. If it changes, the connection is blocked with “Server key changed”.
- Other traffic: push destinations (from the host, with what you chose under “What notifications carry” and the IDs of the host and session), the polls file (read at most once a day, can be turned off), GitHub (stagent, and `gh` on the host), usage limits (from the host to Anthropic, OpenAI or Google), the stores (at launch, tips, reviews), Google Fonts (including the default Noto Sans), and on Android diagnostics of Google's libraries. The full list is under “About” → “Network activity” in the settings.
- Left on your hosts: stagent (`~/.ssh-term/agent`), the lines added by the preparation, and files recorded before each turn (`refs/stagent/` in the repository, 3 days). “Leave SSH Term” removes them.
- “Connect via Intent” on Android is off at first.
