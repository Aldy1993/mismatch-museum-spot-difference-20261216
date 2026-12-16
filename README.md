# mismatch-museum-spot-difference-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Aldy1993/mismatch-museum-spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Aldy1993/mismatch-museum-spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Mismatch Museum** — a spot-the-difference game in four museum rooms.
Every painting hangs beside its copy, and every copy is lying about something
small: a desert observatory whose moon changed phase, a bakery forty fathoms
down, an alpine cable station, and a market on the Moon. 35 differences in
all (7 / 8 / 9 / 11 per room), rising difficulty, a clock per room, combo
scoring, wrong clicks that cost 5 seconds, three curator hints per room, and
a final rank from Casual Glancer to Chief Curator of Lies.

All art and sound are drawn and synthesized in code — no assets, no network.
Click either painting, or steer the twin crosshair with arrows / WASD and
press Enter. H for a hint, P to pause, M to mute, R to restart.

## Run it

```sh
node serve.ts        # then open http://localhost:8077/
node main.ts         # hand the entry in: writes game/, screenshots/, dossier.json to /output
```

Source layout: `game/src/catalog.js` (the rooms and their differences),
`scenes.js` (the four paintings), `state.js` (pure rules), `render.js`
(the museum wall and HUD), `input.js`, `audio.js`, `shots.js`, `main.js`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2zfbgsbw&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
