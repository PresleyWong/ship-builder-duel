# Ship Builder Duel

Build a 3D spaceship part by part on a blueprint grid, then duel five AI ships in turn-based space battles.
It is a static site with no build step. It installs as an app (PWA) and plays offline after the first visit.

## Put it on GitHub Pages

1. Create a new **public** repository on GitHub, for example `ship-builder-duel`.
   (Pages on a private repository needs a paid GitHub plan.)
2. Upload everything in this folder to the repository's `main` branch, including the hidden
   `.github` folder and the `.nojekyll` file. Either:
   - **Web:** on the new repo page choose *uploading an existing file*, then drag in the folder contents, or
   - **Command line:**
     ```bash
     git init -b main
     git add .
     git commit -m "Ship Builder Duel"
     git remote add origin https://github.com/YOUR-NAME/ship-builder-duel.git
     git push -u origin main
     ```
3. In the repo go to **Settings → Pages**, and under **Build and deployment → Source** pick **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" run finishes in about a minute.
   The game is then at `https://YOUR-NAME.github.io/ship-builder-duel/`.

Every later push to `main` redeploys automatically.

## Install as an app

- **Android / Chrome / Edge:** open the site and tap **Install app** at the bottom of the page,
  or use the browser menu → *Install app* / *Add to Home screen*.
- **iPhone / iPad (Safari):** Share button → *Add to Home Screen*.

After one online visit the whole game, including the 3D engine, is cached and runs offline.

## Updating the game

Edit `index.html`, then open `sw.js` and bump `VERSION` (for example `sbd-v1` → `sbd-v2`)
so installed copies fetch the new files. Push to `main`.

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | The whole game (HTML, CSS and JavaScript) |
| `vendor/three/` | Three.js r147 and the add-ons it uses, bundled locally so offline play works (MIT license) |
| `manifest.webmanifest` | App name, colours and icons for installing |
| `sw.js` | Service worker that caches everything for offline play |
| `icons/` | App icons, including a maskable one for Android |
| `.github/workflows/pages.yml` | Deploys the folder to GitHub Pages on every push to `main` |

Progress is saved in the browser's local storage on each device.

The game is original work: no names, art or music from any existing game are used.
