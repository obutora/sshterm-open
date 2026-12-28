---
title: Notifications
search: Desktop notifications when Claude Code or Codex needs approval
description: Get OS notifications, badges and sounds when an agent needs you or finishes, mute sessions, and keep watching with the window closed.
---
You get an OS notification when an agent starts waiting for you, finishes its turn or fails. Click it to open that agent. Agents you are already looking at do not notify you.

The Linux version shows no OS notifications. Use the marks in the list.

## Choose per state {#activity}

Under “Notifications” in the settings, choose how each state tells you.

![“Notifications” in the settings: a table of states with checkboxes for row mark, notification, badge and sound](/desktop/img/docs/notifications-activity-en.webp "672x407")

| State | Row mark | Notification | Badge | Sound |
|---|---|---|---|---|
| Working | On | Not available | Off | Not available |
| Needs you | On | On | On | On |
| Done | On | On | On | On |
| Failed | On | On | On | On |

These are the defaults. The badge counts agents that need you, failed ones, and finished ones you haven't looked at. On Mac it shows on the Dock and in the menu bar. On Windows, point at the icon in the notification area to see it. Notifications for requests from agents are switched here too.

## Mute {#mute}

Right-click an agent and choose “Mute” to stop its notifications. Muting is stored on the host, so push notifications from the mobile app stop as well. The marks in the list stay.

## Unread {#unread}

An agent that finished and that you haven't opened yet has a bold name and a dot. Opening it clears them. Use “Mark as unread” in the right-click menu to come back to it later.

## With the window closed {#background}

The app stays in the menu bar on Mac and in the notification area on Windows, and keeps notifying you after you close the window. From the icon's menu you can open agents that need you, or quit the app.

Turn on “Launch at login” under “Startup” in the settings to watch from the moment your PC starts.

<!-- digest -->
- OS notifications when an agent needs you (approval or input), finishes or fails. Clicking one opens the agent. Agents in view do not notify. No OS notifications on Linux.
- Settings → Notifications: row mark, notification, badge and sound for each state (working, needs you, done, failed).
- Badge = needs you + failed + finished and unread.
- Muting is per session, stored on the host, and also stops the mobile app's push notifications.
- With the window closed the app stays in the menu bar (Mac) or notification area (Windows) and keeps notifying. It can launch at login. Neither exists on Linux.
