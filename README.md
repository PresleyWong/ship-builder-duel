# Ship Builder Duel

Build a 3D spaceship part by part on a blueprint grid, then duel five AI ships in turn-based space battles.
It is a static site with no build step. It installs as an app (PWA) and plays offline after the first visit.

## Install as an app

- **Android / Chrome / Edge:** open the site and tap **Install app** at the bottom of the page,
  or use the browser menu → _Install app_ / _Add to Home screen_.
- **iPhone / iPad (Safari):** Share button → _Add to Home Screen_.

After one online visit the whole game, including the 3D engine, is cached and runs offline.

## Updating the game

Edit `index.html`, then open `sw.js` and bump `VERSION` (for example `sbd-v1` → `sbd-v2`)
so installed copies fetch the new files. Push to `main`.

## What's inside

| Path                          | What it is                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------ |
| `index.html`                  | The whole game (HTML, CSS and JavaScript)                                                  |
| `vendor/three/`               | Three.js r147 and the add-ons it uses, bundled locally so offline play works (MIT license) |
| `manifest.webmanifest`        | App name, colours and icons for installing                                                 |
| `sw.js`                       | Service worker that caches everything for offline play                                     |
| `icons/`                      | App icons, including a maskable one for Android                                            |
| `.github/workflows/pages.yml` | Deploys the folder to GitHub Pages on every push to `main`                                 |

Progress is saved in the browser's local storage on each device.

The game is original work: no names, art or music from any existing game are used.
