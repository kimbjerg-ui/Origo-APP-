// Origo · Kort til repetition, genereret fra regionsmappernes tabeller (dybde-*.js). Egne tekster, ingen skolemateriale.
const SKIP = /^(nerver fra|plexus|rami|nn\. |hud)/i;
const uniq = a => [...new Set(a)];
const shufl = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NAVN = { skulder: 'Skulder', albue: 'Albue', haandled: 'Håndled', haand: 'Hånd', hofte: 'Hofte', knae: 'Knæ', ankel: 'Ankel', fod: 'Fod', 'ansigt-kaebe': 'Ansigt og kæbe', 'nakke-hals': 'Nakke og hals', 'columna-thorax': 'Columna og thorax', 'columna-bugvaeg': 'Columna og bugvæg', baekken: 'Bækken' };
export async function dybdeKort(CARDS, CARD) {
  const mods = await Promise.all([import('./dybde-oe.js?v=2'), import('./dybde-ue.js?v=2'), import('./dybde-st.js?v=2')]);
  const D = Object.assign({}, ...mods.map(m => m.D));
  const allNerve = uniq(Object.values(D).flatMap(d => d.musk.map(m => m[4])).filter(n => n && !SKIP.test(n) && n.length < 70));
  const allType = uniq(Object.values(D).flatMap(d => d.led.map(l => l.type)).filter(t => t.length < 90));
  const out = [];
  for (const [id, d] of Object.entries(D)) {
    const kaps = [['hofte', 'knae', 'ankel', 'fod', 'skulder', 'albue', 'haandled', 'haand'].includes(id) ? 'regioner' : 'stamme'];
    const rn = NAVN[id] || id;
    d.musk.forEach((m, i) => {
      const navn = m[0].split(' (')[0].split(':')[0];
      if (m[4] && !SKIP.test(m[4]) && m[4].length < 70 && !/^[^a-zæøå]*$/i.test(navn) && navn.length < 45) {
        const base = m[4].split(' (')[0].toLowerCase(); const dd = shufl(allNerve.filter(n => !n.toLowerCase().includes(base) && !base.includes(n.split(' (')[0].toLowerCase()) && !/ og /.test(n))).slice(0, 3);
        if (dd.length === 3) out.push({ id: `dm:${id}:${i}`, kaps, q: `Hvilken nerve forsyner <i class="la">${esc(navn)}</i> (${esc(rn)})?`, a: m[4], d: dd, x: `${navn}: udspring ${m[1]}. Hæfte ${m[2]}. ${m[3]}.` });
      }
      out.push({ id: `dh:${id}:${i}`, kaps, q: `${esc(rn)}: hvor udspringer og hæfter <i class="la">${esc(navn)}</i>, og hvad gør den?`, a: `Udspring: ${m[1]}. Hæfte: ${m[2]}. Funktion: ${m[3]}.`, x: `Nerve: ${m[4]}.`, self: true });
    });
    d.led.forEach((l, i) => {
      const dd = shufl(allType.filter(t => t !== l.type && t.split(',')[0] !== l.type.split(',')[0])).slice(0, 3);
      if (l.type.length < 90) out.push({ id: `dl:${id}:${i}`, kaps, q: `Hvilken type led er <i class="la">${esc(l.n)}</i>?`, a: l.type, d: dd, x: `${l.n}: ${l.fl}. ${l.fr}.` });
      out.push({ id: `dlf:${id}:${i}`, kaps, q: `${esc(rn)}: beskriv <i class="la">${esc(l.n)}</i> (ledflader, frihedsgrader, kapsel og ligamenter).`, a: `Ledflader: ${l.fl}. Frihedsgrader: ${l.fr}. Kapsel: ${l.ka || 'se tabellen'}. Ligamenter: ${l.lig || 'se tabellen'}.`, x: l.fi ? `Fibrøst væv: ${l.fi}.` : '', self: true });
    });
    d.ner.forEach((n, i) => {
      if (n[2].length < 140 && !/^M-U-R/.test(n[0]) && n[0] !== 'Huskeregel') out.push({ id: `dn:${id}:${i}`, kaps, q: `${esc(rn)}: hvad forsyner <i class="la">${esc(n[0])}</i>?`, a: n[2], x: `Forløb: ${n[1]}.`, self: true });
    });
  }
  for (const c of out) { CARDS.push(c); CARD[c.id] = c; }
  return out.length;
}
