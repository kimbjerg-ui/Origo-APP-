// Origo · «Det skal du kunne»: den præcise liste pr. region til den mundtlige anatomieksamen, eksamensrunden og øvelsen «det, du glemte».
// Formen følger skolens eksamensopgave (2. semester, del 2): man trækker én af 17 regioner, og spørgsmål 1–5 handler om regionen.
// Listen bliver lavet ud fra regionens egne data (data/eksamen.js), så kravet og svaret aldrig kan sige noget forskelligt.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s).toLowerCase().replace(/<[^>]*>/g, '').replace(/[^a-z0-9æøå]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
const dl = R => `<dl>${R.filter(x => x[1] && x[1] !== '–').map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`;
const lille = s => s.replace(/^(Mm?|Nn?|Ligg?|Aa?|Vv?|Lnn|Artt?)\./, x => x.toLowerCase()); // forkortelsen skrives med lille inde i en sætning
const bland = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dag = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// Kar står ikke i spørgsmål 1–5, men er undervist (UE kar, forelæsning 9) og hører til spørgsmål 8 og 9. [navn, forløb, hvad den forsyner eller modtager, husk]
const KAR = {
  r8: [
    ['A. poplitea', 'Fortsætter fra a. femoralis ved hiatus adductorius og løber ned gennem fossa poplitea, dybest og tættest på knoglen. Deler sig i a. tibialis anterior og a. tibialis posterior.', 'Afgiver grenene til rete articulare genus (netværket omkring knæet) og a. media genus til korsbånd og synovialmembran.', 'Rækkefølgen bagfra og ind i fossa poplitea: n. tibialis, v. poplitea, a. poplitea.'],
    ['V. poplitea', 'Ligger mellem n. tibialis og a. poplitea og fortsætter som v. femoralis.', 'Samler de dybe vener fra underbenet og modtager v. saphena parva.', ''],
    ['V. saphena magna', 'Overfladisk, foran mediale malleol, bag mediale femurkondyl og op til hiatus saphenus.', 'Tømmer sig i v. femoralis.', ''],
    ['V. saphena parva', 'Overfladisk, bag laterale malleol og op midt på læggen.', 'Tømmer sig i v. poplitea.', ''],
    ['Lnn. popliteales', 'Lymfeknuder i fossa poplitea.', 'Lymfen følger venerne videre mod lyskens lymfeknuder.', '']
  ]
};
// Svar, der er for korte i modelbesvarelsen til at stå alene på listen: '<region>:<navn>'
const UDDYB = { 'r8:lig-capitis-fibulae-anterius-og-posterius': 'Går fra caput fibulae til condylus lateralis tibiae, fortil og bagtil. Forstærker kapslen og holder caput fibulae ind mod tibia.' };
// Regionens egen model i 3D (se dyb3d.js)
const TRED = { r8: ['knae', 'Knæet i 3D'], r10: ['fod', 'Foden og anklen i 3D'], r12: ['fod', 'Foden i 3D'], r13: ['skulder', 'Skulderen i 3D'], r15: ['albue', 'Albuen i 3D'], r16: ['haand', 'Hånden og håndleddet i 3D'], r17: ['haand', 'Hånden i 3D'] };
export const treD = r => TRED[r.id];

// Muskler, som forelæsningen lægger under regionen, men som ikke står i modelbesvarelsen
const ekstraMus = (r, E, F) => [...new Set((F?.UND?.[r.id]?.grp || []).flatMap(g => g[1]))].filter(i => !r.mus.includes(i) && E.MREF[i]);

