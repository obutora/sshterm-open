---
title: The terminal
description: Scroll back, select and copy, search, open links, send files, see images, and hear when a long command ends.
---
Tap a connection on the home screen to open a terminal. This page covers reading, copying and finding output. For typing, see [Typing](typing).

## Scroll back {#scroll}

Swipe up and down in the terminal to see earlier output. While you are scrolled back, new output does not move the view. Go back to the bottom, or type something, and it follows new output again.

In full-screen programs such as vim, less and tmux, the swipe goes to the program: as a mouse wheel if it takes mouse input, otherwise as the ↑ and ↓ keys.

Tap “Scroll” for scroll mode.

- The keyboard hides.
- Full-screen programs always get a mouse wheel.
- Programs that take mouse input get your taps as clicks.

In a full-screen program that does not take mouse input, the wheel can arrive as stray input. Swipe without scroll mode there.

If you cannot scroll inside tmux, add `set -g mouse on` to `~/.tmux.conf` on the host.

You can scroll back 10,000 lines at first. “Scrollback Lines” in the settings offers 1,000, 5,000, 10,000 or 50,000. With 50,000, each tab can use up to about 100 MB of memory.

## Select and copy {#copy}

1. Long-press text in the terminal. The word is selected.
2. Drag the dots at both ends to change the range.
3. Tap “Copy” in the menu.

![The word “test” selected in the terminal, with a handle at each end and a menu: Copy, Paste and Select All](/mobile/img/terminal-select-en.webp "300x323")

In Japanese text, a word ends at punctuation, brackets and full-width spaces, and where kanji, hiragana, katakana and Latin letters or digits meet. Long-press `設定` in `設定ファイルを読み込みます。` and only `設定` is selected. A word that mixes kanji and hiragana is cut in the middle; drag the dots to widen it.

The menu also has “Paste” and “Select All”. “Select All” takes the screen you are looking at. Long-press an empty spot to get the menu without a selection.

