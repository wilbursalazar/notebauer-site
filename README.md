# notebauer

A free, open-source Zettelkasten for paper and screen: write index cards, number and link them, print them on 3×5 cards, and build long writing from them. Your vault is a folder of plain Markdown files.

**Website:** [notebauer.com](https://notebauer.com)

## Download

One click, always the newest version:

| | |
|---|---|
| **Mac** (Apple silicon) | [Notebauer-mac-arm64.dmg](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-mac-arm64.dmg) |
| **Mac** (Intel) | [Notebauer-mac-intel.dmg](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-mac-intel.dmg) |
| **Windows** (x64 and Arm) | [Notebauer-Windows-Setup.exe](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-Windows-Setup.exe) |
| **Linux** (Debian, Ubuntu) | [.deb x64](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-linux-amd64.deb) · [.deb Arm](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-linux-arm64.deb) |
| **Linux** (anything else) | [AppImage x64](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-linux-x86_64.AppImage) · [AppImage Arm](https://github.com/wilbursalazar/notebauer-site/releases/latest/download/Notebauer-linux-arm64.AppImage) |

Release notes, checksums and the source are on the [latest release](https://github.com/wilbursalazar/notebauer-site/releases/latest).

The installers aren't signed yet:
- **Mac:** the first time you open notebauer, go to System Settings → Privacy & Security and click **Open Anyway**.
- **Windows:** if SmartScreen says "Windows protected your PC", click **More info → Run anyway**.

## What's in it

- Index cards in four kinds (Research, Zettel, Quick, Exposition), numbered Luhmann-style, linked with wiki links.
- Printing on real index cards and paper, typeset with Typst.
- **Maps:** free-form mind maps of cards, quick ideas and labelled connections.
- **Exposition:** turn cards into long writing.
- PDF reader with highlights, Zotero citations and a bibliography.
- Themes, CSS snippets and add-ons such as **Debate** (argument maps) and **Flashcards** (spaced repetition), from the [notebauer Library](https://notebauer.com/library.html).

## This repository

This is the website, [notebauer.com](https://notebauer.com), and the home of the downloads. Plain HTML and CSS, no build step. notebauer is licensed under the GNU GPL v3.

- `index.html`: home page
- `docs.html`: the guide
- `library.html`: the Library (themes, add-ons, decks), read live from
  [notebauer-library](https://github.com/wilbursalazar/notebauer-library)'s `catalog.json`
- `theme-maker.html`: design a theme and submit it to the Library
- `library-core.js`: theme rules and previews shared by the Library pages
- `latest.json`: the update feed notebauer checks

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.
