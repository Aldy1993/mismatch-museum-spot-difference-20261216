// Browser shell: canvas sizing, the animation loop, and wiring input
// intents to the pure rules in state.js. Also exposes a small debug handle
// (window.__museum) so automated play-tests can read the game state.

import { VIEW } from "./catalog.js";
import { newGame, startRun, mark, useHint, tick, moveCursor, nextRoom, remaining } from "./state.js";
import { draw } from "./render.js";
import { panelPoint, stageTransform, toStage, keyIntent } from "./input.js";
import { shotState } from "./shots.js";
import { playSound } from "./audio.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");

const params = new URLSearchParams(location.search);
const preset = params.get("shot") ? shotState(params.get("shot")) : null;
const state = preset || newGame();
let lastFrame = performance.now();
let announced = "";

function announce() {
  if (state.toast && state.toast !== announced) {
    announced = state.toast;
    status.textContent = `${state.toast} ${remaining(state)} differences remain in this room.`;
  }
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener("resize", resize);
resize();

function advance() {
  if (state.screen === "title" || state.screen === "results") {
    startRun(state);
    playSound("click", 1, state.muted);
  } else if (state.screen === "roomClear") {
    nextRoom(state);
    playSound("click", 1, state.muted);
  }
}

function doMark(x, y) {
  const before = state.screen;
  const result = mark(state, x, y, performance.now());
  if (result === "found") {
    playSound(state.screen === "play" ? "found" : "clear", state.combo, state.muted);
  } else if (result === "wrong") {
    playSound(state.screen === "play" ? "wrong" : "timeout", 1, state.muted);
  }
  if (before === "play" && state.screen !== "play") announce();
  return result;
}

canvas.addEventListener("pointerdown", (event) => {
  const point = toStage(canvas, event.clientX, event.clientY);
  if (state.screen !== "play") { advance(); return; }
  const panel = panelPoint(point.x, point.y);
  if (panel) {
    state.cursor = { ...panel };
    doMark(panel.x, panel.y);
  }
});

canvas.addEventListener("pointermove", (event) => {
  if (state.screen !== "play") return;
  const point = toStage(canvas, event.clientX, event.clientY);
  const panel = panelPoint(point.x, point.y);
  if (panel) state.cursor = { ...panel };
});

window.addEventListener("keydown", (event) => {
  const intent = keyIntent(event);
  if (!intent) return;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) {
    event.preventDefault();
  }
  if (intent.kind === "move") {
    if (state.screen === "play" && !state.paused) moveCursor(state, intent.dx, intent.dy);
  } else if (intent.kind === "confirm") {
    if (state.screen === "play" && !state.paused) doMark(state.cursor.x, state.cursor.y);
    else advance();
  } else if (intent.kind === "hint") {
    if (useHint(state, performance.now()) >= 0) playSound("hint", 1, state.muted);
  } else if (intent.kind === "pause") {
    if (state.screen === "play") state.paused = !state.paused;
  } else if (intent.kind === "mute") {
    state.muted = !state.muted;
  } else if (intent.kind === "restart") {
    startRun(state);
  }
});

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!preset) tick(state, dt, now);
  const { scale, ox, oy } = stageTransform(canvas);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#171321";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  draw(ctx, state, now);
  announce();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Play-test handle: read-only snapshots plus the same intents a player has.
window.__museum = {
  snapshot() {
    return {
      screen: state.screen,
      roomIndex: state.roomIndex,
      found: [...state.found],
      remaining: remaining(state),
      score: state.score,
      combo: state.combo,
      mistakes: state.mistakes,
      hintsLeft: state.hintsLeft,
      timeLeft: Math.round(state.timeLeft),
      paused: state.paused,
      toast: state.toast,
      cursor: { ...state.cursor },
    };
  },
  mark: (x, y) => doMark(x, y),
  hint: () => useHint(state, performance.now()),
  advance,
};
