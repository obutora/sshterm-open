---
title: The 3D view
description: Lay out agents and terminals in a space with depth, look over them all, group them, and open one or two at the front to work in.
---
Choose “3D” next to “Blocks” and “List” in the top bar, and the right side becomes a space with depth. The left side stays the list. The app remembers the view when you restart it.

![The 3D view: stacks standing on a floor, with more tabs behind the terminal in front](/desktop/img/docs/3d-view-overview-en.webp "800x500")

## What a stack shows {#stacks}

Each [pane](panes) becomes a stack standing on the floor. Its tabs line up from front to back.

- The current stack has a glowing frame and base.
- The panel of an agent that needs you has a colored frame.
- Below each stack is the name of the tab in front, and its number in the stack.

Looking over the stacks does not count as reading them. The unread mark of a “done” agent goes away when you open it at the front.

## Look over the stacks {#overview}

| Input | What it does |
|---|---|
| Scroll | Go through the tabs of the stack under the pointer |
| `Shift`+scroll, `←`, `→` | Move to the next stack |
| `↑`, `↓` | Go through the tabs of the current stack |
| `Ctrl`+scroll (also `Cmd` on Mac), pinch | Zoom |
| Drag empty space | Move left and right |

“See all” or `F3` zooms out until every stack fits. `F3` also works while you type in a terminal or have a stack open at the front.

![After “See all”: eight stacks in two rows](/desktop/img/docs/3d-view-all-en.webp "800x500")

## Open a stack at the front {#open}

Click a panel or press `Enter` to open it at the front, where you read and type as usual. Choosing something from the list on the left opens it too.

![A stack opened at the front: an agent's conversation, filling the height of the space, with the edges of the tabs behind it above](/desktop/img/docs/3d-view-open-en.webp "800x500")

- To go back, click outside the panel or press `Cmd+Shift+Enter` (`Ctrl+Shift+Enter` on Windows and Linux). In a terminal or the chat view, `Esc` goes to what is open.
- To bring a tab behind to the front, click its tab in the header or its edge above the panel, or use `Ctrl`+scroll.
- To move to the next stack and keep it open, use `Shift`+scroll.
- When you close the [filer](filer) you opened from a terminal link or a pane header, you go back to that terminal or chat.

## Show two side by side {#pair}

With a stack open, choose “Show two” or press `Cmd+Shift+B` (`Ctrl+Shift+B` on Windows and Linux) to put the nearest stack on its right. Keys go to the panel you clicked. Do it again to go back to one.

![Two stacks side by side, each with the conversation of a different agent](/desktop/img/docs/3d-view-pair-en.webp "800x500")

This needs a window wide enough for both.

## Rearrange and add stacks {#arrange}

- Drag a panel or its base to move the stack on the floor. Hold `Option` (`Alt` on Windows and Linux) to change its height.
- “Arrange” lines all of them up: “Grid”, “One row”, “By host”, “Into the distance” or “Arc”.
- Drag a tab from the header of a front panel, or a row from the list. Drop it on another stack to add it there, or on the empty floor to make a new stack.
- “Split right” and “Split down” make a new stack next to the current one instead of splitting it.

![Dragging a tab onto the next stack, with the name of the stack it will go to](/desktop/img/docs/3d-view-drag-en.webp "800x500")

The stacks are where you left them when you restart the app.

## Select and line up stacks {#select}

| Action | Mac | Windows and Linux |
|---|---|---|
| Select with a box | `Shift`+drag | `Shift`+drag |
| Add a box to the selection | `Shift+Cmd`+drag | `Ctrl+Shift`+drag |
| Add or remove one | `Cmd`+click | `Ctrl`+click |
| Clear the selection | `Esc`, or click empty space | `Esc`, or click empty space |

Drag any selected stack to move them all. With two or more selected, the bar at the top and the right-click menu offer:

- “Align in a row”: one row, going right from the leftmost stack.
- “Align in depth”: one line, going back from the nearest stack.
- “Group”: put them in one group.

![Selecting four stacks with a box; the bar at the top shows “Group”, “Align in a row” and “Align in depth”](/desktop/img/docs/3d-view-select-en.webp "800x500")

## Group stacks {#groups}

You can also drop a stack onto the base of another to group the two. Before you let go, the other stack is framed and a label says they will be grouped. A colored ring on the floor and a name mark the group.

![Two groups, “Payments” and “Search”, each with a colored ring on the floor](/desktop/img/docs/3d-view-groups-en.webp "800x500")

- Move it: drag any of its stacks, and the whole group moves.
- Move just one: hold `Cmd` (`Ctrl` on Windows and Linux) and drag. Drop it outside the ring to take it out of the group.
- Rename it, change its color, remove a stack or ungroup: right-click the ring or a stack.

A stack is in one group at most, and a group with one stack left goes away. These groups are only in the 3D view and stay on this PC. They are separate from the [groups in the list](agents#groups) and [tab groups](panes#groups).

## Change the background {#background}

“3D view background image” under “Background & transparency” in the settings puts an image behind the stacks. Its image and strength are separate from those of the terminal background. With a transparent window, the space and the terminal or chat open at the front are see-through too. See [Change the look](appearance#backdrop).

## Back in the other views {#hidden}

In “Blocks” and “List” your panes are split as they were before. Stacks you added in 3D are hidden, not closed, and their agents and terminals keep running. The top bar shows how many are hidden; click the number and choose a tab to bring one out.

<!-- digest -->
- Switch with “Blocks”, “List” and “3D” in the top bar. The left stays the list; the panes on the right become stacks in a space (one pane = one stack, tabs from front to back).
- Looking over: scroll = tabs, Shift+scroll or ← → = next stack, Ctrl+scroll (also Cmd on Mac) = zoom, drag empty space = left and right. “See all” or F3 fits every stack.
- Open: click a panel or press Enter. Back: click outside or Cmd+Shift+Enter / Ctrl+Shift+Enter. In a terminal or the chat view, Esc goes to the content. Closing the filer goes back to the terminal or chat it was opened from.
- Two side by side, or back to one: with a stack open, Cmd+Shift+B / Ctrl+Shift+B. Needs a wide enough window.
- Rearrange: drag a panel or base (Option / Alt = height), or “Arrange”. Drop a tab or list row on a stack = tab there, on the floor = new stack. Splitting makes a new stack beside.
- Select: Shift+drag = box, Cmd / Ctrl+click = add or remove. Dragging one moves all selected. With two or more: “Align in a row”, “Align in depth” (front to back), “Group”. Esc clears.
- Groups: drop a stack onto the base of another, or “Group”. They move together. Cmd / Ctrl+drag moves one; dropped outside the ring, it leaves the group. Right-click for name, color and ungroup. One group per stack. Only in the 3D view, kept on this PC.
- Background: “3D view background image” under “Background & transparency”, separate from the terminal's. Transparency applies to the space and to the terminal or chat open at the front.
- Unread marks go away when the agent is opened at the front, not from the overview.
- Stacks added in 3D are only hidden in the other views and keep running; click the number in the top bar to bring one out.
