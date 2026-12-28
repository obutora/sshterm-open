---
title: Move a session to another machine or agent
search: Move a Claude Code session to another computer, or continue it in Codex
description: Three ways to continue a Claude Code or Codex session elsewhere - resume a copied transcript, Codex handoff, or a relay that also carries uncommitted changes.
---
To continue a Claude Code conversation on another computer, copy its transcript file there and run `claude --resume` with the path to the file. That moves the conversation, not your uncommitted changes. To bring the changes too, or to continue in Codex, use a relay in SSH Term Desktop.

## Pick a way {#choose}

Checked on December 28, 2026:

| From → to | Way | Uncommitted changes | Conversation |
|---|---|---|---|
| Claude Code → Claude Code | [Copy the transcript](#by-hand) | Move them yourself | The same one continues |
| Codex → Codex | [Handoff in the ChatGPT desktop app](https://learn.chatgpt.com/docs/remote-connections) | Its Git state is carried. The docs do not mention uncommitted changes | The same one continues. The other machine needs a project of the same repository |
| Claude Code ↔ Codex, or any supported agent, on any host | [Relay](#relay) | Carried, except files your `.gitignore` excludes | A new one starts from a summary |

If the work can stay on the machine where it runs, you may not need to move it. See [Leave it where it is](#stay).

## Copy a Claude Code session by hand {#by-hand}

Claude Code keeps each session in one file, `~/.claude/projects/<project>/<session-id>.jsonl`.

1. End the session on the old machine. Commit and push, or copy, the changes you need.
2. Find the file. The newest one is on top:

```
ls -t ~/.claude/projects/*/*.jsonl | head -5
```

3. Copy it to the other machine:

```
scp ~/.claude/projects/<project>/<session-id>.jsonl other-host:~/
```

4. On the other machine, go to the same repository and resume by path:

```
claude --resume ~/<session-id>.jsonl
```

Use the path, not the ID. We tried both with Claude Code 2.1.358 on a Mac, after moving the file to another folder and deleting the original. With the path, Claude remembered the conversation. With the ID, it answered “No conversation found with session ID”.

- The file is plain text and holds much of what the agent read and wrote, which can include secrets. Copy it only to machines you trust, and delete the copy when you no longer need it.
- Large tool outputs and the records of subagents are in separate files beside it, so they do not come along.
- The file's format is internal to Claude Code and [changes between versions](https://code.claude.com/docs/en/sessions#where-transcripts-are-stored), so use the same version on both sides.
- Settings, skills and MCP servers in your home folder are not in the file.

## Relay the work with its changes {#relay}

A relay packs up the conversation and the work in progress, and starts a new agent on the target.

1. In SSH Term Desktop, connect both machines and [prepare them](hosts#prepare). Your own machine needs no SSH.
2. Right-click the agent and choose “Relay…”.
3. Choose the target host, the agent and the model.
4. Choose whether the source agent keeps running or ends, then choose “Relay”.

![The “Relay” sheet: target host, harness, model, source agent and first instruction](/desktop/img/docs/relay-sheet-en.webp "568x522")

It carries the branch, commits you haven't pushed, uncommitted changes and new files that are not in git yet, up to 512 MiB together. Files excluded by `.gitignore`, such as `.env`, are not carried. If the target has no copy of the repository, it offers to clone it.

The new agent reads a document that sums up the conversation. It is a new conversation, not the old one, so it does not remember every detail. Write what matters most as the first instruction. [Relay](relay) has the details.

## Leave it where it is {#stay}

An agent on a host you can reach over SSH does not have to move when you do. Once you [prepare the host](hosts#prepare), it keeps running there, and SSH Term Desktop on another PC or the [mobile app](/mobile/docs/agents) opens the same session. This suits a home PC or a server that stays on.

<!-- digest -->
- Claude Code to Claude Code by hand: copy `~/.claude/projects/<project>/<session-id>.jsonl` and run `claude --resume` with the file's path in the same repository. Resuming a moved file by session ID fails with “No conversation found” (tried with 2.1.358). Uncommitted changes are not included. The file can contain secrets, and its format changes between versions.
- Codex to Codex: Handoff in the ChatGPT desktop app moves the chat and its Git state.
- Between Claude Code, Codex and other agents, or with uncommitted changes: Relay in SSH Term Desktop. Right-click the agent → “Relay…”. Carries the branch, unpushed commits, uncommitted changes and new files not in git yet, up to 512 MiB, but not files excluded by `.gitignore`. A new conversation starts from a summary.
- No move needed: an agent left on a host can be opened from another PC or the phone over SSH.
