// Smoked-glass dock: pointer magnification with spring physics and a gooey active blob that springs between items.
// createDock(host, [{ icon:'<svg…>', label:'Dashboard', badge:3 }], { horizontal:false, onSelect(i) })
const SVG_NS = 'http://www.w3.org/2000/svg';
function ensureGoo() {
  if (document.getElementById('kit-goo')) return;
  const s = document.createElementNS(SVG_NS, 'svg'); s.setAttribute('width', 0); s.setAttribute('height', 0); s.style.position = 'absolute';
  s.innerHTML = '<filter id="kit-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>';
  document.body.appendChild(s);
}
export function createDock(host, items, { horizontal = false, onSelect = () => {}, reach = 90, gain = 0.55 } = {}) {
  ensureGoo();
  const dock = document.createElement('div'); dock.className = 'dock' + (horizontal ? ' h' : '');
  const blob = document.createElement('div'); blob.className = 'blob'; dock.appendChild(blob);
  const btns = items.map((it, i) => {
    const b = document.createElement('button'); b.setAttribute('aria-label', it.label);
    b.innerHTML = it.icon + (it.badge ? `<i>${it.badge}</i>` : '') + `<span class="tip">${it.label}</span>`;
    b.onclick = () => { active = i; onSelect(i); }; dock.appendChild(b); return b;
  });
  host.appendChild(dock);
  let active = 0, mx = -1e4, my = -1e4;
  const st = btns.map(() => ({ s: 1, v: 0 })); const bl = { p: 0, v: 0 };
  dock.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; });
  dock.addEventListener('pointerleave', () => { mx = my = -1e4; });
  let last = performance.now();
  (function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    const dr = dock.getBoundingClientRect();
    btns.forEach((b, i) => {
      const r = b.getBoundingClientRect(), c = horizontal ? r.left + r.width / 2 : r.top + r.height / 2, p = horizontal ? mx : my;
      const d = Math.abs(c - p), target = 1 + gain * Math.exp(-(d * d) / (2 * (reach / 2) ** 2));
      const o = st[i]; o.v += ((target - o.s) * 220 - o.v * 20) * dt; o.s += o.v * dt;
      b.style.transform = `scale(${o.s.toFixed(3)})`;
    });
    const t = btns[active]; if (t) {
      const base = horizontal ? btns[0].offsetLeft : btns[0].offsetTop, tp = (horizontal ? t.offsetLeft : t.offsetTop) - base;
      bl.v += ((tp - bl.p) * 160 - bl.v * 15) * dt; bl.p += bl.v * dt;
      const stretch = 1 + Math.min(0.5, Math.abs(bl.v) / 900);
      blob.style.transform = horizontal ? `translateX(${bl.p}px) scaleX(${stretch})` : `translateY(${bl.p}px) scaleY(${stretch})`;
    }
    requestAnimationFrame(tick);
  })(last);
  return { el: dock, setActive: (i) => { active = i; } };
}
