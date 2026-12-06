import { createDock } from './glass-dock.js';
import { dotReveal } from './dot-reveal.js';
import { particleMorph } from './particle-morph.js';
import { rift } from './rift.js';
const ic = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const items = [['Dashboard', 'M3 11l9-8 9 8v10H3z'], ['Analytics', 'M4 20V10M10 20V4M16 20v-7M22 20H2'], ['Clients', 'M4 21v-2a6 6 0 0112 0v2M10 11a4 4 0 100-8 4 4 0 000 8'], ['Invoices', 'M6 2h9l5 5v15H6zM9 13h8M9 17h8'], ['Inbox', 'M3 5h18v14H3zM3 7l9 7 9-7'], ['Settings', 'M12 15a3 3 0 100-6 3 3 0 000 6M19 12l2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z']].map(([label, d], i) => ({ label, icon: ic(d), badge: i === 3 ? 3 : i === 4 ? 2 : 0 }));
createDock(document.getElementById('dock'), items);
createDock(document.getElementById('dock2'), items.slice(0, 5), { horizontal: true });
const dots = dotReveal(document.getElementById('dots'), { cell: 8, draw(ctx, w, h) { const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, h / 1.6); g.addColorStop(0, '#fff'); g.addColorStop(0.7, '#555'); g.addColorStop(1, '#000'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(w * 0.62, h * 0.42, h * 0.2, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `bold ${h * 0.34}px Didot,Georgia,serif`; ctx.fillText('Soros', w * 0.12, h * 0.62); } });
const morph = particleMorph(document.getElementById('morph'), { list: ['sphere', 'torus', 'arches', 'plane'] });
const rf = rift(document.getElementById('rift'));
const prog = (el) => { const r = el.getBoundingClientRect(), v = innerHeight; return Math.min(1, Math.max(0, (v * 0.85 - r.top) / (v * 0.6))); };
function loop(now) {
  if (!window.__fixed) {
    dots.set(prog(document.getElementById('dots'))); morph.set(prog(document.getElementById('morph')) * 3); rf.set(prog(document.getElementById('rift')));
  } else { dots.set(window.__fixed.dots); morph.set(window.__fixed.morph); rf.set(window.__fixed.rift); }
  morph.frame(now / 1000); requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
