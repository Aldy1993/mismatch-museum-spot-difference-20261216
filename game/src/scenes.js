// The four paintings. Each painter draws one panel; `copy` is false for the
// original (left) and true for the museum's copy (right). Every conditional
// below is one catalogued difference — nothing else may change between panels.

import { makePainter } from "./paint.js";

function observatory(ctx, ox, oy, copy) {
  const p = makePainter(ctx, ox, oy);
  p.gradient(0, 0, 560, 430, [[0, "#1d2447"], [0.55, "#4a3566"], [1, "#8a4b5e"]]);
  p.specks(101, 90, { x: 8, y: 8, w: 544, h: 210 }, ["#ffffff", "#ffe9b0", "#bcd7ff"]);
  // Moon: crescent in the original, full in the copy.
  p.circle(472, 66, 27, "#f7e7bd");
  if (!copy) p.circle(486, 58, 23, "#2a2c52");
  else { p.circle(462, 58, 5, "#e3d0a0"); p.circle(482, 78, 4, "#e3d0a0"); }
  // Guide-star with sparkle arms; gone in the copy.
  if (!copy) {
    p.circle(146, 74, 6, "#fff6cf");
    p.line(146, 52, 146, 96, "#ffe9b0", 3);
    p.line(124, 74, 168, 74, "#ffe9b0", 3);
  }
  // Dunes and ground.
  p.poly([[0, 330], [130, 292], [300, 326], [440, 300], [560, 332], [560, 430], [0, 430]], "#c97e52");
  p.poly([[0, 374], [180, 348], [380, 372], [560, 356], [560, 430], [0, 430]], "#a85f3e");
  p.specks(77, 40, { x: 10, y: 360, w: 540, h: 60 }, ["#8a4a30", "#e0a06a"], 3);
  // Observatory block and dome.
  p.rrect(176, 262, 212, 118, 8, "#e8dcc4");
  p.rrect(176, 262, 212, 20, 8, "#cbb894");
  p.arc(282, 264, 96, Math.PI, 0, "#3f5a78", 34);
  p.arc(282, 264, 96, Math.PI, 0, "#54779c", 22);
  p.rect(262, 168, 40, 100, "#2c405a"); // dome slit
  // Flag on the dome: amber pennant, teal in the copy.
  p.line(288, 128, 288, 78, "#e8dcc4", 4);
  p.poly([[288, 80], [322, 90], [288, 102]], copy ? "#2ec4b6" : "#f2b134");
  // Telescope poking through the slit; lens amber, teal in the copy.
  p.line(282, 252, 350, 202, "#d9d9e3", 17);
  p.line(282, 252, 350, 202, "#8d99ae", 9);
  p.circle(356, 196, 14, "#39415c");
  p.circle(356, 196, 9, copy ? "#2ec4b6" : "#f2b134");
  p.line(282, 252, 258, 318, "#5a4632", 8);
  p.line(282, 252, 308, 318, "#5a4632", 8);
  // Windows: the left one is lit only in the original.
  const win = (x, lit) => { p.rrect(x, 312, 34, 38, 5, lit ? "#ffd166" : "#33415c"); p.line(x + 17, 312, x + 17, 350, "#8a6d4b", 3); };
  win(197, !copy); win(262, true); win(327, true);
  p.rrect(268, 352, 28, 28, 4, "#6b4a2f");
  // Cactus with a flower that the copy misplaced.
  p.rrect(82, 262, 20, 104, 10, "#2e7d5b");
  p.rrect(58, 292, 14, 44, 7, "#2e7d5b"); p.rrect(58, 292, 36, 13, 6, "#2e7d5b");
  p.rrect(112, 282, 14, 52, 7, "#35916a"); p.rrect(92, 282, 34, 13, 6, "#35916a");
  if (!copy) { p.circle(92, 256, 9, "#ff8fa3"); p.circle(92, 256, 4, "#ffd166"); }
  p.rrect(140, 330, 13, 48, 6, "#2e7d5b");
  // Listening dish: signal arcs only in the original.
  p.line(462, 382, 462, 326, "#5a4632", 8);
  p.arc(462, 308, 34, Math.PI * 0.15, Math.PI * 0.85, "#d9d9e3", 9);
  p.circle(462, 300, 6, "#f2b134");
  if (!copy) {
    p.arc(462, 300, 22, -2.4, -0.7, "#7fd1c0", 4);
    p.arc(462, 300, 36, -2.4, -0.7, "#7fd1c0", 4);
  }
  p.rrect(36, 392, 92, 26, 5, "#6b4a2f");
  p.sans("OBSERVATORY", 82, 405, 12, "#ffe9b0");
  p.circle(516, 398, 10, "#8a4a30"); p.circle(536, 406, 7, "#8a4a30");
}

