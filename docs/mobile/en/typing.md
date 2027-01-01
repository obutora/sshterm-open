---
title: Typing
search: IME mode, key toolbar and external keyboards over SSH
description: IME mode for Japanese, Chinese and other languages, the key toolbar and how to change it, custom commands, suggestions and history, and external keyboards.
---
Tap the terminal to bring up the keyboard. What you type goes straight to the host. For languages that need conversion, such as Japanese or Chinese, use IME mode. Keys that phone keyboards lack, such as Esc and Ctrl, are at the bottom of the screen.

There are two bars above the keyboard.

| Bar | What it holds |
|---|---|
| Mode bar | “IME”, “Suggest”, “Scroll”, “Chat”, “Output”, “Search”, “Upload” |
| Key toolbar | Arrows, Esc, Tab, `C-C` (Ctrl+C) and more |

![The mode bar above the key toolbar; Suggest is on in the mode bar](/mobile/img/typing-toolbar-en.webp "480x106")

Both scroll sideways. “Chat” is there while “Agent features” is on.

## Type with an input method (IME mode) {#ime}

1. Tap “IME” on the mode bar. An input box appears under the terminal.
2. Type into the box and confirm the conversion.
3. Send it with the send key of the keyboard, or with the paper plane button (“Send + Enter”). Enter is sent after the text.

