# Mini Survival

Gather materials, build your mini base, and defend it from the zombies —
beat every level and its boss, alone or with a team.

## Phase 1 (this build)
- Homepage = Dawud's THREE pictures, full-screen, ROTATING — campsite
  (`public/assets/homepage-campsite.jpg`) → school
  (`public/assets/homepage-school.jpg`) → street
  (`public/assets/homepage.jpg`), changing every 15 seconds and fading
  into the next one like the GTA loading screen. Two stacked layers
  crossfade (~1.5s); the real PLAY, HOW TO PLAY and Settings buttons stay
  in the same spots above the fading pictures. One global wall-clock timer
  runs from page load, so the rotation keeps going behind Settings /
  HOW TO PLAY and while the blank screen is showing.
- PLAY → a blank screen (no gameplay yet — that comes in later phases),
  with a "‹ Menu" button back.
- Settings (gear): working volume slider, Sound on/off, Music on/off, and
  a Test sound button (WebAudio blip at the set volume). Saved in
  localStorage.
- HOW TO PLAY overlay: gather, build, defend, shoot, beat levels, boss at
  the end of every level, team play.
- Asset showcase (`public/assets.html`): the best free top-down 2D sprites
  found for the game, shown big and labelled for Dawud to approve.

## Assets (all free, CC0 unless noted)
- **Kenney Top-down Shooter** — https://kenney.nl/assets/top-down-shooter —
  CC0, 580 sprites. Player (Survivor), zombies (Zombie + tinted variants),
  weapons, ground tiles, walls, trees, crates, barrels, rocks.
- **Kenney Tower Defense Top-Down** — https://kenney.nl/assets/tower-defense-top-down —
  CC0, 300 assets. Turrets and ground tiles.
- **Custom (designed for Mini Survival)** — spike trap, campfire (no free
  pack had them).
- Homepage picture — Dawud's own reference art.

## Tech
Vite 5 + TypeScript + HTML5 Canvas 2D (planned for gameplay). No three.js —
this game is 2D top-down. `npm run build` must pass with zero TS errors.
