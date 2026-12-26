// Китайская (zh, упрощённая), турецкая (tr) и сербская (sr, латиница) версии сайта: таблицы для i18n.mjs.
// Устроено так же, как английская версия: готовая русская страница переводится по словарю i18n/zh.json, i18n/tr.json или i18n/sr.json,
// а характеристики объектов, шаблонные фразы с числами и тексты объявлений — по таблицам ниже.
// Названия районов и улиц остаются латиницей, как в Сербии (кроме Белграда, Нового Белграда, Сербии и Нови-Сада).

const DISTRICTS_LAT = {
  'Бараево': 'Barajevo', 'Вождовац': 'Voždovac', 'Врачар': 'Vračar', 'Гроцка': 'Grocka', 'Звездара': 'Zvezdara', 'Земун': 'Zemun',
  'Лазаревац': 'Lazarevac', 'Младеновац': 'Mladenovac', 'Обреновац': 'Obrenovac', 'Палилула': 'Palilula',
  'Раковица': 'Rakovica', 'Савски-Венац': 'Savski Venac', 'Сопот': 'Sopot', 'Старый город': 'Stari Grad', 'Сурчин': 'Surčin', 'Чукарица': 'Čukarica',
  'Дорчол': 'Dorćol',
};

const ROOMS_WORD = { 'однокомнатная': 1, 'двухкомнатная': 2, 'трёхкомнатная': 3, 'четырёхкомнатная': 4 };
const roomsOf = (t) => {
  const m = t.match(/^(\S+) квартира$/);
  return m ? (ROOMS_WORD[m[1]] || m[1].replace(/-комнатная$/, '').replace(',', '.')) : null;
};
const NUM = '(\\d[\\d\\s.,]*)';
const MONTH_N = { января: 1, февраля: 2, марта: 3, апреля: 4, мая: 5, июня: 6, июля: 7, августа: 8, сентября: 9, октября: 10, ноября: 11, декабря: 12 };
const TR_MONTHS = ['', 'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const capF = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const priceNum = (n) => Number(n).toLocaleString('en-US').replace(/,/g, ' ');
const floorParts = (norm, v) => {
  const m = norm(v).match(/^(.+?)(?: \((?:дом в (\d+) этаж\S*|дом одноэтажный)\))?$/);
  if (!m) return null;
  return { name: m[1], total: m[2], single: /одноэтажный/.test(v) };
};

// ---------------------------------------------------------------- китайский
function zh(H) {
  const { place, tr, norm } = H;
  const DISTRICTS = { ...DISTRICTS_LAT, 'Новый Белград': '新贝尔格莱德', 'Белград': '贝尔格莱德', 'Сербия': '塞尔维亚', 'Нови-Сад': '诺维萨德', 'центр': '市中心' };
  const VALUES = {
    'центральное': '集中供暖', 'автономное': '独立供暖', 'аккумуляционные печи': '蓄热式电暖器', 'тёплый пол': '地暖',
    'тепловой насос': '热泵', 'газовое': '燃气供暖', 'норвежские радиаторы': '电暖气片', 'мраморные радиаторы': '大理石电暖器',
    'электрическое': '电供暖', 'кондиционер': '空调', 'твёрдое топливо': '固体燃料供暖', 'изразцовая печь': '瓷砖壁炉',
    'с мебелью': '带家具', 'без мебели': '不带家具', 'частично меблирована': '部分家具', 'частично меблирован': '部分家具',
    'люкс': '豪华装修', 'после ремонта': '已翻新', 'требует ремонта': '需要翻新', 'в исходном состоянии': '原始状态',
    'новое': '新', 'строится': '在建', 'старый фонд': '老楼', 'дом строится': '楼房在建',
    'дом современной постройки': '现代建筑', 'новостройка': '新楼盘',
    'терраса': '露台', 'лифт': '电梯', 'подвал': '储藏室', 'домофон': '门禁对讲', 'интернет': '网络', 'гараж': '车库', 'парковка': '停车位',
    'французский балкон': '法式阳台', 'лоджия': '封闭阳台', 'кабельное ТВ': '有线电视', 'видеонаблюдение': '视频监控',
    'можно въехать сразу': '可立即入住', 'депозит': '押金', 'можно с животными': '可养宠物', 'двухуровневая': '复式',
    'пентхаус': '顶层豪宅', 'мансарда': '阁楼', 'доступ для колясок': '无障碍通道', 'энергопаспорт': '能源证书', 'с садом': '带花园',
    'камин': '壁炉', 'подходит студентам': '适合学生', 'для некурящих': '仅限不吸烟者', 'горячая вода': '热水',
    'салонная планировка': '大开间布局', 'не последний этаж': '非顶层', 'есть право собственности': '产权已登记',
    'требуется, сумму уточним': '需要，金额待确认', 'требуется': '需要',
    'Площадь': '面积', 'Комнат': '房间', 'Этаж': '楼层', 'Отопление': '供暖', 'Мебель': '家具', 'Состояние': '房屋状况', 'Дом': '楼房',
    'Коммунальные': '水电杂费', 'Депозит': '押金', 'Студия': '开间', 'Дом ': '独栋房屋',
  };
  const FLOOR = { 'первый': '一楼', 'высокий первый': '高一楼', 'низкий первый': '低一楼', 'полуподвал': '半地下层', 'подвал': '地下层', 'мансарда': '阁楼层' };
  function floor(v) {
    const p = floorParts(norm, v);
    if (!p) return null;
    const base = /^(\d+)-й$/.test(p.name) ? `${p.name.match(/\d+/)[0]} 楼` : FLOOR[p.name];
    if (!base) return null;
    if (p.single) return `${base}（单层建筑）`;
    return p.total ? `${base}（共 ${p.total} 层）` : base;
  }
  function kind(k) {
    const t = norm(k).toLowerCase();
    if (t === 'студия') return '开间';
    if (t === 'дом') return '独栋房屋';
    if (t === 'квартира') return '公寓';
    const n = roomsOf(t);
    return n ? `${n} 室公寓` : null;
  }
  const n = (x) => `${String(x).trim()} 套房源`;
  const date = (s) => s.replace(/(\d+) ([а-я]+) (\d{4})/g, (m, d, mo, y) => (MONTH_N[mo] ? `${y}年${MONTH_N[mo]}月${d}日` : m));
  const RULES = [
    // заголовок объекта: «Студия, 15 м² в аренду, Вождовац — 170 € / мес»
    [/^(.+?) (в аренду|на продажу), (.+?) — (.+)$/, (m) => { const k = tr(m[1]); const p = tr(m[4]) || m[4]; return k && `${m[2] === 'в аренду' ? '出租' : '出售'}${/^\d/.test(k) ? ' ' : ''}${k}，${place(m[3])} — ${p}`; }],
    [new RegExp(`^${NUM}\\s*(объект|объекта|объектов)$`), (m) => n(m[1])],
    [new RegExp(`^${NUM}\\s*м²$`), (m) => `${m[1].trim()} m²`],
    [new RegExp(`^${NUM}\\s*комн\\.$`), (m) => `${m[1].trim()} 室`],
    [/^(.+), (\d[\d.,]*)\s*м²$/, (m) => { const k = kind(m[1]) || tr(m[1]); return k && `${k}，${m[2]} m²`; }],
    [/^(.+) м²$/, (m) => { const x = tr(m[1]); return x && `${x} m²`; }],
    [/^(.+)\/м²$/, (m) => `${m[1]}/m²`],
    [/^(.+) \/ мес$/, (m) => `${tr(m[1]) || m[1]} / 月`],
    [/^\/ мес$/, () => '/ 月'],
    [/^ \/ мес$/, () => ' / 月'],
    [/^(Аренда|Продажа) · (.+)$/, (m) => `${m[1] === 'Аренда' ? '出租' : '出售'} · ${place(m[2])}`],
    [/^Фото (\d+)$/, (m) => `照片 ${m[1]}`],
    [/^(\d+) фото$/, (m) => `${m[1]} 张照片`],
  ];
  const FRAGS = [
    [/(\d)\s*м²/g, '$1 m²'], [/\/м²/g, '/m²'], [/ м²/g, ' m²'],
    [/,? фото (\d+)/g, '，照片 $1'], [/^\+(\d+) фото$/, '+$1 张照片'],
    [/ в аренду,/g, '出租，'], [/ на продажу,/g, '出售，'], [/ в аренду$/g, '出租'], [/ на продажу$/g, '出售'],
    [/ € в месяц/g, ' € / 月'], [/ € \/ мес/g, ' € / 月'], [/ \/ мес/g, ' / 月'],
    [/\. Перезвоним и согласуем время\./g, '。我们会回电与您约定时间。'],
    [/Белград/g, '贝尔格莱德'], [/Цена по запросу/g, '价格面议'],
  ];
  const COMPLEX = [
    [/^Квартиры и дома (на продажу|в аренду) в районе (.+?), Белград\.\s*(\d+) объект\S*,?\s*(?:цены от\s*(.*?)\.?)?$/, (m) => `贝尔格莱德 ${place(m[2])} 区${m[1] === 'в аренду' ? '出租' : '出售'}的公寓和独栋房屋。共 ${n(m[3])}${m[4] ? `，价格从 ${m[4]} 起。` : '。'}`],
    [/^Опубликовано на сайте (.+?)(?:, обновлено (.+))?$/, (m) => `发布于 ${date(m[1])}${m[2] ? `，更新于 ${date(m[2])}` : ''}`],
    [/^(.+?)\s+(\d+) объект\S*, цены от (.+?)\.?$/, (m) => { const lead = tr(m[1]); return lead && `${lead} 共 ${n(m[2])}，价格从 ${m[3]} 起。`; }],
    [/^(.+?)\s+(\d+) объект\S*, цены от$/, (m) => { const lead = tr(m[1]); return lead && `${lead} 共 ${n(m[2])}，价格从`; }],
    [/^(.+?)\s+(\d+) объект\S*\.?$/, (m) => { const lead = tr(m[1]); return lead && `${lead} 共 ${n(m[2])}。`; }],
    [/^(.+) — (\d+) объект\S* от собственников$/, (m) => { const x = tr(m[1]); return x && `${x} — ${n(m[2])}，业主直租直售`; }],
    [/^(.+)\. Сейчас объектов нет: оставьте запрос, и мы подберём варианты вручную\.$/, (m) => { const x = tr(m[1] + '.') || tr(m[1]); return x && `${x.replace(/[.。]$/, '')}。目前暂无房源：请提交需求，我们将为您人工挑选。`; }],
    [/^Квартиры и дома в аренду в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `贝尔格莱德 ${place(m[1])} 区出租的公寓和独栋房屋。目前暂无房源：请提交需求，我们将为您人工挑选。`],
    [/^Квартиры и дома на продажу в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `贝尔格莱德 ${place(m[1])} 区出售的公寓和独栋房屋。目前暂无房源：请提交需求，我们将为您人工挑选。`],
    [/^(.+) — (Maxis Group|Недвижимость Сербии: покупка и аренда)$/, (m) => { const x = tr(m[1]); return x && `${x} — ${m[2] === 'Maxis Group' ? 'Maxis Group' : '塞尔维亚房产'}`; }],
    [/^Аренда и покупка квартир и домов в Белграде от собственников: (\d+) объект\S* с фото, ценами и описанием на русском\. Помощь с белым картоном, счётом в банке и ВНЖ\.$/, (m) => `贝尔格莱德业主直租直售的公寓和独栋房屋：${n(m[1])}，附照片和价格。协助办理居留许可和银行开户。`],
    [/^Все объекты на карте Белграда: (\d+) объект\S* в аренду и на продажу от собственников\. Фильтр по району, комнатам и цене\.$/, (m) => `贝尔格莱德地图上的全部房源：${n(m[1])}，业主直租直售。可按区域、房间数和价格筛选。`],
    [/^Медиана по объявлениям в нашем каталоге на (\S+)\. Это ориентир, а не рыночная оценка\.$/, (m) => `截至 ${m[1]} 我们目录中房源的中位数。仅供参考，不是市场估价。`],
    [/^Цены указаны в евро\. Курс для пересчёта на (\S+): 1 € = (\S+) дин\. = (\S+) ₽\.$/, (m) => `价格以欧元计。${m[1]} 汇率：1 € = ${m[2]} RSD = ${m[3]} RUB。`],
    [/^Пересчёт из евро по курсу на (\S+)\. Цена в договоре — в евро\.$/, (m) => `按 ${m[1]} 的汇率由欧元换算。合同价格以欧元计。`],
    [/^(\d[\d,]*)–(\d[\d,]*) комнаты$/, (m) => `${m[1].replace(',', '.')}–${m[2].replace(',', '.')} 室`],
    [/^(.+), на главную$/, (m) => `${m[1]}，返回首页`],
    [/^Посредник: (.+), номер в Реестре посредников (\d+)\.$/, (m) => `中介：${m[1]}，中介登记号 ${m[2]}。`],
  ];
  const PLACE_RULES = [
    [/^О районе (.+)$/, (p) => `关于 ${p}`],
    [/^Ещё в районе (.+)$/, (p) => `${p} 的更多房源`],
    [/^Аренда квартир в районе (.+)$/, (p) => `${p} 公寓出租`],
    [/^Аренда квартир и домов в районе (.+)$/, (p) => `${p} 公寓和独栋房屋出租`],
    [/^Продажа квартир и домов в районе (.+)$/, (p) => `${p} 公寓和独栋房屋出售`],
    [/^Продажа квартир в районе (.+)$/, (p) => `${p} 公寓出售`],
  ];
  function listing(l, { value, VALUES: V }) {
    const sale = l.deal === 'sale';
    const k = kind(l.kind) || (l.type === 'house' ? '独栋房屋' : '公寓');
    const district = place(l.district), location = place(l.location), street = place(l.street);
    const facts = l.facts || [];
    const fv = (key) => { const x = facts.find(([a]) => a === key); return x ? (value(x[1]) || x[1]) : ''; };
    const where = location ? `位于 ${location}${district && district !== location ? `（${district}）` : ''}` : district ? `位于 ${district}` : '';
    const feats = (l.features || []).map((x) => V[x]).filter(Boolean);
    const s1 = `${sale ? '出售' : '出租'}${/^\d/.test(k) ? ' ' : ''}${k}${l.area ? `，${l.area} m²` : ''}${where ? `，${where}` : ''}。`;
    const bits = [l.type !== 'house' && fv('Этаж') && `楼层：${fv('Этаж')}`, fv('Отопление') && `供暖：${fv('Отопление')}`].filter(Boolean);
    const cond = [fv('Мебель'), fv('Состояние'), fv('Дом')].filter(Boolean).join('，');
    const s2 = [...bits, cond].filter(Boolean).map((x) => x + '。').join('');
    const s3 = feats.length ? `设施：${feats.join('、')}。` : '';
    const s4 = l.price ? (sale ? `售价：${priceNum(l.price)} €。` : `租金：每月 ${priceNum(l.price)} €。`) : '价格面议。';
    const dep = fv('Депозит');
    const s5 = dep && !sale ? `押金：${dep}。` : '';
    const places = [...new Set([location, district].filter(Boolean))];
    return {
      ...l, kind: k, district, location, street, city: '贝尔格莱德',
      title: `${sale ? '出售' : '出租'}：${k}${l.area ? `，${l.area} m²` : ''}${places.length ? `，${places.join('，')}` : ''}`,
      text: [s1, s2, s3, s4, s5].filter(Boolean).join(' '),
      original: '',
    };
  }
  return { code: 'zh-Hans', sep: '，', DISTRICTS, VALUES, floor, kind, RULES, FRAGS, COMPLEX, PLACE_RULES, listing, about: (x) => `约每月 ${x} €` };
}

// ---------------------------------------------------------------- турецкий
function tr(H) {
  const { place, tr: t, norm } = H;
  const DISTRICTS = { ...DISTRICTS_LAT, 'Новый Белград': 'Yeni Belgrad', 'Белград': 'Belgrad', 'Сербия': 'Sırbistan', 'Нови-Сад': 'Novi Sad', 'центр': 'merkez' };
  const VALUES = {
    'центральное': 'merkezi ısıtma', 'автономное': 'bireysel ısıtma', 'аккумуляционные печи': 'termosifon soba', 'тёплый пол': 'yerden ısıtma',
    'тепловой насос': 'ısı pompası', 'газовое': 'doğalgaz', 'норвежские радиаторы': 'elektrikli panel radyatör', 'мраморные радиаторы': 'mermer radyatör',
    'электрическое': 'elektrikli ısıtma', 'кондиционер': 'klima', 'твёрдое топливо': 'katı yakıt', 'изразцовая печь': 'çini soba',
    'с мебелью': 'eşyalı', 'без мебели': 'eşyasız', 'частично меблирована': 'kısmen eşyalı', 'частично меблирован': 'kısmen eşyalı',
    'люкс': 'lüks', 'после ремонта': 'tadilatlı', 'требует ремонта': 'tadilat gerektirir', 'в исходном состоянии': 'orijinal durumda',
    'новое': 'yeni', 'строится': 'inşaat halinde', 'старый фонд': 'eski bina', 'дом строится': 'bina inşaat halinde',
    'дом современной постройки': 'modern bina', 'новостройка': 'yeni proje',
    'терраса': 'teras', 'лифт': 'asansör', 'подвал': 'depo', 'домофон': 'diyafon', 'интернет': 'internet', 'гараж': 'garaj', 'парковка': 'otopark',
    'французский балкон': 'Fransız balkon', 'лоджия': 'kapalı balkon', 'кабельное ТВ': 'kablo TV', 'видеонаблюдение': 'güvenlik kamerası',
    'можно въехать сразу': 'hemen taşınılabilir', 'депозит': 'depozito', 'можно с животными': 'evcil hayvan kabul edilir', 'двухуровневая': 'dubleks',
    'пентхаус': 'çatı dubleksi', 'мансарда': 'çatı katı', 'доступ для колясок': 'engelli erişimi', 'энергопаспорт': 'enerji kimlik belgesi', 'с садом': 'bahçeli',
    'камин': 'şömine', 'подходит студентам': 'öğrenciye uygun', 'для некурящих': 'sigara içmeyenlere', 'горячая вода': 'sıcak su',
    'салонная планировка': 'salon tipi plan', 'не последний этаж': 'en üst kat değil', 'есть право собственности': 'tapulu',
    'требуется, сумму уточним': 'gerekli, tutar sorulmalı', 'требуется': 'gerekli',
    'Площадь': 'Alan', 'Комнат': 'Oda', 'Этаж': 'Kat', 'Отопление': 'Isıtma', 'Мебель': 'Eşya', 'Состояние': 'Durum', 'Дом': 'Bina',
    'Коммунальные': 'Faturalar', 'Депозит': 'Depozito', 'Студия': 'Stüdyo', 'Дом ': 'Müstakil ev',
  };
  const FLOOR = { 'первый': 'giriş katı', 'высокий первый': 'yüksek giriş', 'низкий первый': 'bahçe katı', 'полуподвал': 'yarı bodrum', 'подвал': 'bodrum', 'мансарда': 'çatı katı' };
  function floor(v) {
    const p = floorParts(norm, v);
    if (!p) return null;
    const base = /^(\d+)-й$/.test(p.name) ? `${p.name.match(/\d+/)[0]}. kat` : FLOOR[p.name];
    if (!base) return null;
    if (p.single) return `${base} (tek katlı bina)`;
    return p.total ? `${base} (${p.total} katlı bina)` : base;
  }
  function kind(k) {
    const s = norm(k).toLowerCase();
    if (s === 'студия') return 'stüdyo daire';
    if (s === 'дом') return 'müstakil ev';
    if (s === 'квартира') return 'daire';
    const n = roomsOf(s);
    return n ? `${String(n).replace('.', ',')} odalı daire` : null;
  }
  const n = (x) => `${String(x).trim()} ilan`;
  const date = (s) => s.replace(/(\d+) ([а-я]+) (\d{4})/g, (m, d, mo, y) => (MONTH_N[mo] ? `${d} ${TR_MONTHS[MONTH_N[mo]]} ${y}` : m));
  const RULES = [
    // заголовок объекта: «Студия, 15 м² в аренду, Вождовац — 170 € / мес»
    [/^(.+?) (в аренду|на продажу), (.+?) — (.+)$/, (m) => { const k = t(m[1]); const p = t(m[4]) || m[4]; return k && `${m[2] === 'в аренду' ? 'Kiralık' : 'Satılık'} ${k.replace(/^\S+/, (w) => (w === 'Stüdyo' || w === 'Müstakil' ? w.toLowerCase() : w))}, ${place(m[3])} — ${p}`; }],
    [new RegExp(`^${NUM}\\s*(объект|объекта|объектов)$`), (m) => n(m[1])],
    [new RegExp(`^${NUM}\\s*м²$`), (m) => `${m[1].trim()} m²`],
    [new RegExp(`^${NUM}\\s*комн\\.$`), (m) => `${m[1].trim()} oda`],
    [/^(.+), (\d[\d.,]*)\s*м²$/, (m) => { const k = kind(m[1]) || t(m[1]); return k && `${capF(k)}, ${m[2]} m²`; }],
    [/^(.+) м²$/, (m) => { const x = t(m[1]); return x && `${x} m²`; }],
    [/^(.+)\/м²$/, (m) => `${m[1]}/m²`],
    [/^(.+) \/ мес$/, (m) => `${t(m[1]) || m[1]} / ay`],
    [/^\/ мес$/, () => '/ ay'],
    [/^ \/ мес$/, () => ' / ay'],
    [/^(Аренда|Продажа) · (.+)$/, (m) => `${m[1] === 'Аренда' ? 'Kiralık' : 'Satılık'} · ${place(m[2])}`],
    [/^Фото (\d+)$/, (m) => `Fotoğraf ${m[1]}`],
    [/^(\d+) фото$/, (m) => `${m[1]} fotoğraf`],
  ];
  const FRAGS = [
    [/(\d)\s*м²/g, '$1 m²'], [/\/м²/g, '/m²'], [/ м²/g, ' m²'],
    [/,? фото (\d+)/g, ', fotoğraf $1'], [/^\+(\d+) фото$/, '+$1 fotoğraf'],
    [/ в аренду,/g, ' kiralık,'], [/ на продажу,/g, ' satılık,'], [/ в аренду$/g, ' kiralık'], [/ на продажу$/g, ' satılık'],
    [/ € в месяц/g, ' € / ay'], [/ € \/ мес/g, ' € / ay'], [/ \/ мес/g, ' / ay'],
    [/\. Перезвоним и согласуем время\./g, '. Sizi arayıp zamanı birlikte belirleyeceğiz.'],
    [/Белград/g, 'Belgrad'], [/Цена по запросу/g, 'Fiyat talep üzerine'],
  ];
  const COMPLEX = [
    [/^Квартиры и дома (на продажу|в аренду) в районе (.+?), Белград\.\s*(\d+) объект\S*,?\s*(?:цены от\s*(.*?)\.?)?$/, (m) => `${place(m[2])}, Belgrad: ${m[1] === 'в аренду' ? 'kiralık' : 'satılık'} daireler ve evler. ${n(m[3])}${m[4] ? `, en düşük fiyat ${m[4]}.` : '.'}`],
    [/^Опубликовано на сайте (.+?)(?:, обновлено (.+))?$/, (m) => `Yayın tarihi: ${date(m[1])}${m[2] ? `, güncelleme: ${date(m[2])}` : ''}`],
    [/^(.+?)\s+(\d+) объект\S*, цены от (.+?)\.?$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}, en düşük fiyat ${m[3]}.`; }],
    [/^(.+?)\s+(\d+) объект\S*, цены от$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}, en düşük fiyat`; }],
    [/^(.+?)\s+(\d+) объект\S*\.?$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}.`; }],
    [/^(.+) — (\d+) объект\S* от собственников$/, (m) => { const x = t(m[1]); return x && `${x} — mülk sahibinden ${n(m[2])}`; }],
    [/^(.+)\. Сейчас объектов нет: оставьте запрос, и мы подберём варианты вручную\.$/, (m) => { const x = t(m[1] + '.') || t(m[1]); return x && `${x.replace(/\.$/, '')}. Şu anda ilan yok: talep bırakın, seçenekleri sizin için biz bulalım.`; }],
    [/^Квартиры и дома в аренду в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `${place(m[1])}, Belgrad: kiralık daireler ve evler. Şu anda ilan yok: talep bırakın, seçenekleri sizin için biz bulalım.`],
    [/^Квартиры и дома на продажу в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `${place(m[1])}, Belgrad: satılık daireler ve evler. Şu anda ilan yok: talep bırakın, seçenekleri sizin için biz bulalım.`],
    [/^(.+) — (Maxis Group|Недвижимость Сербии: покупка и аренда)$/, (m) => { const x = t(m[1]); return x && `${x} — ${m[2] === 'Maxis Group' ? 'Maxis Group' : "Sırbistan'da Emlak"}`; }],
    [/^Аренда и покупка квартир и домов в Белграде от собственников: (\d+) объект\S* с фото, ценами и описанием на русском\. Помощь с белым картоном, счётом в банке и ВНЖ\.$/, (m) => `Belgrad'da mülk sahibinden kiralık ve satılık daireler ve evler: fotoğraf ve fiyatlarıyla ${n(m[1])}. Oturma izni ve banka hesabı konusunda yardım.`],
    [/^Все объекты на карте Белграда: (\d+) объект\S* в аренду и на продажу от собственников\. Фильтр по району, комнатам и цене\.$/, (m) => `Belgrad haritasında tüm ilanlar: mülk sahibinden kiralık ve satılık ${n(m[1])}. Bölge, oda sayısı ve fiyata göre filtreleyin.`],
    [/^Медиана по объявлениям в нашем каталоге на (\S+)\. Это ориентир, а не рыночная оценка\.$/, (m) => `${m[1]} itibarıyla kataloğumuzdaki ilanların medyanı. Bir fikir verir, piyasa değerlemesi değildir.`],
    [/^Цены указаны в евро\. Курс для пересчёта на (\S+): 1 € = (\S+) дин\. = (\S+) ₽\.$/, (m) => `Fiyatlar euro cinsindendir. ${m[1]} kuru: 1 € = ${m[2]} RSD = ${m[3]} RUB.`],
    [/^Пересчёт из евро по курсу на (\S+)\. Цена в договоре — в евро\.$/, (m) => `${m[1]} kuruyla eurodan çevrilmiştir. Sözleşme fiyatı euro cinsindendir.`],
    [/^(\d[\d,]*)–(\d[\d,]*) комнаты$/, (m) => `${m[1]}–${m[2]} oda`],
    [/^(.+), на главную$/, (m) => `${m[1]}, ana sayfa`],
    [/^Посредник: (.+), номер в Реестре посредников (\d+)\.$/, (m) => `Aracı: ${m[1]}, Aracılar Sicili no. ${m[2]}.`],
  ];
  const PLACE_RULES = [
    [/^О районе (.+)$/, (p) => `${p} hakkında`],
    [/^Ещё в районе (.+)$/, (p) => `${p} bölgesinde diğer ilanlar`],
    [/^Аренда квартир в районе (.+)$/, (p) => `${p}: kiralık daireler`],
    [/^Аренда квартир и домов в районе (.+)$/, (p) => `${p}: kiralık daireler ve evler`],
    [/^Продажа квартир и домов в районе (.+)$/, (p) => `${p}: satılık daireler ve evler`],
    [/^Продажа квартир в районе (.+)$/, (p) => `${p}: satılık daireler`],
  ];
  function listing(l, { value, VALUES: V }) {
    const sale = l.deal === 'sale';
    const k = kind(l.kind) || (l.type === 'house' ? 'müstakil ev' : 'daire');
    const district = place(l.district), location = place(l.location), street = place(l.street);
    const facts = l.facts || [];
    const fv = (key) => { const x = facts.find(([a]) => a === key); return x ? (value(x[1]) || x[1]) : ''; };
    const where = location ? `${location}${district && district !== location ? ` (${district})` : ''}` : district || '';
    const feats = (l.features || []).map((x) => V[x]).filter(Boolean);
    const s1 = `${capF(`${sale ? 'satılık' : 'kiralık'} ${k}`)}${l.area ? `, ${l.area} m²` : ''}${where ? `, ${where}` : ''}.`;
    const bits = [l.type !== 'house' && fv('Этаж') && `Kat: ${fv('Этаж')}`, fv('Отопление') && `Isıtma: ${fv('Отопление')}`].filter(Boolean);
    const cond = [fv('Мебель'), fv('Состояние'), fv('Дом')].filter(Boolean).join(', ');
    const s2 = [...bits, cond && capF(cond)].filter(Boolean).map((x) => x + '.').join(' ');
    const s3 = feats.length ? `Olanaklar: ${feats.join(', ')}.` : '';
    const s4 = l.price ? (sale ? `Fiyat: ${priceNum(l.price)} €.` : `Kira: aylık ${priceNum(l.price)} €.`) : 'Fiyat talep üzerine.';
    const dep = fv('Депозит');
    const s5 = dep && !sale ? `Depozito: ${dep}.` : '';
    const places = [...new Set([location, district].filter(Boolean))];
    return {
      ...l, kind: k, district, location, street, city: 'Belgrad',
      title: `${sale ? 'Satılık' : 'Kiralık'}: ${k}${l.area ? `, ${l.area} m²` : ''}${places.length ? `, ${places.join(', ')}` : ''}`,
      text: [s1, s2, s3, s4, s5].filter(Boolean).join(' '),
      original: '',
    };
  }
  return { code: 'tr', sep: ', ', DISTRICTS, VALUES, floor, kind, RULES, FRAGS, COMPLEX, PLACE_RULES, listing, about: (x) => `aylık yaklaşık ${x} €` };
}