export function krav(r, E, F) {
  const G = []; let led = '';
  G.push({ id: 'bev', nr: 1, n: 'Bevægelser og muskelarbejde', sig: 'Bevægelse, frihedsgrader, akse, muskler og typen af muskelarbejde.', p: [
    ...r.bev.map(b => { led = b[0] || led; return { id: 'bev:' + slug(led + ' ' + b[1]), t: `${b[1]}`, u: led, svar: dl([['Akse og plan', b[2]], ['Udslag', b[3]], ['Muskler', b[4]]]) }; }),
    { id: 'bev:arbejde', t: 'Koncentrisk, excentrisk og statisk arbejde', u: 'Ét eksempel på hver', svar: `<ul>${r.arb.map(a => `<li>${a}</li>`).join('')}</ul>` }] });
  G.push({ id: 'led', nr: 2, n: 'Led og ledbånd', sig: 'Ledtype, ledflader, frihedsgrader, kapsel, ligamenter og fibrobrusk.', p: r.led.flatMap(l => {
    const k = slug(l.n), ud = [{ id: 'led:' + k, t: l.n, u: 'Ledtype, ledflader, frihedsgrader og kapsel', svar: dl([['Ledtype', l.type], ['Ledflader', l.fl], ['Frihedsgrader', l.fr], ['Kapsel', l.ka], ['Husk', l.an]]) }];
    for (const [n, d] of l.lig || []) ud.push({ id: 'lig:' + k + ':' + slug(n), t: n, u: 'Forløb, og hvad det gør', svar: `<p>${esc(UDDYB[r.id + ':' + slug(n)] || d)}</p>`, lig: 1 });
    if (l.fi && l.fi !== '–') ud.push({ id: 'fi:' + k, t: `Fibrobrusk og andet i leddet`, u: l.n, svar: `<p>${esc(l.fi)}</p>`, fi: l.n });
    return ud;
  }) });
  const mus = (i, ek) => { const m = E.MREF[i]; return m && { id: 'mus:' + i, t: m.n, u: ek ? 'Nævnt i forelæsningen til regionen' : 'Udspring, hæfte, funktion, nerve, form og beliggenhed', mus: m, tred: window.OB?.MUSKLER?.[i] ? i : '', svar: dl([['Udspring', m.o], ['Hæfte', m.i], ['Funktion', m.f], ['Nerve', m.inn + (m.rod ? ` (${m.rod})` : '')], ['Beliggenhed', m.r]]) }; };
  G.push({ id: 'mus', nr: 3, n: 'Muskler', sig: 'Udspring, hæfte, funktion, innervation, form og beliggenhed.', p: [...r.mus.map(i => mus(i)), ...ekstraMus(r, E, F).map(i => mus(i, 1))].filter(Boolean) });
  G.push({ id: 'bind', nr: 4, n: 'Bindevæv', sig: 'Beskriv og vis regionens bindevæv.', p: r.bind.filter(b => !/^Se ledd(et|ene)\.?$/.test(b[1])).map(([n, d]) => ({ id: 'bind:' + slug(n), t: n, u: '', svar: `<p>${esc(d)}</p>` })) });
  G.push({ id: 'nerv', nr: 5, n: 'Nerver', sig: 'Dannelse, forløb og innervation.', p: r.nerv.map(n => ({ id: 'nerv:' + slug(n[0]), t: n[0], u: 'Rødder, forløb og hvad den forsyner', nerv: n, svar: dl([['Dannes af', n[1]], ['Forløb', n[2]], ['Forsyner', n[3]], ['Klinik', n[4]]]) })) });
  G.push({ id: 'demo', nr: '', n: 'Vis det på skelet, model eller dig selv', sig: 'Det er også en praktisk eksamen.', p: r.demo.map(d => ({ id: 'demo:' + slug(d), t: d, u: '', svar: '' })) });
  if (KAR[r.id]) G.push({ id: 'kar', nr: '', n: 'Kar og lymfe', ekstra: 1, sig: 'Hører ikke til de fem punkter, men er undervist, og censor må spørge uden for regionen.', p: KAR[r.id].map(([n, a, b, c]) => ({ id: 'kar:' + slug(n), t: n, u: 'Forløb og grene', svar: dl([['Forløb', a], ['Forsyner eller modtager', b], ['Husk', c]]) })) });
  return G;
}

