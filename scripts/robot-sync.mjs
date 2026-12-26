// Раз в день забирает новые объекты из базы облачного робота halo-probe и добавляет их на сайт.
// Запускается в GitHub Actions (.github/workflows/robot-sync.yml), можно и вручную:
//   ROBOT_URL=https://halo-probe.<ваш>.workers.dev ROBOT_KEY=<ключ> node scripts/robot-sync.mjs
// Что делает: читает /export робота страницами по 50, переводит объект в формат data/listings.json,
// скачивает до MAX_PHOTOS фото в photos/<id>/N.jpg, дописывает новые объекты в data/listings.json.
// Уже опубликованные объекты (тот же id) не трогает. Где остановился, пишет в data/robot-sync.json.
// Ничего не коммитит сам: коммит и push делает workflow.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ROBOT_URL = String(process.env.ROBOT_URL || '').replace(/\/+$/, '');
const ROBOT_KEY = String(process.env.ROBOT_KEY || '');
const MAX_PHOTOS = Number(process.env.MAX_PHOTOS || 8);
const MAX_NEW = Number(process.env.MAX_NEW || 60); // за один запуск, чтобы не раздувать коммит
// Cloudflare (бесплатный план) принимает сайт до 20 000 файлов. Считаем фото + по странице на объект на каждом языке
// (PAGES: рус., англ., кит., тур. и серб.)
// + около 150 прочих файлов и не добавляем объекты сверх FILE_LIMIT, чтобы сборка сайта не сломалась.
const FILE_LIMIT = Number(process.env.FILE_LIMIT || 19500);
const PAGES = 5;
const DRY = process.env.DRY_RUN === '1';
const FILE_LISTINGS = path.join(ROOT, 'data', 'listings.json');
const FILE_STATE = path.join(ROOT, 'data', 'robot-sync.json');
const FILE_SITE = path.join(ROOT, 'data', 'site.json');
const FILE_URLS = path.join(ROOT, 'data', 'source-urls.json'); // id объекта -> адрес объявления у источника (для scripts/check-sources.mjs)

