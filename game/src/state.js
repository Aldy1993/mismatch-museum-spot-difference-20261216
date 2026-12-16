// Pure game rules for The Mismatch Museum. No canvas, no DOM, no timers:
// the browser shell feeds it clicks and clock ticks, and the test suite
// drives the very same functions headlessly.

import { ROOMS, TOTAL_DIFFS } from "./catalog.js";

export function newGame() {
  return {
    screen: "title", // title | play | roomClear | results
    roomIndex: 0,
    found: new Set(),
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    timeLeft: ROOMS[0].seconds,
    paused: false,
    muted: false,
    toast: "",
    toastAt: 0,
    hintIndex: -1,
    hintUntil: 0,
    wrongMark: null,
    cursor: { x: 280, y: 215 },
    roomsCleared: 0,
    timedOut: false,
    elapsed: 0,
  };
}

export function room(state) {
  return ROOMS[state.roomIndex];
}

export function remaining(state) {
  return room(state).diffs.length - state.found.size;
}

export function startRun(state) {
  const fresh = newGame();
  fresh.muted = state.muted;
  Object.assign(state, fresh);
  state.screen = "play";
  state.toast = `${room(state).title} — find ${room(state).diffs.length} differences`;
  return state;
}

function enterRoom(state, index) {
  state.roomIndex = index;
  state.found = new Set();
  state.hintsLeft = 3;
  state.hintIndex = -1;
  state.wrongMark = null;
  state.combo = 0;
  state.timeLeft = room(state).seconds;
  state.timedOut = false;
  state.screen = "play";
  state.toast = `${room(state).title} — ${room(state).motto}`;
}

// A click in panel space. Returns what happened so the shell can play sounds.
export function mark(state, x, y, now = 0) {
  if (state.screen !== "play" || state.paused) return "ignored";
  const diffs = room(state).diffs;
  let nearest = -1;
  let nearestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < nearestDist) { nearestDist = dist; nearest = i; }
  });
  const hit = nearest >= 0 && nearestDist <= diffs[nearest].r;
  if (hit && state.found.has(nearest)) {
    state.toast = "Already ringed — keep looking.";
    state.toastAt = now;
    return "already";
  }
  if (hit) {
    state.found.add(nearest);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + 25 * (state.combo - 1);
    state.score += points;
    if (state.hintIndex === nearest) state.hintIndex = -1;
    state.toast = `Found: ${diffs[nearest].label}  (+${points})`;
    state.toastAt = now;
    if (remaining(state) === 0) finishRoom(state, false);
    return "found";
  }
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongMark = { x, y, until: now + 700 };
  state.toast = "Nothing differs there. −5 seconds.";
  state.toastAt = now;
  if (state.timeLeft <= 0) finishRoom(state, true);
  return "wrong";
}

function finishRoom(state, timedOut) {
  state.timedOut = timedOut;
  if (!timedOut) {
    state.roomsCleared += 1;
    const bonus = Math.round(state.timeLeft) * 2;
    state.score += bonus;
    state.toast = `Room complete. Time bonus +${bonus}.`;
  } else {
    state.toast = `${remaining(state)} difference${remaining(state) === 1 ? "" : "s"} stayed hidden.`;
  }
  state.screen = state.roomIndex === ROOMS.length - 1 ? "results" : "roomClear";
}

export function nextRoom(state) {
  if (state.screen !== "roomClear") return false;
  enterRoom(state, state.roomIndex + 1);
  return true;
}

export function useHint(state, now = 0) {
  if (state.screen !== "play" || state.paused || state.hintsLeft <= 0) return -1;
  const unfound = room(state).diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return -1;
  // Deterministic choice: the unfound difference nearest the cursor, so a
  // hint always helps where the player is already looking.
  let pick = unfound[0];
  let best = Infinity;
  for (const i of unfound) {
    const d = room(state).diffs[i];
    const dist = Math.hypot(d.x - state.cursor.x, d.y - state.cursor.y);
    if (dist < best) { best = dist; pick = i; }
  }
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintIndex = pick;
  state.hintUntil = now + 2600;
  state.score = Math.max(0, state.score - 150);
  state.toast = `The curator circles one spot for you. (−150)`;
  state.toastAt = now;
  return pick;
}

export function tick(state, dtSeconds, now = 0) {
  if (state.screen !== "play" || state.paused) return;
  state.elapsed += dtSeconds;
  state.timeLeft -= dtSeconds;
  if (state.hintIndex >= 0 && now > state.hintUntil) state.hintIndex = -1;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    finishRoom(state, true);
  }
}

export function moveCursor(state, dx, dy) {
  state.cursor.x = Math.min(552, Math.max(8, state.cursor.x + dx));
  state.cursor.y = Math.min(422, Math.max(8, state.cursor.y + dy));
  return state.cursor;
}

export function rankFor(state) {
  const foundTotal = state.roomsCleared === ROOMS.length ? TOTAL_DIFFS : null;
  if (state.roomsCleared === ROOMS.length && state.mistakes <= 3 && state.hintsUsed === 0) {
    return "Chief Curator of Lies";
  }
  if (state.roomsCleared === ROOMS.length) return "Senior Mismatch Hunter";
  if (state.roomsCleared >= 3) return "Gallery Detective";
  if (state.roomsCleared >= 2) return "Careful Visitor";
  if (foundTotal === 0) return "Tourist";
  return "Casual Glancer";
}

export { ROOMS, TOTAL_DIFFS };
