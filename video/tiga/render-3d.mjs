// Render "Balon Janji" 3D. Dari folder kantor:
//   node video/tiga/render-3d.mjs <halaman.html> snap <keluar.jpg> <detik...>     → lembar kontak beberapa detik
//   node video/tiga/render-3d.mjs <halaman.html> video <keluar.mp4> [mulai] [akhir] → video bisu 30 fps (gambar saja)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
const akar = path.dirname(new URL(import.meta.url).pathname);
const tipe = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2'};
const srv = http.createServer((q, s) => {
  const f = path.join(akar, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(akar) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, {'content-type': tipe[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(s);
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const [halaman, mode, keluar, ...sisa] = process.argv.slice(2);
const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
const p = await b.newPage({viewport: {width: 720, height: 1280}, deviceScaleFactor: 1});
const log = []; p.on('pageerror', (e) => log.push('ERR ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') log.push(m.text()); });
await p.goto(`http://127.0.0.1:${srv.address().port}/${halaman}`);
await p.waitForFunction(() => window.siap === true, null, {timeout: 120000});
const foto = async (t) => { await p.evaluate((x) => window.gambar(x), t); return p.screenshot({type: 'jpeg', quality: 90}); };
try {
  if (mode === 'snap') {
    const dir = keluar.replace(/\.jpg$/, '') + '-frame'; fs.mkdirSync(dir, {recursive: true});
    const daftar = [];
    for (const s of sisa.map(Number)) { const f = path.join(dir, `t${s}.jpg`); fs.writeFileSync(f, await foto(s)); daftar.push(f); }
    const kolom = Math.min(6, daftar.length);
    await new Promise((ok, no) => {
      const args = ['-y', '-loglevel', 'error', ...daftar.flatMap((f) => ['-i', f]), '-filter_complex',
        daftar.map((_, i) => `[${i}:v]scale=240:-1,drawtext=text='${sisa[i]}s':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black[v${i}]`).join(';') + ';' +
        daftar.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${daftar.length}:layout=${daftar.map((_, i) => `${(i % kolom) * 240}_${Math.floor(i / kolom) * 427}`).join('|')}`, keluar];
      const f = spawn('ffmpeg', args, {stdio: 'inherit'}); f.on('close', (c) => (c ? no(new Error('ffmpeg ' + c)) : ok()));
    });
  } else {
    const fps = 30, mulai = Number(sisa[0] ?? 0), akhir = Number(sisa[1] ?? 90);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'veryfast', keluar], {stdio: ['pipe', 'inherit', 'inherit']});
    const n = Math.round((akhir - mulai) * fps); const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      const buf = await foto(mulai + i / fps);
      if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok));
      if (i % 150 === 0) { const det = (Date.now() - t0) / 1000; fs.writeFileSync(keluar + '.status', JSON.stringify({frame: i, dari: n, persen: Math.round((100 * i) / n), detik: Math.round(det)})); }
    }
    ff.stdin.end(); await new Promise((ok) => ff.on('close', ok));
    fs.writeFileSync(keluar + '.status', JSON.stringify({frame: n, dari: n, persen: 100, selesai: true, detik: Math.round((Date.now() - t0) / 1000)}));
  }
  console.log(JSON.stringify({keluar, log: log.slice(0, 8)}));
} finally { await b.close(); srv.close(); }