![The IME mode's input box below the terminal, with two lines of unsent text, the clear and line break buttons inside the box, and the send button to its right](/mobile/img/typing-ime-en.webp "300x342")

> The picture shows the version after 2.97.0. Up to 2.97.0, the clear, line break and send buttons are side by side to the right of the box, and “Clear all” is always there.

In the input box you can also:

- Add a line break with the line break button (“Insert line break”) in the box. Write several lines, then send them together.
- Clear everything with “Clear all”, which appears at the top right of the box once the text takes two lines or more.
- Delete in the terminal: with the box empty, Backspace deletes one character in the terminal.

Tap “IME” again to go back. Change the text size of the box under “IME Input Box” in the settings.

### Make full-width letters half-width {#half-width}

If full-width letters or digits slip into a command, they get a wavy underline, and “Make half-width” appears above the box. Full-width symbols and spaces next to letters or digits are marked too.

Tap “Make half-width” to change only the marked characters. For example, `ｌｓ　－ｌａ` becomes `ls -la`. Nothing is sent. If you want the text as it is, just send it.

Symbols with only Japanese around them, such as the `！` in `直して！`, are not marked. Nor is text you are still converting.

## The key toolbar {#key-toolbar}

At first it holds these keys, from the left:

| Group | Keys |
|---|---|
| Arrow Keys | ← ↓ ↑ → |
| Shortcuts | Esc, Tab, `S-Tab` (Shift+Tab), `C-C`, `C-B`, `C-D`, `C-S` |
| tmux | `ls`, `a` (attach), `new`, `d` (detach), `(` and `)` (previous and next session) |
| Navigation | Home, End, PgUp, PgDn |
| Function Keys | F1–F12 |

Hold a key to repeat it. The two buttons at the right end are [“Go to Anything” and “Command Palette”](tabs).

For other Ctrl and Alt combinations, show the “Modifiers” group. The group is hidden at first. Tap Ctrl, Alt or Shift, and it applies to the next key you press. After a key on the key toolbar it turns off by itself. After a key on the phone's keyboard it stays on, so tap the button again to turn it off.

## Rearrange and add keys {#customize-toolbar}

Go to “Input Assist Toolbar” in the settings.

- Each group has a switch to hide it. Drag the handle on the left to reorder groups.
- “Edit Group” adds, changes, removes and reorders the buttons in it (not for “Modifiers”).
- “Add group” makes a group of your own.
- With “2 Rows”, you put each group in the “Top” or “Bottom” row.
- “Bottom bars” hides the whole key toolbar or mode bar.
- “Mode bar buttons” chooses what the mode bar shows. “Select” is off at first. “IME” cannot be hidden.

A button you add is one of three types.

| Type | What it sends |
|---|---|
| Key | One key, with Ctrl, Shift or Alt if you like |
| Text Command | A fixed text. It can include Tab and Enter |
| Modifier | Switches Ctrl, Shift or Alt on and off |

“Reset Toolbar to Default” puts groups, buttons and custom commands back to how they were at first.

## Custom commands {#custom-commands}

Turn a command you use often into a button on the key toolbar.

1. In “Input Assist Toolbar” in the settings, tap “Edit Group” of “Custom Commands”.
2. Tap “Add Custom Command” and enter a “Display Label”.
3. Type the command in “Text Input” and tap “Add”. To run it right away, then tap “Enter” under “Special Keys”.
4. Tap “Confirm” twice.

You can also line up key combinations. For example, send Ctrl+B and then `c` to open a new tmux window.

## Suggestions {#suggestions}

As you type a command, up to 8 “Suggestions” appear near the cursor. They come from commands you ran on that host before, and from the names, subcommands and flags of common commands.

![A terminal with “git ch” typed and three suggestions above it, git checkout main first](/mobile/img/typing-suggestions-en.webp "300x254")

| Action | What happens |
|---|---|
| Tap a suggestion | Enters the command and runs it at once |
| Pick with ↑ and ↓, then Tab | Enters the command without running it |
| → | Enters the rest shown in faint text |
| Long-press one from the history | Removes it from the history. “Undo” brings it back for a moment |

Tap “Suggest” on the mode bar to turn them off. The shell's own Tab completion works while no suggestions are shown.

## Command history {#history}

The app keeps up to 10,000 commands for each host and user. They are stored encrypted, only on your phone.

`Ctrl+R` opens the app's history search. The command you pick is entered but not run. To use the shell's own `Ctrl+R`, turn off “Ctrl+R opens in-app history” under “Command History” in the settings.

The history holds what you typed up to Enter. A password typed for `sudo`, for example, can end up in it. If you don't want that, turn off “Save Command History”. Suggestions stop as well.

Turning it off does not delete what is already saved. If a password was saved, bring it up as a suggestion and long-press it to remove it before you turn the history off.

## External keyboards {#hardware-keyboard}

Type into the terminal with a Bluetooth or USB keyboard as usual. For text that needs conversion, press `Ctrl+E` for IME mode.

| Action | Keys at first |
|---|---|
| Toggle IME mode | `Ctrl+E` |
| Toggle select mode | `Ctrl+Shift+S` |
| Copy, paste | `Ctrl+Shift+C`, `Ctrl+Shift+V` |
| Hide or show the bottom bars | `Ctrl+Shift+F` |

In IME mode, `Enter` sends and `Shift+Enter` adds a line break. `Esc` goes to the terminal unless you are converting.

Change these keys or turn them off under “Keyboard Shortcuts” in the settings. To use `Ctrl+E` in the shell (end of line), give “Toggle IME Mode” another key. The keys for switching tabs are in [Tabs](tabs).

Some things differ by device.

- On iPad and other wide screens, the key toolbar hides while a keyboard is connected. “Keys” at the bottom right brings it back.
- On iPhone, the key toolbar stays even with an external keyboard.
- On iPhone and iPad, `Cmd+C`, `Cmd+V` and `Cmd+A` work too.
- On Android, `Ctrl+V` pastes and `Ctrl+A` selects the screen. They do not reach the terminal.
- Some keyboards send their Esc key to Android as Back. While an external keyboard is connected, Back is sent to the terminal as Esc. Turn this off with “Send ESC on Back key (physical keyboard)” under “Keyboard Shortcuts”.

## Notes for some languages {#languages}

- Japanese, Chinese: type in IME mode.
- Korean: on Android, you can type straight into the terminal with the on-screen keyboard or an external one. If that does not work, or with an external keyboard on iPad, use IME mode. Long text is also easier to fix there.
- Vietnamese: Telex and VNI work only in IME mode.

<!-- digest -->
- Text that needs conversion (Japanese and so on): IME mode, with “IME” on the mode bar or Ctrl+E on an external keyboard. Sending adds Enter. Line break: the button or Shift+Enter.
- Full-width marks in IME mode: full-width letters and digits, and full-width symbols and spaces next to them, get a wavy underline. “Make half-width” changes only the marked characters (`ｌｓ　－ｌａ` → `ls -la`). Nothing is changed by itself, and sending is not blocked. Symbols with only Japanese around them and text still being converted are not marked.
- Key toolbar: arrows, Esc, Tab, C-C, tmux, Home/End, F1–F12 and more. Ctrl, Alt and Shift buttons (“Modifiers”) are hidden at first. After a key on the phone's keyboard they stay on; tap again to turn off. Hold a key to repeat.
- Change it under “Input Assist Toolbar” in the settings: visibility, order, new buttons, your own groups, 1 or 2 rows, hiding whole bars, reset.
- Custom commands: made in “Custom Commands” on the same screen, sent with one tap. Add Enter at the end to run them.
- Suggestions: up to 8, from history and the names, subcommands and flags of commands. A tap runs one at once, Tab only enters it. “Suggest” on the mode bar switches them.
- History: 10,000 commands per host and user, encrypted on the phone. Search with Ctrl+R. Typed passwords can end up in it. Turn it off under “Command History”; that does not delete saved entries. Long-press a suggestion to delete it, before turning the history off.
- External keyboards: change shortcuts under “Keyboard Shortcuts”. On wide screens the key toolbar hides; “Keys” at the bottom right shows it. Android sends Back as Esc (on by default).
- Korean types directly on Android; use IME mode with an external keyboard on iPad. Vietnamese Telex and VNI need IME mode.
