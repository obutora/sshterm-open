---
title: Kept shells
search: Keep an SSH shell running when your phone disconnects
description: Start a shell that keeps running on the host when the connection drops, return to it, end it, bring back stopped ones, and see how reconnecting works.
---
A kept shell keeps running on the host when the connection drops or you close the app. Connect again and carry on where you were. Start something long and put your phone away.

A small helper program on the host, stagent, holds the shell. You don't need tmux.

## Use a kept shell {#turn-on}

1. Turn on “Agent features” in the settings. Kept shells are one of them.
2. Long-press the connection on the home screen to edit it.
3. Turn on “Keep the shell on the host” and tap “Save”.

The setting belongs to each connection and is off at first. Close and reopen tabs that are already open to make them kept shells. The first connection installs stagent in `~/.ssh-term/agent` on the host.

It works on these hosts:

| Host | Works |
|---|---|
| Linux, Mac | Yes |
| Windows | Yes, if the default shell of SSH is Command Prompt or PowerShell. Not with Git Bash |
| WSL | Yes, but WSL can stop some time after you disconnect, and the shell goes with it |

Kept shells need a connection whose [character encoding](connections#encoding) is UTF-8, because stagent works in UTF-8 only. With another encoding, “Keep the shell on the host” is not available and a plain SSH shell opens.

In kept shells on Windows, tools reached through a junction (a link to a folder) that you created, such as scoop shims, may not run.

[Prepare a host](host-setup) explains the settings for WSL, and for Linux hosts that stop your programs when you log out.

## Check that the shell is kept {#marks}

In the “Open tabs” list, the tab of a kept shell has a pin beside its name. The tabs along the top of the screen do not show it.

![Open tabs, with a pin beside the name of the kept shell's tab](/mobile/img/kept-shells-mark-en.webp "300x267")

If the shell could not be kept, a warning mark (“Not kept on the host”) is in the same place. Tap it to see why. That tab is plain SSH, and its shell ends when the connection drops.

## Reconnecting {#reconnect}

When the connection drops, the app reconnects by itself, with kept shells and ordinary terminals alike.

- It tries up to 10 times over about 100 seconds. While it waits between tries, “Reconnect now” tries at once.
- If it cannot connect, it stops and shows “Retry”.
- It also reconnects when you switch between Wi-Fi and mobile data, and when you return to the app and the connection is gone.
- It does not keep trying after a failed login or a host key that was not confirmed.

On Android, the connection stays up in the background until 15 minutes after your last input. Meanwhile, a notification titled “SSH Term” shows the number of active connections.

What you get after reconnecting:

| | After reconnecting |
|---|---|
| Kept shell | The same shell, with the output you missed |
| Ordinary terminal | A new shell. What was running before has ended |

When you return to a kept shell, neither “Initial Commands” nor “Reconnect Commands” of the connection are sent.

## Close the tab {#close}

Closing the tab of a kept shell asks what to do.

- “Keep running on host” closes only the tab. The shell keeps running.
- “End kept shell” ends the shell. Whatever runs in it stops.

![The “Close this tab?” dialog with End kept shell and Keep running on host](/mobile/img/kept-shells-close-en.webp "300x365")

Tick “Do this from now on” and you are not asked again. Change it with “Closing a kept shell's tab” under “Agent” in the settings.

If you end the shell with `exit`, a new shell opens in the same tab.

## Bring back what you closed {#undo}

Tap “Undo” right after closing, and the tab returns to its place. This also works after “End kept shell”. If you missed it, use “Recently closed” under the list of open tabs.

You have 30 seconds at first. “Bring back closed tabs for” in the settings offers off, and 10 seconds to 10 minutes. A shell closed with “End kept shell” ends once this time is up, or at once if it is off.

A terminal that is not a kept shell ends when you close it and cannot be brought back.

## Return to a shell you left running {#return}

You can open the kept shells on a host even when they have no tab.

1. Open “Agent” on the home screen.
2. Under the host's card, tap “View N ended · N kept shells”.
3. Pick one under “Kept shells” and tap “Open in terminal”.

![The list of kept shells, each with Open in terminal, Command for your terminal and End](/mobile/img/kept-shells-list-en.webp "300x569")

While tabs are open, the same host cards are under the tab count at the top → “New Tab” → “Connections”.

“End” ends that shell. The [list of open tabs](tabs) also shows each host's kept shells below the tabs.

Kept shells stay on the host, so you can open the same one from another phone or from SSH Term Desktop, even at the same time.

Your own terminal can open it too. “[Command for your terminal…](agents#open-elsewhere)” in the same list gives you the command to copy.

“[Play back](playback)” in the tab's menu goes back in time through the output, for example of the time you were away.

To tell them apart, long-press the tab and choose “Set nickname”. It can be up to 40 characters, and your other devices show the same name.

## Restore stopped shells {#restore}

When a host reboots, its kept shells stop. On Linux and Mac hosts, bring them back from “Stopped shells” in “Ended agents and kept shells”. They leave the list after 7 days.

- “Restore” opens a new shell in the last folder, with the same nickname. A program that was running starts once, and only if the host's rules allow it. “Restoring runs” shows what will start.
- “Shell only” restores without starting the program.
- “Remove” takes it off the list.

Turn on “Restore kept shells by themselves after the host restarts” on the same screen to do this automatically. It is off at first.

A tab that is still open gets its shell back when it reconnects, whatever this setting says. A program the rules allow starts once as well. The list and the automatic setting are for shells without an open tab.

Stopped agents are never resumed by themselves; see [Agents](agents) for resuming them.

## Kept shells and tmux {#tmux}

To keep your work running, a kept shell is enough. Unlike tmux, it needs no setup on the host and no `attach`.

- If you want to split one screen, or already use tmux, go on using it. It also runs inside a kept shell.
- On hosts where you don't want stagent, use tmux. Put `tmux attach || tmux new` in “Initial Commands” of the connection, and every connection takes you back to your work.

A reboot of the host stops both kinds of shell.

<!-- digest -->
- A kept shell keeps running on the host when the connection drops or the app closes. stagent holds it. No tmux needed.
- Turn on: “Agent features” in the settings, then “Keep the shell on the host” in the connection (per connection, off by default). Reopen tabs that are already open.
- Hosts: Linux, Mac, Windows (default shell cmd or PowerShell, not Git Bash). On Windows, tools reached through a junction you created, such as scoop shims, may not run. WSL may stop after you disconnect. Not available if the connection's “Character encoding” is not UTF-8.
- Reconnecting: up to 10 automatic tries over about 100 seconds. A kept shell comes back as it was, with missed output; an ordinary terminal gets a new shell. Android keeps the connection in the background until 15 minutes after the last input.
- Closing the tab: “Keep running on host” or “End kept shell”; asks each time by default. Closed ones can be brought back for 30 seconds (off, or 10 seconds to 10 minutes).
- Return: “Agent” on the home screen → “View N ended · N kept shells” under the host's card → “Open in terminal”. While tabs are open, the same card is under the tab count → “New Tab” → “Connections”. Other devices and SSH Term Desktop can open the same shell, and so can your own terminal with “Command for your terminal…” (`stagent attach`).
- “Play back” in the tab's menu shows the kept output at any past time.
- A host reboot stops them. On Linux and Mac hosts, restore them from “Stopped shells” within 7 days. Automatic restore is off by default. A tab that is still open gets its shell back on reconnecting, whatever the setting.
- Commands after connecting are sent only to a new shell.
