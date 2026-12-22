# Changelog

All notable changes to Ship Builder Duel are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the game uses [Semantic Versioning](https://semver.org/):

- **Major** (2.0.0): a change that breaks old saves or changes how the game plays at its core.
- **Minor** (1.1.0): new content or features, such as parts, enemies or modes.
- **Patch** (1.0.1): bug fixes and balance tweaks.

## [Unreleased]

### Fixed
- **Updates no longer mix in old files:** if you played shortly before a new release, the update could save the previous
  version's files for offline play. It now always downloads fresh ones.

## [1.6.0] - 2026-12-22

### Added
- **Play with just the keyboard:** star map systems can now be picked with Tab and Enter. On the blueprint, arrow keys move
  between squares and Enter uses the selected part. In battle, Tab goes straight to the enemy parts you can aim at.
- **Enemies can surrender:** an enemy that goes two turns in a row with no working weapons gives up, and you get the full reward.
  Before, a fight where both ships had lost their guns could only end in a retreat, which ended your run.
- **Are you sure?** Retreat, New run on the title screen and "Abandon this run and start over" now ask before ending your run.
- **Screen reader support:** blueprint squares give their position and state, star map systems say where they lead, selected parts
  and tabs are announced, and battle results are read out as they happen.

### Fixed
- **Colour-blind mode:** tiered parts on the 3D ships use the colour-blind colours again. "In cargo" and unaffordable prices are
  brighter, and the tier letters (R, E, L) have a dark backing so they stand out from the frame.
- **Phones held sideways:** the full-screen battle now works in landscape, so Fire is always on screen (it used to be below it).
  In the dry dock the ship and blueprint sit side by side, so the 3D view no longer fills the screen and blocks scrolling.
- The phone tutorial now explains aiming when a battle starts, instead of going quiet.
- Keyboard focus no longer jumps back to the top of the page after you place a part, aim, buy something or finish a turn.
- Dialogs and the title screen keep keyboard focus inside them and hand it back when they close.
- Scrapping a damaged part and building it again no longer repairs it for free. The refund is now reduced by what the dock would
  charge to repair the part, and the Scrap preview shows what you will get.
- Strip hull no longer loses the Mk upgrades of Rare, Epic and Legendary parts.
- Shortcuts no longer work behind the Sell dialog (pressing L used to start a fight), and Esc now closes it and the Settings menu.

### Changed
- **Smarter enemies:** enemy ships now sometimes aim for the weakest route to your cockpit instead of a random part.
  The first fights never do it, and it happens more often the deeper you get, so wall your cockpit in.
- **Tougher contacts on the star map:** ordinary and elite enemies have about 50% more parts to build with,
  and generated ships no longer start a fight with their cockpit exposed.
- **Endless waves start harder:** the first waves are now about as strong as wave 10 used to be, and rejoin the old curve at wave 30.
- **Warden Frigate:** 15% less hull and 10% less weapon damage, to balance its better aim.
- **Easier to read:** locked pilot skills, prices you can't afford and greyed-out buttons are now readable instead of faded.
  Boss, captain and count badges use dark text on their bright colours.
- **Battles fit the window on laptops and desktops:** Fire is always on screen, with no scrolling. Your plan sits under your ship,
  the enemy plan under theirs, and the buttons and battle log in between. In short windows the ships stay clear of the health bars.
- **Easier building on phones:** the parts rack is now a tray you swipe, right under the blueprint, instead of a long list far down
  the page. It stays the same height however much cargo you collect, and a button jumps to your cargo. Pilot skills fold away.
- **Bigger touch targets on phones:** blueprint squares, star map systems, the enemy plan, and small buttons and menus.
- **Battle bars on phones** are labelled Hull, Shield and Evasion.
- On tablets held upright, the parts rack also sits right under the blueprint.
- **Shorter tiered tech list:** big ships no longer print every tiered part one by one. The dry dock shows one row of counts
  (such as 7 Legendary, 12 Epic, 9 Rare) that opens into a grouped list when tapped, and the battle log uses the same counts.
- **New ship models:** ships now have an angular armoured hull that follows your blueprint, with a raised plate for every part,
  a lit service belt, swept wings, tail fins and proper engine nozzles. Every part has a new, more detailed model,
  and enemy ships get forward-swept wings and a blunt prow so they are easy to tell apart.
- **Full ships no longer look like a slab:** the more a blueprint is filled in, the more the 3D hull tapers towards the bow,
  with a longer nose and bigger wings. The blueprint grid and all stats are unchanged.
- **Rail drivers stay on the hull:** long rails on the outer rows no longer stick out past the nose.
- **Better 3D rendering:** ships cast shadows, edges are smooth, and bright metal no longer washes out to white.
  Medium uses lighter settings, and Low turns shadows and edge smoothing off.
- **Paint jobs show their true colour:** hulls now match the swatch in the lab instead of looking paler.
  Decals run along the flanks, nose, wings and fins.
- **Rare tech looks the part:** the floating gem and halo are gone. Rare parts now have blue metal and trim, Epic parts purple,
  and Legendary parts are black and gold with a slow pulse of light.
- **New app icons and share image:** they now show the redesigned ships.

## [1.5.0] - 2026-12-10

### Removed
- **Special parts:** the Phase cloak, Reactive hull, Drone bay and Nova lance are gone. Every part is now
  Common, Rare, Epic or Legendary. Events, elite and boss loot, trading posts, black markets and the
  Prototype crate now give Rare or Epic tiered parts instead. Old saves turn any special on your ship or
  in cargo into a random tiered part of the same rarity (Rare for cloak and reactive hull, Epic for drone
  bay and nova lance), and hangar designs drop those squares.

### Changed
- The **Exotic tech** achievement now asks you to launch with an Epic or Legendary part.
- When an enemy evades because it cannot fire, the battle log now says why
  (weapons recharging, out of missiles, or no working weapons).

## [1.4.0] - 2026-12-09

### Added
- **Sell rare tech:** pick a Rare, Epic or Legendary part in your cargo and tap **Sell one** under its description
  to get 40% of its base trader price in credits. Epic and Legendary sales ask you to confirm first,
  and Undo brings a sold part back. To sell a part that is on your ship, scrap it back to cargo first.

### Changed
- **Rare tech keeps its upgrades:** scrapping an upgraded Rare, Epic or Legendary part now returns it to cargo with its
  Mk level (shown as, for example, "Gauss cannon Mk III"), and installing it again restores the upgrade.
  Selling an upgraded part also pays back a quarter of what its upgrades cost. Parts already in cargo count as Mk I.
- **Full-screen battles on phones are back** (as in 1.2.0): the 3D scene fills the screen and the title bar hides.
  Health bars sit over the top, and Fire / Evade / Repair / Retreat plus your active skills stay along the bottom with
  no scrolling. The aim plans are behind a **Plans** button, the battle log shows its latest line and opens when tapped,
  and a Sound button is available mid-battle. Ship AI callouts and Codex and achievement toasts move clear of the health bars.
- **Enemy volleys are easier to follow:** after every enemy turn the battle log adds one highlighted line, such as
  "Enemy volley: 5/7 hit, 34 damage." On phones it is the line the one-line log shows. Enemy firepower is unchanged.
- **Aim on the 3D ship:** tapping a part of the enemy's 3D model now shows a pulsing target marker on it, with a label
  giving the part, its health and your best hit chance. Taps are more forgiving on phones, tapping a buried part explains
  which exposed part you are aiming at instead, and tapping empty space clears the aim. On desktop, hovering shows which
  part a click would pick. The Plans view still works and stays in sync.

## [1.3.0] - 2026-12-08

A large content and polish update. The game was rebuilt on a newer version of the design, so a few
1.2.0 features are gone (see **Removed**).

### Added
- **Title screen, story and tutorial:** a loading screen with tips, a 3D flyby title screen with Continue and New run,
  a short skippable intro story set in the Lantern Reach, and one-time tips that teach the dry dock and battles.
- **Star map:** each run starts on a branching map of fights, elites, events and shops, ending at the Iron Concord armada
  and the Warden Frigate, then carries on into endless waves. Losing or retreating ends the run, with a Run over screen.
- **Space hazards:** asteroids, ion storms, solar flares and nebulae, plus subsystem damage (thrusters, reactor, cockpit, missile racks).
- **Part tiers:** Rare, Epic and Legendary parts from drops and the black market. The black market can be rerolled for credits.
- **Pilot skill tree** with skill points earned on milestone waves and bosses, and active skills on keys 1 to 3.
- **Factions and rival captains:** four factions, named enemy captains with portraits and taunts, boss intro cards,
  and enemy captain skills that grow stronger deeper into a run.
- **Codex** with world, faction, system, captain, part, hazard and captain skill entries that unlock as you play.
- **Achievements** (44), lifetime stats, run history and a **ship hangar** that saves up to 12 blueprints.
- **Settings:** graphics quality, separate volume sliders, colour-blind mode, key rebinding, replay tutorial or intro.
- **Cosmetics:** paint jobs, decals and engine trails bought with stardust in the Stardust lab.
- **Game feel:** sci-fi HUD, hit-stop, camera shake, styled damage numbers, slow-motion kill cam, a Ship AI announcer
  (optional voice) and adaptive music for the dock, battles, bosses and the armada.

### Changed
- Balance pass: tier limits removed, skill points are rarer, and deep endless waves were retuned.
- Faster loading and smoother frame rates on phones.

### Removed
- The **About** screen and the version number in the footer.
- The **"A new version is ready"** banner. Installed copies now pick up updates the next time the game is opened.
- The 1.2.0 **paint picker** (eight schemes). Paint is now a Stardust lab cosmetic, and the old choice is not carried over.
- The dry dock **Expand** view.
- **Training waves 1 to 5** and "Sector cleared": runs now start on the star map.
- Save format v2 and its automatic upgrade code (`SAVE_V`, `migrate()`). The run save key is still `sbd1`.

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

[Unreleased]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.6.0...HEAD
[1.6.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/PresleyWong/ship-builder-duel/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/PresleyWong/ship-builder-duel/releases/tag/v1.0.0
[0.2.0]: https://github.com/PresleyWong/ship-builder-duel/commit/4c4f865
[0.1.0]: https://github.com/PresleyWong/ship-builder-duel/commit/8bbb698
