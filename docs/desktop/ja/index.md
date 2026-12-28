---
title: SSH Term Desktop の使い方
description: 入れ方から、agent の見守り・チャット表示・ペイン・ファイラ・タスク・定期実行まで、機能ごとに使い方を説明します。
---
キーは「Mac ／ Windows・Linux」の順に書いています。ボタンやメニューの名前は、アプリを日本語で使っているときのものです。

<!-- digest -->
- 何か: Mac・Windows・Linux のアプリ。手元のマシンと SSH のホストで動く coding agent（Claude Code・Codex・Copilot CLI・Antigravity CLI・Pi・Oh My Pi）と端末を 1 つのウィンドウで見守り、返事・承認する。
- 仕組み: ホストに補助プログラム stagent が入り、agent と保持シェルをホスト側で動かし続ける。アプリを閉じても止まらず、スマホ版 SSH Term からも同じセッションを開ける。中継サーバーはなく、リモートは SSH でじかにつなぐ。
- 動く環境: macOS 13 以降、Windows 11（x64）、Linux（x86_64、glibc 2.39 以降、Wayland・X11）。
- 値段: 14 日間は全機能が無料。続けるなら ¥1,500 の買い切りで、自分の機械 5 台まで。
- 用語: ホスト＝つなぐ先のマシン。ペイン＝ウィンドウを割った 1 区画。保持シェル＝アプリを閉じてもホストで動き続けるシェル。タスク＝Issue・PR・名前に紐づく作業場所とブランチ。
