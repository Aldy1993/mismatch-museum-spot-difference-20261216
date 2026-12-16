// Small deterministic painting kit shared by the four room painters.
// Nothing here uses Math.random: the original and the copy must differ only
// where the catalogue says they differ.

export function makePainter(ctx, ox, oy) {
  const X = (v) => ox + v;
  const Y = (v) => oy + v;
  return {
    ctx,
    rect(x, y, w, h, fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(X(x), Y(y), w, h);
    },
    rrect(x, y, w, h, r, fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(X(x), Y(y), w, h, r);
      ctx.fill();
    },
    circle(x, y, r, fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(X(x), Y(y), r, 0, Math.PI * 2);
      ctx.fill();
    },
    ring(x, y, r, stroke, width = 3) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(X(x), Y(y), r, 0, Math.PI * 2);
      ctx.stroke();
    },
    ellipse(x, y, rx, ry, fill, rot = 0) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(X(x), Y(y), rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
    },
    poly(points, fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.closePath();
      ctx.fill();
    },
    line(x1, y1, x2, y2, stroke, width = 3) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(X(x1), Y(y1));
      ctx.lineTo(X(x2), Y(y2));
      ctx.stroke();
    },
    arc(x, y, r, from, to, stroke, width = 3) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(X(x), Y(y), r, from, to);
      ctx.stroke();
    },
    text(str, x, y, size, fill, align = "center", weight = 700) {
      ctx.fillStyle = fill;
      ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.fillText(str, X(x), Y(y));
    },
    sans(str, x, y, size, fill, align = "center", weight = 700) {
      ctx.fillStyle = fill;
      ctx.font = `${weight} ${size}px Verdana, Geneva, sans-serif`;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.fillText(str, X(x), Y(y));
    },
    // A fixed scatter of specks (stars, snow, bubbles) from a tiny LCG, so
    // both panels get the identical field every frame.
    specks(seed, count, box, colours, maxR = 2.4) {
      let s = seed >>> 0;
      const next = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
      for (let i = 0; i < count; i++) {
        const x = box.x + next() * box.w;
        const y = box.y + next() * box.h;
        const r = 0.8 + next() * maxR;
        this.circle(x, y, r, colours[i % colours.length]);
      }
    },
    gradient(x, y, w, h, stops) {
      const g = ctx.createLinearGradient(X(x), Y(y), X(x), Y(y + h));
      for (const [at, colour] of stops) g.addColorStop(at, colour);
      ctx.fillStyle = g;
      ctx.fillRect(X(x), Y(y), w, h);
    },
  };
}
