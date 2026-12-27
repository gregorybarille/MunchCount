# MunchCount

A mobile-only web app that counts levels and equipment during a game of Munchkin.
Static site, published from the root of `main` by GitHub Pages.

## Commits and pull requests

- Never put Claude's identity in the history: no `Co-Authored-By: Claude`, no
  "Generated with Claude" line, no session link, no Claude author, committer or
  signature. This applies to commit messages and pull request text.
- The author and committer are the repo owner, with the GitHub no-reply address
  already used in `git log`.
- Never commit tokens, API keys, passwords or any other secret.
- Work on a branch, not directly on `main`: a push to `main` goes live.

## Code

- Plain HTML, CSS and JavaScript. No framework, no build step, no dependency.
- Every path is relative (`./app.js`): the site lives under `/MunchCount/`.
- Every visible string is French and lives in `TEXTE` or `AIDE` at the top of `app.js`.
- When a served file changes, bump `VERSION` in `sw.js`, or installed phones keep the old one.
- A new served file also goes in the `FICHIERS` list in `sw.js`.
- Prefix `localStorage` keys and cache names with `munchcount`: every project on the
  same `github.io` address shares that storage.

## Behaviour to preserve

- Swipe up on a die: +1. Swipe down: -1. Tap: +1. No +/- buttons, no double tap.
- The board never scrolls, with 2 to 8 players.
- Level stays within 1-10, equipment within 0-99, Force = level + equipment.
- A saved name keeps its colour. Two players in one game never share a colour.
- Help text is written in our own words. No artwork or logo from the game.
