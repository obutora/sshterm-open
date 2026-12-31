---
title: Use it with T3 Code
search: Use T3 Code and SSH Term on one machine and move conversations between them
description: Diffs and PRs in T3 Code, long-running work and terminals from anywhere in SSH Term. How to use both on one machine, and what to know first.
---
T3 Code and SSH Term work side by side on one machine. Read diffs and handle PRs in T3 Code. Use SSH Term for work that runs for a long time, or that you want to reach from elsewhere in a full terminal. A Claude Code or Codex conversation can end in one and carry on in the other. To pick just one, see [T3 Code or SSH Term](t3-code-or-ssh-term).

We tried this on December 30, 2026, on one Mac (macOS 27.0.1) with T3 Code 0.1.18, SSH Term's stagent 0.40.0, Claude Code 2.1.358 and Codex 0.160.1. Test replies stood in for the models. We started T3 Code from the command line and used it in a browser. On the SSH Term side we made the same calls the app sends to the host, rather than pressing its buttons. We have not tried Windows, Linux, or T3 Code's desktop and mobile apps.

## Know this first {#before}

- **Don't run one conversation in both at once.** Claude Code does not stop you, and the conversation splits in two. [End it in one](#move), then move.
- **Start T3 Code outside SSH Term's terminals.** If you start `t3` in a kept shell of SSH Term, approvals and finished turns of T3 Code's agents reach SSH Term as if they came from that terminal. You cannot answer them there. In the desktop app, terminals on your own machine are [kept shells](hosts#kept-shells) from the start. This is a bug in SSH Term.
- **Don't remove a worktree T3 Code is using from SSH Term.** SSH Term's “Worktrees” list has no mark for one that a T3 Code agent is working in, and lets you remove it if nothing has changed. This is a bug in SSH Term too. Check in T3 Code before you [clean up](#worktrees).
- **Answer T3 Code's agents in T3 Code.** They are not in SSH Term's list.

## Which one for what {#choose}

| You want to | Use |
|---|---|
| Read diffs, open and review PRs | [T3 Code](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/source-control.md) |
| Keep an agent you started in your usual terminal running after you close the app | SSH Term |
| Open the full terminal from your phone and answer there | SSH Term's [mobile app](/mobile/docs) |

T3 Code runs its agents inside its server. When we stopped the server the agents stopped too, and they resumed at the next start. Its [background service](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/background-service.md) runs the server without a terminal open (we have not tried the service).

## What SSH Term shows {#list}

| Started as | In SSH Term's list | SSH Term's notifications |
|---|---|---|
| Claude Code in a T3 Code thread | No. While it runs, it is under “Not shown here” on the host page, as “An IDE extension or the Desktop app” | No push |
| Codex in a T3 Code thread | No | No push |
| `claude` typed in T3 Code's own terminal | Yes, like any other agent | Like any other agent |

A `claude` started in T3 Code's terminal kept running after we stopped T3 Code's server, and could be picked up in SSH Term. The host has to be [prepared](hosts#prepare).

## Move a conversation {#move}

In both directions, carry on in the same folder on the same machine.

### From T3 Code to SSH Term {#to-ssh-term}

![A past conversation opened for reading, with “Continue this conversation” at the top right](/desktop/img/docs/chat-past-en.webp "800x430")

1. Wait until the thread has finished its turn in T3 Code.
2. In SSH Term, open “Past conversations” on the host page. T3 Code's threads are there too, titled with their first prompt.
3. Pick the conversation and choose “Continue this conversation”.

If Codex says “This conversation is open in another app”, T3 Code still holds it. Wait about two minutes after the last turn, or quit T3 Code, then press `R`.

### From SSH Term to T3 Code {#to-t3-code}

1. End the agent in SSH Term (`/exit` in Claude Code, `/quit` in Codex).
2. In T3 Code, go to Settings → Projects and choose “Open” next to “Import projects and their threads”.
3. Select the project and choose “Import threads and start”.
4. Imported conversations are under “Settled” at the bottom of the list. Open one and send a message to carry on.

According to T3 Code's docs, it [imports conversations of the last 30 days](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/welcome-page.md), up to 200 messages each, without tool activity and attachments. Imported threads start in “Full access”, which does not ask before acting.

A conversation that began in T3 Code and continued in SSH Term needs no import to go back. Send a message in its original thread. T3 Code does not show what was said in SSH Term, but the agent remembers it.

## What happens if both run it {#same-time}

- **Claude Code**: both go on without a warning. The side you type in later does not know what the other said, and the conversation splits. When we resumed it, only one branch carried on.
- **Codex**: the side that opens it second is stopped. T3 Code reports that another Codex client has it open, and the terminal shows a lock.

## Clean up worktrees {#worktrees}

T3 Code and SSH Term create worktrees in separate folders.

- **T3 Code's automatic cleanup** (off by default) left the worktree of an SSH Term task alone. But it does not notice an SSH Term agent working inside one of T3 Code's worktrees, and removes it. Keep cleanup off if you go on using a worktree after you settle its thread.
- **SSH Term's “Worktrees” list** includes T3 Code's, without a mark for the ones in use. The button that selects merged worktrees without changes can pick them too. Before you remove anything under `.t3/worktrees`, check that T3 Code is not using it.
- Both kept a worktree with uncommitted changes.

<!-- digest -->
- Split: diffs and PRs in T3 Code; long-running work and terminals from anywhere in SSH Term. Tried on December 30, 2026 on macOS 27.0.1 (T3 Code 0.1.18, stagent 0.40.0, Claude Code 2.1.358, Codex 0.160.1, test replies in place of the models). Not tried: Windows, Linux, T3 Code's desktop and mobile apps.
- Never run one conversation in both at once. Claude Code splits it without a warning; Codex stops the side that opens it second.
- Start T3 Code outside SSH Term's kept shells. Inside one, approvals and finished turns of its agents arrive as that terminal's.
- T3 Code's threads are not in SSH Term's list and send no push. Claude Code ones are under “Not shown here”. A `claude` typed in T3 Code's terminal is listed and outlives T3 Code's server.
- T3 Code → SSH Term: host page → “Past conversations” → “Continue this conversation”. If Codex shows a lock, wait about two minutes and press `R`.
- SSH Term → T3 Code: end the agent → Settings → Projects → “Import projects and their threads” → “Import threads and start” → open it under “Settled”.
- Worktrees: T3 Code's cleanup (off by default) does not notice an SSH Term agent inside; SSH Term's list does not mark one T3 Code is using, and lets you remove it if nothing has changed. Check that T3 Code is not using anything under `.t3/worktrees` before removing it.
