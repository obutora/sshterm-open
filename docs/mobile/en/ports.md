---
title: Port forwarding
search: Open a host's localhost dev server on your phone (port forwarding)
description: Open a dev server that runs on a host in a browser on your phone, and manage the list of port forwards.
---
When an agent or a kept shell on a host starts a dev server, you can open its page on your phone. The app connects the host's port to `localhost` on this device, through SSH.

It works while [Agent features](agents) are on and the host has stagent, the small helper program the app installs on hosts.

## Open a detected port {#detected}

When an agent or a kept shell listens on a port, “Open 3000” or the like appears on its row: under “Agent” on the home screen, in “Open tabs”, and in the list of kept shells. It can also be in the menu you get by long-pressing a tab, which lists every port if there are several. If the menu does not show it, tap the tab count and use “Open tabs”.

![A working agent's row with “Open 3000” on it](/mobile/img/ports-open-en.webp "300x339")

1. Tap “Open 3000”.
2. The port is forwarded and the page opens in a browser shown over the app.

The port on this device has the same number as the host's if it is free. Otherwise another free number is used.

## Pages opened by the host {#opened-urls}

When a program in a kept shell tries to open a browser, the page opens on your phone. This covers only programs that use the `BROWSER` environment variable, and does not work if you set `BROWSER` yourself.

It works only at these times. Having a kept shell's tab open is not enough.

- While “Agent” on the home screen, “Open tabs”, “Connections” or the like is open, and for 2 minutes after you close it
- While there is a port forward

How the page opens depends on its URL.

- A `localhost` URL of the host is forwarded first, then opens in the browser over the app. This helps with CLI logins, for example.
- Any other URL opens in your usual browser.

## Add one by hand {#manual}

1. Under “Agent” on the home screen, tap “Port forwards” below the host's agents. On a phone with tabs open, the same hosts are under the tab count → “New Tab” → “Connections”.
2. Tap “Add forward”.
3. Enter the “Port on the host”. If you need to, change “Address on the host” (`localhost` at first) and “Port on this device” too.
4. Tap “Add forward”.

It does the same as `ssh -L`. If “Port on this device” is blank, the host's number is used if it is free, otherwise another free one. If you enter a number that is already in use, the forward cannot be added.

## Open and close from the list {#manage}

“Port forwards” lists what is forwarded now, such as `localhost:3000 → localhost:3000`, and whether it is “A session's port”, “A page opened on the host” or “Added by hand”.

- “Open” opens the page again, with `http://`.
- “Close” stops the forward.

![The Port forwards screen: two forwards, each with Open and Close](/mobile/img/ports-list-en.webp "300x269")

A forward stays until you close it or quit the app. While there is one, the app stays connected to the host even after you leave the screen. If SSH drops and reconnects, the forward keeps working. Turning Agent features off stops them all.

## Limits {#limits}

- Only this device can use a forward. Other devices on the same Wi-Fi cannot open it.
- On iPhone and iPad, forwards stop while the app is in the background. View the page in the browser shown over the app instead of switching to Safari.
- The page does not open if the host's SSH server does not allow forwarding.

<!-- digest -->
- Connects a host's port to localhost on this device over SSH and opens it in a browser over the app. Needs Agent features and stagent.
- Ports that agents and kept shells listen on appear as “Open N” on their row. If the menu of a long-pressed tab does not show it, use “Open tabs”. Same number on the device, or another one if it is in use.
- URLs opened by programs in a kept shell that use `BROWSER` open on the phone too (not if you set `BROWSER` yourself); localhost URLs are forwarded first. Works only while “Agent”, “Open tabs”, “Connections” or the like is open, for 2 minutes after, or while there is a forward.
- By hand: “Agent” on the home screen → the host's “Port forwards” → “Add forward”. With tabs open: tab count → “New Tab” → “Connections”. A blank device port means the host's number, or another free one if it is in use. Same as `ssh -L`. The address is `localhost` at first.
- Stays until “Close” in the list or until the app quits. Survives an SSH reconnect.
- Usable only from this device. On iOS it stops while the app is in the background.
