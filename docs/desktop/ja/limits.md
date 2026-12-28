---
title: 上限の枠
search: Claude Code・Codex の 5 時間と週の上限を画面の下で見る
description: Claude Code・Codex・Antigravity CLI の 5 時間と週の枠をどれだけ使ったかを、画面の下でいつでも見られます。
---
ウィンドウの下の帯に、ログイン済みのアカウントごとの使用率が出ます。

## 見方 {#read}

- 「5h」は 5 時間の枠、「週」は週の枠です。60% から黄色、80% から赤になります。
- 帯を押すと、枠ごとの使用率・リセットまでの時間・測り方・測った時刻が開きます。
- 複数のホストで同じアカウントを使っているときは、最後に測ったホストの値を使います。
- 1 時間より前に測った値には「古い値」と付きます。

![下の帯を押して開いた「上限の枠」。Claude Code と Codex の使用率とリセットまでの時間](/desktop/img/docs/limits-bar-ja.webp "400x384")

設定の「上限の枠」では、全部のアカウントを見て「すべて更新」できます。

![設定の「上限の枠」。アカウントごとの使用率と「すべて更新」](/desktop/img/docs/limits-settings-ja.webp "672x586")

## どこから測るか {#source}

測るのはホストの stagent です。アプリはその結果を読むだけで、ログインのトークンはホストから出ません。

| agent | 測り方 |
|---|---|
| Claude Code | statusLine。[ホストの準備](hosts#prepare)で設定される |
| Codex | Codex が残す会話の記録 |
| Antigravity CLI | `/usage` |

Claude Code と Codex の値は、その agent を使うと更新されます。値が出ないときは、一度動かしてから見てください。

上限で止まった agent は、[リセットのあとに続けるよう予約](chat#resume-at-reset)できます。

<!-- digest -->
- 画面の下の帯に、アカウントごとの 5 時間と週の使用率を出す。60% から黄、80% から赤。押すと、リセットまでの時間・測り方・測った時刻が出る。
- 対応: Claude Code（statusLine）、Codex（会話の記録）、Antigravity CLI（`/usage`）。
- ホストの stagent が測り、ログインのトークンはホストから出ない。1 時間より前の値は「古い値」。Claude Code と Codex は、使うと更新される。
