---
title: Prepare a host
description: Prepare a host so you can follow its agents from your phone - what is installed, which files change, supported systems, updating and undoing.
---
To list the agents of a host and receive their states and notifications, prepare the host once. Hosts you only use for plain terminals and the filer do not need it.

First turn on “Agent features” in the settings. While it is off, nothing is installed on your hosts.

## Prepare {#prepare}

1. Open “Agent” on the home screen. Your saved hosts are listed there.
2. Tap “Make the agents on this host available” on the host.
3. Look through “Files to change”. Tap a file with changes to see the difference.
4. Clear the check marks you don't want and tap “Set up”.
5. Open a new terminal on the PC and start an agent.

![The files to change, with what each is for, the items you can untick and the Set up button](/mobile/img/host-setup-files-en.webp "300x748")

The host first says “Set up · no launch seen yet”, then “Active” once an agent has started. Terminals opened before the preparation do not pick it up. Restart agents that were already running to get their states too.

The next time it starts, Codex asks whether you trust the new hooks. Review them and accept.

## What is installed and changed {#changes}

Your shell and agent settings do not change until you tap “Set up”.

| Installed or changed | What it does |
|---|---|
| stagent (`~/.ssh-term/agent`) | A small helper that watches agents on the host. It is checked against the sha256 fixed in the app before it is installed |
| Shell settings files | Agents started in a PC terminal run through stagent, and keep running when the terminal closes |
| Settings of the agents found | Hooks, an extension or a plugin are added, so approvals, waiting for input and finished turns reach the app |

The host downloads stagent from GitHub. If it cannot, the app downloads it and sends it over.

stagent is open source under the MIT license. What it puts on your host, what it changes, where it connects and how to remove it are also in [its README](https://github.com/obutora/stagent#what-it-does-on-your-host). The SSH Term apps themselves are not open source.

These items appear only on hosts where they apply. You can clear any of them.

- “Let Claude Code ask another agent (MCP)”: offered for Claude Code and Codex. It lets them [ask other agents to work](relay). Nothing starts until you approve the request.
- “Measure limit usage (Claude's statusLine)”: shows Claude's limits on the [usage screen](usage#limits). Your current statusLine stays.
- “Keep running after logout”: on Linux, agents keep running after you log out of the PC.
- “Don't let Terminal ask”: Terminal on a Mac no longer asks when you close a window or log out. It takes effect once Terminal is opened again.
- “Keep WSL running”: WSL does not stop after you disconnect. It applies to every WSL distribution on that PC and needs a WSL restart, which ends the running sessions.

## Supported hosts {#hosts}

- Linux, macOS and Windows on x86-64 or ARM64.
- The shells bash, zsh, fish and PowerShell.
- Windows works when the default shell of SSH is cmd or PowerShell. Git Bash is not supported. cmd itself cannot be prepared, so only agents started from PowerShell appear.
- On Windows, closing the console on the PC also ends the agents in it.

If PowerShell is set not to load its profile, you see a warning and “Let PowerShell load the profile”.

If a Mac says “After you log out of the PC, the agent's tools can't use the network”, the reason is under “Details”.

## Change it later {#options}

Tap the “Prepare this host” row of the host to open its state and options.

![The settings of an active host: what happens when the PC terminal closes, the worktree folder and push notifications](/mobile/img/host-setup-done-en.webp "300x361")

- “End the agent when the PC terminal closes”: off at first, so agents continue after the terminal closes.
- When you install another agent later, the row says it was found. Tap “Add to the preparation” and check the files to change.
- If only some files could be written, the row says “Only some shells are set up”. Open it for the result of each file and “Retry”.

## Update {#update}

- On a prepared host, a stagent older than the app needs is updated by itself when you open the list.
- On a host that is not prepared, you see “stagent on this host needs an update”.
- Running sessions continue through an update.
- When there are new hooks or settings, you see “The preparation of this host can be updated”. Tap “Update” to review them before they go in.
- On a host where the desktop app (the DMG for Mac) installed stagent, the mobile app may say that the build does not match the first time you open a chat. Update with the button on the screen to switch to the published build.

## Undo {#remove}

Choose “Remove the preparation of this host” from “⋮” on the “Prepare this host” row, check the files and tap “Remove”.

- This removes the shell settings, the agents' hooks, the statusLine relay and this host's [push notification](notifications) settings.
- It also undoes “Start automatically” for [schedules](schedules).
- Running agents are not stopped.
- Terminals already open on the PC keep the preparation until you close them.
- If the app turned on “Keep running after logout” or “Keep WSL running”, you can choose whether to undo them as well.

stagent itself stays. To remove everything, use [“Leave SSH Term”](leave) in the settings. It shows what stays and what goes, and cleans up host by host. “Remove stagent from the server” in the menu at the top right of the chat view deletes it too.

Neither deletes anything while an agent or kept shell is running. After a clean-up, agents and kept shells stop being available to your other devices that use this host too. The host's preparation and its scheduled runs are deleted as well.

<!-- digest -->
- Where: “Agent” on the home screen → “Make the agents on this host available” on the host → review “Files to change” → “Set up”. Turn on “Agent features” in the settings first.
- Installs stagent (`~/.ssh-term/agent`, sha256-checked) and changes shell settings and the hooks, extension or plugin of the agents found. Settings change only after you confirm.
- Start agents in a new terminal afterwards; restart ones already running. Codex asks you to trust the hooks.
- Optional items: MCP (Claude Code, Codex), Claude's statusLine, keep running after logout (Linux), Terminal's confirmation (Mac), keep WSL running.
- Supported: Linux, macOS, Windows (x86-64, ARM64); bash, zsh, fish, PowerShell. Not with Git Bash as the Windows default shell. On Windows, closing the console ends the agent.
- stagent on a prepared host updates by itself. New hooks go in only after you review them with “Update”.
- “Remove the preparation of this host” undoes the settings, including push settings and the automatic start for schedules. Running agents continue and stagent stays.
- Delete stagent with “Leave SSH Term” in the settings, or “Remove stagent from the server” in the chat view's menu. Neither deletes anything while something runs. The preparation and scheduled runs go too.
- stagent is open source under the MIT license (github.com/obutora/stagent); the apps are not.
