---
title: Usage and limits
search: Check Claude Code and Codex usage and limits on your phone
description: See tokens, estimated cost and the 5-hour and weekly limits of your agents, get limit notifications, and make a share image of your records.
---
See how many tokens your agents used and how much of the services' limits is gone, host by host. This covers the [hosts you prepared](host-setup).

## Open the usage screen {#open}

1. Open “Open tabs” from the tab bar.
2. Tap the usage summary at the top.
3. In “Hosts”, tap the host you want.

![The usage summary above Open tabs: Claude at 62% of the 5-hour limit and 41% of the week](/mobile/img/usage-summary-en.webp "300x154")

“Hosts” lists today's tokens and the limits of every host. If you have several hosts, you can also switch at the top right of the screen.

### Choose what the summary shows {#summary}

Choose what the summary shows with “Usage summary” in the settings: “5h and week”, “5h only”, “Week only” or “Hide”. Choose how it is grouped with “Usage summary grouping”.

- “By provider” (default): the summary does not appear while there is no limit value yet.
- “By host”: prepared hosts appear even without a limit value. Tap a host to open its usage screen directly.

## Limits {#limits}

“Limits” shows the share used and the time of the reset. The color changes to a warning at 60% and to a stronger one at 80%.

![The Usage screen: the limits of Claude and Codex, then today's estimated cost and tokens](/mobile/img/usage-limits-en.webp "300x649")

| Agent | Measured from | Updated when |
|---|---|---|
| Claude Code | Its statusLine | You use Claude Code (Pro or Max) |
| Codex | Codex's conversation records | You use Codex |
| Antigravity CLI | `/usage` | SSH Term is open in front (at most every 15 minutes), and when you open the usage screen |

Limits known from Oh My Pi's records are shown too.

- If Claude Code has no value, tap “Measure limit usage” to add it to the host's preparation.
- A value measured more than an hour ago is marked “Old value”.
- Some agents also show limits per model.

Under “How limits are measured”, you can also measure Claude and Codex with a private API. Even while you are not using the agent, it measures while SSH Term is open in front, at most every 15 minutes, and when you open the usage screen. It does not measure while the app is closed. It is off at first. When it is on, stagent on the host reads the agent's login token. It never changes it. The API is not public, so it may stop working.

### Limit notifications {#limit-notifications}

You are told when a limit passes 80% and 100%, and when a limit that reached 100% resets. Switch this with “Usage limits” under [push notifications](notifications#kinds). It is on at first. Values more than an hour old do not notify.

For an agent stopped by a limit, you can [book it to continue after the reset](chat#resume-at-reset).

## Tokens and estimated cost {#tokens}

Choose “Today”, “7 days”, “30 days” or “All”.

- Tokens are split into input, output, cache read and cache write.
- Tap a bar for the tokens and estimated cost of that day.
- “Breakdown” shows the usage by agent, model or project.
- “Top sessions” lists the conversations that used the most tokens.

The estimated cost is usage times list prices, in US dollars. It is not a bill. For Oh My Pi and Pi, the amounts the agents recorded themselves are used. Models missing from the price table are marked as price unknown and left out of the total.

Copilot CLI's usage is not counted. Usage is counted from the records on the host, so work done outside the app is included.

## Records {#records}

“Records” adds up all the hosts you prepared. Open it from the card at the top of “Agent” on the home screen, or from the numbers above “Saved Connections”.

- “Numbers”: all tokens so far, your streak, conversations and instructions given, with the last 14 days and this week.
- “Achievements”: the days your tokens, streak, conversations or instructions reached a milestone, and the progress to the next one.
- “Supporter badges”: the times you supported development from this phone.

![The Numbers tab of Records: tokens, streak, conversations and instructions given, and a chart of the last 14 days](/mobile/img/usage-records-en.webp "300x492")

The streak is the number of days in a row your agents used tokens. If you have not used them today yet, it counts up to yesterday. “Instructions given” counts the approvals, answers and replies sent from the chat view on this phone. What you type in the terminal is not counted.

Reaching a milestone shows a celebration. To hide it, turn off “Celebrate achievements” in the settings. Achievements are still counted.

## Make a share image {#share}

1. Tap the button at the top right of Records. Tapping an achievement works too.
2. Choose the shape, period, what to show, a caption and the background.
3. Tap “Share” and choose where to send it.

- The shape is square or tall.
- “Estimated cost” and “Instructions given” are not shown at first. The cost is always marked as an estimate.
- The caption can have 2 lines and 60 characters. You can use your own photo as the background.
- The SSH Term name, logo and store URL are always included. Host names, projects and supporter badges never appear.

“This week” is the 7 days up to today, and “This month” the 30 days up to today.

<!-- digest -->
- Where: “Open tabs” from the tab bar → the usage summary at the top → a host in “Hosts”. Covers prepared hosts.
- With the default “By provider”, the summary needs a limit value to appear. “By host” shows without one and opens the host you tap.
- Limits: Claude Code (statusLine), Codex (records), Antigravity CLI (`/usage`), and Oh My Pi's records. Colors change at 60% and 80%. Values over an hour old are marked “Old value”.
- Measuring with the private API is for Claude and Codex only and off at first. The private API and Antigravity CLI are measured while the app is in front (at most every 15 minutes) and when the usage screen opens.
- Limit notifications at 80%, 100% and the reset, on by default. Switch them with “Usage limits” under push notifications.
- Ranges: today, 7 days, 30 days, all. Breakdown by agent, model or project. Copilot CLI is not counted.
- Estimated cost is in US dollars and not a bill. Models without a price are left out of the total.
- Records add up all hosts: tokens, streak, conversations, instructions given, achievements. Instructions are only those sent from the chat view on this phone.
- Share image: top right of Records. Cost and instructions are off at first. Host names and projects never appear.
