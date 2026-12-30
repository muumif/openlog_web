OpenLog runs on Windows 10 and 11 (64-bit), macOS 11 or later on Apple
silicon, and Debian 12+ or Ubuntu 22.04+. The download button on the home
page picks the file for your computer; every file is also on the
[releases page](https://github.com/muumif/openlog/releases).

<!-- include: README.md#Installing | table -->

Every download also includes **OpenLog Server**, for multi-op stations
(see [Setting up a server](#server)). On other Linux systems, build
OpenLog from source ([CONTRIBUTING.md](CONTRIBUTING.md#building)).

## The first start

- **macOS:** the apps are not notarized, so the first time, right-click
  OpenLog in Applications and choose **Open**. macOS also asks once
  whether OpenLog may use the local network: allow it to find a
  network server.
- **Linux:** to use a serial port (a radio's CAT or a keyer), your user
  must be in the `dialout` group (`uucp` on Arch):
  `sudo usermod -aG dialout $USER`, then log out and in again. Passwords
  are kept in a Secret Service keyring (GNOME Keyring or KWallet). The
  voice keyer plays with `aplay`, and the recorder needs `ffmpeg`.
- **Every system:** on the first start OpenLog downloads the country
  files ([country-files.com](https://www.country-files.com)) and the
  Super Check Partial database
  ([supercheckpartial.com](https://www.supercheckpartial.com)). Until they
  arrive it still logs, but countries, zones and check partials are
  unknown. It asks for newer copies weekly and downloads only the files
  that changed (Settings → General, "Keep country files and call
  database up to date").

## Updating

OpenLog checks at start whether a newer release is out (Settings →
General, "Check for a new version of OpenLog"), and **Help → Check for
updates** asks at once. OpenLog Server does the same, set in its
Network tab.

To update, download the new version and install it over the old one, as
the first time. Settings and logs are kept.

- **Windows installer:** run the new setup file.
- **Windows portable:** unpack the new `.zip` in place of the old one.
  Settings are kept in your user folder, not beside the program.
- **macOS:** drag the new apps to Applications and replace the old ones.
- **Debian / Ubuntu:** `sudo apt install ./openlog_VERSION_amd64.deb`.

The update check never offers an alpha build. Testers download each new
alpha from this site; when the release comes out, the update check
offers it to them as to everyone else.

## Where OpenLog keeps things

| What | Where |
|---|---|
| Settings | `openlog/settings.json` in your user config folder: `%AppData%\openlog` on Windows, `~/Library/Application Support/openlog` on macOS, `~/.config/openlog` on Linux. **Log → Show settings folder** opens it. |
| Logs | `Documents/OpenLog` unless you choose another folder (Settings → General → Folders) |
| Your own contest files | `contests/` in the settings folder |
| Passwords (QRZ.com, HamQTH, the network server) | the system keychain or credential store, entry "OpenLog", never in the settings file |
| Downloaded country files and call database | `data/` in the settings folder |

To remove OpenLog, uninstall it from **Installed apps** on Windows,
delete the apps on macOS, or `sudo apt remove openlog` on Linux. Your
settings and logs stay where they are.
