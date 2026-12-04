# Changelog

All notable changes to Ship Builder Duel are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the game uses [Semantic Versioning](https://semver.org/):

- **Major** (2.0.0): a change that breaks old saves or changes how the game plays at its core.
- **Minor** (1.1.0): new content or features, such as parts, enemies or modes.
- **Patch** (1.0.1): bug fixes and balance tweaks.

## [Unreleased]

## [1.2.0] - 2026-12-04

### Added
- **Ship paint:** tap **Paint** in the corner of the dry dock's 3D view to pick one of eight colour schemes
  (Standard, Arctic, Cobalt, Jade, Violet, Stealth, Gold, Sand). It repaints your ship live, carries into battle,
  and is remembered on the device, even after starting a new game. Enemy ships keep their own colours.
- **Expand** button next to Paint in the dry dock: shows your ship full screen to admire or paint it. Tap Close to go back.

### Changed
- **One game mode.** The separate campaign is gone: every run now starts with the five hand-built
  contacts as **training waves 1 to 5**, then carries on into generated systems, bosses and the black market.
  Clearing wave 5 shows "Sector cleared". The campaign / endless switch is removed and "Start a new campaign"
  is now "Start a new run".
- **Saves upgrade automatically** (save format v2): a campaign in progress becomes a run at the same wave with
  its ship and credits, plus points for the contacts already beaten. If you also had a parked endless run, the
  one that was further along is kept.
- **Full-screen battles on phones:** the 3D scene fills the whole screen, with health bars over the top and the
  Fire / Evade / Repair / Retreat buttons in one row over the bottom. The camera keeps both ships in the open space
  between them. The aim plans are behind a **Plans** button (tapping the enemy ship still aims), the battle log shows
  the latest line and expands when tapped, and a Sound button is available mid-battle.
- On phones the dry dock's 3D view now runs edge to edge.

### Fixed
- Phone parts strip: long card descriptions (such as Upgrade and Scrap) wrap inside
  the card instead of running past its edge.

## [1.1.0] - 2026-12-04

### Changed
- **Phone layout:** the dry dock no longer needs scrolling to build.
  - The parts rack sits directly under the blueprint as a swipeable strip, so you can pick a part and place it on one screen.
  - Undo, Strip hull, Repair and Launch stay docked at the bottom of the screen.
  - The 3D preview is shorter, and the build tips fold into a "How to build" toggle that stays closed once you close it.
- **Phone battles:** the 3D scene shrinks to fit the screen, so the aim plans and the Fire / Evade / Repair / Retreat
  buttons are visible without scrolling, even on small phones. The title is hidden during battle to save space.
- The "new version is ready" banner now appears at the top of the screen so it never covers buttons.
- Split the docs: `README.md` is now for players (how to play, installing, updates, saves),
  and the new `DEVELOPMENT.md` covers running locally, deploying and releasing.

## [1.0.0] - 2026-12-04

First tagged release.

### Added
- Version number shown in the footer, read from a single `version.js` file.
- About screen with version, credits and license.
- "A new version is ready" banner: installed copies now wait for the player to tap Reload
  instead of switching code in the middle of a game.
- Confirmation before "Start a new campaign" wipes the campaign or ends an endless run.
- Save files now carry a format version (`v: 1`) so future updates can migrate them.
  Older saves load as before.
- `LICENSE` (MIT), `CHANGELOG.md` and `.gitignore`.

### Changed
- The service worker cache name now comes from `version.js` (`sbd-1.0.0`) instead of a
  hand-edited `sbd-vN` string.
- README rewritten for deploying from a branch on GitHub Pages and for the release process.

### Removed
- Leftover `index.html.orig` backup file.
- Development-only preview hooks from the game script.

## [0.2.0] - 2026-12-04

### Added
- Endless mode after clearing the campaign: a new system every wave, tougher ships and a boss
  every 10th wave, with score and best-run tracking.
- Stardust lab with permanent upgrades between endless runs.
- Part upgrades (Mk levels), black market traders with special parts, hull expansion to 9 x 7,
  paid dock repairs, post-battle salvage picks and pilot perks every ten waves.
- Switch between campaign and endless mode without losing either save.

### Removed
- GitHub Actions Pages workflow.

## [0.1.0] - 2026-12-03

### Added
- First playable version: build a 3D ship part by part on a blueprint grid, then fight five
  AI contacts in turn-based battles.
- Synthesized sound effects with a mute toggle.
- Installable PWA with offline play, app icons and a service worker cache.
- Three.js r147 bundled locally.

[Unreleased]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/PresleyWong/ship-builder-duel/releases/tag/v1.0.0
[0.2.0]: https://github.com/PresleyWong/ship-builder-duel/commit/4c4f865
[0.1.0]: https://github.com/PresleyWong/ship-builder-duel/commit/8bbb698
