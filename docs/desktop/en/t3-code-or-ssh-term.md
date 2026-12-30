---
title: T3 Code or SSH Term
search: T3 Code vs SSH Term - differences and which to use
description: T3 Code or SSH Term? Compare where agents run, how you connect, notifications, permissions, usage data and price, including what SSH Term does not have.
---
T3 Code runs your agents in its own server on the host and shows their conversations in its apps. SSH Term connects over SSH to terminal sessions that stay on the host, and opens the `claude` or `codex` screen as it is. Both work on a computer and on a phone.

![The SSH Term Desktop window: agents by host on the left, an agent's conversation and the choices of an approval on the right](/desktop/img/docs/getting-started-window-en.webp "800x497")

This is an unofficial comparison, written by the developer of SSH Term, who has no connection to the makers of T3 Code. What it says about T3 Code is from the [official docs](https://github.com/pingdotgg/t3code/tree/v0.1.18/docs) of the stable version v0.1.18, read on December 30, 2026. SSH Term is described as released on that day. T3 Code changes quickly, so check its docs for the current state.

## T3 Code suits you if {#t3-code}

- **You want diffs, commits, PRs and a browser on one screen.** T3 Code has views for [diffs](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/diffs.md), [commits and PRs](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/source-control.md) and a [browser](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/browser.md). SSH Term has no view of the whole working tree's diff, and none for committing or reviewing PRs. It shows the [diffs of the files changed in each turn](chat#tools).
- **You want it free.** SSH Term is a paid app.
- **You don't want to set up SSH.** With [T3 Connect](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md), you sign in to the same account on the host and the phone.
- **You want work to resume by itself after a restart.** Once T3 Code starts again, it [resumes supported threads automatically](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/updating.md#continue-threads-after-restarts). In SSH Term you [resume stopped agents yourself](terminal#restore).

## SSH Term suits you if {#ssh-term}

- **You want to keep using the CLI as it is.** Once a host is [prepared](hosts#prepare), the `claude` and `codex` you start in your usual terminal are listed too, and you can open their screens.
- **You want the same terminal on your phone and your computer.** Agents and [kept shells](hosts#kept-shells) stay on the host, so both the desktop app and the [mobile app](/mobile/docs) can open them.
- **You want to connect with nothing but your own SSH.** The computer and the phone each connect to the host directly over standard SSH.
- **You write long prompts in Japanese.** With the Japanese input built into macOS, the Enter that confirms a conversion [does not send the prompt](japanese-ime). The mobile app has an [IME mode](/mobile/docs/typing#ime) where you finish the text before sending it. We have not tested Japanese input in T3 Code, so this is not a comparison.

## Compare the two {#compare}

| | T3 Code | SSH Term |
|---|---|---|
| Where agents run | In [T3 Code's server](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/internals/01_architecture.md) on the host. Closing the last window of the desktop app [stops its local server](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md). It keeps running with the [background service](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/background-service.md), or on Windows and Linux with the setting that keeps it in the tray | In terminal sessions that stay on the host. Agents on a [prepared host or in a kept shell](claude-code-codex-over-ssh#keeps-running) keep running when you close the app |
| The agent's own TUI | You use agents in T3 Code's interface. A request for a button that opens a thread in the original TUI was [closed as not planned in June 2026](https://github.com/pingdotgg/t3code/issues/2574). You can start a CLI in the built-in [terminal](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/terminal.md) | Opens the `claude` or `codex` screen as it is. You can switch to a [chat view](chat) |
| How you connect | [T3 Connect, pairing over a LAN or Tailscale, or SSH from the desktop app](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md). Only T3 Connect needs a sign-in | [SSH](hosts), except the desktop app's own machine, which needs none. From outside you need a VPN such as Tailscale, or a reachable server |
| Notifications while closed | [Push on iOS and Android](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/mobile-notifications.md). Both the phone and the host must be signed in to T3 Connect | On the phone, through [ntfy, Slack, Discord or Telegram](/mobile/docs/notifications); host and project names pass through that service. On Mac and Windows, [OS notifications even with the window closed](notifications#background). No OS notifications on Linux |
| Default permissions | New threads start in [Full access](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/permission-modes.md), without approval prompts. You can change it | Sets none. A newly started agent follows its own settings on the host |
| Usage data | [Minimal by default](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/telemetry.md): hashed IDs, model names, token counts and the like, without prompts, responses or file contents. You can turn it off. The mobile app's crash reports have their own switch | [No usage analytics or crash reporting](/privacy). To check the trial and the number of machines, the desktop app sends a machine ID, the OS and the model of the machine to the developer's server |
| Price | [Free](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/faq.md). More than 3 hosts on T3 Connect need a paid T3 Chat plan | One-time purchases: $4.99 per store for the mobile app (US price), $9.99 for the desktop app after a 14-day trial. They are separate, and the desktop purchase has to be [linked to a Google or GitHub account](license#activate) |
| Systems | [macOS, Windows, Linux, iOS, Android, web](https://github.com/pingdotgg/t3code/blob/v0.1.18/README.md) | [macOS 13 or later, Windows 11 (x64), Linux (x86_64, glibc 2.39 or later)](getting-started), [iOS 15 or later, Android](/mobile/docs/getting-started). No web version |
| Source code | [MIT](https://github.com/pingdotgg/t3code/blob/v0.1.18/LICENSE), except the name and logos | The apps are closed source. [stagent](https://github.com/obutora/stagent), the helper installed on the host, is MIT |

Neither one replaces your Claude Code or Codex subscription.

## Use both {#both}

You don't have to pick one. You can handle diffs and PRs in T3 Code, and use SSH Term for long-running work and for terminals from anywhere. There are things to know first, such as not running one conversation in both at once. See [Use it with T3 Code](t3-code-with-ssh-term).

<!-- digest -->
- An unofficial comparison by the developer of SSH Term. T3 Code facts are from the official docs of the stable version v0.1.18, checked December 30, 2026.
- Main difference: T3 Code runs agents in its own server on the host and shows the conversations in its apps. SSH Term connects over SSH to terminal sessions that stay on the host and opens the CLI's own screen.
- T3 Code suits: diffs, commits, PRs and a browser on one screen; free; no SSH setup; automatic resume after a restart.
- SSH Term suits: the CLI as it is; the same terminal on phone and computer; only your own SSH; long prompts in Japanese (Japanese input in T3 Code was not tested).
- SSH Term does not have: a diff of the whole working tree, views for committing or reviewing PRs, a web version.
- Closing the app: T3 Code's desktop app stops its local server; its background service keeps running. In SSH Term, agents on a prepared host or in a kept shell keep running.
- Notifications: T3 Code pushes to iOS and Android (phone and host signed in to T3 Connect). SSH Term's mobile app uses ntfy, Slack, Discord or Telegram.
- Permissions: new T3 Code threads default to Full access (no approval prompts), which can be changed. SSH Term follows the agent's own settings.
- Usage data: T3 Code defaults to Minimal and can be turned off. SSH Term has no analytics; its desktop app sends a machine ID, OS and machine model to check the trial and the number of machines.
- Price: T3 Code is free (T3 Connect up to 3 hosts). SSH Term is $4.99 (mobile, US price) and $9.99 (desktop), one-time and separate. The desktop purchase is linked to a Google or GitHub account.
- Source: T3 Code is MIT. SSH Term's apps are closed source; stagent is MIT.
