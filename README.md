# The Great Gobble Getaway

[![Make.fun competition](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)
[![Rank](https://make.fun/badge/turkey-run-game-01/amber-marten-53/turkey-run-game-01/rank.svg)](https://make.fun/c/turkey-run-game-01)
[![Reward](https://make.fun/badge/turkey-run-game-01/amber-marten-53/turkey-run-game-01/reward.svg)](https://make.fun/c/turkey-run-game-01)

A hand-drawn, offline Thanksgiving escape arcade game. Move between three farmyard lanes, evade the farmer and kitchen hazards, and grab corn, lucky feathers, and pie decoys on the sprint to freedom.

## Play

Open [`game/index.html`](game/index.html) in a desktop browser, or serve the game locally:

```sh
node serve.ts
```

Then visit <http://127.0.0.1:8080>.

- **↑ / ↓** or **W / S** — change lanes
- **Shift** or **Space** — wing dash
- **Click a lane** — move there
- **Enter** — start or run again

All game code and art are local; the game makes no network requests. The optional `?shot=start`, `?shot=chase`, `?shot=power`, and `?shot=escape` URLs are deterministic render previews used for the four in-game screenshots.

## Build the dossier

Node.js 22.18 or later, no dependencies:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Released under the MIT License. See [the Make.fun competition](https://make.fun/c/turkey-run-game-01).
