## Starting a log

OpenLog opens the last log you used, or the log chooser. The chooser
has your recent logs, **Open Log…**, **New log** with every contest
OpenLog knows (type to search), and the contest calendar for the coming
week. Choosing a contest in the calendar starts a log for it. For
everyday logging, pick the **general log**: any band and mode, no dupes,
and name and comment fields.

A new log asks for your callsign, the operators, your grid square, the
exchange you send, your category, power and band, and where to save the
log. **Settings → Contest and station…** changes them later, and holds
the Cabrillo contact details.

Logs are saved as `.opl` files. Opening a `.dxn` or `.dxl` log makes an
`.opl` copy beside it, so the original is never changed. Backups are
set in Settings → Operating.

## Logging

Type the call in the call field. **Space** fills in the report and moves
to the exchange, and **Enter** sends the next message and logs the QSO
when the exchange is complete (Enter Sends Message, ESM). A dupe turns
the entry line red. The check windows show matching calls from the
Super Check Partial database and your log as you type.

Every QSO needs a band. With a radio connected the frequency comes from
it; without one, type the frequency in kHz in the call field (`14025`)
and press Enter.

| Key | What it does |
|---|---|
| F1–F7 | send that message (Cmd+1…7 on a Mac) |
| Ins or `;` | send the call and the exchange |
| `+` or `=` | send TU and log |
| Enter / Ctrl+Enter | Enter Sends Message / log without sending |
| Space | fill in the report, next field |
| Esc | stop sending |
| Ctrl+W or F11 | wipe the entry line (Ctrl+Z brings it back) |
| Ctrl+Tab | switch between running (CQ) and search and pounce |
| Alt+F9 / Alt+F10 or Alt+PgDn / Alt+PgUp | CW slower / faster |
| Alt+F | edit the last QSO |

**Help → Keyboard and commands** lists every key and command, with a
search box. **Settings → Keyboard** changes the shortcut keys: click a
box and press the new keys, for example when the desktop keeps Alt+F10
for itself. On a Mac, Ctrl is the Control key and Alt is Option, and the
F-keys need fn unless "Use F1, F2, etc. keys as standard function keys"
is on in System Settings → Keyboard.

## Commands in the call field

Words typed in the call field and sent with Enter are commands, such as
`RUN`, `SP`, `ESM`, `OP` (change operator), `EXPORT` (Cabrillo),
`BACKUP`, `RESCORE` and `SETTINGS`, or a mode (`CW`, `USB`, `FT8`). A
mistyped command gets "Did you mean …?". The full list is in
[COMMANDS.md](docs/COMMANDS.md).

## Messages

Each contest comes with its function key messages, in a run set and a
search and pounce set. **Shift+F1–F7** edits a message and **Keyer → Edit
messages…** shows them all. Messages are text with placeholders:
`{call} {rst_cut} {serial}` sends the call, 5NN and your serial number,
and `TU {mycall}{log}` thanks and logs. Every placeholder is in
[COMMANDS.md](docs/COMMANDS.md#message-placeholders).

## Windows

The log and the entry line are docked at the bottom; everything else is
a window you move over them: Summary, Rate, Multipliers, the check
windows, Station info, Band map, World map, Cluster, Solar data,
Recorder and Network, all in the **View** menu. The layout is saved with
each log. Right-click a window for its options.

## Spots and lookups

- **DX cluster:** Settings → Cluster, then pick a node from the built-in
  list (RBN, VE7CC, W3LPL …) or type `host:port`. Spots go on the band
  map, coloured by dupe and multiplier.
- **Callsign lookup:** Settings → Network and services → Callsign
  lookup, with a QRZ.com or HamQTH account. Results are kept on disk and
  used offline.

## After the contest

**Log → Export** writes Cabrillo, ADIF, text, CSV, a summary or EDI.
Check the score and the Cabrillo file against the sponsor's rules
before you submit: OpenLog is in beta, and not every contest has been
tested in a real contest yet.

To run a contest OpenLog doesn't have, or to change one, put a contest
file in the `contests/` folder of the settings folder (see
[Adding a contest](#adding-a-contest)). A file with the same id as a
built-in contest replaces it. The `RELOAD` command reads the files again.
