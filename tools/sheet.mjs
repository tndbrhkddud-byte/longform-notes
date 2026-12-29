// 멈춘 화면 표:  node tools/sheet.mjs <이름> out/표.png 6 0.2 0.8 1.5 …      (칸 수, 볼 초들)
// 모든 예시 한 번에: node tools/sheet.mjs all out/all.png 4                 (예시마다 네 순간)
// 다른 입구 파일: ENTRY=src/내파일.jsx node tools/sheet.mjs …               (python과 Pillow가 있어야 함)
// 빠른 이유: public 폴더를 복사하지 않고 그 자리에서 읽고, rspack으로 묶고, 브라우저 하나를 같이 쓴다.
import {bundle} from '@remotion/bundler'; import * as R from '@remotion/renderer';
import http from 'http'; import fs from 'fs'; import os from 'os'; import path from 'path'; import {execFileSync} from 'child_process';
const root = path.dirname(import.meta.dirname), [comp, out, cols = '6', ...ts] = process.argv.slice(2);
if (!out || (comp !== 'all' && !ts.length)) { console.error('쓰는 법: node tools/sheet.mjs <이름|all> <결과.png> <칸> 초 초 …'); process.exit(2); }
const pub = path.join(root, 'public'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet_')), empty = path.join(tmp, 'e'), shots = path.join(tmp, 's'); fs.mkdirSync(empty); fs.mkdirSync(shots); fs.mkdirSync(path.dirname(path.resolve(out)), {recursive: true});
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff2': 'font/woff2'};
let br, srv, bad = 0; const miss = new Set();
try {
  const b = await bundle({entryPoint: path.join(root, process.env.ENTRY || 'src/demo.jsx'), rootDir: root, publicDir: empty, outDir: path.join(tmp, 'b'), rspack: true});
  srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), P = u.startsWith('/public/'), base = P ? pub : b, f = path.join(base, P ? u.slice(8) : u === '/' ? 'index.html' : u);
    if (!f.startsWith(base + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (P) miss.add(u); r.writeHead(404); return r.end(); }
    r.writeHead(200, {'content-type': mime[path.extname(f).toLowerCase()] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r); });
  await new Promise((k) => srv.listen(0, '127.0.0.1', k)); const serveUrl = `http://127.0.0.1:${srv.address().port}/index.html`;
  br = await R.openBrowser('chrome'); const all = await R.getCompositions(serveUrl, {puppeteerInstance: br, logLevel: 'error'});
  const jobs = all.filter((c) => comp === 'all' || c.id === comp).flatMap((c) => comp === 'all' ? [.2, .45, .7, .95].map((k) => [c, Math.floor(k * (c.durationInFrames - 1))]) : ts.map((t) => [c, Math.min(c.durationInFrames - 1, Math.round(t * c.fps))]));
  if (!jobs.length) throw new Error(`「${comp}」 없음. 있는 것: ${all.map((c) => c.id).join(' ')}`);
  let n = 0; const one = async () => { while (n < jobs.length) { const i = n++, [composition, frame] = jobs[i]; await R.renderStill({serveUrl, composition, inputProps: composition.defaultProps, frame, scale: .25, output: path.join(shots, String(i).padStart(4, '0') + '.png'), puppeteerInstance: br, logLevel: 'error'}); } };
  await Promise.all([one(), one(), one()]);
  execFileSync(process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3'), ['-c', "import glob,sys\nfrom PIL import Image\nd,o,g=sys.argv[1:];g=int(g);I=[Image.open(f).convert('RGB') for f in sorted(glob.glob(d+'/*.png'))];w,h=I[0].size\nS=Image.new('RGB',(g*w,-(-len(I)//g)*h));[S.paste(m,(i%g*w,i//g*h)) for i,m in enumerate(I)];S.save(o)", shots, path.resolve(out), cols], {stdio: 'inherit'});
  console.log(out, jobs.length + '장');
} catch (e) { bad = 1; console.error(e?.stack || e); }
if (miss.size) { bad = 1; console.error('public에 없는 파일:', [...miss].join(' ')); }
await br?.close({silent: true}); srv?.close(); fs.rmSync(tmp, {recursive: true, force: true}); process.exit(bad);
