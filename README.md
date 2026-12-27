# MunchCount

A level and equipment counter for Munchkin, made for phones. The interface is in French.

- Swipe a die up or down to change a value, or tap it to add 1.
- Names and colours are remembered on the phone. Nothing is sent anywhere.
- Three themes (simple, adventure, pixel), each light or dark, or following the phone.
- Works offline once opened, and installs from the browser's "Add to Home Screen".

## Publish

In the repo settings, under **Pages**, choose "Deploy from a branch", then `main` and `/ (root)`.

After changing a file, bump `VERSION` in `sw.js` so installed phones pick it up.

## Run locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The fonts in `fonts/` are Almendra and Jersey 10, under the SIL Open Font License.
The wood in `img/` comes from the "Walnut Veneer" texture by Poly Haven, in the public domain (CC0).

Unofficial fan project, not affiliated with the game's publisher.
