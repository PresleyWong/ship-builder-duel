# Ship Builder Duel

Build a 3D spaceship part by part on a blueprint grid, then duel five AI ships in turn-based space battles.
Clear the campaign to unlock endless mode, with bosses, a black market and permanent upgrades.

It is a static site with no build step. It installs as an app (PWA) and plays offline after the first visit.

**Current version:** see [`version.js`](version.js) · **What changed:** [CHANGELOG.md](CHANGELOG.md)

## Play it locally

Service workers need a web server, so opening `index.html` straight from disk won't work fully. From this folder run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Put it on GitHub Pages

1. Push this folder to the `main` branch of a **public** GitHub repository.
   (Pages on a private repository needs a paid GitHub plan.)
2. In the repo go to **Settings → Pages**. Under **Build and deployment → Source** pick
   **Deploy from a branch**, then choose `main` and `/ (root)`, and save.
3. After about a minute the game is at `https://YOUR-NAME.github.io/ship-builder-duel/`.

Every later push to `main` redeploys automatically. The `.nojekyll` file makes Pages serve the files as they are.

## Install as an app

- **Android / Chrome / Edge:** open the site and tap **Install app** at the bottom of the page,
  or use the browser menu → *Install app* / *Add to Home screen*.
- **iPhone / iPad (Safari):** Share button → *Add to Home Screen*.

After one online visit the whole game, including the 3D engine, is cached and runs offline.

## Releasing an update

1. Make your changes.
2. Bump `SBD_VERSION` in `version.js` using [semantic versioning](https://semver.org/):
   patch (`1.0.1`) for fixes, minor (`1.1.0`) for new content, major (`2.0.0`) for changes that break saves.
   This also renames the offline cache, which is how installed copies find out about the update.
3. Move the notes under **Unreleased** in `CHANGELOG.md` into a new section for that version, with today's date.
4. If you changed the shape of the saved game, bump `SAVE_V` in `index.html` and add a step to `migrate()`.
5. If you added a file the game needs offline, add it to `PRECACHE` in `sw.js`.
6. Commit, tag and push:
   ```bash
   git commit -am "Release v1.1.0"
   git tag -a v1.1.0 -m "v1.1.0"
   git push origin main --tags
   ```
7. Optionally create a GitHub Release from the tag, pasting that version's changelog notes.

Players with the game open see a "A new version is ready" banner and pick when to reload.

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | The whole game (HTML, CSS and JavaScript) |
| `version.js` | The game version, shared by the page and the service worker |
| `sw.js` | Service worker that caches everything for offline play |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `icons/` | App icons, including a maskable one for Android |
| `vendor/three/` | Three.js r147 and the add-ons it uses, bundled locally so offline play works (MIT license) |
| `CHANGELOG.md` | Version history |
| `LICENSE` | MIT license for the game code |

Progress is saved in the browser's local storage on each device.

## License and credits

The game code is released under the [MIT License](LICENSE).
It uses [three.js](https://threejs.org/) (MIT) and the Barlow and Saira Condensed fonts (SIL Open Font License).
All sound is synthesized in the browser.

The game is original work: no names, art or music from any existing game are used.
