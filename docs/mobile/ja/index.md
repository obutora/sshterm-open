---
title: SSH Term の使い方
description: スマホとタブレットの SSH Term の使い方です。最初の接続から、日本語入力・保持シェル・agent の見守り・タスク・定期実行まで、機能ごとに説明します。
---
初めてなら、[入れて最初につなぐ](getting-started) → [文字を打つ](typing) → [保持シェル](kept-shells)の順に読むと、サーバーで作業できるようになります。Claude Code や Codex をスマホから見守るなら、続けて[ホストの準備](host-setup)を読んでください。探しているものが決まっていれば、下の一覧から開けます。

iOS と Android で違うところは、そのつど書いています。ボタンやメニューの名前は、アプリを日本語で使っているときのものです。Mac・Windows・Linux 版の使い方は、[SSH Term Desktop の使い方](/ja/desktop/docs)にあります。

<!-- digest -->
- 何か: iOS（名前は SSH Term X）と Android（SSH Term）の SSH クライアント。端末・SFTP のファイラに加え、ホストで動く coding agent（Claude Code・Codex など）を見守り、返事・承認する。
- 仕組み: ホストには標準の SSH でじかにつなぐ。中継サーバーもアカウント登録もない。保持シェルと agent の機能は、ホストに入れる小さな補助プログラム stagent が受け持つ。入れなくても、ふつうの SSH クライアントとして使える。
- 用語: ホスト＝つなぐ先のマシン。保持シェル＝接続が切れてもホストで動き続けるシェル。エージェント機能＝agent の一覧・チャット表示・通知などのまとまり。タスク＝Issue・PR・名前に紐づく作業場所とブランチ。
- デスクトップ版（SSH Term Desktop）は別のアプリで、使い方のページも別。
