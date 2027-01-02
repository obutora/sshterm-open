---
title: Notifications
search: Desktop notifications when Claude Code or Codex needs approval
description: Get OS notifications, badges and sounds when an agent needs you or finishes, mute sessions, and keep watching with the window closed.
---
You get an OS notification when an agent starts waiting for you, finishes its turn or fails. Click it to open that agent. Agents you are already looking at do not notify you.

The Linux version shows no OS notifications. Use the marks in the list.

## Choose per state {#activity}

Under “Notifications” in the settings, choose how each state tells you.

![“Notifications” in the settings: a table of states with checkboxes for row mark, notification, badge and sound, and below it the switches for requests from agents and the quick answer window](/desktop/img/docs/notifications-activity-en.webp "672x465")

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

## Answer in the quick answer window {#quick-answer}

A small window that shows only the agents that need you, one at a time, so you can answer right there. It works with the main window closed.

![The quick answer window with the box “Facts from stagent”, the options and the reply field](/desktop/img/docs/quick-answer-window-en.webp "520x560")

1. Press `Ctrl+Cmd+Option+A` (`Ctrl+Alt+Shift+A` on Windows and Linux). It opens from any app. Press it again to close the window.
2. Choose an option, or type a reply and send it. `Cmd` + number (`Ctrl` + number on Windows and Linux) picks an option too.
3. After you answer, the next agent appears. When none are left, the window closes and you are back in the app you were using.

“Open the quick answer window” is in the command palette too. While an agent needs you, it is also in the menu of the icon in the menu bar (Mac) or notification area (Windows).

For an approval, the box at the top shows the command or the files to change, and where. [Check before you approve](chat#approval-facts) explains it.

Approvals come first, then whoever has waited longest. If others are waiting, “›” puts one off. “Open in full” goes to that session in the main window. `Esc` or a click outside closes the window, and whatever you haven't answered stays. Showing an agent here does not mark it as read.

Options that have just appeared are dimmed for a moment and cannot be pressed, so a second press never answers an approval you haven't read.

To open this window from notifications, turn on “Open the quick answer window from notifications” under “Notifications” in the settings (off by default).

On Linux with Wayland, the shortcut does not work while another app is in front. Assign a key to the command shown under “Keyboard” in the settings, using your desktop's keyboard settings.

## With the window closed {#background}

The app stays in the menu bar on Mac and in the notification area on Windows, and keeps notifying you after you close the window. From the icon's menu you can open agents that need you, open the [quick answer window](#quick-answer), or quit the app.

Turn on “Launch at login” under “Startup” in the settings to watch from the moment your PC starts.

<!-- digest -->
- OS notifications when an agent needs you (approval or input), finishes or fails. Clicking one opens the agent. Agents in view do not notify. No OS notifications on Linux.
- Settings → Notifications: row mark, notification, badge and sound for each state (working, needs you, done, failed).
- Badge = needs you + failed + finished and unread.
- Muting is per session, stored on the host, and also stops the mobile app's push notifications.
- Quick answer window: `Ctrl+Cmd+Option+A` / `Ctrl+Alt+Shift+A` from any app (not on Wayland). Answers agents that need you one at a time, approvals first. `Cmd` / `Ctrl` + number picks an option. Opening it from notifications is a setting, off by default.
- With the window closed the app stays in the menu bar (Mac) or notification area (Windows) and keeps notifying. It can launch at login. Neither exists on Linux.
