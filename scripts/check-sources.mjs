#!/usr/bin/env node
// Раз в день проверяет каждый объект сайта у источника и убирает те, что там сняты или проданы, вместе с фото.
// Запускается в GitHub Actions (.github/workflows/robot-sync.yml), можно и вручную: node scripts/check-sources.mjs
//   DRY_RUN=1 — только показать, что было бы убрано, ничего не менять.
//
// Как проверяется (адрес объявления строится по номеру в id объекта):
//   fz- 4zida.rs       — напрямую; на снятое объявление 4zida отвечает заглушкой с переходом ?redirection=not-found.
//   og- oglasi.rs      — напрямую; живое открывается по своему адресу /oglas/<номер>/…, снятое уводит в раздел.
//   ho- Halo Oglasi, kp- KupujemProdajem — эти сайты не пускают серверы GitHub, поэтому через сайт:
//        <SITE_URL>/api/src-check (worker.js открывает объявление из сети Cloudflare).
//        Halo открывает объявление только по настоящему адресу (с названием), по одному номеру отвечает 404.
//        Поэтому Halo проверяется только для объектов, чей адрес известен (data/source-urls.json: его пишет
//        robot-sync.mjs, а недостающие этот скрипт один раз добирает у робота, если заданы ROBOT_URL и ROBOT_KEY).
//        KupujemProdajem не пускает и сеть Cloudflare (403), такие объекты остаются «не знаю».
// Защита от ошибок:
//   - объект убирается, только если «снят» показали MISSES проверок подряд в разные дни (по умолчанию 2);
//   - ошибка сети, блокировка, проверка «вы человек?», непонятный ответ — это «не знаю», счётчик не растёт и не сбрасывается;
//   - если в один день у одного источника «снятыми» выходит больше MAX_SHARE от проверенных (по умолчанию 30%),
//     значит, источник что-то поменял: с этого источника в этот день ничего не убираем;
//   - не больше MAX_REMOVE объектов за запуск (по умолчанию 150).
// Старые адреса убранных объектов worker.js перенаправляет в раздел «Аренда» или «Продажа» (301).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE_LISTINGS = path.join(ROOT, 'data', 'listings.json');
const FILE_SITE = path.join(ROOT, 'data', 'site.json');
const FILE_STATE = path.join(ROOT, 'data', 'source-check.json');
const FILE_URLS = path.join(ROOT, 'data', 'source-urls.json');
const ROBOT_URL = String(process.env.ROBOT_URL || '').replace(/\/+$/, '');
const ROBOT_KEY = String(process.env.ROBOT_KEY || '');
const ROBOT_PREFIX = { halo: 'ho', zida: 'fz', kp: 'kp', oglasi: 'og', imovina: 'im' };
const SITE_URL = String(process.env.SITE_URL || 'https://maxisgroup-serbia.com').replace(/\/+$/, '');
const DRY = process.env.DRY_RUN === '1';
const VERBOSE = process.env.VERBOSE === '1';
const MISSES = Number(process.env.MISSES || 2);
const MAX_SHARE = Number(process.env.MAX_SHARE || 0.3);
const MAX_REMOVE = Number(process.env.MAX_REMOVE || 150);
const ONLY = String(process.env.SOURCES || 'fz,og,ho,kp').split(',').map((s) => s.trim()).filter(Boolean);
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const NAMES = { fz: '4zida', og: 'oglasi.rs', ho: 'Halo Oglasi', kp: 'KupujemProdajem' };
const PAUSE = { fz: 900, og: 900, ho: 1200, kp: 2500 };

const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);

