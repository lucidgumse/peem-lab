{
// Hero: hexagonal porous film, colored like the lab's liquid crystal samples
const c = document.getElementById('film'), g = c.getContext('2d');
const stops = [[43,29,184],[28,80,216],[31,168,138],[143,174,63],[222,110,90],[196,62,62]];
let tilt = 0, queued = false;
const col = (t, k) => {
  t = Math.max(0, Math.min(.9999, t)) * (stops.length - 1);
  const i = Math.floor(t), r = t - i;
  return `rgb(${stops[i].map((v, n) => { const m = v + (stops[i+1][n] - v) * r; return Math.round(k <= 1 ? m * k : m + (255 - m) * (k - 1)); }).join()})`;
};
const disc = (x, y, r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const draw = () => {
  queued = false;
  const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (!w) return;
  c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
  const s = Math.max(58, w / 6.5), R = s * .465;
  const at = (x, y) => x / w + (y / h - .5) * .16 - tilt;
  for (let x = 0; x < w; x += 4) { g.fillStyle = col(at(x, h/2), 1.22); g.fillRect(x, 0, 4, h); }
  for (let j = -1, y = 0; y < h + s; j++, y = j * s * .866) for (let x = (j & 1 ? s/2 : 0) - s; x < w + s; x += s) {
    const t = at(x, y), b = g.createLinearGradient(x - R*.6, y - R*.8, x + R*.6, y + R*.8);
    b.addColorStop(0, col(t, .42)); b.addColorStop(1, col(t, 1.02));
    disc(x, y, R, b);
    g.strokeStyle = col(t, 1.6); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, R, .1, 1.9); g.stroke();
    // Windows into the layer below sit on the far wall, so they look foreshortened
    for (const a of [-1.571, .524, 2.618]) {
      const px = x + Math.cos(a) * R * .56, py = y + Math.sin(a) * R * .56;
      g.beginPath(); g.ellipse(px, py, R * .2, R * .27, a, 0, 7); g.fillStyle = col(t, .13); g.fill();
      g.strokeStyle = col(t, 1.25); g.lineWidth = 1; g.stroke();
    }
  }
};
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); tilt = Math.abs((e.clientX - r.left) / r.width - .5) * .5; ask(); });
c.addEventListener('pointerleave', () => { tilt = 0; ask(); });
const filmSize = new ResizeObserver(ask); filmSize.observe(c); draw();
}