// ---------------------------------------------------------------- сербский (латиница)
// Для местных покупателей и арендаторов: заголовки и описания так, как пишут в сербских объявлениях
// («Izdaje se dvosoban stan», «Prodaja stanova Voždovac»), названия мест — по-сербски.
const SR_MONTHS = ['', 'januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
// русская запись сербских названий теряет ć, đ и т.п.: возвращаем привычное написание
const SR_FIX = {
  'Dorčol': 'Dorćol', 'Džeram': 'Đeram', 'Ćukarica': 'Čukarica', 'Kaludžerica': 'Kaluđerica', 'Medakovič': 'Medaković', 'Konjarnik': 'Konjarnik',
  'Đeram': 'Đeram', 'Dedine': 'Dedinje', 'Senžak': 'Senjak', 'Banovo Brdo': 'Banovo brdo', 'Kanarevo Brdo': 'Kanarevo brdo', 'Labudovo Brdo': 'Labudovo brdo',
  'Lekino Brdo': 'Lekino brdo', 'Julino Brdo': 'Julino brdo', 'Petlovo Brdo': 'Petlovo brdo', 'Kumodraž': 'Kumodraž', 'Mirievo': 'Mirijevo',
  'Karadjordjev park': 'Karađorđev park', 'Karadžordžev park': 'Karađorđev park', 'Slavija': 'Slavija', 'Tašmajdan': 'Tašmajdan', 'Krnjača': 'Krnjača',
  'Bežanijska Kosa': 'Bežanijska kosa', 'Ledine': 'Ledine', 'Batajnica': 'Batajnica', 'Zemun Pole': 'Zemun Polje', 'Zemun-Pole': 'Zemun Polje',
  'Vidikovac': 'Vidikovac', 'Višnica': 'Višnjica', 'Banica': 'Banjica', 'Kotež': 'Kotež', 'Čubura': 'Čubura',
  'Savski Venac': 'Savski venac', 'Stari Grad': 'Stari grad', 'Novi Beograd': 'Novi Beograd', 'Belgrad na vode': 'Beograd na vodi',
};
// по словам: русская запись теряет ć (Marković → Маркович), j между гласными (Kapije → Капие), lj/nj (Polje → Поле)
const SR_WORD = [
  [/ič(?=(a|e|u|om|ev|eva|evo|evu|evom)?(?!\p{L}))/gu, 'ić'],
  [/ie/g, 'ije'], [/ae/g, 'aje'], [/oe/g, 'oje'],
  [/(?<!\p{L})([Nn])asele(?!\p{L})/gu, '$1aselje'], [/(?<!\p{L})([Pp])ole(?!\p{L})/gu, '$1olje'], [/Džeram/g, 'Đeram'], [/Džordž/g, 'Đorđ'], [/džordž/g, 'đorđ'],
];
const srFix = (s) => {
  let r = String(s || '').split(/(,\s*|\s+-\s+|\s*\(\s*|\s*\)\s*)/).map((p) => SR_FIX[p] || p).join('');
  for (const [re, rep] of SR_WORD) r = r.replace(re, rep);
  return r;
};
// 1 soba, 2–4 sobe, 5+ soba; дробные — «2,5 sobe»
const srPl = (n, [one, few, many]) => {
  const x = String(n).trim();
  if (/[.,]/.test(x)) return few;
  const v = Number(x.replace(/\s/g, '')) || 0, a = v % 100, b = v % 10;
  if (a >= 11 && a <= 14) return many;
  return b === 1 ? one : b >= 2 && b <= 4 ? few : many;
};
const SR_ROOMS = { 1: 'jednosoban', 1.5: 'jednoiposoban', 2: 'dvosoban', 2.5: 'dvoiposoban', 3: 'trosoban', 3.5: 'troiposoban', 4: 'četvorosoban', 4.5: 'četvoroiposoban', 5: 'petosoban' };
function sr(H) {
  const { place, tr: t, norm } = H; // place уже с поправками srFix (fix ниже)
  const DISTRICTS = { ...DISTRICTS_LAT, 'Савски-Венац': 'Savski venac', 'Старый город': 'Stari grad', 'Новый Белград': 'Novi Beograd', 'Белград': 'Beograd', 'Сербия': 'Srbija', 'Нови-Сад': 'Novi Sad', 'центр': 'centar' };
  const VALUES = {
    'центральное': 'centralno', 'автономное': 'etažno', 'аккумуляционные печи': 'TA peć', 'тёплый пол': 'podno',
    'тепловой насос': 'toplotna pumpa', 'газовое': 'gas', 'норвежские радиаторы': 'norveški radijatori', 'мраморные радиаторы': 'mermerni radijatori',
    'электрическое': 'struja', 'кондиционер': 'klima', 'твёрдое топливо': 'čvrsto gorivo', 'изразцовая печь': 'kaljeva peć',
    'с мебелью': 'namešten', 'без мебели': 'nenamešten', 'частично меблирована': 'polunamešten', 'частично меблирован': 'polunamešten',
    'люкс': 'lux', 'после ремонта': 'renoviran', 'требует ремонта': 'za renoviranje', 'в исходном состоянии': 'izvorno stanje',
    'новое': 'novo', 'строится': 'u izgradnji', 'старый фонд': 'starogradnja', 'дом строится': 'zgrada u izgradnji',
    'дом современной постройки': 'novija gradnja', 'новостройка': 'novogradnja',
    'терраса': 'terasa', 'лифт': 'lift', 'подвал': 'podrum', 'домофон': 'interfon', 'интернет': 'internet', 'гараж': 'garaža', 'парковка': 'parking',
    'французский балкон': 'francuski balkon', 'лоджия': 'lođa', 'кабельное ТВ': 'kablovska TV', 'видеонаблюдение': 'video nadzor',
    'можно въехать сразу': 'odmah useljiv', 'депозит': 'depozit', 'можно с животными': 'dozvoljeni kućni ljubimci', 'двухуровневая': 'dupleks',
    'пентхаус': 'penthaus', 'мансарда': 'potkrovlje', 'доступ для колясок': 'pristup za invalidska kolica', 'энергопаспорт': 'energetski pasoš', 'с садом': 'sa dvorištem',
    'камин': 'kamin', 'подходит студентам': 'za studente', 'для некурящих': 'za nepušače', 'горячая вода': 'topla voda',
    'салонная планировка': 'salonski', 'не последний этаж': 'nije poslednji sprat', 'есть право собственности': 'uknjižen',
    'требуется, сумму уточним': 'potreban, iznos po dogovoru', 'требуется': 'potreban',
    'Площадь': 'Površina', 'Комнат': 'Broj soba', 'Этаж': 'Sprat', 'Отопление': 'Grejanje', 'Мебель': 'Nameštaj', 'Состояние': 'Stanje', 'Дом': 'Zgrada',
    'Коммунальные': 'Režije', 'Депозит': 'Depozit', 'Студия': 'Garsonjera', 'Дом ': 'Kuća',
  };
  const FLOOR = { 'первый': 'prizemlje', 'высокий первый': 'visoko prizemlje', 'низкий первый': 'nisko prizemlje', 'полуподвал': 'suteren', 'подвал': 'podrum', 'мансарда': 'potkrovlje' };
  function floor(v) {
    const p = floorParts(norm, v);
    if (!p) return null;
    const base = /^(\d+)-й$/.test(p.name) ? `${p.name.match(/\d+/)[0]}. sprat` : FLOOR[p.name];
    if (!base) return null;
    if (p.single) return `${base} (prizemna zgrada)`;
    return p.total ? `${base} od ${p.total}` : base; // как в сербских объявлениях: «3. sprat od 5»
  }
  function kind(k) {
    const s = norm(k).toLowerCase();
    if (s === 'студия') return 'garsonjera';
    if (s === 'дом') return 'kuća';
    if (s === 'квартира') return 'stan';
    const n = roomsOf(s);
    if (n == null) return null;
    const w = SR_ROOMS[Number(String(n).replace(',', '.'))];
    return w ? `${w} stan` : `stan, ${String(n).replace('.', ',')} ${srPl(n, ['soba', 'sobe', 'soba'])}`;
  }
  const fem = (k) => /^(garsonjera|kuća)/.test(k);
  const n = (x) => `${String(x).trim()} ${srPl(x, ['oglas', 'oglasa', 'oglasa'])}`;
  const date = (s) => s.replace(/(\d+) ([а-я]+) (\d{4})/g, (m, d, mo, y) => (MONTH_N[mo] ? `${d}. ${SR_MONTHS[MONTH_N[mo]]} ${y}.` : m));
  const low = (x) => (x ? x[0].toLowerCase() + x.slice(1) : x);
  const RULES = [
    // заголовок объекта: «Студия, 15 м² в аренду, Вождовац — 170 € / мес» → «Izdaje se garsonjera, 15 m², Voždovac — 170 € / mesečno»
    [/^(.+?) (в аренду|на продажу), (.+?) — (.+)$/, (m) => { const k = t(m[1]); const p = t(m[4]) || m[4]; return k && `${m[2] === 'в аренду' ? 'Izdaje se' : 'Prodaje se'} ${low(k)}, ${place(m[3])} — ${p}`; }],
    [new RegExp(`^${NUM}\\s*(объект|объекта|объектов)$`), (m) => n(m[1])],
    [new RegExp(`^${NUM}\\s*м²$`), (m) => `${m[1].trim()} m²`],
    [new RegExp(`^${NUM}\\s*комн\\.$`), (m) => `${m[1].trim()} ${srPl(m[1], ['soba', 'sobe', 'soba'])}`],
    [/^(.+), (\d[\d.,]*)\s*м²$/, (m) => { const k = kind(m[1]) || t(m[1]); return k && `${capF(k)}, ${m[2]} m²`; }],
    [/^(.+) м²$/, (m) => { const x = t(m[1]); return x && `${x} m²`; }],
    [/^(.+)\/м²$/, (m) => `${m[1]}/m²`],
    [/^(.+) \/ мес$/, (m) => `${t(m[1]) || m[1]} / mesečno`],
    [/^\/ мес$/, () => '/ mesečno'],
    [/^ \/ мес$/, () => ' / mesečno'],
    [/^(Аренда|Продажа) · (.+)$/, (m) => `${m[1] === 'Аренда' ? 'Izdavanje' : 'Prodaja'} · ${place(m[2])}`],
    [/^Фото (\d+)$/, (m) => `Fotografija ${m[1]}`],
    [/^(\d+) фото$/, (m) => `${m[1]} ${srPl(m[1], ['fotografija', 'fotografije', 'fotografija'])}`],
  ];
  const FRAGS = [
    [/(\d)\s*м²/g, '$1 m²'], [/\/м²/g, '/m²'], [/ м²/g, ' m²'],
    [/,? фото (\d+)/g, ', fotografija $1'], [/^\+(\d+) фото$/, '+$1 fotografija'],
    [/ в аренду,/g, ' za izdavanje,'], [/ на продажу,/g, ' na prodaju,'], [/ в аренду$/g, ' za izdavanje'], [/ на продажу$/g, ' na prodaju'],
    [/ € в месяц/g, ' € mesečno'], [/ € \/ мес/g, ' € / mesečno'], [/ \/ мес/g, ' / mesečno'],
    [/\. Перезвоним и согласуем время\./g, '. Pozvaćemo vas da dogovorimo termin.'],
    [/Белград/g, 'Beograd'], [/Цена по запросу/g, 'Cena na upit'],
  ];
  const COMPLEX = [
    [/^Квартиры и дома (на продажу|в аренду) в районе (.+?), Белград\.\s*(\d+) объект\S*,?\s*(?:цены от\s*(.*?)\.?)?$/, (m) => `${m[1] === 'в аренду' ? 'Izdavanje' : 'Prodaja'} stanova i kuća, ${place(m[2])}, Beograd. ${n(m[3])}${m[4] ? `, cene od ${m[4]}.` : '.'}`],
    [/^Опубликовано на сайте (.+?)(?:, обновлено (.+))?$/, (m) => `Objavljeno ${date(m[1])}${m[2] ? `, ažurirano ${date(m[2])}` : ''}`],
    [/^(.+?)\s+(\d+) объект\S*, цены от (.+?)\.?$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}, cene od ${m[3]}.`; }],
    [/^(.+?)\s+(\d+) объект\S*, цены от$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}, cene od`; }],
    [/^(.+?)\s+(\d+) объект\S*\.?$/, (m) => { const lead = t(m[1]); return lead && `${lead} ${n(m[2])}.`; }],
    [/^(.+) — (\d+) объект\S* от собственников$/, (m) => { const x = t(m[1]); return x && `${x} — ${n(m[2])} vlasnika`; }],
    [/^(.+)\. Сейчас объектов нет: оставьте запрос, и мы подберём варианты вручную\.$/, (m) => { const x = t(m[1] + '.') || t(m[1]); return x && `${x.replace(/\.$/, '')}. Trenutno nema oglasa: pošaljite zahtev i ručno ćemo pronaći opcije za vas.`; }],
    [/^Квартиры и дома в аренду в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `Izdavanje stanova i kuća, ${place(m[1])}, Beograd. Trenutno nema oglasa: pošaljite zahtev i ručno ćemo pronaći opcije za vas.`],
    [/^Квартиры и дома на продажу в районе (.+?), Белград\. Сейчас объектов нет.*$/, (m) => `Prodaja stanova i kuća, ${place(m[1])}, Beograd. Trenutno nema oglasa: pošaljite zahtev i ručno ćemo pronaći opcije za vas.`],
    [/^(.+) — (Maxis Group|Недвижимость Сербии: покупка и аренда)$/, (m) => { const x = t(m[1]); return x && `${x} — ${m[2] === 'Maxis Group' ? 'Maxis Group' : 'Nekretnine u Srbiji'}`; }],
    [/^Аренда и покупка квартир и домов в Белграде от собственников: (\d+) объект\S* с фото, ценами и описанием на русском\. Помощь с белым картоном, счётом в банке и ВНЖ\.$/, (m) => `Izdavanje i prodaja stanova i kuća u Beogradu direktno od vlasnika: ${n(m[1])} sa fotografijama i cenama. Agencija Maxis Group, licencirani posrednik.`],
    [/^Все объекты на карте Белграда: (\d+) объект\S* в аренду и на продажу от собственников\. Фильтр по району, комнатам и цене\.$/, (m) => `Svi oglasi na mapi Beograda: ${n(m[1])} vlasnika za izdavanje i prodaju. Filter po opštini, broju soba i ceni.`],
    [/^Медиана по объявлениям в нашем каталоге на (\S+)\. Это ориентир, а не рыночная оценка\.$/, (m) => `Medijana oglasa u našem katalogu na dan ${m[1]}. Okvirna vrednost, a ne tržišna procena.`],
    [/^Цены указаны в евро\. Курс для пересчёта на (\S+): 1 € = (\S+) дин\. = (\S+) ₽\.$/, (m) => `Cene su u evrima. Kurs na dan ${m[1]}: 1 € = ${m[2]} din. = ${m[3]} RUB.`],
    [/^Пересчёт из евро по курсу на (\S+)\. Цена в договоре — в евро\.$/, (m) => `Preračunato iz evra po kursu na dan ${m[1]}. Cena u ugovoru je u evrima.`],
    [/^(\d[\d,]*)–(\d[\d,]*) комнаты$/, (m) => `${m[1]}–${m[2]} sobe`],
    [/^(.+), на главную$/, (m) => `${m[1]}, početna strana`],
    [/^Посредник: (.+), номер в Реестре посредников (\d+)\.$/, (m) => `Posrednik: ${m[1]}, broj u Registru posrednika ${m[2]}.`],
  ];
  const PLACE_RULES = [
    [/^О районе (.+)$/, (p) => `O opštini ${p}`],
    [/^Ещё в районе (.+)$/, (p) => `Još oglasa: ${p}`],
    [/^Аренда квартир в районе (.+)$/, (p) => `Izdavanje stanova ${p}`],
    [/^Аренда квартир и домов в районе (.+)$/, (p) => `Izdavanje stanova i kuća ${p}`],
    [/^Продажа квартир и домов в районе (.+)$/, (p) => `Prodaja stanova i kuća ${p}`],
    [/^Продажа квартир в районе (.+)$/, (p) => `Prodaja stanova ${p}`],
  ];
  const FEM = { namešten: 'nameštena', nenamešten: 'nenameštena', polunamešten: 'polunameštena', renoviran: 'renovirana', uknjižen: 'uknjižena', 'odmah useljiv': 'odmah useljiva' };
  function listing(l, { value, VALUES: V }) {
    const sale = l.deal === 'sale';
    const k = kind(l.kind) || (l.type === 'house' ? 'kuća' : 'stan');
    const g = (x) => (fem(k) ? FEM[x] || x : x);
    const district = place(l.district), location = place(l.location), street = place(l.street);
    const facts = l.facts || [];
    const fv = (key) => { const x = facts.find(([a]) => a === key); return x ? (value(x[1]) || x[1]) : ''; };
    const where = location ? `${location}${district && district !== location ? ` (${district})` : ''}` : district || '';
    const feats = (l.features || []).map((x) => V[x]).filter(Boolean).map(g);
    const s1 = `${sale ? 'Prodaje se' : 'Izdaje se'} ${k}${l.area ? ` od ${l.area} m²` : ''}${where ? `, ${where}` : ''}, Beograd.`;
    const bits = [l.type !== 'house' && fv('Этаж') && `Sprat: ${fv('Этаж')}`, fv('Отопление') && `Grejanje: ${fv('Отопление')}`].filter(Boolean);
    const cond = [fv('Мебель'), fv('Состояние'), fv('Дом')].filter(Boolean).map(g).join(', ');
    const s2 = [...bits, cond && capF(cond)].filter(Boolean).map((x) => x + '.').join(' ');
    const s3 = feats.length ? `Opremljenost: ${feats.join(', ')}.` : '';
    const s4 = l.price ? (sale ? `Cena: ${priceNum(l.price)} €.` : `Kirija: ${priceNum(l.price)} € mesečno.`) : 'Cena na upit.';
    const dep = fv('Депозит');
    const s5 = dep && !sale ? `Depozit: ${dep}.` : '';
    const places = [...new Set([location, district].filter(Boolean))];
    return {
      ...l, kind: k, district, location, street, city: 'Beograd',
      title: `${sale ? 'Prodaja' : 'Izdavanje'}: ${k}${l.area ? `, ${l.area} m²` : ''}${places.length ? `, ${places.join(', ')}` : ''}`,
      text: [s1, s2, s3, s4, s5].filter(Boolean).join(' '),
      original: '',
    };
  }
  return { code: 'sr-Latn', sep: ', ', DISTRICTS, VALUES, floor, kind, RULES, FRAGS, COMPLEX, PLACE_RULES, listing, fix: srFix, about: (x) => `oko ${x} € mesečno` };
}

export function makePack(lang, H) {
  return lang === 'zh' ? zh(H) : lang === 'sr' ? sr(H) : tr(H);
}
