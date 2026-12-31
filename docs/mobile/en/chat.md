---
title: The chat view
search: Answer Claude Code and Codex from your phone in a chat view
description: Read an agent's conversation as a chat, send prompts, answer approvals and questions, stop the agent, and see changed files.
---
The chat view shows the conversation of an agent running in a terminal in an easy-to-read form. The agent keeps running on the host, so you can switch between the chat and the terminal at any time. The chat view is a beta.

It needs “Agent features” and, under “Chat view”, “Show the chat view” turned on in the settings.

## Open {#open}

- Tap a row in the [list of agents](agents).
- In a terminal tab, tap “Chat” on the mode bar at the bottom. Agents inside tmux, zellij, screen or herdr work too.

![The chat view: your prompts and the agent's replies in bubbles, with rows for tools and changed files between them](/mobile/img/chat-conversation-en.webp "300x649")

The first time, a note about the beta appears. If stagent (a small helper that reads the agent's conversation) is not on the host, add it with “Install”. If several agents are found, choose one with the button at the top.

To go back to the terminal, tap “Show the terminal” at the top, or “Chat” on the mode bar again.

## Send a prompt {#send}

Type in the box at the bottom and tap the send button or the send key of the keyboard. “Insert line break” adds a line break.

- On a hardware keyboard, `Enter` sends and `Shift+Enter` adds a line break.
- A message sent while disconnected waits and goes once you are connected.
- A message sent to an agent while an approval or question is on screen goes as a new prompt after you answer. With an agent started directly in a plain terminal, the text can go into the menu on screen, so read the note above the box.
- If you see “Not delivered (not in the conversation)”, choose “Send again” or “Back to the input box”. A message is never sent twice by itself.

Commands starting with `/` go to the agent as you typed them. The chat does not suggest commands; switch to the terminal to see the agent's own suggestions.

### Use an earlier prompt {#sent-prompts}

While the box is empty, the clock button “Sent prompts” lets you pick a prompt from the loaded conversation. On a hardware keyboard, `↑` and `↓` do the same. It goes into the box and is not sent yet.

### Give the agent a file or image {#files}

The chat box has no attach button. Send the file to the host with “Upload” on the mode bar, and its path on the host is copied. Paste that path into the box and send it.

### When the PC has unsent text {#draft}

What happens to text waiting in the agent's input box on the PC is set by “When the PC has unsent text” under “Chat view” in the settings.

| Choice | What happens |
|---|---|
| Clear it and send (default) | The text is cleared before sending |
| Set it aside and send | The text is put back where possible. If it cannot be, for example with several lines, the message is sent after it |
| Send it after the text | Your message is added after the text, and both go as one instruction |

## Answer approvals and questions {#answer}

When the agent waits for an answer, a card appears under the conversation.

- Tap an option to send that answer. For questions with several choices, tick them and then send.
- An option that takes text opens an input box.
- “Cancel (Esc)” closes the question without an answer.

![An approval card: “Facts from stagent” with the place, the command and what the agent may do, then choices such as Yes and No](/mobile/img/chat-approval-en.webp "300x471")
![A question card asking for a currency, with a description under each choice](/mobile/img/chat-question-en.webp "300x388")

The options are read from the terminal screen. If the screen changed just before your tap, nothing is sent. Check the card and tap again. If the question cannot be read, “Show the terminal” appears so you can answer there.

### Check before you approve {#approval-facts}

The box “Facts from stagent” above the choices tells what you are about to allow, in the same order for every agent.

1. Where: the host, the working folder and the branch
2. The command to run, or the files to change
3. Files it touches: whether a file is outside the working folder (file changes only)
4. [What it may do](agents#anything) without asking

The text under the box, “What the agent's screen says”, is read from the agent's screen.

- A long command is folded. Tap “Part of it is hidden” to read all of it.
- A line break shows as `⏎`, and characters that are invisible or turn text around show as marks such as `⟨U+202E⟩`.
- “Cannot tell” means SSH Term could not confirm which request the choices answer. That happens when the command is too long for the screen, for plans, MCP tools and web fetches, for file changes in Codex, and for Oh My Pi. Check it in the terminal before you answer. An older stagent on the host also shows “Cannot tell”.

If another request takes its place while you read, tapping a choice sends nothing. Check the choices and choose again.

## Stop the agent {#stop}

While the agent works and the box is empty, the send button turns into a stop button.

Pi, Copilot CLI and Grok Build have no stop button. Switch to the terminal and use the agent's own key.

## Look into the work {#details}

- Tap a tool row to open its input and output. Tools that ran one after another are gathered as “N tools”. Long output shows 12 lines at first.
- Tap “N files” at the end of a turn for the changed files and line counts. Tap a file for its diff.
- Tap a subagent's card to read its conversation. Send instructions to the parent agent.
- “Load earlier messages” at the top loads more of the conversation.
- Code has a copy button. Tap a Mermaid diagram to see it large.

![“2 files” opened: each changed file with the lines added and removed](/mobile/img/chat-files-en.webp "300x215")

While disconnected, you cannot open tool details you have not opened before.

## When a limit stops the agent {#resume-at-reset}

An agent stopped by a usage limit shows “Continue at reset (time)”. Tap it and choose “Book” to have it continue after the reset.

Close any menu on the agent's screen before you book. If anything is typed into the agent after that, the booking is not sent.

<!-- digest -->
- Open: a row in the list of agents, or “Chat” on the terminal's mode bar. Back with “Show the terminal”. Needs “Agent features” and “Show the chat view” on in the settings. A beta.
- Send: the send button; on a hardware keyboard Enter sends and Shift+Enter breaks the line. Messages wait while disconnected. `/` commands can be sent, but are not suggested.
- No attach button. Send the file with “Upload” on the mode bar and paste the copied path.
- “Sent prompts” puts an earlier prompt back into the box.
- Answer approvals and questions on the card; if it cannot be read, answer in the terminal.
- Above the choices of an approval, “Facts from stagent”: where (host, folder, branch), the command or the files to change, whether a file is outside the folder, and what the agent may do. “Cannot tell” if it is not certain which request the choices answer; check in the terminal then. If another request takes its place while you read, nothing is sent.
- The stop button shows only while the agent works and the box is empty. None for Pi, Copilot CLI and Grok Build.
- You can read tool input and output, changed files and diffs per turn, and subagents' conversations.
- Unsent text on the PC is cleared by default. Change it under “Chat view” in the settings.
- An agent stopped by a limit can be booked with “Continue at reset”. Typing into it afterwards cancels the send.