const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- справочники (как в роботе и на сайте) ----------
const PREFIX = { halo: 'ho', zida: 'fz', kp: 'kp', oglasi: 'og', fb: 'fb', facebook: 'fb', nekretnine: 'nk', imovina: 'im', indomio: 'in', cityexpert: 'ce' };
const PLACE_RU = {
  'beograd': 'Белград', 'novi beograd': 'Новый Белград', 'stari grad': 'Старый город', 'novi sad': 'Нови-Сад',
  'savski venac': 'Савски-Венац', 'centar': 'центр', 'dorćol': 'Дорчол', 'dorcol': 'Дорчол',
  'zvezdara': 'Звездара', 'palilula': 'Палилула', 'voždovac': 'Вождовац', 'vozdovac': 'Вождовац', 'zemun': 'Земун',
  'vračar': 'Врачар', 'vracar': 'Врачар', 'čukarica': 'Чукарица', 'cukarica': 'Чукарица', 'rakovica': 'Раковица',
  'grocka': 'Гроцка', 'surčin': 'Сурчин', 'surcin': 'Сурчин', 'mladenovac': 'Младеновац', 'barajevo': 'Бараево',
  'obrenovac': 'Обреновац', 'sopot': 'Сопот', 'lazarevac': 'Лазаревац',
};
const MAP_RU = [['dž', 'дж'], ['lj', 'ль'], ['nj', 'нь'], ['đ', 'дж'], ['ć', 'ч'], ['č', 'ч'], ['š', 'ш'], ['ž', 'ж'], ['a', 'а'], ['b', 'б'], ['c', 'ц'], ['d', 'д'], ['e', 'е'], ['f', 'ф'], ['g', 'г'], ['h', 'х'], ['i', 'и'], ['j', 'й'], ['k', 'к'], ['l', 'л'], ['m', 'м'], ['n', 'н'], ['o', 'о'], ['p', 'п'], ['r', 'р'], ['s', 'с'], ['t', 'т'], ['u', 'у'], ['v', 'в'], ['z', 'з'], ['w', 'в'], ['q', 'к'], ['x', 'кс'], ['y', 'и']];
function translitWord(w) {
  let out = ''; let i = 0; const lower = w.toLowerCase();
  while (i < w.length) {
    const pair = MAP_RU.find(([lat]) => lower.startsWith(lat, i));
    if (!pair) { out += w[i]; i++; continue; }
    const up = w[i] !== w[i].toLowerCase();
    let cyr = pair[1]; let step = pair[0].length;
    if (pair[0] === 'j' && /[aeiou]/.test(lower[i + 1] || '')) { cyr = { a: 'я', e: 'е', u: 'ю', o: 'йо', i: 'йи' }[lower[i + 1]]; step = 2; }
    else if ((pair[0] === 'lj' || pair[0] === 'nj') && /[aeiou]/.test(lower[i + 2] || '')) { cyr = pair[1][0] + { a: 'я', e: 'е', u: 'ю', o: 'ьо', i: 'и' }[lower[i + 2]]; step = 3; }
    i += step;
    out += up ? cyr[0].toUpperCase() + cyr.slice(1) : cyr;
  }
  return out;
}
function placeRu(s) {
  const c = String(s || '').replace(/^(gradska\s+)?opština\s+/i, '').replace(/\s*\((?:mesto|naselje|selo|grad|opština|opstina)\)/gi, '').trim();
  if (!c) return '';
  const known = PLACE_RU[c.toLowerCase()];
  if (known) return known;
  if (/[Ѐ-ӿ]/.test(c)) return c;
  return c.split(/(\s+|-|,)/).map((w) => (/^[A-Za-zČĆŽŠĐčćžšđ]+$/.test(w) ? translitWord(w) : w)).join('');
}
const LAT = { č: 'c', ć: 'c', š: 's', ž: 'z', đ: 'dj' };
const slugify = (s) => String(s || '').toLowerCase().replace(/[čćšžđ]/g, (c) => LAT[c]).normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const pick = (table, v) => { for (const [re, ru] of table) if (re.test(v || '')) return ru; return ''; };
const HEAT = [[/centraln|^cg\b/i, 'центральное'], [/eta[žz]n|^eg\b/i, 'автономное'], [/norve/i, 'норвежские радиаторы'], [/mermer/i, 'мраморные радиаторы'], [/akumulac|^ta\b/i, 'аккумуляционные печи'], [/gas/i, 'газовое'], [/toplotna pumpa/i, 'тепловой насос'], [/podno/i, 'тёплый пол'], [/struj|elektr/i, 'электрическое'], [/klima/i, 'кондиционер'], [/[čc]vrsto gorivo|drva|kaljev/i, 'твёрдое топливо']];
const FURN = [[/polu ?name[šs]ten/i, 'частично меблирована'], [/nename[šs]ten|prazan/i, 'без мебели'], [/name[šs]ten|opremljen/i, 'с мебелью']];
const STATE = [[/izgradnj/i, 'строится'], [/lux|luks/i, 'люкс'], [/renovir|adaptir/i, 'после ремонта'], [/izvorn|dobro|standard/i, 'в исходном состоянии']];
const BUILDING = [[/nova|novogradnj/i, 'дом современной постройки'], [/stara/i, 'старый фонд']];
const FEAT = [
  [/^klima/i, 'кондиционер'], [/useljiv/i, 'можно въехать сразу'], [/^terasa/i, 'терраса'], [/^internet/i, 'интернет'], [/depozit/i, 'депозит'],
  [/interfon/i, 'домофон'], [/katv|kablov/i, 'кабельное ТВ'], [/^parking|parking mesto/i, 'парковка'], [/^lift/i, 'лифт'], [/video ?nadzor/i, 'видеонаблюдение'],
  [/nije poslednji/i, 'не последний этаж'], [/gara[žz]n|gara[žz]a/i, 'гараж'], [/podrum/i, 'подвал'], [/topla voda|bojler/i, 'горячая вода'],
  [/nepu[šs]a/i, 'для некурящих'], [/lo[đd]a/i, 'лоджия'], [/ljubim/i, 'можно с животными'], [/uknji/i, 'есть право собственности'],
  [/student/i, 'подходит студентам'], [/invalid|kolica/i, 'доступ для колясок'], [/dupleks|dvoeta/i, 'двухуровневая'], [/energet/i, 'энергопаспорт'],
  [/francuski/i, 'французский балкон'], [/ba[šs]ta|dvori/i, 'с садом'], [/salon/i, 'салонная планировка'], [/potkrov|mansard/i, 'мансарда'],
  [/kamin/i, 'камин'], [/penthaus|penthouse/i, 'пентхаус'], [/^balkon/i, 'балкон'], [/bazen/i, 'бассейн'],
];
const ROOMS_WORD = { 1: 'однокомнатная', 2: 'двухкомнатная', 3: 'трёхкомнатная', 4: 'четырёхкомнатная' };
const num = (v) => { const m = String(v ?? '').replace(',', '.').match(/\d+(?:\.\d+)?/); return m ? Number(m[0]) : 0; };
const floorWord = (f) => {
  const s = String(f || '').trim();
  if (/^\d+$/.test(s)) return `${s}-й`;
  return { PR: 'приземный', VPR: 'высокий приземный', NPR: 'низкий приземный', SUT: 'полуподвал', PSUT: 'полуподвал', POT: 'мансарда' }[s.toUpperCase()] || '';
};

