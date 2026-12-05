import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = process.env.CHROME_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = path.join(os.tmpdir(), 'taste-measure-' + process.pid);
fs.mkdirSync(profile, { recursive: true });
const portFile = path.join(profile, 'DevToolsActivePort');
try { fs.rmSync(portFile); } catch {}
const child = spawn(chrome, ['--headless=new', `--user-data-dir=${profile}`, '--remote-debugging-port=0', '--no-first-run',
  '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--mute-audio', '--disable-gpu',
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1440,900', 'about:blank'],
  { stdio: 'ignore', windowsHide: true });
const kill = () => { if (child.exitCode != null) return; try { execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} };
const guard = setTimeout(() => { kill(); process.exit(2); }, 120000);
try {
  let port = null;
  for (let i = 0; i < 150 && !port; i++) { await sleep(100); try { port = parseInt(fs.readFileSync(portFile, 'utf8'), 10) || null; } catch {} }
  if (!port) throw new Error('no chrome');
  const ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const ws = new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.addEventListener('open', r, { once: true }); ws.addEventListener('error', j, { once: true }); });
  let id = 0; const pend = new Map(), subs = [];
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else subs.forEach((f) => f(m)); });
  const send = (method, params = {}, sessionId) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
  const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = async (m, p) => { const r = await send(m, p, sessionId); if (r.error) throw new Error(`${m}: ${r.error.message}`); return r.result; };
  const ev = async (x) => { const r = await S('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await S('Page.enable'); await S('Runtime.enable');
  for (const [W, H] of [[390, 844], [1440, 900]]) {
    await S('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 600 });
    const loaded = new Promise((r) => subs.push((m) => { if (m.method === 'Page.loadEventFired') r(); }));
    await S('Page.navigate', { url: 'http://127.0.0.1:5173/' });
    await Promise.race([loaded, sleep(20000)]);
    await ev('document.fonts ? document.fonts.ready.then(() => 1) : 1');
    await sleep(1200);
    const out = await ev(`(() => {
      const secs = [...document.querySelectorAll('main > section, main > .section, footer.closing')];
      return { vw: innerWidth, vh: innerHeight, scrollH: document.documentElement.scrollHeight, secs: secs.map((s) => {
        const r = s.getBoundingClientRect(); const cs = getComputedStyle(s);
        let top = Infinity, bottom = -Infinity;
        for (const e of s.querySelectorAll('*')) {
          const q = e.getBoundingClientRect();
          if (q.width < 2 || q.height < 2) continue;
          if (getComputedStyle(e).visibility === 'hidden' || getComputedStyle(e).display === 'none') continue;
          top = Math.min(top, q.top); bottom = Math.max(bottom, q.bottom);
        }
        return { id: s.id || s.className, h: Math.round(r.height), top: Math.round(r.top + scrollY), minH: cs.minHeight, contentH: isFinite(top) ? Math.round(bottom - top) : 0, contentGap: isFinite(top) ? Math.round(r.bottom - bottom) : 0 };
      }) };
    })()`);
    console.log(`=== ${W}x${H} ===`);
    for (const s of out.secs) console.log(`${s.id.padEnd(18)} h=${String(s.h).padStart(5)} min=${s.minH} content=${String(s.contentH).padStart(5)} gapUnder=${String(s.contentGap).padStart(5)} top=${s.top}`);
    console.log(`scrollH=${out.scrollH} vh=${out.vh}`);
  }
  ws.close();
} finally {
  clearTimeout(guard);
  kill();
}
