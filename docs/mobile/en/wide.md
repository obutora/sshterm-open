---
title: Wide screens and keyboards
search: SSH on iPad, tablets and foldables with a keyboard
description: How the app lays itself out on iPad, tablets and foldables, how to show two tabs side by side, and the shortcuts of a hardware keyboard.
---
On iPad, Android tablets and unfolded foldables, the app uses a layout for wide screens. What you can do is the same as on a phone screen.

## When the wide layout appears {#when}

It appears when the shorter side of the app's window is at least 600 (pt on iPad, dp on Android). The size of the window decides, not the device.

- If you split the screen and the window gets narrow, the phone layout takes over. Widen it and the wide layout comes back, with your tabs still open.
- Turning a phone on its side does not bring up the wide layout.

## Sidebar {#sidebar}

The strip on the left holds the open tabs, the connections and the settings. While tabs are open, the connections fold into one line, “Connections”. Tap it to unfold them.

![An iPad: the open tabs in the sidebar on the left, a terminal on the right](/mobile/img/wide-sidebar-en.webp "760x570")

In a window where the terminal would get narrower than 80 columns, the sidebar hides. The button at the top left brings it out over the terminal. In a wider window the same button hides it, giving the terminal its width.

Tap “Sessions” under a host to fold that host's tabs.

## Switch to the rail {#rail}

Choose “Rail” for “Getting around on a wide screen” in the “Appearance” settings. The left side becomes a narrow column with “Home”, “Tabs” and “Settings”. Next to it is the list of open tabs, then the terminal. A button folds the list. In a narrow window the list folds or hides by itself.

![An iPad with the rail: a narrow column with Home, Tabs and Settings, then the list of tabs and a terminal](/mobile/img/wide-rail-en.webp "760x570")

In both the rail's list and the sidebar's, tap a tab to switch to it. Touch and hold a tab to reorder it among the tabs of the same host. You cannot reorder in the folded rail list.

## Home layout {#home}

Choose it for “Home on a wide screen” in the “Appearance” settings.

- “Side by side” (default) puts the terminal side and the agent side next to each other. This needs at least one host prepared for agents, and the agent features on.
- “Switch” shows the same switch as on a phone, in one column in the middle.

“Home on a wide screen” and “Getting around on a wide screen” appear only when you open the settings on a wide screen.

## Two tabs side by side {#side-by-side}

With two or more tabs open, tap the “Show two tabs side by side” button at the top. The current tab and the one you looked at before it appear together. To go back, tap “Show one tab” in the same place.

![Two tabs side by side on an iPad: Claude Code asking for approval on the left, an ordinary terminal on the right](/mobile/img/wide-panes-en.webp "760x570")

- The side you touch becomes the current tab. A line marks its top edge, and your keys go there.
- A tab you pick opens on the current side.
- They sit left and right if each gets more than 70 columns, otherwise one above the other.
- Two is the most you can show.

The app remembers this only while it is open.

## Two panes in the settings and the filer {#two-pane}

- **Settings**: the list is on the left and the page you chose on the right.
- **Filer**: when it is at least 600 wide, files are on the left and their contents on the right. This also happens on a phone turned on its side, if it is that wide.

## A foldable, half open {#tabletop}

On a wide screen, half fold the device with the fold running across. The terminal goes above the fold, and the open tabs and keys below it. If two tabs were side by side, only the current one shows. Open it flat and both come back.

Nothing changes when the fold is vertical, or on small foldables that fold top to bottom.

## Shortcuts of a hardware keyboard {#keyboard}

They work while a tab is open. On a Mac keyboard, use `Ctrl` for them as well. In the terminal on iPhone and iPad, `Cmd+C`, `Cmd+V` and `Cmd+A` also copy, paste and select all.

| Action | Default keys |
|---|---|
| Toggle IME Mode | `Ctrl+E` |
| Toggle Select Mode | `Ctrl+Shift+S` |
| Copy | `Ctrl+Shift+C` |
| Paste | `Ctrl+Shift+V` |
| Next Tab | `Ctrl+Tab` |
| Previous Tab | `Ctrl+Shift+Tab` |
| Show Open Tabs | `Ctrl+Shift+Space` |
| Show/Hide Bottom Bars | `Ctrl+Shift+F` |
| Go to Anything | `Ctrl+Shift+K` |
| Command Palette | `Ctrl+Shift+P` |

In the open tabs, “Go to Anything” and “Command Palette”, type to narrow the list, move with the arrow keys, choose with `Enter` and close with `Esc`.

## Change the shortcuts {#change-shortcuts}

Go to “Keyboard Shortcuts” in the settings.

- Tap a row to pick other keys. They must include `Ctrl`, `Alt` or `Shift`.
- Turn off the switch on the right and those keys go straight to the terminal.
- “Switch Tabs by Number” makes `Alt+1` to `Alt+9` go to tabs 1 to 9. It is off at first. You can choose other modifier keys instead of `Alt`.
- “Send ESC on Back key (physical keyboard)” is for Android. Some keyboards deliver `Esc` as Back; this sends `Esc` to the terminal. It is on at first.

The OS may take keys such as `Ctrl+Space` for itself. If a shortcut does not respond, choose another one.

## Hide the on-screen keys {#hide-keys}

On a wide screen, the key toolbar at the bottom hides when you connect a hardware keyboard. “Keys” at the bottom right brings it back, and “Hide keys” puts it away. On a phone screen it stays.

`Ctrl+Shift+F` hides both the key toolbar and the mode bar above it. They come back when you disconnect the keyboard.

To type Japanese and similar languages on a hardware keyboard, see [Typing](typing).

<!-- digest -->
- Wide layout: the window's shorter side is at least 600 (iPad, tablets, unfolded foldables). A narrow split window uses the phone layout. A phone on its side does not count.
- Sidebar (default): open tabs, connections, settings. Hides where the terminal would drop below 80 columns; the top left button brings it out. “Getting around on a wide screen” in the “Appearance” settings switches to “Rail”. In either list, touch and hold to reorder among the same host's tabs (not in the folded rail).
- Home: “Side by side” (default; needs a prepared host) or “Switch”, under “Home on a wide screen”. Shown only on a wide screen.
- Two tabs side by side: open two or more tabs and use the tab bar's button. Wide screens only. Left and right above 70 columns each, else stacked. Two at most.
- Settings have two panes. The filer has two from a width of 600, on a phone on its side too.
- Half fold a foldable with the fold across: terminal above, tabs and keys below.
- Default shortcuts: IME Ctrl+E, copy Ctrl+Shift+C, paste Ctrl+Shift+V, next / previous tab Ctrl+Tab / Ctrl+Shift+Tab, open tabs Ctrl+Shift+Space, bottom bars Ctrl+Shift+F, Go to Anything Ctrl+Shift+K, palette Ctrl+Shift+P, select Ctrl+Shift+S. In the terminal on iPhone and iPad, Cmd+C, V and A work too.
- Change them under “Keyboard Shortcuts” in the settings. “Switch Tabs by Number” (Alt+1–9) is off at first. On Android, Back can send Esc (on by default).
- With a hardware keyboard on a wide screen the key toolbar hides; “Keys” at the bottom right shows it.