// ---------- hvad der sidder ----------
// st().krav[region][punkt] = [trin, dato]. Trin 0: glemt, 1–3: husket så mange gange. Datoen er næste gang, punktet kommer igen.
const VENT = [1, 3, 7, 21];
const rum = (ek, r) => ((ek.krav ||= {})[r.id] ||= {});
export function saet(ek, r, id, ok) { const R = rum(ek, r), t = ok ? Math.min(3, (R[id]?.[0] || 0) + 1) : 0; R[id] = [t, dag(VENT[t])]; }
export const sidder = (ek, r, id) => (ek.krav?.[r.id]?.[id]?.[0] || 0) > 0;
export const roert = (ek, r) => !!Object.keys(ek.krav?.[r.id] || {}).length;
export const andel = (ek, r, E, F) => { const P = krav(r, E, F).filter(g => !g.ekstra).flatMap(g => g.p); return P.length ? P.filter(p => sidder(ek, r, p.id)).length / P.length : 0; };
// Punkter, der skal øves nu: det, man glemte, og det, der er tid til at gentage. alt: også det, man aldrig har prøvet i den region.
export function skal(ek, E, F, kun) {
  const idag = dag(), ud = [];
  for (const r of E.REG) { if (kun ? r.id !== kun : !roert(ek, r)) continue; for (const g of krav(r, E, F)) for (const p of g.p) { const v = ek.krav?.[r.id]?.[p.id]; if (p.svar && (v ? v[1] <= idag || (kun && !v[0]) : !!kun)) ud.push({ r, g, p, v }); } }
  return ud.sort((a, b) => (a.v ? a.v[0] : 1.5) - (b.v ? b.v[0] : 1.5));
}

// ---------- hvor står det i slidesene? ----------
// Finder den første slide i regionens egne forelæsninger, der nævner navnet. Kun en genvej til at læse mere, ikke en kildeangivelse for hvert ord.
const HUSK = new Map();
export function slide(p, r, F) {
  if (!F) return null; const noegle = r.id + p.id; if (HUSK.has(noegle)) return HUSK.get(noegle);
  let navn = p.t.replace(/\([^)]*\)/g, ' ').replace(/\b(mm?|nn?|ligg?|aa?|vv?|lnn|artt?|m)\.\s*/gi, ' ').split(/ og |,|:|\//)[0].trim().toLowerCase(), ud = null;
  if (navn.length > 4 && !/^(bev|demo|fi)/.test(p.id)) ydre: for (const f of F.filer.filter(f => f.reg.includes(r.id))) for (const s of f.s) if (s.nr > 2 && s.l.join(' ').toLowerCase().replace(/\s+/g, ' ').includes(navn)) { ud = { f, nr: s.nr }; break ydre; }
  HUSK.set(noegle, ud); return ud;
}
export const svarHtml = (p, r, F) => { const s = slide(p, r, F); return `${p.svar || ''}${s || p.tred ? `<p class="kvl">${p.tred ? `<a href="#kroppen/${p.tred}">Vis i 3D</a>` : ''}${s ? `<a href="#eks/f-${s.f.id}/${s.nr}">Nævnt på slide ${s.nr} i ${esc(s.f.t)}</a>` : ''}</p>` : ''}`; };

// ---------- listen på regionens side ----------
export function kravSek(r, E, F, ek) {
  const G = krav(r, E, F), P = G.filter(g => !g.ekstra).flatMap(g => g.p), n = P.filter(p => sidder(ek, r, p.id)).length, d = treD(r);
  return `<section class="esec ekrav" id="sk"><h2>Det skal du kunne</h2>
  <p class="mut" style="margin:0">${n} af ${P.length} punkter sidder. Tryk på et punkt for at se svaret, og sæt flueben, når du kan forklare det uden at kigge.</p>
  <div class="ebar big" style="margin:0"><i style="width:${100 * n / P.length}%"></i></div>
  <div class="eacts" style="margin:0"><button class="btn acc" data-runde>Tag en eksamensrunde</button><a class="btn" href="#eks/igen/${r.id}">Øv det, der mangler</a>${d ? `<a class="btn" href="#kroppen/${d[0]}">${d[1]}</a>` : ''}</div>
  ${G.map(g => `<details class="kvg" data-g="${g.id}"><summary><span class="ai">${g.nr || (g.ekstra ? '+' : '✓')}</span><span class="kvn"><b>${esc(g.n)}</b><small>${esc(g.sig)}</small></span><span class="kvt">${g.p.filter(p => sidder(ek, r, p.id)).length} af ${g.p.length}</span></summary>
    <ul>${g.p.map(p => `<li><button class="kvb" data-p="${esc(p.id)}" aria-pressed="${sidder(ek, r, p.id)}" aria-label="Kan: ${esc(p.t)}"><span class="box"></span></button>${p.svar ? `<details><summary><b>${esc(p.t)}</b>${p.u ? `<small>${esc(p.u)}</small>` : ''}</summary><div class="kvs">${svarHtml(p, r, F)}</div></details>` : `<span class="kvx"><b>${esc(p.t)}</b></span>`}</li>`).join('')}</ul></details>`).join('')}</section>`;
}
export function kravWire(root, r, E, F, ek, gem) {
  root.querySelectorAll('.kvb').forEach(b => b.onclick = () => {
    const paa = b.getAttribute('aria-pressed') !== 'true', R = rum(ek, r); if (paa) R[b.dataset.p] = [1, dag(VENT[1])]; else R[b.dataset.p] = [0, dag(0)];
    b.setAttribute('aria-pressed', paa); gem();
    const g = b.closest('.kvg'), a = g.querySelectorAll('.kvb'); g.querySelector('.kvt').textContent = `${[...a].filter(x => x.getAttribute('aria-pressed') === 'true').length} af ${a.length}`;
    const P = krav(r, E, F).filter(x => !x.ekstra).flatMap(x => x.p), n = P.filter(p => sidder(ek, r, p.id)).length, s = root.querySelector('.ekrav');
    s.querySelector('p').firstChild.textContent = `${n} af ${P.length} punkter sidder. Tryk på et punkt for at se svaret, og sæt flueben, når du kan forklare det uden at kigge.`; s.querySelector('.ebar i').style.width = 100 * n / P.length + '%';
  });
}

