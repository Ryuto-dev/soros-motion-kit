// Dot-matrix reveal: a halftone of any image or drawing that fills in with a wave as progress goes 0 to 1.
// const d = dotReveal(canvas, { draw(ctx,w,h){…}, cell:9, color:'#e8cd9b' }); d.set(0.6)
export function dotReveal(canvas, { src, draw, cell = 9, color = '#e8cd9b', bg = 'transparent', wave = 0.45 } = {}) {
  const ctx = canvas.getContext('2d'), off = document.createElement('canvas'), octx = off.getContext('2d', { willReadFrequently: true });
  let W, H, cols, rows, lum, p = 0;
  function sample() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    W = canvas.width = Math.max(2, r.width * dpr); H = canvas.height = Math.max(2, r.height * dpr);
    cols = Math.ceil(W / (cell * dpr)); rows = Math.ceil(H / (cell * dpr)); off.width = cols; off.height = rows;
    octx.clearRect(0, 0, cols, rows);
    if (src) octx.drawImage(src, 0, 0, cols, rows); else if (draw) draw(octx, cols, rows);
    const d = octx.getImageData(0, 0, cols, rows).data; lum = new Float32Array(cols * rows);
    for (let i = 0; i < lum.length; i++) lum[i] = ((0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2]) / 255) * (d[i * 4 + 3] / 255);
    paint();
  }
  function paint() {
    const dpr = Math.min(devicePixelRatio, 2), cs = cell * dpr;
    ctx.clearRect(0, 0, W, H); if (bg !== 'transparent') { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); }
    ctx.fillStyle = color;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const l = lum[y * cols + x]; if (l < 0.03) continue;
      const delay = ((x / cols) * 0.6 + (y / rows) * 0.4) * wave, k = Math.min(1, Math.max(0, (p - delay) / (1 - wave)));
      const e = k * k * (3 - 2 * k), r = cs * 0.5 * Math.sqrt(l) * e;
      if (r > 0.3) { ctx.beginPath(); ctx.arc((x + 0.5) * cs, (y + 0.5) * cs, r, 0, 6.2832); ctx.fill(); }
    }
  }
  sample(); addEventListener('resize', sample);
  return { set(v) { p = v; paint(); }, resample: sample };
}
