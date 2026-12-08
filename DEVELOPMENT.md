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
| `version.js`           | Release number record (not loaded by the game since 1.3.0)                                 |
| `sw.js`                | Service worker that caches everything for offline play. `VERSION` is the cache name         |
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
| `sbdCos`             | Owned and chosen cosmetics (paint, decal, engine trail)               |
| `sbdAch`, `sbdStats` | Achievements, lifetime stats and run history                          |
| `sbdBP`              | Ship hangar blueprints                                                |
| `sbdCodex`           | Unlocked Codex entries                                                |
| `sbdGfx`, `sbdVol`, `sbdCB`, `sbdKeys` | Graphics, volume, colour-blind mode and key bindings |
| `sbdMute`, `sbdMus`, `sbdVoice` | Sound, music and Ship AI voice toggles                     |
| `sbdIntro`, `sbdTut` | Set once the intro story and tutorial have been seen                  |

`norm()` in `index.html` loads and cleans up the run save. There is no save format version since 1.3.0,
so if you change the shape of `sbd1`, make `norm()` handle the old shape too.

## Release an update

1. Make your changes, and note them under **Unreleased** in `CHANGELOG.md` as you go.
2. Bump `VERSION` in `sw.js` (for example `sbd-v18` to `sbd-v19`). This renames the offline cache,
   which is how installed copies find out about the update.
3. Pick the new release number using [semantic versioning](https://semver.org/):
   patch (`1.3.1`) for fixes, minor (`1.4.0`) for new content, major (`2.0.0`) for changes that break saves.
   Set it in `version.js`, move the **Unreleased** notes into a new section in `CHANGELOG.md` with today's date,
   and add its compare link at the bottom.
4. If you changed the shape of the saved game, make `norm()` in `index.html` handle older saves.
5. If you added a file the game needs offline, add it to `PRECACHE` in `sw.js`.
6. Commit, tag and push:
   ```bash
   git add -A
   git commit -m "Release v1.3.0"
   git tag -a v1.3.0 -m "v1.3.0"
   git push origin main --follow-tags
   ```
7. Optionally create a GitHub Release from the tag and paste in that version's changelog notes.

Installed copies download the new files in the background and switch to them the next time the game is opened.