// ---------- spørgsmål, en censor kunne stille ----------
export function censor(r, E, F) {
  const G = krav(r, E, F), alle = G.flatMap(g => g.p), Q = { led: [], mus: [], nerv: [], bind: [] };
  for (const p of alle) {
    if (p.lig) Q.led.push([`Hvordan forløber ${lille(p.t)}, og hvad gør det?`, p]);
    if (p.fi) Q.led.push([`Hvilke fibrobruskdannelser eller andre strukturer findes i ${lille(p.fi)}, og hvad gør de?`, p]);
    if (p.mus) { Q.mus.push([`Hvor udspringer og hæfter ${lille(p.t)}? Vis det.`, p]); Q.mus.push([`Hvilken nerve forsyner ${lille(p.t)}, og hvad laver musklen?`, p]); }
    if (p.nerv) { Q.nerv.push([`Hvordan forløber ${lille(p.t)} i regionen, og hvad forsyner den?`, p]); if (p.nerv[4]) Q.nerv.push([`Hvad er klinisk vigtigt ved ${lille(p.t)}?`, p]); }
    if (/^bind/.test(p.id)) Q.bind.push([`Fortæl om dette bindevæv: ${lille(p.t)}.`, p]);
  }
  const ud = bland(Object.values(Q).filter(a => a.length)).slice(0, 3).map(a => bland(a)[0]).map(([q, p]) => ({ q, id: p.id, svar: svarHtml(p, r, F) }));
  const g = bland(E.GQ)[0]; ud.push({ q: g.q, uden: g.nr, svar: `<ul>${g.keys.map(k => `<li>${esc(k)}</li>`).join('')}</ul><p class="kvl"><a href="#eks/${g.id}">Se hele modelbesvarelsen</a></p>` });
  return ud;
}

