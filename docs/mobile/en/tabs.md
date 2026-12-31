---
title: Tabs
description: Open and switch tabs, look over them in 3D, group and reorder them, give them nicknames, spot tabs that need you, bring back closed ones, and reopen your tabs at launch.
---
Each terminal, filer and host screen opens in a tab of its own. You can open several tabs on the same host. If you quit the app, it [reopens your last tabs](#relaunch) the next time it starts.

## Open a tab {#open}

On the home screen, tap “Open in Terminal” or “Open in Filer” on the host you want.

While tabs are open, tap the tab count at the top of the screen and choose “New Tab”. The buttons at the end of a connection's row pick what to open. Tapping the row itself lists every choice.

An agent or a [kept shell](kept-shells) has one tab per session. Opening it again takes you to that tab.

## Switch tabs {#switch}

- Tap a tab at the top of the screen.
- Tap the tab count to show “Open tabs”, then tap a tab. With the agent features on, “Agents on this host” is listed below the tabs.
- With 6 or more tabs and agents in total, or with a hardware keyboard, you can type a connection, title or host in the field at the top to narrow the list.
- With a hardware keyboard, use the [shortcuts](wide#keyboard) for the next and previous tab.

![Open tabs, grouped by host; one is marked Needs approval](/mobile/img/tabs-open-en.webp "300x649")

## Look over your tabs in 3D {#space}

The 3D view lays your open tabs out in space, so you can look over them and pick one. Tap the [floating button](#floating-button) over your tabs to open it. You can also tap the tab count, then choose “3D” in the “List | 3D” switch of “Open tabs”. The next time you tap the tab count, the one you chose last comes up.

![The 3D view zoomed in: the tabs of the Payments group one behind the other, with the tabs beside them at the edges](/mobile/img/tabs-space-near-en.webp "300x649")

Each group is one stack. A tab in no group is a stack of its own. The stacks are in the same order as your tabs.

There are two ways to look at them. Switch with the button at the bottom right, or by pinching.

- Zoomed in: one stack is large in front of you. The names and status marks of the tabs behind show above it. The bottom left says which stack and which of its tabs you are at.
- Overview: all tabs stand on a floor, seen from above. The bottom left says how many stacks there are and how many tabs need you.

![The overview in the 3D view, with all tabs standing on a floor](/mobile/img/tabs-space-overview-en.webp "300x649")

| Gesture | Zoomed in | Overview |
|---|---|---|
| Swipe left or right | Goes to the next stack | — |
| Swipe up or down | Goes through the stack: down for the tabs behind, up for those in front | — |
| Tap | Opens the tab | Zooms in on that tab |
| Tap an empty spot | Opens the tab in front | Opens the tab with the thick outline |
| Touch and hold, then let go | Opens the [tab menu](#menu) | The same |
| Touch and hold, then drag | Drops the tab onto another stack to [group it](#space-group) | The same |
| Pinch | Pinch in for the overview | Spread to zoom in |
| Back on Android | Goes back to the tab you came from | Zooms in |

A quick swipe goes past several at once. “List” at the bottom right takes you back to the list in “Open tabs”, which then also comes up the next time.

A tab shows its screen as you last saw it. Open the tab to see what came after that. The status marks, such as “Needs approval” and “Done”, are up to date. A tab that has not been on screen yet shows its name, host and status instead.

“3D view” in the [command palette](#palette) opens it too. With a hardware keyboard, the left and right arrows go between stacks and the up and down arrows between tabs. Enter opens a tab, and Esc goes one step back.

### The floating button {#floating-button}

While a tab is open, a round button floats at the edge of the screen. At first, it opens the 3D view.

- Move it: drag it. It goes to the nearer edge when you let go, and stays there the next time you open the app.
- Change what it does: touch and hold it, then choose “Change action”. You can pick any action in the [command palette](#palette), such as going to the next tab, opening a new tab or pasting.
- Hide it: touch and hold it, then choose “Hide button”.

You can also change the action, or bring back a hidden button, in Settings › Appearance › “Floating button”.

### Drop a tab onto another to group them {#space-group}

Touch and hold a tab, then drag it over another stack. The screen says what happens when you let go.

- On a group's stack, the tab joins that group.
- On a single tab, the two become a new group.
- Over an empty space, the tab leaves its group.

To take it further while zoomed in, hold your finger at the left or right edge. The next stacks come to the front one by one.

![A held tab being dropped onto another stack](/mobile/img/tabs-space-carry-en.webp "300x649")

## Choose the tab bar style {#tab-bar}

Choose it under “Tab bar” in the “Appearance” settings.

| Style | What it does |
|---|---|
| Tab strip (default) | Shows every tab side by side, and scrolls sideways when they do not fit |
| Current tab only | Shows the current tab and the tab count. Swipe the current tab left or right to go to the next one |

## Spot tabs that need you {#needs-you}

These tabs do not go on until you do something:

- An agent waits for an approval, an answer or input.
- The connection dropped and the app stopped trying to reconnect.
- On a host screen, the page or device you were viewing is gone.

When this happens to a tab that is not on screen, a red dot appears on the tab count. “Open tabs” says what it is in words, such as “Needs approval”, “Question” or “Waiting for input”. A tab whose agent finished its turn and that you have not looked at yet is marked “Done”.

To keep the marks still, turn off “Bounce and scroll tabs that need you” in the “Appearance” settings. “Activity” in the settings chooses which states get a mark beside the tab name, and whether “Done” shows. The red dot on the tab count and words such as “Needs approval” show whatever you choose there.

## The tab menu {#menu}

Touch and hold a tab to open its menu. In “Open tabs”, the ⋮ on each row opens it too. What it offers depends on the tab:

- “Reconnect” connects a dropped terminal or host screen again.
- “Relay” [hands an agent's work to another agent](relay).
- “Open in Filer” opens the terminal's current folder in the [filer](filer), in a new tab.
- “Play back” [goes back in time](playback) through the output of an agent or a kept shell.
- “What it may do” shows [what the agent does without asking](agents#anything).
- “Set nickname”, “Mark as unread” and “Mute”.
- “Open …” opens a [port](ports) the session uses in your browser.
- Adding to and removing from a group, moving, and closing.

![The menu of an agent's tab: Relay, Play back, Open in Filer, Set nickname, Mute, Add to new group and Close tab](/mobile/img/tabs-menu-en.webp "300x338")

## Reorder tabs {#reorder}

Touch and hold a tab, then drag it. “Move earlier” and “Move later” in the tab menu work too.

“Open tabs” lists tabs by host, so there you move a tab among those of the same host. To move it past another host's tabs, drag it in the tab strip at the top. You cannot reorder while the list is narrowed.

## Group tabs {#groups}

1. Touch and hold a tab and choose “Add to new group”.
2. For other tabs, choose “Add to group “…””, or drag them into the group.

In the [3D view](#space-group), you can also drop a tab onto another.

![A group named Payments in Open tabs, with two tabs under its heading](/mobile/img/tabs-group-en.webp "300x649")

A group can hold tabs of different hosts. A tab is in one group at a time.

Tap a group's heading to fold or unfold it. Touch and hold the heading for these actions:

| Action | What happens |
|---|---|
| Rename | Gives the group a name. It starts as “Group 1” and so on |
| Change color | Red, orange, yellow, green, blue, purple or gray |
| Ungroup | Keeps the tabs and removes the group, on your other phones and the desktop app too |
| Close the group's tabs | Closes them together. Kept shells and agents keep running on the host; other shells end. If a connected shell would end, the app asks first |

### Reopen a group {#groups-kept}

Which group an agent or kept shell is in is stored on its host. After you start the app again, “Groups” near the top of “Agent” on the home screen lists them. Tap one to open all of its agents and kept shells. On the terminal screen, tap the tab count: “Open tabs” also lists, below the tabs, the groups with something not open in a tab yet.

![“Agent” on the home screen, with the groups Payments and Docs below the usage](/mobile/img/tabs-groups-kept-en.webp "300x400")

Your other phones connected to the same hosts show the same groups. In the desktop app they are the [groups in the list](/desktop/docs/agents#groups). A group with only kept shells does not show in the desktop app's list.

- Closing a tab leaves it in its group. To take it out, choose “Remove from group” from the tab's menu.
- What you change while a host is not connected reaches it the next time it is.
- The groups of ordinary SSH terminals and filers stay on that phone only. They come back when the app [reopens your last tabs](#relaunch).
- The order and what is folded stay on each phone.

## Give a nickname {#nickname}

Touch and hold the tab of an agent or a kept shell and choose “Set nickname”. It can have up to 40 characters. Leave it empty to remove it.

The nickname is kept on the host, so it also shows on other phones and in the desktop app when they connect to that host. It goes when the session ends. Ordinary SSH terminals, filers and host screens cannot have one, and neither can any tab while the agent features are off.

A tab without a nickname is named after the program running in it and its folder. To use the title the shell sets first, turn off “Prefer generated tab names” in the “Terminal & Input” settings.

## Close a tab {#close}

Tap the × on the tab. In “Open tabs” you can also swipe a row to the left.

| Tab | When you close it |
|---|---|
| Agent | The agent keeps running on the host |
| Kept shell | You choose “End kept shell” or “Keep running on host” |
| Any other terminal | It closes without asking, and the shell ends |

If you do not want to be asked each time, tick “Do this from now on”. You can change it later under “Closing a kept shell's tab” in the settings.

## Bring back a closed tab {#reopen}

Right after you close the tab of an agent or a kept shell, tap “Undo” to put it back where it was. One you closed with “End kept shell” also comes back as it was, if you are in time.

If you missed it, tap the tab count, open “Recently closed” and tap “Bring back”. After you close the last tab, nothing opens this list, so tap “Undo” before it goes.

You have 30 seconds. “Bring back closed tabs for” in the settings offers Off, 10 s, 30 s, 1 min, 5 min and 10 min. “Undo” itself stays on screen for 8 seconds at most.

The tabs of ordinary SSH terminals, filers and host screens cannot be brought back. Tabs you closed together with “Close the group's tabs” get no “Undo” and are not in “Recently closed” either. Their agents and kept shells still run on the host, so you can open them again from the home screen.

## Reopen your last tabs {#relaunch}

When the app starts, it opens the tabs you had open last time, in the same order and groups, and connects them again. If a host cannot be reached right away, the app tries a few more times.

| Tab | When it reopens |
|---|---|
| Agent or kept shell | Continues the same session. If that session has ended, you get a new kept shell |
| Any other terminal | Opens a new shell and runs the connection's “Reconnect Commands”, or its “Initial Commands” if there are none |
| Filer | Opens the folder you were last in |
| Host screen or demo | Does not reopen |

A terminal that is not a kept shell ends its shell when you quit the app. If you use tmux, put `tmux attach` in “Reconnect Commands” to pick up where you left off.

Tabs of a connection you deleted do not reopen. Neither do the tabs of agents and kept shells while the agent features are off.

To turn this off, switch off “Reopen last tabs at launch” in the “Terminal & Input” settings. It is on by default.

## Go to anything and the command palette {#palette}

In a terminal tab, two buttons sit at the right end of the key toolbar. Scroll the toolbar sideways if you do not see them. The [shortcuts](wide#keyboard) of a hardware keyboard open them too.

- “Go to Anything”: type the name of a host, agent, kept shell or tab to go there. If the current tab's host uses kept shells, you can also create a new session with the name you typed.
- “Command Palette”: find an action by name and run it, such as “Settings”, “Search” or “Reopen closed tab”. Terminal actions appear only while a terminal tab is open.

<!-- digest -->
- Open: a host's buttons on the home screen, or the tab count → “New Tab”. Agents and kept shells have one tab per session.
- Floating button: a round button over the tabs. It opens the 3D view at first. Drag to move it; touch and hold to change its action or hide it. Settings › Appearance › “Floating button” changes it too and brings back a hidden one. Its action is any from the command palette.
- 3D view: the floating button, the tab count → “3D” in “List | 3D” (your last choice comes up next time), or “3D view” in the command palette. Each group is one stack. Zoomed in: swipe left or right for the next stack, up or down through its tabs, tap to open. “Overview” shows all tabs from above; tap one to zoom in on it. Switch with the button at the bottom right or by pinching. Touch and hold for the tab menu; hold and drop a tab onto another stack to group it, or on an empty space to take it out. A tab shows its screen as last seen; its status mark is up to date.
- Tab bar style: “Tab bar” in the “Appearance” settings. “Tab strip” (default) or “Current tab only” (swipe left or right for the next one).
- Tabs that need you: needs approval, question, waiting for input, connection error, not found. A red dot on the tab count when one is off screen. “Activity” controls the marks beside names and “Done”; the red dot and the words always show.
- Reorder: touch and hold, then drag; or “Move earlier” / “Move later”. In “Open tabs”, only among the same host's tabs.
- Groups: touch and hold → “Add to new group”. They can span hosts. Tap the heading to fold; touch and hold it to rename, change color (7 colors), ungroup or close all (asks first if a connected ordinary shell would end). For agents and kept shells they are stored on the host: after a restart, open them from “Groups” in “Agent” on the home screen, or from “Groups” in “Open tabs” (only groups with something not open yet). Your other phones and the desktop app on the same hosts show them too.
- Nicknames: agents and kept shells only, up to 40 characters. Kept on the host and shown in the desktop app too. Needs the agent features on.
- Close: agents keep running; for a kept shell you choose to end or keep it; other terminals end without asking.
- Bring back: only agent and kept shell tabs. 30 seconds by default, Off or 10 s to 10 min. “Undo”, or the tab count → “Recently closed”. Tabs closed as a group cannot be brought back.
- At launch: the last tabs reopen in the same order and groups and connect again (on by default; “Reopen last tabs at launch” in the “Terminal & Input” settings). Agents and kept shells continue the same session; other terminals get a new shell and run “Reconnect Commands” (for tmux, `tmux attach`); a filer opens its last folder. Host screens and the demo do not reopen, nor do agents and kept shells while the agent features are off.
- “Go to Anything” and “Command Palette”: buttons at the right end of the key toolbar, or Ctrl+Shift+K and Ctrl+Shift+P.
