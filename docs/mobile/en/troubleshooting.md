---
title: Troubleshooting
search: SSH does not connect or keeps dropping: what to do
description: What to do when a host does not connect, sessions drop, tmux does not scroll, typing fails, or agents and notifications do not appear.
---
## A host does not connect {#connection}

Find the reason shown in the terminal:

| It says | Check |
|---|---|
| Authentication failed | The user name, password and [key](keys). Is the public key registered on the host? |
| The server closed the connection before authentication | After several failures a server may refuse you for a while. Wait and try again |
| Cannot reach the server | Is the server running? Is the phone on the same network or VPN? |
| The server refused the connection | Is an SSH server running on that port? Check the port in the [connection](connections) |
| The connection timed out | The host's address, and any firewall |
| Host name not found | Typos in the host name, and the DNS settings |
| No network | The phone's Wi-Fi, mobile data and VPN |
| The SSH handshake failed | Whether the server uses a method the app does not support |
| The connection to go through (jump host) is no longer saved | Choose the jump host again in the connection's settings |
| It does not forward connections to the next host | `AllowTcpForwarding` and `PermitOpen` in the jump host's `sshd_config` |

If the message starts with “Jump host …”, the failure is at the jump host, not at the host you are connecting to.

Once fixed, tap “Retry”.

![“Could not connect” in the terminal, with the reason, a failed authentication, and the Retry button](/mobile/img/troubleshooting-failed-en.webp "300x462")

## It says the server key changed {#host-key}

