#!/usr/bin/env node
// Убирает с сайта аренду, добавленную больше 30 дней назад (поле added), вместе с её фото.
// Продажу не трогает. Запускается каждый день в GitHub Actions перед загрузкой новых объектов из робота
// (.github/workflows/robot-sync.yml), можно запустить и вручную: node scripts/prune-rent.mjs
// Старые адреса таких объявлений worker.js перенаправляет в раздел «Аренда» (301), а не на 404.
// Срок можно поменять переменной RENT_DAYS (по умолчанию 30).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE_LISTINGS = path.join(ROOT, 'data', 'listings.json');
const FILE_SITE = path.join(ROOT, 'data', 'site.json');
const DAYS = Number(process.env.RENT_DAYS || 30);

const cutoff = new Date(Date.now() - DAYS * 864e5).toISOString().slice(0, 10);
const listings = JSON.parse(fs.readFileSync(FILE_LISTINGS, 'utf8'));
const old = listings.filter((l) => l.deal === 'rent' && l.added && l.added < cutoff);
const keep = listings.filter((l) => !old.includes(l));

if (old.length) {
  // Папки фото удаляем через git rm: в Actions фото не выкачиваются (sparse checkout), а в индексе они есть
  const dirs = old.map((l) => `photos/${l.id}`).filter((d) => /^photos\/[a-z0-9-]+$/.test(d));
  for (let i = 0; i < dirs.length; i += 200) {
    execFileSync('git', ['rm', '-r', '--sparse', '-q', '--ignore-unmatch', '--', ...dirs.slice(i, i + 200)], { cwd: ROOT, stdio: 'inherit' });
  }
  fs.writeFileSync(FILE_LISTINGS, JSON.stringify(keep, null, 1));
  const site = JSON.parse(fs.readFileSync(FILE_SITE, 'utf8'));
  site.updated = new Date().toISOString();
  fs.writeFileSync(FILE_SITE, JSON.stringify(site, null, 1));
}
console.log(`Аренда старше ${DAYS} дней (добавлена раньше ${cutoff}): убрано ${old.length}, осталось объектов ${keep.length}`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `removed=${old.length}\n`);
