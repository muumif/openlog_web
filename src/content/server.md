A multi-op station runs one **OpenLog Server**, and every operating
position runs OpenLog and joins it. The server keeps the master log,
hands out serial numbers, connects to any number of DX clusters and
passes their spots on, and keeps the network chat. Each station keeps
its own copy of the log and goes on logging if the server goes away;
the copies catch up when it is back.

## Choosing the server program

- **OpenLog Server**, with a window, comes with every download: in the
  Start menu on Windows, in Applications on macOS, and as
  `openlog-server-desktop` on Linux.
- **`openlog-server`** has no window and is set up from a web admin
  page. It is in the Windows and Linux downloads. It needs no graphics
  libraries, so it also runs on a Raspberry Pi: build it there with
  `CGO_ENABLED=0 go build ./cmd/openlog-server` from the
  [source](https://github.com/muumif/openlog).

The server can run on one of the logging computers or on its own.

## Setting up the server

1. Start OpenLog Server. In the **Log** tab, start a new master log
   (the contest and the station's callsign), or open one.
2. In the **Network** tab, give the server a name and a password, and
   keep "Stations on this network find the server" on.
3. In the **Clusters** tab, add the DX clusters every station should
   get spots from.
4. Press **Start server**.

Headless, the same steps are:

```sh
openlog-server new -contest CQWPX -call K1ABC   # create the master log
openlog-server                                  # serve it; admin page http://127.0.0.1:8074
openlog-server -admin 0.0.0.0:8074 -no-serve    # the admin page for the whole LAN; start serving from it
```

## Joining from a station

While the log chooser is open, OpenLog lists the servers it finds on the
network, with their contest, stations and QSOs. Click one to join. For a
server on another subnet, or one discovery doesn't reach, use
**Connect to server…** and type its address (`192.168.1.10`).

Each station needs its own **Station ID** (Settings → Network and
services), unique among the connected stations. By default it is made
from the computer's name. While connected, the station data is the
server's, the **Network** window (Alt+J) shows the stations and the
chat, and the cluster spots come from the server.

The call-field commands `ONLINE`, `OFFLINE` and `SYNCALL` connect again,
log on without the server, and compare the whole log with the server's.

## Pairing stations

<!-- include: docs/NETWORK.md#Pairing stations -->

## Ports

<!-- include: docs/NETWORK.md#Ports -->

## Security

<!-- include: docs/NETWORK.md#Security -->

The protocol, the order of changes and the files the server keeps are in
[NETWORK.md](https://github.com/muumif/openlog/blob/main/docs/NETWORK.md).