function bakery(ctx, ox, oy, copy) {
  const p = makePainter(ctx, ox, oy);
  p.gradient(0, 0, 560, 430, [[0, "#0d3b57"], [1, "#146b7d"]]);
  p.specks(202, 60, { x: 8, y: 8, w: 544, h: 400 }, ["#bfeef2", "#7fd1c0"], 2);
  p.rrect(24, 30, 512, 372, 26, "#f4e3c8");
  p.rrect(24, 30, 512, 372, 26, "#f4e3c8");
  p.rect(24, 330, 512, 72, "#c98d5e");
  p.specks(55, 30, { x: 34, y: 338, w: 492, h: 54 }, ["#a86f42", "#e2b07e"], 3);
  // Porthole with a fish that swims the other way in the copy.
  p.circle(96, 92, 40, "#8a6d4b"); p.circle(96, 92, 33, "#1b6f8a");
  const dir = copy ? -1 : 1;
  p.ellipse(96, 92, 17, 9, "#ffb703");
  p.poly([[96 - 16 * dir, 92], [96 - 30 * dir, 82], [96 - 30 * dir, 102]], "#fb8500");
  p.circle(96 + 9 * dir, 89, 2.6, "#173042");
  p.specks(31, 14, { x: 70, y: 66, w: 52, h: 52 }, ["#dff6f8"], 2);
  // Bubble trail: one bubble fewer in the copy.
  const bubbles = copy ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
  for (const i of bubbles) p.ring(452 + (i % 2) * 16 - 8, 116 - i * 17, 7 - i * 0.7, "#bfeef2", 2.5);
  // Hanging lamp shade swaps pink for blue.
  p.line(282, 30, 282, 92, "#5a4632", 4);
  p.poly([[252, 132], [312, 132], [296, 96], [268, 96]], copy ? "#4cc9f0" : "#ff8fa3");
  p.circle(282, 138, 9, "#ffd166");
  p.arc(282, 140, 34, 0.25, Math.PI - 0.25, "#ffe9b0", 3);
  // Shelf of loaves and jars.
  p.rect(52, 196, 150, 10, "#8a6d4b");
  for (let i = 0; i < 3; i++) { p.ellipse(82 + i * 46, 184, 19, 12, "#e0a458"); p.line(72 + i * 46, 178, 92 + i * 46, 178, "#b97a35", 3); }
  p.rect(356, 196, 150, 10, "#8a6d4b");
  for (let i = 0; i < 3; i++) { p.rrect(372 + i * 46, 164, 26, 32, 5, ["#ff8fa3", "#7fd1c0", "#ffd166"][i]); p.rect(372 + i * 46, 158, 26, 8, "#5a4632"); }
  // Counter with the famous cupcake; cherry only in the original.
  p.rrect(52, 286, 190, 58, 8, "#7c4a2d");
  p.rrect(52, 286, 190, 16, 8, "#a86f42");
  p.poly([[128, 286], [172, 286], [162, 250], [138, 250]], "#4cc9f0");
  p.ellipse(150, 246, 26, 15, "#fff1f2");
  p.ellipse(150, 234, 17, 11, "#ffe0e6");
  if (!copy) { p.circle(150, 220, 8, "#d90429"); p.line(150, 214, 158, 204, "#2e7d5b", 3); }
  p.circle(92, 262, 13, "#ffd166"); p.circle(206, 262, 13, "#ff8fa3");
  // Oven with a dial that spins into the red.
  p.rrect(286, 252, 104, 92, 10, "#5b6770");
  p.rrect(300, 284, 76, 46, 8, "#2b2d42");
  p.ellipse(338, 312, 24, 10, "#e0a458");
  p.circle(330, 226, 17, "#f4e3c8"); p.ring(330, 226, 17, "#5a4632", 3);
  p.line(330, 226, copy ? 342 : 320, copy ? 214 : 214, copy ? "#d90429" : "#2e7d5b", 4);
  p.circle(330, 226, 3.5, "#5a4632");
  p.sans("OVEN", 338, 268, 12, "#f4e3c8");
  // Menu board loses a line in the copy.
  p.rrect(428, 196, 88, 84, 7, "#173042");
  p.sans("MENU", 472, 212, 13, "#ffd166");
  const lines = copy ? 2 : 3;
  for (let i = 0; i < lines; i++) p.rect(442, 230 + i * 16, 60 - i * 9, 6, "#bfeef2");
  // Octopus chef; the hat stripe is missing in the copy.
  p.ellipse(226, 356, 30, 26, "#c77dff");
  for (let i = -2; i <= 2; i++) p.arc(226 + i * 13, 382, 9, 0, Math.PI, "#a855f7", 7);
  p.circle(215, 350, 4, "#241430"); p.circle(237, 350, 4, "#241430");
  p.arc(226, 360, 9, 0.2, Math.PI - 0.2, "#241430", 3);
  p.rrect(202, 306, 48, 22, 8, "#ffffff");
  p.circle(212, 306, 13, "#ffffff"); p.circle(240, 306, 13, "#ffffff");
  if (!copy) p.rect(202, 320, 48, 7, "#ff8fa3");
  // Anchor charm flips its flukes.
  const ax = 420, ay = 352, flip = copy ? -1 : 1;
  p.ring(ax, ay - 26, 8, "#ffd166", 4);
  p.line(ax, ay - 18, ax, ay + 26, "#ffd166", 6);
  p.line(ax - 16, ay - 8, ax + 16, ay - 8, "#ffd166", 5);
  p.arc(ax, ay + 8, 20, flip > 0 ? 0.15 : Math.PI - 0.15, flip > 0 ? Math.PI - 0.15 : Math.PI * 1.85, "#ffd166", 6);
  p.poly([[ax - 20, ay + 12], [ax - 8, ay + 4], [ax - 6, ay + 18]], "#ffd166");
  p.poly([[ax + 20, ay + 12], [ax + 8, ay + 4], [ax + 6, ay + 18]], "#ffd166");
  p.text("The Sunken Bakery", 282, 58, 21, "#7c4a2d");
}

