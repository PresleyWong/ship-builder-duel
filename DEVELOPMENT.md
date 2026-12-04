# Developing Ship Builder Duel

Notes for working on the game, deploying it and releasing updates.
For what the game is and how to play it, see the [README](README.md).

The game is a static site with no build step: plain HTML, CSS and JavaScript, plus a bundled copy of Three.js.

## Run it locally

Service workers need a web server, so opening `index.html` straight from disk won't work fully. From the project folder run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The service worker caches files aggressively. While developing, use a private window, or in DevTools go to
**Application → Service workers** and tick **Update on reload** (or **Bypass for network**).

## Project layout

| Path                   | What it is                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `index.html`           | The whole game (HTML, CSS and JavaScript)                                                  |
| `version.js`           | The game version, shared by the page and the service worker                                |
| `sw.js`                | Service worker that caches everything for offline play and handles updates                 |
| `manifest.webmanifest` | App name, colours and icons for installing                                                 |
| `icons/`               | App icons, including a maskable one for Android                                            |
| `vendor/three/`        | Three.js r147 and the add-ons it uses, bundled locally so offline play works (MIT license) |
| `.nojekyll`            | Tells GitHub Pages to serve the files as they are                                          |
| `CHANGELOG.md`         | Version history                                                                            |
| `LICENSE`              | MIT license for the game code                                                              |

### Saved data

Progress lives in the browser's `localStorage`:

| Key                  | Contents                                                              |
| -------------------- | --------------------------------------------------------------------- |
| `sbd1`               | The current run                                                       |
| `sbdBest`            | Best wave and score                                                   |
| `sbdMeta`            | Stardust balance and Stardust lab upgrades (kept across runs)         |
| `sbdMute`            | Sound on or off                                                       |
| `sbdPaint`           | Chosen ship paint scheme (index into `PAINTS` in `index.html`)        |
| `sbdSeenHint`        | Set once the player closes the "How to build" tips on a phone         |

Saved games carry a format version (`v`). `SAVE_V` and `migrate()` in `index.html` handle upgrading older saves.
Version 2 merged the old campaign into the run: a campaign save becomes a run at the same wave, and the
old `sbdCamp` / `sbdRun` keys (a parked second game) are folded in on load, keeping whichever was further along.

Waves 1 to 5 use the hand-built ships in `FOES` (via `trainFoe()`); later waves come from `genFoe()`.

## Release an update

1. Make your changes, and note them under **Unreleased** in `CHANGELOG.md` as you go.
2. Bump `SBD_VERSION` in `version.js` using [semantic versioning](https://semver.org/):
   patch (`1.0.1`) for fixes, minor (`1.1.0`) for new content, major (`2.0.0`) for changes that break saves.
   This also renames the offline cache, which is how installed copies find out about the update.
3. In `CHANGELOG.md`, move the **Unreleased** notes into a new section for that version with today's date,
   and add its compare link at the bottom.
4. If you changed the shape of the saved game, bump `SAVE_V` in `index.html` and add a step to `migrate()`.
5. If you added a file the game needs offline, add it to `PRECACHE` in `sw.js`.
6. Commit, tag and push:
   ```bash
   git commit -am "Release v1.1.0"
   git tag -a v1.1.0 -m "v1.1.0"
   git push origin main --follow-tags
   ```
7. Optionally create a GitHub Release from the tag and paste in that version's changelog notes.

Players who have the game open see an "A new version is ready" banner and choose when to reload.