// ---------- eksamensrunden: forbered dig, forklar, censor spørger, kryds af, resultat ----------
const PREP = 10;
export function runde({ r, nr, E, F, ek, gem, faerdig }) {
  const d = document.createElement('div'); d.className = 'eoral'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Eksamensrunde');
  const G = krav(r, E, F), $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)], H = `Spørgsmål ${nr || r.nr[0]}: ${esc(r.n)}`;
  let fase = 'start', tm = null, slut = 0, laengde = 0, tale = 10, Q = censor(r, E, F), noter = ''; const kan = new Set();
  const luk = () => { clearInterval(tm); d.remove(); document.removeEventListener('keydown', tast); removeEventListener('hashchange', luk); };
  const tast = e => { if (e.key === 'Escape') luk(); };
  const ur = min => { laengde = min * 60e3; slut = Date.now() + laengde; clearInterval(tm); tik(); tm = setInterval(tik, 500); };
  const tik = () => { const c = $('#kU'); if (!c) return clearInterval(tm); const s = Math.max(0, Math.ceil((slut - Date.now()) / 1000)); c.textContent = s ? `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'Tiden er gået'; c.classList.toggle('low', s <= 60); $('#kB').style.width = `${100 - s * 1e5 / laengde}%`; if (!s) clearInterval(tm); };
  const URET = '<div class="eoclock" id="kU" role="timer"></div><div class="ebar big"><i id="kB"></i></div>', FEM = G.filter(g => g.nr).map(g => `<li><b>${esc(g.n)}</b> ${esc(g.sig)}</li>`).join('');
  const til = f => { fase = f; clearInterval(tm); vis(); d.querySelector('.eoin').scrollTop = 0; };
  function vis() {
    d.innerHTML = `<div class="eoin"><button class="eox" aria-label="Luk">×</button>${{
      start: () => `<span class="eyebrow">Eksamensrunde</span><h2>${H}</h2><p>1. Forbered dig i ${PREP} minutter.<br>2. Forklar regionen højt, og peg på skelet eller model.<br>3. Svar på fire spørgsmål, som en censor kunne stille.<br>4. Se præcis, hvad du manglede.</p><p class="mut">Hvor længe vil du tale? Spørg din underviser, hvor lang tid I får.</p><div class="eomins">${[5, 10, 15, 20].map(m => `<button data-m="${m}" aria-pressed="${m === tale}">${m} min</button>`).join('')}</div><button class="btn acc big" data-til="prep">Start forberedelsen</button><button class="btn" data-til="tal">Spring forberedelsen over</button>`,
      prep: () => `<span class="eyebrow">Forberedelse</span><h2>${H}</h2>${URET}<ol class="eohint kfem">${FEM}</ol><textarea id="kN" rows="4" placeholder="Dine stikord. De forsvinder, når runden er slut." aria-label="Dine stikord">${esc(noter)}</textarea><button class="btn acc big" data-til="tal">Jeg er klar</button>`,
      tal: () => `<span class="eyebrow">Du har ordet</span><h2>${H}</h2>${URET}${noter ? `<p class="knoter">${esc(noter)}</p>` : `<ol class="eohint">${G.filter(g => g.nr).map(g => `<li>${esc(g.n)}</li>`).join('')}</ol>`}<button class="btn acc big" data-til="censor">Jeg er færdig</button>`,
      censor: () => `<span class="eyebrow">Censor spørger</span><h2>Svar højt, før du åbner svaret</h2>${Q.map((q, i) => `<div class="kq"><p><b>${i + 1}.</b> ${esc(q.q)}${q.uden ? ` <small class="mut">Uden for regionen: spørgsmål ${q.uden}</small>` : ''}</p><details><summary>Vis svaret</summary><div class="kvs">${q.svar}</div></details></div>`).join('')}<button class="btn acc big" data-til="tjek">Videre til tjeklisten</button>`,
      tjek: () => `<span class="eyebrow">Tjek dig selv</span><h2>Hvad fik du med?</h2><p class="mut">Tryk på det, du forklarede rigtigt. Vær ærlig: resten kommer igen i morgen.</p>${G.map(g => `<div class="ktg"><div class="kth"><b>${esc(g.n)}</b><button class="pill" data-alle="${g.id}">Alle</button></div><ul class="eotick">${g.p.map(p => `<li><button data-p="${esc(p.id)}" aria-pressed="${kan.has(p.id)}"><span class="box"></span><span>${esc(p.t)}</span></button></li>`).join('')}</ul></div>`).join('')}<div class="ktb"><span id="kT"></span><button class="btn acc big" data-gem>Se resultatet</button></div>`,
      slut: () => { const K = G.filter(g => !g.ekstra), alle = K.flatMap(g => g.p), n = alle.filter(p => kan.has(p.id)).length, m = G.flatMap(g => g.p.filter(p => !kan.has(p.id) && p.svar)); return `<span class="eyebrow">Resultat</span><h2>${n} af ${alle.length} punkter</h2>${K.map(g => { const k = g.p.filter(p => kan.has(p.id)).length; return `<div class="kres"><span>${esc(g.n)}</span><span>${k} af ${g.p.length}</span><div class="ebar"><i style="width:${100 * k / g.p.length}%"></i></div></div>`; }).join('')}${m.length ? `<p>${m.length} punkter kommer igen i morgen. Du kan også øve dem nu.</p><a class="btn acc big" href="#eks/igen/${r.id}">Øv det, du glemte</a>` : '<p>Du fik det hele med. Godt gået!</p>'}<button class="btn" data-luk>Luk</button>`; }
    }[fase]()}</div>`;
    $('.eox').onclick = () => { luk(); if (fase === 'slut') faerdig(); }; const l = $('[data-luk]'); if (l) l.onclick = () => { luk(); faerdig(); };
    $$('[data-m]').forEach(b => b.onclick = () => { tale = +b.dataset.m; vis(); });
    $$('[data-til]').forEach(b => b.onclick = () => { const t = $('#kN'); if (t) noter = t.value.trim(); til(b.dataset.til); });
    if (fase === 'prep') ur(PREP); if (fase === 'tal') ur(tale);
    if (fase === 'tjek') {
      const tal = () => { $('#kT').textContent = `${kan.size} af ${G.reduce((a, g) => a + g.p.length, 0)}`; }; tal();
      $$('[data-p]').forEach(b => b.onclick = () => { const p = b.dataset.p, on = !kan.has(p); on ? kan.add(p) : kan.delete(p); b.setAttribute('aria-pressed', on); tal(); });
      $$('[data-alle]').forEach(b => b.onclick = () => { const g = G.find(x => x.id === b.dataset.alle), on = !g.p.every(p => kan.has(p.id)); g.p.forEach(p => on ? kan.add(p.id) : kan.delete(p.id)); b.closest('.ktg').querySelectorAll('[data-p]').forEach(x => x.setAttribute('aria-pressed', on)); tal(); });
      $('[data-gem]').onclick = () => { G.forEach(g => g.p.forEach(p => saet(ek, r, p.id, kan.has(p.id)))); const alle = G.filter(g => !g.ekstra).flatMap(g => g.p); ek.oral[r.id] = { p: Math.round(100 * alle.filter(p => kan.has(p.id)).length / alle.length), d: new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) }; gem(); til('slut'); };
    }
    const f = $('button.big') || $('.eox'); if (fase !== 'prep') f?.focus({ preventScroll: true });
  }
  document.body.appendChild(d); document.addEventListener('keydown', tast); addEventListener('hashchange', luk); vis();
}

// ---------- øv det, du glemte ----------
export function igen(app, { E, F, ek, gem, kun }) {
  const L = skal(ek, E, F, kun).slice(0, 15), r0 = kun && E.REG.find(r => r.id === kun); let i = 0, ok = 0;
  const top = `<a class="eback" href="${kun ? '#eks/' + kun : '#eksamen'}">← ${r0 ? esc(r0.n) : 'Eksamen'}</a>`;
  const vis = () => {
    if (i >= L.length) { const rest = skal(ek, E, F, kun).length; app.innerHTML = `<div class="eks"><div class="esingle">${top}<div class="kick">Øv dig</div><h1>${L.length ? `${ok} af ${L.length} sad` : 'Intet at øve lige nu'}</h1><p class="lead">${L.length ? 'Det, du huskede, kommer igen om nogle dage. Det, du glemte, kommer igen i morgen.' : 'Tag en eksamensrunde. Så samler Origo det, du mangler, her.'}</p><div class="eacts">${kun && rest && L.length ? '<button class="btn acc" id="kM">Tag flere</button>' : ''}<a class="btn" href="#eksamen">Til eksamen</a></div></div></div>`; const m = app.querySelector('#kM'); if (m) m.onclick = () => igen(app, { E, F, ek, gem, kun }); return; }
    const { r, g, p } = L[i];
    app.innerHTML = `<div class="eks"><div class="esingle">${top}<div class="kick">${esc(r.n)} · ${esc(g.n)} · ${i + 1} af ${L.length}</div><div class="card kkort"><h2>${esc(p.t)}</h2><p class="mut">${esc(p.u || g.sig)}</p><div id="kV"><button class="btn acc big" id="kVis">Vis svaret</button></div></div></div></div>`;
    app.querySelector('#kVis').onclick = () => { const v = app.querySelector('#kV'); v.innerHTML = `<div class="kvs">${svarHtml(p, r, F)}</div><div class="kto"><button class="btn" data-v="0">Glemt</button><button class="btn acc" data-v="1">Det kunne jeg</button></div>`; v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const t = b.dataset.v === '1'; saet(ek, r, p.id, t); if (t) ok++; gem(); i++; vis(); scrollTo(0, 0); }); };
  };
  vis();
}
