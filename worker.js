// Cloudflare Worker: отдаёт сайт из dist/ и принимает заявки собственников с /podat-obyavlenie/.
// Заявка с фото уходит в Telegram агентства. Нужны переменные TG_TOKEN (секрет) и TG_CHAT.
const esc = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/${method}`, { method: 'POST', body });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw new Error(j.description || `Telegram ${r.status}`);
  return j;
}

async function submit(request, env, ctx) {
  if (request.method !== 'POST') return json({ error: 'Метод не поддерживается' }, 405);
  if (!env.TG_TOKEN || !env.TG_CHAT) return json({ error: 'приём заявок ещё не настроен' }, 500);
  let fd;
  try { fd = await request.formData(); } catch (e) { return json({ error: 'неверные данные формы' }, 400); }
  // защита от спам-ботов: скрытое поле и слишком быстрая отправка
  if (String(fd.get('website') || '').trim()) return json({ ok: true });
  const t0 = Number(fd.get('t0')) || 0;
  if (t0 && Date.now() - t0 < 4000) return json({ ok: true });

  const g = (k) => String(fd.get(k) || '').trim().slice(0, 3000);
  if (!g('phone') || !g('price') || !g('area') || !g('district')) return json({ error: 'не заполнены обязательные поля' }, 400);
  const sale = g('deal') === 'Продать';
  const feats = fd.getAll('features').map(String).filter(Boolean).slice(0, 20);
  const line = (k, v) => (v ? `<b>${esc(k)}:</b> ${esc(v)}` : '');
  const text = [
    `🏠 <b>Новое объявление с сайта: ${sale ? 'продажа' : 'аренда'}</b>`,
    '',
    line('Тип', g('type')), line('Комнат', g('rooms')), line('Площадь', g('area') && `${g('area')} м²`),
    line('Этаж', [g('floor'), g('floors') && `из ${g('floors')}`].filter(Boolean).join(' ')), line('Год постройки', g('year')),
    line('Район', g('district')), line('Микрорайон', g('location')), line('Адрес', g('street')),
    line(sale ? 'Цена' : 'Цена в месяц', g('price') && `${g('price')} €`),
    sale ? line('Право собственности', g('owned')) : [line('Депозит', g('deposit') && `${g('deposit')} €`), line('Коммунальные', g('bills') && `${g('bills')} €`), line('Свободна с', g('from')), line('Мебель', g('furn'))].filter(Boolean).join('\n'),
    line('Отопление', g('heating')), line('Состояние', g('state')),
    line('Удобства', feats.join(', ')),
    g('description') ? `\n<b>Описание:</b>\n${esc(g('description').slice(0, 2000))}` : '',
    '',
    line('Собственник', g('name')), line('Телефон', g('phone')), line('Связь', g('messenger')),
  ].filter((x) => x !== '').join('\n').replace(/\n{3,}/g, '\n\n').slice(0, 4000);

  crmIngest(env, ctx, {
    kind: 'owner', name: g('name'), phone: g('phone'), via: g('messenger'),
    title: `${sale ? 'Продажа' : 'Аренда'}: ${[g('type'), g('rooms') && `${g('rooms')} комн.`, g('area') && `${g('area')} м²`, g('district'), g('price') && `${g('price')} €`].filter(Boolean).join(', ')}`,
    wish: text.replace(/<[^>]+>/g, '').slice(0, 3500),
  });
  const photos = fd.getAll('photos').filter((f) => f && typeof f === 'object' && f.size > 0 && f.size < 10e6 && /^image\//.test(f.type)).slice(0, 10);
  try {
    const m = new FormData();
    m.append('chat_id', env.TG_CHAT);
    m.append('text', text);
    m.append('parse_mode', 'HTML');
    await tg(env, 'sendMessage', m);
    if (photos.length === 1) {
      const p = new FormData();
      p.append('chat_id', env.TG_CHAT);
      p.append('photo', photos[0], 'photo_1.jpg');
      await tg(env, 'sendPhoto', p);
    } else if (photos.length > 1) {
      const p = new FormData();
      p.append('chat_id', env.TG_CHAT);
      p.append('media', JSON.stringify(photos.map((_, i) => ({ type: 'photo', media: `attach://p${i}` }))));
      photos.forEach((f, i) => p.append(`p${i}`, f, `photo_${i + 1}.jpg`));
      await tg(env, 'sendMediaGroup', p);
    }
  } catch (e) {
    return json({ error: 'сервер не смог передать заявку' }, 502);
  }
  return json({ ok: true });
}

