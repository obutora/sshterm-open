---
title: SSH keys
search: Generate, import and register SSH keys on your phone
description: Generate keys, bring in keys you already have, register the public key on a host, back up, restore and delete.
---
With an SSH key you can log in without a password. A key is a pair: you register the public key on the host, and the private key stays on your phone.

Your keys are under “Security” in the settings, in “Key Management”.

## Generate a key {#generate}

1. In “Key Management”, tap the + (“Generate New Key”).
2. Choose a type. If unsure, take “Ed25519 (Recommended)”.
3. Give it a name and tap “Generate”.

![The Select Key Type dialog: Ed25519 (Recommended), RSA 2048 and RSA 4096](/mobile/img/keys-type-en.webp "300x337")

| Type | When to use it |
|---|---|
| Ed25519 (Recommended) | Everyday use. Short and fast |
| RSA 2048 | Old servers that cannot use Ed25519 |
| RSA 4096 | When you need a stronger RSA key. Slower |

You can also generate one in a connection: under “Authentication”, choose “Public Key”, then “Generate Key”. The key also appears in “Key Management”, and other connections can use it.

Generated keys are stored only in this app and are never sent anywhere.

## Register the public key on the host {#copy-public-key}

1. In “Key Management”, tap the copy button (“Copy public key”) beside the key. Tapping the key itself shows the whole public key.
2. Log in to the host and add it as one line to `~/.ssh/authorized_keys`.

![The Key Management list; each key has buttons to back up, copy and delete on its right](/mobile/img/keys-list-en.webp "300x162")

If you can log in to the host with a password, do it from a terminal in the app. Paste the line you copied in place of `PUBLIC_KEY`.

```
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo 'PUBLIC_KEY' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

Then set “Authentication” of the connection to “Public Key” and pick this key. The app does not register keys on hosts for you.

## Use a key you already have {#import}

There are two ways to bring in a private key.

- Paste it: use “Paste private key” at the top of “Key Management” or in a connection.
- From a file: in a connection, choose “Public Key” → “Select Key” → “Select from file”.

If you leave the name empty, the comment inside the key becomes its name.

These formats can be read:

| Format | Passphrase |
|---|---|
| OpenSSH (`BEGIN OPENSSH PRIVATE KEY`) | Allowed |
| `BEGIN RSA PRIVATE KEY` | Allowed if encrypted with AES |
| `BEGIN EC PRIVATE KEY` | Only without one |
| `BEGIN PRIVATE KEY` (Ed25519 and RSA) | Only without one |

PuTTY's `.ppk` and `BEGIN ENCRYPTED PRIVATE KEY` cannot be read. Export the key in OpenSSH format first. Files ending in `.pub` are public keys and do not work here.

## Passphrases {#passphrase}

If a key has a passphrase, you enter it once, when you bring the key in. The app stores the key with the passphrase removed, so it does not ask again when you connect.

Keys made in the app have no passphrase. If other people sometimes use your phone, turn on the [app lock](security).

## Back up and restore {#backup}

Save a key to a file before you change phones or reinstall the app.

1. In “Key Management”, tap the backup button (“Backup private key”) beside the key.
2. Read the warning, go on, and enter a passphrase twice. If the app lock is on, you confirm it is you first.
3. Choose where to save the file.

The file is encrypted with the passphrase, and only SSH Term can open it. Without the passphrase it cannot be opened.

To restore, use “Restore from backup” at the top of “Key Management”, pick the file, then enter the passphrase and a name. To move all your connections to another phone together, [transfer](transfer) is easier.

## Delete a key {#delete}

Tap “Delete key” beside the key. This cannot be undone. Connections that use the key can no longer log in.

The public key stays in `authorized_keys` on the host. If you no longer use the key, remove it there too.

<!-- digest -->
- Where: settings → “Security” → “Key Management”. “Public Key” in a connection also generates and imports keys.
- Types: Ed25519 (recommended), RSA 2048, RSA 4096. Keys made in the app have no passphrase.
- Copy the public key with “Copy public key” and add it as a line to `~/.ssh/authorized_keys` on the host yourself. The app does not register it.
- Import: “Paste private key”, or “Select from file” in a connection. OpenSSH, RSA and EC formats, and unencrypted PKCS#8 (Ed25519, RSA). Not PuTTY .ppk or encrypted PKCS#8.
- A passphrase is entered once, on import. The key is stored without it and connecting never asks.
- Backups are files encrypted with a passphrase. “Restore from backup” brings them back.
- Deleting cannot be undone and breaks connections that use the key. The public key stays on the host.
