# MunchCount

A level and equipment counter for Munchkin, made for phones. The interface is in French.

- Swipe a die up or down to change a value, or tap it to add 1.
- Names and colours are remembered on the phone. Nothing is sent anywhere.
- Works offline once opened, and installs from the browser's "Add to Home Screen".

## Publish

In the repo settings, under **Pages**, choose "Deploy from a branch", then `main` and `/ (root)`.

After changing a file, bump `VERSION` in `sw.js` so installed phones pick it up.

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Unofficial fan project, not affiliated with the game's publisher.
