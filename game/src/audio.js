// Tiny synthesized sound kit: no audio files, everything is oscillators.
// The context is created lazily on the first user gesture, as browsers ask.

let ctx = null;
let master = null;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 1) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  env.gain.setValueAtTime(0, at);
  env.gain.linearRampToValueAtTime(gain, at + 0.015);
  env.gain.exponentialRampToValueAtTime(0.001, at + dur);
  osc.connect(env).connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

export function playSound(kind, combo = 1, muted = false) {
  if (muted) return;
  if (!ensure()) return;
  if (ctx.state === "suspended") ctx.resume();
  const t = ctx.currentTime;
  if (kind === "found") {
    const base = 523 * Math.pow(2, Math.min(combo - 1, 8) / 12);
    tone(base, t, 0.22, "triangle", 0.9);
    tone(base * 1.5, t + 0.07, 0.28, "triangle", 0.7);
  } else if (kind === "wrong") {
    tone(146, t, 0.25, "square", 0.35);
    tone(110, t + 0.05, 0.3, "square", 0.3);
  } else if (kind === "hint") {
    [880, 1174, 1568].forEach((f, i) => tone(f, t + i * 0.09, 0.3, "sine", 0.5));
  } else if (kind === "clear") {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.12, 0.42, "triangle", 0.8));
  } else if (kind === "timeout") {
    [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.16, 0.4, "triangle", 0.7));
  } else if (kind === "click") {
    tone(700, t, 0.08, "sine", 0.4);
  }
}