Tap “Trust the new key” only if you know why, for example because the server was reinstalled. If you do not, stay disconnected and ask its administrator. See [Check a server's key](security#host-keys).

If the agent list says “Waiting for confirmation: this host's key needs checking”, tap “Check”.

## An old server does not connect {#legacy}

If a server supports only old methods such as SHA-1 or CBC, the app shows the reason and how to fix the server. If you cannot fix it, tap “Allow legacy algorithms for this connection and reconnect”. These methods are weak, so this applies to that connection only. You can turn it off again in the connection's settings.

If only RSA key authentication fails on a server older than OpenSSH 7.2, turn on “Allow legacy algorithms for this connection” in the connection.

## Sessions drop often {#drops}

- **Keep the shell when the connection drops**: use a [kept shell](kept-shells). Turn on “Keep the shell on the host” in the connection's settings and open the tab again. The shell keeps running on the host, and you continue where you were after reconnecting.
- **You use tmux or similar**: put a command such as `tmux attach` in “Reconnect Commands” in the connection's settings.
- **It drops when you leave the app**: Android keeps the connection in the background for 15 minutes after you last did something. On iPhone and iPad it can drop sooner. If it is gone when you come back, the app reconnects. To stay away longer, use a kept shell or tmux.
- **It drops when you are moving**: the app reconnects by itself when you switch between Wi-Fi and mobile data. A VPN app that gives the host a fixed address can also help.

The app keeps trying to reconnect for about 100 seconds, then stops. After that, tap “Retry” or open the tab again.

“Sessions disconnecting often?” under “Help” on the home screen has the same advice.

## Scrolling does not work in tmux {#tmux-scroll}

Add this line to `~/.tmux.conf` on the host, then load it with `tmux source-file ~/.tmux.conf`.

```
set -g mouse on
```

Without it, enter tmux's copy mode with `Ctrl+b`, `[`, and swipe there. For scrolling in general, see [Terminal](terminal).

## Typing does not work well {#typing}

- **You cannot type Japanese, Korean or Chinese**: tap “IME” on the mode bar, type in the box that appears and send it. On a hardware keyboard, press `Ctrl+E`.
- **`Ctrl+E` or `Ctrl+R` does not reach the shell**: the app uses them. Turn `Ctrl+E` off or change it under “Keyboard Shortcuts” in the settings. For `Ctrl+R`, turn off “Ctrl+R opens in-app history” under “Command History”.
- **The keys or bars are missing**: turn on “Key toolbar” and “Mode bar” under “Input Assist Toolbar” in the settings. On a wide screen with a hardware keyboard, tap “Keys” at the bottom right.
- **Text is garbled**: the server may not use UTF-8. Choose its encoding under [“Character encoding”](connections#encoding) in the connection.
- **Characters show as boxes**: choose a font for that language in “CJK Font (Fallback)” under “Text” in the settings.

How to type is on [Typing](typing), and the shortcuts are on [Wide screens and keyboards](wide#keyboard).

## An agent is not in the list {#agent-missing}

Check that “Agent features” is on in the settings. Then, under “Agent” on the home screen, tap the line on the host's card that says how many agents are not shown here. It gives the reason and what to do.

![The “Agents not shown here” sheet: why each agent is missing and what to do](/mobile/img/troubleshooting-missing-en.webp "300x478")

| Cause | Fix |
|---|---|
| The host is not prepared | [Prepare it](host-setup) |
| It was started in a terminal opened before that | Open a new terminal on the PC and start it again |
| It was started without the shell's function, as in `command claude` | Start it as plain `claude` |
| It was started in an ordinary SSH terminal | Start it in a [kept shell](kept-shells) |
| It runs in an IDE extension or desktop app | The list cannot show it |

If the card says stagent needs an update, follow the card to update it. stagent is the small helper program that watches the agents on the host. See also [Agents](agents).

## Notifications do not arrive {#notifications}

- Check that “Push notifications” is on in the settings and that the host says “Sending”. If it says “Needs preparing”, [prepare the host](host-setup).
- Tap “Send a test” on the same page. If it does not arrive, go through “Things to check” on the screen.
- Check that the OS allows notifications from the app that receives them: ntfy, Slack, Discord or Telegram. They come from that app, not from SSH Term.
- No pushes come while you are at the PC, or while SSH Term is open in front and watching the host.
- Check that the session is not set to “Mute”.

See [Notifications](notifications) for more.

## The filer does not work {#filer}

If it says SFTP is not available, follow the hints on the screen to turn on SFTP on the server. The filer does not work on connections that reach WSL through Windows' SSH server. See [Filer](filer).

## You forgot the app lock PIN {#pin}

The PIN cannot be reset. What you can do is under [If you forget the PIN](security#forgot-pin).

## Still stuck {#contact}

“Contact Us” under “About” in the settings opens a form. Write the app's version (at the very bottom of the settings), your phone and its OS, the host's OS, the message you saw and what happened. Please leave out passwords, keys and tokens.

<!-- digest -->
- No connection: the terminal shows the reason. Authentication = user name, password, key; cannot reach = server, network, VPN; refused = port and sshd; timed out = address and firewall; host name not found = typos and DNS. “Jump host …” means it failed at the jump host.
- “Server key changed”: tap “Trust the new key” only if you know why.
- Servers with old methods only: “Allow legacy algorithms for this connection and reconnect”. If an RSA key is refused by a server older than OpenSSH 7.2, turn on “Allow legacy algorithms for this connection” in the connection.
- Drops: use a kept shell, or `tmux attach` in “Reconnect Commands”. In the background, Android keeps the connection for 15 minutes after the last action; iPhone and iPad can drop it sooner. The app reconnects when you return. Automatic tries stop after about 100 seconds.
- tmux scrolling: `set -g mouse on` in `~/.tmux.conf`, or copy mode (Ctrl+b, [).
- Typing: “IME” on the mode bar (Ctrl+E) for Japanese and similar. Ctrl+E and Ctrl+R are taken by the app; both can be turned off in the settings. Garbled text: set “Character encoding” in the connection to the server's.
- Agent missing: check “Agent features”, the host's preparation and the card's line about agents not shown. Start it again in a new terminal after preparing. Agents in IDE extensions cannot be shown.
- Notifications: try “Send a test”. Check the receiving app's OS permission, muting and the host's status. None while you are at the PC or watching the host in the app.
- Contact: “Contact Us” under “About” in the settings. The version is at the bottom of the settings.
