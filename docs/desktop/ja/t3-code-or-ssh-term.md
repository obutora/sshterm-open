---
title: T3 Code との違い
search: T3 Code と SSH Term の違いと使い分け
description: T3 Code と SSH Term のどちらが向くかを、agent を動かす場所・つなぎ方・通知・権限・利用データ・値段で比べます。SSH Term にないものも書きます。
---
T3 Code では、ホストで動く T3 Code のサーバーが agent を動かし、その会話をアプリに出します。SSH Term は、ホストに残る端末のセッションに SSH でつなぎ、`claude` や `codex` の画面をそのまま開きます。どちらも PC とスマホで使えます。

![SSH Term Desktop のウィンドウ。左にホストごとの agent、右に開いた agent の会話と、承認の選択肢](/desktop/img/docs/getting-started-window-ja.webp "800x497")

このページは SSH Term の開発者が書いた、非公式の比較です。T3 Code の開発元とは関係がありません。T3 Code については、安定版 v0.1.18 の[公式ドキュメント](https://github.com/pingdotgg/t3code/tree/v0.1.18/docs)を 2026 年 12 月 30 日に読んだ内容です。SSH Term は、同じ日に公開していた版のことを書いています。T3 Code は更新が速いので、今の状態は公式ドキュメントで確かめてください。

## T3 Code が向く人 {#t3-code}

- **差分の確認、commit、PR、ブラウザまで 1 つの画面で済ませたい。** T3 Code には[差分](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/diffs.md)、[commit と PR](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/source-control.md)、[ブラウザ](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/browser.md)の画面があります。SSH Term には、作業ツリー全体の差分を見る画面も、commit や PR のレビューをする画面もありません。見られるのは、[ターンごとに変わったファイルの差分](chat#tools)です。
- **無料で使いたい。** SSH Term は有料です。
- **SSH を用意したくない。** [T3 Connect](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md) なら、ホストとスマホで同じアカウントにサインインしてつなげます。
- **再起動のあと、続きを自動で進めてほしい。** T3 Code は、もう一度起動すると、対応するスレッドを[自動で再開します](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/updating.md#continue-threads-after-restarts)。SSH Term では、止まった agent を[自分で再開します](terminal#restore)。

## SSH Term が向く人 {#ssh-term}

- **いつもの CLI をそのまま使いたい。** [ホストを準備](hosts#prepare)すると、ふだんの端末で起動した `claude` や `codex` も一覧に出て、その画面を開けます。
- **スマホと PC で同じ端末を続けたい。** agent も[保持シェル](hosts#kept-shells)もホストに残るので、デスクトップ版と[スマホ版](/ja/mobile/docs)のどちらからも開けます。
- **自分の SSH だけでつなぎたい。** PC からもスマホからも、ホストへ標準の SSH でじかにつなぎます。
- **日本語で長い指示を打つ。** Mac の標準の日本語入力では、[変換を確定する Enter で指示が送られません](japanese-ime)。スマホ版には、書き上げてから送る [IME モード](/ja/mobile/docs/typing#ime)があります。T3 Code の日本語入力は確かめていないので、比べていません。

## 違いを比べる {#compare}

| | T3 Code | SSH Term |
|---|---|---|
| agent を動かす場所 | ホストで動く [T3 Code のサーバー](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/internals/01_architecture.md)。デスクトップ版は、最後のウィンドウを閉じると[手元のサーバーが止まる](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md)。[常駐サービス](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/background-service.md)にするか、Windows と Linux でトレイに残す設定にすれば動き続ける | ホストに残る端末のセッション。[準備したホストか保持シェル](claude-code-codex-over-ssh#keeps-running)の agent は、アプリを閉じても動き続ける |
| 元の TUI | agent は T3 Code の画面で使う。スレッドを元の TUI で開くボタンの要望は、[2026 年 6 月に見送りになった](https://github.com/pingdotgg/t3code/issues/2574)。内蔵の[端末](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/terminal.md)で CLI を起動することはできる | `claude` や `codex` の画面をそのまま開く。[チャット表示](chat)にも切り替えられる |
| つなぎ方 | [T3 Connect、LAN か Tailscale でのペアリング、デスクトップ版からの SSH](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/remote-access.md)。サインインが要るのは T3 Connect だけ | [SSH](hosts)。デスクトップ版の手元のマシンだけは SSH なし。外からは、Tailscale などの VPN か、外から届くサーバーが要る |
| 閉じているときの通知 | [iOS と Android へのプッシュ](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/mobile-notifications.md)。スマホとホストの両方で T3 Connect へのサインインが要る | スマホには [ntfy・Slack・Discord・Telegram](/ja/mobile/docs/notifications) を通して届き、ホスト名やプロジェクト名もそこを通る。Mac と Windows では、[ウィンドウを閉じても OS の通知が出る](notifications#background)。Linux 版は OS の通知なし |
| 権限の既定 | 新しいスレッドは、確認なしの [Full access](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/permission-modes.md)。設定で変えられる | 決めない。新しく起動した agent は、ホストにあるその agent の設定に従う |
| 利用データ | [初めは Minimal](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/telemetry.md)。ハッシュにした ID、モデルの名前、トークン数などを送る。プロンプト・返答・ファイルの中身は含まない。Off にできる。スマホ版のクラッシュレポートは別の設定で止める | [利用状況の解析もクラッシュレポートも入れていない](/ja/privacy)。デスクトップ版は、試用と台数を確かめるために、機械の ID・OS・機種名を開発者のサーバーに送る |
| 値段 | [無料](https://github.com/pingdotgg/t3code/blob/v0.1.18/docs/user/faq.md)。T3 Connect でつなぐホストが 3 台を超えると、有料の T3 Chat が要る | 買い切り。スマホ版は ¥800（ストアごと）、デスクトップ版は 14 日間の試用のあと ¥1,500。別々の購入で、デスクトップ版は買ったあとに [Google か GitHub への紐づけ](license#activate)が要る |
| 対応 OS | [macOS・Windows・Linux・iOS・Android・Web](https://github.com/pingdotgg/t3code/blob/v0.1.18/README.md) | [macOS 13 以降、Windows 11（x64）、Linux（x86_64、glibc 2.39 以降）](getting-started)、[iOS 15 以降、Android](/ja/mobile/docs/getting-started)。Web 版はない |
| ソースの公開 | [MIT](https://github.com/pingdotgg/t3code/blob/v0.1.18/LICENSE)。名前とロゴは対象外 | アプリのソースは公開していない。ホストに入る補助プログラム [stagent](https://github.com/obutora/stagent) は MIT |

どちらも、Claude Code や Codex の契約の代わりにはなりません。

## 両方を使う {#both}

1 つに決めなくてもかまいません。差分や PR は T3 Code、長く動かす作業と外からの端末は SSH Term、という分け方ができます。同じ会話を両方で同時に動かさないなど、先に知っておくことがあります。[T3 Code と一緒に使う](t3-code-with-ssh-term)で説明しています。

<!-- digest -->
- SSH Term の開発者による非公式の比較。T3 Code は安定版 v0.1.18 の公式ドキュメントを 2026 年 12 月 30 日に確認。
- いちばんの違い: T3 Code は、ホストで動く自分のサーバーが agent を動かし、会話をアプリに出す。SSH Term は、ホストに残る端末のセッションに SSH でつなぎ、CLI の画面をそのまま開く。
- T3 Code が向く人: 差分・commit・PR・ブラウザまで 1 つの画面で済ませたい、無料がいい、SSH を用意したくない、再起動のあと自動で再開してほしい。
- SSH Term が向く人: いつもの CLI をそのまま使いたい、スマホと PC で同じ端末を続けたい、自分の SSH だけでつなぎたい、日本語で長い指示を打つ（T3 Code の日本語入力は未確認）。
- SSH Term にないもの: 作業ツリー全体の差分、commit と PR のレビューの画面、Web 版。
- アプリを閉じたとき: T3 Code のデスクトップ版は手元のサーバーが止まり、常駐サービスなら続く。SSH Term は、準備したホストか保持シェルの agent なら続く。
- 通知: T3 Code は iOS・Android へのプッシュ（スマホとホストで T3 Connect へのサインインが要る）。SSH Term のスマホ版は ntfy・Slack・Discord・Telegram を通る。
- 権限: T3 Code の新しいスレッドは Full access（確認なし）が既定で、変えられる。SSH Term は agent の設定に従う。
- 利用データ: T3 Code は初めは Minimal で、Off にできる。SSH Term は解析なし。デスクトップ版は試用と台数の確認のために機械の ID・OS・機種名を送る。
- 値段: T3 Code は無料（T3 Connect はホスト 3 台まで）。SSH Term はスマホ版 ¥800、デスクトップ版 ¥1,500 の買い切りで、別々の購入。デスクトップ版は Google か GitHub への紐づけが要る。
- ソース: T3 Code は MIT。SSH Term のアプリは非公開、stagent は MIT。
