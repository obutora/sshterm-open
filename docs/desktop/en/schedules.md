---
title: Scheduled runs
search: Schedule Claude Code and Codex prompts on a host
description: Have a host run an agent prompt or a command at set times, choose what the agent may do, and plan for failures.
---
Leave regular work to a host, such as checking dependencies every morning or running tests at night. The host does the work, so it runs even when your PC or the app is off.

## Create one {#create}

1. Open “Scheduled runs” on the host page and choose “Create a scheduled run”.
2. Choose “Ask an agent” or “Run a command”, and write the prompt or command. Agents can be Claude Code, Codex or Oh My Pi.
3. Choose the directory to run in.
4. Choose when: daily, weekdays, weekly, every N hours, once, or a cron expression.
5. Under “Before saving”, check what will run and the next times, then choose “Save”.

![The “New scheduled run” form with the agent, prompt, directory and time filled in](/desktop/img/docs/schedules-create-en.webp "800x629")

We suggest using “Try now” right after, to see one run work.

Times follow the time zone you choose. If the host's clock is in another zone, the screen says so.

## What the agent may do {#permission}

For an agent, choose what it may do while nobody is watching. Anything beyond that is refused, and the result says so.

| Permission | What it allows |
|---|---|
| Read only (default) | Reading files. No writing |
| Edit inside the directory | Changing files in the directory you chose |
| Anything (no confirmation) | Any command, including changes, deletes and network access outside the directory |

The details differ a little between agents, and the screen shows them when you choose. Oh My Pi can write outside the directory even with “Edit inside the directory”.

> Use “Anything” only in an environment you can afford to lose.

## Plan for failures {#limits}

Under “Advanced”:

- Time limit: 1 hour at first. A run that takes longer is stopped and recorded as timed out.
- Retry on failure: up to 3 times.
- Stop after failures in a row: 3, 5 or 10.
- Notify: only when something went wrong (default), every time, or never.

If the previous run is still going, the next time is skipped. Times missed because the host was asleep are made up with a single run when it wakes.

## Read the results {#history}

Choose a run under “History” to see its result, output and conversation. “Continue this conversation” lets you take over from there.

![The history of a scheduled run: each day's result and summary](/desktop/img/docs/schedules-history-en.webp "800x618")

Run now, Pause, Edit, Duplicate and Delete are on the same screen. Times that pass while it is paused are not made up later.

## If it does not run {#not-running}

- If you see “After a restart, nothing runs until the app connects”, choose “Start automatically”.
- On a Mac host, Claude Code may not run while nobody is logged in to the desktop. Open `claude` once in a terminal of this app and use `/login` to fix it.

<!-- digest -->
- A host runs an agent prompt (Claude Code, Codex, Oh My Pi) or a command at set times, even with the app closed.
- Create: host page → “Scheduled runs” → “Create a scheduled run”. Daily, weekdays, weekly, every N hours, once or cron, in a time zone you choose.
- Permissions: read only (default), edit inside the directory, anything without confirmation. Refused operations are recorded.
- Time limit 1 hour by default; up to 3 retries; stop after repeated failures; choose when to be notified.
- A time that overlaps a running run is skipped. Missed times are made up with one run when the host wakes.
- History keeps output and conversations; “Continue this conversation” takes over.
