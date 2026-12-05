# notebauer.com

The website for [notebauer](https://notebauer.com), a free, open-source Zettelkasten app for paper and screen.
Plain HTML and CSS, no build step. Hosted on Hostinger. notebauer is licensed under the GNU GPL v3.

- `index.html`: home page
- `docs.html`: the guide
- `library.html`: the Library (themes, add-ons, decks), read live from
  [notebauer-library](https://github.com/wilbursalazar/notebauer-library)'s `catalog.json`
- `theme-maker.html`: design a theme and submit it to the Library
- `library-core.js`: theme rules and previews shared by the Library pages

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.
