---
title: Tasks and worktrees
search: Start an agent on a GitHub issue in its own git worktree
description: Start an agent on a GitHub issue, a PR or a name of your own in its own folder and branch, and clean up when it is done.
---
A task ties a working folder and a branch to one issue, one PR or a name of your own. Each task usually gets its own worktree (another working folder of the same repository), so you can work on several at once.

You need [Agent features](agents) on and the [host prepared](host-setup).

## Start from an issue or PR {#from-issue}

1. Under “Agent” on the home screen, tap “Start agent” on a host.
2. Under “How to start”, choose “From an Issue / PR”.
3. Pick a repository, then one of its open PRs and issues. You can filter by number or title.
4. Under “What to open”, choose an agent or “Terminal”.
5. Check the “Prompt” and tap “Create the task and start”. With “Terminal” there is no prompt, and the button reads “Create the task and open a terminal”.

![The open pull requests and issues of a repository](/mobile/img/tasks-pick-en.webp "300x649")
![After picking an issue: the place, what to open, the prompt, the branch and “Create the task and start”](/mobile/img/tasks-create-en.webp "300x649")

Only GitHub repositories that are open in a terminal on the host are listed. If yours is missing, `cd` into it in a terminal and try again. Up to 30 PRs and 30 issues are shown.

The prompt holds the number, the title and the URL, not the body. Add your own instructions there.

If the issue or PR already has a task, that task's terminal opens.

## Start from a name {#named}

Under “How to start”, choose “With a name”. A name is drawn for you. “Draw another” gives a new one, or type your own. The branch gets the same name; you can change it under “Details”. Leave the prompt empty to just open the agent.

Here too, you choose from the GitHub repositories open in terminals. `gh` does not need to be signed in.

## Where worktrees go {#folder}

Each host has one “Worktree folder”. Tasks are created in `<worktree folder>/<repository>/<name>`.

- A named task always needs it. If it is not set, you are asked on the spot (`~/worktrees` at first).
- If it is not set, the worktree of an issue or PR goes next to the source checkout.
- To change it later, use “Worktree folder” on the “[Prepare this host](host-setup)” screen. Existing worktrees do not move.

For an issue or PR, choose “Source checkout” under “Place” to start without a worktree. You also choose whether to switch the branch or stay on the current one. One checkout can be used by one task only.

## Copied files and setup commands {#files-setup}

“Details” shows how a new worktree is prepared.

- Files to copy: files that are not in git, such as `.env`, are copied into the worktree once. List them in the repository's `.worktreeinclude`, or use “Add a pattern” here. Added patterns are kept on the host and used for every task of that repository. Files that are not gitignored are not copied.
- Shared directories: folders under `sharedDirectories` in `orca.yaml`, such as `node_modules`, are linked instead of copied.
- orca.yaml setup: the command in `scripts.setup` runs after the worktree is created.

In the “Source checkout”, no files are copied, and the setup runs only if you turn it on.

### Approve a setup {#setup-approval}

If the branch's setup differs from the source checkout's, preparation stops before running it and shows it above the terminal.

- “Approve and run” runs what is shown. The same content is not asked about again.
- “Skip setup and open claude” or the like goes on without it.

> The setup of someone else's PR can run anything on the host. Approve it only if you trust it.

The progress of the preparation shows above the task's terminal. If it fails, tap “Retry” or “Clean up” there.

## The GitHub screen {#github}

When a terminal on the current tab's host is inside a GitHub repository, a GitHub mark appears in the top bar. Tap it to see:

- the repository's branch, with the number of changes and commits to push
- the PR of this branch, or “Create a pull request”, which opens GitHub's page
- open PRs and issues, with the checks and review state of each PR

![The GitHub screen: the pull request of the current branch, then open pull requests and issues with a rocket to start a task](/mobile/img/tasks-github-en.webp "300x649")

Tap a row to open it on GitHub, or long-press it to copy its number. With Agent features on, the rocket at the end of a row starts a task.

### Sign in to GitHub {#github-login}

Issues and PRs are read through `gh`, GitHub's own command, on the host. The app keeps no token. If `gh` is missing or not signed in, the screen shows what to do.

1. Tap “Install and sign in, in a new tab” or “Sign in, in a new tab”.
2. Copy the one-time code shown in the new tab, open the URL and approve. The host needs no browser.
3. Open the GitHub screen again. If you followed “Run the steps yourself” instead, tap “Check again”.

On Windows hosts this screen needs Agent features too.

## List and clean up tasks {#clean-up}

A host with tasks shows “View 2 tasks” or the like below its agents. Tap a task to open its agent, a terminal or the [filer](filer).

![The list of tasks; one is working and one is marked “Can be cleaned up”](/mobile/img/tasks-list-en.webp "300x385")

To finish a task, tap “Clean up” in its details.

- The worktree and the task's record are removed. The branch is deleted only when no commit would be lost.
- Uncommitted changes and running sessions are shown first. Nothing is discarded or ended unless you tap the button that says so.
- Issues, PRs and branches on GitHub are not touched.
- If `orca.yaml` has `scripts.archive`, it runs before the removal. If it fails, you can clean up without it.

For a task in the “Source checkout” the button is “Remove record”. The folder and the branch stay.

“Can be cleaned up” marks tasks whose PR was merged or closed, with no changes or commits to lose and no agent at work. “Select the ones that can be cleaned up” does them together. Nothing is cleaned up automatically.

## The worktree list {#worktrees}

“Worktrees” below a host's agents lists the worktrees of tasks, and also those made by hand or with other tools. It shows size, PR, uncommitted changes and running sessions, with the ones that look safest to remove first.

Remove one with the trash button, or tick several and tap “Remove 3 selected”. “Select merged ones without changes” picks them for you. The source checkout cannot be removed here.

These cannot be removed until you deal with the reason:

- Another worktree is inside it
- It has a submodule
- It is locked with `git worktree lock`

“Other folders in the worktree folder” lists folders there that are not worktrees. Removing one deletes everything in it for good.

If a repository is missing, add the folder that holds its worktrees under “Watched folders”.

<!-- digest -->
- Task = a working folder (usually its own worktree) and branch tied to one issue, PR or name.
- Create: “Agent” on the home screen → “Start agent” on a host → “How to start”: “From an Issue / PR” or “With a name”. Opens an agent or a “Terminal” (no prompt). Needs Agent features and a prepared host.
- Only GitHub repositories open in a terminal on the host can be picked. The issue and PR list needs `gh` signed in on the host.
- Location: `<worktree folder>/<repository>/<name>`. An issue or PR can also use the “Source checkout”.
- `.worktreeinclude` and added patterns = gitignored files to copy. `orca.yaml`: `sharedDirectories` = shared, `scripts.setup` = runs after creation. If the branch's setup differs from the source's, it waits for “Approve and run”.
- GitHub screen: the mark in the top bar when a terminal is inside a GitHub repository. Shows PRs, issues and checks. Sign in through `gh` in a new tab. The app keeps no token.
- Clean up: “View N tasks” below the host's agents. Removes the worktree and record, and the branch only if no commit is lost. GitHub is not touched. Never automatic.
- “Worktrees” also lists and removes those made with other tools. Nested worktrees, submodules and locks block removal.