// ---------- объект робота → объект сайта ----------
export function toSite(l, today) {
  const site = String(l.site || '').toLowerCase();
  const prefix = PREFIX[site];
  const sid = String(l.sourceId || '').trim();
  if (!prefix || !sid) return null;
  const id = `${prefix}-${sid}`;
  const f = l.fields || {};
  const rent = /izdavanje|rent/i.test(l.deal || '') || /izdavanje/.test(l.sourceUrl || '');
  const deal = rent ? 'rent' : 'sale';
  const src = `${l.propertyType || ''} ${l.sourceUrl || ''}`.toLowerCase();
  const house = /ku[cć]a|kuca|kuce|vikendic/.test(src);
  const land = /plac|zemlji/.test(src);
  const commercial = /poslovn|lokal|kancelar|magacin/.test(src);
  const type = house || land ? 'house' : 'apartment';
  const isNew = /izgradnj/i.test(`${f['Stanje objekta'] || ''}`) || /novogradnj/i.test(`${f['Tip objekta'] || ''}`) && !rent;
  const cat = land ? 'land' : house ? 'house' : commercial ? 'commercial' : isNew && !rent ? 'new' : 'flat';
  const area = num(f['Kvadratura'] || f['Površina']) || null;
  const roomsN = num(f['Broj soba']);
  const rooms = roomsN || null;
  const roomsTxt = !roomsN ? '' : roomsN <= 0.5 ? 'студия' : roomsN >= 5 && !Number.isInteger(roomsN) ? '5+' : String(roomsN).replace('.', ',');
  let kind = house ? 'дом' : land ? 'участок' : commercial ? 'коммерческое помещение'
    : !roomsN ? 'квартира' : roomsN <= 0.5 ? 'студия' : Number.isInteger(roomsN) ? `${ROOMS_WORD[roomsN] || `${roomsN}-комнатная`} квартира` : `${String(roomsN).replace('.', ',')}-комнатная квартира`;
  const city = placeRu(l.city) || 'Белград';
  const district = placeRu(l.area) || city;
  const districtSlug = slugify(String(l.area || '').replace(/^(gradska\s+)?opština\s+/i, ''));
  const clean = (v) => (/©|openstreetmap|leaflet|mapbox|google/i.test(String(v || '')) ? '' : v);
  const location = placeRu(clean(l.location));
  const street = placeRu(clean(l.street));
  const facts = [];
  if (area) facts.push(['Площадь', `${area} м²`]);
  if (roomsTxt && type === 'apartment') facts.push(['Комнат', roomsTxt]);
  const fl = floorWord(f['Sprat']); const tot = num(f['Ukupna spratnost']);
  if (fl && type === 'apartment') facts.push(['Этаж', tot ? `${fl} из ${tot}` : fl]);
  const heat = [...new Set(String(f['Grejanje'] || '').split(/[,/]/).map((x) => pick(HEAT, x.trim())).filter(Boolean))].join(', ');
  if (heat) facts.push(['Отопление', heat]);
  const furn = pick(FURN, f['Nameštenost']); if (furn) facts.push(['Мебель', furn]);
  const state = pick(STATE, f['Stanje objekta']); if (state) facts.push(['Состояние', state]);
  const building = pick(BUILDING, f['Tip objekta']); if (building) facts.push(['Дом', building]);
  const bills = num(f['Mesečne režije']); if (bills && rent) facts.push(['Коммунальные', `около ${bills} € в месяц`]);
  const features = [...new Set((l.features || []).map((x) => pick(FEAT, String(x).trim())).filter(Boolean))];
  const price = num(l.price) || null;
  const where = [location, district !== location ? district : ''].filter(Boolean).join(', ');
  const title = `${rent ? 'Аренда' : 'Продажа'}: ${kind}${area ? `, ${area} м²` : ''}${where ? `, ${where}` : ''}`;
  const text = `${rent ? 'Сдаётся' : 'Продаётся'} ${kind}${area ? ` площадью ${area} м²` : ''} в районе ${location || district}.`
    + (price ? ` ${rent ? 'Аренда' : 'Цена'} ${price.toLocaleString('ru-RU')} €${rent ? ' в месяц' : ''}.` : '');
  const geo = l.geo && Number.isFinite(+l.geo.lat) && Number.isFinite(+l.geo.lng) && +l.geo.lat ? { lat: +l.geo.lat, lng: +l.geo.lng } : null;
  const slug = [id, rent ? 'izdavanje' : 'prodaja', house ? 'kuca' : land ? 'plac' : 'stan', slugify(clean(l.location) || l.area)].filter(Boolean).join('-');
  return {
    id, slug, deal, type, cat, title, kind, price, area, rooms, city, district, districtSlug, location, street, geo,
    facts, features, text, originalLang: 'sr', original: String(l.description || '').slice(0, 4000),
    photos: 0, added: today, updated: today,
  };
}

