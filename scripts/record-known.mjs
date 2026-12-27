#!/usr/bin/env node
// Запоминает сделку и район каждого объекта, который был на сайте: data/known.json, «id»: «rent/vracar».
// Когда объект снимут, сборка по этой записи отправит его старый адрес на страницу района, а не в общий каталог.
// Запускается каждый день в GitHub Actions до удаления старых объектов (.github/workflows/robot-sync.yml).
// Вручную: node scripts/record-known.mjs [другой listings.json ...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BELGRADE, BG_NAME, normDistrict } from './districts.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'data', 'known.json');
let known = {};
if (fs.existsSync(FILE)) known = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const districtOf = (l) => {
  const ds = normDistrict(l.districtSlug);
  if (BG_NAME[ds]) return ds;
  return BELGRADE.find((d) => [l.city, l.location, l.street].some((v) => String(v || '').trim().toLowerCase() === d.name.toLowerCase()))?.slug || '';
};
const files = process.argv.length > 2 ? process.argv.slice(2) : [path.join(ROOT, 'data', 'listings.json')];
const before = Object.keys(known).length;
for (const f of files) {
  for (const l of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    if (!l?.id || !['rent', 'sale'].includes(l.deal)) continue;
    const ds = districtOf(l);
    if (ds || !known[l.id]) known[l.id] = ds ? `${l.deal}/${ds}` : l.deal;
  }
}
fs.writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.entries(known).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + '\n');
console.log(`Память об объектах: было ${before}, стало ${Object.keys(known).length}`);
