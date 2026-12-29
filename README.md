# Codaro

Notes for programmers and engineers. Every note is a Markdown file in a folder on your computer. Free and open source, GPL 3.0.

## Install

| System | File | Command |
| --- | --- | --- |
| Any distro | `Codaro-0.1.0-x86_64.AppImage` | `chmod +x Codaro-*.AppImage && ./Codaro-*.AppImage` |
| Fedora | `.rpm` | `sudo dnf install ./Codaro-*.rpm` |
| Debian, Ubuntu | `.deb` | `sudo apt install ./Codaro-*.deb` |
| Arch | `.pacman` | `sudo pacman -U Codaro-*.pacman` |

On an ARM computer, pick the file with `arm64` or `aarch64` in its name.

## Run or build it from this code

Needs Node 22 or newer.

```sh
npm install
npm start        # run it
npm test         # check the file storage
npm run dist     # make the Linux packages, into dist/
```

The `.rpm` also needs `rpm-build`, and the `.pacman` needs `bsdtar`.

## Where things are

| Path | What it does |
| --- | --- |
| `src/main.js` | The window, notifications, tray, and the short list of things the page may ask for |
| `src/store.js` | Reads and writes the notes folder |
| `src/desktop.js` | Differences between desktops, such as which window buttons to show |
| `src/preload.js` | The only link between the page and the computer |
| `ui/` | The interface. `ui/host.js` connects it to the files |

macOS gets its own buttons already (`npm run dist:mac` on a Mac), but it is untested.

## Your notes folder

```
~/Documents/Codaro/
  My note.md
  Templates/
  images/
  .codaro/        tags, trash and earlier versions
```

You can edit these files in any program while Codaro is open.
