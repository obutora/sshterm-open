---
title: Claude Code and Codex on SSH hosts
search: Watch Claude Code and Codex on several SSH hosts in one window
description: See which Claude Code or Codex session on your SSH hosts is waiting for you, answer it from your desk, and when an official app is the better choice.
---
SSH Term Desktop connects to your hosts over SSH and lists every Claude Code and Codex session in one window, with the ones waiting for you on top. You answer in a chat view or in the terminal. The agents run on the hosts. Once a host is prepared, closing the app or your laptop does not stop them.

![The window split into three panes: an agent's conversation on the left, two terminals on the right](/desktop/img/docs/panes-split-en.webp "800x497")

## Which app to use {#choose}

If you use only one of the two agents, its maker's own app may be all you need. Checked on December 28, 2026:

| You want | Use | Good to know |
|---|---|---|
| Claude Code only, on hosts you reach with `ssh` | [SSH sessions in Claude Desktop](https://code.claude.com/docs/en/desktop-ssh) | Tasks can keep running after you quit Desktop. They wait or stop when the Claude sign-in on the host expires: up to 30 days on some plans, otherwise the docs say to keep Desktop connected for tasks over six hours |
| Codex only, on hosts you reach with `ssh` | [SSH connections in the ChatGPT desktop app](https://learn.chatgpt.com/docs/remote-connections) | Codex has to be installed and signed in on the host |
| Claude Code and Codex in one list, across hosts | SSH Term Desktop | Also Copilot CLI, Antigravity CLI, Pi and Oh My Pi |
| The sessions you start in your usual terminal, in the same list | SSH Term Desktop | [Prepare the host](hosts#prepare) once |
| The same sessions from your phone, straight to the host over SSH | SSH Term Desktop with the [mobile app](/mobile/docs) | The computer at your desk can be off. The mobile app is a separate purchase |

SSH Term Desktop uses the `claude` and `codex` commands on your hosts with the accounts you signed in to there. It does not replace those subscriptions.

## Set it up {#set-up}

1. [Install the app](getting-started). The hosts in `~/.ssh/config` are listed from the start.
2. Choose “Connect” on a host. A small helper, stagent, is installed there.
3. On the host page, under “Prepare this host”, choose “Make the agents on this host available”, check the files that will change, then choose “Set up”.
4. Start `claude` or `codex` in a new terminal on the host. It appears in the list.
5. Repeat for each host, then switch the list to “By status” to see all hosts together.

## See who is waiting, and answer {#answer}

![The list by status: below the hosts, the agents under “needs you”, “working” and “done”](/desktop/img/docs/agents-list-en.webp "380x758")

- “Needs you” holds the agents waiting for approval or input, with how long they have waited.
- On Mac and Windows, an OS notification tells you when one starts waiting, even with the window closed. The Linux version has the marks in the list only.
- “Answer” opens the [chat view](chat), where the choices are buttons. You can also type in the terminal.

## What keeps running {#keeps-running}

| What happens | Agents on a prepared host, or in a [kept shell](hosts#kept-shells) |
|---|---|
| You close the app or your laptop | Keep running |
| The SSH connection drops | Keep running |
| The host restarts | Stop. On Linux and Mac hosts, bring them back under [“Stopped agents and shells”](terminal#restore) |

Some Linux hosts stop your programs when you log out. The preparation then offers “Keep running after logout”. WSL stops a little after you disconnect unless [“Keep WSL running”](hosts#wsl) is on.

## Limits to know first {#limits}

- From `~/.ssh/config`, the app does not support `Match`, `ProxyCommand` or `%` tokens. `Include`, `ProxyJump`, `IdentityFile` and `IdentityAgent` work.
- Agents started from an IDE extension or another desktop app cannot be listed.
- stagent has to be installed on each host. It opens no network port.
- It runs on macOS 13 or later, Windows 11 (x64) and Linux (x86_64, glibc 2.39 or later). It is free for 14 days, then $9.99 once for up to 5 of your own machines.

<!-- digest -->
- SSH Term Desktop lists Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi and Oh My Pi sessions of all your SSH hosts in one window, those waiting for approval or input on top.
- Claude Code only: Claude Desktop's SSH sessions may be enough. Codex only: the ChatGPT desktop app's SSH connections. Both agents across hosts, or sessions started in your usual terminal: SSH Term Desktop (checked December 28, 2026).
- Set up: connect the host, “Make the agents on this host available” → “Set up”, then start the agent in a new terminal.
- On a prepared host, agents keep running when the app or the laptop is closed. A restart of the host stops them.
- Not supported: `Match`, `ProxyCommand` and `%` tokens in `~/.ssh/config`; agents started from an IDE extension. No OS notifications on Linux.
- Free for 14 days, then $9.99 once for up to 5 of your own machines. The mobile app is a separate purchase.
