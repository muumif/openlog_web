OpenLog is written in Go, with [Fyne](https://fyne.io) for the desktop
app. The source is on [GitHub](https://github.com/muumif/openlog), and
[CONTRIBUTING.md](CONTRIBUTING.md) has the details: building on each
system, the layout of the code, versioning and the conventions.

## Building and testing

Go 1.27.3 or later, and a C compiler for the desktop app (cgo). Linux
also needs the OpenGL, X11 and Wayland development packages
([the list](CONTRIBUTING.md#building)).

```sh
go run ./cmd/openlog-desktop             # the desktop app
go run ./cmd/openlog-server              # the network server, headless
go run ./cmd/openlog update -data data   # country files and call database, for the tests
go test ./...
go test -race ./internal/ui/desktop/     # the desktop tests drive the real windows
go build ./... && go vet ./...
```

## Sending a change

- Report a bug or ask for a feature on the
  [issues page](https://github.com/muumif/openlog/issues), with the
  version (Help → About), your system, and what you did.
- Open a pull request against `main`. Logging logic goes in
  `internal/app` and below; the front ends only present it.
- Start commit messages with `feat:`, `fix:` or `docs:`: the release
  notes are made from them.
- Update the docs in the same change: `docs/FEATURES.md` for a
  user-visible feature, `docs/COMMANDS.md` for a call-field command,
  `docs/RADIOS.md` for a device tested. This site is built from them.
- Keep `gofmt` and `go vet` clean and the tests passing.
- OpenLog is GPL-3.0-or-later. A new dependency must have a compatible
  licence (MIT, BSD, ISC, Apache-2.0, MPL-2.0 …).
