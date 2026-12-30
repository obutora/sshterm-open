---
title: Notifications
search: Phone notifications when Claude Code or Codex needs approval
description: Get approvals and finished turns of agents through ntfy, Slack, Discord or Telegram, choose what is sent, mute, and fix missing notifications.
---
Your phone can tell you when an agent needs approval, waits for input or finishes its turn, even while SSH Term is closed. Notifications travel from the host through the free ntfy app, or through Slack, Discord or Telegram.

First [prepare the host](host-setup) you want to hear from.

## Receive in ntfy {#ntfy}

1. Turn on “Push notifications” in the settings.
2. The first time, choose “[What notifications carry](#content)” and tap “Next”. “Up to project names” is selected at first. You can change it later.
3. Choose “In the ntfy app”. A destination for this phone is made.
4. Subscribe in the ntfy app.
   - Android: tap “Open in ntfy”. If ntfy is not installed, the store opens.
   - iPhone and iPad: install it with “Get ntfy”, tap “Copy the topic URL”, then tap + in the ntfy app and paste it.
5. Tap “Next” to get a test from a host. If it arrived, tap “Yes”.

![The “Subscribe in the ntfy app” sheet with Open in ntfy and Copy the topic URL](/mobile/img/notifications-ntfy-en.webp "300x328")

With ntfy from F-Droid, subscribe with + in the ntfy app instead of the link.

Prepared hosts get the destination by themselves when they are connected. If none is connected yet, the test is sent when the first host has been prepared.

## Receive in Slack, Discord or Telegram {#chat}

1. In “Push notifications”, choose “In Slack, Discord or Telegram”. The first time you turn notifications on, you choose “What notifications carry” before that. If you already use ntfy, choose “Add a chat destination”.
2. Choose the service and follow the “Steps” on the screen to make a URL. Telegram uses a bot token and a chat_id.
3. Paste it and save. A test arrives.

“Copy for an agent” gives you instructions you can hand to an agent.

![The Push notifications page with ntfy and Slack as destinations](/mobile/img/notifications-page-en.webp "300x592")

- ntfy and a chat destination work at the same time. You can have one chat destination.
- Use a channel only you are in. Anyone who knows the URL or token can post there or control the bot.
- Slack needs an Incoming Webhook. A Workflow Builder webhook does not work.

## Choose what is sent {#kinds}

Set this under “What to send”.

| Kind | Default |
|---|---|
| Needs approval, waiting for input, turn complete, failed | On |
| Exited | Only abnormal exits |
| Notifications from the terminal (the bell and so on) | Off |
| [Schedules](schedules), [usage limits](usage#limits), agent requests | On |

![The “What to send” list with a switch for each kind](/mobile/img/notifications-kinds-en.webp "300x581")

No push is sent:

- while you are at the PC using that agent's terminal
- while SSH Term is open in front watching the host. The app tells you inside instead
- for agents not started through stagent, such as those in an IDE

“Don't send from SSH Term for claude sessions the Claude app also notifies about” keeps you from hearing the same thing twice. It is off at first.

## What a notification says and opens {#content}

“What notifications carry” under “Push notifications” sets how much a notification says, for every destination and kind.

| Choice | Title | Text |
|---|---|---|
| Just the alert | SSH Term | A fixed phrase such as “Needs approval” |
| Up to project names | host · agent · project folder | A fixed phrase |
| Up to questions | host · [nickname](agents#marks) if there is one, else host · task · agent · folder. For a schedule, its name | Also the name of the tool, and the question an agent asks |

![The “What notifications carry” sheet: Just the alert, Up to project names or Up to questions, then Next](/mobile/img/notifications-content-en.webp "300x446")

A nickname may be given automatically from the first line of your first prompt, and a schedule is at first named after the start of its prompt. “Up to project names” leaves out nicknames, the names of tasks and schedules, tool names and questions. In a worktree, the original repository's name is shown instead of the worktree's.

Phones that already used notifications stay on “Up to questions”. Whatever you choose, the link carries the IDs of the host and the session, and the kind of notification can be told. Notices inside the app do not change.

stagent on the host leaves the rest out. A host with an older stagent sends everything, including nicknames, tool names and questions, until it is updated. If its row says “Sending everything (stagent needs an update)”, tap it to update.

Tap an ntfy notification to open SSH Term at that agent. In Slack, Discord or Telegram, tap “Open in SSH Term” in the message. It opens through a page in the browser.

Notifications of a host this phone has never connected to cannot be opened.

What you chose to include passes through the ntfy server (ntfy.sh by default). In a chat service it stays there, and everyone in the channel can read it.

| Destination | Next notification of the same agent | After you answer |
|---|---|---|
| ntfy on Android | Replaces the earlier one | Goes away |
| ntfy on iPhone and iPad | Adds another one | Stays |
| Discord, Telegram | The earlier message is deleted | Changes to “Resolved” |
| Slack | Adds another message | Stays |

## Notices inside the app {#in-app}

While SSH Term is open in front, a short notice appears on the screen. “Open” takes you to the agent.

Under “Activity” in the settings, switch “Tab marks” and “In-app notifications” for each state. Tab marks are on at first for working, needs you, done and failed. In-app notifications do not exist for working and are on at first for the others.

Schedules, usage limits and notifications from the terminal follow “[What to send](notifications#kinds)” inside the app too.

## Stop notifications {#stop}

- One agent: choose “Mute” in its details or the tab's menu. In-app notifications stop too.
- One host: turn on “Don't send from this host” in the host's row under “Push notifications”.
- Everything: turn off “Push notifications”.

A host stops the next time it is connected. The number of hosts still sending is shown at the top of the page. To stop them for sure, use “Recreate the ntfy destination”, or disable the URL or token in the chat service.

## Your own ntfy server {#server}

Under “Advanced”, enter the URL in “Self-hosted ntfy server” and an access token if it needs one. For notifications to reach iPhone and iPad without delay, the server needs `upstream-base-url: https://ntfy.sh`.

## When nothing arrives {#troubleshooting}

The host's row shows its state and last failure. Use “Send a test” and answer “No” to get a list of things to check.

- Check that notifications are allowed for ntfy or the chat app you use.
- Check that the ntfy app subscribes to the destination shown on the page.
- “Needs preparing”: [prepare the host](host-setup). “Not sent to the host yet (not connected)”: connect to it.
- “Cannot send to chat (stagent needs an update)”: tap it to update stagent.
- If you are asked about another phone's destination, choose “Use the same one” or “Switch to this phone's”.
- After restoring a backup, enter the access token of your own server again. The URL of a chat destination is not in the backup either. It comes back when a host that has it is connected. If it does not, tap “Paste again”.

<!-- digest -->
- Where: “Push notifications” in the settings. Needs a prepared host. Destinations: the ntfy app and one of Slack, Discord or Telegram, usable together.
- ntfy: “Open in ntfy” on Android; on iPhone and iPad copy the topic URL and paste it with + in ntfy. Then send a test.
- Sent by default: approvals, input, finished turns, failures, abnormal exits, schedules, usage limits, agent requests. Terminal notifications are off.
- Nothing is pushed while you use that terminal at the PC, or while SSH Term is in front watching the host.
- “What notifications carry”: just the alert (title “SSH Term”), up to project names (preselected when first turned on), or up to questions (phones that already used notifications; also nicknames, names of tasks and schedules, tool names and questions; a nickname may be the first line of the first prompt). The title at “up to project names” is host, agent and project folder. The IDs of the host and session stay in the link. An older stagent sends everything until updated.
- Tapping an ntfy notification opens the agent; in chat services, tap “Open in SSH Term” in the message.
- On Android ntfy replaces notifications and clears them when resolved; on iPhone and iPad they stay. Discord and Telegram change to “Resolved”; Slack messages stay.
- “Mute” is per agent, “Don't send from this host” per host. Hosts stop the next time they are connected.
- In-app notifications and tab marks are set per state under “Activity” in the settings. Schedules, usage limits and terminal notifications follow “What to send”.
- Nothing arrives: use “Send a test” and look at the host's row; check the notification permission, the subscription, the preparation and stagent's version.
