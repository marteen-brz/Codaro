<div align="center">

<img src="build/icons/256x256.png" width="96" alt="Codaro logo">

# Codaro

**Notes for programmers and engineers, kept as Markdown files on your computer.**

![Version 0.1.0](https://img.shields.io/badge/version-0.1.0-5e6ad2)
![Runs on Linux](https://img.shields.io/badge/runs_on-Linux-5e6ad2)
[![License: GPL 3.0](https://img.shields.io/badge/license-GPL_3.0-5e6ad2)](LICENSE)

[Install](#install) · [Features](#features) · [Your notes](#your-notes) · [Shortcuts](#shortcuts) · [Build from source](#build-from-source)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/main-dark.png">
  <img src="docs/images/main-light.png" alt="A project note in Codaro, with a diagram, a checklist and links to other notes">
</picture>

Codaro is a notes app made for technical work. It understands code, diffs, diagrams, formulas and benchmarks, and it saves every note as a plain `.md` file that you can open anywhere.

- **Yours:** no account and no cloud. Your notes are files in a folder you choose.
- **Offline:** everything works without internet.
- **Free and open source:** under the GNU GPL 3.0.

> [!NOTE]
> This is an early version. Keep a backup of notes you can't lose.

## Features

### Code that is easy to talk about

Number the lines from wherever your snippet starts, highlight the ones that matter, and show what was added and removed.

![A bug fix note with highlighted lines of C and a diff](docs/images/code.png)

### Charts and formulas next to your numbers

A chart reads the table above it, so it changes when the numbers do. There are ten chart types, plus LaTeX formulas and Mermaid diagrams.

![A benchmark note with a table, a column chart and a formula](docs/images/charts.png)

### Every open task in one place

Any checkbox you write in a note appears here, along with whatever is due today or overdue.

![The Tasks page, grouped by note](docs/images/tasks.png)

### Templates for engineering work

Start from 24 templates: technical specs, decision records, bug reports, benchmarks, incident reports, release checklists and more. You can also save your own.

![The template library, with its Planning templates](docs/images/templates.png)

### And also

- Links between notes, and a graph that shows them
- Two notes side by side
- Deadlines, events, reminders, a calendar and a daily note
- Search with filters, and searches you can save
- Nested tags with icons and colors
- Earlier versions of each note, and a trash that keeps notes for 7 days
- Export to PDF or Markdown, and import from Obsidian or Notion
- Light and dark themes

## Install

Download the file for your system from the [latest release](../../releases/latest), then open a terminal in the folder where you saved it.

| System | File |
| --- | --- |
| Fedora | `Codaro-0.1.0-x86_64.rpm` |
| Debian, Ubuntu, Mint | `Codaro-0.1.0-amd64.deb` |
| Arch, Manjaro | `Codaro-0.1.0-x64.pacman` |
| Other distros | `Codaro-0.1.0-x86_64.AppImage` |

These are for 64-bit x86 PCs. For ARM, [build it from source](#build-from-source).

<details open>
<summary><b>Fedora</b></summary>

```sh
sudo dnf install ./Codaro-0.1.0-x86_64.rpm
```

</details>

<details>
<summary><b>Debian, Ubuntu, Mint</b></summary>

```sh
sudo apt install ./Codaro-0.1.0-amd64.deb
```

</details>

<details>
<summary><b>Arch, Manjaro</b></summary>

```sh
sudo pacman -U ./Codaro-0.1.0-x64.pacman
```

</details>

<details>
<summary><b>Other distros (AppImage)</b></summary>

A single file that runs without being installed:

```sh
chmod +x Codaro-0.1.0-x86_64.AppImage
./Codaro-0.1.0-x86_64.AppImage
```

If it says that FUSE is missing, run it this way:

```sh
./Codaro-0.1.0-x86_64.AppImage --appimage-extract-and-run
```

</details>

Then open Codaro from your app menu, or run `codaro`.

<details>
<summary><b>Update</b></summary>

There are no automatic updates yet. Quit Codaro with <kbd>Ctrl</kbd> <kbd>Q</kbd>, download the new version and install it the same way. Your notes stay where they are.

</details>

<details>
<summary><b>Uninstall</b></summary>

| System | Command |
| --- | --- |
| Fedora | `sudo dnf remove codaro` |
| Debian, Ubuntu, Mint | `sudo apt remove codaro` |
| Arch, Manjaro | `sudo pacman -R codaro` |
| AppImage | Delete the file |

Your notes are kept. The app's settings are in `~/.config/Codaro`, which you can delete too.

</details>

## Your notes

```
~/Documents/Codaro/
├── My note.md
├── Templates/
├── images/
└── .codaro/        tags, trash and earlier versions
```

- Edit the files in any program, even while Codaro is open.
- Use another folder from **Settings → Your notes**.
- Bring in notes with **Import**, in the same place.

## Good to know

- **It keeps running after you close the window**, so reminders still work. Quit with <kbd>Ctrl</kbd> <kbd>Q</kbd>, or turn this off in **Settings → Desktop app**.
- **The window buttons are hidden on tiling window managers**, such as Sway, i3 and Hyprland. You can change that in **Settings → Desktop app**.
- **It downloads one thing:** a spelling dictionary, once. Turn spell checking off in **Settings → Editor** if you don't want it.

## Shortcuts

| Keys | Action |
| --- | --- |
| <kbd>Ctrl</kbd> <kbd>K</kbd> | Search and commands |
| <kbd>C</kbd> | New note |
| <kbd>D</kbd> | Today's note |
| <kbd>T</kbd> | Tasks |
| <kbd>Ctrl</kbd> <kbd>E</kbd> | Switch between writing and preview |
| <kbd>/</kbd> on an empty line | Insert code, a table, a chart, a diagram or an image |
| <kbd>[</kbd> | Show or hide the sidebar |
| <kbd>Alt</kbd> <kbd>←</kbd> / <kbd>→</kbd> | Back and forward |

Single-letter shortcuts work when you aren't typing. The full list is in **Settings → Shortcuts**.

## Build from source

You need Git and [Node.js](https://nodejs.org) 22 or newer.

```sh
git clone https://github.com/YOUR-USERNAME/codaro.git
cd codaro
npm install
npm start
```

| Command | What it does |
| --- | --- |
| `npm start` | Runs Codaro from the code |
| `npm test` | Tests how notes are saved and read |
| `npm run dist` | Makes the Linux packages for x86 and ARM, in `dist/` |

`npm run dist` also needs `rpmbuild` and `bsdtar`:

```sh
sudo dnf install rpm-build bsdtar          # Fedora
sudo apt install rpm libarchive-tools      # Debian, Ubuntu
```

The ARM packages haven't been tested on a real ARM computer yet. If you try one, please [say how it went](../../issues/new).

<details>
<summary><b>Where things are in the code</b></summary>

| Path | What it does |
| --- | --- |
| `src/main.js` | The window, notifications and tray |
| `src/store.js` | Reads and writes the notes folder |
| `src/desktop.js` | Differences between desktops |
| `src/preload.js` | The only link between the interface and the computer |
| `ui/` | The interface |

</details>

## Help improve it

Found a problem or have an idea? [Open an issue](../../issues/new). For a problem, include your distro, your desktop (GNOME, KDE, Sway…), whether you use Wayland or X11, and a screenshot if you can.

## License

Codaro is under the [GNU General Public License 3.0](LICENSE). The libraries and fonts it includes are listed in [THIRD-PARTY.md](THIRD-PARTY.md).
