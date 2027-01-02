---
title: キーボードショートカット
description: 既定のショートカットの一覧と、キーの変え方です。シェルに送るキーとぶつからないように決めてあります。
---
Mac は `Cmd`、Windows と Linux は `Ctrl+Shift` を使うのが基本です。`Ctrl+D` のようなシェルのキーは、そのまま端末に届きます。

## 移動 {#navigation}

| 操作 | Mac | Windows・Linux |
|---|---|---|
| すべてへ飛ぶ | `Cmd+P` | `Ctrl+Shift+K` |
| コマンドパレット | `Cmd+Shift+P` | `Ctrl+Shift+P` |
| 前・次のセッション（触った順） | `Cmd+Option+[`・`Cmd+Option+]` | `Ctrl+Shift+[`・`Ctrl+Shift+]` |
| 一覧の上・下のセッションを開く | `Ctrl+Cmd+↑`・`Ctrl+Cmd+↓` | なし |
| 設定を開く | `Cmd+,` | `Ctrl+,` |
| [確認の小窓](notifications#quick-answer)を開く・閉じる（ほかのアプリが前でも） | `Ctrl+Cmd+Option+A` | `Ctrl+Alt+Shift+A` |
| 終了 | `Cmd+Q` | なし |

## ペインとタブ {#panes}

| 操作 | Mac | Windows・Linux |
|---|---|---|
| 右に割る・下に割る | `Cmd+D`・`Cmd+Shift+D` | `Ctrl+Shift+D`・`Ctrl+Shift+E` |
| 新しい端末のタブ | `Cmd+T` | `Ctrl+Shift+N` |
| タブを閉じる | `Cmd+W` | `Ctrl+Shift+W` |
| 閉じたものを戻す | `Cmd+Shift+T` | `Ctrl+Shift+T` |
| 前・次のタブ | `Cmd+Shift+[`・`Cmd+Shift+]` | `Ctrl+Shift+Tab`・`Ctrl+Tab` |
| 1〜8 番目のタブ | `Cmd+1`〜`Cmd+8` | `Ctrl+Shift+1`〜`Ctrl+Shift+8` |
| 最後のタブ | `Cmd+9` | `Ctrl+Shift+9` |
| 上下左右のペインへ移る | `Cmd+Option+矢印` | `Ctrl+Shift+矢印` |
| 1〜9 番目のペインへ移る | なし | `Ctrl+1`〜`Ctrl+9`（Windows だけ） |

## 3D の画面 {#3d-view}

[3D の画面](3d-view)で使えます。

| 操作 | Mac | Windows・Linux |
|---|---|---|
| いまのスタックを開く・見渡す | `Cmd+Shift+Enter` | `Ctrl+Shift+Enter` |
| 2 つのスタックを並べる・1 枚に戻す | `Cmd+Shift+B` | `Ctrl+Shift+B` |
| 全体を見る | `F3` | `F3` |

`F3` は 3D の画面でだけアプリが使い、ほかの表示では端末に届きます。3D の画面で `htop` などの `F3` を使いたいときは、[キーを変えます](#customize)。

## 端末 {#terminal}

| 操作 | Mac | Windows・Linux |
|---|---|---|
| コピー・貼り付け | `Cmd+C`・`Cmd+V` | `Ctrl+Shift+C`・`Ctrl+Shift+V` |
| 端末を検索 | `Cmd+F` | `Ctrl+Shift+F` |
| 上・下の一致 | `Cmd+G`・`Cmd+Shift+G` | なし（検索の欄で `Enter`・`Shift+Enter`） |
| コピーモード | `Cmd+Shift+X` | `Ctrl+Shift+X` |
| 前・次のプロンプト | `Cmd+↑`・`Cmd+↓` | `Ctrl+Shift+PageUp`・`Ctrl+Shift+PageDown` |
| コマンドの出力をコピー | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| 文字を大きく・小さく・標準に | `Cmd+=`・`Cmd+-`・`Cmd+0` | `Ctrl+=`・`Ctrl+-`・`Ctrl+0` |

## ファイラ {#filer}

ファイラを触っているときに効きます。

| 操作 | Mac | Windows・Linux |
|---|---|---|
| ファイル名で探す | `Cmd+P` | `Ctrl+P` |
| ファイルの中を検索 | `Cmd+Shift+F` | `Ctrl+Shift+F` |
| 保存 | `Cmd+S` | `Ctrl+S` |
| 行へ移動 | `Ctrl+G` | `Ctrl+G` |

## キーを変える {#customize}

1. 設定の「キーボード」を開きます。
2. 操作の横の「変える」を押し、使いたいキーを押します。

![設定の「キーボード」。操作ごとに今のキーと「変える」が並ぶ](/desktop/img/docs/shortcuts-settings-ja.webp "672x484")

`Esc` でやめ、`Delete` で空にします。ほかの操作が使っていたキーを選ぶと、その操作のキーは空になります。「すべて既定に戻す」で元に戻せます。

確認の小窓のキーをほかのアプリか OS が使っていると、アプリが前にいるときだけ効きます。わけは、この行の下に出ます。

キーのない操作も、コマンドパレットから名前で呼べます。

<!-- digest -->
- 基本: Mac は Cmd、Windows・Linux は Ctrl+Shift。シェルのキー（Ctrl+D など）は取らない。
- 移動: すべてへ飛ぶ Cmd+P ／ Ctrl+Shift+K、コマンドパレット Cmd+Shift+P ／ Ctrl+Shift+P、設定 Cmd+, ／ Ctrl+,、確認の小窓 Ctrl+Cmd+Option+A ／ Ctrl+Alt+Shift+A（ほかのアプリが前でも。Wayland は不可）。
- ペイン: 右に割る Cmd+D ／ Ctrl+Shift+D、下に割る Cmd+Shift+D ／ Ctrl+Shift+E、移る Cmd+Option+矢印 ／ Ctrl+Shift+矢印。
- タブ: 新規 Cmd+T ／ Ctrl+Shift+N、閉じる Cmd+W ／ Ctrl+Shift+W、戻す Cmd+Shift+T ／ Ctrl+Shift+T、次 Cmd+Shift+] ／ Ctrl+Tab。
- 3D の画面: 開く・見渡す Cmd+Shift+Enter ／ Ctrl+Shift+Enter、2 枚並べる Cmd+Shift+B ／ Ctrl+Shift+B、全体を見る F3（3D の画面でだけ。ほかでは端末に届く）。
- 端末: 検索 Cmd+F ／ Ctrl+Shift+F、コピーモード Cmd+Shift+X ／ Ctrl+Shift+X、出力をコピー Cmd+Shift+O ／ Ctrl+Shift+O。
- 変更: 設定の「キーボード」→「変える」。Esc でやめ、Delete で空にする。
