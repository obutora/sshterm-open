---
title: Relay and requests from agents
description: Hand a conversation and its work to another agent, model or host, and answer agents that ask to give work to others.
---
## Relay {#relay}

A relay packs up a conversation and the work in progress and hands them to a new conversation of another agent. Let Codex continue what Claude Code began, or move work from your laptop to a server.

1. Right-click an agent's row or its pane header and choose “Relay…”.
2. Choose the target host, the harness (the kind of agent) and the model.
3. Choose whether to keep the source agent running or end it.
4. Write a first instruction if you like, and choose “Relay”.

![The “Relay” sheet: target host, harness, model, source agent and first instruction](/desktop/img/docs/relay-sheet-en.webp "568x522")

A new agent starts on the target, reads a document that sums up the conversation, and continues. “Relay source” and “Relay target” appear under the pane's header; click one to go to the other conversation.

### What is carried over {#relay-contents}

- The conversation
- The branch, with commits you haven't pushed
- Uncommitted changes, and files that are not in git

Together they can be up to 512 MiB. If it is more, you see the large files; commit, ignore or delete them, then try again.

### Good to know {#relay-details}

- “Have the source agent write a hand-off memo” is available only while the source agent is idle.
- If the target host does not have the repository, you are asked whether to clone it. A repository without a remote cannot be cloned.
- If something fails, “Try again” carries on from the last finished step.
- Decide once what happens to the source agent under “Agent features” in the settings.

## Answer requests from agents {#delegation}

When an agent wants to give part of its work to another agent, you get a request under “Requests from agents”. Nothing starts until you approve it.

A request shows the agent that asks, the agent and model to start, what it may do (read only, or read and write), and where it works. Then choose “Approve and start” or “Refuse”. The text of a request is written by the agent, so decide by what it may do and where.

![A request on the host page: what is asked, what it may do and where, then “Approve and start” and “Refuse”](/desktop/img/docs/relay-request-en.webp "800x400")

The new agent is listed under the one that asked. When it finishes, the result goes back to that agent.

To use this, include “MCP” when you [prepare the host](hosts#prepare).

<!-- digest -->
- Relay: right-click an agent → “Relay…”. Hands the conversation and the work in progress (branch, unpushed commits, uncommitted changes, files not in git) to a new conversation of another agent, model or host.
- Keep or end the source agent. Up to 512 MiB. Offers to clone if the target lacks the repository. A failed relay continues from the last finished step.
- Requests from agents (delegation): an agent asks to give work to another agent. Nothing starts until you choose “Approve and start”. A request shows agent, model, permission and folder. The result goes back to the asking agent. Needs MCP included when preparing the host.
