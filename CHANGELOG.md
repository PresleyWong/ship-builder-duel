# Changelog

All notable changes to Ship Builder Duel are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the game uses [Semantic Versioning](https://semver.org/):

- **Major** (2.0.0): a change that breaks old saves or changes how the game plays at its core.
- **Minor** (1.1.0): new content or features, such as parts, enemies or modes.
- **Patch** (1.0.1): bug fixes and balance tweaks.

## [Unreleased]

### Changed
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

[Unreleased]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/PresleyWong/ship-builder-duel/releases/tag/v1.0.0
[0.2.0]: https://github.com/PresleyWong/ship-builder-duel/commit/4c4f865
[0.1.0]: https://github.com/PresleyWong/ship-builder-duel/commit/8bbb698
