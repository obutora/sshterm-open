---
title: Relay and requests from agents
description: Hand a conversation and its work to another agent, model or host, and answer agents that ask to give work to others.
---
## Relay {#relay}

A relay packs up a conversation and the work in progress and hands them to a new conversation of another agent. Let Codex continue what Claude Code began, or move work from your laptop to a server. The original conversation is not deleted.

1. Under “Agent” on the home screen, long-press an agent's row and tap “Relay”. It is also in the menu you get by long-pressing a tab, and in the chat's ︙ menu. You can also tap “Relay” on the usage limit notice shown in the app.
2. Choose “Relay to host”, “Harness” (the kind of agent) and “Model”. If the model is blank, the harness's default is used.
3. Under “The current agent”, choose “Keep it running” or “End it”. It is kept at first.
4. Write a “First instruction” if you like. If it is blank, the new agent is asked to read the handed-over document and continue.
5. Tap “Relay”.

![The Relay sheet: the host, the harness, the model and what to do with the current agent](/mobile/img/relay-sheet-en.webp "300x679")

When it is done, a tab opens with the new agent. If you chose to end the current agent, it ends only after the new one has started.

The new agent starts in the worktree of a [new task](tasks). No task is created in these cases:

- You chose “End it” on the same host. The new agent continues in the same folder.
- The folder of the conversation is not in a git repository

You can choose only harnesses that are installed on the target host. To relay to another host, [prepare that host](host-setup) first.

If “Relay” is missing, the agent may not have started a conversation yet, or stagent (the small helper program on the host) may be too old.

### What is carried over {#relay-contents}

- The conversation
- The branch, with commits you haven't pushed
- Uncommitted changes, and files that are not in git

Gitignored files, such as `.env`, are not carried.

Together they can be up to 512 MiB. If it is more, the large items are shown. Commit them, add them to `.gitignore` or delete them, then try again.

### Hand-off memo {#relay-memo}

Turn on “Have the current agent write one” to add a memo by the current agent. It takes a little time and usage, and is available only while that agent is idle. If the memo does not come in time, the relay goes on without it.

### If it stops midway {#relay-problems}

- After a failure, tap “Try again”. It goes on from where it stopped.
- “Stop” removes what was left on both hosts.
- If the target host does not have the repository, you are asked whether to “Clone and go on”. A repository without a remote cannot be set up on another host.
- If the new task is waiting for its setup to be approved, tap “Open task” and [answer it](tasks).

The app itself carries the data to another host. Keep it open until the relay is done.

### Follow it later {#relay-trace}

Long-press an agent's row to see its details. “Relayed from” and “Relayed to” are there; tap one to open the other conversation. If that agent has ended, you are asked whether to continue it. It cannot be opened if its host is not among your saved connections.

### Decide about the current agent once {#relay-setting}

“The agent after a relay” in the settings offers “Ask each time”, “Keep it running” and “End it”. Ticking “Don't ask again” in the relay sheet sets the same thing.

## Answer requests from agents {#delegation}

When an agent wants to give part of its work to another agent, you get a “Request from an agent”. Nothing starts until you approve it.

To use this, include “Let … ask another agent (MCP)” when you [prepare the host](host-setup). It works on Linux (including WSL) and macOS hosts, not on Windows hosts.

1. Tap the request, on its host under “Agent” on the home screen or in “Open tabs”.
2. Check the text, the agent and model to start, what it may do and where it works.
3. Tap “Approve and start” or “Refuse”.

![The “Request from an agent” sheet: the request, what the agent may do, where it works, and Refuse and “Approve and start”](/mobile/img/relay-request-en.webp "300x290")

| Item | What to look at |
|---|---|
| May | “Read only” or “Edit” |
| Works in | A new worktree, or the same folder as the asking agent |

The text of a request is written by an agent, so decide by what it may do and where. A request disappears after 24 hours without an answer.

Requests also arrive as [push notifications](notifications). Switch them with “Agent requests” under the kinds to send. They are on at first.

### After it starts {#delegation-after}

The new agent is listed under the one that asked. Open it, reply and approve as with any other agent.

When it finishes, the result goes back to the agent that asked. If that agent is no longer running, you see “A result that cannot reach the agent that asked”, with the result and the last reply. Tap “Dismiss” when you have read it.

<!-- digest -->
- Relay: long-press an agent's row (or a tab, or use the chat's ︙ menu or the in-app usage limit notice) → “Relay”. Hands the conversation and the work in progress (branch, unpushed commits, uncommitted changes, files not in git, except gitignored ones) to a new conversation of another agent, model or host.
- The current agent keeps running (at first) or is ended. Decide once with “The agent after a relay” in the settings.
- Starts in the worktree of a new task. No task with “End it” on the same host, or outside a git repository.
- Up to 512 MiB. Offers to clone if the target lacks the repository. “Try again” goes on from where it stopped. Keep the app open until it is done.
- “Relayed from” and “Relayed to” in an agent's details lead to the other conversation.
- Requests from agents (delegation): an agent asks to give work to another agent. Nothing starts until “Approve and start”. Needs MCP included when preparing the host. Linux (including WSL) and macOS hosts only, not Windows hosts. A request disappears after 24 hours without an answer.
- Requests appear on the host under “Agent” on the home screen and in “Open tabs”. Push is on at first. An agent may be given “Read only” or “Edit”.
- The result goes back to the asking agent, or shows in the app if that agent has ended.
