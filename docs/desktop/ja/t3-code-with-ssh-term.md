---
title: T3 Code と一緒に使う
search: T3 Code と SSH Term を同じマシンで使い、会話を行き来する
description: 差分や PR は T3 Code、長く動かす作業と外からの端末は SSH Term。同じマシンで両方を使う手順と、先に知っておくことを説明します。
---
T3 Code と SSH Term は、同じマシンに入れて使い分けられます。差分を読む作業や PR は T3 Code で、長く動かす作業や、外から端末ごと見たい作業は SSH Term で進めます。Claude Code と Codex の会話は、片方で終えてから、もう片方で続けられます。どちらか 1 つを選ぶなら、[T3 Code との違い](t3-code-or-ssh-term)を見てください。

2026 年 12 月 30 日に、Mac（macOS 27.0.1）1 台で確かめました。版は T3 Code 0.1.18、SSH Term の stagent 0.40.0、Claude Code 2.1.358、Codex 0.160.1 です。会話の行き来は、モデルの応答を試験用のものに替えて試しました。T3 Code はコマンドで起動してブラウザの画面で、SSH Term はアプリのボタンではなく、アプリがホストに送るのと同じ呼び出しで確かめています。Windows と Linux、T3 Code のデスクトップアプリとスマホアプリでは試していません。

## 先に知っておくこと {#before}

