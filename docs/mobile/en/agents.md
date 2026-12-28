---
title: The list of agents
search: See the Claude Code and Codex agents of every host on your phone
description: Read the agents on each host, see which are supported, start and resume agents, and use mute, unread marks and nicknames.
---
“Agent” on the home screen lists your saved hosts and the agents running on them. [Prepare the host](host-setup) first.

While this screen is shown, and for 2 minutes after you leave it, all saved hosts stay connected.

## Read the list {#states}

Each host groups its agents by state.

| Heading | Agents in it |
|---|---|
| Needs you | Waiting for approval, an answer or input. The time is how long it has waited |
| Working | Running agents. The time is how long it has worked |
| Done | Agents that finished their turn, failed or are idle. The time is how long ago |

![A host's card with its agents under Needs you, Working and Done](/mobile/img/agents-list-en.webp "300x632")

- A row shows the name, the project and what the agent is doing now.
- Tap a row to open it in the [chat view](chat). For an agent that needs you, “Answer” opens it too.
- Long-press a row or tap “⋮” for the details. Read the last message or the operation waiting for approval, and choose “Chat”, “Terminal”, “End” and so on.
- “End” stops the agent after you confirm. Closing only the tab leaves the agent running.

![An agent's details: title, directory and more, then the buttons Chat, Terminal, Relay, Mute and End](/mobile/img/agents-detail-en.webp "300x431")

To open agents in the terminal instead, change “When opening an agent” under “Chat view” in the settings.

While a host reconnects, you see its agents as they were last seen. You cannot use them until it is connected.

## Supported agents {#supported}

| Agent | Status |
|---|---|
| Claude Code, Codex, Oh My Pi, Pi, Copilot CLI, Antigravity CLI | Supported |
| Qwen Code, OpenCode, Grok Build | Beta |

Beta agents carry a badge. To report a problem, tap the “Beta” badge in the agent's details or at the top of the chat view. The badge in the list is only a mark.

## Start a new agent {#start}

1. Tap “Start agent” on the host.
2. Choose the “Agent”. Only those installed on the host appear.
3. Enter a “Directory”, or pick one with “Browse…”, “Recently used” or “Filer bookmarks”. Empty starts in your home folder.
4. Tap “Start”. The agent opens.

![The “Start an agent” sheet: how to start, the agent, the directory and the Start button](/mobile/img/agents-start-en.webp "300x649")

If the same agent already runs in that directory, choose “Open it” or “Start another”. For starting from an issue or with a name, see [tasks](tasks). For “At set times”, see [schedules](schedules).

If the button is grey, tap it to see why and what to do next.

## Ended and stopped agents {#ended}

Open “Ended agents and kept shells” from the links under the host. The links appear only when there is an ended agent, a stopped agent or a kept shell.

- “Ended agents” finished by themselves or were stopped with “End”. They leave the list 10 minutes after they end. “Continue this conversation” opens the same conversation in a new session.
- “Stopped agents” were cut off, for example by a host restart. Continue them with “Resume” or “Resume all”. They never resume by themselves, because that costs usage. If you don't resume them, they leave after 7 days. Not available on Windows hosts.

[Kept shells](kept-shells) are listed on the same screen.

## Resume past conversations {#resume}

Tap the host's name and choose “AI agent sessions”. It lists up to the 50 newest conversations of each agent, by project. Tap one to resume it in a new tab.

“Open with” decides where it resumes.

| Open with | When the connection drops |
|---|---|
| None (default) | The agent ends too. On a prepared host it continues |
| Kept shell | It continues on the host, and the tab attaches to it again |
| tmux, zellij, screen, herdr | It continues inside that program, which must be installed on the host |

Automated runs such as `claude -p` are not listed. The list is not available on hosts where you connect straight to Windows. Use the agents inside WSL and make the SSH connection land in WSL.

## Unread, mute and nicknames {#marks}

- Unread: an agent that finished while you were not looking is marked “Done” until you open it. “Mark as unread” puts the mark back. The mark is on this phone only.
- Mute: choose “Mute” in the agent's details or the tab's menu. Push and in-app notifications both stop, but the list still shows the state. Muting is stored on the host and applies to your other devices as well.
- Nickname: long-press the tab and choose “Set nickname”, up to 40 characters. It appears in the list, on the tab and in notifications, and is stored on the host.

With “Name sessions from their first prompt” on, an agent without a nickname gets the first line of its first prompt. The switch is in “Ended agents and kept shells”. It is on by default where stagent supports it. While no link to that screen appears, you cannot change it.

## When an agent is missing {#missing}

Tap “N agents not shown here” for the reason and what to do. Most often the agent was started in a terminal opened before the preparation. Start it again in a new terminal. Agents started from an IDE extension or a desktop app cannot be shown.

<!-- digest -->
- Where: “Agent” on the home screen. Per host: “Needs you”, “Working”, “Done”. Tap a row for the chat; long-press or “⋮” for details and ending. “Answer” opens an agent that needs you.
- Supported: Claude Code, Codex, Oh My Pi, Pi, Copilot CLI, Antigravity CLI. Beta: Qwen Code, OpenCode, Grok Build.
- Start: “Start agent” on the host → agent and directory → “Start”. Needs a prepared host.
- Ended agents (also those stopped with “End”) leave the list after 10 minutes; “Continue this conversation” continues them.
- Stopped agents (host restart and so on): “Resume”. Never automatic, gone after 7 days, not on Windows hosts.
- Past conversations: host name → “AI agent sessions”, up to 50 per agent. “Open with” defaults to “None”. Not available when connecting straight to Windows.
- Mute and nicknames (up to 40 characters) are stored on the host. Unread marks are on this phone only.
- All saved hosts stay connected while the list is shown and for 2 minutes after.
- “Agents not shown here” gives the reason and what to do.
