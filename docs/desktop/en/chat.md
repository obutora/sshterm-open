---
title: Reply in the chat view
search: Approve and reply to Claude Code and Codex in a chat view
description: Read an agent's conversation, answer approvals and questions, send replies, check changed files, and continue past conversations.
---
The chat view shows an agent's conversation in a readable form. The agent itself stays on the host, so you can switch between chat, terminal and the mobile app and carry on.

![The chat view of Claude Code, with the reply box under the conversation](/desktop/img/docs/chat-view-en.webp "800x607")

Switch with “Chat” and “Terminal” in the pane's header. The choice is remembered for each agent.

## Answer approvals and questions {#answer}

When an agent waits for an answer, its choices appear as buttons under the conversation. Click one to send it. If you already answered on the phone or in the terminal, the buttons go away.

![The chat view waiting for approval: “Facts from stagent”, and buttons to allow or refuse running flutter test](/desktop/img/docs/chat-approval-en.webp "800x607")

![The chat view waiting for an answer, with the choices for a question about search order](/desktop/img/docs/chat-question-en.webp "800x607")

While a menu is open, answer it first. The reply box cannot send until then.

To answer waiting agents one after another while you work in another app, use the [quick answer window](notifications#quick-answer).

### Check before you approve {#approval-facts}

The box “Facts from stagent” above the choices tells what you are about to allow, in the same order for every agent.

1. Where: the host, the working folder and the branch
2. The command to run, or the files to change
3. Files it touches: whether a file is outside the working folder (file changes only)
4. [What it may do](agents#anything) without asking

The text under the box, “What the agent's screen says”, is read from the agent's screen.

- A long command is folded. Click “Part of it is hidden” to read all of it.
- A line break shows as `⏎`, and characters that are invisible or turn text around show as marks such as `⟨U+202E⟩`.
- “Cannot tell” means SSH Term could not confirm which request the choices answer. That happens when the command is too long for the screen, for plans, MCP tools and web fetches, for file changes in Codex, and for Oh My Pi. Check it in the terminal before you answer. An older stagent on the host also shows “Cannot tell”.

If another request takes its place while you read, clicking a choice sends nothing. Check the choices and choose again.

## Send a reply {#reply}

- `Enter` sends, `Shift+Enter` starts a new line.
- Type `/` for slash commands: the built-in ones, and your own commands and skills on the host. Pick with `↑` `↓`, insert with `Tab` or `Enter`.
- To stop a working agent, switch to the terminal and press the agent's own key, such as `Esc`.

## Tool calls and changed files {#tools}

Each tool call is one line. Click it to see its input and output. When an agent uses subagents, their progress shows in the conversation too.

At the end of a turn you see the number of changed files with the lines added and removed. Open it for the list, and click a file for its diff. To edit the file itself, open the [filer](filer).

![The changed files at the end of a turn opened up, showing the diff of README.md](/desktop/img/docs/chat-files-en.webp "800x662")

Point at a reply or a tool line to get a copy button on its right. Replies are copied as Markdown.

## Read earlier messages {#earlier}

The view opens with the latest 60 messages. Scroll up past the top to load earlier ones. The scroll bar that appears on the right edge when you scroll also moves through the messages loaded so far.

## Continue after a usage limit {#resume-at-reset}

An agent that stopped at a usage limit offers “Continue at reset” with the time. Book it, and the agent is told to continue once the limit resets. If you type anything after booking, it is not sent.

If a menu such as `/rate-limit-options` is open on the agent's screen, close it before booking.

## Continue a past conversation {#past}

1. Open “Past conversations” on the host page.
2. Pick a conversation to read it.
3. Choose “Continue this conversation” to open it in a new session. If it is already running somewhere, that session opens instead.

![A past conversation opened for reading, with “Continue this conversation” at the top right](/desktop/img/docs/chat-past-en.webp "800x430")

<!-- digest -->
- Switch between “Chat” and “Terminal” in the pane's header. The agent runs on the host, so chat, terminal and phone share one conversation.
- Approvals and questions are answered with buttons. The reply box cannot send while a menu is open.
- Above the choices of an approval, “Facts from stagent”: where (host, folder, branch), the command or the files to change, whether a file is outside the folder, and what the agent may do. “Cannot tell” if it is not certain which request the choices answer; check in the terminal then. If another request takes its place while you read, nothing is sent.
- Reply: Enter sends, Shift+Enter adds a line, `/` suggests slash commands (built-in, your own, skills). There is no stop button; use Esc or the agent's key in the terminal.
- Click a tool line for its input and output; open the changed-files line at the end of a turn for a diff per file.
- After a usage limit, “Continue at reset” books a resume for when the limit resets.
- Host page → “Past conversations” → “Continue this conversation” reopens an ended conversation in a new session.