async function get(url, opts = {}) {
  return fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), ...opts, headers: { 'user-agent': UA, 'accept-language': 'sr,en;q=0.8', ...(opts.headers || {}) } });
}
const titleOf = (t) => ((t.match(/<title[^>]*>([^<]{0,160})/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
const challenge = (t) => /just a moment|cf-chl|captcha|your request was blocked|access denied/i.test(t.slice(0, 20000));

// Ответ: { state: 'live' | 'gone' | 'unknown', why }
const CHECK = {
  async fz(l, sid) {
    const r = await get(`https://www.4zida.rs/${l.deal === 'rent' ? 'izdavanje' : 'prodaja'}-stanova/x/x/${sid}`, { headers: { accept: 'text/html' } });
    const t = await r.text();
    if (r.status !== 200 || challenge(t)) return { state: 'unknown', why: `HTTP ${r.status}` };
    const title = titleOf(t);
    if (title && t.includes(sid)) return { state: 'live', why: title };
    // снятое: 4zida отдаёт страницу-заглушку с переходом на ?redirection=not-found («Traženi oglas ne postoji»)
    if (!title && t.includes('redirection=not-found')) return { state: 'gone', why: '4zida: «Traženi oglas ne postoji»' };
    return { state: 'unknown', why: `title=${title ? 'есть' : 'нет'}, номер на странице=${t.includes(sid)}` };
  },
  async og(l, sid) {
    const r = await get(`https://www.oglasi.rs/oglas/${sid}/x`, { headers: { accept: 'text/html' } });
    const t = await r.text();
    if (r.status !== 200 || challenge(t)) return { state: 'unknown', why: `HTTP ${r.status}` };
    const u = new URL(r.url);
    if (u.hostname.endsWith('oglasi.rs') && u.pathname.startsWith(`/oglas/${sid}/`)) return { state: 'live', why: titleOf(t) };
    if (u.hostname.endsWith('oglasi.rs') && !u.pathname.startsWith('/oglas/') && !t.includes(sid)) return { state: 'gone', why: `перевод в ${u.pathname}` };
    return { state: 'unknown', why: r.url };
  },
  async ho(l, sid) {
    const u = URLS[l.id];
    if (!u || !/^https:\/\/www\.halooglasi\.com\//.test(u) || !u.includes(sid)) return { state: 'unknown', why: 'адрес объявления на Halo неизвестен' };
    return viaSite(l, u);
  },
  async kp(l) { return viaSite(l); },
};
let URLS = {};
async function viaSite(l, u) {
  const r = await get(`${SITE_URL}/api/src-check?id=${encodeURIComponent(l.id)}&deal=${l.deal === 'sale' ? 'sale' : 'rent'}${u ? `&u=${encodeURIComponent(u)}` : ''}`, { headers: { accept: 'application/json' } });
  if (r.status !== 200) return { state: 'unknown', why: `сайт ответил ${r.status}` };
  const d = await r.json();
  const info = `HTTP ${d.status} ${d.idInUrl ? 'номер в адресе' : 'без номера в адресе'} «${d.title || ''}»`;
  if (!d.status || d.challenge || d.status === 403 || d.status === 429 || d.status >= 500) return { state: 'unknown', why: d.challenge ? 'проверка «вы человек?» / блокировка' : info };
  // у Halo адрес строится для квартир; для домов, участков и помещений «не найдено» может значить «не та рубрика»
  if (l.id.startsWith('ho-') && !['flat', 'new'].includes(l.cat) && d.status !== 200) return { state: 'unknown', why: `${info} (не квартира, не уверен)` };
  if (d.status === 404 || d.status === 410 || (d.notFound || []).length) return { state: 'gone', why: `${info} ${(d.notFound || []).join(', ')}`.trim() };
  if (d.status === 200 && d.idInUrl && d.idInPage) return { state: 'live', why: info };
  if (d.status === 200 && !d.idInUrl && !d.idInPage) return { state: 'gone', why: `перевод на ${d.final}` };
  return { state: 'unknown', why: info };
}

// Один раз добрать у робота адреса Halo для объектов, добавленных до того, как robot-sync стал их запоминать
async function backfillUrls(listings, state) {
  const need = listings.filter((l) => l.id.startsWith('ho-') && !URLS[l.id]).length;
  if (!need || state.urlsBackfilled || !ROBOT_URL || !ROBOT_KEY) return;
  let after = 1; let pages = 0; let found = 0;
  try {
    for (; pages < 400; pages++) {
      const u = new URL(ROBOT_URL + '/export'); u.searchParams.set('key', ROBOT_KEY); u.searchParams.set('after', String(after)); u.searchParams.set('limit', '50');
      const r = await fetch(u, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(60000) });
      if (!r.ok) throw new Error(`робот ответил ${r.status}`);
      const items = (await r.json()).items || [];
      if (!items.length) break;
      for (const it of items) {
        const l = it.listing || {}; const p = ROBOT_PREFIX[String(l.site || '').toLowerCase()]; const sid = String(l.sourceId || '').trim();
        if (p && sid && /^https:\/\//.test(l.sourceUrl || '') && !URLS[`${p}-${sid}`]) { URLS[`${p}-${sid}`] = String(l.sourceUrl); found++; }
        after = Math.max(after, Number(it.foundAt) || 0);
      }
    }
    state.urlsBackfilled = today;
    console.log(`Адреса у робота: просмотрено страниц ${pages}, добавлено адресов ${found}`);
  } catch (e) { console.log(`Адреса у робота добрать не удалось (${e.message}), попробую в следующий раз`); }
}

async function main() {
  const listings = readJson(FILE_LISTINGS, []);
  const state = readJson(FILE_STATE, { misses: {} });
  URLS = readJson(FILE_URLS, {});
  await backfillUrls(listings, state);
  const misses = state.misses || {};
  const bySrc = {};
  for (const l of listings) {
    const [p, ...rest] = l.id.split('-');
    if (!CHECK[p] || !ONLY.includes(p)) continue;
    (bySrc[p] ||= []).push([l, rest.join('-')]);
  }
  const stats = {};
  const goneToday = {};
  // источники проверяем параллельно, внутри источника — по одному с паузой
  await Promise.all(Object.entries(bySrc).map(async ([p, items]) => {
    const s = (stats[p] = { checked: items.length, live: 0, gone: 0, unknown: 0 });
    goneToday[p] = [];
    let blockedRow = 0;
    for (const [l, sid] of items) {
      let res;
      try { res = await CHECK[p](l, sid); } catch (e) { res = { state: 'unknown', why: e.cause?.code || e.name || e.message }; }
      s[res.state]++;
      if (res.state === 'gone') goneToday[p].push([l, res.why]);
      if (res.state === 'live') delete misses[l.id];
      if (VERBOSE || res.state === 'gone') console.log(`${p} ${l.id} ${l.deal} → ${res.state}: ${res.why}`);
      // источник нас не пускает: 25 «не знаю» подряд без единого ответа — дальше не мучаем его сегодня
      if (/неизвестен/.test(res.why)) continue; // ничего не спрашивали — и паузы не нужно
      blockedRow = res.state === 'unknown' ? blockedRow + 1 : 0;
      if (blockedRow >= 25 && !s.live && !s.gone) { s.unknown += items.length - s.unknown; s.stopped = true; console.log(`${NAMES[p]}: не отвечает (${res.why}), проверка источника пропущена`); break; }
      await sleep(PAUSE[p]);
    }
  }));

  const remove = [];
  for (const [p, list] of Object.entries(goneToday)) {
    const s = stats[p];
    const answered = s.live + s.gone;
    if (list.length > 5 && list.length > answered * MAX_SHARE) {
      console.log(`ВНИМАНИЕ: ${NAMES[p]} — «снятыми» вышло ${list.length} из ${answered}. Похоже, сайт источника изменился; с него сегодня ничего не убираю.`);
      s.suspicious = true;
      continue;
    }
    for (const [l, why] of list) {
      const m = misses[l.id] || { n: 0, first: today, last: '' };
      if (m.last !== today) { m.n++; m.last = today; }
      m.why = why;
      misses[l.id] = m;
      if (m.n >= MISSES) remove.push(l);
    }
  }
  // счётчики объектов, которых на сайте уже нет, не храним
  const ids = new Set(listings.map((l) => l.id));
  for (const id of Object.keys(misses)) if (!ids.has(id)) delete misses[id];

  const cut = remove.slice(0, MAX_REMOVE);
  for (const [p, s] of Object.entries(stats)) {
    console.log(`${NAMES[p]}: проверено ${s.checked}, на месте ${s.live}, снято ${s.gone}, не удалось проверить ${s.unknown}${s.suspicious ? ' (подозрительно много снятых — пропущено)' : ''}`);
  }
  const sale = cut.filter((l) => l.deal === 'sale').length;
  console.log(`Убрать с сайта (сняты у источника ${MISSES} проверки подряд): ${cut.length} (продажа ${sale}, аренда ${cut.length - sale})`);
  for (const l of cut) console.log(`  − ${l.id} ${l.title}`);
  if (DRY) { console.log('Пробный запуск: файлы не менялись'); return; }

  if (cut.length) {
    const drop = new Set(cut.map((l) => l.id));
    const dirs = cut.map((l) => `photos/${l.id}`).filter((d) => /^photos\/[a-z0-9-]+$/.test(d));
    for (let i = 0; i < dirs.length; i += 200) {
      execFileSync('git', ['rm', '-r', '--sparse', '-q', '--ignore-unmatch', '--', ...dirs.slice(i, i + 200)], { cwd: ROOT, stdio: 'inherit' });
    }
    fs.writeFileSync(FILE_LISTINGS, JSON.stringify(listings.filter((l) => !drop.has(l.id)), null, 1));
    const site = readJson(FILE_SITE, {});
    site.updated = new Date().toISOString();
    fs.writeFileSync(FILE_SITE, JSON.stringify(site, null, 1));
    for (const id of drop) delete misses[id];
  }
  const left = new Set(readJson(FILE_LISTINGS, []).map((l) => l.id));
  fs.writeFileSync(FILE_URLS, JSON.stringify(Object.fromEntries(Object.entries(URLS).filter(([id]) => left.has(id))), null, 1) + '\n');
  fs.writeFileSync(FILE_STATE, JSON.stringify({ checked: today, urlsBackfilled: state.urlsBackfilled, stats, misses }, null, 1) + '\n');
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `gone=${cut.length}\n`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
