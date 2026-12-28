---
title: Prompting in Japanese, Korean or Chinese
search: Type Japanese prompts to Claude Code and Codex without sending them early
description: With the Mac's Japanese input, Enter to confirm a conversion does not send the prompt in SSH Term Desktop. What we checked elsewhere, and reports for other apps.
---
In SSH Term Desktop with the Mac's built-in Japanese input, the Enter that confirms a conversion does not send the prompt. The agent gets only the confirmed text, and the next Enter sends it. This holds in the chat view's reply box and in the terminal, also for agents on SSH hosts. For Windows and other input methods, see [what we checked](#checked).

![The chat view of Claude Code, with the reply box under the conversation](/desktop/img/docs/chat-view-en.webp "800x607")

## Type a long prompt {#type}

1. Open the agent and switch to “Chat” in the pane's header.
2. Type and convert as usual. Press Enter to confirm the conversion.
3. Add a line with `Shift+Enter`.
4. Press Enter once more, with nothing left to convert, to send it.

The input method runs on your own machine. Text you are still converting stays there and is not sent over SSH.

## What we checked {#checked}

| Input method | Terminal | Reply box in the chat view |
|---|---|---|
| Mac, the built-in Japanese input | Works | Works |
| Mac, 2-Set Korean and Pinyin | Works | Not checked |
| Windows 11, Microsoft IME (Japanese) | Worked in an early prototype | Worked in an early prototype |
| Mac, Google Japanese Input | Worked in an early prototype | Worked in an early prototype |
| Windows, Korean and Chinese | Not checked | Not checked |
| Linux, ATOK and others | Not checked | Not checked |

“Works” means that only confirmed text goes in, the candidates appear at the text, and nothing crashes. For Japanese, it also means you can tell which phrase you are converting. We checked in November 2026. The prototype came before the released app and used the same input code; we have not repeated those checks on the released version. The app's automated tests also check that Enter during a conversion does not send the reply.

If your input method does not work, tell us its name and your OS through [Contact](/contact).

## Reported for other apps {#others}

These reports were open on December 28, 2026. Fixes come quickly, so look at each one for its current state.

| App | Report |
|---|---|
| Claude Desktop on Windows | [Enter to confirm a Japanese conversion sends the message](https://github.com/anthropics/claude-code/issues/113046) |
| Claude Code in a terminal on Windows | [Korean is entered as separate letters](https://github.com/anthropics/claude-code/issues/118347) |
| Orca on Mac | [Enter to confirm a conversion sends the chat message](https://github.com/stablyai/orca/issues/67896). The developers say the newest code already guards against it, and asked for a retest |

If you do not run into these, there is no need to switch for this reason. If you do, writing the prompt in a text editor and pasting it also works.

## On your phone {#phone}

The mobile app has an [IME mode](/mobile/docs/typing#ime): you write in a box below the terminal and send the finished text.

<!-- digest -->
- In SSH Term Desktop with the Mac's built-in Japanese input, Enter that confirms a conversion does not send the prompt; the next Enter does. True for the chat view's reply box and the terminal, also over SSH. `Shift+Enter` adds a line.
- Checked in November 2026: Mac built-in Japanese input (terminal and reply box); 2-Set Korean and Pinyin on Mac (terminal); Microsoft IME (Japanese) on Windows 11 and Google Japanese Input on Mac only in an early prototype, not in the released version. Not checked: Korean and Chinese on Windows, Linux, ATOK.
- Open reports for other apps on December 28, 2026: Claude Desktop on Windows sends on the confirming Enter (anthropics/claude-code #113046); Korean in Claude Code on Windows (#118347); Orca on Mac (stablyai/orca #67896, said to be guarded against in the newest code, retest asked for).
- The mobile app has an IME mode with its own input box.
