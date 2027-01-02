---
title: Keyboard shortcuts
description: The default shortcuts and how to change them. They stay clear of the keys your shell uses.
---
Shortcuts use `Cmd` on Mac and mostly `Ctrl+Shift` on Windows and Linux. Shell keys such as `Ctrl+D` go straight to the terminal.

## Getting around {#navigation}

| Action | Mac | Windows and Linux |
|---|---|---|
| Go to anything | `Cmd+P` | `Ctrl+Shift+K` |
| Command palette | `Cmd+Shift+P` | `Ctrl+Shift+P` |
| Previous, next session (as you used them) | `Cmd+Option+[`, `Cmd+Option+]` | `Ctrl+Shift+[`, `Ctrl+Shift+]` |
| Open the session above, below in the list | `Ctrl+Cmd+↑`, `Ctrl+Cmd+↓` | None |
| Open settings | `Cmd+,` | `Ctrl+,` |
| Open or close the [quick answer window](notifications#quick-answer) (from any app) | `Ctrl+Cmd+Option+A` | `Ctrl+Alt+Shift+A` |
| Quit | `Cmd+Q` | None |

## Panes and tabs {#panes}

| Action | Mac | Windows and Linux |
|---|---|---|
| Split right, split down | `Cmd+D`, `Cmd+Shift+D` | `Ctrl+Shift+D`, `Ctrl+Shift+E` |
| New terminal tab | `Cmd+T` | `Ctrl+Shift+N` |
| Close tab | `Cmd+W` | `Ctrl+Shift+W` |
| Reopen closed | `Cmd+Shift+T` | `Ctrl+Shift+T` |
| Previous, next tab | `Cmd+Shift+[`, `Cmd+Shift+]` | `Ctrl+Shift+Tab`, `Ctrl+Tab` |
| Tab 1–8 | `Cmd+1` to `Cmd+8` | `Ctrl+Shift+1` to `Ctrl+Shift+8` |
| Last tab | `Cmd+9` | `Ctrl+Shift+9` |
| Move to the pane left, right, above, below | `Cmd+Option+Arrow` | `Ctrl+Shift+Arrow` |
| Move to pane 1–9 | None | `Ctrl+1` to `Ctrl+9` (Windows only) |

## The 3D view {#3d-view}

These work in [the 3D view](3d-view).

| Action | Mac | Windows and Linux |
|---|---|---|
| Open the current stack, or go back to all | `Cmd+Shift+Enter` | `Ctrl+Shift+Enter` |
| Show two stacks side by side, or one | `Cmd+Shift+B` | `Ctrl+Shift+B` |
| See all stacks | `F3` | `F3` |

The app takes `F3` only in the 3D view; in the other views it goes to the terminal. To use `F3` in a program such as `htop` in 3D, [change the shortcut](#customize).

## Terminal {#terminal}

| Action | Mac | Windows and Linux |
|---|---|---|
| Copy, paste | `Cmd+C`, `Cmd+V` | `Ctrl+Shift+C`, `Ctrl+Shift+V` |
| Search the terminal | `Cmd+F` | `Ctrl+Shift+F` |
| Previous, next match | `Cmd+G`, `Cmd+Shift+G` | None (`Enter`, `Shift+Enter` in the search box) |
| Copy mode | `Cmd+Shift+X` | `Ctrl+Shift+X` |
| Previous, next prompt | `Cmd+↑`, `Cmd+↓` | `Ctrl+Shift+PageUp`, `Ctrl+Shift+PageDown` |
| Copy command output | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| Bigger, smaller, default text | `Cmd+=`, `Cmd+-`, `Cmd+0` | `Ctrl+=`, `Ctrl+-`, `Ctrl+0` |

## Filer {#filer}

These work while you are in the filer.

| Action | Mac | Windows and Linux |
|---|---|---|
| Find file by name | `Cmd+P` | `Ctrl+P` |
| Search in files | `Cmd+Shift+F` | `Ctrl+Shift+F` |
| Save | `Cmd+S` | `Ctrl+S` |
| Go to line | `Ctrl+G` | `Ctrl+G` |

## Change a shortcut {#customize}

1. Open “Keyboard” in the settings.
2. Choose “Change” beside an action and press the keys you want.

![“Keyboard” in the settings: each action with its current keys and “Change”](/desktop/img/docs/shortcuts-settings-en.webp "672x485")

`Esc` cancels, `Delete` clears. If another action used those keys, that action loses them. “Reset all to defaults” brings everything back.

If another app or the system already uses the quick answer key, it works only while SSH Term Desktop is in front. The reason appears under that row.

Actions without a shortcut can be run by name from the command palette.

<!-- digest -->
- Mac uses Cmd; Windows and Linux mostly Ctrl+Shift. Shell keys such as Ctrl+D are left alone.
- Around: go to anything Cmd+P / Ctrl+Shift+K, command palette Cmd+Shift+P / Ctrl+Shift+P, settings Cmd+, / Ctrl+,, quick answer window Ctrl+Cmd+Option+A / Ctrl+Alt+Shift+A (from any app, not on Wayland).
- Panes: split right Cmd+D / Ctrl+Shift+D, split down Cmd+Shift+D / Ctrl+Shift+E, move Cmd+Option+Arrow / Ctrl+Shift+Arrow.
- Tabs: new Cmd+T / Ctrl+Shift+N, close Cmd+W / Ctrl+Shift+W, reopen Cmd+Shift+T / Ctrl+Shift+T, next Cmd+Shift+] / Ctrl+Tab.
- 3D view: open or go back Cmd+Shift+Enter / Ctrl+Shift+Enter, show two Cmd+Shift+B / Ctrl+Shift+B, see all F3 (only in the 3D view; elsewhere it goes to the terminal).
- Terminal: search Cmd+F / Ctrl+Shift+F, copy mode Cmd+Shift+X / Ctrl+Shift+X, copy output Cmd+Shift+O / Ctrl+Shift+O.
- Change them under “Keyboard” in the settings: “Change”, then press the keys. Esc cancels, Delete clears.
