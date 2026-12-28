---
title: Usage limits
search: Watch the Claude Code and Codex 5-hour and weekly limits
description: See how much of the 5-hour and weekly limits of Claude Code, Codex and Antigravity CLI you have used, at the bottom of the window.
---
The bar at the bottom of the window shows the usage of each account you are logged in to.

## Read the bar {#read}

- “5h” is the 5-hour limit and “Wk” the weekly one. They turn yellow at 60% and red at 80%.
- Click the bar for each limit's usage, the time until it resets, how it was measured and when.
- If several hosts use the same account, the latest measurement counts.
- A value measured more than an hour ago is marked “Old value”.

![“Limits” opened from the bar at the bottom: usage and reset times of Claude Code and Codex](/desktop/img/docs/limits-bar-en.webp "400x384")

“Limits” in the settings lists every account, with “Refresh all”.

![“Limits” in the settings, with the usage of each account and “Refresh all”](/desktop/img/docs/limits-settings-en.webp "672x586")

## Where the numbers come from {#source}

stagent measures them on the host. The app only reads the result; your login tokens never leave the host.

| Agent | Source |
|---|---|
| Claude Code | Its statusLine, set up when you [prepare the host](hosts#prepare) |
| Codex | The conversation records Codex keeps |
| Antigravity CLI | `/usage` |

The values of Claude Code and Codex update when you use them. If there is no value yet, run the agent once.

For an agent that stopped at a limit, you can [book it to continue after the reset](chat#resume-at-reset).

<!-- digest -->
- The bottom bar shows 5-hour and weekly usage per account: yellow from 60%, red from 80%. Click it for the time to reset, the source and the time of measurement.
- Supported: Claude Code (statusLine), Codex (conversation records), Antigravity CLI (`/usage`).
- Measured by stagent on the host; login tokens never leave it. Values over an hour old are marked “Old value”. Claude Code and Codex values update when you use them.