- **同じ会話を、両方で同時に動かさない。** Claude Code は止めてくれず、会話が 2 つに枝分かれします。[片方で終えてから](#move)移ります。
- **T3 Code は SSH Term の端末の外で起動する。** SSH Term の[保持シェル](hosts#kept-shells)の中で `t3` を起動すると、T3 Code の agent の承認や完了が、その端末のものとして SSH Term に届きます。SSH Term からは答えられません。デスクトップ版の手元のマシンの端末は、初めから保持シェルです。これは SSH Term の不具合です。
- **T3 Code が使っている worktree を、SSH Term から消さない。** T3 Code の agent が作業中でも、SSH Term の「worktree」の一覧には印が出ません。変更がなければ、作業中でも消せてしまいます。これも SSH Term の不具合です。[片付けるとき](#worktrees)は、先に T3 Code で確かめてください。
- **T3 Code の agent には、T3 Code で答える。** SSH Term の一覧には並びません。

## 使い分ける {#choose}

| やりたいこと | 使うもの |
|---|---|
| 差分を読む、PR を作る・レビューする | [T3 Code](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/source-control.md) |
| いつもの端末で始めた agent を、アプリを閉じても動かし続ける | SSH Term |
| 外から、スマホで端末ごと開いて答える | SSH Term の[スマホ版](/ja/mobile/docs) |

T3 Code の agent は、T3 Code のサーバーの中で動きます。サーバーを止めると agent も止まり、次に起動したときに続きから再開しました。[常駐サービス](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/background-service.md)にすれば、端末を開いておかなくてもサーバーを動かせます（常駐サービスは試していません）。

## SSH Term での見え方 {#list}

| 始め方 | SSH Term の一覧 | SSH Term の通知 |
|---|---|---|
| T3 Code のスレッドの Claude Code | 出ない。動いている間は、ホストのページの「ここに出ない agent」に「IDE の拡張・Desktop」として出る | プッシュは来ない |
| T3 Code のスレッドの Codex | 出ない | プッシュは来ない |
| T3 Code の中の端末で打った `claude` | ふつうの agent として出る | ふつうの agent と同じ |

T3 Code の中の端末で始めた `claude` は、T3 Code のサーバーを止めても動き続け、SSH Term から続きを使えました。ホストの[準備](hosts#prepare)が済んでいることが条件です。

## 会話を移す {#move}

どちらの向きでも、同じマシンの同じフォルダで続けます。

### T3 Code から SSH Term へ {#to-ssh-term}

![過去の会話を開いた画面。右上に「この会話を続ける」がある](/desktop/img/docs/chat-past-ja.webp "800x431")

1. T3 Code で、スレッドの作業が終わるのを待ちます。
2. SSH Term で、ホストのページの「過去の会話」を開きます。T3 Code のスレッドも、最初の指示を題名にして並びます。
3. 会話を選び、「この会話を続ける」を押します。

Codex で「This conversation is open in another app」と出たら、T3 Code がまだ会話を開いています。最後のターンから 2 分ほど待つか、T3 Code を終了してから `R` を押します。

### SSH Term から T3 Code へ {#to-t3-code}

1. SSH Term で、agent を終了します（Claude Code は `/exit`、Codex は `/quit`）。
2. T3 Code の Settings → Projects で、「Import projects and their threads」の「Open」を押します。
3. プロジェクトを選び、「Import threads and start」を押します。
4. 取り込んだ会話は、一覧の下の「Settled」に入ります。開いてメッセージを送ると、続きから始まります。

T3 Code の説明では、[取り込むのは直近 30 日の会話](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/welcome-page.md)で、メッセージは 200 件まで、ツールの動きと添付は入りません。取り込んだスレッドは、初めは確認なしの「Full access」で動きます。

T3 Code で始めた会話を SSH Term で続けたあと、また T3 Code に戻るときは、取り込みは要りません。元のスレッドにメッセージを送ります。SSH Term での発言は T3 Code の画面には出ませんが、agent は覚えています。

## 同時に動かすとどうなるか {#same-time}

- **Claude Code**: どちらも警告なしに動きます。後から打った側は、もう片方の発言を知らないまま進み、会話が枝分かれします。次に再開したときに続くのは片方の枝だけでした。
- **Codex**: 後から開いた側が止まります。T3 Code では、ほかの Codex で開いているというエラーになり、端末では鍵の印が出ます。

## worktree を片付ける {#worktrees}

T3 Code と SSH Term は、別々のフォルダに worktree を作ります。

- **T3 Code の自動の片付け**（初めはオフ）は、SSH Term のタスクの worktree には触れませんでした。ただし、T3 Code の worktree の中で SSH Term の agent を動かしていると、それには気づかずに消します。スレッドを「Settle」したあとも使う worktree では、片付けをオフにしておきます。
- **SSH Term の「worktree」の一覧**には、T3 Code の worktree も並びます。使用中の印は出ないので、`.t3/worktrees` の下のものは、T3 Code で使っていないことを確かめてから消してください。「マージ済みで変更の無いものを選ぶ」で選ばれることもあります。
- コミットしていない変更がある worktree は、どちらでも残りました。

<!-- digest -->
- 使い分け: 差分と PR は T3 Code、長く動かす作業と外からの端末は SSH Term。2026-12-30 に macOS 27.0.1 で確認（T3 Code 0.1.18、stagent 0.40.0、Claude Code 2.1.358、Codex 0.160.1、モデルの応答は試験用）。Windows・Linux・T3 Code のデスクトップとスマホのアプリは未確認。
- 同じ会話を両方で同時に動かさない。Claude Code は警告なしに枝分かれする。Codex は後から開いた側が止まる。
- T3 Code は SSH Term の保持シェルの外で起動する。中で起動すると、T3 Code の承認と完了がその端末のものとして届く。
- T3 Code のスレッドは SSH Term の一覧に出ず、プッシュも来ない。Claude Code だけ「ここに出ない agent」に出る。T3 Code の中の端末で打った `claude` は一覧に出て、T3 Code を止めても続く。
- T3 Code → SSH Term: ホストのページの「過去の会話」→「この会話を続ける」。Codex が鍵の印を出したら 2 分ほど待って `R`。
- SSH Term → T3 Code: agent を終了 → Settings → Projects →「Import projects and their threads」→「Import threads and start」→「Settled」から開く。
- worktree: T3 Code の自動の片付け（初めはオフ）は、中で動く SSH Term の agent に気づかない。SSH Term の一覧は、T3 Code が使用中でも印を出さず、変更がなければ消せる。`.t3/worktrees` の下のものは、T3 Code で使っていないことを確かめてから消す。
