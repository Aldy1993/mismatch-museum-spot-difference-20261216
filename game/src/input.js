// Input translation: raw mouse/keyboard events become panel-space intents.
// The shell (main.js) decides what each intent does to the game state.

import { PANEL, VIEW } from "./catalog.js";

// Which panel (if any) a canvas point falls in, and where inside it.
export function panelPoint(px, py) {
  for (const x of [PANEL.leftX, PANEL.rightX]) {
    if (px >= x && px <= x + PANEL.w && py >= PANEL.top && py <= PANEL.top + PANEL.h) {
      return { x: px - x, y: py - PANEL.top };
    }
  }
  return null;
}

// Fit the 1280x720 stage into the window while keeping its aspect, and map
// a client point back into stage coordinates.
export function stageTransform(canvas) {
  const scale = Math.min(canvas.width / VIEW.w, canvas.height / VIEW.h);
  return {
    scale,
    ox: (canvas.width - VIEW.w * scale) / 2,
    oy: (canvas.height - VIEW.h * scale) / 2,
  };
}

export function toStage(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const px = (clientX - rect.left) * (canvas.width / rect.width);
  const py = (clientY - rect.top) * (canvas.height / rect.height);
  const { scale, ox, oy } = stageTransform(canvas);
  return { x: (px - ox) / scale, y: (py - oy) / scale };
}

const MOVES = {
  ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18],
  a: [-18, 0], d: [18, 0], w: [0, -18], s: [0, 18],
};

export function keyIntent(event) {
  const key = event.key;
  if (MOVES[key]) return { kind: "move", dx: MOVES[key][0], dy: MOVES[key][1] };
  if (key === "Enter" || key === " ") return { kind: "confirm" };
  const lower = key.toLowerCase();
  if (lower === "h") return { kind: "hint" };
  if (lower === "p") return { kind: "pause" };
  if (lower === "m") return { kind: "mute" };
  if (lower === "r") return { kind: "restart" };
  return null;
}