// ---------- сеть ----------
async function getJson(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { accept: 'application/json' } });
      if (r.status === 401) throw Object.assign(new Error('Робот не принял ключ (401). Проверьте секрет ROBOT_KEY.'), { fatal: true });
      if (!r.ok) throw new Error(`Робот ответил ${r.status}`);
      return await r.json();
    } catch (e) {
      if (e.fatal || i === 2) throw e;
      await sleep(3000 * (i + 1));
    }
  }
}
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
async function getImage(urls) {
  for (const u of urls || []) {
    try {
      const r = await fetch(u, { headers: { 'user-agent': UA, accept: 'image/jpeg,image/*' } });
      if (!r.ok) continue;
      const type = r.headers.get('content-type') || '';
      if (!/^image\//.test(type)) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 2000 || buf.length > 8e6) continue;
      // сайт отдаёт фото как N.jpg; webp/png браузер покажет по содержимому, но держим jpg там, где он есть
      return buf;
    } catch { /* следующий адрес */ }
  }
  return null;
}

// ---------- основной ход ----------
function photoFiles() {
  try { return execSync('git ls-files -- photos', { cwd: ROOT, maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n').filter(Boolean).length; }
  catch { return 0; }
}

async function main() {
  if (!ROBOT_URL || !ROBOT_KEY) throw new Error('Нужны переменные ROBOT_URL и ROBOT_KEY');
  const listings = readJson(FILE_LISTINGS, []);
  let files = photoFiles() + PAGES * listings.length + 150;
  let full = false;
  const known = new Set(listings.map((l) => l.id));
  const state = readJson(FILE_STATE, { after: 0 });
  const today = new Date().toISOString().slice(0, 10);
  let after = Number(state.after) || 0;
  const added = [];
  const urls = readJson(FILE_URLS, {});
  let seen = 0; let skipped = 0;
  for (let page = 0; page < 200 && added.length < MAX_NEW; page++) {
    const u = new URL(ROBOT_URL + '/export');
    u.searchParams.set('key', ROBOT_KEY); u.searchParams.set('after', String(after)); u.searchParams.set('limit', '50');
    const data = await getJson(u.toString());
    const items = Array.isArray(data.items) ? data.items : [];
    if (!items.length) break;
    for (const it of items) {
      const l = it.listing || {};
      // аренда дешевле 100 € почти всегда цена за сутки или за койку, на сайте она читалась бы как месячная
      const lowRent = /izdavanje/i.test(l.deal || '') && num(l.price) && num(l.price) < 100;
      const s = /agenc|agencij|investitor/i.test(l.advertiser || '') || lowRent ? null : toSite(l, today);
      if (s && !known.has(s.id) && files + MAX_PHOTOS + PAGES > FILE_LIMIT) { full = true; break; } // этот объект возьмём в следующий раз
      seen++;
      after = Math.max(after, Number(it.foundAt) || 0);
      if (s && /^https:\/\/[a-z0-9.-]+\//i.test(l.sourceUrl || '')) urls[s.id] = String(l.sourceUrl);
      if (!s || known.has(s.id)) { skipped++; continue; }
      if (!DRY) {
        const dir = path.join(ROOT, 'photos', s.id);
        let n = 0;
        for (const p of (it.photos || []).slice(0, MAX_PHOTOS + 5)) {
          if (n >= MAX_PHOTOS) break;
          const buf = await getImage(p.urls || (p.url ? [p.url] : []));
          if (!buf) continue;
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, `${++n}.jpg`), buf);
          await sleep(300);
        }
        s.photos = n;
      }
      if (!s.photos && !DRY) { skipped++; continue; } // без фото объект на сайт не ставим
      listings.unshift(s); known.add(s.id); added.push(s.id); files += s.photos + PAGES;
      if (added.length >= MAX_NEW) break;
    }
    if (full) break;
  }
  console.log(`Просмотрено у робота: ${seen}, новых на сайт: ${added.length}, пропущено (уже есть, агентство или без фото): ${skipped}`);
  if (full) console.log(`ВНИМАНИЕ: на сайте около ${files} файлов, лимит ${FILE_LIMIT}. Новые объекты больше не добавляются, нужно убрать старые объекты или перейти на платный план Cloudflare.`);
  if (DRY) { console.log('Пробный запуск: файлы не менялись'); return; }
  fs.writeFileSync(FILE_STATE, JSON.stringify({ after }, null, 1) + '\n');
  const onSite = new Set(listings.map((l) => l.id));
  fs.writeFileSync(FILE_URLS, JSON.stringify(Object.fromEntries(Object.entries(urls).filter(([id]) => onSite.has(id))), null, 1) + '\n');
  if (added.length) {
    fs.writeFileSync(FILE_LISTINGS, JSON.stringify(listings, null, 1));
    const site = readJson(FILE_SITE, {});
    site.updated = new Date().toISOString();
    fs.writeFileSync(FILE_SITE, JSON.stringify(site, null, 1));
  }
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `added=${added.length}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => { console.error(e.message || e); process.exit(1); });
}
