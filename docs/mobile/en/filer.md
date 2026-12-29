---
title: Filer
search: Browse a host's files over SFTP on your phone
description: Browse and preview files on a host from your phone, upload and download them, and use bookmarks and sorting.
---
The filer is a tab that shows the files on a host over SFTP. You can look inside files and transfer them. It cannot edit them: use an editor in the terminal, or an agent.

## Open it {#open}

It opens in a new tab from any of these:

- the folder button (“Open in Filer”) on a connection's row, on the home screen or under “New Tab”
- “Filer” on a host under “Agent” on the home screen
- “Filer” in the details of a [task](tasks), which opens the task's folder
- “Open in Filer” in the [menu](tabs#menu) you get by touching and holding a terminal's tab, which opens the terminal's current folder

From the tab menu, an ordinary SSH terminal does not tell its folder, so the filer opens where it usually starts. On a Windows host, it opens the folder the session started in.

It starts in your home folder. To change that, open “File Preview” in the settings and enter an absolute path under “Default Opening Path”. The path is used for every host. On a host that does not have it, the home folder opens and a message says so.

The filer is separate from the terminal and does not follow its `cd` commands. You cannot tap a file path in the terminal to open it in the filer.

## Move between folders {#navigate}

- Tap a folder to go in, and `..` to go up.
- Tapping a symbolic link to a folder does not open it. Enter its path instead, as described below.
- The arrow at the top goes back to the previous folder, and the house goes to your home folder. On a phone, swiping sideways on the list goes back too.
- Tap the path to edit it. Enter the folder you want and confirm.
- “Refresh” reads the list again.

![A folder in the filer, with the path and the buttons Refresh, Sort, Hidden files and Upload on top](/mobile/img/filer-list-en.webp "300x431")

“Hidden files” shows files that start with `.`. They are hidden at first.

“Sort” orders by name, size (largest first) or date (newest or oldest first). It is by name at first. Folders always come first.

## Look inside a file {#preview}

Tap a file to see what is in it. On a wide screen the list is on the left and the file on the right.

![The contents of api.ts, its TypeScript code in color](/mobile/img/filer-preview-en.webp "300x649")

| File | What you see |
|---|---|
| Text and source code | Up to 512 KB, with syntax colors |
| Images (PNG, JPEG, GIF, BMP, ICO, WebP) | Up to 10 MB. Zoom with two fingers |
| Anything else, or larger files | Not shown, but you can download it |

Whether a file is text is decided by its extension and name. A file with an unknown extension is not shown. Neither are files such as `.bashrc` and `.gitignore`.

Copy a selection of the text, or everything with “Copy all”. Long lines wrap at first. Change that with “Word Wrap” under “File Preview” in the settings.

## Transfer {#transfer}

- Upload: open the target folder, tap “Upload” and pick files. You can pick several.
- Download: choose “Download” from a file's ︙ menu, or tap the button at the top right of the preview. The progress is shown, then your phone asks where to save it. Once it is saved, the app says that it was downloaded.

> If the host has a file with the same name, it is replaced without asking.

Folders cannot be downloaded. To give a file to a shell or an agent, it is quicker to [send it from the terminal](terminal).

## Rename and delete {#operations}

Tap ︙ on a row, or long-press it, for “Copy path”, “Download”, “Rename” and “Delete”.

> Deleted files cannot be brought back. A folder can be deleted only when it is empty.

You cannot create new files or folders.

## Bookmarks {#bookmarks}

Open a folder you use often and tap the star at the top. Tap it again to remove the bookmark. “Bookmarks” shows the list; tap one to go there.

Bookmarks are kept per host. They also appear as “Filer bookmarks” when you choose a directory to [start an agent](agents) in.

## When it does not work {#unavailable}

The filer needs SFTP on the host.

- It does not work with WSL reached through Windows' SSH server. Run sshd inside WSL and connect to that instead.
- If a server has SFTP turned off, the screen says why and how to fix it. The terminal still works.
- You cannot open folders you have no permission for. To open Documents or Desktop on a Mac host, allow full disk access for remote users in the Mac's Remote Login settings.

<!-- digest -->
- A tab showing a host's files over SFTP: preview, upload, download, rename, delete. No editing and no creating files or folders.
- Open: the folder button on a connection's row, “Filer” on a host under “Agent” on the home screen, a task's details, or touch and hold a terminal's tab → “Open in Filer” (the terminal's current folder; the starting folder for an ordinary SSH terminal, the session's first folder on a Windows host). Starts in the home folder; change it in the settings under “File Preview” → “Default Opening Path”.
- Does not follow `cd` in the terminal. File paths in the terminal do not open in it.
- Preview limits: text 512 KB, images 10 MB. Files with an unknown extension, and files such as `.bashrc` and `.gitignore`, are not shown.
- Tapping a symbolic link to a folder does not open it; enter its path.
- Upload takes several files and replaces files of the same name without asking. Folders cannot be downloaded. Downloads run one at a time; the progress, and whether it finished or failed, show in both the filer and the preview.
- Deleting is final. Folders can be deleted only when empty.
- Sort by name (default), size or date. Hidden files are not shown at first. Bookmarks are per host and are also offered when starting an agent.
- Not available without SFTP, or with WSL through Windows' SSH server.
