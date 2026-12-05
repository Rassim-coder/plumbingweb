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
  '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=390,844', 'about:blank'],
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
    await sleep(1500);
    const out = await ev(`(() => {
      const S=[...document.querySelectorAll('main > section, main > .section, footer.closing')];
      function shown(e){const c=getComputedStyle(e); if(c.display==='none'||c.visibility==='hidden') return false; return true;}
      function extent(sec){let top=Infinity,bottom=-Infinity; for(const e of sec.querySelectorAll('*')){const r=e.getBoundingClientRect(); if(r.width<2||r.height<2||!shown(e)) continue; top=Math.min(top,r.top); bottom=Math.max(bottom,r.bottom);} return isFinite(top)?{top,bottom}:{top:0,bottom:0}; }
      const rects=S.map(s=>{const r=s.getBoundingClientRect(); const e=extent(s); return {id:s.id||s.className.slice(0,20), h:+r.height.toFixed(1), top:+(r.top+scrollY).toFixed(1), bottom:+(r.bottom+scrollY).toFixed(1), cTop:+(e.top+scrollY).toFixed(1), cBottom:+(e.bottom+scrollY).toFixed(1), padTop:getComputedStyle(s).paddingTop, padBottom:getComputedStyle(s).paddingBottom, gapUnder:+(r.bottom-e.bottom).toFixed(1)};});
      const pairs=[]; for(let i=0;i<rects.length-1;i++){const a=rects[i],b=rects[i+1]; pairs.push({a:a.id,b:b.id,gap:Math.round(b.cTop-a.cBottom), outer:Math.round((b.top+scrollY)-(a.cBottom)), inner:Math.round((b.cTop)-(b.top+scrollY))});}
      const form=document.querySelector('form.form');
      const formInfo=form?{action:form.getAttribute('action'), method:form.getAttribute('method'), endpoint:form.dataset.endpoint, sent:form.dataset.sent, noValidate:form.noValidate, statusText:form.querySelector('[data-form-status]')?.textContent||'', fields:[...form.querySelectorAll('input,select,textarea')].map(e=>({name:e.name,type:e.type,required:e.required,id:e.id,described:e.getAttribute('aria-describedby'),err:document.getElementById(e.getAttribute('aria-describedby')||'')?.textContent||null}))}:null;
      const footer=document.querySelector('footer.closing');
      const fr=footer.getBoundingClientRect();
      const overflow=[...footer.querySelectorAll('*')].filter(e=>shown(e)).map(e=>{const r=e.getBoundingClientRect(); return {sel:(e.id?('#'+e.id):e.tagName.toLowerCase()+'.'+(e.className&&e.className.toString().split(' ')[0]||'')), bottom:+r.bottom.toFixed(1), frBottom:+fr.bottom.toFixed(1), over:+(r.bottom-fr.bottom).toFixed(1)};}).filter(x=>x.over>2).sort((a,b)=>b.over-a.over).slice(0,8);
      return {w:innerWidth,h:innerHeight,scrollH:document.documentElement.scrollHeight,rects,pairs,formInfo,footerOverflow:overflow};
    })()`);
    console.log(`=== ${W}x${H} ===`);
    console.log(JSON.stringify(out, null, 2));
  }
  ws.close();
} finally {
  clearTimeout(guard);
  kill();
}
