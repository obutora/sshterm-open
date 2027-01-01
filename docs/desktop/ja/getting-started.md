---
title: 入れて起動する
description: Mac・Windows・Linux への入れ方と、最初に起動してから agent が一覧に出るまでの手順です。
---
登録もカードも要りません。最初に起動した日から 14 日間、すべての機能を使えます。

## Mac に入れる {#mac}

macOS 13 以降で動きます（Apple Silicon・Intel）。

1. [SSHTermDesktop.dmg](https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop.dmg) を落として開き、「アプリケーション」に入れます。
2. 「アプリケーション」から起動します。ほかの場所から開くと、移すかどうかを聞かれます。「アプリケーション」に移すまでは、自動の更新とログイン時の起動は動きません。

## Windows に入れる {#windows}

Windows 11（x64）で動きます。管理者の権限は要りません。

1. [SSHTermDesktop-Setup.exe](https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-Setup.exe) を実行します。
2. 「Windows によって PC が保護されました」と出たら、「詳細情報」→「実行」を選びます。インストーラーに署名がないために出る確認です。

[Microsoft Store](https://apps.microsoft.com/detail/9P4D7JP4VDQ7) からも入れられます。この確認は出ず、更新は Store が行います。新しい版が届くのは遅れることがあります。

`stagent.exe` が止められたと出たときは、[困ったとき](troubleshooting#windows-blocked)を見てください。

## Linux に入れる {#linux}

x86_64・glibc 2.39 以降で動きます（Ubuntu 24.04 以降、Fedora 40 以降、Arch など。Wayland・X11）。端末で 1 行ずつ実行します。

```
mkdir -p ~/.local/share
curl -fsSL -o /tmp/sshterm.tar.gz https://github.com/obutora/sshterm-desktop/releases/latest/download/SSHTermDesktop-linux-x86_64.tar.gz
tar -xzf /tmp/sshterm.tar.gz -C ~/.local/share
~/.local/share/sshterm-desktop/sshterm-desktop
```

一度起動すると、次からはアプリのランチャーからも開けます。Linux 版には、次のものがありません。

- OS の通知と、通知領域のアイコン
- ログイン時の起動
- パスワードの保存（OS の保管庫を使わないため、つなぐたびに聞きます）
- ウィンドウの透過とぼかし

## 最初の起動 {#first-run}

起動すると、左の一覧に「手元のマシン」と `~/.ssh/config` のホストが並びます。手元のマシンには自動でつながり、補助プログラムの stagent が `~/.ssh-term/agent` に入ります。

![アプリのウィンドウ。左にホストごとの agent、右に開いた agent の会話と、承認の選択肢](/desktop/img/docs/getting-started-window-ja.webp "800x497")

agent を一覧に出すには、ホストを 1 回だけ準備します。

1. 左の一覧で「手元のマシン」のホストのページを開きます。
2. 「このホストの準備」で「このホストの agent を使えるようにする」を押します。
3. 書き換えるファイル（シェルの設定と、agent の hook）を確かめて「設定する」を押します。
4. 新しい端末で `claude` や `codex` を起動すると、一覧に出ます。

![ホストのページの「このホストの準備」。書き換えるファイルの一覧と「設定する」](/desktop/img/docs/getting-started-prepare-ja.webp "800x449")

準備の中身は[ホストの準備](hosts#prepare)で説明しています。

## Mac の権限を許可する {#mac-permissions}

最初の起動で「システムの権限」が出ます。あとからは、アプリのメニューの「システムの権限を許可…」か、設定の「権限」で開けます。

![設定の「権限」。通知とフルディスクアクセスは許可済み、画面と音声の収録は未許可](/desktop/img/docs/getting-started-permissions-ja.webp "672x278")

| 権限 | 許可する相手 | 使いみち |
|---|---|---|
| 通知 | SSH Term Desktop | agent の確認が必要なとき・終わったときに知らせる |
| フルディスクアクセス | SSH Term Agent | 手元のシェルと agent が、書類・デスクトップ・外付けのディスクなどを読み書きする |
| 画面と音声の収録 | SSH Term Agent | 手元の agent がスクリーンショットなどを撮る |

使わないものは許可しなくてもかまいません。前の版のアプリで始めたセッションは、開き直すと許可が効きます。

## 言語を変える {#language}

初めは OS の言語に合わせます。設定の「言語」で、日本語・英語・韓国語・簡体字中国語・繁体字中国語・ベトナム語から選べます。

<!-- digest -->
- Mac（macOS 13 以降）: DMG を開いて「アプリケーション」に入れる。ほかの場所では自動更新とログイン時の起動が動かない。
- Windows 11（x64）: Setup.exe を実行。管理者の権限は不要。SmartScreen は「詳細情報」→「実行」。Microsoft Store からも入れられる（この確認は出ない）。
- Linux（x86_64、glibc 2.39 以降）: tar.gz を `~/.local/share` に展開し、`sshterm-desktop/sshterm-desktop` を起動。OS の通知・通知領域・ログイン時の起動・パスワードの保存・透過はない。
- 最初の手順: ホストのページ →「このホストの agent を使えるようにする」→ 書き換えるファイルを確かめて「設定する」→ 新しい端末で agent を起動すると一覧に出る。
- Mac の権限: 通知は SSH Term Desktop、フルディスクアクセスと画面収録は SSH Term Agent に許可する。どれも任意。
- 画面の言語は 6 つ。設定の「言語」で変える。
