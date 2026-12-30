---
title: Leave SSH Term
search: Uninstall SSH Term and clean up your hosts
description: What happens to the agents when you delete the app, what stays on a host and what goes, and how to clean up each host, even one the app cannot reach.
---
Delete only the app, and the agents and [kept shells](hosts#kept-shells) on your hosts keep running. To remove what was put on your hosts too, clean up in “Leave SSH Term” in the settings before you delete the app.

![“Leave SSH Term” in the settings: what stays and what goes when you clean up](/desktop/img/docs/leave-ssh-term-en.webp "672x717")

## What stays and what goes {#what-stays}

These stay when you clean up a host:

- Conversations, which Claude Code, Codex and the others write themselves
- Repositories, worktrees and branches
- Files sent from the app, in `~/.ssh-term/uploads` on the host. Delete them by hand if you don't need them

These go:

| What goes | Details |
|---|---|
| Shell wrapper, hooks, MCP and the statusLine relay | Taken out of the config files of your shell and agents, which go back to what they were |
| Starting stagent at login | The systemd or LaunchAgent setting |
| stagent itself | `~/.ssh-term/agent` |
| stagent's records | Scrollback, nicknames, the task list, schedules, suggestions, notification destinations, usage totals |
| Files recorded before each turn | `refs/stagent/` in your repositories. git deletes the data itself later, when it collects garbage |

## Clean up a host {#clean-up}

1. Open “Leave SSH Term” in the settings. It lists your own machine and the hosts you have connected from this computer.
2. Choose “Clean up” on a host, then confirm.

This affects every other SSH Term that uses the host: the mobile app and your other computers. If you use agents or kept shells there again later, stagent is installed again.

![The hosts, each with the names of what still runs and the buttons “Only remove hooks and shell settings” and “End these (4) and clean up”](/desktop/img/docs/leave-hosts-en.webp "672x543")

### When something is still running {#running}

A host with a running agent or kept shell is not cleaned up. You see the names of what runs, and can:

- Wait. “Clean up” appears once everything has ended.
- Choose “Only remove hooks and shell settings”. What runs and stagent stay. Schedules and notifications stop until an app connects again. On Windows hosts this is not offered while something runs.
- Choose “End these (N) and clean up”. After you check the names, exactly those are ended, even in the middle of their work.

“Remove stagent” on the host page also deletes nothing while something runs.

### When something is left afterwards {#left}

If something in a repository could not be deleted, you see where it is and the command that deletes it:

- Records that could not be deleted, or whose repository was moved
- Files moved aside by a “Restore to before this turn” that did not finish. They may be the only copies, so they are not deleted. `moved.txt` beside them tells where each was

The command is not shown again after you close the page, so copy it then.

On Windows hosts, a `stagent.exe.old-…` that was in use may be left. Delete it by hand after a restart.

## Clean up a host you cannot reach {#offline}

A host that is not connected says “Not cleaned up yet”. Choose “Connect” (stagent is installed first if it is missing or too old), or run this in a terminal on the host. You can copy it from the page.

```sh
~/.ssh-term/agent/bin/stagent uninstall --level purge --unless-running
```

On a Windows host, run this in PowerShell:

```powershell
& "$env:USERPROFILE\.ssh-term\agent\bin\stagent.exe" uninstall --level purge --unless-running
```

If something is running, it deletes nothing and lists the names. “flag provided but not defined” means stagent is too old and nothing was deleted. Connect once from the app to update it.

## What is only in the app {#in-app}

Connections, passwords, themes and settings are only in the app. Export the themes you want to keep. If you entered a license key, unregister this computer under “Registered machines” to [free its place for another](license#machines). You do that on a page in your browser.

<!-- digest -->
- Deleting only the app leaves agents and kept shells running on the hosts. To remove what was installed there, clean up each host in Settings → “Leave SSH Term” before you delete the app.
- Stays: conversations, repositories, worktrees and branches, files you sent (`~/.ssh-term/uploads`).
- Goes: shell wrapper, hooks, MCP, statusLine relay (config files go back to what they were), starting at login, stagent (`~/.ssh-term/agent`) and its records, `refs/stagent/` in repositories.
- A host with something running is not cleaned up: wait, “Only remove hooks and shell settings”, or “End these (N) and clean up”.
- A host out of reach: run `~/.ssh-term/agent/bin/stagent uninstall --level purge --unless-running` on it. It deletes nothing while something runs. “flag provided but not defined” means stagent is too old; connect once to update it.
- It affects every other SSH Term that uses the host.
- Only in the app: connections, passwords, themes and settings. Themes can be exported. Registered machines are unregistered in the browser.