function cablecar(ctx, ox, oy, copy) {
  const p = makePainter(ctx, ox, oy);
  p.gradient(0, 0, 560, 430, [[0, "#aee3f5"], [0.6, "#e8f7fd"], [1, "#ffffff"]]);
  // Sun gains a halo ring in the copy.
  p.circle(470, 62, 26, "#ffd166");
  if (copy) p.ring(470, 62, 36, "#f2b134", 5);
  // Peaks.
  p.poly([[-10, 300], [110, 92], [230, 300]], "#7d9bbd");
  p.poly([[52, 176], [110, 92], [168, 176], [132, 158], [110, 182], [88, 158]], "#ffffff");
  p.poly([[170, 310], [330, 120], [490, 310]], "#5f83a8");
  p.poly([[272, 196], [330, 120], [388, 196], [352, 178], [330, 204], [308, 178]], "#ffffff");
  p.poly([[390, 310], [500, 170], [580, 310]], "#88a9c4");
  // Summit cross loses its crossbar in the copy.
  p.line(84, 92, 84, 48, "#6b4a2f", 6);
  if (!copy) p.line(66, 64, 102, 64, "#6b4a2f", 6);
  p.poly([[0, 430], [0, 330], [200, 306], [420, 332], [560, 318], [560, 430]], "#ffffff");
  p.specks(303, 46, { x: 8, y: 330, w: 544, h: 92 }, ["#d7ecf7", "#ffffff"], 3);
  // Cables and two gondolas.
  p.line(20, 96, 548, 196, "#33415c", 3);
  p.line(20, 116, 548, 216, "#33415c", 3);
  const gondola = (x, y, body, wave) => {
    p.line(x, y - 46, x, y - 18, "#33415c", 5);
    p.rrect(x - 34, y - 18, 68, 54, 10, body);
    p.rrect(x - 26, y - 10, 52, 24, 6, "#dff3fb");
    p.circle(x - 11, y + 2, 7, "#f2c29b"); p.circle(x + 13, y + 2, 7, "#c98d64");
    if (wave) p.line(x + 20, y + 8, x + 32, y - 8, "#c98d64", 5);
    p.rect(x - 34, y + 24, 68, 7, "#33415c");
  };
  gondola(196, 150, copy ? "#4361ee" : "#e63946", false);
  gondola(398, 132, "#f2b134", !copy);
  // Station house with a clock that loses a hand.
  p.rrect(238, 252, 150, 96, 8, "#a86f42");
  p.poly([[228, 254], [313, 208], [398, 254]], "#6b4a2f");
  p.rect(238, 306, 150, 12, "#7c4a2d");
  p.circle(292, 216, 19, "#fff8e6"); p.ring(292, 216, 19, "#6b4a2f", 4);
  p.line(292, 216, 292, 204, "#33415c", 4);
  if (!copy) p.line(292, 216, 303, 222, "#33415c", 4);
  p.rrect(262, 272, 34, 34, 5, "#ffd166"); p.rrect(330, 272, 34, 34, 5, "#ffd166");
  p.rrect(300, 306, 28, 42, 5, "#5a4632");
  p.sans("ALPEN STATION", 313, 262, 12, "#fff8e6");
  // Pine with a snow cap that melts in the copy.
  const pine = (x, y, s, cap) => {
    p.rect(x - 4 * s, y, 8 * s, 20 * s, "#6b4a2f");
    p.poly([[x - 30 * s, y], [x + 30 * s, y], [x, y - 52 * s]], "#1f6f4a");
    p.poly([[x - 23 * s, y - 30 * s], [x + 23 * s, y - 30 * s], [x, y - 76 * s]], "#27875c");
    if (cap) p.poly([[x - 11 * s, y - 58 * s], [x + 11 * s, y - 58 * s], [x, y - 76 * s]], "#ffffff");
  };
  pine(110, 348, 1, !copy); pine(64, 368, 0.75, true); pine(452, 372, 0.85, true); pine(508, 356, 0.65, true);
  // Signpost arrow reverses.
  p.line(486, 348, 486, 272, "#6b4a2f", 7);
  if (!copy) p.poly([[452, 282], [512, 282], [526, 294], [512, 306], [452, 306]], "#e63946");
  else p.poly([[520, 282], [460, 282], [446, 294], [460, 306], [520, 306]], "#e63946");
  p.sans("SUMMIT", 486, 294, 12, "#ffffff");
  // Sled runners change colour.
  p.line(196, 372, 282, 372, copy ? "#4361ee" : "#e63946", 6);
  p.line(282, 372, 292, 360, copy ? "#4361ee" : "#e63946", 6);
  p.rect(206, 352, 66, 9, "#a86f42");
  p.line(214, 361, 214, 372, "#6b4a2f", 5); p.line(264, 361, 264, 372, "#6b4a2f", 5);
  p.circle(238, 340, 11, "#f2c29b"); p.rrect(224, 348, 28, 16, 6, "#2ec4b6");
  // Ski poles: one is missing in the copy.
  p.line(360, 392, 376, 336, "#33415c", 5);
  p.circle(376, 336, 5, "#e63946");
  if (!copy) { p.line(386, 392, 398, 338, "#33415c", 5); p.circle(398, 338, 5, "#e63946"); }
  p.line(338, 398, 404, 398, "#4361ee", 6);
}

