---
title: Appearance
description: Change the light or dark look, themes, custom themes, the background image, fonts, the chat's look, the cursor and the app language.
---
Most of the look is under “Appearance” in the settings. The chat has its own settings, under “Chat View”.

## Dark and light {#mode}

Under “Theme” in the settings, choose “Dark” or “Light” for “App Theme”. It starts as Dark. It does not follow the dark mode of the OS.

With “Tint app with theme” on, the app's screens and buttons take the colors of the terminal theme you chose. It is on at first. Turned off, the app is gray.

## Terminal themes {#themes}

Choose one under “Terminal Theme” on the same page. There are 8 dark and 8 light ones, and the list shows those of the current “App Theme”. At first it is Dracula in Dark and GitHub Light in Light.

![The Terminal Theme page: the app theme, then themes such as Dracula and Nord](/mobile/img/appearance-theme-en.webp "300x649")

Switching between Dark and Light changes the terminal to that side's default theme. If you use a custom theme, it stays.

## Make a custom theme {#custom}

1. Under “Custom” on the “Theme” page, tap “New Theme”.
2. Choose the “Theme to Start From”.
3. Set the name, author, license and colors, then tap “Save”.

![The theme editor: a preview on top, then the name, author, license and colors](/mobile/img/appearance-custom-en.webp "300x649")

An author is required. The name and the author can have up to 40 characters each. Pick colors with the sliders, or type `#RRGGBB` or `#RRGGBBAA`. A new theme is used for the terminal as soon as you save it.

To change it later, use the ⋯ on its row: “Edit”, “Duplicate”, “Rename” or “Delete”.

## Find and import themes {#import}

“Find Themes in the Gallery” opens the [theme gallery](https://sshterm.iru-yo.com/themes/) in your browser.

To add a theme you already have, tap “Import” and choose “From File” or “From Clipboard”. The app reads these:

- SSH Term themes (JSON), and theme links
- Windows Terminal schemes
- iTerm2 `.itermcolors` files

Check the sample and tap “Add”. The theme goes to “Custom”. If a theme has no author, enter one. If the same theme is already there, choose “Overwrite” or “Add as Another Theme”. A file can be up to 64 KB and hold up to 32 themes.

## Export and share themes {#export}

Choose “Export” from the ⋯ on a custom theme's row.

| Choice | Use |
|---|---|
| Save to File | Makes a JSON file |
| Copy to Clipboard | Copies the JSON as text |
| Copy Link | The other person sees a sample on a page, then opens it in the app |
| QR Code | Read by another phone's camera, it opens the same page |

“Export All” puts all your custom themes in one file.

## Background image {#background}

Under “Background Image” in the settings, tap “Pick Image”. “Image Opacity” changes how strong it is; it starts at 30%. “Clear” removes it.

## Terminal text {#text}

Change it under “Text” in the “Appearance” settings.

| Item | Range | Default |
|---|---|---|
| Font Family | Monospace fonts | Fira Code Nerd Font (D2Coding if the app is in Korean) |
| CJK Font (Fallback) | Fonts for Japanese, Korean and Chinese | Noto Sans JP |
| Font Size | 8–32 | 14 |
| Line Height | 1.0–2.0 | 1.2 |
| Letter Spacing | -2.0–8.0 | 0.0 |
| Bottom Spacing | 0–48 px | 8 px |

![The Terminal Text page: the fonts, sliders for size and spacing, and a preview at the bottom](/mobile/img/appearance-text-en.webp "300x477")

D2Coding and the fonts with “Nerd Font” or “NF” in their name come with the app. The others, except “System Default”, are downloaded from Google Fonts, so you need a network connection. Even with the default settings, the fonts for the app's own screens, Japanese and similar text, and symbols (Noto Sans) are downloaded the first time they are used.

The text size of the box for typing Japanese and similar languages is under “IME Input Box” in the “Terminal & Input” settings.

## The chat's look {#chat}

“Chat View” in the settings has its own “Text” and “Theme”, apart from the terminal's. They appear while the agent features and the [chat view](chat) are on.

- “Text”: besides monospace fonts you can choose proportional ones. “Match the Terminal” copies the terminal's text settings once; changing the terminal later leaves the chat as it is. Code always uses the terminal's font.
- “Theme”: “Colors” is “Same as Terminal” or another theme. “Background” is “Same as Terminal”, “None” or “Own Image”. “Message Fill” is how strongly messages are tinted.

## Cursor {#cursor}

Under “Cursor” in the settings, “Shape” offers “Auto”, “Block”, “Underline” and “Bar”. It starts as “Auto”, which follows the shape that programs such as vim ask for.

With “Reverse video block cursor” on, you can read the character under the cursor. It is on at first.

## Motion and notice position {#motion}

- “Motion”: “Snappy”, “Natural” or “Off”. It starts as “Natural”. If your OS is set to reduce motion, it is always off.
- “Notice position”: where short notices such as “Copied” appear. It starts as “Bottom center”. Left and right take effect on a wide screen.

For how tabs are shown, see [Tabs](tabs#tab-bar). For the layout of a wide screen, see [Wide screens and keyboards](wide).

## App language {#language}

“Language” in the “General” settings offers English, 日本語, 한국어, 简体中文, 繁體中文 and Tiếng Việt. It starts in the language of your device, or in English if the app does not have it.

<!-- digest -->
- Dark or light: “App Theme” on the “Theme” page. Dark by default. Does not follow the OS.
- Terminal themes: 8 dark, 8 light; Dracula and GitHub Light by default. “Tint app with theme” (on by default) gives the app the same colors.
- Custom themes: “New Theme”. Imports SSH Term JSON and links, Windows Terminal schemes and iTerm2 `.itermcolors` (64 KB, 32 themes per file).
- Export: file, clipboard, link or QR code. Gallery: https://sshterm.iru-yo.com/themes/ .
- Background image: “Background Image” in the settings. Opacity starts at 30%.
- Text: size 8–32 (default 14), line height 1.0–2.0 (1.2), letter spacing -2–8 (0), bottom spacing 0–48 px (8). Fonts not in the app come from Google Fonts, including the default Noto Sans, the first time they are used.
- The chat's text and theme are set apart from the terminal's, under “Chat View” in the settings.
- Cursor: Auto (default), Block, Underline, Bar. Languages: English, Japanese, Korean, Simplified and Traditional Chinese, Vietnamese.
