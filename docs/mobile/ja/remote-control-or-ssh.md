---
title: Remote Control と SSH の使い分け
search: Claude Code の Remote Control と SSH の違いと使い分け（スマホ）
description: Claude Code だけを Claude の契約で使うなら Remote Control、Codex も使う・API キーで動かす・端末も要るなら SSH が向いています。違いを表で比べます。
---
使う agent が Claude Code だけで、Claude の契約でサインインしているなら、公式の Remote Control が手軽です。追加の料金もネットワークの設定も要りません。Codex などほかの agent も使う、API キーや Amazon Bedrock で動かす、会話の横で端末やファイルも触りたいなら、SSH が向いています。同じマシンで両方を使うこともできます。

![ホストのカード。agent が「ユーザー待ち」「作業中」「完了」に分かれて並ぶ](/mobile/img/agents-list-ja.webp "300x632")

## 違いを比べる {#compare}

Remote Control の欄は、[公式の説明](https://code.claude.com/docs/en/remote-control)を 2026 年 12 月 28 日に確かめた内容です。

| | Remote Control | SSH（SSH Term） |
|---|---|---|
| 使える agent | Claude Code | Claude Code・Codex・Copilot CLI [など](agents#supported)を 1 つの一覧で |
| サインイン | Claude の契約。API キー・Bedrock・Google Cloud・Foundry では使えない | ホストで agent が使っているもの |
| スマホからのつながり方 | Anthropic のサーバーを通る | SSH でじかにつなぐ。外からは Tailscale などの VPN か、外から届くサーバーが要る |
| 会話の置き場所 | つないでいる間、端末をそろえるために Anthropic のサーバーに保存される | ホストで読み、SSH でスマホに送る |
| 動かしておくもの | マシンの `claude` のプロセス。リモートのマシンでは `tmux` か `screen` の中で始める | マシン。[ホストの準備](host-setup)をすれば、スマホが切れても agent は動き続ける |
| 端末とファイル | 変更の差分を見られ、ファイルを添付できる。端末はない | 端末・SFTP のファイラ・ポートの転送 |
| 通知 | Claude アプリから | ntfy・Slack・Discord・Telegram で |
| 料金 | 契約に含まれる | ¥800 の買い切り（ストアごと）。アカウントは不要 |

どちらを使っても、指示そのものはふだんどおりモデルの提供元に送られます。

## Codex の場合 {#codex}

スマホの ChatGPT アプリは、[ChatGPT のデスクトップアプリを動かしている Mac か Windows PC につなぎ](https://learn.chatgpt.com/docs/remote-connections)、そこから SSH のホストへ進みます。その PC はスリープさせず、アプリも開いたままにします。Codex の CLI だけでは設定できません。

SSH Term では、スマホがホストへじかにつなぎます。Codex の CLI を入れた Linux サーバーだけで使えます。

## SSH Term で始める {#set-up}

1. マシンの SSH をオンにします。Mac では「リモートログイン」です。
2. 外からつなぐなら、マシンとスマホの両方に [Tailscale](connections#tailscale) を入れます。
3. SSH Term に[接続を足します](getting-started)。
4. [ホストの準備](host-setup)をしてから、新しい端末で `claude` か `codex` を起動します。
5. 待っている agent を知らせてほしいなら、[通知](notifications)をオンにします。

ほかの方法も含めた比べ方は、開発者のブログの[スマホから Claude Code を操作する方法](https://iru-yo.com/blog/claude-code-mobile-guide-2026/)にあります。

## 両方を使う {#both}

SSH Term から始めた Claude Code でも、`/remote-control` と打てば Remote Control を使えます。両方のアプリから通知が届くときは、[「プッシュ通知」](notifications#kinds)の「Claude アプリにも通知が届く claude セッションでは、SSH Term からは送らない」をオンにします。

<!-- digest -->
- Remote Control: Claude Code だけ。Claude の契約が要る（API キー・Bedrock・Google Cloud・Foundry は不可）。Anthropic のサーバーを通り、つないでいる間は会話がそこに保存される。ネットワークの設定は不要で、契約に含まれる（2026 年 12 月 28 日に確認）。
- SSH（SSH Term）: Claude Code・Codex・Copilot CLI などを 1 つの一覧で。サインインは agent のもののまま。SSH でじかにつなぐ（外からは Tailscale など）。端末・SFTP・ポートの転送も使える。¥800 の買い切りで、アカウントは不要。
- ChatGPT アプリの Codex は、ChatGPT デスクトップアプリを動かす Mac・Windows PC を通る。SSH Term はホストへじかにつなぐので、Codex の CLI を入れた Linux サーバーだけで使える。
- 同じセッションで両方を使える。通知の重なりは SSH Term の設定で防げる。
