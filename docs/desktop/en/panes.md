---
title: Panes and tabs
search: Split agents, terminals and files into panes
description: Split the window to see agents, terminals and files side by side, group tabs, and jump to anything by name.
---
Split the right side into as many panes as you like. Each pane has its own tabs. The layout and the tabs come back when you restart the app. When there are many, [the 3D view](3d-view) lays them out in a space with depth.

## Split and close {#split}

| Action | Mac | Windows and Linux |
|---|---|---|
| Split right | `Cmd+D` | `Ctrl+Shift+D` |
| Split down | `Cmd+Shift+D` | `Ctrl+Shift+E` |
| Close tab | `Cmd+W` | `Ctrl+Shift+W` |
| Move to the pane left, right, above, below | `Cmd+Option+Arrow` | `Ctrl+Shift+Arrow` |
| Move to pane 1–9 | None | `Ctrl+1` to `Ctrl+9` (Windows only) |

A split opens a terminal on the same host, in the same folder. Closing the last tab closes the pane. A tab's right-click menu also has “Close other tabs”, “Close tabs to the right” and “Copy path”.

![The window split into three panes: an agent's conversation on the left, two terminals on the right](/desktop/img/docs/panes-split-en.webp "800x497")

## Rearrange by dragging {#drag}

Drag tabs, or rows from the list on the left, into a pane. Where you drop decides what happens, and a shadow shows it first:

- On the pane's header: a tab at that position.
- In the middle: the rightmost tab.
- At an edge: a new pane split off on that side.

An agent or terminal is only ever in one place. Choosing one that is already open takes you to its tab.

## Detach a tab {#detach}

“Detach” in a tab's right-click menu removes the tab without stopping what is in it. It stays in the list on the left; click it to show it again. Closing does not stop agents or kept shells either, but it does end a terminal that is not a kept shell.

## Group tabs {#groups}

Drop a tab on another tab, or choose “Add to new group” from its right-click menu. A group can have a name and a color; click its mark to fold it. These groups are separate from the [groups in the list](agents#groups) and stay on this PC.

![The tabs in a pane's header, two of them in a blue group named “Payments”](/desktop/img/docs/panes-tab-groups-en.webp "800x173")

## Jump to anything {#go-to}

![“Go to anything”, with agents and terminals listed under their hosts](/desktop/img/docs/panes-go-to-en.webp "648x456")

![The command palette: action names with their current shortcuts](/desktop/img/docs/panes-commands-en.webp "648x516")

| Feature | Mac | Windows and Linux | What it is for |
|---|---|---|---|
| Go to anything | `Cmd+P` | `Ctrl+Shift+K` | Type the name of a host, agent, terminal or pane to go there |
| Command palette | `Cmd+Shift+P` | `Ctrl+Shift+P` | Type the name of an action to run it |
| Previous session | `Cmd+Option+[` | `Ctrl+Shift+[` | Go back to the session you used last |
| Next session | `Cmd+Option+]` | `Ctrl+Shift+]` | Go forward again |

On a host with kept shells, “Go to anything” can also create a new session with the name you typed.

<!-- digest -->
- Split right (Cmd+D / Ctrl+Shift+D) and down (Cmd+Shift+D / Ctrl+Shift+E) as often as you like; every pane has its own tabs. The layout survives a restart.
- Drag tabs or list rows: header = tab at that position, middle = rightmost tab, edge = new pane on that side.
- “Detach” removes a tab without stopping its content. Closing does not stop agents or kept shells, but ends other terminals.
- Tab groups: drop a tab on a tab. Name, color, fold. Kept on this PC only.
- Go to anything: Cmd+P / Ctrl+Shift+K. Command palette: Cmd+Shift+P / Ctrl+Shift+P. Previous and next session: Cmd+Option+[ ] / Ctrl+Shift+[ ].
