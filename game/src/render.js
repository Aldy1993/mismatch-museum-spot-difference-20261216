// Rendering: a dim museum wall, two gilt frames, and a curator's HUD.
// The paintings themselves live in scenes.js; this file owns everything
// around them — frames, rings, counters, toasts and the title wall.

import { PANEL, VIEW, ROOMS, TOTAL_DIFFS } from "./catalog.js";
import { paintRoom } from "./scenes.js";
import { room, remaining } from "./state.js";

const INK = "#f4ead5";
const DIM = "#b8a888";

function text(ctx, str, x, y, size, fill, align = "center", weight = 700, serif = true) {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px ${serif ? "Georgia, 'Times New Roman', serif" : "Verdana, Geneva, sans-serif"}`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

function frame(ctx, x, y, accent) {
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath(); ctx.roundRect(x - 14, y - 10, PANEL.w + 28, PANEL.h + 30, 14); ctx.fill();
  const g = ctx.createLinearGradient(x, y - 16, x, y + PANEL.h + 16);
  g.addColorStop(0, "#d9a441"); g.addColorStop(0.5, "#8a5a1e"); g.addColorStop(1, "#c99635");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x - 16, y - 16, PANEL.w + 32, PANEL.h + 32, 12); ctx.fill();
  ctx.fillStyle = "#241a2e";
  ctx.fillRect(x - 5, y - 5, PANEL.w + 10, PANEL.h + 10);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 5, y - 5, PANEL.w + 10, PANEL.h + 10);
}

function ringFind(ctx, cx, cy, r, n, accent) {
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  const bx = cx + r * 0.72;
  const by = cy - r * 0.72;
  ctx.fillStyle = accent;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#241a2e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.stroke();
  text(ctx, String(n), bx, by + 1, 15, "#241a2e", "center", 800, false);
}

function drawPanel(ctx, state, x, copy, now) {
  const r = room(state);
  frame(ctx, x, PANEL.top, r.accent);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, PANEL.top, PANEL.w, PANEL.h); ctx.clip();
  paintRoom(ctx, r.id, x, PANEL.top, copy);
  ctx.restore();
  text(ctx, copy ? "THE COPY" : "THE ORIGINAL", x + PANEL.w / 2, PANEL.top - 34, 17, copy ? "#ff8fa3" : "#7fd1c0", "center", 800, false);
  let n = 0;
  r.diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    n += 1;
    ringFind(ctx, x + d.x, PANEL.top + d.y, Math.max(24, d.r - 4), n, r.accent);
  });
  if (state.hintIndex >= 0 && state.screen === "play") {
    const d = r.diffs[state.hintIndex];
    const pulse = 30 + 7 * Math.sin(now / 160);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
    ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.arc(x + d.x, PANEL.top + d.y, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (state.wrongMark && now < state.wrongMark.until) {
    const { x: wx, y: wy } = state.wrongMark;
    ctx.strokeStyle = "#ff4757"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + wx - 14, PANEL.top + wy - 14); ctx.lineTo(x + wx + 14, PANEL.top + wy + 14);
    ctx.moveTo(x + wx + 14, PANEL.top + wy - 14); ctx.lineTo(x + wx - 14, PANEL.top + wy + 14);
    ctx.stroke();
  }
  // Twin crosshair: the keyboard cursor mirrored on both paintings.
  if (state.screen === "play" && !state.paused) {
    const cx = x + state.cursor.x;
    const cy = PANEL.top + state.cursor.y;
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy); ctx.lineTo(cx - 8, cy);
    ctx.moveTo(cx + 8, cy); ctx.lineTo(cx + 22, cy);
    ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy - 8);
    ctx.moveTo(cx, cy + 8); ctx.lineTo(cx, cy + 22);
    ctx.stroke();
  }
}

function hud(ctx, state) {
  const r = room(state);
  text(ctx, "THE MISMATCH MUSEUM", 46, 40, 30, INK, "left", 800);
  text(ctx, r.title, 46, 74, 19, r.accent, "left", 700);
  const left = remaining(state);
  ctx.fillStyle = "#241a2e";
  ctx.beginPath(); ctx.roundRect(486, 16, 308, 76, 14); ctx.fill();
  ctx.strokeStyle = r.accent; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(486, 16, 308, 76, 14); ctx.stroke();
  text(ctx, `${left} TO FIND`, 640, 46, 38, "#ffffff", "center", 800, false);
  r.diffs.forEach((_, i) => {
    ctx.fillStyle = state.found.has(i) ? r.accent : "#574a6e";
    ctx.beginPath(); ctx.arc(640 + (i - (r.diffs.length - 1) / 2) * 24, 78, 7, 0, Math.PI * 2); ctx.fill();
  });
  const secs = Math.max(0, Math.ceil(state.timeLeft));
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  text(ctx, clock, 1234, 40, 34, secs <= 20 && state.screen === "play" ? "#ff4757" : INK, "right", 800, false);
  text(ctx, `SCORE ${state.score}`, 1234, 74, 19, DIM, "right", 700, false);
  text(ctx, `Room ${state.roomIndex + 1} of ${ROOMS.length}`, 640, 112, 16, DIM, "center", 700, false);
}

function footer(ctx, state) {
  const r = room(state);
  ctx.fillStyle = "rgba(20,14,32,0.85)";
  ctx.beginPath(); ctx.roundRect(46, 606, 1188, 92, 14); ctx.fill();
  ctx.strokeStyle = "#574a6e"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(46, 606, 1188, 92, 14); ctx.stroke();
  text(ctx, state.toast || r.motto, 640, 636, 21, INK, "center", 700);
  const combo = state.combo > 1 ? `   ·   COMBO ×${state.combo}` : "";
  text(ctx,
    `Click either painting, or steer the twin crosshair with arrows / WASD and press Enter${combo}`,
    640, 666, 15, DIM, "center", 400, false);
  text(ctx, `Hints ${"●".repeat(state.hintsLeft)}${"○".repeat(3 - state.hintsLeft)}  (H)`, 70, 666, 15, r.accent, "left", 700, false);
  text(ctx, state.paused ? "PAUSED (P)" : state.muted ? "Muted (M)" : "Pause P · Mute M · Restart R",
    1210, 666, 15, DIM, "right", 400, false);
}

function overlay(ctx, title, lines, accent, prompt) {
  ctx.fillStyle = "rgba(16,11,26,0.78)";
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = "#241a2e";
  ctx.beginPath(); ctx.roundRect(340, 150, 600, 420, 20); ctx.fill();
  ctx.strokeStyle = accent; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(340, 150, 600, 420, 20); ctx.stroke();
  text(ctx, title, 640, 222, 40, INK, "center", 800);
  lines.forEach((line, i) => text(ctx, line, 640, 292 + i * 36, 21, DIM, "center", 400, false));
  text(ctx, prompt, 640, 510, 22, accent, "center", 800, false);
}

export function draw(ctx, state, now = 0) {
  const wall = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  wall.addColorStop(0, "#2b2138"); wall.addColorStop(1, "#171321");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = "rgba(255,233,176,0.05)";
  for (let i = 0; i < 7; i++) ctx.fillRect(60 + i * 180, 0, 70, VIEW.h);
  drawPanel(ctx, state, PANEL.leftX, false, now);
  drawPanel(ctx, state, PANEL.rightX, true, now);
  hud(ctx, state);
  footer(ctx, state);
  if (state.screen === "title") {
    overlay(ctx, "THE MISMATCH MUSEUM", [
      "Four rooms. Every painting hangs beside its copy,",
      "and every copy is lying about something small.",
      `${TOTAL_DIFFS} differences in all — ring them before the clock runs out.`,
      "Wrong clicks cost 5 seconds. Hints cost 150 points.",
    ], "#f2b134", "Click or press Enter to enter Room I");
  } else if (state.screen === "roomClear") {
    const r = room(state);
    overlay(ctx, state.timedOut ? "THE LIGHTS DIM…" : "ROOM COMPLETE", [
      state.toast,
      `Found ${state.found.size} of ${r.diffs.length} in ${r.title}.`,
      `Score so far: ${state.score}`,
    ], r.accent, "Click or press Enter for the next room");
  } else if (state.screen === "results") {
    overlay(ctx, "THE TOUR ENDS", [
      state.toast,
      `Rooms cleared: ${state.roomsCleared} of ${ROOMS.length}   ·   Mistakes: ${state.mistakes}`,
      `Best combo: ×${state.bestCombo}   ·   Hints used: ${state.hintsUsed}`,
      `Final score: ${state.score}`,
    ], "#c9a7ff", "Click or press Enter to tour again");
  } else if (state.paused) {
    overlay(ctx, "PAUSED", ["The paintings wait. They are good at that."], "#7fd1c0", "Press P to resume");
  }
}
