---
title: Remote Control or SSH
search: Claude Code Remote Control or SSH from your phone - which to use
description: Remote Control suits people who use only Claude Code with a Claude plan. SSH suits those who also run Codex, use API keys, or need a terminal. A side-by-side comparison.
---
Use Claude Code's Remote Control if Claude Code is your only agent and you sign in with a Claude plan. It is part of the plan and needs no network setup. Use SSH if you also run Codex or another agent, use an API key or Amazon Bedrock, or want a terminal and files next to the conversation. You can use both on the same machine.

![A host's card with its agents under Needs you, Working and Done](/mobile/img/agents-list-en.webp "300x632")

## Compare the two {#compare}

What is said of Remote Control is from [its documentation](https://code.claude.com/docs/en/remote-control), checked on December 28, 2026.

| | Remote Control | SSH with SSH Term |
|---|---|---|
| Agents | Claude Code | Claude Code, Codex, Copilot CLI and [others](agents#supported), in one list |
| Sign-in | A Claude plan. No API keys, Bedrock, Google Cloud or Foundry | Whatever the agent uses on the host |
| How the phone reaches the machine | Through Anthropic's servers | Directly over SSH. Away from home you need a VPN such as Tailscale, or a reachable server |
| Where the conversation goes | Stored on Anthropic's servers while connected, to sync your devices | Read on the host and sent to the phone over SSH |
| What has to keep running | The `claude` process on the machine. On a remote machine, start it inside `tmux` or `screen` | The machine. Once it is [prepared](host-setup), agents keep running when the phone disconnects |
| Terminal and files | Shows the diff of the changes; files can be attached. No terminal | Terminal, SFTP file browser, port forwarding |
| Notifications | From the Claude app | Through ntfy, Slack, Discord or Telegram |
| Price | Part of the plan | $4.99 once per store (US price), no account |

With either one, the prompt still goes to the model's provider as usual.

## What about Codex {#codex}

The ChatGPT app on your phone [connects to a Mac or Windows PC](https://learn.chatgpt.com/docs/remote-connections) that runs the ChatGPT desktop app, and through it to SSH hosts. That computer has to stay awake with the app open, and it cannot be set up from the Codex CLI.

With SSH Term the phone connects to the host itself, so a Linux server with only the Codex CLI is enough.

## Set up SSH Term {#set-up}

1. Turn on SSH on the machine. On a Mac this is “Remote Login”.
2. To reach it from outside, install [Tailscale](connections#tailscale) on both the machine and the phone.
3. [Add the connection](getting-started) in SSH Term.
4. [Prepare the host](host-setup) so its agents are listed, then start `claude` or `codex` in a new terminal.
5. Turn on [notifications](notifications) to hear when an agent needs you.

## Use both {#both}

Remote Control works in a session you started from SSH Term: type `/remote-control` in Claude Code. If both apps then notify you, turn on “Don't send from SSH Term for claude sessions the Claude app also notifies about” under [“Push notifications”](notifications#kinds).

<!-- digest -->
- Remote Control: Claude Code only, needs a Claude plan (no API keys, Bedrock, Google Cloud or Foundry), goes through Anthropic's servers and stores the transcript there while connected. No network setup, part of the plan (checked December 28, 2026).
- SSH with SSH Term: Claude Code, Codex, Copilot CLI and others in one list, any sign-in the agent uses, a direct SSH connection (Tailscale or similar from outside), terminal, SFTP and port forwarding. $4.99 once (US), no account.
- Codex in the ChatGPT app goes through a Mac or Windows PC running the ChatGPT desktop app. SSH Term connects to the host itself, so a Linux server with the Codex CLI is enough.
- Both can be used on the same session; a setting keeps SSH Term from repeating the Claude app's notifications.
