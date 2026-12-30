Radios, keyers and the rest of the station are set up from the
**Settings** menu: **Radios…**, **CW and voice…**, **Recorder…** and
**Station accessories…**. After a cable was pulled or a radio switched
off, the `RECONNECT` command connects everything again.

## Connecting a radio

1. Connect the radio to the computer by USB, a serial cable or the
   network. If its USB port needs a driver on your system, install the
   one from the radio's maker.
2. Open **Settings → Radios…**. Under **Radio 1**, choose the **Model**:
   type part of the name to search the list.
3. Choose the **Port**. The list shows the serial ports OpenLog found;
   you can also type one:

   | Connection | Port |
   |---|---|
   | USB or serial | `serial:COM3` on Windows, `serial:/dev/cu.usbserial-1420` on macOS, `serial:/dev/ttyUSB0` on Linux; add the baud rate to set it here, `serial:COM3:38400` |
   | Network (TCP or UDP) | `tcp:` or `udp:`, then the address and port the radio or its software listens on: `tcp:192.168.1.20:PORT` |
   | TCI (ExpertSDR, Thetis, AetherSDR) | `ws://127.0.0.1:40001` |

4. If the radio doesn't answer, open **Radio 1 connection details**: the
   baud rate, data and stop bits, parity, RTS and DTR must match the
   radio's own CAT settings. Icom radios also need the **CI-V address**
   when it was changed in the radio.
5. Save. The entry line now follows the radio's frequency and mode, and
   clicking a spot tunes it.

**Radio 2** is set up the same way, for SO2R. What to set for Yaesu and
Icom radios is under [What each radio family can do](#what-each-radio-family-can-do).

## Two radios: SO2R and SO2V

Under **Settings → Radios… → Setup**, **Operating** chooses one radio,
two radios (**SO2R**) or the two VFOs of radio 1 (**SO2V**). With two,
each radio or VFO has its own entry line, **one above the other** or
**side by side**. A line looks as it does with one radio, with its
frequency and a small badge in front, **A** or **B**: filled on the line
you are typing in, outlined in red on the line whose radio transmits.
Each radio's mode is in the status bar.

| Key | What it does |
|---|---|
| Ctrl+Left / Ctrl+Right | type in line 1 / line 2 |
| `\` | type in the other line |
| Ctrl+`\` | transmit on the other radio |
| `` ` `` | hear both radios (stereo), or the one you type on |
| Ctrl+Shift+R | dual CQ: CQ on one radio, then the other, until you type a call |

A message goes out on the radio of its line; one still going out on the
other radio stops first. For SO2R, an OTRSP controller (**Station
accessories…**) switches the transmitter and what you hear; "Listen to
the other radio while transmitting" gives you the other radio during a
message, and each radio's band goes to its band outputs. In SO2V you
hear the VFO of the line you type on, and the message's VFO transmits;
stereo also listens to the other VFO where the radio can (dual watch, a
sub receiver).

The CQ repeat (Ctrl+R) stays on the line it was started from and waits
while the other radio sends. **View → Band map 2** shows line 2's band;
the band map then shows line 1's. In messages, `{radio}` is the line's
radio and `{otherfreq}` the other line's frequency.

## Tested radios

A radio missing from the table is untested, not unsupported: the radio
settings list every model OpenLog has commands for.

<!-- include: docs/RADIOS.md#Tested radios -->

## What each radio family can do

<!-- include: docs/RADIOS.md#What each radio family can do -->

## CW and voice

Under **Settings → CW and voice…**, choose the **Keyer**:

- **WinKeyer** (v2 or v3, including microHAM's WinKey port): its serial
  port, speed and paddle mode.
- **Serial port (DTR/RTS keying):** a simple keying interface. Choose
  which line keys and whether the other one switches PTT.
- **Through the radio (CAT):** the radio that transmits sends the CW
  itself. See the table
  above for which radios can.

The **voice keyer** plays `F1.wav` … `F12.wav` from a messages folder you
choose, keying PTT through the radio's CAT. "Switch the radio to data
mode while a message plays" is for radios that send the computer's
audio only in data mode, such as the IC-7600.

## Other station hardware

- **Recorder** (Settings → Recorder…): records the radio's audio and the
  microphone to MP3. It needs `ffmpeg`.
- **Station accessories…:** an OTRSP SO2R controller, a rotator
  (PstRotator over UDP, or a GS-232 controller), and an antenna server.

<!-- include: docs/RADIOS.md#Other hardware | table -->

## Reporting a test result

If you tried OpenLog with a radio or device, tell us, whether it worked
or not.

<!-- include: docs/RADIOS.md#Adding a test result -->
