# Mini Survival

Gather materials, build your mini base, and defend it from the zombies —
beat every level and its boss, alone or with a team.

## Phase 1 (this build)
- Homepage = Dawud's picture (`public/assets/homepage.jpg`), full-screen,
  with real PLAY, HOW TO PLAY and Settings buttons over the drawn ones.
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