// ---------- Ответ клиенту в WhatsApp ----------
// По умолчанию в уведомлении о заявке есть кнопка «Ответить в WhatsApp» с готовым текстом (бесплатно).
// Полный автоответ через GREEN-API (платный тариф) включается переменными ниже; тогда кнопки нет.
// Сразу после заявки клиенту уходит приветствие от Игоря на языке страницы, с которой пришла заявка.
// Переменные в Cloudflare: AUTOREPLY = on (включить), GREEN_ID (номер инстанса), GREEN_TOKEN (секрет),
// GREEN_API_URL (необязательно; по умолчанию https://ПЕРВЫЕ-4-ЦИФРЫ-ИНСТАНСА.api.greenapi.com).
// Без AUTOREPLY = on ничего не отправляется.
const AUTOREPLY_TEXT = {
  podbor: {
    ru: (n) => `${n}, здравствуйте. Меня зовут Игорь.\nВы оставляли заявку на подбор квартиры в Белграде. Это для вас актуально?\nВ каком районе вы ищете? В каком бюджете?`,
    en: (n) => `Hello, ${n}. My name is Igor.\nYou left a request for an apartment search in Belgrade. Is it still relevant for you?\nWhich area are you looking in? What is your budget?`,
    zh: (n) => `${n}，您好。我是伊戈尔（Igor）。\n您曾提交在贝尔格莱德寻找公寓的申请。现在还需要吗？\n您想在哪个区找房？预算是多少？`,
    tr: (n) => `Merhaba ${n}. Benim adım Igor.\nBelgrad'da daire bulma talebi bırakmıştınız. Bu sizin için hâlâ geçerli mi?\nHangi semtte arıyorsunuz? Bütçeniz ne kadar?`,
    sr: (n) => `Zdravo, ${n}. Ja sam Igor.\nOstavili ste zahtev za pronalaženje stana u Beogradu. Da li vam je to još uvek aktuelno?\nU kom delu grada tražite? Koliki vam je budžet?`,
  },
  viewing: {
    ru: (n) => `${n}, здравствуйте. Меня зовут Игорь.\nВы оставляли заявку на просмотр квартиры в Белграде. Это для вас актуально?\nКогда вам удобно посмотреть?`,
    en: (n) => `Hello, ${n}. My name is Igor.\nYou left a request to view an apartment in Belgrade. Is it still relevant for you?\nWhen would it suit you to see it?`,
    zh: (n) => `${n}，您好。我是伊戈尔（Igor）。\n您曾提交在贝尔格莱德看房的申请。现在还需要吗？\n您什么时候方便看房？`,
    tr: (n) => `Merhaba ${n}. Benim adım Igor.\nBelgrad'da bir daireyi görmek için talep bırakmıştınız. Bu sizin için hâlâ geçerli mi?\nSizin için ne zaman uygun olur?`,
    sr: (n) => `Zdravo, ${n}. Ja sam Igor.\nOstavili ste zahtev za razgledanje stana u Beogradu. Da li vam je to još uvek aktuelno?\nKada vam odgovara da ga pogledate?`,
  },
  // заявки по продаже: подбор квартиры для покупки и просмотр квартиры, которая продаётся
  podbor_sale: {
    ru: (n) => `${n}, здравствуйте. Меня зовут Игорь.\nВы оставляли заявку на подбор квартиры для покупки в Белграде. Это для вас актуально?\nВ каком районе вы ищете? В каком бюджете?`,
    en: (n) => `Hello, ${n}. My name is Igor.\nYou left a request to find an apartment to buy in Belgrade. Is it still relevant for you?\nWhich area are you looking in? What is your budget?`,
    zh: (n) => `${n}，您好。我是伊戈尔（Igor）。\n您曾提交在贝尔格莱德寻找购买公寓的申请。现在还需要吗？\n您想在哪个区买房？预算是多少？`,
    tr: (n) => `Merhaba ${n}. Benim adım Igor.\nBelgrad'da satın almak için daire bulma talebi bırakmıştınız. Bu sizin için hâlâ geçerli mi?\nHangi semtte arıyorsunuz? Bütçeniz ne kadar?`,
    sr: (n) => `Zdravo, ${n}. Ja sam Igor.\nOstavili ste zahtev za pronalaženje stana za kupovinu u Beogradu. Da li vam je to još uvek aktuelno?\nU kom delu grada tražite? Koliki vam je budžet?`,
  },
  viewing_sale: {
    ru: (n) => `${n}, здравствуйте. Меня зовут Игорь.\nВы оставляли заявку на просмотр квартиры на продажу в Белграде. Это для вас актуально?\nКогда вам удобно посмотреть?`,
    en: (n) => `Hello, ${n}. My name is Igor.\nYou left a request to view an apartment for sale in Belgrade. Is it still relevant for you?\nWhen would it suit you to see it?`,
    zh: (n) => `${n}，您好。我是伊戈尔（Igor）。\n您曾提交在贝尔格莱德看一套出售公寓的申请。现在还需要吗？\n您什么时候方便看房？`,
    tr: (n) => `Merhaba ${n}. Benim adım Igor.\nBelgrad'da satılık bir daireyi görmek için talep bırakmıştınız. Bu sizin için hâlâ geçerli mi?\nSizin için ne zaman uygun olur?`,
    sr: (n) => `Zdravo, ${n}. Ja sam Igor.\nOstavili ste zahtev za razgledanje stana na prodaju u Beogradu. Da li vam je to još uvek aktuelno?\nKada vam odgovara da ga pogledate?`,
  },
};
const LANGS = ['ru', 'en', 'zh', 'tr', 'sr'];
function leadLang(fd, request) {
  const l = String(fd.get('lang') || '').toLowerCase().slice(0, 2);
  if (LANGS.includes(l)) return l;
  const m = (request.headers.get('referer') || '').match(/^https?:\/\/[^/]+\/(en|zh|tr|sr)\//);
  return m ? m[1] : 'ru';
}
// Номер в международном виде, только цифры: «+381 61 …» → 38161…, «061 …» → 38161… (Сербия), «8 917 …» → 7917…
function waNumber(phone) {
  let d = String(phone || '').replace(/[^\d+]/g, '');
  const plus = d.startsWith('+');
  d = d.replace(/\D/g, '');
  if (!plus) {
    if (d.startsWith('00')) d = d.slice(2);
    else if (/^0[1-9]/.test(d)) d = '381' + d.slice(1);
    else if (/^8[3489]\d{9}$/.test(d)) d = '7' + d.slice(1);
  }
  return d.length >= 10 && d.length <= 15 ? d : '';
}
const autoreplyOn = (env) => String(env.AUTOREPLY || '').toLowerCase() === 'on' && env.GREEN_ID && env.GREEN_TOKEN;
async function greenCall(env, method, body) {
  const base = String(env.GREEN_API_URL || `https://${String(env.GREEN_ID).slice(0, 4)}.api.greenapi.com`).replace(/\/+$/, '');
  const r = await fetch(`${base}/waInstance${env.GREEN_ID}/${method}/${env.GREEN_TOKEN}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.message || `GREEN-API ${r.status}`);
  return j;
}
// Возвращает строку для отчёта в Telegram: что стало с автоответом
async function autoreply(env, { kind, name, phone, lang }) {
  const texts = AUTOREPLY_TEXT[kind];
  if (!texts) return '';
  const num = waNumber(phone);
  if (!num) return '⚠️ Автоответ не отправлен: не понял номер телефона.';
  // один автоответ на номер в сутки, даже если клиент отправил несколько заявок
  const key = new Request(`https://autoreply.local/${num}`);
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  if (cache && await cache.match(key)) return 'ℹ️ Автоответ этому номеру уже уходил сегодня.';
  try {
    const chk = await greenCall(env, 'checkWhatsapp', { phoneNumber: Number(num) });
    if (chk.existsWhatsapp === false) return `⚠️ Автоответ не отправлен: у номера +${num} нет WhatsApp. Свяжитесь с клиентом сами.`;
    const first = String(name || '').trim().split(/\s+/)[0].slice(0, 40) || name;
    await greenCall(env, 'sendMessage', { chatId: `${num}@c.us`, message: texts[lang](first) });
    if (cache) await cache.put(key, new Response('1', { headers: { 'cache-control': 'max-age=86400' } }));
    return `✅ Автоответ отправлен в WhatsApp на +${num} (${lang}).`;
  } catch (e) {
    return `⚠️ Автоответ не отправлен: ${e.message}. Свяжитесь с клиентом сами.`;
  }
}

// Заявки клиентов: запись на просмотр и подбор. Уходят в TG_LEADS (например, личный чат @rentch_service), иначе в TG_CHAT.
async function lead(request, env, ctx) {
  if (request.method !== 'POST') return json({ error: 'Метод не поддерживается' }, 405);
  const chat = env.TG_LEADS || env.TG_CHAT;
  if ((!env.TG_TOKEN || !chat) && !crmOn(env)) return json({ error: 'приём заявок ещё не настроен' }, 500);
  let fd;
  try { fd = await request.formData(); } catch (e) { return json({ error: 'неверные данные формы' }, 400); }
  if (String(fd.get('website') || '').trim()) return json({ ok: true });
  const t0 = Number(fd.get('t0')) || 0;
  if (t0 && Date.now() - t0 < 2000) return json({ ok: true });
  const g = (k) => String(fd.get(k) || '').trim().slice(0, 1000);
  if (!g('name') || !g('phone')) return json({ error: 'укажите имя и телефон' }, 400);
  const line = (k, v) => (v ? `<b>${esc(k)}:</b> ${esc(v)}` : '');
  const viewing = g('kind') === 'viewing';
  const service = g('kind') === 'service';
  // продажа или аренда: из формы (поле deal), а у старых страниц просмотра — по адресу объекта
  const deal = service ? '' : ['sale', 'rent'].includes(g('deal')) ? g('deal')
    : viewing ? (/(^|[-/])(prodazha|prodaja)([-/]|$)/.test(g('url')) ? 'sale' : /(^|[-/])(arenda|izdavanje)([-/]|$)/.test(g('url')) ? 'rent' : '') : '';
  const sale = deal === 'sale';
  const dealTag = sale ? ' · 🏠 <b>Продажа</b>' : deal === 'rent' ? ' · 🔑 Аренда' : '';
  const text = [
    (viewing ? '📅 <b>Запись на просмотр</b>' : service ? '💼 <b>Заявка на консультацию</b>' : '🔎 <b>Заявка на подбор</b>') + dealTag,
    service ? line('Услуга', g('service')) : '',
    viewing ? line('Объект', [g('title'), g('price')].filter(Boolean).join(', ')) : line(service ? 'Комментарий' : sale ? 'Хочет купить' : 'Ищет', g('wish')),
    !viewing && !service ? line('Бюджет', g('budget')) : '',
    (viewing || service) && g('url') ? esc(g('url')) : '',
    line('Имя', g('name')),
    line('Телефон', g('phone')),
    line('Ответить в', g('via')),
  ].filter(Boolean).join('\n');
  const dealWord = sale ? 'Продажа' : deal === 'rent' ? 'Аренда' : '';
  crmIngest(env, ctx, {
    kind: viewing ? 'viewing' : service ? 'service' : 'match',
    name: g('name'), phone: g('phone'), via: g('via'), deal,
    wish: viewing ? '' : [!service && dealWord, !service && g('budget') && `Бюджет: ${g('budget')}`, g('wish')].filter(Boolean).join('. '),
    title: viewing ? [dealWord && `${dealWord}:`, [g('title'), g('price')].filter(Boolean).join(', ')].filter(Boolean).join(' ') : service ? g('service') : dealWord,
    url: g('url'),
  });
  // автоответ клиенту: в фоне, после заявки агенту, чтобы форма не ждала WhatsApp
  const replyKind = viewing ? (sale ? 'viewing_sale' : 'viewing') : service ? '' : sale ? 'podbor_sale' : 'podbor';
  const startAutoreply = () => {
    if (!autoreplyOn(env) || !replyKind) return;
    const p = autoreply(env, { kind: replyKind, name: g('name'), phone: g('phone'), lang: leadLang(fd, request) })
      .then((note) => {
        if (!note || !env.TG_TOKEN || !chat) return;
        const m = new FormData();
        m.append('chat_id', chat);
        m.append('text', `${note}\nКлиент: ${g('name')}, ${g('phone')}`);
        return tg(env, 'sendMessage', m);
      })
      .catch(() => {});
    if (ctx?.waitUntil) ctx.waitUntil(p);
  };
  if (!env.TG_TOKEN || !chat) { startAutoreply(); return json({ ok: true }); }
  try {
    const m = new FormData();
    m.append('chat_id', chat);
    m.append('text', text);
    m.append('parse_mode', 'HTML');
    m.append('link_preview_options', JSON.stringify({ is_disabled: !viewing }));
    // кнопка «Ответить в WhatsApp»: открывает WhatsApp с готовым приветствием на языке клиента (бесплатно, отправку жмёт агент)
    const waTo = replyKind && !autoreplyOn(env) ? waNumber(g('phone')) : '';
    if (waTo) {
      const first = g('name').split(/\s+/)[0].slice(0, 40) || g('name');
      const greet = AUTOREPLY_TEXT[replyKind][leadLang(fd, request)](first);
      m.append('reply_markup', JSON.stringify({ inline_keyboard: [[{ text: 'Ответить в WhatsApp', url: `https://wa.me/${waTo}?text=${encodeURIComponent(greet)}` }]] }));
    }
    await tg(env, 'sendMessage', m);
  } catch (e) {
    startAutoreply();
    return json({ error: 'сервер не смог передать заявку' }, 502);
  }
  startAutoreply();
  return json({ ok: true });
}

// ---------- CRM: закрытый раздел /crm/ ----------
// Переменные в Cloudflare (Settings → Variables and Secrets): CRM_LOGIN, CRM_PASSWORD, CRM_SECRET (тот же, что у робота).
// Заявки хранятся в базе облачного робота (CRM_API, по умолчанию halo-probe), worker сайта только передаёт их.
const CRM_API_DEFAULT = 'https://halo-probe.azarov-igor-9212.workers.dev';
const crmOn = (env) => !!(env.CRM_SECRET && env.CRM_LOGIN && env.CRM_PASSWORD);
const crmBase = (env) => String(env.CRM_API || CRM_API_DEFAULT).replace(/\/+$/, '');
function crmIngest(env, ctx, lead) {
  if (!crmOn(env)) return;
  const p = fetch(`${crmBase(env)}/crm/ingest`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-crm-key': env.CRM_SECRET },
    body: JSON.stringify({ lead: { ...lead, data: { source: 'site', at: Date.now() } } }),
  }).catch(() => {});
  if (ctx?.waitUntil) ctx.waitUntil(p);
}
const enc = new TextEncoder();
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const sessionKey = (env) => `${env.CRM_SECRET}|${env.CRM_LOGIN}|${env.CRM_PASSWORD}`;
const CRM_DAYS = 30;
async function crmAuthed(request, env) {
  const c = (request.headers.get('cookie') || '').match(/(?:^|;\s*)crm=([^;]+)/);
  if (!c) return false;
  const [exp, sig] = decodeURIComponent(c[1]).split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return sig === await hmac(sessionKey(env), exp);
}
const crmHeaders = { 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' };
function withHeaders(res, extra) {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries(extra)) r.headers.set(k, v);
  return r;
}
const redirect = (to, cookie) => new Response(null, { status: 303, headers: { location: to, ...crmHeaders, ...(cookie ? { 'set-cookie': cookie } : {}) } });
async function crm(request, env, url) {
  const p = url.pathname;
  // Хостинг сам переадресует /x.html → /x и /x/index.html → /x/. Внутри worker переадресацию проходим сами,
  // иначе браузер получает её и снова приходит сюда (бесконечный круг)
  const asset = async (path) => {
    let r = await env.ASSETS.fetch(new Request(`${url.origin}${path}`, { method: 'GET', headers: request.headers }));
    for (let i = 0; i < 3 && r.status >= 300 && r.status < 400 && r.headers.get('location'); i++) {
      r = await env.ASSETS.fetch(new Request(new URL(r.headers.get('location'), url.origin), { method: 'GET', headers: request.headers }));
    }
    return withHeaders(r, crmHeaders);
  };
  if (!crmOn(env)) {
    return new Response('CRM ещё не настроена: добавьте переменные CRM_LOGIN, CRM_PASSWORD и CRM_SECRET в настройках Worker сайта.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8', ...crmHeaders } });
  }
  if (p === '/crm/login' || p === '/crm/login/') {
    if (request.method === 'POST') {
      const fd = await request.formData().catch(() => null);
      const login = String(fd?.get('login') || '').trim();
      const pass = String(fd?.get('password') || '');
      // сравниваем подписи, а не строки: время ответа не зависит от того, сколько символов совпало
      const ok = (await hmac(env.CRM_SECRET, login + '\n' + pass)) === (await hmac(env.CRM_SECRET, env.CRM_LOGIN + '\n' + env.CRM_PASSWORD));
      if (!ok) { await new Promise((r) => setTimeout(r, 800)); return redirect('/crm/login/?error=1'); }
      const exp = String(Date.now() + CRM_DAYS * 864e5);
      const cookie = `crm=${encodeURIComponent(exp + '.' + await hmac(sessionKey(env), exp))}; Path=/crm; Max-Age=${CRM_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
      return redirect('/crm/', cookie);
    }
    return asset('/crm/login');
  }
  if (p === '/crm/logout') return redirect('/crm/login/', 'crm=; Path=/crm; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
  if (p === '/crm/crm.css' || p === '/crm/logo.png') return asset(p);
  if (!(await crmAuthed(request, env))) {
    if (p.startsWith('/crm/api/')) return json({ error: 'войдите заново' }, 401);
    return redirect('/crm/login/');
  }
  if (p.startsWith('/crm/api/')) {
    const r = await fetch(`${crmBase(env)}/crm/${p.slice('/crm/api/'.length)}`, {
      method: request.method,
      headers: { 'content-type': 'application/json', 'x-crm-key': env.CRM_SECRET },
      body: request.method === 'POST' ? await request.text() : undefined,
    }).catch((e) => json({ error: 'база заявок недоступна: ' + e.message }, 502));
    return withHeaders(r, crmHeaders);
  }
  if (p === '/crm' || p === '/crm/') return asset('/crm/');
  return asset(p);
}

// Основной домен. Технический адрес *.workers.dev и www перенаправляются сюда навсегда (301).
const CANONICAL_HOST = 'maxisgroup-serbia.com';

let objMap = null; // номер объекта -> адрес страницы (dist/obekt-map.json)
// Номер объекта в начале адреса: «ho-5425…», «fz-6a93…», «og-03-49…»
function byListingId(map, slug) {
  const p = slug.split('-');
  return map?.[p.slice(0, 2).join('-')] || map?.[p.slice(0, 3).join('-')] || null;
}
async function objectRedirect(request, env, url) {
  const m = url.pathname.match(/^(\/(?:en|zh|tr|sr))?\/obekt\/([a-z]{2}-[a-z0-9-]+)/);
  if (!m) return null;
  const prefix = m[1] || '';
  if (!objMap) {
    try {
      const r = await env.ASSETS.fetch(new Request(`${url.origin}/obekt-map.json`));
      if (r.ok) objMap = await r.json();
    } catch (e) { /* карта недоступна: отдаём обычную 404 */ }
  }
  const slug = byListingId(objMap, m[2]);
  return slug && url.pathname !== `${prefix}/obekt/${slug}/` ? Response.redirect(`${url.origin}${prefix}/obekt/${slug}/`, 301) : null;
}

// Страница каталога, которой больше нет (/arenda/vracar/stranica-9/ после сокращения списка): на первую страницу раздела
function pageRedirect(url) {
  const m = url.pathname.match(/^((?:\/(?:en|zh|tr|sr))?\/(?:arenda|prodazha)(?:\/[a-z0-9-]+)?)\/stranica-\d+\/?$/);
  return m ? Response.redirect(`${url.origin}${m[1]}/`, 301) : null;
}

// Страница района, которой больше нет (объекты сданы или «район» был мусорным полем, например /arenda/luksuzan/):
// постоянный редирект в общий раздел аренды или продажи, а не 404
function sectionRedirect(url) {
  const m = url.pathname.match(/^(\/(?:en|zh|tr|sr))?\/(arenda|prodazha)\/[a-z0-9-]+\/?$/);
  return m ? Response.redirect(`${url.origin}${m[1] || ''}/${m[2]}/`, 301) : null;
}

// Объявления, которого больше нет (аренда старше 30 дней убирается автоматически, scripts/prune-rent.mjs):
// постоянный редирект на район объекта (dist/gone-map.json), а если район неизвестен — в раздел по слову в адресе
let goneMap = null;
async function goneListingRedirect(env, url) {
  const m = url.pathname.match(/^(\/(?:en|zh|tr|sr))?\/obekt\/([a-z0-9-]+)\/?$/);
  if (!m) return null;
  if (!goneMap) {
    try {
      const r = await env.ASSETS.fetch(new Request(`${url.origin}/gone-map.json`));
      if (r.ok) goneMap = await r.json();
    } catch (e) { /* карта недоступна: ниже раздел по слову в адресе */ }
  }
  const section = byListingId(goneMap, m[2]) || (/(^|-)(izdavanje|arenda)(-|$)/.test(m[2]) ? 'arenda' : /(^|-)(prodaja|prodazha)(-|$)/.test(m[2]) ? 'prodazha' : null);
  return section ? Response.redirect(`${url.origin}${m[1] || ''}/${section}/`, 301) : null;
}

// Проверка у источника для scripts/check-sources.mjs (ежедневно в GitHub Actions).
// Halo Oglasi и KupujemProdajem не пускают серверы GitHub, поэтому объявление открывается отсюда, из сети Cloudflare.
// Только для объектов, которые сейчас есть на сайте (obekt-map.json), ответ кэшируется на 6 часов.
// Отдаёт только признаки (код ответа, есть ли номер объявления в итоговом адресе, проверка «вы человек?»), а не саму страницу.
const SRC_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
async function sourceCheck(request, env, url, ctx) {
  const id = String(url.searchParams.get('id') || '');
  const deal = url.searchParams.get('deal') === 'sale' ? 'prodaja' : 'izdavanje';
  const m = id.match(/^(ho|kp)-(\d{5,16})$/);
  if (!m) return json({ error: 'id' }, 400);
  if (!objMap) {
    try { const r = await env.ASSETS.fetch(new Request(`${url.origin}/obekt-map.json`)); if (r.ok) objMap = await r.json(); } catch (e) { /* ниже ответим 404 */ }
  }
  if (!objMap?.[id]) return json({ error: 'нет на сайте' }, 404);
  const cache = caches.default;
  const key = new Request(`${url.origin}/api/src-check?id=${id}&deal=${deal}`);
  const hit = await cache.match(key);
  if (hit) return hit;
  // Halo открывает объявление только по настоящему адресу (с названием); берём его из запроса, но только адрес Halo с этим номером
  let src = `https://www.kupujemprodajem.com/nekretnine-${deal}/stanovi/x/oglas/${m[2]}`;
  if (m[1] === 'ho') {
    let u = null;
    try { u = new URL(url.searchParams.get('u') || ''); } catch (e) { /* нет адреса */ }
    if (!u || u.protocol !== 'https:' || u.hostname !== 'www.halooglasi.com' || !u.pathname.endsWith(`/${m[2]}`)) return json({ error: 'нужен адрес объявления на Halo' }, 400);
    src = `https://www.halooglasi.com${u.pathname}`;
  }
  let out;
  try {
    const r = await fetch(src, { headers: { 'user-agent': SRC_UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'sr,en;q=0.8' }, redirect: 'follow' });
    const t = (await r.text()).slice(0, 400000);
    const low = t.toLowerCase();
    const final = r.url || src;
    const title = ((t.match(/<title[^>]*>([^<]{0,160})/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
    out = {
      id, status: r.status, final, idInUrl: final.includes(m[2]), idInPage: t.includes(m[2]), title, len: t.length,
      challenge: /just a moment|cf-chl|captcha|your request was blocked|access denied/i.test(t.slice(0, 20000)),
      notFound: ['stranica koju tražite ne postoji', 'oglas nije pronađen', 'oglas ne postoji', 'oglas je istekao', 'oglas više nije aktivan'].filter((w) => low.includes(w)),
    };
  } catch (e) { out = { id, status: 0, error: String(e.message || e).slice(0, 200) }; }
  const res = new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=21600', 'x-robots-tag': 'noindex' } });
  if (out.status) ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = env.CANONICAL_HOST || CANONICAL_HOST;
    const read = request.method === 'GET' || request.method === 'HEAD';
    if (read && url.hostname !== host && (url.hostname.endsWith('.workers.dev') || url.hostname === `www.${host}`)) {
      return Response.redirect(`https://${host}${url.pathname}${url.search}`, 301);
    }
    if (url.pathname === '/crm' || url.pathname.startsWith('/crm/')) return crm(request, env, url);
    if (url.pathname === '/api/submit') return submit(request, env, ctx);
    if (url.pathname === '/api/lead') return lead(request, env, ctx);
    if (url.pathname === '/api/src-check' && read) return sourceCheck(request, env, url, ctx);
    const res = await env.ASSETS.fetch(request);
    if (res.status === 404 && read) return (await objectRedirect(request, env, url)) || pageRedirect(url) || sectionRedirect(url) || (await goneListingRedirect(env, url)) || res;
    return res;
  },
};
