---
title: Import from the mobile app or Orca
description: Copy hosts, keys and themes from the SSH Term mobile app with a QR code, or hosts and conversations from Orca.
---
Move the hosts you already use without entering them again. Importing only copies: nothing changes in the other app.

## From the mobile app {#mobile}

![The import screen: a QR code on the left, a place to drop the file on the right](/desktop/img/from-mobile/mac-import-en.webp "648x504")

1. Choose “Import from Mobile app”, under “Hosts” in the settings or on the “Add connection” screen. A QR code appears.
2. Scan it with your phone's camera and pick the hosts to copy in SSH Term on the phone.
3. Send the file it makes to your PC with AirDrop, a cloud drive, email or anything else.
4. Drop the file on the screen, or use “Choose file”.
5. Check what it holds and choose “Add”.

It copies host names and addresses, passwords, private keys and passphrases, trusted host keys, per-host settings and custom themes. A host with the same address, port and user is neither added again nor changed.

Linux cannot save passwords or passphrases, so hosts that have one cannot be imported there. Leave them out on the phone, and [add them by hand](hosts#add).

> The file is encrypted so that only the PC that showed the QR code can open it, and only until the import finishes or you quit SSH Term Desktop. If it does not open, scan the QR code that is on screen now.

## From Orca {#orca}

1. Choose “Import from Orca” on the “Add connection” screen. It is there only if this PC has Orca's data.
2. Pick the hosts and sessions, then choose “Import”.

- Terminals you had open start again in the same folder, and agents resume their conversation (`claude --resume` and the like).
- If agents are running in Orca, quit Orca first.
- A host that uses a jump host and is not in `~/.ssh/config` cannot be imported. Add it to `~/.ssh/config` instead.
- Passwords are not imported.

<!-- digest -->
- Mobile app: “Hosts” in the settings or “Add connection” → “Import from Mobile app” → scan the QR code with the phone → send the file to the PC and drop it → “Add”.
- Copied: hosts, passwords, private keys, passphrases, host keys, per-host settings, custom themes. Existing hosts are skipped.
- Only the PC that showed the QR code can open the file, until the import finishes or the app quits. It never passes through SSH Term's servers. On Linux, hosts with a password or passphrase cannot be imported.
- Orca: “Add connection” → “Import from Orca”. Copies hosts and open terminals; agents resume their conversation. Quit Orca first. Passwords, and jump-host setups missing from `~/.ssh/config`, are not imported.
