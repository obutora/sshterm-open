---
title: The agent list
description: Read the list, use the blocks view, organize agents with groups, nicknames and colors, and see what a right-click offers.
---
The left side lists the agents of every connected host. Agents waiting for your approval or input always come first.

![The agent list, split into Needs you, Working and Done](/desktop/img/mac-list-en.webp "636x420")

## Read the states {#states}

| Section | What is in it |
|---|---|
| Needs you | Agents waiting for approval or input. The time is how long they have waited |
| Working | Running agents. The time is how long they have been working |
| Done | Agents that finished their turn, and ended ones. Names you haven't looked at yet are bold |

Switch the order with “By status” and “By host” at the top. By host shows only the agents and terminals of the host you pick.

Click a row to open it in the pane on the right. On Mac, `Ctrl+Cmd+↑` and `Ctrl+Cmd+↓` step through the rows.

## Supported agents {#supported}

Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi and Oh My Pi. The host has to be [prepared](hosts#prepare) first.

If an agent is missing, “Not shown here” on the host page gives the reason and what to do.

## The blocks view {#blocks}

Switch with “Blocks” and “List” in the top bar. Each host is a board, and each agent a pillar on it.

- The taller the pillar, the longer the agent has worked (1 block = 10 minutes). The color on top shows how long it has been waiting for you.
- Drag the ground to rotate the view.
- Drop a pillar on another to group them.

## Group agents {#groups}

Drag an agent's row onto the middle of another one. Groups can hold agents from different hosts, terminals, and other groups.

Right-click the group's heading to rename it, choose “Open in pane”, or “Ungroup”. Group names and members are stored on the hosts, so your other PCs connected to the same hosts show them too. The order and what is folded stay on each PC.

## Nicknames and colors {#nicknames}

Right-click a row and choose “Set nickname” to give it a name of up to 40 characters. Nicknames are stored on the host and also show in the mobile app and in notifications. A color marks the row in the list and in blocks, on this PC only.

Turn on “Name sessions from their first prompt” on the host page to use the first line of the first prompt as the nickname. Nicknames you set yourself are never replaced.

## The right-click menu {#row-menu}

- [Relay…](relay): hand the conversation and the work to another agent
- Create a [task](tasks) in this repository…
- Remove [worktree](tasks#worktrees)…
- [Mute](notifications#mute), or mark as unread
- End and close…: end the agent and take it off the list

An ended agent leaves the list after 10 minutes. After that, continue it from [Past conversations](chat#past) on the host page.

<!-- digest -->
- The left side lists agents of all hosts under Needs you (approval or input, always first), Working and Done. Order by status or by host.
- Supported: Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi, Oh My Pi. For a missing agent, “Not shown here” on the host page gives the reason.
- Blocks view: host = board, agent = pillar, height = working time (1 block = 10 min), color on top = how long it has waited.
- Groups: drop a row onto the middle of another. They span hosts, nest, and hold terminals. Shared with your other PCs on the same hosts.
- Nicknames (up to 40 characters) are stored on the host and show on the phone; they can come from the first prompt. Colors stay on this PC.
- Right-click: relay, create a task, remove the worktree, mute, mark as unread, end and close.
- Ended agents leave the list after 10 minutes; continue them from “Past conversations”.
