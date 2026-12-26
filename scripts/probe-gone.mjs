// Пробный скрипт: проверяет, можно ли из GitHub Actions понять, что объект снят у источника.
import fs from 'node:fs';
const ROBOT_URL = String(process.env.ROBOT_URL || '').replace(/\/+$/, '');
const ROBOT_KEY = String(process.env.ROBOT_KEY || '');
const PREFIX = { halo: 'ho', zida: 'fz', kp: 'kp', oglasi: 'og', fb: 'fb', facebook: 'fb', nekretnine: 'nk', imovina: 'im', indomio: 'in', cityexpert: 'ce' };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const listings = JSON.parse(fs.readFileSync('data/listings.json', 'utf8'));
const site = new Map(listings.map((l) => [l.id, l]));
const map = new Map();
for (const a of [1, 1700000000000, 1760000000000, 1780000000000, 1790000000000, 1793000000000, 1795000000000, 1796500000000, 1797500000000, 1798000000000, 1798104774534]) {
  for (const lim of [50, 5, 1]) {
    const u = new URL(ROBOT_URL + '/export'); u.searchParams.set('key', ROBOT_KEY); u.searchParams.set('after', String(a)); u.searchParams.set('limit', String(lim));
    const r = await fetch(u); const t = await r.text(); let n = '?'; let f = '';
    try { const d = JSON.parse(t); n = (d.items || []).length; f = d.items?.[0] ? new Date(d.items[0].foundAt).toISOString() : ''; } catch {}
    console.log('try after', a, new Date(a).toISOString().slice(0, 10), 'limit', lim, '->', r.status, 'items', n, f, r.ok ? '' : t.slice(0, 200).replace(ROBOT_KEY, '***'));
  }
}
const itemKeys = new Set(); const listingKeys = new Set(); const statusVals = {};
let after = Number(process.env.AFTER || 1); let rows = 0;
for (let page = 0; page < 400; page++) {
  const u = new URL(ROBOT_URL + '/export'); u.searchParams.set('key', ROBOT_KEY); u.searchParams.set('after', String(after)); u.searchParams.set('limit', '50');
  const r = await fetch(u); if (!r.ok) { console.log('export status', r.status); break; }
  const raw = await r.text(); let d = {}; try { d = JSON.parse(raw); } catch {} const items = d.items || []; if (!items.length) { console.log('empty page', page, 'after', after, 'keys', Object.keys(d).join(','), 'raw', raw.slice(0, 300).replace(ROBOT_KEY, '***')); break; }
  for (const it of items) {
    rows++; Object.keys(it).forEach((k) => itemKeys.add(k)); const l = it.listing || {}; Object.keys(l).forEach((k) => listingKeys.add(k));
    for (const k of ['status', 'state', 'active', 'removed', 'gone', 'lastSeen', 'seenAt']) { const v = it[k] ?? l[k]; if (v !== undefined) { const kk = k + '=' + (typeof v === 'number' && v > 1e9 ? 'ts' : String(v)); statusVals[kk] = (statusVals[kk] || 0) + 1; } }
    const id = `${PREFIX[String(l.site || '').toLowerCase()]}-${String(l.sourceId || '').trim()}`;
    if (l.sourceUrl) map.set(id, l.sourceUrl);
    after = Math.max(after, Number(it.foundAt) || 0);
  }
}
console.log('robot rows', rows, 'with url', map.size);
console.log('item keys', [...itemKeys].join(','));
console.log('listing keys', [...listingKeys].join(','));
console.log('status-like', JSON.stringify(statusVals));
const by = {};
for (const l of listings) { const p = l.id.split('-')[0]; by[p] ||= { total: 0, url: 0, sale: 0, saleUrl: 0 }; by[p].total++; if (l.deal === 'sale') by[p].sale++; if (map.has(l.id)) { by[p].url++; if (l.deal === 'sale') by[p].saleUrl++; } }
console.log('site coverage', JSON.stringify(by));
// образец: по 12 на источник, половина самые старые
const N = Number(process.env.SAMPLE || 12);
for (const p of Object.keys(by)) {
  const withUrl = listings.filter((l) => l.id.startsWith(p + '-') && map.has(l.id)).sort((a, b) => (a.added < b.added ? -1 : 1));
  const sample = [...withUrl.slice(0, N / 2), ...withUrl.slice(-N / 2)];
  for (const l of sample) {
    const url = map.get(l.id);
    let line;
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'sr,en;q=0.8' }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
      const t = await r.text();
      const title = (t.match(/<title[^>]*>([^<]{0,120})/i) || [])[1] || '';
      const marks = ['ne postoji', 'nije pronađen', 'nije pronaden', 'istekao', 'neaktivan', 'uklonjen', 'obrisan', 'prodat', 'izdat', 'deaktiv', 'not found', 'captcha', 'blocked', 'cf-chl', 'Just a moment', 'Access Denied', 'Oglas nije', 'oglas je']
        .filter((m) => t.toLowerCase().includes(m.toLowerCase()));
      line = `${r.status} ${r.redirected ? 'REDIR ' + r.url : ''} len=${t.length} title="${title.trim().replace(/\s+/g, ' ')}" marks=[${marks.join('|')}]`;
    } catch (e) { line = 'ERR ' + (e.cause?.code || e.name || e.message); }
    console.log(`${l.id} ${l.deal} added=${l.added} ${url}\n   -> ${line}`);
    await sleep(1500);
  }
}
