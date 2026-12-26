const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
for (const [deal, sid] of [['sale', '6ac89ed57c2d1e8c4f056dab'], ['rent', '6b281634d1ff323b340125d5'], ['sale', '6b2beec31fd43665310a5c27'], ['sale', '000000000000000000000001']]) {
  const r = await fetch(`https://www.4zida.rs/${deal === 'rent' ? 'izdavanje' : 'prodaja'}-stanova/x/x/${sid}`, { headers: { 'user-agent': UA, accept: 'text/html' } });
  const t = await r.text();
  const out = [];
  let i = -1; while ((i = t.indexOf(sid, i + 1)) >= 0 && out.length < 4) out.push(t.slice(Math.max(0, i - 120), i + 60).replace(/\s+/g, ' '));
  console.log('==', sid, r.status, r.url, 'len', t.length, 'not-found:', t.includes('not-found'), 'redirection:', t.includes('redirection'), 'og:title:', (t.match(/property="og:title" content="([^"]{0,80})/) || [])[1]);
  for (const o of out) console.log('   …', o);
  const nf = t.indexOf('not-found'); if (nf >= 0) console.log('   NF…', t.slice(Math.max(0, nf - 150), nf + 50).replace(/\s+/g, ' '));
}