function moonmarket(ctx, ox, oy, copy) {
  const p = makePainter(ctx, ox, oy);
  p.gradient(0, 0, 560, 430, [[0, "#120e2a"], [0.65, "#2a1e52"], [1, "#46306e"]]);
  p.specks(404, 110, { x: 8, y: 8, w: 544, h: 300 }, ["#ffffff", "#c9a7ff", "#ffe9b0"], 2.2);
  // Earth, with an extra cloud band in the copy.
  p.circle(78, 64, 30, "#4cc9f0");
  p.ellipse(66, 54, 15, 9, "#2ec4b6"); p.ellipse(92, 76, 13, 8, "#2e7d5b");
  p.arc(78, 58, 24, 0.3, 2.2, "#ffffff", 5);
  if (copy) p.arc(78, 78, 24, 0.5, 2.5, "#ffffff", 6);
  // Comet loses its tail in the copy.
  p.circle(486, 70, 11, "#dff6f8");
  if (!copy) {
    p.poly([[478, 62], [420, 34], [470, 80]], "#7fd1c0");
    p.poly([[480, 78], [432, 66], [472, 88]], "#c9a7ff");
  }
  // Crown of stars: the middle one dims in the copy.
  const crown = [[246, 78], [264, 62], [282, 54], [300, 62], [318, 78]];
  crown.forEach(([x, y], i) => {
    const dim = copy && i === 2;
    p.circle(x, y, dim ? 3 : 6, dim ? "#6f6396" : "#ffe9b0");
    if (!dim) { p.line(x - 10, y, x + 10, y, "#ffe9b0", 2.5); p.line(x, y - 10, x, y + 10, "#ffe9b0", 2.5); }
  });
  // Lunar ground and craters.
  p.poly([[0, 430], [0, 348], [160, 330], [380, 346], [560, 334], [560, 430]], "#9a93b8");
  p.ellipse(96, 396, 42, 10, "#7c76a0"); p.ellipse(430, 404, 54, 12, "#7c76a0");
  p.specks(88, 36, { x: 10, y: 352, w: 540, h: 68 }, ["#7c76a0", "#c9c2e0"], 3);
  // Left stall with a striped awning that swaps its colours.
  p.rrect(118, 196, 150, 104, 8, "#3d2c63");
  for (let i = 0; i < 6; i++) {
    const a = i % 2 === 0;
    p.poly([[112 + i * 27, 196], [139 + i * 27, 196], [132 + i * 27, 150], [120 + i * 27, 150]],
      (a !== copy) ? "#ff8fa3" : "#f4e3c8");
  }
  p.rect(112, 196, 162, 10, "#241a45");
  p.rrect(132, 252, 122, 14, 5, "#6b4a2f");
  for (let i = 0; i < 4; i++) p.circle(150 + i * 30, 240, 11, ["#ffd166", "#7fd1c0", "#ff8fa3", "#c9a7ff"][i]);
  p.sans("STAR FRUIT", 193, 226, 13, "#ffe9b0");
  // Rocket sign loses a fin.
  p.ellipse(96, 224, 15, 30, "#f4f1de");
  p.circle(96, 214, 8, "#4cc9f0");
  p.poly([[84, 244], [66, 268], [88, 260]], "#e63946");
  if (!copy) p.poly([[108, 244], [126, 268], [104, 260]], "#e63946");
  p.poly([[88, 254], [104, 254], [96, 278]], "#f2b134");
  // String of lanterns; one goes dark in the copy.
  p.arc(330, 84, 150, 0.35, Math.PI - 0.35, "#8d7fc0", 2.5);
  const lanterns = [[232, 150], [294, 172], [356, 178], [418, 164], [468, 136]];
  lanterns.forEach(([x, y], i) => {
    const dark = copy && i === 2;
    p.line(x, y - 26, x, y - 12, "#8d7fc0", 2.5);
    p.ellipse(x, y, 14, 17, dark ? "#4a4066" : ["#ffd166", "#ff8fa3", "#7fd1c0", "#c9a7ff", "#ffd166"][i]);
    if (!dark) p.ellipse(x, y, 6, 9, "#fff6cf");
  });
  // Right stall, price board and crater cat.
  p.rrect(392, 238, 132, 76, 8, "#3d2c63");
  p.poly([[386, 240], [530, 240], [512, 204], [404, 204]], "#2ec4b6");
  p.rrect(232, 186, 62, 52, 6, "#f4e3c8");
  p.sans(copy ? "9¢" : "7¢", 263, 206, 24, "#241a45");
  p.sans("PER MOON", 263, 228, 9, "#6b4a2f");
  p.ellipse(452, 286, 30, 17, "#f2b134");
  p.circle(452, 258, 19, "#f7c65c");
  p.poly([[438, 246], [434, 228], [450, 240]], "#f7c65c");
  p.poly([[466, 246], [470, 228], [454, 240]], "#f7c65c");
  if (copy) { p.circle(445, 256, 3.4, "#241a45"); p.circle(459, 256, 3.4, "#241a45"); }
  else { p.arc(445, 256, 5, 0.15, Math.PI - 0.15, "#241a45", 3); p.arc(459, 256, 5, 0.15, Math.PI - 0.15, "#241a45", 3); }
  p.line(446, 266, 458, 266, "#b97a35", 3);
  p.arc(484, 292, 16, -0.6, 1.8, "#f2b134", 7);
  // Moon melons: one loses its stripes.
  const melon = (x, y, striped) => {
    p.ellipse(x, y, 27, 20, "#7fb069");
    if (striped) { p.arc(x - 10, y, 15, -1.2, 1.2, "#386641", 4); p.arc(x + 10, y, 15, Math.PI - 1.2, Math.PI + 1.2, "#386641", 4); }
  };
  melon(126, 356, true); melon(176, 364, !copy); melon(150, 330, true);
  // Astronaut with a mission patch that flips.
  p.rrect(296, 318, 46, 62, 16, "#f4f1de");
  p.circle(319, 302, 24, "#f4f1de");
  p.ellipse(319, 304, 16, 13, "#33415c");
  p.circle(313, 299, 4, "#bfeef2");
  p.line(298, 336, 272, 362, "#f4f1de", 13);
  p.line(340, 336, 366, 318, "#f4f1de", 13);
  p.line(306, 378, 300, 406, "#f4f1de", 14);
  p.line(332, 378, 340, 406, "#f4f1de", 14);
  p.circle(330, 348, 10, "#241a45");
  if (!copy) p.sans("★", 330, 349, 13, "#ffd166");
  else p.sans("☾", 330, 349, 13, "#ffd166");
  // Planted flag flies the other way in the copy.
  p.line(478, 398, 478, 322, "#d9d9e3", 5);
  if (!copy) p.poly([[478, 324], [522, 336], [478, 350]], "#c9a7ff");
  else p.poly([[478, 324], [434, 336], [478, 350]], "#c9a7ff");
  p.sans("☾", copy ? 462 : 494, 337, 14, "#241a45");
  p.rrect(36, 300, 74, 30, 6, "#241a45");
  p.sans("MOON MARKET", 73, 315, 11, "#ffe9b0");
}

const PAINTERS = { observatory, bakery, cablecar, moonmarket };

export function paintRoom(ctx, roomId, ox, oy, copy) {
  PAINTERS[roomId](ctx, ox, oy, copy);
}
