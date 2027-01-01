---
title: Transfer and backup
description: Move to a new phone, copy hosts to the desktop app, and back up and restore the settings, with what each one includes.
---
There are three ways, depending on what you want to do. All of them are under “General” in the settings.

| Way | Use it to | Hosts | Passwords, keys | Settings |
|---|---|---|---|---|
| Move to a New Phone | Change phones | Yes | Yes | Yes |
| Copy to SSH Term Desktop | Use the same hosts on a PC | The ones you pick | Your choice | Custom themes only |
| Backup & Restore | Keep the settings in a file | No | No | Yes |

## Move to a new phone {#new-phone}

This is available from version 2.97.0 of the app on both phones. Connect them to the same Wi-Fi.

1. On the old phone, open “Move to a New Phone” in the settings and tap “Send from this phone”.
2. The first time, choose a transfer password of at least 8 characters.
3. A QR code appears. Keep that screen open.
4. On the new phone, open “Move to a New Phone” in the settings, tap “Receive on this phone” and scan the QR code.
5. Enter the transfer password and tap “Move”.
6. You are done when it says “The move is complete”.

![The old phone's “Send from this phone” screen with the QR code for the new phone to scan](/mobile/img/transfer-qr-en.webp "300x461")

Everything goes straight from one phone to the other, encrypted. It does not pass through a server.

The QR code works for 5 minutes. It stops working if you close the screen or leave the app. It also stops after 5 wrong passwords; show a new one then.

## What moves and what does not {#new-phone-contents}

| Moves | Does not move |
|---|---|
| Saved connections, passwords and keys | The app lock and its PIN |
| All settings, custom themes, background images | The transfer password |
| Trusted server keys, filer bookmarks, the command history | Open tabs |
| Push notification destinations, achievements | Background images over 32 MB |

- The settings of the new phone are replaced with those of the old one.
- Hosts and keys already on the new phone stay. For a host with the same address, port and user, the new phone keeps its own. Hosts reached through a jump host are both kept, even with the same address.
- Agents and kept shells running on your hosts go on: connect from the new phone and continue.
- The old phone keeps its data. Delete the app there before you give the phone away.

## Change the transfer password {#transfer-password}

Change it with “Transfer password” on the “Move to a New Phone” page. If you forgot it, tap “Forgot the password”, confirm with the phone's screen lock and register a new one. If the phone has no screen lock, set one in the OS settings first.

## If the phones do not connect {#new-phone-trouble}

- Check that both phones are on the same Wi-Fi and the QR code is still shown.
- On iPhone, turn on SSH Term under Privacy & Security, Local Network in the OS settings.
- If the Wi-Fi keeps devices apart, as guest networks do, use the hotspot of one of the phones.
- If it says the old phone has a newer SSH Term, update the app on the new phone.
- If the camera does not work, allow SSH Term to use it in the OS settings.

## Copy hosts to the desktop app {#desktop}

The [desktop app](https://sshterm.iru-yo.com/desktop) shows a QR code, and you send it a file from the phone.

1. In the desktop app, open “Import from Mobile app”.
2. Scan the QR code it shows with your phone's own camera app, and open SSH Term from the page that appears.
3. Choose the hosts to copy. All are checked at first.
4. To leave passwords and keys out, turn off “Also copy passwords and keys”.
5. Tap “Create and send the file” and send it to your PC any way you like, such as AirDrop or mail.
6. Open the file in the desktop app.

![The “Copy to SSH Term Desktop” screen: hosts to tick and the switch “Also copy passwords and keys”](/mobile/img/transfer-desktop-en.webp "300x415")

Only the desktop app that showed the QR code can open the file. “Copy to SSH Term Desktop” in the phone's settings only explains these steps: you always start from the QR code in the desktop app.

The file has the hosts' details, their initial and reconnect commands, the character encoding, the switches for the kept shell and “Allow legacy algorithms for this connection”, the trusted server keys and your custom themes. It leaves out “Connect through (ProxyJump)” and the other settings. Hosts that log in with “Keyboard Interactive” go without a password.

## Back up and restore the settings {#backup}

Under “Backup & Restore” in the settings, tap “Export settings” and save the JSON file. To restore, tap “Import settings” and pick the file. It replaces the current settings.

The custom themes and bookmarks you have stay, and those in the file are added. A theme that is in both is replaced with the one in the file. Saved connections that the file lists as allowing old methods get “Allow legacy algorithms for this connection” turned on.

| Included | Left out |
|---|---|
| Theme, custom themes, text, the chat's look, language | Connections, passwords, keys |
| Toolbar, shortcuts, terminal, filer and agent settings | The app lock, and the “Agent features” and “Show polls” switches |
| Filer bookmarks | Background images, the command history, achievements |
| Trusted server keys | Tab bar style, wide screen layout, motion, notice position |
| Part of the push notification destinations | The ntfy access token and the chat destination's URL |

- Enter the access token again after restoring. The chat destination's URL comes back when you connect to a host that has it. If it does not, paste it again.
- Server keys you already trust are not overwritten by the file.
- The file is not encrypted. It has server addresses and your ntfy topic in it, so do not give it to others.

To keep only your keys, use the backup on the [Keys](keys) page.

<!-- digest -->
- All three are under “General” in the settings: “Move to a New Phone” to change phones, “Copy to SSH Term Desktop” for a PC, “Backup & Restore” for a settings file.
- New phone: available from version 2.97.0 on both phones. Same Wi-Fi, the QR code on the old phone, a transfer password (8 characters or more). The QR code lasts 5 minutes and 5 wrong tries. Sent directly between the phones, encrypted.
- Moves: connections, passwords, keys, all settings, custom themes, background images (up to 32 MB), command history, notification destinations. Not: the app lock, the transfer password, open tabs.
- The new phone's settings are replaced; its hosts and keys stay (for the same address it keeps its own; behind a jump host, both). The old phone keeps its data.
- No connection: check the Wi-Fi, allow Local Network on iPhone, use a hotspot on guest Wi-Fi.
- Desktop: scan the QR code of “Import from Mobile app” in the desktop app with the phone's camera app. Pick hosts; passwords and keys are optional (included by default). Only that PC can open the file. The character encoding and the switch for legacy algorithms are included; jump host choices are left out.
- Settings backup: JSON. Leaves out connections, passwords, keys, the app lock, the “Agent features” switch, background images, the command history, achievements, layout choices such as the tab bar, and access tokens. Not encrypted. Restoring replaces the settings and adds custom themes and bookmarks.
