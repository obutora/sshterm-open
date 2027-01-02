---
title: Terminals and kept shells
search: Terminals that keep running after you close the app
description: Open terminals, search, copy from the keyboard, open links and paths, drop files, and bring back what you closed.
---
Terminals work the same on your own machine and on SSH hosts. Where [kept shells](hosts#kept-shells) are on, the shell keeps running after you close the app.

## Open a terminal {#open}

- The add button (+) beside “Terminals” in the list opens a terminal on that host.
- `Cmd+T` / `Ctrl+Shift+N` opens a new tab on the same host, in the same folder as the current one.
- `Cmd+D` / `Ctrl+Shift+D` splits to the right and opens one there.

Set the starting folder with “Folder to open terminals in” on the host page. If it is empty, terminals start in your home folder.

## Scroll back {#scrollback}

A scroll bar appears on the right edge when you scroll. Drag its handle, or click the bar to jump there. You can go back up to 10,000 lines. Programs that take over the whole screen, such as vim, have no scroll bar.

## Search {#search}

`Cmd+F` / `Ctrl+Shift+F` searches the screen and up to 10,000 lines of scrollback. `Enter` goes to the previous (older) match, `Shift+Enter` to the next. “Aa” matches case, “.*” uses regular expressions.

The search ignores the difference between full-width and half-width characters, and between hiragana and katakana: `データ` also finds `ﾃﾞｰﾀ` and `でーた`. `か` does not find `が`. Letters stored in parts, as in some file names made on a Mac, are found as well: `が`, `한` or `ệ` finds them. With “Aa” or “.*” on, the search tells these forms apart too.

![Searching a terminal for “payment”: the search box at the top right, the matches highlighted](/desktop/img/docs/terminal-search-en.webp "800x458")

## Copy and paste {#copy}

| Action | Mac | Windows and Linux |
|---|---|---|
| Copy | `Cmd+C` | `Ctrl+Shift+C`, or `Ctrl+C` with a selection |
| Paste | `Cmd+V` | `Ctrl+Shift+V` or `Ctrl+V` |
| Copy the last command's output | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| Previous, next prompt | `Cmd+↑`, `Cmd+↓` | `Ctrl+Shift+PageUp`, `Ctrl+Shift+PageDown` |

Double-click to select a word. In Japanese text, a word ends at punctuation, brackets and full-width spaces, and where kanji, hiragana, katakana and Latin letters or digits meet. Double-click `設定` in `設定ファイルを読み込みます。` and only `設定` is selected. A word that mixes kanji and hiragana is cut in the middle; double-click and drag to widen it.

Copying a command's output and moving between prompts need a shell that marks its prompts (OSC 133). [Preparing the host](hosts#prepare) adds the marks; some shells, such as fish 4, send them already.

## Copy mode {#copy-mode}

`Cmd+Shift+X` / `Ctrl+Shift+X` lets you select and copy from the keyboard, with vi keys.

![Copy mode with three lines of output selected and the keys shown at the top right](/desktop/img/docs/terminal-copy-mode-en.webp "800x458")

| Keys | What they do |
|---|---|
| `h` `j` `k` `l`, `w` `b` `e`, `0` `^` `$`, `gg` `G` | Move the cursor |
| `v`, `V`, `Ctrl+V` | Select characters, lines, a block |
| `y` | Copy and leave |
| `/`, `?`, `n`, `N` | Search; next and previous match |
| `Esc`, `q` | Drop the selection, leave |

In Japanese text, `w` `b` `e` stop at the same places as a [double-click](#copy).

## Open links and file paths {#links}

Click a URL to get “Open” and “Copy” right next to it. Click elsewhere or press `Esc` to close them. `Cmd`-click / `Ctrl`-click opens it in the browser at once.

![A terminal after clicking a URL: a menu with “Open” and “Copy” just above the address](/desktop/img/docs/terminal-link-en.webp "800x458")

File paths such as `src/app.rs:42` work the same way and open at that line in the [filer](filer). Relative paths are looked up from the terminal's current folder. Relative paths without an extension, such as `Makefile` or `src/lib`, are not links.

## Drop files {#drop}

Drop a file from Finder or File Explorer on a terminal to type its path. For a terminal on a remote host, the file is first sent to `~/.ssh-term/uploads` on the host, and the path there is typed. This is also a way to show an agent an image.

## Close and bring back {#close}

Closing a tab leaves kept shells and agents running on the host. A terminal that is not a kept shell ends.

`Cmd+Shift+T` / `Ctrl+Shift+T` brings back what you closed, in its old place. You have 30 seconds at first; “Bring back closed panes for” in the settings goes up to 10 minutes. If you closed several, pick one from “Recently closed…” in the command palette.

To end a kept shell, right-click its row in the list and choose “End and close…”.

## Open it in your own terminal {#own-terminal}

Right-click the row or tab of a kept shell and choose “Command for your terminal…” to copy a command that joins the same shell from your own terminal. `Ctrl+]` leaves it running. This does not work for terminals that are not kept, or for shells on Windows hosts. [The agent list](agents#open-elsewhere) has the details.

## Restore stopped shells and agents {#restore}

When a host reboots, its kept shells and agents stop. Bring them back from “Stopped agents and shells” on the host page (not available on Windows hosts).

- Shells: “Restore” opens a new one in the last folder, with the same nickname. A program that was running comes back once, and only if the host's rules allow it. You can also turn on “Restore stopped shells by themselves after a host reboot”.
- Agents: “Resume” continues the conversation in a new session. It uses your API or plan, so it never happens by itself.

<!-- digest -->
- Open: the + beside “Terminals”; a new tab with Cmd+T / Ctrl+Shift+N (same host and folder); a split with Cmd+D / Ctrl+Shift+D.
- Scroll back: scroll, or use the scroll bar on the right edge (it appears when you scroll; not in full-screen programs). Up to 10,000 lines.
- Search: Cmd+F / Ctrl+Shift+F, up to 10,000 lines. It ignores full-width or half-width, hiragana or katakana, and letters stored in parts (`か` and `が` stay different). Match case and regular expressions are available; with either one on, these forms are told apart too.
- Double-click selects a word. Japanese words end at punctuation, brackets, full-width spaces, and where kanji, hiragana, katakana and Latin letters or digits meet. `w` `b` `e` in copy mode do the same.
- Copy mode: Cmd+Shift+X / Ctrl+Shift+X. Select with vi keys, copy with `y`.
- With prompt marks (OSC 133): jump between prompts, and copy only the last command's output (Cmd+Shift+O / Ctrl+Shift+O).
- Cmd-click / Ctrl-click opens URLs, and `path:line:column` in the built-in filer.
- Dropping a file types its path; on remote hosts it is uploaded to `~/.ssh-term/uploads` first.
- Closing a tab never stops kept shells or agents; other terminals end. Cmd+Shift+T / Ctrl+Shift+T brings closed ones back (30 seconds by default, up to 10 minutes).
- A kept shell also opens in your own terminal with “Command for your terminal…” (right-click its row or tab; `stagent attach`, `Ctrl+]` leaves).
- After a host reboot, use “Stopped agents and shells” on the host page (not on Windows hosts). Agents are always resumed by hand.
