---
title: Create and edit connections
search: SSH connections: jump hosts, Tailscale and commands on connect
description: Every field of a connection, ways to authenticate, jump hosts, commands after connecting, the host key check, Tailscale, character encodings, editing and deleting.
---
A connection saves how to reach a host. Once it is saved, one tap on the home screen opens a terminal.

## Add a connection {#add}

Tap “Add Connection” on the home screen. While tabs are open, tap the tab count at the top → “New Tab” → “Connections”, then the + at the top right.

These are the fields:

| Field | What to enter |
|---|---|
| Name | The name shown in the list. Required |
| Host | A host name or IP address. Required. IPv6 works with or without `[ ]` |
| Port | 1–65535. 22 at first |
| Username | The user to log in as. Required. `root` at first |
| Connect through (ProxyJump) | A [jump host](#jump-host). “None (connect directly)” at first |
| Authentication | “Password”, “Public Key” or “Keyboard Interactive” |
| Keep the shell on the host | Makes it a [kept shell](kept-shells). Off at first. Not shown while “Agent features” is off |
| Initial Commands | [Commands](#commands) sent once connected |
| Reconnect Commands | [Commands](#commands) sent after reconnecting |
| Character encoding | For [servers that do not use UTF-8](#encoding). UTF-8 at first |
| Allow legacy algorithms for this connection | For [old servers](#legacy). Off at first |

The top of the form shows what you entered as an `ssh` command, so you can spot typos. Tap “Create” to save.

## Ways to authenticate {#auth}

| Method | What it does |
|---|---|
| Password | Logs in with the saved password |
| Public Key | Uses a [key](keys) you pick. You can also generate one, read it from a file or paste it here |
| Keyboard Interactive | Answers the server's questions with the saved password |

![The Authentication part with Public Key picked; Select Key, Paste private key and Generate Key are below](/mobile/img/connections-auth-en.webp "300x313")

The password is saved with the connection. The app does not ask for it when you connect, so enter it beforehand if the server needs one. “Keyboard Interactive” gives the same password to every question, so it does not work with servers that ask for a one-time code.

## Go through a jump host {#jump-host}

Use a jump host (bastion) for a host that can only be reached from another server.

1. First save the jump host as a connection of its own.
2. In the connection of the host you want, tap “Connect through (ProxyJump)” and pick the jump host.

![The “Connect through” sheet: None (connect directly) and the saved connections](/mobile/img/connections-jump-en.webp "300x262")

The app logs in to the jump host with that connection's own settings. A jump host may go through another one, up to 8 deep. The jump host must allow forwarding (`AllowTcpForwarding`).

## Commands after connecting {#commands}

“Initial Commands” are sent in order once you are connected. Use them to go to a folder or run `tmux attach`, for example. “Add Command” adds a line.

When the connection drops and the app reconnects, it sends “Reconnect Commands”. If they are empty, it sends “Initial Commands” again.

With a [kept shell](kept-shells), “Initial Commands” are sent only when a new shell is made. When you return to a shell that kept running, neither list is sent.

## Check the host key {#host-key}

The first time you connect to a host, “Verify the server's identity” appears. Run this on the server, check that it prints the same fingerprint, then tap “Trust”.

```
ssh-keygen -lf /etc/ssh/ssh_host_*_key.pub
```

A trusted key is remembered and checked on every connection. If the key is different, “Server key changed” appears and the app does not connect until you answer. The key changes when the server, its SSH server or Tailscale is reinstalled. Tap “Trust the new key” only if you know why it changed. Otherwise choose “Cancel”.

## Connect over Tailscale {#tailscale}

[Tailscale](https://tailscale.com/) is a VPN between your own machines. You can reach your PC at home from outside without changing your router.

1. Install Tailscale on both the phone and the host, and sign in with the same account.
2. In “Host”, enter the host's Tailscale name or IP address (it starts with `100.`).

If the host uses Tailscale SSH and asks you to confirm each connection, a message appears while connecting. Tap “Open verification URL” and confirm in the browser to go on.

## Connect to old servers {#legacy}

If a server has no modern algorithm, connecting fails and the app shows how to fix the server. If you cannot fix it, tap “Allow legacy algorithms for this connection and reconnect”, or turn on “Allow legacy algorithms for this connection” in the connection.

A server older than OpenSSH 7.2 may connect but refuse to log you in with an RSA key. Turn on the same switch for it.

This allows SHA-1 key exchange, SHA-1 signatures for host keys and your RSA login key, CBC ciphers and hmac-md5. They are weak, so allow them only where you must. A server that also has modern algorithms still gets the modern ones.

## Connect to servers with garbled text {#encoding}

Some old servers and network devices do not use UTF-8. For those, pick the host's encoding under “Character encoding” in the connection. The app does not detect it. Tabs that are already open change when you reopen them.

You can choose UTF-8, Shift_JIS (CP932), EUC-JP, EUC-KR (CP949), GB18030 or Big5.

- Only what goes through the terminal is converted. File names and files in the [filer](filer) stay UTF-8.
- Text with characters the encoding does not have, such as emoji, is not sent, and the app tells you.
- [Kept shells](kept-shells) work only with UTF-8. With another encoding you get a plain SSH shell, which ends when the connection drops.

## Edit, delete, reorder {#edit}

- Edit: long-press the connection on the home screen, or choose “Edit connection settings” from its ⋮ menu.
- Delete: choose “Delete” from the ⋮ menu. This cannot be undone. Only the connection on your phone goes away; kept shells and agents on the host keep running. If you get notifications from the host, you can choose to stop them too.
- Reorder: while tabs are open, tap the tab count → “New Tab” → “Connections”, then long-press a host and drag it.

If you delete a jump host that another connection uses, that connection stops working. Choose another host to go through.

## Move your connections {#move}

The app does not read `~/.ssh/config`. To copy your connections to another phone or to SSH Term Desktop, use the [transfer](transfer) feature.

## Open from other apps (Android) {#automation}

Automation apps such as Tasker can open a saved connection. Under “External App Integration” in the settings, turn on “Connect via Intent”. It is off at first. “How to use” on the same screen shows the format of the intent.

The connection is chosen by name. If two have the same name, the first match opens. With the app lock on, it connects after you unlock.

<!-- digest -->
- Add: “Add Connection” on the home screen. While tabs are open: the tab count → “New Tab” → “Connections”, then the + at the top right. Name, host and user name are required. Defaults: port 22, user root, password authentication.
- Authentication: password, public key, or keyboard interactive (answers with the saved password; no one-time codes). The app does not ask for a password when connecting, so save it first.
- Jump host: save it as a connection, then pick it in “Connect through (ProxyJump)”. Up to 8 deep.
- Commands: “Initial Commands” are sent in order once connected. Reconnecting sends “Reconnect Commands”, or the initial ones if empty. With a kept shell, only the initial ones are sent, and only to a new shell.
- Host key: check and “Trust” the first time. If it changes, the app stops and asks.
- Tailscale: enter the host's Tailscale name or IP in “Host”. Confirm Tailscale SSH checks with “Open verification URL”.
- Servers with only old ciphers, and servers older than OpenSSH 7.2 that refuse an RSA login key: “Allow legacy algorithms for this connection” (off by default, weak).
- Garbled text: set “Character encoding” in the connection (UTF-8 by default, not detected) to Shift_JIS (CP932), EUC-JP, EUC-KR (CP949), GB18030 or Big5. It applies to the terminal only; the filer stays UTF-8. Text with characters the encoding lacks is not sent, and the app says so. Anything but UTF-8 means a plain SSH shell, not a kept one.
- Edit by long-pressing the connection or from ⋮. Deleting cannot be undone, but kept shells and agents keep running. Reorder by long-pressing in “Connections”.
- `~/.ssh/config` is not read. On Android, “External App Integration” in the settings lets Tasker and others open a connection (off by default).
