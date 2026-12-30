// 電波なしで動かす仕組み。ファイルは中身の印(hash)ごとに保存し、
// 新しい版が出た時は「変わったファイルだけ」取りに行く。全部そろうまでは前の版のまま動く。
const VER = '89288fe11c6cd68b';
const STORE = 'matome-files', META = 'matome-meta';
const at = p => new URL(p, self.registration.scope).href;
const key = h => at('__f/' + h);
let MAP = null;
async function readMap(name) { const r = await (await caches.open(META)).match(at('__m/' + name)); return r ? r.json() : null; }
async function sha(buf) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16); }
async function getAll() {
  const res = await fetch(at('files.json?v=' + VER), { cache: 'no-store' });
  if (!res.ok) throw new Error('files.json');
  const j = await res.json();
  if (j.v !== VER) throw new Error('版が入れ替わりの途中');
  const c = await caches.open(STORE);
  const todo = [];
  for (const [p, h] of Object.entries(j.files)) if (!(await c.match(key(h)))) todo.push([p, h]);
  const work = async () => {
    for (let x; (x = todo.shift());) {
      const r = await fetch(at(x[0] + '?h=' + x[1]), { cache: 'no-store' });
      if (!r.ok) throw new Error(x[0]);
      const buf = await r.arrayBuffer();
      if (await sha(buf) !== x[1]) throw new Error('中身ちがい ' + x[0]);
      await c.put(key(x[1]), new Response(buf, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } }));
    }
  };
  await Promise.all([work(), work(), work()]);
  await (await caches.open(META)).put(at('__m/' + VER), new Response(JSON.stringify(j.files)));
}
self.addEventListener('install', e => e.waitUntil(getAll().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  MAP = await readMap(VER);
  const m = await caches.open(META);
  for (const r of await m.keys()) if (r.url !== at('__m/' + VER)) await m.delete(r);
  if (MAP) {
    const keep = new Set(Object.values(MAP).map(key)), c = await caches.open(STORE);
    for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL(self.registration.scope);
  if (e.request.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return;
  let p = decodeURIComponent(u.pathname.slice(base.pathname.length));
  if (p === 'files.json' || p === 'sw.js') return;
  if (p === '' || p.endsWith('/')) p += 'index.html';
  e.respondWith((async () => {
    MAP = MAP || await readMap(VER);
    const h = MAP && MAP[p];
    const hit = h && await (await caches.open(STORE)).match(key(h));
    return hit || fetch(e.request);
  })());
});