With a mouse or trackpad, right-click for a similar menu. The keys for external keyboards are in [Typing](typing#hardware-keyboard).

When you paste several lines, shells and programs that can tell a paste apart take them together instead of running each line. In others, each line break arrives as Enter.

What tmux or vim on the host copies to the clipboard (OSC 52) goes to your phone's clipboard.

### Select mode {#select-mode}

Use select mode to start selecting as soon as you touch the screen. Long-press an empty spot and tap “Select”, or press `Ctrl+Shift+S` on an external keyboard.

If you use it often, turn on “Select” under “Mode bar buttons” in “Input Assist Toolbar” in the settings. It then always shows on the mode bar.

- Drag to select a range.
- Double-tap for a word, triple-tap for a line.
- “Copy”, “Select All” and “Paste” appear on the mode bar.

Tap “Select” again to leave. You cannot type into the terminal in select mode.

## Read the output as text {#text-view}

“Output” on the mode bar is handy for copying long output. It opens the screen and the scrollback as ordinary text.

- Select a range as you do in other apps.
- “Search”, “Copy all” and changing the text size are available.
- Output that comes after you open it is not included. Tap “Refresh” to get it.

![The Terminal output screen: search and the buttons for text size, copy and refresh on top, the output below](/mobile/img/terminal-text-en.webp "300x649")

## Search {#search}

“Search” on the mode bar looks through the screen and the scrollback. It starts at the newest match. The up arrow goes to older matches, the down arrow to newer ones.

![A search for “error” in the terminal; both matches are colored](/mobile/img/terminal-search-en.webp "300x323")

The search ignores the difference between full-width and half-width characters, and between hiragana and katakana: `データ` also finds `ﾃﾞｰﾀ` and `でーた`. `か` does not find `が`. Letters stored in parts, as in some file names made on a Mac, are found as well: `が`, `한` or `ệ` finds them.

“Aa” matches case, “.*” uses regular expressions. With either one on, the search tells these forms apart too. On an external keyboard, `Enter` goes to the older match, `Shift+Enter` to the newer one, and `Esc` closes the search.

## Move between prompts {#prompts}

If the shell marks its prompts (OSC 133), you can move command by command. Three buttons appear at the bottom right when you scroll back.

- “Previous prompt” and “Next prompt” go to the command before or after.
- “Copy command output” copies only the output of the command at the top of the screen.

Buttons for the previous and next prompt also appear toward the right end of the key toolbar. When you are at the bottom, “Copy command output” in the [command palette](tabs) copies the output of the last command that ended.

In bash, zsh and fish, [preparing the host](host-setup) adds the marks. Some shells, such as fish 4, send them already.

## Open links {#links}

Tap a URL, and it is shown above the terminal for about 6 seconds. “Open” opens it in the browser, the copy button beside it copies it. A URL broken over several lines is joined into one. Check that the URL shown is right before you open it.

File paths do not open when tapped. Use the [filer](filer) for files on the host. Pages of a development server on the host open with [port forwarding](ports).

## Send files {#upload}

Tap “Upload” on the mode bar and pick “Photos” or “Files” to send them to the host. You can pick several at once.

When it is done, the path on the host is on your clipboard. Paste it where you need it. This is a way to show an agent a screenshot.

Files go to `~/.ssh-term/uploads` at first. Change it with “Upload destination” under “File Send” in the settings. The host must offer SFTP.

## See images {#images}

Images sent with the Kitty graphics protocol show in the terminal, for example with `kitten icat`, `chafa -f kitty` or `timg -pk`.

- Images move with their lines and stay in the scrollback. `clear` removes them.
- Sixel, the iTerm2 format and animations are not shown.
- One tab holds up to 64 MB of images. Past that, the oldest go.
- Inside tmux, you need `set -g allow-passthrough on` in `~/.tmux.conf`. Images from `kitten icat` still do not show there.

## Hear when a long command ends {#long-commands}

In a [kept shell](kept-shells), you get a notification when a command that took 60 seconds or more ends. Exit code 0 arrives as done, any other as failed. It reaches you even while SSH Term is closed.

For this, the shell must send [prompt marks](#prompts), and [push notifications](notifications) must be set up.

## When it shows at the PC's size {#pc-size}

If you open a session that is also open in a terminal on a PC, it keeps the PC's size and is shrunk to fit. Pinch to zoom in.

“Fit to this device” at the top changes it to your phone's size. The PC's display is then garbled until its terminal is resized.

<!-- digest -->
- Scroll back by swiping. 10,000 lines by default, 1,000–50,000 with “Scrollback Lines” in the settings. Full-screen programs get a mouse wheel or arrow keys. Scroll mode always sends a wheel, which can be stray input in programs that take no mouse. tmux needs `set -g mouse on`.
- Copy: long-press selects a word, drag the dots, then “Copy”. Japanese words end at punctuation, brackets, full-width spaces, and where kanji, hiragana, katakana and Latin letters or digits meet. “Select All” takes only the visible screen. Select mode: long-press an empty spot → “Select”, or Ctrl+Shift+S. The settings can add it to the mode bar.
- For long output, “Output” shows it as text you can select, search and copy whole.
- Search: “Search” on the mode bar covers the screen and scrollback. It ignores full-width or half-width, hiragana or katakana, and letters stored in parts (`か` and `が` stay different). Match case and regular expressions are available; with either one on, these forms are told apart too.
- With prompt marks (OSC 133): move between prompts and copy one command's output. Preparing the host adds the marks.
- Tap a URL, then “Open” or copy. File paths are not links.
- “Upload” sends photos or files to `~/.ssh-term/uploads` on the host and puts the path on the clipboard. Needs SFTP.
- Images: Kitty graphics protocol only. No Sixel, iTerm2 format or animations.
- Kept shells notify you when a command that took 60 seconds or more ends (needs prompt marks and push notifications).
