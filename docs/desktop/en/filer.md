---
title: Filer
search: Edit local and SFTP files beside the terminal
description: Browse, search, edit and transfer files on your own machine and on SSH hosts, right beside the terminal.
---
The filer opens files next to a terminal or an agent. Remote files are read and written over SFTP, so you need no separate editor or transfer app.

![The filer: the tree on the left, api.ts open in the editor on the right](/desktop/img/docs/filer-open-en.webp "800x458")

## Open it {#open}

Click the tree button (“Open filer”) in the header of a terminal or agent pane. It opens in a split on the right, in the terminal's current folder. On a remote Windows host it starts in the home folder.

The filer does not follow later `cd` commands. Click “Go to the terminal's folder” to catch up.

When you close the filer, you go back to the terminal or chat you opened it from.

## Search {#search}

| Action | Mac | Windows and Linux |
|---|---|---|
| Find a file by name | `Cmd+P` | `Ctrl+P` |
| Search in files | `Cmd+Shift+F` | `Ctrl+Shift+F` |
| Search in the open file | `Cmd+F` | `Ctrl+F` |

![Finding files by name: two files match “refund”](/desktop/img/docs/filer-find-en.webp "800x458")

![Searching in files: the lines that contain “chargeId”, grouped by file](/desktop/img/docs/filer-search-en.webp "800x458")

- It searches below the folder that is open now, and skips `.git` and `node_modules`. In a git repository it follows `.gitignore`.
- Searching in files looks for exactly what you type, not a regular expression.
- On a remote Windows host it walks the files one by one, so it is slower, stops after 20 seconds and ignores `.gitignore`.

## Edit {#edit}

Click a file to open it in the editor on the right, with syntax colors and line numbers.

- Save with `Cmd+S` / `Ctrl+S`, go to a line with `Ctrl+G`, replace with `Cmd+Option+F` / `Ctrl+H`.
- If an agent changes the file while it is open, it is reloaded, unless you have edited it. Then you choose “Reload” or “Keep my changes”.
- Closing with unsaved changes asks whether to save them.
- Binary files and files over 5 MB are not shown. You can still download them.

## File operations {#operations}

Right-click in the tree for New file, New folder, Rename, Delete, Copy path, Copy relative path and Download….

> Files deleted on your own machine go to the trash. Files deleted on a remote host cannot be brought back.

## Transfer {#transfer}

- Upload: drop files from Finder or File Explorer on a folder in the tree.
- Download: choose “Download…” from the right-click menu.

Folders go with everything in them. If a file with the same name exists, you are asked whether to replace it. Stopping a transfer leaves no half-sent file.

## Hosts where it does not work {#unsupported}

The filer needs SFTP, so it does not work where SFTP is turned off or on hosts reached through WSL. To open files in WSL, run sshd inside WSL and connect to that.

<!-- digest -->
- Open it with the tree button in the header of a terminal or agent pane. Works on local files and, over SFTP, on remote ones. Closing it goes back to the terminal or chat it was opened from.
- Search: file names with Cmd+P / Ctrl+P, in files with Cmd+Shift+F / Ctrl+Shift+F (plain text). Follows `.gitignore` in git repositories.
- Built-in editor: syntax colors, save (Cmd+S / Ctrl+S), go to line (Ctrl+G), find and replace. Asks when the file changed outside. Binary files and files over 5 MB are not shown.
- Right-click to create, rename, delete, copy a path, download. Local deletes go to the trash; remote deletes are final.
- Drop files or folders from the OS on the tree to upload.
- Not available without SFTP or through WSL.
