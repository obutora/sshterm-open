---
title: Troubleshooting
description: What to do when an agent is missing from the list, a host does not connect, or notifications do not arrive.
---
## An agent is not in the list {#agent-missing}

Look at “Not shown here” on the host page first. It gives the reason and what to do. Common causes:

![The agents that are not shown, each with why and what to do](/desktop/img/docs/troubleshooting-not-shown-en.webp "800x498")

| Cause | Fix |
|---|---|
| The host is not prepared | [Prepare it](hosts#prepare) |
| It was started in a terminal opened before that | Start it again in a new terminal |
| It was started without the shell's function, as in `command claude` | Start it as plain `claude` |
| It was started in an ordinary SSH terminal | Start it in a [kept shell](hosts#kept-shells) |
| It runs in an IDE extension or desktop app | The list cannot show it |
| PowerShell does not load your profile | Choose “Let PowerShell load the profile” in the preparation |

## A host does not connect {#connection}

- **Login fails**: check that `ssh <host>` works in a terminal on the same machine. `Match`, `ProxyCommand` and `%` tokens in `~/.ssh/config` are not supported by this app.
- **The host key has changed**: the server may have been replaced, or someone may be intercepting the connection. Ask the server's administrator before you fix `known_hosts`.
- **stagent needs an update**: choose “Retry” in the list. stagent is updated when the app connects again.
- **Git Bash is the default shell**: on the Windows host, set sshd's `DefaultShell` to PowerShell or cmd.

If it connects but the text is garbled, set [“Character encoding”](hosts#encoding) on the host page to the server's.

## Windows blocked stagent.exe {#windows-blocked}

`stagent.exe` is not signed, so Windows may block it.

- **Smart App Control**: turn it off in Windows Security, under “App & browser control”, then choose “Retry”.
- **Your organization's policy**: ask your administrator to allow `stagent.exe`.
- **Microsoft Defender**: add the path shown on screen to the exclusions, or report it to Microsoft as a false positive.

## No notifications {#notifications}

- Check that your OS allows notifications from SSH Term Desktop. On Mac, “Permissions” in the settings shows it.
- Check that “Notification” is on for that state, under “Notifications” in the settings.
- Check that the session is not [muted](notifications#mute).
- The Linux version shows no OS notifications.

## Agents on Mac cannot read files {#mac-files}

If they cannot read Documents, Desktop or external disks, grant Full Disk Access to SSH Term Agent under “Permissions” in the settings. If it still cannot, reopen the session.

## The filer does not work {#filer}

- **The button is disabled**: the filer does not work on hosts reached through WSL. Run sshd inside WSL and connect to that.
- **SFTP is not available**: turn on the SFTP subsystem in the host's sshd.

## Still stuck {#contact}

[Contact us](https://sshterm.iru-yo.com/contact) with the app's version (under “Updates” in the settings), your OS and what happened. Please leave out your license key.

<!-- digest -->
- Agent missing: “Not shown here” on the host page gives the reason. Usually the host is not prepared, the terminal was open before that, the shell's function was bypassed, or it runs in an ordinary SSH terminal. Agents in IDE extensions cannot be shown.
- No connection: test `ssh <host>`. Match, ProxyCommand and % tokens are not supported. If the host key changed, ask the administrator before fixing known_hosts. Garbled text: set “Character encoding” on the host page to the server's.
- Windows blocks the unsigned `stagent.exe`: turn off Smart App Control, have an administrator allow it, or exclude it in Defender.
- No notifications: check the OS permission, “Notifications” in the settings, and muting. None on Linux.
- Protected folders on Mac: grant Full Disk Access to SSH Term Agent; reopen the session if needed.
- The filer needs SFTP and does not work through WSL.
