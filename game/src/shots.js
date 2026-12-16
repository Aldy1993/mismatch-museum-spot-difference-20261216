// Screenshot presets, reached with ?shot=<name>. Each one parks the game in
// a real mid-play moment — rings on found differences, several still hidden,
// the counter mid-count — so the dossier shots show the actual game.

import { newGame } from "./state.js";

const PRESETS = {
  // Cover: the Moon Market, six lies ringed, five still hiding.
  cover: { roomIndex: 3, found: [0, 2, 4, 5, 7, 9], score: 1875, combo: 4, timeLeft: 132, hintsLeft: 2,
    toast: "Found: the price board changed its number  (+175)", cursor: { x: 452, y: 252 } },
  observatory: { roomIndex: 0, found: [0, 3, 4], score: 375, combo: 3, timeLeft: 104, hintsLeft: 3,
    toast: "Found: the cactus lost its flower  (+150)", cursor: { x: 462, y: 300 } },
  bakery: { roomIndex: 1, found: [0, 2, 3, 6], score: 925, combo: 2, timeLeft: 118, hintsLeft: 2,
    toast: "Found: the chef's hat lost its stripe  (+125)", cursor: { x: 330, y: 226 } },
  cablecar: { roomIndex: 2, found: [1, 2, 4, 7], score: 1425, combo: 4, timeLeft: 96, hintsLeft: 3,
    toast: "Found: the sled changed runner colour  (+175)", cursor: { x: 486, y: 292 } },
};

export function shotState(name) {
  const preset = PRESETS[name];
  if (!preset) return null;
  const state = newGame();
  state.screen = "play";
  state.roomIndex = preset.roomIndex;
  state.found = new Set(preset.found);
  state.score = preset.score;
  state.combo = preset.combo;
  state.bestCombo = preset.combo;
  state.timeLeft = preset.timeLeft;
  state.hintsLeft = preset.hintsLeft;
  state.toast = preset.toast;
  state.cursor = { ...preset.cursor };
  state.roomsCleared = preset.roomIndex;
  return state;
}

export const SHOT_NAMES = Object.keys(PRESETS);
