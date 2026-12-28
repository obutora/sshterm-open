---
title: セッションを別のマシンや agent に移す
search: Claude Code のセッションを別の PC に移す・Codex に引き継ぐ
description: Claude Code や Codex の続きを別の場所でやる 3 つの方法です。会話のファイルを写して再開する、Codex の Handoff、未コミットの変更も運ぶリレーを比べます。
---
Claude Code の会話を別の PC で続けるには、会話のファイルを写して、そのパスを `claude --resume` に渡します。移るのは会話だけで、コミットしていない変更は移りません。変更も一緒に運ぶときや、続きを Codex に任せるときは、SSH Term Desktop のリレーを使います。

## 方法を選ぶ {#choose}

2026 年 12 月 28 日に確かめた内容です。

| どこから → どこへ | 方法 | コミットしていない変更 | 会話 |
|---|---|---|---|
| Claude Code → Claude Code | [会話のファイルを写す](#by-hand) | 自分で移す | 同じ会話が続く |
| Codex → Codex | [ChatGPT デスクトップアプリの Handoff](https://learn.chatgpt.com/docs/remote-connections) | Git の状態が移る。未コミットの変更については公式の説明に書かれていない | 同じ会話が続く。移す先に同じリポジトリのプロジェクトが要る |
| Claude Code ↔ Codex など、対応している agent の間。ホストは問わない | [リレー](#relay) | 移る。`.gitignore` で外したファイルは移らない | 要約を読んだ新しい会話が始まる |

作業を今のマシンに置いておけるなら、移さなくて済むこともあります。[移さずに開く](#stay)を見てください。

## Claude Code のセッションを手で写す {#by-hand}

Claude Code は、セッションごとに 1 つのファイル `~/.claude/projects/<project>/<session-id>.jsonl` に会話を残します。

1. 元のマシンでセッションを終わらせます。必要な変更は、コミットして push するか、写しておきます。
2. ファイルを探します。新しいものが上に出ます。

```
ls -t ~/.claude/projects/*/*.jsonl | head -5
```

3. 移す先に写します。

```
scp ~/.claude/projects/<project>/<session-id>.jsonl other-host:~/
```

4. 移した先で、同じリポジトリに入り、パスを渡して再開します。

```
claude --resume ~/<session-id>.jsonl
```

ID ではなくパスを渡してください。Mac の Claude Code 2.1.358 で、ファイルを別のフォルダに移し、元を消してから両方を試しました。パスを渡すと、前の会話を覚えていました。ID を渡すと「No conversation found with session ID」と出ました。

- ファイルは平文で、agent が読み書きした内容の多くが入ります。秘密の値が含まれることもあるので、信頼できるマシンにだけ写し、要らなくなったら消してください。
- 大きなツールの出力とサブエージェントの記録は、横の別のファイルにあるので移りません。
- ファイルの形式は Claude Code の内部のもので、[版によって変わります](https://code.claude.com/docs/en/sessions#where-transcripts-are-stored)。両方のマシンで版をそろえてください。
- ホームフォルダに置いた設定・スキル・MCP サーバーは、ファイルに入りません。

## 変更ごとリレーする {#relay}

リレーは、会話と作業中の変更をまとめて、移す先で新しい agent を始めます。

1. SSH Term Desktop で両方のマシンをつなぎ、[ホストの準備](hosts#prepare)をします。手元のマシンに SSH は要りません。
2. agent を右クリックして「リレー…」を選びます。
3. リレー先のホスト・agent・モデルを選びます。
4. 元の agent を残すか終わらせるかを選び、「リレーする」を押します。

![「リレー」の画面。リレー先のホスト・ハーネス・モデル・元の agent・最初の指示を選ぶ](/desktop/img/docs/relay-sheet-ja.webp "568x522")

ブランチ、push していないコミット、コミットしていない変更、まだ git に入れていない新しいファイルを、合わせて 512 MiB まで運びます。`.env` など `.gitignore` で外したファイルは運ばれません。リレー先にリポジトリがなければ、clone するかを聞きます。

新しい agent は、会話をまとめた文書を読んで続けます。前と同じ会話ではないので、細かいことまでは覚えていません。大事なことは、最初の指示に書いてください。詳しくは[リレー](relay)で説明しています。

## 移さずに開く {#stay}

SSH でつながるホストの agent は、あなたが場所を変えても、移す必要がありません。[ホストの準備](hosts#prepare)をしておけば agent はそこで動き続け、別の PC の SSH Term Desktop や[スマホ版](/ja/mobile/docs/agents)から同じセッションを開けます。つけたままにできる自宅の PC やサーバーに向いています。

<!-- digest -->
- Claude Code から Claude Code へ手で移す: `~/.claude/projects/<project>/<session-id>.jsonl` を写し、同じリポジトリで、ファイルのパスを `claude --resume` に渡す。移したファイルを ID で再開すると「No conversation found」になる（2.1.358 で確認）。コミットしていない変更は入らない。秘密の値を含むことがあり、形式は版で変わる。
- Codex から Codex へ: ChatGPT デスクトップアプリの Handoff が、会話と Git の状態を移す。
- Claude Code・Codex などの agent の間、または未コミットの変更ごと: SSH Term Desktop のリレー。agent を右クリック →「リレー…」。ブランチ、push していないコミット、未コミットの変更、まだ git に入れていない新しいファイルを 512 MiB まで運ぶ。`.gitignore` で外したファイルは運ばない。要約を読んだ新しい会話が始まる。
- 移さない方法: ホストに置いたままの agent を、別の PC やスマホから SSH で開く。
