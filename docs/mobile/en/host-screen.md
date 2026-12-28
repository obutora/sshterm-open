---
title: Host screen
search: Control a host's browser, Android emulator or iOS simulator from your phone
description: View and operate browsers, Android emulators and iOS simulators running on a host from your phone, and what the host needs.
---
See the browser an agent is driving, or an emulator on the host, in a tab on your phone. You can also tap and type in it.

You can view these three kinds. The host's whole desktop and the windows of other apps cannot be shown.

- Pages of a browser
- Android emulators
- iOS simulators (on a Mac host)

## Open it {#open}

1. Under “Agent” on the home screen, tap “Host screen” on a host. It is also on the sheet you get by tapping the host's name, or a connection under “New Tab”.
2. Pick what you want to see from the list of what is running.

![The host screens of mac-studio: a browser page, an Android emulator and an iOS simulator](/mobile/img/host-screen-list-en.webp "300x465")

It opens in a new tab. If a tab already shows it, it is marked “Open”, and picking it takes you there. For something started later, look again with the refresh button at the top right.

[Agent features](agents) must be on and the app must be connected to the host. If stagent, the small helper program on the host, is too old, you see “Update stagent”.

## What the host needs {#requirements}

| To view | You need |
|---|---|
| A browser | One started with a CDP port (`--remote-debugging-port`) |
| An Android emulator | `adb` (Android SDK platform-tools) |
| An iOS simulator | Xcode and `idb_companion` (`brew install facebook/fb/idb-companion`) |

Some items in the list say “Cannot connect”.

- The browser was started with the pipe only (`--remote-debugging-pipe`). For Playwright MCP and Chrome DevTools MCP, the screen shows which argument to add.
- The Android emulator was started with the viewing feature turned off. Start it again without `-port`. “Copy a request for your agent” gives you a text to hand to an agent.

On a WSL host only WSL is searched. Browsers and emulators on the Windows side are not listed.

## Add a browser that was not found {#manual-port}

At the bottom of the list, under “Specify what was not found”, enter the port on the host's `127.0.0.1` where CDP listens and tap “Add”. The number is kept for that host and searched from then on.

## Operate it {#gestures}

Your fingers work like on a laptop's trackpad. Move the cursor to the place first, then tap.

![A login page in the host's browser, seen in a tab, with the control buttons below](/mobile/img/host-screen-view-en.webp "300x649")

| Fingers | What happens |
|---|---|
| Move one finger | Moves the cursor. Nothing is sent to the host |
| Tap | Presses where the cursor is |
| Long-press, then move | Drags. It is sent when you lift your finger |
| Move two fingers | Scrolls |
| Spread or pinch two fingers | Zooms, up to 6 times. “Fit” goes back |

To avoid presses by accident, the cursor hides after 10 seconds without a touch. The first tap while it is hidden only brings it back.

The buttons below depend on what you are viewing.

- Browser: “Back”, “Reload”, “URL”, “Forward”
- Android emulator: “Back”, “Home”, “Recents”
- iOS simulator: “Home”

## Type text {#text}

Tap the field you want first, then tap “Text” and write. The buttons on the right send the text alone, or the text with Enter. Text your keyboard is still converting is not sent.

Text is pasted into an iOS simulator, which overwrites the simulator's clipboard.

## If the picture is not right {#trouble}

- “No picture is coming”: a browser with a window does not draw while the host's screen is locked or the window is hidden. An emulator's screen may be off.
- A yellow label with “fps”: the connection is slow and the picture lags behind.
- “Disconnected”: three tries to reconnect failed. Tap “Reconnect”.
- “… is not found”: it was closed or stopped. An emulator or simulator is connected again when it starts again.

The picture stops while you are in another tab or app, to save data.

<!-- digest -->
- View and operate a host's browser pages, Android emulators and iOS simulators in a tab. Not the whole desktop or other windows.
- Open: “Agent” on the home screen → “Host screen” on a host → pick from the list. Needs Agent features and stagent.
- Needs: a browser started with `--remote-debugging-port`; `adb` for Android; a Mac host with Xcode and `idb_companion` for iOS.
- Add a CDP port by hand for a browser that was not found. It is kept per host.
- Works like a trackpad: one finger moves the cursor, tap presses, long-press and move drags, two fingers scroll or zoom (up to 6 times).
- The cursor hides after 10 seconds, and the first tap while hidden is not sent.
- Type through “Text”. Unconverted text is not sent. An iOS simulator gets it by pasting.
- On a WSL host only WSL is searched. The picture stops while the tab is not shown.
