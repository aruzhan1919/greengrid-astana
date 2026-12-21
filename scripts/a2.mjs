// Run from the project root with npm run a2 (Node 22, macOS).
import { build, createServer, preview } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { spawn, spawnSync } from 'node:child_process';
import { arch, release, platform } from 'node:os';

const root = 'a2-results';
const host = '127.0.0.1';
const modes = ['before', 'after'];
const file = (name, value) => writeFileSync(root + '/' + name, JSON.stringify(value, null, 2));
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const port = mode => mode === 'before' ? 5173 : 5174;
const url = n => 'http://' + host + ':' + n + '/grid?a2=1';
const config = mode => ({ mode, cacheDir: 'node_modules/.vite-' + mode });
process.env.VITE_DATA_SOURCE = 'mock';
mkdirSync(root + '/screenshots', { recursive: true });

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn('npm', args, { stdio: 'inherit' });
    child.on('error', reject);
    child.on('exit', code => code === 0 ? resolve() : reject(Error('npm ' + args[0] + ' failed: ' + code)));
  });
}

async function compile(mode) {
  const dir = 'dist/' + mode;
  await build({ ...config(mode), build: { outDir: dir, manifest: true } });
  const manifest = read(dir + '/.vite/manifest.json');
  const entry = Object.keys(manifest).find(k => manifest[k].isEntry);
  const initial = new Set();
  function visit(key) {
    if (initial.has(key)) return;
    initial.add(key);
    (manifest[key].imports || []).forEach(visit);
  }
  visit(entry);
  const chunks = Object.entries(manifest).filter(([,v]) => v.file.endsWith('.js')).map(([key,v]) => {
    const bytes = readFileSync(dir + '/' + v.file);
    return { source:key, file:v.file, static:initial.has(key), bytes:bytes.length, gzip:gzipSync(bytes).length };
  });
  const sum = key => chunks.filter(c => c.static).reduce((s,c) => s+c[key],0);
  const result = { mode, staticBytes:sum('bytes'), staticGzip:sum('gzip'), chunks };
  file(mode + '-bundle.json', result);
  return result;
}

async function audit(mode, round) {
  const n = mode === 'before' ? 4173 : 4174;
  const server = await preview({ ...config(mode), build:{outDir:'dist/'+mode}, preview:{host,port:n,strictPort:true,open:false} });
  const name = mode + '-' + round;
  try {
    console.log('Lighthouse · ' + name);
    await run(['exec','--yes','--package=lighthouse@12','--','lighthouse',url(n),
      '--quiet','--preset=desktop','--only-categories=performance','--chrome-flags=--headless',
      '--output=json','--output-path=./'+root+'/'+name+'.json']);
    const r = read(root+'/'+name+'.json');
    if (r.runtimeError || r.categories.performance.score == null) throw Error(r.runtimeError?.message || 'No score');
    const shot = r.audits['final-screenshot']?.details?.data;
    if (shot?.startsWith('data:image/jpeg')) writeFileSync(root+'/'+name+'.jpg',Buffer.from(shot.split(',')[1],'base64'));
    const result = { mode,round,version:r.lighthouseVersion,chrome:r.userAgent,score:r.categories.performance.score*100 };
    for (const key of ['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift']) {
      const v = r.audits[key]?.numericValue;
      if (!Number.isFinite(v)) throw Error('Missing metric: '+key);
      result[key] = v;
    }
    return result;
  } finally {
    await new Promise(resolve => server.httpServer.close(resolve));
  }
}

if (!process.argv.includes('--dev')) {
  await run(['run','typecheck']);
  await run(['run','lint']);
  const info = { node: process.version, os: platform(), release:release(), cpu:arch(), bundles:[], runs:[] };
  for (const mode of modes) info.bundles.push(await compile(mode));
  file('summary.json',info);
  try {
    for (let round=1;round<=3;round++) {
      for (const mode of round===2 ? [...modes].reverse() : modes) {
        info.runs.push(await audit(mode,round));
        file('summary.json',info);
      }
    }
    const median = (mode,key) => info.runs.filter(r=>r.mode===mode).map(r=>r[key]).sort((a,b)=>a-b)[1];
    info.comparison = Object.keys(info.runs[0]).filter(k=>typeof info.runs[0][k]==='number' && k!=='round').map(metric=>{
      const before=median('before',metric),after=median('after',metric);
      return {metric,before,after,...(metric==='score'?{points:after-before}:{reductionPercent:before?100*(before-after)/before:null})};
    });
    file('summary.json',info);
    console.table(info.comparison);
  } catch (e) {
    console.warn('Lighthouse не завершён. Сохраните сообщение об ошибке. Ручная проверка доступна.', e.message);
  }
}
// Vite build sets NODE_ENV=production in this process. Profiler needs development React.
process.env.NODE_ENV = 'development';
for (const mode of modes) {
  const server = await createServer({ ...config(mode), server:{host,port:port(mode),strictPort:true,open:false} });
  await server.listen();
  console.log(mode, url(port(mode)));
}
console.log('Профилирование готово. Оставьте Terminal открытым. Остановка — Ctrl+C.');
if (platform()==='darwin') for (const mode of modes) spawnSync('open',['-a','Google Chrome',url(port(mode))]);
