---
title: Scheduled runs
search: Run Claude Code and Codex prompts on a schedule
description: Have a host run an agent prompt or a command at set times, choose what the agent may do, plan for failures and read the results.
---
Leave regular work to a host, such as checking dependencies every morning or running tests at night. The host starts it by itself when the time comes, so the app does not need to be open.

This works on Linux and macOS hosts, including WSL. It does not work on Windows hosts. [Agent features](agents) must be on, and the host needs stagent, the small helper program the app installs on hosts.

## Create one {#create}

1. Under “Agent” on the home screen, open “Scheduled runs” from a host's ︙ menu and tap +.
2. Under “What to run”, choose “Ask an agent” or “Run a command”, and write the prompt or command. The agent can be Claude Code, Codex or Oh My Pi.
3. Set the “Directory”. If the host has tasks, they are suggested.
4. Choose “When”.
5. For an agent, choose “What it may do”.
6. Under “Before saving”, check what will run and the next times, then tap “Save”.

![The “New scheduled run” screen: a prompt for an agent, the directory, the name and when to run](/mobile/img/schedules-create-en.webp "300x769")

If the name is blank, the first line of the prompt or command is used.

After saving, “Try now” appears. We suggest running it once to see that it works. The try is recorded too.

You can also create one on the “[Start an agent](agents)” sheet: switch to “At set times”. Pick “Every morning 9:00”, “Weekdays 9:00”, “Once…” and so on. “More…” takes you to the screen above.

## Choose the times {#when}

| Choice | When it runs |
|---|---|
| Daily, Weekdays | At the time you set, 9:00 at first. Weekdays are Monday to Friday |
| Weekly | On the days you pick, at the time you set |
| Every N hours | Every 1 to 23 hours, counted from midnight. You also choose the minute |
| Once | One time, on the date and time you set |
| Cron | Five fields (minute hour day month weekday). `0 3 1 * *` is 3:00 on the 1st of each month |

The host checks a cron expression as you type it. You see the rule in words and the next three times.

Times follow the “Time zone”, which is your phone's at first. If the host's clock is in another zone, the screen says so.

## What the agent may do {#permission}

For an agent, choose what it may do while nobody is watching. It runs without waiting for approval, and operations beyond this are refused.

| Permission | What it allows |
|---|---|
| Read only (at first) | Reading files. No writing |
| Edit | Changing files in the directory you chose |
| Anything | Any command without confirmation, including changes, deletes and network access outside the directory |

The details differ between agents.

- With “Edit”, Claude Code can run commands that handle files in the directory. Others, such as `python`, are refused.
- With “Edit”, Codex can run any command, but writing outside the directory and using the network fail.
- With “Edit”, Oh My Pi cannot run commands. It can write files outside the directory.

> Use “Anything” only in an environment you can afford to lose. You are asked once more before it is saved.

## Plan for failures {#limits}

Under “Advanced”:

- Time limit: 1 hour at first. You can choose from 15 minutes to 6 hours, or no limit. A run that takes longer is stopped and recorded as “Timed out”.
- Retry on failure: off at first, up to 3 times. It retries 1, 5 or 15 minutes after a failure or timeout.
- Stop after failures in a row: off at first. Choose 3, 5 or 10.
- Notify: “Only when something went wrong” (at first), “Every time” or “Never”.

One that was stopped shows “Stopped after 3 failures in a row” or the like. Fix the cause and tap “Resume” to run it again from its next time.

To get the results on your phone, turn on [push notifications](notifications). Turning off “Schedules” under the kinds to send stops all of them.

## Read the results {#history}

Open a scheduled run to see its “History”. Tap a run for its result, start and end times and output. If it was retried, you can switch between the tries.

![The History of a scheduled run: whether each day's run succeeded and how long it took](/mobile/img/schedules-history-en.webp "300x338")

- For an agent, you can read the conversation as a chat. “Continue this conversation” lets you take over and approve things yourself.
- While it is running, “Open the running terminal” lets you watch.
- “Copy as text” and “Share” pass the result on.
- The output of the newest 5 runs is kept for each scheduled run. For older ones you see only the end, as the record kept it.

“Operations refused” means the run went to the end, but something beyond its permission was refused.

In the list, failed and automatically stopped ones are under “Needs attention”. The host on the home screen also shows what is running, a problem or the next time.

![The list of scheduled runs; a failed backup is under “Needs attention”](/mobile/img/schedules-list-en.webp "300x308")

## Pause, edit, delete {#manage}

“Schedule” has “Run now”, “Pause” and “Edit”. “Duplicate” and “Delete” are in the ︙ menu.

- Times that pass while it is paused are not run, and not made up after you resume. It goes on from the next time.
- Deleting one deletes its history too.

## If it does not run {#not-running}

- A time that comes while the previous run is still going is skipped.
- After a restart, a host may run nothing until the app connects. If you are asked to “Keep scheduled runs going after a restart” when you create the first one, choose “Install”. Later, use “Start automatically” above the list. This starts stagent when you log in to the host. On a Mac host, runs may wait after a restart until someone logs in.
- Times missed because of a restart are made up with a single run when the app connects.
- On a Mac host, Claude Code may not run while nobody is logged in to the Mac's desktop. Open `claude` once in this app's terminal and use `/login` to fix it.

<!-- digest -->
- A host runs an agent prompt (Claude Code, Codex, Oh My Pi) or a command at set times, without the app being open. Linux, macOS and WSL hosts only, not Windows hosts.
- Create: “Agent” on the home screen → a host's ︙ → “Scheduled runs” → +. Or “Start agent” → “At set times”.
- Times: daily, weekdays, weekly, every N hours, once, cron. The time zone is the phone's at first.
- Permission: read only (at first), edit, anything. Operations beyond it are refused and recorded as “Operations refused”.
- Time limit 1 hour at first. Up to 3 retries, and an automatic stop after 3, 5 or 10 failures in a row (both off at first).
- Notify: only when something went wrong (at first), every time, never. Turn on push notifications to get them on the phone.
- History shows results, output and conversations; “Continue this conversation” takes over. Output of the newest 5 runs is kept.
- A time that overlaps a running run is skipped. Times passed while paused are not made up. “Start automatically” keeps runs going after a restart; on a Mac host they may wait until someone logs in.
