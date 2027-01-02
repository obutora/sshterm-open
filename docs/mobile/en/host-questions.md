---
title: Questions from hosts
search: Ask your phone a multiple-choice question from a script on a host (stagent ask)
description: Answer on your phone the choice questions that scripts on a host ask with stagent ask: how to ask, how to answer, and how to stop them.
---
A script running on a host can ask your phone a multiple-choice question. The choice you pick on the phone comes back on the script's standard output. Use it, for example, to confirm before deploying to production.

It works once the [host is set up](host-setup) and [Agent features](agents) are on, on Linux and macOS hosts only.

## Ask a question {#ask}

In the script on the host, use `ask` of stagent, the small helper program the app installs on hosts.

```sh
if [ "$(~/.ssh-term/agent/bin/stagent ask 'Deploy to production?' --choice yes --choice no)" = yes ]; then
  ./deploy.sh
fi
```

- Give 2 to 6 `--choice` values of up to 40 characters each. The question can be up to 500 characters. Neither can contain control characters.
- `--timeout` sets how many seconds to wait for an answer. It is 600 at first.
- One question shows at a time. The next one waits until the one before it closes. Up to 8 can wait.

The exit status tells how it ended.

| Exit status | Meaning |
|---|---|
| 0 | A choice was picked. It is printed on standard output |
| 1 | Closed without an answer |
| 2 | Timed out |
| 3 | No phone can answer. SSH Term does not have the host open, and no notification about the question can be sent |
| 4 | Refused. Asked from a coding agent (Claude Code and the like), past the limits above, questions from this host stopped, and so on |
| 5 | Failed |

## Answer {#answer}

While SSH Term is open, a “Question from the host” sheet appears over any screen, and the phone vibrates. It shows the question, and the host, command and folder that ask it. As it is not an approval, it also says “Not an approval”.

![The “Question from the host” sheet, asking whether to deploy, with two choices](/mobile/img/host-questions-sheet-en.webp "300x328")

- Tap a choice to send it back to the script.
- “Close without answering” closes it without an answer. The back button and a tap outside the sheet do the same.
- URLs in the question are not links.

It never shows over the app lock; it appears once you unlock.

While a terminal is on the screen, only questions from that terminal's session show as a sheet. Others only say “A question from (host) is waiting”; tap “Open” to show the sheet.

With several phones, only the first answer counts. The sheet closes on the other devices, with “It was answered on another device”.

When SSH Term is not in front, a [notification](notifications) only says “A question arrived”. It never carries the question or the choices. Open it to show the sheet of a question that is still open.

## Stop questions {#stop}

- **From one host**: tap “Stop questions from this host” on the sheet. Its questions are refused from then on (exit status 4). To take them again, tap “Resume” in Settings › Agent features › “Hosts whose questions are stopped”.
- **From all hosts**: turn off “Take questions from hosts” in Settings › Agent features. No sheet or notice shows, and hosts stop sending notifications about questions. Unless another phone has the host open, the script ends with exit status 3.

## Where the question goes {#privacy}

The question and the answer travel only inside SSH, from stagent on the host to the app. They never go into the host's terminal output, its logs or a notification.

## When it does not work {#troubleshooting}

- If `stagent ask` says `unknown command`, the host's stagent is old. Open the host in the latest SSH Term to update it.
- It does not work on Windows hosts.

<!-- digest -->
- A script on a host runs `~/.ssh-term/agent/bin/stagent ask 'question' --choice A --choice B [--timeout seconds]` to ask the phone a choice question, and gets the choice on standard output. Linux and macOS hosts only. Needs the host set up and Agent features on.
- 2 to 6 choices of up to 40 characters, a question of up to 500, no control characters. One shows at a time, up to 8 wait. Only the first answer counts, however many phones there are.
- Exit status: 0 a choice, 1 closed without one, 2 timed out (600 seconds by default), 3 no phone can answer, 4 refused (from a coding agent, past the limits, a stopped host), 5 failed.
- The app shows a “Question from the host” sheet over any screen. While a terminal is on the screen, only that terminal's session's questions show as a sheet; others through the notice's “Open”. Not an approval. URLs in the question are not links.
- When the app is not in front, a notification only says “A question arrived” (never the question).
- To stop: “Stop questions from this host” on the sheet (resume in Settings › Agent features › “Hosts whose questions are stopped”), or turn off “Take questions from hosts” for all.
- The question and the answer travel only inside SSH, never in the terminal output, logs or notifications.
