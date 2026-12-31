---
title: Play back a session
search: Play back what an agent or shell did, and restore files to before a turn
description: Go back in time through the output of an agent or a kept shell, and put the files an agent changed back to how they were before a turn.
---
See what an agent did while you were away, from the output its host still has. If you don't like the result, put the files back to how they were before that turn.

## Play back {#playback}

Touch and hold the tab of an agent or a [kept shell](kept-shells) and choose “Play back”. [An agent's details](agents#states) open it too.

![The Playback screen: the terminal as it was, and below it the time bar, Play with the buttons on either side, 1×, 4×, 10× and Turns](/mobile/img/playback-view-en.webp "300x649")

- Move the bar to see the screen as it was at that time.
- The play button goes on at the pace the output came in, or at 4 or 10 times that. Time in which nothing was written is skipped.
- The buttons on either side go to where the agent's turns start and end. “Turns” lists them.
- “Back to now” returns to the tab.

The agent or shell keeps running on the host while you look. Nothing you do on this screen is typed into it.

By default the host keeps 8 MiB of output per session, for 3 days. Sessions started before the host's stagent was updated have no times and cannot be played back.

## Restore to before a turn {#restore}

You can put the files of an agent's work tree back to what they were when a turn began. This works for agents running in a git work tree.

1. Tap “Turns”, then “Restore to before this turn” on the turn you want.
2. Check the list of files that change and tap “Restore”.

![The “Restore to before turn 1” sheet with the 2 files that change and the Restore button](/mobile/img/playback-restore-en.webp "300x295")

“Undo” afterwards brings back what was there before. Later, undo it from the top of the “Turns” list. The app can undo it until 10 minutes after the session has ended.

After that, while the record is kept, run the `git restore` command shown in the “Turns” list on the host. It overwrites the files there now.

- Only files change. Commits and branches stay as they are.
- Files your `.gitignore` leaves out are not recorded, so they are not restored.
- In a repository where git converts line endings or runs filters, some files may not come back exactly as they were. They are named before you restore.
- Nothing can be restored while an agent works in that work tree.

A turn that says “The files from before this turn are not recorded” cannot be restored. Nothing is recorded when changed and untracked files pass 100 MiB, or when it would take more than 2.5 seconds.

### Where the records are {#records}

The records are kept in the repository itself, under `refs/stagent/`, and are not sent off the host. By default they are deleted after 3 days. Cleaning up the host in [“Leave SSH Term”](leave) deletes them too.

> An ordinary `git push` does not send them, but `git push --mirror` does. A file with secrets is recorded too unless it is ignored, so list such files in `.gitignore`.

<!-- digest -->
- Play back: touch and hold the tab of an agent or a kept shell, or use the agent's details. A bar shows the kept output at any past time; play at 1×, 4× or 10×, skipping silences; jump to turn starts and ends. “Back to now” returns. Nothing is typed into the session.
- Kept by default: 8 MiB per session, 3 days. Not for sessions started before stagent was updated.
- Restore to before a turn: “Turns” → “Restore to before this turn” → check the files → “Restore”. “Undo” takes it back (in the app until 10 minutes after the session has ended; then with the `git restore` command shown under “Turns”, run on the host). Only the work tree's files change; commits and branches stay. Files that git changes with line endings or filters may not come back exactly; they are named first.
- Not possible: ignored files, while an agent works there, outside a git work tree, over 100 MiB of changes, or when recording takes more than 2.5 seconds.
- Records are in the repository under `refs/stagent/`, for 3 days or until you clean up in “Leave SSH Term”. `git push --mirror` sends them. Files with secrets are included unless ignored.
