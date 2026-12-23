// Origo · Områder i dybden: foden, knæet, skulderen, albuen og hånden i 3D med led, ledbånd, sener, slimsække, nerver og kar.
// Her ligger siden. Navne, tekster og bevægelser ligger i dyb-<område>.js. Modellerne er bygget med `node gen/krop.mjs <område>` (CC BY-SA 4.0). Scenen er den samme som i krop.js.
import { kropScene, rolig, FLYT, flytKnap } from './krop.js?v=5';
import { L } from './dyb-fael.js?v=1';
const HENT = { fod: () => import('./dyb-fod.js?v=1'), knae: () => import('./dyb-knae.js?v=1'), skulder: () => import('./dyb-skulder.js?v=1'), albue: () => import('./dyb-albue.js?v=1'), haand: () => import('./dyb-haand.js?v=1') };
export const OMRAADER = Object.keys(HENT);

export async function dybde(c, id, arg = '') {
  const R = (await HENT[id]()).default, { X, EKS = {}, TEMA, LEDDENE, FRA, TX } = R;
  const { app, S, esc, shuf, en, navn, funktion, fakta, touch, track } = c, P = s => { const p = s.split('|'); return p[en ? 1 : 0] || p[0]; }, D = (d, e) => en ? e : d, $ = s => app.querySelector(s);
  app.innerHTML = `<div class="kro aaben"><div class="krs"><div class="krc" id="krS"><div class="krl"><i></i>${P(R.hent)}</div></div>
      <div class="krh"><h1>${P(R.navn)}</h1></div>
      <div class="krzo" role="group" aria-label="Zoom"><button type="button" data-z=".72" aria-label="${D('Tættere på', 'Closer')}">+</button><button type="button" data-z="1.4" aria-label="${D('Længere væk', 'Further away')}">−</button><button type="button" id="krGr" aria-pressed="false" title="${D('Flyt billedet', 'Move the view')}" aria-label="${D('Flyt billedet i stedet for at dreje', 'Move the view instead of turning')}">${FLYT}</button></div>
      <div class="krv nede" role="group" aria-label="${D('Se fra', 'View from')}">${R.sider.map(([k, t]) => `<button class="pill" type="button" data-fr="${k}">${P(t)}</button>`).join('')}</div></div>
    <div class="kri" id="krP" aria-live="polite"></div></div>`;
  const inf = $('#krP'); let v = null, tema = null, spil = null, valgt = null, vises = new Set(), med = new Set(), sigt = {};
  const typ = k => v.dele[k].x.t, ALLE = () => Object.keys(v.dele), KN = k => k.startsWith('k_');
  // Navn, dansk navn og forklaring på en del. Muskler med egen side i Origo bruger teksten derfra.
  function info(k) {
    if (X[k]) return { n: P(X[k][0]), d: P(X[k][1]), t: P(X[k][2]) }; if (EKS[k]) { const e = OB.KROP.ekstra[EKS[k]]; return { n: P(e[0]), d: '', t: P(e[1]) }; } if (OB.MUSKLER[k]) return { n: navn(k), d: '', t: funktion(k), f: fakta(k) };
    if (KN(k)) { const q = OB.KROPDEL(v.dele[k].x.l); return { n: q ? q[0] : v.dele[k].x.l, d: q ? en ? v.dele[k].x.l : q[1] : '', t: '' }; } if (BRUSK(k)) return { n: D('Ledbrusk', 'Articular cartilage'), d: '', t: D('Glat brusk, der dækker knoglens ledflade, så leddet glider let.', 'Smooth cartilage covering the joint surface so the joint glides easily.') }; return { n: v.dele[k].x.l, d: '', t: '' };
  }
  const F = { b: 0xe6dcc6, m: 0xa5443a, x: 0xa5443a, n: 0xf2cf4a, a: 0xd23b34, v: 0x4a74c9 }, BRUSK = k => /^art(icular)?_cart/.test(k), KAP = k => /capsul|^l_fkap|synovial_membranes|intercarpal_art/.test(k), SKEDE = k => /sheath|vaginae|^l_fib$/.test(k), SAEK = k => /bursa|^b_|^l_subac$/.test(k), RET = k => /retinac|thickened_part|^l_ring$|^l_kors$/.test(k), SENE = k => /^(l_hood|plantar_aponeurosis|gas_|aponeurosis_palmaris|bicipital_aponeurosis|iliotibial_tract|lig_patellae|pes)$/.test(k) || (R.id === 'fod' && k === 'gas');
  const farve = (x, k) => R.farver?.[k] ?? (BRUSK(k) ? 0x8fc9ff : /menisc|labrum|_disc/.test(k) && !/menisco/.test(k) ? 0x5fb7c9 : SAEK(k) ? 0xffcf4a : RET(k) ? 0xb77fe0 : SKEDE(k) ? 0x5fc4ea : KAP(k) ? 0xe3a7b8 : k === 'infrapatellar_fat_pad' ? 0xf0d27a : SENE(k) ? 0xdcbd98 : x.t === 'l' ? 0x72bd90 : F[x.t] ?? 0xcccccc);
  const synlig = d => { const k = d.key; if (KN(k)) return k === valgt ? 1 : sigt.vaek?.test(k) ? 0 : R.baggrund?.test(k) && tema?.id !== 'kno' ? .13 : sigt.gen?.test(k) || (valgt && SKJULT.test(valgt)) ? .22 : 1; if (!vises.has(k) && !med.has(k)) return 0; return SKEDE(k) || KAP(k) ? .5 : RET(k) ? .86 : SAEK(k) ? .92 : 1; };
  const SKJULT = R.skjult; // ligger mellem knogler, så knoglerne bliver gennemsigtige
  const se = (f, k) => v.stil(R.hel.m, k, FRA[f] || FRA.f);
  const vis = (a, b = [], s = {}) => { vises = new Set(a); med = new Set(b); sigt = s; }; // s: knogler, der er gennemsigtige (gen) eller væk (vaek)
  const ro = () => { if (v.igang) v.bevaeg(null); };
  const LUK = `<button class="krz" type="button" id="krZ" aria-label="${D('Tilbage', 'Back')}">✕</button>`, chips = A => `<div class="krg">${A.map(k => `<button class="chip" type="button" data-k="${k}">${esc(info(k).n)}</button>`).join('')}</div>`;
  const bind = () => inf.querySelectorAll('[data-k]').forEach(b => b.onclick = () => del(b.dataset.k));
  const top = () => { if (innerWidth < 900) scrollTo(0, app.querySelector('.kro').getBoundingClientRect().top + scrollY - 18); };
  function start() {
    ro(); tema = null; valgt = null; spil = null; vis(ALLE().filter(k => typ(k) === 'm' || typ(k) === 'x' || R.foerst(k))); v.vaelg(null); se(R.sider[0][0]);
    inf.innerHTML = `<a class="krti" href="#kroppen">← ${D('Hele kroppen', 'The whole body')}</a><p class="krx">${D(`Vælg, hvad du vil se nærmere på. ${P(R.navn)} har ${ALLE().length} dele, du kan trykke på.`, `Choose what to look at. ${P(R.navn)} has ${ALLE().length} parts you can tap.`)}</p><div class="krtm">${TEMA.map(t => `<button type="button" data-t="${t.id}" style="--f:${t.f}">${P(t.n)}</button>`).join('')}</div>
      <h2 class="krq">${D('Se det bevæge sig', 'See it move')}</h2><div class="krg">${R.start.map(([k, t]) => `<button class="chip" type="button" data-b="${k}">${P(t)}</button>`).join('')}</div>${OB.SKADER ? `<a class="btn line" style="margin-top:16px" href="#skader/omr/${R.id}">${D('Se hyppige skader', 'See common injuries')}</a>` : ''}`;
    inf.querySelectorAll('[data-t]').forEach(b => b.onclick = () => aabn(b.dataset.t)); inf.querySelectorAll('[data-b]').forEach(b => b.onclick = () => gang(b.dataset.b));
  }
  const nogler = t => (t.dele || []).flatMap(d => L(d[1])).filter(k => v.dele[k]);
  function aabn(id, fra) {
    const t = TEMA.find(x => x.id === id); if (!t) return start(); ro(); tema = t; valgt = null; spil = null; v.alene(0); track('lektion_start', R.id);
    if (id === 'led') vis(ALLE().filter(k => BRUSK(k) || /menisc|labrum|_disc/.test(k))); else vis(nogler(t), t.med ? L(t.med) : [], t); v.vaelg(null); se(fra || t.fra, t.fokus && L(t.fokus)); top();
    const kn = id === 'kno' ? R.kno.map(([n, r]) => [n, ALLE().filter(k => KN(k) && r.test(k)).join(' '), t.fra]) : t.dele;
    inf.innerHTML = `<div class="krk" style="--f:${t.f}">${LUK}<h2>${P(t.n)}</h2><p>${P(t.t)}</p>${id === 'led' ? `<div class="krtm en">${LEDDENE.map(l => `<button type="button" data-l="${l.id}" style="--f:${t.f}"><b>${l.n}</b><span>${P(l.d)}</span></button>`).join('')}</div>` : kn.map(([n, ks, f]) => `<h3 class="krq"><button type="button" class="krfo" data-f="${f}" data-fk="${ks}">${P(n)}</button></h3>${chips(L(ks).filter(k => v.dele[k]))}`).join('')}${t.x ? `<p class="small mut">${P(t.x)}</p>` : ''}
      ${id !== 'led' && kn.flatMap(d => L(d[1])).length > 5 ? `<div class="krb"><button class="btn acc" type="button" id="krQ">${D('Hvad hedder den?', 'What is it called?')}</button></div>` : ''}</div>`;
    $('#krZ').onclick = start; bind(); inf.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { v.stop(); se(b.dataset.f, L(b.dataset.fk).filter(k => v.dele[k])); }); inf.querySelectorAll('[data-l]').forEach(b => b.onclick = () => leddet(b.dataset.l)); const q = $('#krQ'); if (q) q.onclick = () => quiz(kn.flatMap(d => L(d[1])).filter(k => v.dele[k] && !BRUSK(k)));
  }
  function del(k) {
    if (!v.dele[k]) return; ro(); valgt = k; const i = info(k), f = (X[k] || [])[3], t = tema || TEMA.find(t => nogler(t).includes(k)); if (!vises.has(k) && !med.has(k) && !KN(k)) vises.add(k); v.alene(0); v.vaelg(k, false); se(f || (tema && tema.fra) || 'l', k); top();
    const led = LEDDENE.filter(l => L(l.br + ' ' + l.li).includes(k));
    inf.innerHTML = `<div class="krk">${LUK}<h2>${esc(i.n)}</h2>${i.d ? `<p class="mut">${esc(i.d)}</p>` : ''}<div class="kral" role="group" aria-label="${D('Vis', 'Show')}">${[[0, D('Med resten', 'With the rest')], ...(KN(k) ? [] : [[1, D('På knoglerne', 'On the bones')]]), [2, D('Alene', 'Alone')]].map(([n, s]) => `<button class="pill" type="button" data-al="${n}" aria-pressed="${!n}">${s}</button>`).join('')}</div>${i.f || (i.t ? `<p>${esc(i.t)}</p>` : '')}
      ${led.length ? `<h3 class="krq">${D('Hører til', 'Belongs to')}</h3><div class="krg">${led.map(l => `<button class="chip" type="button" data-l="${l.id}">${l.n}</button>`).join('')}</div>` : ''}${R.se(k) ? `<div class="krb"><button class="btn acc" type="button" id="krB">▶ ${P(R.se(k)[1])}</button></div>` : ''}</div>`;
    $('#krZ').onclick = () => t && tema ? aabn(t.id) : start(); inf.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { v.alene(+b.dataset.al); inf.querySelectorAll('[data-al]').forEach(x => x.setAttribute('aria-pressed', x === b)); }); inf.querySelectorAll('[data-l]').forEach(b => b.onclick = () => leddet(b.dataset.l)); const b = $('#krB'); if (b) b.onclick = () => gang(R.se(k)[0]);
  }
  function leddet(id) {
    const l = LEDDENE.find(x => x.id === id); ro(); valgt = null; tema = TEMA[0]; v.alene(0); vis(L(l.br + ' ' + l.li), [], l); v.vaelg(null); se(l.fra, L(l.fokus || l.br + ' ' + l.li)); top();
    inf.innerHTML = `<div class="krk">${LUK}<h2>${l.n}</h2><p class="mut">${P(l.d)}</p><p>${P(l.t)}</p><dl class="facts"><dt>${D('Type', 'Type')}</dt><dd>${P(l.ty)}</dd></dl>${l.b ? `<div class="krb"><button class="btn acc" type="button" id="krB">▶ ${D('Se det bevæge sig', 'See it move')}</button></div>` : ''}<h3 class="krq">${/capsul|_fkap|menisc|labrum|disc|_plade/.test(l.li) ? D('Det holder leddet sammen', 'What holds the joint together') : D('Ledbånd', 'Ligaments')}</h3>${chips(L(l.li).filter(k => v.dele[k]))}</div>`;
    $('#krZ').onclick = () => aabn('led'); bind(); const b = $('#krB'); if (b) b.onclick = () => gang(l.b, l);
  }
  // En bevægelse med bane, akse og vinkel
  function gang(b, l) {
    const x = TX[b]; ro(); valgt = null; vis(L(x[2]), [], x[3]); v.alene(0); v.vaelg(null); top(); const A = R.BEVS.VIS[b];
    const tegn = () => { const q = R.BEVS.LED[v.led()], p = R.BEVS.PLAN[q.p]; $('#krPl').innerHTML = `${A.length > 1 ? `<div class="krg">${A.map(i => `<button class="chip krpk" type="button" data-le="${i}" aria-pressed="${i === v.led()}" style="--f:${(R.BEVS.PLAN[R.BEVS.LED[i].p]?.f || '#ffd166')}">${P(R.BEVS.LED[i].n)}</button>`).join('')}</div>` : ''}<div class="krvi"><div class="mut">${P(q.n)}</div><div class="krvt"><b id="krV1"></b><span id="krV2"></span></div><dl class="facts">${p ? `<dt>${D('Plan', 'Plane')}</dt><dd>${P(p.n)}</dd>${q.glid ? '' : `<dt>${D('Akse', 'Axis')}</dt><dd>${P(p.a)}</dd>`}` : ''}<dt>${D('Banen', 'Path')}</dt><dd>${D('Følger ', 'Follows ')}${P(q.mn)}</dd></dl>${q.x ? `<p class="small">${P(q.x)}</p>` : ''}</div>`; $('#krPl').querySelectorAll('[data-le]').forEach(k => k.onclick = () => { v.setLed(k.dataset.le); tegn(); }); tal(); };
    inf.innerHTML = `<div class="krk">${LUK}<h2>${P(x[0])}</h2><div class="krm"><button class="btn acc" type="button" id="krPa"></button><button class="btn line" type="button" id="krLa" aria-pressed="false">${D('Langsomt', 'Slow')}</button><label class="sr" for="krT">${D('Sted i bevægelsen', 'Point in the movement')}</label><input id="krT" type="range" min="0" max="0.999" step="0.001" value="0"></div><p>${P(x[1])}</p><div id="krPl" aria-live="off"></div><h3 class="krq">${D('Vist her', 'Shown here')}</h3>${chips(L(x[2]).filter(k => v.dele[k]))}<p class="small mut">${D('Bevægelsen er forenklet. Knoglerne er stive, og ledbåndene følger med knoglerne.', 'The movement is simplified. The bones are rigid and the ligaments follow the bones.')}</p></div>`;
    $('#krZ').onclick = () => l ? leddet(l.id) : tema ? aabn(tema.id) : start(); bind(); v.bevaeg(b); v.fart(1); const pa = on => { v.pause(on); $('#krPa').textContent = on ? D('Afspil', 'Play') : D('Pause', 'Pause'); }; pauser = pa; $('#krPa').onclick = () => pa(!v.staar); const la = $('#krLa'); la.onclick = () => { const on = la.getAttribute('aria-pressed') !== 'true'; la.setAttribute('aria-pressed', on); v.fart(on ? .35 : 1); }; $('#krT').oninput = e => { pa(true); v.ved(+e.target.value); }; pa(rolig()); tegn();
  }
  let pauser = null; function tal() { const a = $('#krV1'); if (!a || !v || !v.igang) return; const q = R.BEVS.LED[v.led()], n = Math.round(v.tal()), t = q.glid ? P(q.r[n < 0 ? 1 : 0]) : Math.abs(n) + '°', u = q.glid ? '' : n ? P(q.r[n > 0 ? 0 : 1]).toLowerCase() : D('neutral', 'neutral'); if (a.textContent !== t) a.textContent = t; const b = $('#krV2'); if (b.textContent !== u) b.textContent = u; }
  // Fem spørgsmål om det tema, man står i
  function quiz(N) { spil = { N, F: shuf(N).slice(0, 5), i: 0, ok: 0 }; spm(); }
  function spm() {
    const s = spil, k = s.F[s.i]; if (!k) { touch(s.ok * 4); track('lektion_faerdig', R.id); inf.innerHTML = `<div class="krk">${LUK}<div class="kvtal">${s.ok}/${s.F.length}</div><h2>${s.ok === s.F.length ? D('Flot! Du har styr på det.', 'Well done! You know it.') : D('Godt gået', 'Nice work')}</h2><div class="krb"><button class="btn acc" type="button" id="krQ">${D('Fem nye', 'Five new ones')}</button></div></div>`; $('#krQ').onclick = () => quiz(s.N); $('#krZ').onclick = () => aabn(tema.id); spil = null; valgt = null; v.alene(0); v.vaelg(null); return; }
    valgt = k; v.vaelg(k, false); v.alene(1); se((X[k] || [])[3] || 'f', k); const V = shuf([k, ...shuf(s.N.filter(x => x !== k && info(x).n !== info(k).n)).slice(0, 3)]);
    inf.innerHTML = `<div class="krk">${LUK}<div class="eyebrow">${s.i + 1} ${D('af', 'of')} ${s.F.length}</div><h2>${D('Hvad hedder den grønne del?', 'What is the bright green part called?')}</h2><div class="krsv">${V.map(x => `<button type="button" data-sv="${x}">${esc(info(x).n)}</button>`).join('')}</div><p id="krM" class="mut"></p><div class="krb" id="krN"></div></div>`; $('#krZ').onclick = () => { spil = null; aabn(tema.id); };
    inf.querySelectorAll('[data-sv]').forEach(b => b.onclick = () => { const ok = b.dataset.sv === k; if (ok) s.ok++; inf.querySelectorAll('[data-sv]').forEach(x => { x.disabled = true; if (x.dataset.sv === k) x.className = 'ok'; else if (x === b) x.className = 'fejl'; }); $('#krM').innerHTML = `<b>${ok ? D('Rigtigt.', 'Correct.') : D('Det er ', 'It is ') + esc(info(k).n) + '.'}</b> ${esc(info(k).t)}`; $('#krN').innerHTML = `<button class="btn acc" type="button">${s.i < s.F.length - 1 ? D('Næste', 'Next') : D('Se resultat', 'See result')}</button>`; $('#krN button').onclick = () => { s.i++; spm(); }; $('#krN button').focus({ preventScroll: true }); });
  }
  try {
    v = await kropScene($('#krS'), { fil: R.fil, bev: R.BEVS, sprog: en, farve, synlig, taet: R.taet, hel: R.hel, label: P(R.navn) + D(' i 3D, højre side. Træk for at dreje, knib for at zoome, tryk på en del.', ' in 3D, right side. Drag to turn, pinch to zoom, tap a part.'), tryk: k => { if (spil) return; k ? del(k) : valgt && (tema ? aabn(tema.id) : start()); }, pause: () => pauser && pauser(!v.staar), tid: t => { const r = $('#krT'); if (r && document.activeElement !== r) r.value = t; tal(); } });
  } catch (e) { console.error(e); const b = $('#krS'); if (b) b.innerHTML = `<div class="krl">${D('Modellen kunne ikke hentes. Tjek din forbindelse, og prøv igen.', 'The model could not be loaded. Check your connection and try again.')}</div>`; return; }
  if (!$('#krS')) return; app.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => { v.stop(); se(b.dataset.fr, valgt || undefined); }); flytKnap($('#krGr'), () => v); app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { v.stop(); v.zoom(+b.dataset.z); });
  start(); const m = arg.split('/'); if (m[0]) v.dele[m[0]] ? del(m[0]) : LEDDENE.some(l => l.id === m[0]) ? leddet(m[0]) : aabn(m[0]);
}
