# The Great Gobble Getaway

[![Make.fun competition](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)
[![Rank](https://make.fun/badge/turkey-run-game-01/amber-marten-53/turkey-run-game-01/rank.svg)](https://make.fun/c/turkey-run-game-01)
[![Reward](https://make.fun/badge/turkey-run-game-01/amber-marten-53/turkey-run-game-01/reward.svg)](https://make.fun/c/turkey-run-game-01)

A hand-drawn, offline Thanksgiving escape arcade game. Move between three farmyard lanes, evade the farmer and kitchen hazards, and grab corn, lucky feathers, and pie decoys on the sprint to freedom.

## Play

Open the game over the loopback server (local ES modules are restricted by some browsers when loaded directly from `file://`):

```sh
node serve.ts
```

Then visit <http://127.0.0.1:8080>. The server binds only to loopback.

- **↑ / ↓** or **W / S** — change lanes
- **Shift** or **Space** — wing dash
- **Click a lane** — move there
- **Enter** — start or run again

All game code and art are local. The optional `?shot=start`, `?shot=chase`, `?shot=power`, and `?shot=escape` URLs are deterministic render previews used to capture the four individual browser screenshots. The separate contact sheet is a convenience preview; the files in `screenshots/` remain uncomposited browser captures.

## Screenshots

![Contact sheet of the four individual game screenshots](docs/contact-sheet.jpg)

Individual PNG captures, in cover order, are in [`screenshots/`](screenshots/).

## Build the dossier

Node.js 22.18 or later, no dependencies:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Released under the MIT License. See [the Make.fun competition](https://make.fun/c/turkey-run-game-01).
