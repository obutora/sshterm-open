---
title: SSH 先の Claude Code と Codex
search: 複数の SSH ホストの Claude Code・Codex を 1 つの画面で見守る
description: SSH 先で動く Claude Code と Codex のうち、どれが待っているかを 1 つの画面で見て答える方法と、公式アプリで足りる場合を説明します。
---
SSH Term Desktop は、ホストに SSH でつなぎ、Claude Code と Codex のセッションを 1 つのウィンドウに並べます。あなたを待っているものが上に来て、チャット表示か端末で答えられます。agent はホストで動きます。準備したホストなら、アプリやノート PC を閉じても止まりません。

![3 つに割ったウィンドウ。左のペインに agent の会話、右の上下に端末](/desktop/img/docs/panes-split-ja.webp "800x497")

## どのアプリを使うか {#choose}

どちらか片方の agent しか使わないなら、公式のアプリで足りることがあります。2026 年 12 月 28 日に確かめた内容です。

| やりたいこと | 使うもの | 知っておくこと |
|---|---|---|
| Claude Code だけを、`ssh` でつながるホストで使う | [Claude Desktop の SSH セッション](https://code.claude.com/docs/en/desktop-ssh) | Desktop を閉じても作業は続けられる。ホスト側の Claude のサインインが切れると、待つか止まる。サインインは一部の契約では最長 30 日続き、そうでなければ 6 時間を超える作業では Desktop をつないだままにするよう、公式の説明にある |
| Codex だけを、`ssh` でつながるホストで使う | [ChatGPT デスクトップアプリの SSH 接続](https://learn.chatgpt.com/docs/remote-connections) | ホストに Codex を入れて、サインインしておく |
| Claude Code と Codex を、ホストをまたいで 1 つの一覧で見る | SSH Term Desktop | Copilot CLI・Antigravity CLI・Pi・Oh My Pi も並ぶ |
| ふだんの端末で始めたセッションも、同じ一覧で見る | SSH Term Desktop | [ホストの準備](hosts#prepare)が 1 回だけ要る |
| 同じセッションを、スマホからホストへ直接 SSH でつないで開く | SSH Term Desktop と[スマホ版](/ja/mobile/docs) | 机の PC は切っておける。スマホ版は別の購入 |

SSH Term Desktop は、ホストに入っている `claude` と `codex` を、そこでサインインしたアカウントのまま使います。それぞれの契約の代わりにはなりません。

## 使い始める {#set-up}

1. [アプリを入れます](getting-started)。`~/.ssh/config` のホストは、初めから一覧に並びます。
2. ホストの「接続する」を押します。小さな補助プログラム stagent がホストに入ります。
3. ホストのページの「このホストの準備」で「このホストの agent を使えるようにする」を押し、書き換えるファイルを確かめて「設定する」を押します。
4. ホストの新しい端末で `claude` か `codex` を起動します。一覧に出ます。
5. ほかのホストでも同じようにします。一覧を「ステータス別」にすると、全部のホストがまとまります。

## 待っている agent に答える {#answer}

![ステータス別の一覧。ホストの下に「ユーザー待ち」「作業中」「done」の agent が並ぶ](/desktop/img/docs/agents-list-ja.webp "380x757")

- 「ユーザー待ち」に、承認や入力を待っている agent が、待たせている時間と一緒に並びます。
- Mac と Windows では、待ち始めたときに OS の通知が出ます。ウィンドウを閉じていても届きます。Linux 版は一覧の印だけです。
- 「答える」を押すと[チャット表示](chat)が開き、選択肢をボタンで選べます。端末に直接打ってもかまいません。

## 閉じたあとも動くもの {#keeps-running}

| 起きること | 準備したホストか[保持シェル](hosts#kept-shells)の agent |
|---|---|
| アプリやノート PC を閉じた | 動き続ける |
| SSH の接続が切れた | 動き続ける |
| ホストが再起動した | 止まる。Linux と Mac のホストでは[「止まった agent・シェル」](terminal#restore)から戻せる |

ログアウトすると処理が止まる Linux のホストでは、準備の画面に「ログアウト後も動かし続ける」が出ます。WSL は、[「WSL を動かし続ける」](hosts#wsl)を設定しないと、切断のあとしばらくして止まります。

## 先に知っておく制限 {#limits}

- `~/.ssh/config` の `Match`・`ProxyCommand`・`%` のトークンは使えません。`Include`・`ProxyJump`・`IdentityFile`・`IdentityAgent` は使えます。
- IDE の拡張機能や、ほかのデスクトップアプリから始めた agent は一覧に出せません。
- ホストごとに stagent を入れます。stagent はネットワークのポートを開きません。
- 動く環境は macOS 13 以降・Windows 11（x64）・Linux（x86_64、glibc 2.39 以降）です。14 日間は無料で、続けるなら ¥1,500 の買い切りです。自分の機械 5 台まで使えます。

<!-- digest -->
- SSH Term Desktop は、全部の SSH ホストの Claude Code・Codex・Copilot CLI・Antigravity CLI・Pi・Oh My Pi を 1 つのウィンドウに並べ、承認・入力待ちを上に出す。
- Claude Code だけなら Claude Desktop の SSH セッション、Codex だけなら ChatGPT デスクトップアプリの SSH 接続で足りることがある。両方をホストをまたいで見る、ふだんの端末で始めたものも見るなら SSH Term Desktop（2026 年 12 月 28 日に確認）。
- 始め方: ホストにつなぐ →「このホストの agent を使えるようにする」→「設定する」→ 新しい端末で agent を起動する。
- 準備したホストの agent は、アプリやノート PC を閉じても続く。ホストの再起動では止まる。
- 使えないもの: `~/.ssh/config` の Match・ProxyCommand・% トークン、IDE の拡張機能から始めた agent。Linux 版は OS の通知なし。
- 14 日間無料、続けるなら ¥1,500 の買い切りで自分の機械 5 台まで。スマホ版は別の購入。
