---
title: Port forwarding
search: Open a remote host's dev server in your browser without ssh -L
description: Open a dev server that runs on a host in your own browser, without typing ssh -L.
---
When an agent or a kept shell on a remote host starts a dev server, you can open its port in your own browser.

## Open a detected port {#detected}

When a session listens on a port, “Open 3000” or the like appears on its row in the list, and in the right-click menu of the pane's header. Click it to forward the port and open it in the browser. Your local port has the same number as the host's, if it is free.

![The row of a terminal running vite in the list, with “Open 5173” on it](/desktop/img/docs/ports-row-en.webp "300x216")

When a program in a kept shell tries to open a browser, the page opens in your own browser too. A `localhost` URL of the host is forwarded first.

## Add one by hand {#manual}

1. Open “Port forwards” on the page of a remote host.
2. Under “Add forward”, enter the port on the host. You can also change the address and the local port. If the local port is empty, the same number is used.

![“Port forwards” on the host page: one forward of port 5173 and the “Add forward” fields](/desktop/img/docs/ports-forwards-en.webp "800x327")

It does the same as `ssh -L`. Choose “Close” in the same list when you are done.

<!-- digest -->
- Ports that remote agents and kept shells listen on appear as “Open N” on their row in the list. Clicking one forwards it to your localhost and opens the browser.
- URLs opened by programs in a kept shell also open in your own browser.
- By hand: page of a remote host → “Port forwards” → “Add forward”. Same as `ssh -L`.
