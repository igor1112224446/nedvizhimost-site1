// 17 городских общин Белграда и приведение района объекта к одной из них.
// Используют build.mjs (страницы районов) и scripts/record-known.mjs (память о снятых объектах).
export const BELGRADE = [
  ['barajevo', 'Бараево'], ['vozdovac', 'Вождовац'], ['vracar', 'Врачар'], ['grocka', 'Гроцка'], ['zvezdara', 'Звездара'],
  ['zemun', 'Земун'], ['lazarevac', 'Лазаревац'], ['mladenovac', 'Младеновац'], ['novi-beograd', 'Новый Белград'],
  ['obrenovac', 'Обреновац'], ['palilula', 'Палилула'], ['rakovica', 'Раковица'], ['savski-venac', 'Савски-Венац'],
  ['sopot', 'Сопот'], ['stari-grad', 'Старый город'], ['surcin', 'Сурчин'], ['cukarica', 'Чукарица'],
].map(([slug, name]) => ({ slug, name }));
export const BG_NAME = Object.fromEntries(BELGRADE.map((d) => [d.slug, d.name]));
// «opstina-zemun», «zemun-polje», «gradska-opstina-zemun» → «zemun»: одна община — одна строка в фильтре
export function normDistrict(raw) {
  const base = String(raw || '').toLowerCase().replace(/(^|-)(gradska-)?opstina(-|$)/g, '-').replace(/^-+|-+$/g, '');
  const match = (ds) => BELGRADE.find((d) => ds === d.slug || ds.startsWith(d.slug + '-') || ds.endsWith('-' + d.slug) || ds.includes('-' + d.slug + '-'));
  const hit = match(base) || match(base.replace(/(^|-)beograd$/, '').replace(/^-+|-+$/g, ''));
  return hit ? hit.slug : base.replace(/(^|-)beograd$/, '').replace(/^-+|-+$/g, '');
}
