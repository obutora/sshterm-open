---
title: Tasks and worktrees
search: Run Claude Code and Codex in parallel git worktrees
description: Start an agent on an issue or PR in its own branch and worktree, and clean up when the work is done.
---
A task ties a working folder and a branch to one issue, one PR or a name of your own. Each task gets its own worktree, so you can work on several in the same repository at once.

## Start from an issue or PR {#from-issue}

1. Right-click a host in the list and choose “Create a task from an Issue / PR…”.
2. Pick a repository to see its open PRs and issues. Type `#123` or a URL and press `Enter` for one that is not listed.
3. Under “Start”, choose an agent or “Terminal only”, write instructions if you like, and choose “Create”.

![The “Create a task” form with an issue of the repository and the agent to start chosen](/desktop/img/docs/tasks-create-en.webp "608x648")

The list comes from `gh` on the host. If `gh` is missing or not logged in, the screen tells you what to do.

## Start from a name {#named}

Choose “Create a named task…”. This also works for repositories that are not on GitHub. The name becomes the branch name, which you can change.

The first time, you set a “Worktree folder”. Tasks are created in `<worktree folder>/<repository>/<name>`.

“Create a task in this repository…” in an agent's right-click menu starts with the repository already chosen.

## Options {#options}

- “Details” lets you change the base branch and the branch name.
- For an issue or PR, “Work in the source checkout” starts on the current branch without a worktree.
- List files that are not in git, such as `.env`, in the repository's `.worktreeinclude` to have them copied into the worktree.
- Folders listed under `sharedDirectories` in `orca.yaml`, such as `node_modules`, are shared instead of copied.
- `scripts.setup` in `orca.yaml` runs after the worktree is created. If the branch's setup differs from the source checkout's, you see it and decide whether to run it.

The progress shows above the pane. If a step fails, choose “Retry”.

## Clean up {#clean-up}

1. Open “Tasks” on the host page.
2. Pick a task and choose “Clean up”.

This removes the worktree and the task's record. The branch is deleted only when no commit would be lost. Issues, PRs and branches on GitHub are not touched.

A task is marked “Can be cleaned up” when its PR is merged or closed, no change or commit would be lost, and its agents have finished their turn. Use “Select the ones that can be cleaned up” to do them together.

![“Tasks” on the host page, with the two tasks that can be cleaned up selected](/desktop/img/docs/tasks-list-en.webp "800x375")

## The worktree list {#worktrees}

“Worktrees” on the host page also lists worktrees you made by hand or with other tools. Check the PR's state, commits not pushed yet and running sessions, then remove them. “Select merged ones without changes” picks several at once.

![“Worktrees” on the host page, with three merged worktrees selected](/desktop/img/docs/tasks-worktrees-en.webp "800x476")

These cannot be removed until you deal with the reason:

- Another worktree is inside it
- It has a submodule
- It is locked with `git worktree lock`

If a repository is missing, add the folder that holds its worktrees to “Watched folders”.

<!-- digest -->
- Task = a working folder (usually its own worktree) and branch tied to one issue, PR or name. Several can run side by side in one repository.
- Create: right-click a host → “Create a task from an Issue / PR…” (needs `gh` logged in on the host) or “Create a named task…” (any git repository).
- Starts an agent or just a terminal. Location: `<worktree folder>/<repository>/<name>`.
- Repository settings: `.worktreeinclude` = files to copy; `orca.yaml` `sharedDirectories` = folders to share, `scripts.setup` = what to run after creation. A setup changed by the branch needs your approval.
- Clean up: “Tasks” on the host page. Removes the worktree and the record, and the branch only when no commit is lost. GitHub is never touched. Merged ones can be cleaned up together.
- The “Worktrees” tab lists and removes worktrees from other tools too. Nested worktrees, submodules and locks block removal.
