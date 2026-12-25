---
title: SSH Term Desktop Docs
description: How to use every feature, from installing the app to watching agents, chat, panes, the filer, tasks and scheduled runs.
---
New here? Read [Install and start](getting-started), then [Connect hosts](hosts), then [The agent list](agents). If you know what you are looking for, open it from the list below.

Keys are written as “Mac / Windows and Linux”.

<!-- digest -->
- What it is: an app for Mac, Windows and Linux that watches coding agents (Claude Code, Codex, Copilot CLI, Antigravity CLI, Pi, Oh My Pi) and terminals on your own machine and on SSH hosts in one window, and lets you reply to and approve them.
- How it works: a helper named stagent runs on each host and keeps agents and kept shells running there. Closing the app does not stop them, and the SSH Term mobile app opens the same sessions. There is no relay server; remote hosts are reached directly over SSH.
- Requirements: macOS 13 or later, Windows 11 (x64), Linux (x86_64, glibc 2.39 or later, Wayland or X11).
- Price: every feature is free for 14 days, then a one-time $9.99 (¥1,500 in Japan) for up to 5 of your own machines.
- Terms: host = a machine you connect to. Pane = one part of the split window. Kept shell = a shell that keeps running on the host after the app closes. Task = a working folder and branch tied to an issue, a PR or a name.
