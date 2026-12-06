// node film-kit/render.mjs <outdir> [fps]  -> <outdir>/film.mp4 (1080x1920, silent). Needs Chrome and ffmpeg.
import { spawn, execFileSync } from 'node:child_process';
import { writeFile, mkdtemp, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const out = process.argv[2], FPS = +(process.argv[3] || 24);
await mkdir(out + '/f', { recursive: true });
const dir = await mkdtemp(tmpdir() + '/film-');
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--allow-file-access-from-files', '--hide-scrollbars', 'about:blank']);
const port = await new Promise((ok) => chrome.stderr.on('data', (d) => { const m = String(d).match(/127\.0\.0\.1:(\d+)\//); if (m) ok(m[1]); }));
const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((ok) => (ws.onopen = ok));
let id = 0; const wait = new Map(); const send = (method, params = {}) => new Promise((ok) => { wait.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); }); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) wait.get(m.id)?.(m.result); };
await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: fileURLToPath(new URL('./film.html', import.meta.url)).replace(/^/, 'file://') }); await new Promise((r) => setTimeout(r, 1500));
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true }))?.result?.value;
const D = await ev('window.DURATION'), N = Math.round(D * FPS);
for (let i = 0; i < N; i++) { await ev(`render(${i / FPS})`); const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 }); await writeFile(`${out}/f/${String(i).padStart(4, '0')}.jpg`, Buffer.from(r.data, 'base64')); }
chrome.kill();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${out}/f/%04d.jpg`, '-c:v', 'libx264', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${out}/film.mp4`]);
console.log('done', D + 's'); process.exit(0);
