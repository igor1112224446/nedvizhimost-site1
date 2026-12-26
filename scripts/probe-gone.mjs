// Пробный скрипт: можно ли из GitHub Actions понять, что объект снят у источника (адреса строим по id).
import fs from 'node:fs';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const listings = JSON.parse(fs.readFileSync('data/listings.json', 'utf8'));
function urlOf(l) {
  const [p, ...rest] = l.id.split('-'); const sid = rest.join('-'); const rent = l.deal === 'rent';
  if (p === 'kp') return `https://www.kupujemprodajem.com/nekretnine-${rent ? 'izdavanje' : 'prodaja'}/stanovi/x/oglas/${sid}`;
  if (p === 'fz') return `https://www.4zida.rs/${rent ? 'izdavanje' : 'prodaja'}-stanova/x/x/${sid}`;
  if (p === 'ho') return `https://www.halooglasi.com/nekretnine/${rent ? 'izdavanje' : 'prodaja'}-stanova/x/${sid}`;
  if (p === 'og') return `https://www.oglasi.rs/oglas/${sid}/x`;
  return '';
}
const fake = [{ id: 'kp-100000001', deal: 'rent' }, { id: 'kp-100000002', deal: 'sale' }, { id: 'fz-000000000000000000000001', deal: 'sale' }, { id: 'ho-5400000000001', deal: 'rent' }, { id: 'og-03-1000001', deal: 'rent' }];
const sample = [...fake.map((x) => ({ ...x, added: 'FAKE' }))];
for (const p of ['kp', 'fz', 'ho', 'og']) {
  const all = listings.filter((l) => l.id.startsWith(p + '-')).sort((a, b) => (a.added < b.added ? -1 : 1));
  sample.push(...all.slice(0, 10), ...all.slice(-4));
}
const MARKS = ['ne postoji', 'nije pronađen', 'istekao', 'neaktiv', 'uklonjen', 'obrisan', 'prodat', 'izdat', 'deaktiv', 'not found', '404', 'captcha', 'blocked', 'cf-chl', 'Just a moment', 'Access Denied', 'nije dostupan', 'više nije', 'arhiv'];
for (const l of sample) {
  const url = urlOf(l); if (!url) continue;
  let line;
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'sr,en;q=0.8' }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
    const t = await r.text();
    const title = (t.match(/<title[^>]*>([^<]{0,140})/i) || [])[1] || '';
    const lt = t.toLowerCase();
    const marks = MARKS.filter((m) => lt.includes(m.toLowerCase()));
    line = `${r.status} ${r.redirected ? 'REDIR ' + r.url : ''} len=${t.length} title="${title.trim().replace(/\s+/g, ' ')}" marks=[${marks.join('|')}]`;
  } catch (e) { line = 'ERR ' + (e.cause?.code || e.name || e.message); }
  console.log(`${l.id} ${l.deal} added=${l.added}\n   -> ${line}`);
  await sleep(1200);
}
