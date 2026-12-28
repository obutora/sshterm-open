---
title: The agent list
search: See every Claude Code and Codex session by status
description: Read the list, use the blocks view, organize agents with groups, nicknames and colors, and see what a right-click offers.
---
The left side lists the agents of every connected host. Agents waiting for your approval or input come above the others.

![The list by status: below the hosts, the agents under “needs you”, “working” and “done”](/desktop/img/docs/agents-list-en.webp "380x758")

## Read the states {#states}

| Section | What is in it |
|---|---|
| Needs you | Agents waiting for approval or input. The time is how long they have waited |
| Working | Running agents. The time is how long they have been working |
| Done | Agents that finished their turn, and ended ones. Names you haven't looked at yet are bold |

Switch the order with “By status” and “By host” at the top.

- By host (the default) shows the agents and terminals of each host together.
- By status gathers the agents of all hosts by state, so the ones that need you come before all other agents, whatever their host.

Click a row to open it in the pane on the right. “Answer” on a row that needs you opens the chat view, where you answer. On Mac, `Ctrl+Cmd+↑` and `Ctrl+Cmd+↓` step through the rows.

## Supported agents {#supported}

Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi and Oh My Pi. The host has to be [prepared](hosts#prepare) first.

If an agent is missing, “Not shown here” on the host page gives the reason and what to do.

## The blocks view {#blocks}

Switch with “Blocks” and “List” in the top bar (“3D” is [the 3D view](3d-view)). Each host is a board, and each agent a pillar on it.

![The blocks view: agents as pillars on the boards of their hosts, the waiting ones with a colored top](/desktop/img/docs/agents-blocks-en.webp "568x696")

- The taller the pillar, the longer ago the agent was started (1 block = 10 minutes). The color on top shows how long it has been waiting for you.
- Drag the ground to rotate the view.
- Drop a pillar on another of the same host to group them.

## Group agents {#groups}

Drag an agent's row onto the middle of another one. Groups can hold agents from different hosts, terminals, and other groups.

![A group named “Release 2.4” with two agents of the local machine and one of build-linux](/desktop/img/docs/agents-groups-en.webp "440x219")

Right-click the group's heading to rename it, choose “Open in pane”, or “Ungroup”. Group names and members are stored on the hosts, so your other PCs connected to the same hosts show them too. They are also the [tab groups](/mobile/docs/tabs#groups) of the phone app; a color given there shows as a dot on the heading. The order and what is folded stay on each PC.

## Nicknames and colors {#nicknames}

Right-click a row and choose “Set nickname” to give it a name of up to 40 characters. Nicknames are stored on the host and also show in the mobile app and in notifications. A color marks the row in the list and in blocks, on this PC only.

Turn on “Name sessions from their first prompt” on the host page to use the first line of the first prompt as the nickname. Nicknames you set yourself are never replaced.

## The right-click menu {#row-menu}

- [Relay…](relay): hand the conversation and the work to another agent
- Create a [task](tasks) in this repository…
- Remove [worktree](tasks#worktrees)…
- [Mute](notifications#mute), or mark as unread
- End and close…: end the agent and take it off the list

![The right-click menu of an agent's row: nickname, color, mute, relay, worktree and end](/desktop/img/docs/agents-menu-en.webp "300x367")

To carry on with an ended agent, choose “Continue this conversation” from its right-click menu. It leaves the list after 10 minutes; after that, use [Past conversations](chat#past) on the host page.

<!-- digest -->
- The left side lists agents of all hosts under Needs you (approval or input, on top), Working and Done. By host (default), or by status across all hosts. “Answer” opens a row that needs you.
- Supported: Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi, Oh My Pi. For a missing agent, “Not shown here” on the host page gives the reason.
- Blocks view: host = board, agent = pillar, height = time since it was started (1 block = 10 min), color on top = how long it has waited.
- Groups: drop a row onto the middle of another. They span hosts, nest, and hold terminals. Shared with your other PCs and the phone app on the same hosts.
- Nicknames (up to 40 characters) are stored on the host and show on the phone; they can come from the first prompt. Colors stay on this PC.
- Right-click: relay, create a task, remove the worktree, mute, mark as unread, end and close.
- Ended agents leave the list after 10 minutes; continue them from “Past conversations”.
