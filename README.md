# spot-hunt

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zzgtylor/spot-hunt/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zzgtylor/spot-hunt/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Spot Hunt · 找不同大冒险** — a spot-the-difference game with four hand-drawn
procedural canvas scenes. Every scene is painted from code (no image assets, no
libraries, zero network requests): both panels render from one painter, and the
right panel applies exactly 7 mutations. Find them all, fast, with combo scoring,
hints, a timer, star ratings and saved best results.

## How to play

- Click a difference on **either** panel. A correct find bursts into particles
  and rings both panels; a miss shakes the panel, costs 30 points and adds
  **+5 seconds**.
- Chain finds within 9 seconds to build a **combo** (100 + 25 per combo step).
- **💡 Hint** (3 per level, −50 points) pulses a gold ring around one
  remaining difference. Pause, restart and a sound toggle live in the HUD.
- Keyboard: arrow keys move the crosshair, `Tab` switches panel, `Space`
  confirms, `H` hint, `P` pause, `R` restart, `M` mute, `Esc` level map.
- Finish to earn 1–3 stars (speed + accuracy) and a time bonus; stars and best
  time/score per level persist in `localStorage`.

## Levels

| # | Level | Scene | The 7 differences mix |
|---|-------|-------|-----------------------|
| 1 | 雨后老街 Rainy Old Street | Neon signs, lanterns, wet cobblestones | lantern colour, missing bird, sign text, flag direction, clock size, added cone, bicycle colour |
| 2 | 太空站 Orbital Station | Nebula, ringed planet, docked shuttle | planet size, missing drone, dark porthole, hull call-sign, solar-panel tilt, suit colour, alien plant |
| 3 | 秋日农场 Autumn Farm | Red barn, windmill, harvest fields | added kite, windmill angle, barn sign, blanket pattern, scarecrow shirt, tractor colour, hay-bale size |
| 4 | 深海沉船 Sunken Wreck | Treasure, octopus, a century-old wreck | turtle size, missing mast lantern, added jellyfish, hull number, compass needle, missing starfish, octopus colour |

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# or any static server over game/, e.g. python3 -m http.server -d game
```

The game is the static `game/` folder (`index.html` entry, ES modules under
`game/js/` split into `scenes/`, `engine/`, `ui/` and `audio/`). It runs fully
offline. `main.ts` packages `game/` + `screenshots/` into the make.fun dossier.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
