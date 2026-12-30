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

## The mark on agents that ask nothing {#anything}

An agent that does anything without asking has an orange “⚠ Anything” on its row and in the pane's header. Its tab shows only the ⚠. That covers agents started with `claude --dangerously-skip-permissions` or `codex --yolo`, Oh My Pi with its settings unchanged, and Pi.

Click the mark to see how SSH Term knows and how to go back in that agent. Point at a tab to see “What it may do” for any agent.

Right-click a row, a tab or the heading of an agent without the mark and choose “What it may do: …” to see how SSH Term knows, or why it cannot tell.

- The option it was started with is read by stagent. A switch made after the start is not seen.
- The mode the agent reported is not verified by stagent. Commands the agent runs can send the same report.
- When you switch modes with `Shift+Tab` in Claude Code, the mark changes the next time you send a prompt or a turn ends.

**No mark does not mean safe.** For some agents SSH Term cannot tell. When a tab's tooltip says “What it may do: Cannot tell”, check on the agent's screen. SSH Term cannot change what an agent may do.

| Agent | What it is known from |
|---|---|
| Claude Code, Oh My Pi | The start options and the current mode |
| Codex | The start options and each turn's settings |
| Copilot CLI, Antigravity CLI | The start options only |
| Pi | It has no way to ask, so it is “Anything”. Started with fewer tools (`--tools` and so on), it is “Cannot tell” |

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
- [Command for your terminal…](#open-elsewhere): copy a command that opens it in your own terminal
- [What it may do: …](#anything): see what it does without asking, and how SSH Term knows
- End and close…: end the agent and take it off the list

![The right-click menu of an agent's row: nickname, color, mute, relay, command for your terminal, what it may do, worktree and end](/desktop/img/docs/agents-menu-en.webp "300x422")

To carry on with an ended agent, choose “Continue this conversation” from its right-click menu. It leaves the list after 10 minutes; after that, use [Past conversations](chat#past) on the host page.

## Open it without the app {#open-elsewhere}

You can open an agent from your own terminal too. The app gives you the command to copy.

- An agent or a [kept shell](terminal): right-click its row, the pane's header or its tab and choose “Command for your terminal…”.
- A stopped agent: use its row under “Stopped agents and shells” on the host page.

| Agent | What the command does |
|---|---|
| Running | Joins the same session (`~/.ssh-term/agent/bin/stagent attach <id>`). `Ctrl+]` leaves it running |
| Ended or stopped | Continues the conversation in its working folder (`claude --resume <id>` and so on). If another session is running that conversation, it joins that one |

For a remote host you get one form to type on the host, and an `ssh -t …` form to type on this machine. The `ssh -t` form works in bash, zsh, fish and PowerShell. ssh on this machine must be able to reach the host over SSH.

- A running agent never gets a command that resumes it, so one conversation does not run twice.
- An ended agent whose conversation id is not known has no such item.
- An agent running on a Windows host cannot be opened from your own terminal. The item is dimmed, and pointing at it says why. Ended conversations can be continued there with a PowerShell command. Hosts running in WSL work like Linux.

<!-- digest -->
- The left side lists agents of all hosts under Needs you (approval or input, on top), Working and Done. By host (default), or by status across all hosts. “Answer” opens a row that needs you.
- Supported: Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi, Oh My Pi. For a missing agent, “Not shown here” on the host page gives the reason.
- An agent that does anything without asking has “⚠ Anything” on its row and in the pane's header (only ⚠ on its tab). Click it for how it is known and how to go back. For agents without the mark, right-click and choose “What it may do: …”. No mark does not mean safe: for some agents SSH Term cannot tell. The app cannot change it.
- Blocks view: host = board, agent = pillar, height = time since it was started (1 block = 10 min), color on top = how long it has waited.
- Groups: drop a row onto the middle of another. They span hosts, nest, and hold terminals. Shared with your other PCs and the phone app on the same hosts.
- Nicknames (up to 40 characters) are stored on the host and show on the phone; they can come from the first prompt. Colors stay on this PC.
- “Command for your terminal…”: copy a command that opens the agent in your own terminal. Running: `stagent attach` (`Ctrl+]` leaves). Ended: resumes the conversation. Remote hosts: one form for the host and one with `ssh -t`. Not for agents running on a Windows host.
- Right-click: relay, create a task, remove the worktree, mute, mark as unread, end and close.
- Ended agents leave the list after 10 minutes; continue them from “Past conversations”.
