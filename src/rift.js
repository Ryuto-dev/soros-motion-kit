// Rift transition: layer B tears open over layer A along a jagged glowing seam. rift.set(0..1)
export function rift(host, { seed = 3, teeth = 18 } = {}) {
  const b = host.querySelector('.b'); const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'seam'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
  const line = document.createElementNS(ns, 'polyline'); svg.appendChild(line); host.appendChild(svg);
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const jag = Array.from({ length: teeth + 1 }, () => rnd() - 0.5);
  function set(p) {
    const e = p * p * (3 - 2 * p), half = e * 62, pts = [], pts2 = [];
    for (let i = 0; i <= teeth; i++) { const y = (i / teeth) * 100, j = jag[i] * 16 * Math.sin(Math.PI * Math.min(1, e * 1.2)); pts.push([50 - half + j, y]); pts2.push([50 + half + j * 0.8, y]); }
    b.style.clipPath = `polygon(${[...pts, ...pts2.reverse()].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;
    line.setAttribute('points', pts.map(([x, y]) => `${x},${y}`).join(' ') + ' ' + pts2.map(([x, y]) => `${x},${y}`).join(' ')); svg.style.opacity = p > 0.01 && p < 0.99 ? 1 : 0;
  }
  set(0); return { set };
}
