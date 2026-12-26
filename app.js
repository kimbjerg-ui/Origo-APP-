import { N, VALG, NAVNSPROG, saetNavne, alleNavne } from './navne.js?v=71';
import { startSprog, LANG, SPROG, saetSprog } from './i18n.js?v=104';
import { mount } from './viewer3d.js';
import { eksamen, eksForLekt, tjekKode } from './eksamen.js';
import { grupper, gruppeSync } from './grupper.js?v=72';
import { dyst, dystKort } from './dyst.js?v=4';
import { byggIndeks, soeg, sikkerhed } from './ai.js?v=74';
import { filer, filMeta, filIndlaes, filSky, filSync, filLogUd, filTekst, filTilfoej } from './filer.js?v=74';
import { synopsis } from './synopsis.js?v=70';
import { mundtlig } from './mundtlig.js?v=18';
import { kortvis } from './kort.js?v=10';
import { samtale, samtaleNaeste } from './samtale.js?v=3';
import { proeve, proeveNaeste } from './proeve.js?v=4';
import { egenEksamen } from './egeneksamen.js?v=1';
import { program, progNaeste } from './program.js?v=2';
import { ugeplan } from './ugeplan.js?v=3';
import { egenUge } from './egenuge.js?v=2';
import { plan as minPlan } from './plan.js?v=3';
import { medregn, medSikre } from './medregn.js?v=5';
import { undersoeg } from './undersoeg.js?v=1';
import { skader } from './skader.js?v=1';
import { labsvar } from './labsvar.js?v=1';
import { billedtjek } from './billedtjek.js?v=1';
import { krop } from './krop.js?v=26';
import { hjem as hjembesoeg } from './hjem.js?v=1';
import { anderledes } from './anderledes.js?v=1';
import { plantekst } from './plantekst.js?v=1';
import { tutor } from './tutor.js?v=79';
import { nyDag, dage, testKort, testuge } from './testuge.js?v=1';
import { makker, makkerFundet } from './makker.js?v=1';
import { foelg } from './foelg.js?v=3';
import { notat } from './notat.js?v=4';
// Dialoger får et navn til skærmlæsere ud fra deres første overskrift
new MutationObserver(() => { const d = document.getElementById('acc'); if (d && !d.getAttribute('aria-label')) { const h = d.querySelector('h1,h2,h3,.eyebrow'); d.setAttribute('aria-label', (h && h.textContent.trim()) || 'Dialog'); } }).observe(document.body, { childList: true });
startSprog();
{
const OB = window.OB;
const REN = window.OVB_CONFIG?.variant === 'ren', HOLD = REN && !!window.OVB_CONFIG.hold, EKSM = !REN || HOLD; // HOLD: holdkoden er godkendt, og anatomi- og eksamensstoffet fra holdet vises
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayStr = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); // brugerens egen dato, så dagen skifter ved midnat
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return dayStr(d); };
const app = $('#app');
// Egne tegninger har en engelsk udgave (-en.svg), som bruges, når sproget er engelsk.
const ENSVG = new Set(['d-kraniebund', 'd-halsfascier', 'd-karotis', 'd-oejenmuskler', 'hj-valg', 'hj-bad', 'hj-gang', 'hj-smaa', 'sb-bindinger', 'sb-tjek', 'sb-bloedning', 'sb-skinne', 'sb-tryksteder', 'sb-feber', 'vg-lag', 'vg-haand', 'vg-tonus', 'vg-greb', 'vg-ben', 'jf-notat', 'ca-blikke', 'ca-smil', 'd-albue', 'd-arv', 'd-atomer', 'd-atp', 'd-baroreflex', 'd-beskyttelse', 'd-bestemmere', 'd-bevidstloes', 'd-blodceller', 'd-blodets-vej', 'd-blodsukker', 'd-blodtype', 'd-bugvaeg', 'd-celle', 'd-celleskade', 'd-ct', 'd-dna', 'd-dosis', 'd-energi', 'd-energi-naering', 'd-etik', 'd-evidens', 'd-farmakokinetik', 'd-feedback', 'd-fem-oejeblikke', 'd-foerstehjaelp', 'd-forandring', 'd-forbraending', 'd-fordojelse', 'd-forebyg', 'd-forebyggelse', 'd-forflytning-valg', 'd-forsoeg', 'd-forsvar', 'd-gastransport', 'd-genkend', 'd-genklinik', 'd-glukose', 'd-graatoner', 'd-haemostase', 'd-heling', 'd-hjerte', 'd-hlr', 'd-hofte', 'd-hovedhals', 'd-immun', 'd-inflammation', 'd-kar-lemmer', 'd-kirtler', 'd-knae', 'd-knae-ledbaand', 'd-knogle', 'd-koag', 'd-kommunikation', 'd-kostraad', 'd-kram', 'd-kredslob', 'd-kritisk', 'd-kvalitet', 'd-lab', 'd-led', 'd-ledning', 'd-loft-arm', 'd-loftestang', 'd-lunger', 'd-madtraening', 'd-membrantransport', 'd-metode', 'd-mikrober', 'd-moment', 'd-mr', 'd-muskler-bag', 'd-muskler-for', 'd-myotomer', 'd-nefron', 'd-nervecelle', 'd-nerver-arm', 'd-nerver-ben', 'd-nervesystem', 'd-nuklear', 'd-nyrekem', 'd-optagelse', 'd-organer', 'd-organisk', 'd-ov-balance', 'd-ov-birddog', 'd-ov-bridge', 'd-ov-calf', 'd-ov-cykel', 'd-ov-deadbug', 'd-ov-gang', 'd-ov-hamstring', 'd-ov-lunge', 'd-ov-plank', 'd-ov-press', 'd-ov-pushup', 'd-ov-row', 'd-ov-squat', 'd-ov-stol', 'd-ov-trappe', 'd-ph', 'd-planer', 'd-plexus-brachialis', 'd-proevensvej', 'd-puls-tryk', 'd-refleksbue', 'd-resistens', 'd-retninger', 'd-rygsoejle', 'd-rygsoejle2', 'd-samtale', 'd-samtykke', 'd-sarkomer', 'd-sbar', 'd-skelet', 'd-skulder', 'd-smittekaede', 'd-smittevej', 'd-snit', 'd-spaending', 'd-spinalnerve', 'd-spirometri', 'd-statisk', 'd-straaleterapi', 'd-straaletyper', 'd-straaling', 'd-stress', 'd-thorax', 'd-tre-tegn', 'd-tyngdepunkt', 'd-uheld', 'd-undernaering', 'd-vaeskerum', 'ergo-analyse', 'ergo-belastning', 'ergo-graduering', 'ergo-greb', 'ergo-haand', 'ergo-nerver', 'ergo-neutral', 'ergo-siddende', 'ergo-venn', 'ht-instruktion', 'ht-pas', 'ht-tilpas', 'jf-fakta', 'jf-formaal', 'jf-tavshed', 'ps-isbjerg', 'ps-kompetence', 'ps-mestring', 'ps-moed', 'st-aktiv', 'st-glemmekurve', 'st-plan', 'straale-forloeb', 'straale-fraktion', 'straale-volumener', 'sy-injektionssteder', 'sy-lejring', 'sy-pulspunkter', 'sy-smerte', 'sy-tryksaar', 'sy-vener', 'te-balance', 'te-foer', 'te-gang', 'te-gcs', 'te-haand', 'te-rss', 'te-tobs', 'te-tug', 'ip-test', 'ip-belastning', 'ip-saeson', 'ip-energi', 'ip-hoved', 'tl-kurve', 'tl-smerte', 'tl-styrke', 'tl-tale', 'tl-ugen', 'un-faser', 'un-hold', 'un-plan', 'un-tiltro', 'un-zone']);
// Anatomiske tegninger har en telefonudgave med tal og store navne (gen/mobil.py)
const MOBIL = new Set('albue bugvaeg hjerte hofte hovedhals kar-lemmer knae knogle led lunger muskler-bag muskler-for nerver-arm nerver-ben organer rygsoejle rygsoejle2 skelet skulder spinalnerve thorax'.split(' ').map(x => 'd-' + x));
const src = id => { const s = OB.PLANCHER[id]?.src || `img/${id}.webp`, m = /^img\/([a-z0-9-]+)\.svg$/.exec(s), en = LANG === 'en' && m && ENSVG.has(m[1]) ? '-en' : ''; return m && innerWidth < 700 && MOBIL.has(m[1]) ? `img/${m[1]}${en}-m.svg` : en ? `img/${m[1]}-en.svg` : s; };
const kilde = id => OB.PLANCHER[id]?.nci ? `Billede: ${OB.PLANCHER[id].cr}, National Cancer Institute (NCI Visuals Online, nr. ${OB.PLANCHER[id].nci}). Offentligt domæne.` : OB.PLANCHER[id]?.cb ? `Planche: R. C. Cabot, Physical Diagnosis (1912)${OB.PLANCHER[id].f ? ', fig. ' + OB.PLANCHER[id].f : ''}. Offentligt domæne.` : OB.PLANCHER[id]?.py ? `Planche: W. Pye, Elementary Bandaging and Surgical Dressing (1886)${OB.PLANCHER[id].f ? ', fig. ' + OB.PLANCHER[id].f : ''}. Offentligt domæne.` : OB.PLANCHER[id]?.wo ? `Planche: A. S. Woodwark, Medical Nursing (1914)${OB.PLANCHER[id].f ? ', fig. ' + OB.PLANCHER[id].f : ''}. Offentligt domæne.` : OB.PLANCHER[id]?.sb ? `Planche: J. Sobotta, Atlas of Human Anatomy (1930), fig. ${OB.PLANCHER[id].sb}. Offentligt domæne.` : OB.PLANCHER[id]?.cu ? `Planche: D. J. Cunningham, Text-book of Anatomy (1909), fig. ${OB.PLANCHER[id].cu}. Offentligt domæne.` : OB.PLANCHER[id]?.sp ? `Planche: W. Spalteholz, Hand Atlas of Human Anatomy (1930), fig. ${OB.PLANCHER[id].sp}. Offentligt domæne.` : OB.PLANCHER[id]?.sv ? 'Illustration: Servier Medical Art, CC BY 4.0.' : OB.PLANCHER[id]?.os ? 'Figur: OpenStax, Anatomy and Physiology 2e, CC BY-NC-SA 4.0.' : OB.PLANCHER[id]?.src ? 'Diagram: Origo.' : `Gray's Anatomy, fig. ${id.slice(1).replace(/[a-z]+$/, '')}.`;

// ---------- kapitler ----------
// Engelsk indhold: oversættelser (OB.LEKTIONER_EN) lægges oven på de danske lektioner, når sproget er engelsk.
if (LANG === 'en') {
  for (const [id, ls] of Object.entries(OB.LEKTIONER_EN || {})) { const b = OB.LEKTIONER[id]; if (b) ls.forEach((o, i) => b[i] && Object.assign(b[i], o)); }
  for (const [id, o] of Object.entries(OB.KAPITLER_EN || {})) { const k = OB.KAPITLER.find(x => x.id === id); if (k) Object.assign(k, o); }
}
// Plancher, der ikke findes i denne variant (fx OpenStax i den rene), fjernes fra lektionerne, så de ikke går i stykker.
// Origos egne tegninger vises sidst: de er svagere end atlasplancherne. Skemaer med foerst: true er lavet til lektionen og vises først.
const ownPl = id => { const p = OB.PLANCHER[id]; return p && p.foerst ? -1 : p && p.src && !(p.sp || p.cu || p.sb || p.sv || p.os || p.py || p.wo || p.cb || p.nci) ? 1 : 0; };
for (const L of [OB.LEKTIONER, OB.LEKTIONER_EN || {}]) for (const arr of Object.values(L)) for (const l of arr) if (l && Array.isArray(l.plancher)) l.plancher = l.plancher.filter(x => OB.PLANCHER[x]).sort((a, b) => ownPl(a) - ownPl(b));
const KAPS = OB.KAPITLER.filter(k => k.klar && OB.LEKTIONER[k.id] && (!k.skjult || k.kun3d)); // kun3d: skjult kapitel, men 3D og anatomi-quiz må bruge dets strukturer (rene varianten)
KAPS.filter(k => !k.skjult).forEach((k, i) => { k.nr = i + 1; }); // Almindelige kapiteltal i stedet for romertallene i datafilerne. Nye kapitler lægges sidst, så tallene ikke flytter sig.
const KAP = Object.fromEntries(KAPS.map(k => [k.id, k]));
// Spørgsmålstyper ud over de fire svarmuligheder: t:'sf' (sandt/falsk, r: true/false), t:'raek' (a: trin i rigtig rækkefølge), t:'par' (p: [[venstre, højre], …]). Nye spørgsmål lægges altid sidst i listen, så gemt fremgang passer.
for (const ls of Object.values(OB.LEKTIONER)) if (Array.isArray(ls)) ls.forEach(l => { if (l && l.quiz) l.quiz = l.quiz.map(q => q.t === 'sf' ? { q: q.q, a: LANG === 'en' ? ['True', 'False'] : ['Sandt', 'Falsk'], r: q.r ? 0 : 1, x: q.x, fast: true } : q); });
const LES = id => OB.LEKTIONER[id];
// Semestre: hvilke semestre hvert kapitel hører til. Man kan slå semestre til og fra (S.sem; ingen værdi = alle er slået til).
// Fravalgte kapitler skjules, men er stadig i appen, og fremgangen bevares.
const SEM = { bevaegelser: [1, 2], knogler: [1, 2], skulder: [1, 2], albue: [1, 2], hofte: [1, 2], fod: [1, 2], ryg: [1, 2], patologi: [1], fordoejelse: [2], kredslob: [2, 3], fysiologi: [2, 3] };
const SEMS = [...new Set(Object.values(SEM).flat())].sort();
// Semestrene er fysioterapiens (KP). Andre uddannelser ser alt, undtagen at sygepleje og andre sundhedsfag får led- og regionsanatomien skjult som fordybelse, indtil de slår den til.
const ikkeFys = () => !!S.udd && S.udd !== 'fys';


const semOn = n => REN || ikkeFys() || !Array.isArray(S.sem) || S.sem.includes(n);
const kapSyn = k => !!k && !k.skjult && (!SEM[k.id] || SEM[k.id].some(semOn));
const kapSyn3 = k => kapSyn(k) || (!!k && !!k.kun3d && kapSyn({ ...k, skjult: false }));
// Lag: hvert kapitel hører til ét fag, og hver uddannelse har kerne (K), tværfagligt (T) eller skjult (-) pr. fag. Se data/faggrupper.js.
// Har man valgt et studie, vises stof fra andre studier ingen steder (menuer, søgning, øvelser, Spørg). Et direkte link virker stadig. Uden valgt uddannelse, eller med 'andre', vises alt.
const fagAf = id => (OB.FAGOMR || []).find(f => f.kaps.includes(id));
const lagAf = k => { if (k && k.hold) return 'K'; const t = OB.LAG && OB.LAG[S.udd]; if (!S.udd || !t || !k) return 'K'; if (andetStudie(k)) return '-'; const f = fagAf(k.id), l = f ? (t[f.id] || 'T') : 'T', kerne = kerneFor(); return kerne ? (kerne.includes(k.id) ? 'K' : l === '-' ? '-' : 'T') : l; };
// Idræt har egne personer, eksamenscases og øvelse, men låner fysioterapiens notat og døgnforløb (OB.LAAN).
const laanFag = () => (OB.LAAN || {})[S.udd] || S.udd;
const andetStudie = k => !!FAGN[S.udd] && !!(OB.KUN || {})[k.id] && !OB.KUN[k.id].includes(S.udd);
const mitKap = k => kapSyn(k) && lagAf(k) !== '-';
const mitFag = f => !FAGN[S.udd] || (Array.isArray(f) ? !f.length || f.includes(S.udd) : f === 'alle' || f === S.udd);
const kerneFor = () => (OB.KERNE || {})[S.udd] || null;
const FORST_ALLE = ['fysiologi', 'kredslob', 'patologi', 'farmakologi', 'fordoejelse'];
const FORST_UDD = { rad: ['straaling', 'billeddiag', 'snitanatomi', 'nuklear', 'fysiologi', 'kredslob'], bio: ['blodimmun', 'kemi', 'labteknik', 'haemostase', 'fysiologi', 'patologi'] };
const FORST_LISTE = () => FORST_UDD[S.udd] || FORST_ALLE;
// Andre uddannelser end fysioterapi får fysiologi, kredsløb, patologi og fordøjelse først.
const kapListe = () => { const l = kapListeInd(); return HOLD ? [...l.filter(k => k.hold), ...l.filter(k => !k.hold)] : l; }; // holdets kapitler står først
const kapListeInd = () => { const l = OB.KAPITLER.filter(k => kapSyn(k) && lagAf(k) === 'K'); const FORST = kerneFor() || FORST_LISTE(); return kerneFor() || ikkeFys() ? [...l.filter(k => FORST.includes(k.id)).sort((a, b) => FORST.indexOf(a.id) - FORST.indexOf(b.id)), ...l.filter(k => !FORST.includes(k.id))] : l; };
const fagGrupper = list => {
  const F = OB.FAGOMR || [], ud = [];
  for (const f of F) { const ks = list.filter(k => f.kaps.includes(k.id)); if (ks.length) ud.push([f.navn, ks, list.indexOf(ks[0])]); }
  const rest = list.filter(k => !F.some(f => f.kaps.includes(k.id))); if (rest.length) ud.push(['Andet', rest, list.indexOf(rest[0])]);
  return ud.sort((a, b) => a[2] - b[2]).map(([n, ks]) => `<h3 class="fagh">${esc(n)}</h3><div class="kgrid">${ks.map(kapCard).join('')}</div>`).join('');
};
const kapTvaer = () => OB.KAPITLER.filter(k => kapSyn(k) && k.klar && KAP[k.id] && lagAf(k) === 'T');
const alleBar = () => '';
const semBar = () => REN || ikkeFys() ? alleBar() : `<div class="sembar" role="group" aria-label="Semestre"><span class="mut">Mine semestre</span>${SEMS.map(n => `<button type="button" class="chip semc${semOn(n) ? ' on' : ''}" data-sem="${n}" aria-pressed="${semOn(n)}">${n}. semester</button>`).join('')}</div>`;
// Min profil: uddannelse og mål. Gemmes i S og følger med brugerens data.
const delKort = () => `<div class="sembar" role="group" aria-label="Anonym brug"><span class="mut">Hjælp med at forbedre Origo</span><button type="button" class="chip semc${deling() ? ' on' : ''}" id="delBtn" aria-pressed="${!!deling()}">Del anonym brug: ${deling() ? 'til' : 'fra'}</button></div><p class="mut small" style="margin:-4px 0 14px">Origo tæller allerede anonymt, hvor ofte funktioner bruges, uden id og uden indhold. Slår du dette til, følger et tilfældigt enheds-id med, så vi kan tælle forskellige brugere og hvor mange der kommer igen. <a href="#privatliv">Læs mere</a></p>`;
const profilKort = () => `<section class="profil card" aria-labelledby="pf"><h2 id="pf">Min profil</h2>
  <p class="mut">Vælg din uddannelse. Anatomi og fysiologi i Origo gælder alle sundhedsuddannelser.</p>
  <div class="sembar" role="group" aria-label="Uddannelse">${UDD.map(([k, t]) => `<button type="button" class="chip semc${S.udd === k ? ' on' : ''}" data-udd="${k}" aria-pressed="${S.udd === k}">${t}</button>`).join('')}</div>
  ${S.udd === 'andre' ? `<input class="pfin" id="pfAndet" type="text" maxlength="60" value="${esc(S.uddAndet)}" placeholder="Hvilken uddannelse? Fx jordemoder eller tandpleje" aria-label="Din uddannelse">` : ''}
  <input class="pfin" id="pfMaal" type="text" maxlength="140" value="${esc(S.maal)}" placeholder="Dit mål, fx bestå anatomieksamen i januar" aria-label="Dit mål">
  ${S.udd && S.udd !== 'fys' ? `<p class="mut small">De mest relevante kapitler for din uddannelse står først. Du kan også indsætte dine egne slides, PowerPoints og andet under Mit stof.${S.udd === 'syg' || S.udd === 'andre' ? ' Led- og regionsanatomien er skjult som fordybelse, og du kan slå den til under Kapitler.' : ''}</p>` : ''}</section>`;
function profilWire() {
  $$('[data-udd]').forEach(b => b.onclick = () => { S.udd = S.udd === b.dataset.udd ? '' : b.dataset.udd; S.plan = null; S.planD = null; SIDX = null; EIDX = null; save(); route(); });
  $$('[data-alle]').forEach(b => b.onclick = () => { S.alle = !S.alle; SIDX = null; EIDX = null; save(); route(); });
  const m = $('#pfMaal'), o = $('#pfAndet');
  if (m) m.onchange = () => { S.maal = m.value.trim().slice(0, 140); save(); };
  if (o) o.onchange = () => { S.uddAndet = o.value.trim().slice(0, 60); save(); };
}
function semWire() {
  $$('[data-alle]').forEach(b => b.onclick = () => { S.alle = !S.alle; SIDX = null; EIDX = null; save(); route(); });
  $$('[data-sem]').forEach(b => b.onclick = () => {
    const n = +b.dataset.sem, cur = Array.isArray(S.sem) ? S.sem.slice() : SEMS.slice();
    const nu = cur.includes(n) ? cur.filter(x => x !== n) : cur.concat(n);
    S.sem = nu.length === 0 ? SEMS.slice() : nu.length === SEMS.length ? null : nu.sort();
    SIDX = null; EIDX = null; save(); route();
  });
}
if (LANG === 'en') for (const k in OB.MUSKF_EN || {}) if (OB.MUSKLER[k]) OB.MUSKLER[k].f = OB.MUSKF_EN[k];
if (LANG === 'en' && OB.FAKTA_EN) {
  const F = OB.FAKTA_EN, saet = (X, navne, T) => { for (const k in T) if (X[k]) T[k].forEach((t, i) => { if (t) X[k][navne[i]] = t; }); };
  saet(OB.MUSKLER, ['o', 'i', 'inn'], F.m); saet(OB.NERVER, ['til', 'note'], F.n);
  for (const b of Object.values(OB.KNOGLER)) b.punkter = b.punkter.map(p => F.p[p] || p);
}
const OVER = { ryg: ['trap', 'lat', 'rhomb', 'levsc', 'x:M. serratus posterior superior', 'x:M. serratus posterior inferior'], skulder: ['trap', 'delt', 'lat', 'pecmaj'], albue: ['brrad', 'prt', 'fcr', 'pl', 'fcu', 'ecrl', 'ecrb', 'ed', 'ecu', 'bic', 'tri', 'anc'] };
const KEYS = {};
for (const k of KAPS) {
  const set = new Set(k.r3d || []);
  for (const l of LES(k.id)) { (l.strukturer || []).forEach(x => set.add(x)); (l.nerver || []).forEach(x => set.add('n:' + x)); }
  KEYS[k.id] = set;
}
const kapsOf = key => KAPS.filter(k => KEYS[k.id].has(key)).map(k => k.id);
const nameOf = k => k && k.includes(':') ? k.slice(k.indexOf(':') + 1) : OB.MUSKLER[k]?.n || OB.KNOGLER[k]?.n || (window.BONE_NAMES?.[k]?.[0]) || k;
const KIND = { n: 'Nerve', a: 'Arterie', v: 'Vene', l: 'Ledbånd, kapsel, brusk eller slimsæk', f: 'Fascie', x: 'Muskel', c: 'Brusk' };
const lessonDone = kap => LES(kap).filter((_, i) => S.done[`${kap}-${i + 1}`]).length;

// ---------- fremgang ----------
const KEY = 'oevebord2';
const DEF = { sem: null, done: {}, quiz: {}, xp: 0, days: [], cards: {}, stats: {}, mine: [], noter: [], fnavn: {}, eksamen: '', fejl: {}, udd: '', uddAndet: '', maal: '', sidst: '', midt: {}, dagens: {}, sager: {}, samt: {}, proeve: {}, prog: {}, foelg: {}, notat: {}, medr: {}, under: {}, skade: {}, lab: {}, bt: {}, anat: {}, plan: null, planD: null, oevet: {}, makker: {}, scope: 'alt', scope3d: 'skulder' };
let S = { ...DEF };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
if (S.scope3d !== 'alle' && (!KAP[S.scope3d] || !KAP[S.scope3d].r3d)) S.scope3d = KAPS.find(k => k.r3d)?.id || 'alle';
if (!Array.isArray(S.sem) || !S.sem.length) S.sem = null;
if (!Array.isArray(S.mine)) S.mine = [];
if (!S.fejl || typeof S.fejl !== 'object' || Array.isArray(S.fejl)) S.fejl = {};
const UDD = [['fys', 'Fysioterapi'], ['syg', 'Sygepleje'], ['sosu', 'SOSU'], ['erg', 'Ergoterapi'], ['idr', 'Idræt'], ['med', 'Medicin'], ['rad', 'Radiografi'], ['bio', 'Bioanalytik'], ['andre', 'Andre sundhedsfag']];
if (!UDD.some(([k]) => k === S.udd)) S.udd = '';
S.alle = !!S.alle;
S.uddAndet = String(S.uddAndet || '').slice(0, 60); S.maal = String(S.maal || '').slice(0, 140);
if (!Array.isArray(S.noter)) S.noter = [];
if (!S.dagens || typeof S.dagens !== 'object') S.dagens = {};
if (!S.samt || typeof S.samt !== 'object') S.samt = {};
if (!S.proeve || typeof S.proeve !== 'object') S.proeve = {};
if (!S.egenE || typeof S.egenE !== 'object') S.egenE = {};
if (!S.prog || typeof S.prog !== 'object') S.prog = {};
if (!S.ugeplan || typeof S.ugeplan !== 'object') S.ugeplan = {};
if (!S.traening || typeof S.traening !== 'object' || Array.isArray(S.traening)) S.traening = {};
if (!S.foelg || typeof S.foelg !== 'object') S.foelg = {};
if (!S.medr || typeof S.medr !== 'object') S.medr = {};
if (!S.under || typeof S.under !== 'object') S.under = {};
if (!S.skade || typeof S.skade !== 'object') S.skade = {};
if (!S.lab || typeof S.lab !== 'object') S.lab = {};
if (!S.bt || typeof S.bt !== 'object') S.bt = {};
if (!S.hjem || typeof S.hjem !== 'object') S.hjem = {};
if (!S.andet || typeof S.andet !== 'object') S.andet = {};
if (!S.anat || typeof S.anat !== 'object') S.anat = {};
if (!S.plan || typeof S.plan !== 'object' || !Array.isArray(S.plan.fag) || !Array.isArray(S.plan.uden) || ![10, 20, 30].includes(S.plan.min) || !/^\d{4}-\d\d-\d\d$/.test(S.plan.fra || '')) S.plan = null;
if (!S.planD || typeof S.planD !== 'object') S.planD = null;
if (!S.makker || typeof S.makker !== 'object' || Array.isArray(S.makker)) S.makker = {};
if (!S.oevet || typeof S.oevet !== 'object' || Array.isArray(S.oevet)) S.oevet = {};
if (!S.notat || typeof S.notat !== 'object') S.notat = {};
if (!S.sager || typeof S.sager !== 'object') S.sager = {};
if (!S.fnavn || typeof S.fnavn !== 'object') S.fnavn = {};
if (S.scope !== 'alt' && S.scope !== 'egne' && !KAP[S.scope]) S.scope = 'alt';
// Fremgang: gemmes altid i browseren. Er man logget ind (valgfrit), gemmes den også på ens egen profil (Supabase, EU) og følger med på tværs af enheder.
const CFG = window.OVB_CONFIG || {};
// Anonym brugsstatistik: daglige tællere uden id og uden indhold (kun hændelsens navn og evt. kapitel). Kun hvis brugeren selv vælger "Del anonym brug", følger et tilfældigt enheds-id med, så vi kan tælle unikke enheder. Respekterer Do Not Track.
const DELKEY = 'origo-deling';
const deling = () => { try { return localStorage.getItem(DELKEY) || ''; } catch (e) { return ''; } };
const setDeling = on => { try { if (on) localStorage.setItem(DELKEY, (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12)).slice(0, 36)); else localStorage.removeItem(DELKEY); } catch (e) {} };
const TSEN = {};
// Hvornår en samtale, eksamenscase eller et lommekort sidst er øvet: S.oevet['proeve/id'] = dato. Kun på enheden og ens egen profil.
const oevetNu = () => { const m = /^#((?:proeve|samtale|lommekort)\/[\w-]+)$/.exec(location.hash); if (m) { S.oevet[m[1]] = dayStr(); save(); } };
function TRACK(h, k = '') {
  if (h === 'lektion_faerdig') oevetNu();
  const cfg = window.OVB_CONFIG || {};
  if (!cfg.supabaseUrl || navigator.doNotTrack === '1' || (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !localStorage.getItem('origo-track-test'))) return;
  const nu = Date.now(), key = h + '|' + k; if (TSEN[key] && nu - TSEN[key] < 2500) return; TSEN[key] = nu;
  try { fetch(cfg.supabaseUrl + '/rest/v1/rpc/track', { method: 'POST', keepalive: true, headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ h, k: String(k || '').slice(0, 30), e: deling() || null }) }).catch(() => {}); } catch (e) {}
}
const CLOUD = { sb: null, user: null, timer: 0, state: CFG.supabaseUrl ? 'ude' : 'local' };
const save = () => {
  S._t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (CLOUD.user) { clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(push, 1500); }
};
// Hvilken profil denne enheds fremgang hører til. Er den ukendt, når man logger ind, lægges de to sammen, så en ny telefon ikke sletter det gamle.
const SYNK = 'origo-synk';
const synk = id => { try { if (id) localStorage.setItem(SYNK, id); return localStorage.getItem(SYNK) || ''; } catch (e) { return ''; } };
function flet(sky, her) {
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), tom = x => x === undefined || x === null || x === '' || (Array.isArray(x) && !x.length);
  const sml = (a, b) => { const u = { ...b, ...a }; for (const k in b) if (k in a) u[k] = obj(a[k]) && obj(b[k]) ? sml(a[k], b[k]) : tom(a[k]) ? b[k] : a[k]; return u; };
  const u = sml(sky, her), A = k => [sky[k], her[k]].map(x => Array.isArray(x) ? x : []);
  u.xp = Math.max(+sky.xp || 0, +her.xp || 0); u.days = [...new Set(A('days').flat())].sort();
  for (const k of ['mine', 'noter']) { const [a, b] = A(k), ids = new Set(a.map(x => x.id)); u[k] = [...a, ...b.filter(x => !ids.has(x.id))]; }
  return u;
}
async function push() {
  try {
    const { error } = await CLOUD.sb.from('fremgang').upsert({ user_id: CLOUD.user.id, data: S, updated_at: new Date().toISOString() });
    if (error) throw error; synk(CLOUD.user.id); setCloud('ok'); gruppeSync(GCTX());
  } catch (e) { setCloud('fejl'); }
}
async function pull() { await pullInd(); holdAuto(); }
async function pullInd() {
  setCloud('henter');
  try {
    const { data, error } = await CLOUD.sb.from('fremgang').select('data').eq('user_id', CLOUD.user.id).maybeSingle();
    if (error) throw error;
    const d = data && data.data;
    filSky(CLOUD.sb, CLOUD.user.id); filSync().then(() => { if (location.hash.startsWith('#filer')) route(); });
    const ejer = synk(), fremmed = !!ejer && ejer !== CLOUD.user.id;
    if (d && !ejer && CLOUD.ny) {
      S = { ...DEF, ...flet(d, S), _t: Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      await push(); route();
    } else if (fremmed && !d) {
      S = JSON.parse(JSON.stringify(DEF)); S._t = Date.now();
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      await push(); route();
    } else if (d && (fremmed || (d._t || 0) > (S._t || 0))) {
      synk(CLOUD.user.id); S = { ...DEF, ...d };
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      setCloud('ok'); route();
    } else await push();
  } catch (e) { setCloud('fejl'); }
}
function setCloud(st) { CLOUD.state = st; chips(); }
// Kom brugeren fra linket i en nulstil-mail? (huskes lokalt, fordi login-biblioteket ikke altid melder det som «nulstil»)
const FRA_RESET = (() => { let flag = 0; try { flag = +localStorage.getItem('origo-reset') || 0; } catch (e) {} return Date.now() - flag < 2 * 3600e3 && (/[?&]code=/.test(location.search) || /type=recovery/.test(location.hash)); })();
(async () => {
  if (!CFG.supabaseUrl || !CFG.supabaseKey) return;
  try {
    const { createClient } = await import('./vendor/supabase/supabase.js?v=69');
    CLOUD.sb = createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce' } });
    CLOUD.sb.auth.onAuthStateChange((ev, ses) => {
      if (ev === 'PASSWORD_RECOVERY' || (ev === 'SIGNED_IN' && FRA_RESET && ses)) { CLOUD.recovery = true; try { localStorage.removeItem('origo-reset'); } catch (e) {} CLOUD.user = ses && ses.user; setTimeout(() => konto('ny'), 0); return; }
      if (ev === 'SIGNED_IN' && ses && (!CLOUD.user || CLOUD.user.id !== ses.user.id)) { CLOUD.user = ses.user; TRACK('login'); pull(); }
      if (ev === 'SIGNED_OUT') { CLOUD.user = null; filSky(null); setCloud('ude'); }
    });
    const { data } = await CLOUD.sb.auth.getSession();
    if (data.session) { CLOUD.user = data.session.user; await pull(); } else setCloud('ude');
  } catch (e) { setCloud('fejl'); }
})();

// ---------- login (valgfrit) ----------
const ERR = m => /invalid login/i.test(m) ? 'Forkert e-mail eller adgangskode.' : /already registered|already exists/i.test(m) ? 'Der findes allerede en profil med den e-mail. Log ind i stedet.' : /password/i.test(m) && /6|8|short|least/i.test(m) ? 'Adgangskoden skal være på mindst 8 tegn.' : /email.*(invalid|valid)/i.test(m) ? 'E-mailen ser ikke rigtig ud.' : /rate|too many/i.test(m) ? 'For mange forsøg. Vent et par minutter, og prøv igen.' : /not confirmed/i.test(m) ? 'Bekræft din e-mail først. Tjek din indbakke.' : /different from the old|same as the old/i.test(m) ? 'Vælg en adgangskode, du ikke har brugt før.' : /expired|invalid.*(link|token)|session/i.test(m) ? 'Linket er udløbet. Bed om et nyt under «Glemt adgangskode?».' : 'Noget gik galt: ' + m;
// Dataportabilitet: alt, hvad Origo har om brugeren, samlet i én fil i et almindeligt format. Kun brugerens egne rækker.
async function hentMine() {
  const ud = { app: 'Origo', hentet: new Date().toISOString(), fremgang_paa_enheden: S, filer_paa_enheden: [] };
  let ok = true;
  for (const f of filMeta()) { try { const t = await filTekst(f.id); if (t) ud.filer_paa_enheden.push(t); } catch (e) { ok = false; } }
  if (CLOUD.user && CLOUD.sb) {
    const u = CLOUD.user; ud.profil = { email: u.email, oprettet: u.created_at, sidste_login: u.last_sign_in_at }; ud.paa_profilen = {};
    for (const [t, felt] of [['fremgang', 'user_id'], ['filer', 'user_id'], ['ai_brug', 'user_id'], ['grupper', 'ejer'], ['gruppe_medlemmer', 'user_id'], ['gruppe_fremgang', 'user_id'], ['gruppe_kort', 'forfatter'], ['gruppe_udfordringer', 'af'], ['gruppe_svar', 'user_id'], ['gruppe_filer', 'delt_af'], ['dyst_spiller', 'user_id'], ['dyst_svar', 'user_id']]) {
      try { const { data, error } = await CLOUD.sb.from(t).select('*').eq(felt, u.id); if (error && t.startsWith('dyst') && /PGRST205|42P01/.test(error.code)) continue; if (error) throw error; ud.paa_profilen[t] = data; } catch (e) { ok = false; }
    }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(ud, null, 2)], { type: 'application/json' }));
  a.download = `origo-mine-data-${new Date().toISOString().slice(0, 10)}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30e3);
  return ok;
}
function konto(mode) {
  const old = $('#acc'); if (old) old.remove();
  const d = document.createElement('div'); d.id = 'acc'; d.className = 'accw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  const close = () => { d.remove(); document.removeEventListener('keydown', k); };
  const k = e => { if (e.key === 'Escape') close(); };
  if (!CLOUD.sb) {
    d.innerHTML = `<div class="accb"><h2>Profiler er ikke slået til endnu</h2><p class="mut">Din fremgang gemmes i denne browser, så du kan bruge alt uden profil.</p><div class="accr"><button class="btn" data-x>Luk</button></div></div>`;
  } else if (mode === 'ny' && (CLOUD.recovery || CLOUD.user)) {
    d.innerHTML = `<form class="accb"><div class="eyebrow">Ny adgangskode</div><h2>Vælg en ny adgangskode</h2>
      <p class="mut">Skriv den adgangskode, du vil bruge fra nu af.</p>
      <label>Ny adgangskode<input type="password" name="p" autocomplete="new-password" minlength="8" required><small class="mut">Mindst 8 tegn.</small></label>
      <div class="accr"><button class="btn acc" type="submit">Gem adgangskode</button></div>
      <p class="accm" role="status"></p></form>`;
  } else if (mode === 'glemt' && !CLOUD.user) {
    d.innerHTML = `<form class="accb"><div class="eyebrow">Glemt adgangskode</div><h2>Få et link til en ny adgangskode</h2>
      <p class="mut">Skriv den e-mail, du har din profil med. Så sender vi et link, hvor du kan vælge en ny adgangskode.</p>
      <label>E-mail<input type="email" name="e" autocomplete="email" required></label>
      <div class="accr"><button class="btn acc" type="submit">Send link</button><button class="btn" type="button" data-x>Annullér</button></div>
      <p class="accm" role="status"></p>
      <p class="acct"><a href="#" data-sw="ind">Tilbage til log ind</a></p></form>`;
  } else if (CLOUD.user) {
    d.innerHTML = `<div class="accb"><div class="eyebrow">Din profil</div><h2>${esc(CLOUD.user.email)}</h2>
      <p class="mut">${{ ok: 'Din fremgang er gemt på profilen og følger dig på alle enheder.', henter: 'Henter din fremgang …', fejl: 'Kunne ikke gemme på profilen lige nu. Fremgangen er gemt i browseren og sendes, når forbindelsen er tilbage.' }[CLOUD.state] || ''}</p>
      <div class="accr"><button class="btn acc" data-out>Log ud</button><button class="btn" data-sw="ny">Skift adgangskode</button><button class="btn" data-hent>Hent mine data</button><a class="btn" href="#privatliv" data-x>Privatliv</a><a class="btn" href="#vilkaar" data-x>Vilkår</a><button class="btn" data-x>Luk</button></div>
      <details class="accdel"><summary>Slet min profil</summary><p class="mut">Profilen og al gemt fremgang slettes for altid. Det kan ikke fortrydes.</p><button class="btn warn" data-del>Slet profil og fremgang</button></details>
      <p class="accm" role="status"></p></div>`;
  } else {
    const up = mode === 'op';
    d.innerHTML = `<form class="accb"><div class="eyebrow">Valgfrit</div><h2>${up ? 'Opret profil' : 'Log ind'}</h2>
      <p class="mut">${up ? 'Med en profil gemmes din fremgang, så du kan fortsætte på telefon, computer og iPad. Du kan sagtens bruge Origo uden.' : 'Log ind for at hente din fremgang på denne enhed.'}</p>
      <label>E-mail<input type="email" name="e" autocomplete="email" required></label>
      <label>Adgangskode<input type="password" name="p" autocomplete="${up ? 'new-password' : 'current-password'}" ${up ? 'minlength="8" ' : ''}required>${up ? '<small class="mut">Mindst 8 tegn.</small>' : ''}</label>
      ${up ? '<p class="mut acct">Vi gemmer kun din e-mail og din fremgang. <a href="#privatliv" data-x>Sådan behandler vi dine data</a>.</p>' : ''}
      ${up ? '<label class="chk"><input type="checkbox" name="v" required> Jeg er fyldt 18 år og accepterer <a href="#vilkaar" data-x>vilkårene</a>.</label>' : ''}
      <div class="accr"><button class="btn acc" type="submit">${up ? 'Opret profil' : 'Log ind'}</button><button class="btn" type="button" data-x>Annullér</button></div>
      <p class="accm" role="status"></p>
      <p class="acct">${up ? 'Har du allerede en profil? <a href="#" data-sw="ind">Log ind</a>' : 'Ny her? <a href="#" data-sw="op">Opret en profil</a> · <a href="#" data-sw="glemt">Glemt adgangskode?</a>'}</p></form>`;
  }
  document.body.appendChild(d); document.addEventListener('keydown', k);
  d.addEventListener('click', async e => {
    if (e.target === d || e.target.closest('[data-x]')) return close();
    const sw = e.target.closest('[data-sw]'); if (sw) { e.preventDefault(); return konto(sw.dataset.sw); }
    if (e.target.closest('[data-hent]')) { const m = $('.accm', d); m.textContent = 'Samler dine data …'; m.textContent = await hentMine() ? 'Filen er hentet til din enhed.' : 'Noget kunne ikke hentes. Prøv igen, når du har net.'; return; }
    if (e.target.closest('[data-out]')) { await CLOUD.sb.auth.signOut(); await filLogUd(); try { localStorage.removeItem(KEY); localStorage.removeItem(SYNK); localStorage.removeItem('origo-hold'); localStorage.removeItem('origo-dystkode'); } catch (x) {} location.hash = '#hjem'; location.reload(); }
    if (e.target.closest('[data-del]')) {
      const m = $('.accm', d); m.textContent = 'Sletter …';
      const { error } = await CLOUD.sb.rpc('slet_mig');
      if (error) { m.textContent = ERR(error.message); return; }
      await CLOUD.sb.auth.signOut(); await filLogUd(); try { localStorage.removeItem(KEY); localStorage.removeItem(SYNK); localStorage.removeItem('origo-hold'); localStorage.removeItem('origo-dystkode'); } catch (x) {} location.hash = '#hjem'; location.reload();
    }
  });
  const f = $('form', d);
  if (f && mode === 'ny') {
    f.p.focus();
    f.onsubmit = async e => {
      e.preventDefault(); const m = $('.accm', f), btn = $('[type=submit]', f); btn.disabled = true; m.textContent = 'Gemmer …';
      const { error } = await CLOUD.sb.auth.updateUser({ password: f.p.value });
      btn.disabled = false;
      if (error) { m.textContent = ERR(error.message); return; }
      CLOUD.recovery = false; f.innerHTML = '<div class="eyebrow">Færdig</div><h2>Din nye adgangskode er gemt</h2><p class="mut">Du er nu logget ind.</p><div class="accr"><button class="btn acc" type="button" data-x>Fortsæt</button></div>';
    };
  } else if (f && mode === 'glemt') {
    f.e.focus();
    f.onsubmit = async e => {
      e.preventDefault(); const m = $('.accm', f), btn = $('[type=submit]', f); btn.disabled = true; m.textContent = 'Sender …';
      const { error } = await CLOUD.sb.auth.resetPasswordForEmail(f.e.value.trim(), { redirectTo: location.origin + location.pathname });
      btn.disabled = false;
      if (error) { m.textContent = ERR(error.message); return; }
      try { localStorage.setItem('origo-reset', Date.now()); } catch (x) {}
      m.textContent = 'Hvis e-mailen har en profil, er der sendt et link. Tjek også spam. Linket virker i en time.';
    };
  } else if (f) {
    f.e.focus();
    f.onsubmit = async e => {
      e.preventDefault(); const m = $('.accm', f), btn = $('[type=submit]', f); btn.disabled = true; m.textContent = mode === 'op' ? 'Opretter …' : 'Logger ind …';
      CLOUD.ny = true;
      const cred = { email: f.e.value.trim(), password: f.p.value };
      const { data, error } = mode === 'op' ? await CLOUD.sb.auth.signUp(cred) : await CLOUD.sb.auth.signInWithPassword(cred);
      btn.disabled = false;
      if (error) { m.textContent = ERR(error.message); return; }
      if (!data.session) { m.textContent = 'Næsten færdig: tjek din e-mail, og tryk på linket for at bekræfte. Log derefter ind her.'; return; }
      CLOUD.user = data.session.user; close(); await pull();
    };
  } else $('button', d).focus();
}
$('#chips').addEventListener('click', e => { if (e.target.closest('.cloud')) konto('op'); });

// ---------- Installér som app ----------
let INST = null; window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; });
const erApp = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
const platform = () => { const u = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(u) ? 'android' : 'pc'; };
const ikDel = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
const ikPlus = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
const ikMenu = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';
const ikHjem = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>';
function installer() {
  const p = platform(), trin = (ik, t, d) => `<li class="instr"><span class="insti">${ik}</span><div><b>${t}</b><p class="mut small" style="margin:2px 0 0">${d}</p></div></li>`;
  const ios = [trin(ikDel, 'Tryk på Del-knappen', 'Den ligger nederst midt på skærmen i Safari. På iPad ligger den øverst.'), trin(ikPlus, 'Vælg Føj til hjemmeskærm', 'Rul lidt ned i listen, hvis du ikke kan se den.'), trin(ikHjem, 'Tryk på Tilføj', 'Origo ligger nu som et ikon på din hjemmeskærm og åbner i fuld skærm.')];
  const and = [trin(ikMenu, 'Tryk på menuen i Chrome', 'De tre prikker øverst til højre.'), trin(ikPlus, 'Vælg Installér app eller Føj til startskærm', 'Hvis knappen Installér nu ovenfor er der, kan du også bare bruge den.'), trin(ikHjem, 'Bekræft', 'Origo ligger nu som et ikon blandt dine apps.')];
  const pc = [trin(ikPlus, 'Klik på installér-ikonet i adresselinjen', 'Det ligger yderst til højre i Chrome og Edge. I Safari på Mac vælger du Del og Føj til Dock.'), trin(ikHjem, 'Bekræft', 'Origo åbner nu i sit eget vindue, ligesom en almindelig app.')];
  const liste = { ios, android: and, pc }[p], navn = { ios: 'iPhone og iPad', android: 'Android', pc: 'computer' }[p];
  const fane = (k, t) => `<button type="button" class="chip semc${p === k ? ' on' : ''}" data-pf="${k}" aria-pressed="${p === k}">${t}</button>`;
  app.innerHTML = `<article class="doc"><a href="#" class="back">‹ Tilbage</a><div class="kick">Få Origo Study som app</div><h1>Installér Origo Study</h1>
    <p class="lead">${erApp() ? 'Du bruger allerede Origo som app. Fedt.' : 'Så ligger Origo på din hjemmeskærm, åbner i fuld skærm og virker også uden net. Det tager under et minut og koster ingenting.'}</p>
    ${INST && !erApp() ? '<p><button class="btn acc" id="instNu">Installér nu</button></p>' : ''}
    <div class="sembar" role="group" aria-label="Enhed">${fane('ios', 'iPhone og iPad')}${fane('android', 'Android')}${fane('pc', 'Computer')}</div>
    <ol class="instl" id="instL" style="list-style:none;padding:0;margin:16px 0;display:grid;gap:12px">${liste.join('')}</ol>
    ${p === 'ios' ? '<p class="mut small">Brug Safari. Åbner du Origo i en anden app (fx via et link i en besked), så vælg først Åbn i Safari.</p>' : ''}
    <h2>Hvad får du?</h2><ul><li>Et ikon på hjemmeskærmen</li><li>Fuld skærm uden adresselinje</li><li>Adgang uden net til det, du har åbnet</li><li>Opdateringer automatisk</li></ul>
    <h2>Gem dine fremskridt</h2><p>Dine svar og din fremgang gemmes på den enhed og i den browser, du bruger. Log ind, så følger de med, hvis du skifter telefon eller rydder browserdata. Den installerede app og browseren deler ikke altid data, så log ind, før du flytter.</p>
    <h2>Sådan fjerner du den igen</h2><ul id="instF"></ul>
    <p class="mut small">Du finder altid denne vejledning under Installér Origo Study nederst på forsiden.</p></article>`;
  const fjern = { ios: ['Hold fingeren på Origo-ikonet på hjemmeskærmen.', 'Vælg Fjern app og derefter Slet app.'], android: ['Hold fingeren på Origo-ikonet.', 'Vælg Afinstaller eller Fjern.'], pc: ['Åbn Origo som app.', 'Åbn menuen med de tre prikker i vinduets øverste kant og vælg Afinstaller Origo.'] };
  const visFjern = k => { $('#instF').innerHTML = fjern[k].map(t => `<li>${t}</li>`).join(''); }; visFjern(p);
  const sæt = k => { const L = { ios, android: and, pc }[k]; $('#instL').innerHTML = L.join(''); visFjern(k); $$('[data-pf]').forEach(b => { const on = b.dataset.pf === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
  $$('[data-pf]').forEach(b => b.onclick = () => sæt(b.dataset.pf));
  $('#instNu') && ($('#instNu').onclick = async () => { try { INST.prompt(); await INST.userChoice; } catch (e) { } INST = null; installer(); });
}
const installKort = () => erApp() || S.instLuk ? '' : `<section class="card studiek" aria-labelledby="ik"><h2 id="ik">Få Origo Study som app</h2><p class="mut">Læg Origo på din hjemmeskærm, så åbner den i fuld skærm og virker også uden net.</p><div class="row"><a class="btn acc" href="#installer">Sådan gør du</a><button type="button" class="btn ghost" id="instLuk">Ikke nu</button></div></section>`;
function kreditering() {
  const L = OB.CREDITS.filter(c => c.brugt), kat = [...new Set(L.map(c => c.kat))];
  const lnk = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  app.innerHTML = `<article class="doc"><a href="#" class="back">‹ Tilbage</a><h1>Billedkreditering og licenser</h1>
  <p class="mut">Her står, hvor billeder og modeller i Origo kommer fra, og under hvilken licens de må bruges. Ændrede modeller og billeder er markeret.</p>
  ${kat.map(k => `<h2>${esc(k)}</h2><ul>${L.filter(c => c.kat === k).map(c => `<li><b>${lnk(c.url, c.kilde)}</b>, ${esc(c.ophav.replace(/\.$/, ""))}. ${lnk(c.licensUrl, c.licens)}.${c.bearbejdet ? ' Bearbejdet af Origo.' : ''}${c.delSamme ? ' Ændringer deles under samme licens.' : ''}${c.tekst ? ' ' + esc(c.tekst) : ''}${c.note ? ' ' + esc(c.note) : ''}</li>`).join('')}</ul>`).join('')}
  <p class="mut">Licensen for et billede dækker ikke nødvendigvis logoer, tekster eller design fra den side, billedet kommer fra.</p></article>`;
}
function privatliv() {
  app.innerHTML = `<article class="prose priv"><div class="kick">Privatliv</div><h1>Sådan behandler Origo dine data</h1>
  <p class="lead">Kort sagt: du kan bruge alt uden profil. Opretter du en profil, gemmer vi kun det, der skal til for at din fremgang følger dig.</p>
  <h2>Hvem er dataansvarlig?</h2><p>Origo drives af Kim Bjerg og er dataansvarlig for de oplysninger, der behandles i appen. Kontakt: ${CFG.kontaktMail ? esc(CFG.kontaktMail) : 'feedback-siden'}.</p>
  <h2>Oversigt: hvad vi behandler, hvorfor og på hvilket grundlag</h2><p class="mut small">Hver funktion har sit eget formål og sit eget retsgrundlag. Vi bruger ikke et generelt samtykke som grundlag for alt. «Aftale» betyder GDPR art. 6, stk. 1, litra b: behandlingen er nødvendig for at levere den tjeneste, du har bedt om. «Legitim interesse» er litra f.</p>
  <div style="overflow-x:auto"><table class="rom"><thead><tr><th>Funktion</th><th>Oplysninger</th><th>Formål</th><th>Grundlag</th><th>Modtagere</th><th>Opbevaring</th></tr></thead><tbody>
  <tr><td>Brug uden profil</td><td>Fremgang og indstillinger, kun i din browser</td><td>At appen husker din fremgang</td><td>Intet hos os: vi får ikke oplysningerne</td><td>Ingen</td><td>På din enhed, til du rydder dem</td></tr>
  <tr><td>Profil og login</td><td>E-mail, krypteret adgangskode</td><td>At oprette og drive din profil</td><td>Aftale</td><td>Supabase (EU)</td><td>Til du sletter din profil</td></tr>
  <tr><td>Synkronisering af fremgang</td><td>Færdige lektioner, quizsvar, kort, point</td><td>At vise din fremgang på alle dine enheder</td><td>Aftale</td><td>Supabase (EU)</td><td>Til du sletter din profil</td></tr>
  <tr><td>Egne filer</td><td>Teksten fra dine filer (ikke billeder)</td><td>At du kan læse, søge og lave kort ud fra dem på alle enheder</td><td>Aftale</td><td>Supabase (EU)</td><td>Til du sletter filen eller profilen. Tekst, du ikke har ændret i 12 måneder, slettes automatisk.</td></tr>
  <tr><td>AI-kort</td><td>Tekst fra den fil, du vælger (aldrig billeder)</td><td>At lave kortforslag, når du beder om det</td><td>Aftale</td><td>Anthropic (USA)</td><td>Teksten sendes via en funktion hos Supabase til Anthropic. Anthropic opbevarer efter deres egne vilkår og bruger den ikke til at træne modeller.</td></tr>
  <tr><td>Studiegrupper</td><td>Kaldenavn, de tal du vælger at dele, og det du selv deler (kort, noter, filtekst, quiz-point)</td><td>At læse sammen med dem, du selv inviterer</td><td>Aftale. Det, du deler, deler du af eget initiativ, og du kan altid vælge det fra eller forlade gruppen.</td><td>Supabase (EU) og de andre i gruppen</td><td>Din fremgang fjernes, når du forlader gruppen eller sletter profilen. Delt materiale bliver i gruppen, til ejeren sletter det.</td></tr>
  <tr><td>Min egen uge</td><td>Den træning, du selv skriver: slags, minutter og hvor hårdt det føltes</td><td>At vise din egen belastning uge for uge</td><td>Aftale. Det er frivilligt, og du kan slette det hele på siden.</td><td>Din browser og, hvis du er logget ind, Supabase (EU). Ingen andre brugere kan se det.</td><td>Et halvt år, til du sletter det, eller til du sletter din profil</td></tr>
  <tr><td>Ugens dyst</td><td>Kaldenavn, hold, dine svar og point</td><td>At vise holdenes stilling og din egen fremgang</td><td>Aftale. Det er frivilligt, og du kan forlade dysten når som helst.</td><td>Supabase (EU). Alle i dysten ser holdenes stilling. Spillerne lige over og under dig ser dit kaldenavn, dit hold og dine point.</td><td>Til du forlader dysten, den slettes, eller du sletter din profil</td></tr>
  <tr><td>Tilmelding til betaen</td><td>E-mail og uddannelse, og navn og skole, hvis du skriver dem</td><td>At skrive til dig om betaen</td><td>Samtykke (du kan trække det tilbage ved at skrive til os)</td><td>Supabase (EU)</td><td>Slettes, når betaen er afsluttet, eller når du beder om det</td></tr>
  <tr><td>Feedback fra betabrugere</td><td>Dine svar, hvilken side du var på, din type enhed og din e-mail, hvis du selv skriver den</td><td>At forbedre appen</td><td>Legitim interesse. Din e-mail er frivillig.</td><td>Supabase (EU)</td><td>Slettes, når betaen er afsluttet</td></tr>
  <tr><td>Anonym brugsstatistik</td><td>Hvilken funktion der blev brugt (fx «åbnede tutoren» eller «svarede forkert»), evt. kapitel og dato, og hvor mange dage appen har været åbnet på enheden (fx «dag 3»). Intet id, ingen tekst og ingen navne</td><td>At se, hvad der bruges, og forbedre appen</td><td>Legitim interesse</td><td>Supabase (EU)</td><td>Som samlede dagstal, så længe appen drives</td></tr>
  <tr><td>Valgfrit enheds-id</td><td>Et tilfældigt id på din enhed, kun hvis du selv slår «Del anonym brug» til</td><td>At kunne tælle, hvor mange forskellige enheder der bruger appen, og hvor mange der kommer igen</td><td>Samtykke (du kan slå det fra når som helst)</td><td>Supabase (EU)</td><td>Højst 12 måneder</td></tr>
  <tr><td>Levering af appen</td><td>IP-adresse og tekniske oplysninger, når din browser henter siden</td><td>At vise siden og holde den sikker</td><td>Legitim interesse</td><td>Cloudflare (USA, med servere verden over)</td><td>Efter Cloudflares vilkår</td></tr>
  </tbody></table></div>
  <h2>Modtagere og overførsel til lande uden for EU</h2><p>Vores leverandører er <b>Supabase</b> (database og login, servere i EU), <b>Anthropic</b> (AI-kort, USA) og <b>Cloudflare</b> (hosting af siden, USA). De behandler kun oplysningerne efter vores instruks og efter deres databehandlervilkår med os. Overførsel til USA sker på grundlag af leverandørens aftalevilkår om overførsel til tredjelande, for eksempel EU-Kommissionens standardkontraktbestemmelser. Oplysningerne sælges ikke og bruges ikke til reklame. Når der kommer en ny tilmelding, profil eller besked, får Kim Bjerg et signal på sin telefon gennem tjenesten <b>ntfy.sh</b>. Signalet siger kun, at der er kommet noget nyt, aldrig hvem det er fra, eller hvad der står.</p>
  <h2>Uden profil</h2><p>Din fremgang (færdige lektioner, quizsvar, repetitionskort, dine egne kort, XP, eksamensdato${CFG.kpMateriale === false ? '' : ' og en evt. holdkode'}) gemmes kun i din egen browser. Din fremgang sendes ikke til os. Se dog «Anonym brugsstatistik» nedenfor.</p>
  <h2>Med profil</h2><p>Vi gemmer din e-mail, en krypteret version af din adgangskode og din fremgang. Data ligger hos Supabase på servere i EU. Vi bruger dem kun til at vise dig din egen fremgang: de sælges ikke, deles ikke og bruges ikke til reklame. Andre brugere kan ikke se dine data, bortset fra det, du selv deler i en studiegruppe (se nedenfor).</p>
  <h2>Dine egne filer</h2><p>PowerPoints, Word-filer, PDF'er og billeder, du lægger ind under Mit stof, læses i din browser og gemmes på den enhed, du bruger. Er du logget ind, gemmes teksten fra filerne (ikke billederne) også på din profil hos Supabase i EU, så du har den på alle dine enheder. Kun du kan se dine filer. De deles ikke med andre, medmindre du selv deler en fil i en studiegruppe, og du kan slette dem når som helst. Bruger du «Lav kort med AI», sendes teksten fra den valgte fil (aldrig billederne) til Claude fra Anthropic, som laver kortforslagene. Teksten bruges kun til det. Læg kun materiale ind, du selv har adgang til gennem din uddannelse, og del det ikke videre.</p><h2>Studiegrupper</h2><p>Opretter eller deltager du i en studiegruppe, kan de andre i gruppen se dit kaldenavn, som du selv vælger. Brug ikke din e-mail eller dit fulde navn, hvis du ikke vil have, at de ser det. Derudover kan de se de tal, du selv sætter kryds ved i gruppen: dage i træk, point, antal gennemførte lektioner, antal kort der sidder og lektioner pr. kapitel. Til at begynde med deler du ingen tal. Du kan til enhver tid ændre valget eller skjule al fremgang, og du kan forlade gruppen. De ser aldrig din e-mailadresse, dine fejl, svar eller noter. Ejeren af gruppen kan se medlemmernes kaldenavne, ligesom alle andre i gruppen. Det, du selv vælger at dele, ligger i gruppen og kan ses af alle medlemmer: kort, noter, filer (kun tekst, aldrig billeder) og dine point i en quiz-udfordring. Del kun materiale, du har lov til at dele. Underviserens slides og bøger er ofte beskyttet af ophavsret. Ingen uden for gruppen kan se noget af det. Man kommer kun med i en gruppe med dens kode, og ejeren kan fjerne medlemmer og lave en ny kode.</p><p>Forlader du en gruppe, fjernes din fremgang og dine udfordringssvar fra den. Kort, noter og filer, du har delt, bliver i gruppen, og kopier, andre har taget, bliver hos dem, men du kan bede ejeren om at slette det delte. Sletter du din profil, slettes alt, du har delt, også. Er du ejer, går ejerskabet videre til det medlem, der har været med længst.</p><h2>Cookies og sporing</h2><p>Origo bruger ingen reklame- eller statistikcookies. Når du er logget ind, gemmer browseren en login-nøgle, så du ikke skal logge ind hver gang.</p>
  <h2>Lagring i din browser (ingen cookies, ingen sporing af personer)</h2><p>Origo bruger ingen cookies, ingen reklame og ingen analyseværktøjer fra tredjepart. Appen tæller anonymt, hvor ofte funktioner bruges, uden id og uden indhold (se tabellen). Din browser sender ikke noget andet end det, den altid sender til en hjemmeside, fx IP-adresse, som leverandøren ikke bruger til at følge dig. Appen gemmer kun det, der skal til for at levere det, du selv har bedt om. Det drejer sig om:</p><ul><li><b>Hvor mange dage appen har været åbnet</b> på enheden, og hvornår sidst. Gemmes i browserens lokale lager.</li><li><b>Dit valg om at dele anonym brug</b> og et tilfældigt enheds-id, hvis du slår det til. Slår du det fra, slettes id'et fra din enhed. Gemmes i browserens lokale lager.</li><li><b>Din fremgang og dine indstillinger</b> (færdige lektioner, quizsvar, repetitionskort, dine egne kort, point, eksamensdato, din plan, valg af uddannelse og kaldenavn, og hvad du deler i grupper). Gemmes i browserens lokale lager på din enhed.</li><li><b>Dit valg af sprog</b> og om du har set velkomsten. Gemmes i browserens lokale lager.</li><li><b>Dine egne filer</b>, hvis du lægger dem ind. Gemmes i browserens database (IndexedDB) på din enhed.</li><li><b>Din login-session</b>, hvis du har en profil. Supabase, der leverer login, gemmer et adgangsbevis i browserens lokale lager, så du forbliver logget ind. Det slettes, når du logger ud.</li><li><b>Appens egne filer</b> (kode, billeder og tekster), så Origo kan åbne hurtigt og virke uden net. Gemmes i browserens cache.</li></ul><p>Alt dette ligger på din egen enhed og kan slettes, når du vil, ved at rydde webstedets data i din browser. Gør du det, mister du fremgangen på den enhed, hvis du ikke har en profil. Skrifttyper og tekstlæsning af billeder ligger på Origos egen side, så din browser henter ikke noget fra Google eller andre tredjeparter, når du bruger appen.</p>
  <h2>Dine rettigheder</h2><p>Du har ret til at få indsigt i de oplysninger, vi har om dig, til at få dem rettet og slettet, til at få behandlingen begrænset, til at få dine oplysninger udleveret i et almindeligt format (dataportabilitet), og til at gøre indsigelse mod behandling, der sker på grundlag af legitim interesse. Har du givet et samtykke, kan du trække det tilbage når som helst. Du kan klage til Datatilsynet (datatilsynet.dk), hvis du mener, vi behandler dine oplysninger forkert, men skriv gerne til os først.</p>
  <p><button type="button" class="btn acc" id="hentMine">Hent mine data</button> <span class="mut small" id="hentSvar" role="status">Du får én fil med alt, hvad Origo har gemt om dig.</span></p>
  <p>Du kan til enhver tid slette din profil og al gemt fremgang: tryk på profilknappen øverst og vælg «Slet min profil». Er du ejer af en studiegruppe, går ejerskabet videre til det ældste medlem; er du alene i gruppen, slettes den. Det, du selv har delt i en gruppe (kort, filer og udfordringer), fjernes sammen med din profil. Spørgsmål kan sendes til Kim Bjerg, der står bag Origo.</p>
  <p class="mut">Plancher og 3D-modeller er under åbne licenser, se bunden af siden.${CFG.kpMateriale === false ? '' : ' Forelæsningsmateriale fra holdet er låst med en holdkode og kan kun åbnes af holdet.'}</p></article>`;
  $('#hentMine').onclick = async e => { const b = e.target, m = $('#hentSvar'); b.disabled = true; m.textContent = 'Samler dine data …'; m.textContent = await hentMine() ? 'Filen er hentet til din enhed.' : 'Noget kunne ikke hentes. Prøv igen, når du har net.'; b.disabled = false; };
}
function vilkaar() {
  app.innerHTML = `<article class="prose priv"><div class="kick">Vilkår</div><h1>Vilkår for brug af Origo</h1>
  <p class="mut">Betaversion · sidst opdateret 9. december 2026</p>
  <p class="lead">Origo er et øvebord til anatomi og fysiologi. Her er reglerne, kort og uden juridisk fyld.</p>
  <h2>Hvem kan bruge Origo</h2><p>Du skal være fyldt 18 år for at oprette en profil. Du kan bruge appen uden profil, men Origo er skrevet til studerende på de sundhedsfaglige uddannelser.</p>
  <h2>Dine egne filer og dit ansvar</h2><p>Du kan lægge dine egne slides, noter, Word-filer, PDF'er og billeder ind. Når du gør det, bekræfter du, at du har ret til at bruge materialet på den måde: det er dit eget, du har fået lov, eller det er til personlig brug på din uddannelse. Du er selv ansvarlig for, hvad du lægger ind. Læg ikke andres materiale ind, hvis du ikke har ret til det, og læg aldrig oplysninger om andre personer ind, for eksempel patienter.</p>
  <p>Filerne bruges kun til dig. De deles ikke med andre, medmindre du selv deler dem i en studiegruppe. Deler du en fil i en gruppe, deler du kun teksten, og du bekræfter, at du må dele den.</p>
  <h2>Ophavsret og deling</h2><p>Beskyttet materiale, som underviserens slides, lærebøger og andres noter, må kun ligge i din egen del af Origo til personlig brug, hvis du har ret til det. Du må ikke dele det med andre, i en studiegruppe eller på anden måde, uden at have tilladelse fra den, der har rettighederne. Når du lægger en fil ind, og når du deler den i en gruppe, skal du sætte kryds ved, at du har ret til det.</p>
  <h2>Anmeldelse og fjernelse</h2><p>Mener du, at materiale i Origo krænker dine rettigheder, så gør sådan: 1) Skriv til os ${CFG.kontaktMail ? `på ${esc(CFG.kontaktMail)} ` : 'via feedback-siden '}med emnet «Fjern materiale». 2) Skriv, hvad materialet er, hvor du har set det, og hvorfor du har rettighederne. 3) Vi skjuler materialet hurtigst muligt og sletter det, hvis anmeldelsen holder. 4) Vi giver brugeren besked og mulighed for at svare. Er anmeldelsen ikke berettiget, kan materialet blive lagt tilbage.</p>
  <h2>Gentagne overtrædelser</h2><p>Lægger en bruger gentagne gange materiale ind eller deler det uden ret, sker der dette: første gang fjernes materialet, og brugeren får en advarsel. Anden gang kan brugerens ret til at dele i grupper fjernes. Tredje gang kan profilen lukkes og slettes.</p>
  <h2>Automatisk sletning</h2><p>Teksten fra filer på din profil, som du ikke har ændret i 12 måneder, slettes automatisk fra din profil. Filen på din egen enhed påvirkes ikke, og du kan lægge den ind igen. Filer, du har delt i en gruppe, slettes, når gruppen eller din profil slettes. Sletter du en fil selv, forsvinder den med det samme.</p>
  <h2>Undervisningsmateriale, ikke klinisk grundlag</h2><p>Origos indhold er undervisningsmateriale til studerende. Det er ikke rådgivning om behandling af rigtige patienter, og appen må ikke bruges som selvstændigt grundlag for kliniske beslutninger.</p><ul><li>Origo erstatter ikke din pensumlitteratur eller din undervisning.</li><li>Du skal selv kontrollere faglige oplysninger mod pensum, retningslinjer og dine undervisere, især om sygdomme, behandling og medicin.</li><li>Materiale lavet med AI kan indeholde fejl, mangler eller forældede oplysninger.</li><li>Vi arbejder på, at indholdet er korrekt, men kan ikke garantere, at det er fejlfrit.</li></ul><p>Intet i disse vilkår begrænser rettigheder, du har efter loven, for eksempel forbrugerrettigheder, eller vores ansvar for grov uagtsomhed og forsæt.</p>
  <h2>AI-kort kan tage fejl</h2><p>Kort, quizzer og forslag, der laves med AI, kan indeholde fejl, mangler eller forældede oplysninger. Tjek dem mod din pensumbog og dine undervisere, før du stoler på dem eller bruger dem til eksamen. Origo er et øvebord, ikke en erstatning for din undervisning, og indholdet er ikke rådgivning om behandling af rigtige patienter.</p>
  <p>Når du laver AI-kort, sendes teksten fra den valgte fil til Claude fra Anthropic. Billederne sendes ikke. Teksten bruges ikke til at træne modeller. Der er en grænse for, hvor mange AI-kort du kan lave om måneden.</p>
  <h2>Hvis noget skal fjernes</h2><p>Mener du, at noget i Origo eller i en brugers fil krænker dine rettigheder, så skriv til os ${CFG.kontaktMail ? `på <a href="mailto:${esc(CFG.kontaktMail)}">${esc(CFG.kontaktMail)}</a>` : 'via <a href="feedback.html">feedback-siden</a>'} og skriv «Fjern materiale» sammen med, hvad det drejer sig om og hvor du har set det. Vi fjerner materialet hurtigst muligt og vurderer sagen bagefter. Vi kan lukke en profil, der gentagne gange lægger materiale ind uden ret.</p>
  <h2>Indhold og licenser</h2><p>Plancher og 3D-modeller er under åbne licenser, som står nederst på siden. Origos egne tekster, quizzer og tegninger tilhører Kim Bjerg. Du må bruge dem til din egen læring, men ikke videregive eller sælge dem.</p>
  <h2>Betaen og ændringer</h2><p>Origo er under udvikling og stilles til rådighed, som det er. Vi kan ændre appen og disse vilkår. Gør vi det på en måde, der betyder noget for dig, siger vi det i appen.</p>
  <h2>Din profil og dine data</h2><p>Du kan slette din profil og dine data, når du vil. Se <a href="#privatliv">privatlivssiden</a> for, hvordan dine data behandles.</p></article>`;
}
// Mestring: halvt lektioner gennemført, halvt kort der sidder (boks 3+). Niveauer ud fra XP.
const NIV = [[0, 'Nybegynder'], [100, 'Opdager'], [250, 'Studerende'], [500, 'Øvet'], [900, 'Sikker'], [1400, 'Dygtig'], [2000, 'Ekspert'], [2800, 'Mester'], [3800, 'Professor'], [5000, 'Legende']];
const MED = [['guld', 1, 'Guld'], ['solv', .8, 'Sølv'], ['bronze', .6, 'Bronze']];
const medalje = id => { const q = S.quiz[id]; if (!q || !q.of) return null; const p = q.best / q.of; const m = MED.find(x => p >= x[1]); return m ? m[0] : null; };
const medNavn = m => (MED.find(x => x[0] === m) || [])[2] || '';
const medSvg = (m, sz = 20) => `<svg class="med ${m}" viewBox="0 0 24 24" width="${sz}" height="${sz}" role="img" aria-label="${medNavn(m)}"><path class="rb" d="M7 2h4l1 6-3 2zM17 2h-4l-1 6 3 2z"/><circle class="c" cx="12" cy="15" r="6.5"/><circle class="ci" cx="12" cy="15" r="4.2"/></svg>`;
const niveau = xp => { let i = 0; while (i + 1 < NIV.length && xp >= NIV[i + 1][0]) i++; const nxt = NIV[i + 1]; return { n: i + 1, navn: NIV[i][1], pct: nxt ? Math.round((xp - NIV[i][0]) / (nxt[0] - NIV[i][0]) * 100) : 100 }; };
function viden(kap) {
  const L = LES(kap); if (!L.length) return 0;
  const cs = CARDS.concat(myCards(), fejlKort()).filter(c => c.kaps && c.kaps.includes(kap));
  const ls = lessonDone(kap) / L.length, ks = cs.length ? cs.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length / cs.length : ls;
  return Math.round((ls + ks) / 2 * 100);
}
const videnAlt = () => { const k = KAPS.filter(x => mitKap(x) && x.klar && KAP[x.id]); if (!k.length) return 0; const t = k.reduce((a, x) => a + viden(x.id), 0); return t > 0 ? Math.max(1, Math.round(t / k.length)) : 0; };
function touch(xp) {
  const t = dayStr(), ny = !S.days.includes(t); if (ny) S.days.push(t);
  const nv0 = niveau(S.xp).n; S.xp += xp || 0; save(); chips();
  { const nv = niveau(S.xp); if (nv.n > nv0) setTimeout(() => toast('Niveau ' + nv.n + ': ' + nv.navn + '!'), 900); }
  if (ny) { const n = streak(); if ([3, 7, 14, 30, 60, 100].includes(n)) setTimeout(() => toast(n + ' dage i træk. Flot!'), 600); }
}
function streak() {
  const set = new Set(S.days); let d = dayStr(); if (!set.has(d)) d = addDays(d, -1);
  let n = 0; while (set.has(d)) { n++; d = addDays(d, -1); } return n;
}
function chips() {
  const s = streak();
  const cl = { ok: ['Gemt på din profil', 'Din fremgang følger dig på alle enheder. Tryk for at se profilen.'], henter: ['Henter fremgang …', ''], fejl: ['Gemt i browseren', 'Kunne ikke nå din profil lige nu. Fremgangen er gemt i browseren.'], ude: ['Log ind', 'Valgfrit: log ind for at gemme din fremgang på tværs af enheder.'], local: ['Gemt i browseren', 'Din fremgang gemmes i denne browser.'] }[CLOUD.state];
  $('#chips').innerHTML = `<button type="button" class="chip cloud ${CLOUD.state}" title="${cl[1]}"><i></i>${cl[0]}</button><span class="chip sk">${s} ${s === 1 ? 'dag' : 'dage'} i træk</span><span class="chip acc xp">${S.xp} XP</span><button type="button" class="chip fbk" aria-label="Giv feedback" title="Giv feedback"><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>Giv feedback</span></button>`;
}

// ---------- kort til repetition ----------
const FIELD = { inn: 'Hvilken nerve innerverer', i: 'Hvor hæfter', o: 'Hvor udspringer' };
const CARDS = [];
for (const [k, m] of Object.entries(OB.MUSKLER)) {
  const kaps = kapsOf(k); if (!kaps.length) continue;
  for (const f of Object.keys(FIELD)) {
    const near = Object.entries(OB.MUSKLER).filter(([k2]) => k2 !== k && kapsOf(k2).some(c => kaps.includes(c))).map(([, x]) => x[f]);
    const all = [...new Set(near.length >= 3 ? near : Object.values(OB.MUSKLER).map(x => x[f]))].filter(v => v !== m[f]);
    CARDS.push({ id: `m:${k}:${f}`, kaps, q: `${FIELD[f]} <i class="la">${esc(m.n)}</i>?`, a: m[f], d: all, x: `${m.n}: ${f === 'inn' ? m.inn + ' (' + m.rod + ')' : m[f]}.` });
  }
}
// Omvendte og udvidede anatomikort, bygget af de samme data: fra fæste, udspring og nerve til muskel, muskelgruppe, nerve ud fra det, den forsyner, og knoglepunkter (fremspring, fossae). Svarmuligheder, der kunne være rigtige på samme måde, tages ikke med.
const lcA = v => String(v).toLowerCase(), baseA = v => lcA(v).split(',')[0].trim(), overlapA = (a, b) => { const x = baseA(a), y = baseA(b); return x === y || x.includes(y) || y.includes(x); };
const REV = { i: 'Hvilken muskel hæfter på', o: 'Hvilken muskel udspringer fra', inn: 'Hvilken muskel innerveres af' };
for (const [k, m] of Object.entries(OB.MUSKLER)) {
  const kaps = kapsOf(k); if (!kaps.length) continue;
  const near = Object.entries(OB.MUSKLER).filter(([k2]) => k2 !== k && kapsOf(k2).some(c => kaps.includes(c))).map(([, x]) => x);
  for (const f of Object.keys(REV)) {
    if (!m[f]) continue;
    const ok = x => x.n !== m.n && x[f] && !overlapA(x[f], m[f]);
    let d = near.filter(ok).map(x => x.n); if (d.length < 3) d = Object.values(OB.MUSKLER).filter(ok).map(x => x.n);
    if (d.length >= 3) CARDS.push({ id: `mr:${k}:${f}`, kaps, q: `${REV[f]} <i class="la">${esc(m[f])}</i>?`, a: m.n, d: [...new Set(d)], x: `${m.n}: ${f === 'inn' ? m.inn + ' (' + m.rod + ')' : m[f]}.` });
  }
  if (m.g) { const d = Object.values(OB.MUSKLER).filter(x => x.g && x.g !== m.g).map(x => x.n); if (d.length >= 3) CARDS.push({ id: `mg:${k}`, kaps, q: `Hvilken af disse hører til gruppen <i class="la">${esc(m.g)}</i>?`, a: m.n, d, x: `${m.n} hører til ${m.g}.` }); }
}
for (const [k, n] of Object.entries(OB.NERVER)) {
  const kaps = kapsOf('n:' + k); if (!kaps.length || !n.til) continue;
  const d = Object.values(OB.NERVER).filter(x => x.n !== n.n && !overlapA(x.til, n.til)).map(x => x.n);
  if (d.length >= 3) CARDS.push({ id: `nr:${k}`, kaps, q: `Hvilken nerve innerverer ${esc(n.til.split('. ')[0].replace(/\.$/, ''))}?`, a: n.n, d, x: `${n.n} (${n.rod}) innerverer ${n.til}.` });
}
for (const [k, b] of Object.entries(OB.KNOGLER)) {
  const kaps = kapsOf(k); if (!kaps.length || !b.punkter) continue;
  const andre = Object.entries(OB.KNOGLER).filter(([k2]) => k2 !== k);
  b.punkter.forEach((p, j) => {
    const d1 = andre.filter(([, x]) => !(x.punkter || []).some(q => overlapA(q, p))).map(([, x]) => x.n);
    if (d1.length >= 3) CARDS.push({ id: `bp:${k}:${j}`, kaps, q: `Hvilken knogle har <i class="la">${esc(p)}</i>?`, a: b.n, d: d1, x: `${p} sidder på ${b.n}.` });
    const d2 = andre.flatMap(([, x]) => x.punkter || []).filter(q => !b.punkter.some(z => overlapA(z, q)));
    if (d2.length >= 3) CARDS.push({ id: `bq:${k}:${j}`, kaps, q: `Hvilket af disse sidder på <i class="la">${esc(b.n)}</i>?`, a: p, d: [...new Set(d2)], x: `${p} sidder på ${b.n}.` });
  });
}
for (const [k, n] of Object.entries(OB.NERVER)) {
  const kaps = kapsOf('n:' + k); const use = kaps.length ? kaps : KAPS[0] ? [KAPS[0].id] : [];
  const all = Object.values(OB.NERVER).map(x => x.til).filter(v => v !== n.til);
  if (use.length) CARDS.push({ id: `n:${k}`, kaps: use, q: `Hvad innerverer <i class="la">${esc(n.n)}</i>?`, a: n.til, d: all, x: `${n.n} (${n.rod}) fra ${n.fra.toLowerCase()}. ${n.note}` });
}
// "Match" og "sæt i rækkefølge" giver ikke mening på et enkelt kort. De bliver til et almindeligt flervalgsspørgsmål.
function flervalg(kap, n, j, q) {
  const id = `q:${kap}-${n + 1}-${j}`, kaps = [kap], en = LANG === 'en';
  if (q.t === 'par') { const i = (n + j) % q.p.length, [l, r] = q.p[i]; return { id, kaps, q: en ? `What goes with <i class="la">${esc(l)}</i>?` : `Hvad hører sammen med <i class="la">${esc(l)}</i>?`, a: r, d: [...new Set(q.p.map(p => p[1]))].filter(x => x !== r), x: q.x }; }
  if (q.t === 'raek') { const i = (n + j) % (q.a.length - 1); return { id, kaps, q: `${esc(q.q)} ${en ? 'What comes right after' : 'Hvad kommer lige efter'} <i class="la">${esc(q.a[i])}</i>?`, a: q.a[i + 1], d: q.a.filter((_, z) => z !== i && z !== i + 1), x: q.x }; }
  return null;
}
for (const k of KAPS) LES(k.id).forEach((l, n) => l.quiz.forEach((q, j) => q.fig || CARDS.push(flervalg(k.id, n, j, q) || { id: `q:${k.id}-${n + 1}-${j}`, kaps: [k.id], q: esc(q.q), a: q.a[q.r], d: q.a.filter((_, x) => x !== q.r), x: q.x })));
const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
if (REN) import('./dybdekort.js?v=2').then(m => m.dybdeKort(CARDS, CARD)).catch(() => {});
const INT = [0, 1, 2, 4, 8, 16];
const inScope = (c, sc) => sc === 'alt' ? c.kaps.includes('egne') || c.kaps.some(id => mitKap(KAP[id])) : c.kaps.includes(sc);
// Egne kort: brugerens egne spørgsmål og svar. Gemmes i S.mine og følger med profilen. Øves som vendekort, man selv bedømmer.
// AI-kort kan være quiz (t: 'quiz', d: forkerte svar), Find i 3D (t: '3d', m3: muskel) og have en planche fra Origo (pl).
const myCards = () => (S.mine || []).map(m => m.t === 'quiz' && (m.d || []).length >= 3
  ? { id: m.id, kaps: ['egne'], q: esc(m.q), a: m.a, d: m.d, x: m.x || '', emne: m.e || '', pl: m.pl, mine: true }
  : { id: m.id, kaps: ['egne'], q: m.t === '3d' ? `Hvor sidder <i class="la">${esc(m.q)}</i>? Peg på den, og vend kortet.` : esc(m.q), a: m.a, x: m.x || '', emne: m.e || '', self: true, pl: m.pl, m3: m.m3 });
// Begreber fra en forelæsning (fx "M. supraspinatus") kobles til Origos egne muskler, nerver, plancher og 3D.
const normNavn = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, ' ').replace(/^\s*(mm?|musculus|musculi|nn?|nervus|nervi)\.?\s+/, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
let NAVNEREG = null;
function findBegreb(term) {
  NAVNEREG ||= [...Object.entries(OB.MUSKLER).map(([k, m]) => [normNavn(m.n), { m: k }]), ...Object.entries(OB.NERVER).map(([k, n]) => [normNavn(n.n), { n: k }])].filter(([n]) => n);
  const t = normNavn(term); if (t.length < 3) return null;
  return (NAVNEREG.find(([n]) => n === t) || NAVNEREG.find(([n]) => n.startsWith(t + ' ') || t.startsWith(n + ' ')) || [])[1] || null;
}
const has3d = k => KAPS.some(K => K.r3d && K.r3d.includes(k));
const planteFor = k => Object.entries(OB.PL_M || {}).find(([id, ms]) => ms.includes(k) && OB.PLANCHER[id])?.[0];
async function vis3d(el, k) {
  const K = KAP[kapsOf(k).filter(c => KAP[c].r3d && KAP[c].r3d.includes(k)).at(-1)] || KAPS.find(K => K.r3d && K.r3d.includes(k)); if (!K) return;
  const v = await mount(el, { rotate: true, both: K.both, vis: K.r3d, fokus: [k], view: (K.front || []).includes(k) ? 'front' : 'back', name: k => N(nameOf(k)) });
  v?.select(k, true);
}
const kortBil = c => c.pl && OB.PLANCHER[c.pl] ? `<button class="kortbil" type="button" data-pl="${c.pl}" aria-label="Vis planchen i fuld størrelse"><img src="${src(c.pl)}" alt="${esc(OB.PLANCHER[c.pl].t)}" loading="lazy"><span>${esc(OB.PLANCHER[c.pl].t)}</span></button>` : '';
const svag = c => { const st = S.stats[c.id] || { r: 0, w: 0 }; return (c.fejl ? 1 : 0) + (st.w + 1) / (st.r + st.w + 2) - (S.cards[c.id]?.box || 0) * .05; };
function dueList(sc = S.scope) {
  const t = dayStr(), pool = CARDS.concat(myCards(), fejlKort()).filter(c => inScope(c, sc));
  const due = pool.filter(c => S.cards[c.id] && S.cards[c.id].due <= t);
  const fresh = pool.filter(c => !S.cards[c.id]);
  // Svage steder først: kort, du ofte svarer forkert på, og dine fejl fra lektioner, kommer øverst.
  // Nye kort kommer fra det, du har læst. Er du helt ny, starter vi med noget, alle kan være med på, og ikke tilfældige kort fra hele appen.
  let nye = fresh;
  if (sc === 'alt') {
    const laest = KAPS.filter(k => mitKap(k) && lessonDone(k.id)).map(k => k.id), start = laest.length ? laest : ['patientcases', 'akut', 'vitale'];
    const a = fresh.filter(c => c.mine || c.id.startsWith('e:') || c.kaps.some(k => start.includes(k))); if (a.length >= 5) nye = a;
  }
  return shuf(due).sort((a, b) => svag(b) - svag(a)).concat(shuf(nye).slice(0, 8)).slice(0, 15);
}
// Spørgsmål, du har svaret forkert på i en lektion eller hos tutoren, kommer ind i repetitionen.
const fejlKort = () => Object.entries(S.fejl).map(([id, f]) => ({ id, kaps: KAP[f.k] ? [f.k] : ['egne'], q: esc(f.q), a: f.a, d: f.d, x: f.x || '', fejl: true }));
function noteFejl(id, f) {
  const k = Object.keys(S.fejl); if (!S.fejl[id] && k.length >= 300) delete S.fejl[k[0]];
  S.fejl[id] = { k: f.k, q: String(f.q).slice(0, 300), a: String(f.a).slice(0, 200), d: f.d.slice(0, 3).map(x => String(x).slice(0, 200)), x: String(f.x || '').slice(0, 300) };
  grade(id, false, 1); save();
}
function grade(id, ok, nt) {
  if (!nt) TRACK(ok ? 'quiz_ok' : 'quiz_fejl', (CARD[id] && CARD[id].kaps && CARD[id].kaps[0]) || '');
  const t = dayStr(), c = S.cards[id] || { box: 0 };
  c.box = ok ? Math.min(c.box + 1, 5) : 1; c.due = ok ? addDays(t, INT[c.box]) : t; S.cards[id] = c;
  const st = S.stats[id] || { r: 0, w: 0 }; ok ? st.r++ : st.w++; st.t = t; S.stats[id] = st;
}
const opts4 = (a, d) => shuf([a, ...shuf(d).slice(0, 3)]);

// ---------- lightbox ----------
const lb = $('#lb');
// Lightbox: viser én planche ad gangen og kan bladre i den række, den blev åbnet fra (pile, knapper eller swipe).
const LB = { list: [], i: 0 };
function openPlate(id, list) {
  if (!OB.PLANCHER[id]) return;
  if (!list) list = [...new Set($$('[data-pl]').map(b => b.dataset.pl))];
  list = list.filter(x => OB.PLANCHER[x]); if (!list.includes(id)) list = [id];
  LB.list = list; LB.i = list.indexOf(id); const was = lb.hidden; showPlate(); lb.hidden = false; zStart(); if (was) $('#lbX').focus();
}
// Mærkede illustrationer: prikker med navne oven på billedet. 'Skjul navne' = test dig selv (tryk på en prik for at se svaret).
let lbHide = false;
function lbPins(p) {
  const s = $('#lbS'); s.querySelectorAll('.pins').forEach(e => e.remove());
  const bar = $('#lbL'); bar.hidden = !p.lab; if (!p.lab) return;
  bar.textContent = lbHide ? 'Vis navne' : 'Skjul navne';
  const ov = document.createElement('div'); ov.className = 'pins'; if (lbHide) ov.classList.add('hide');
  ov.innerHTML = p.lab.map((l, i) => `<button type="button" class="pin${l[0] > 55 ? ' fl' : ''}" data-i="${i}" style="left:${l[0]}%;top:${l[1]}%" aria-label="${esc(l[2])}"><b>${i + 1}</b><span>${esc(l[2])}<em>${esc(l[3])}</em></span></button>`).join('');
  ov.onclick = e => { const b = e.target.closest('.pin'); if (b) b.classList.toggle('open'); };
  $('#lbZ').appendChild(ov);
  $('#lbC').insertAdjacentHTML('beforeend', lbHide ? `<div class="lbleg">Tryk på en prik for at se navnet. Tryk på Vis navne for at få dem alle frem igen.</div>` : `<ol class="lbleg">${p.lab.map(l => `<li>${esc(l[2])} <em>${esc(l[3])}</em></li>`).join('')}</ol>`);
}
// Zoom: starter med hele billedet. Knib, hjul, dobbelttryk eller +/− zoomer; træk flytter.
const Z = { k: 1, x: 0, y: 0, w: 0, h: 0 }, ZMAX = 6;
function zApply() {
  const s = $('#lbS'), sw = s.clientWidth, sh = s.clientHeight, W = Z.w * Z.k, H = Z.h * Z.k;
  Z.x = W <= sw ? (sw - W) / 2 : Math.min(0, Math.max(sw - W, Z.x));
  Z.y = H <= sh ? (sh - H) / 2 : Math.min(0, Math.max(sh - H, Z.y));
  const z = $('#lbZ'); z.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.k})`; z.style.setProperty('--k', Z.k);
  lb.classList.toggle('z', Z.k > 1.02);
}
function zFit() {
  const s = $('#lbS'), img = $('#lbI'), sw = s.clientWidth, sh = s.clientHeight, nw = img.naturalWidth, nh = img.naturalHeight;
  if (!sw || !sh || !nw) return;
  const f = Math.min(sw / nw, sh / nh); Z.w = nw * f; Z.h = nh * f; Z.k = 1;
  const z = $('#lbZ'); z.style.width = Z.w + 'px'; z.style.height = Z.h + 'px'; zApply();
}
// Tegninger med tekst åbner i dobbelt størrelse på en telefon, så teksten kan læses med det samme. 'Hele' viser hele billedet.
function zStart() {
  zFit(); const tlf = innerWidth < 560 && innerHeight > innerWidth && /\.svg(\?|$)/.test($('#lbI').src) && Z.w > 0;
  if (tlf) { Z.k = 2; Z.x = 0; Z.y = 0; zApply(); }
  $('#lbH').textContent = (tlf ? 'Træk for at se resten' : 'Knib for at zoome');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-forst]'); if (b) openPlate(b.dataset.forst, [b.dataset.forst]); });
function zAt(k2, cx, cy) {
  k2 = Math.min(ZMAX, Math.max(1, k2)); const r = k2 / Z.k;
  Z.x = cx - (cx - Z.x) * r; Z.y = cy - (cy - Z.y) * r; Z.k = k2; zApply();
}
const zMid = () => { const s = $('#lbS'); return [s.clientWidth / 2, s.clientHeight / 2]; };
function showPlate() {
  const id = LB.list[LB.i], p = OB.PLANCHER[id], n = LB.list.length;
  $('#lbT').textContent = p.t; $('#lbC').textContent = p.d + ' ' + kilde(id);
  $('#lbI').src = src(id); $('#lbI').alt = p.t; $('#lbI').classList.toggle('sv', !!p.sv); lb.classList.remove('z'); $('#lbH').hidden = false; Z.w = 0;
  lbPins(p);
  { const im = $('#lbI'); if (im.complete && im.naturalWidth) zStart(); else im.onload = zStart; }
  $('#lbN').textContent = n > 1 ? `${LB.i + 1} af ${n}` : '';
  $('#lbP').hidden = $('#lbF').hidden = n < 2; $('#lbP').disabled = LB.i === 0; $('#lbF').disabled = LB.i === n - 1;
}
const bladr = d => { const j = LB.i + d; if (j < 0 || j >= LB.list.length) return; LB.i = j; showPlate(); };
$('#lbP').onclick = () => bladr(-1); $('#lbF').onclick = () => bladr(1);
// Swipe til siden på telefon og tablet. Ikke når billedet er zoomet, så man kan panorere.
function swipe(el, fn) {
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } else x0 = null; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) fn(dx < 0 ? 1 : -1, e);
  }, { passive: true });
}
swipe($('#lbS'), d => { if (!lb.classList.contains('z')) bladr(d); });
$('#lbX').onclick = () => { lb.hidden = true; };
$('#lbL').onclick = () => { lbHide = !lbHide; showPlate(); };
{
  const s = $('#lbS'), pt = new Map(); let d0 = 0, k0 = 1, last = 0, moved = false;
  const rel = e => { const r = s.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  s.addEventListener('pointerdown', e => {
    if (e.target.closest('.pin,.lbzm')) return;
    s.setPointerCapture(e.pointerId); pt.set(e.pointerId, rel(e)); moved = false;
    if (pt.size === 2) { const [a, b] = [...pt.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); k0 = Z.k; }
  });
  s.addEventListener('pointermove', e => {
    if (!pt.has(e.pointerId)) return; const p0 = pt.get(e.pointerId), p1 = rel(e); pt.set(e.pointerId, p1);
    if (pt.size === 2) {
      const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) zAt(k0 * d / d0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); moved = true;
    } else if (Z.k > 1.02) { Z.x += p1[0] - p0[0]; Z.y += p1[1] - p0[1]; moved = true; zApply(); }
  });
  const up = e => {
    if (!pt.has(e.pointerId)) return; const p = pt.get(e.pointerId), was = pt.size; pt.delete(e.pointerId);
    if (was === 1 && !moved) { const n = Date.now(); if (n - last < 320) { Z.k > 1.02 ? zFit() : zAt(2.5, p[0], p[1]); last = 0; } else last = n; }
  };
  s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  s.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = rel(e); zAt(Z.k * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0025)), x, y); }, { passive: false });
  $('#lbZp').onclick = () => { const [x, y] = zMid(); zAt(Z.k * 1.6, x, y); };
  $('#lbZm').onclick = () => { const [x, y] = zMid(); zAt(Z.k / 1.6, x, y); };
  $('#lbZ0').onclick = () => { zFit(); $('#lbH').textContent = 'Knib for at zoome'; };
  let zb = innerWidth; addEventListener('resize', () => { if (lb.hidden) return; if (innerWidth !== zb) zFit(); else zApply(); zb = innerWidth; });
}
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lb.hidden = true;
  if (e.key === '+' || e.key === '=') $('#lbZp').click();
  if (e.key === '-') $('#lbZm').click();
  if (e.key === '0') zFit();
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); bladr(e.key === 'ArrowLeft' ? -1 : 1); }
});

// ---------- visninger ----------
// Kapitler med eget forsidebillede i img/cover. De andre viser første planche.
const COVER = new Set('akut albue bevaegelser billeddiag biokemi biomekanik blodimmun cellebiologi ernaering etikjura evidens farmakologi fod folkesundhed fordoejelse forflytning fysiologi genetik haemostase hofte hygiejne kemi klinfys knogler kredslob labteknik mikrobiologi nervesystem nuklear nyrehormon oevelser patologi psykologi ryg skulder snitanatomi straaling vitale'.split(' '));
const COVERF = { radpraksis: 'dosis', ergopraksis: 'samtale', sygeplejeproces: 'lommekort', sygecases: 'svar', sosupraksis: 'koekken', sosudelegation: 'medregn', livetsafslutning: 'samtale', icf: 'hjemmet', vaevheling: 'skader', skadesundersoegelse: 'test', armrum: 'anatomi', kroprum: 'snit', anamnese: 'samtale', thoraxbilleder: 'roentgen', cellelivdod: 'celler', sygdomsforloeb: 'undersoeg', opsporing: 'anderledes', hjaelpemidler: 'forflyt', vaevgreb: 'greb', klinundersoegelse: 'undersoeg', testpraksis: 'test', sygeplejepraksis: 'seng', aktivitetsanalyse: 'koekken', ergohaand: 'haand', ergonomi: 'skrivebord', patientcases: 'ring', undervisning: 'samtale', traeningslaere: 'program', idraetspraksis: 'stopur', holdtraening: 'eksamen', journalfoering: 'svar', sygeplejepraksis2: 'blod' };
// "Mere i Origo" på forsiden: mundtlig anatomi kun til fag med anatomi som kernestof, synopsis kun til fag med holdtræning. Uden valgt studie vises begge.
const KERNEFAG = () => S.udd && S.udd !== 'andre' && OB.KERNE?.[S.udd];
const ANATFAG = () => !KERNEFAG() || ['fys', 'erg', 'idr', 'med', 'rad'].includes(S.udd);
const kapCard = k => {
  if (!k.klar || !KAP[k.id]) return `<div class="kap off"><span class="nr">${k.nr}</span><b>${esc(k.titel)}</b><span class="bar"><i style="width:0"></i></span><small>Bygges om til det nye format</small></div>`;
  const n = lessonDone(k.id), L = LES(k.id), pl = k.id === 'tunge' ? 'sp-rotatorcuff-bag' : (L[0] && L[0].plancher || [])[0];
  const cf = COVERF[k.id], igang = n > 0 || viden(k.id) > 0;
  return `<a class="kap on${igang ? ' igang' : ''}" href="#${k.id}">${COVER.has(k.id) || cf || pl ? `<img class="th${!COVER.has(k.id) && cf ? ' tf' : ''}" src="${COVER.has(k.id) ? `img/cover/${k.id}.svg` : cf ? `img/fl-${cf}.svg` : src(pl)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="nr">${k.nr}</span><b>${esc(k.titel)}</b>${igang ? `<span class="bar"><i style="width:${viden(k.id)}%"></i></span>` : ''}<small>${igang ? `${n} af ${L.length} lektioner` : `${L.length} lektioner`}</small><span class="mst"${igang ? '' : ' hidden'}><b>${viden(k.id)} %</b> mestret${(() => { const g = L.filter((_, i) => medalje(`${k.id}-${i + 1}`) === 'guld').length; return g ? ` <span class="mg">${medSvg('guld', 14)}${g}</span>` : ''; })()}</span></a>`;
};
// Links inde i appen: kun til lektioner, der hører til ens eget studie.
const mitLek = h => { const r = parseLesson(h); return r && mitKap(KAP[r[0]]) ? r : null; };
function parseLesson(h) { const m = /^([a-z]+\d?)-(\d+)$/.exec(h || ''); return m && kapSyn(KAP[m[1]]) && LES(m[1])[+m[2] - 1] ? [m[1], +m[2] - 1] : null; }

// ---------- studiegrupper ----------
const GCTX = () => ({ stof: () => stofTabs('grupper'), app, S, save, route, toast, dialog, newId, nId, OB, KAPS, KAP, kapSyn: mitKap, streak, touch, filMeta, filTekst, filTilfoej, sb: () => CLOUD.sb, user: () => CLOUD.user, login: () => konto('ind') });
// ---------- ugens dyst ----------
const DYSTCTX = () => ({ app, S, OB, save, toast, touch, shuf, plain, esc, dayStr, track: TRACK, en: LANG === 'en', sb: () => CLOUD.sb, user: () => CLOUD.user, login: () => konto('ind') });
// ---------- overblik ----------
function overblik() {
  const t = dayStr(), vis = KAPS.filter(mitKap);
  const kort = CARDS.concat(myCards(), fejlKort()), forKap = id => kort.filter(c => c.kaps.includes(id));
  const rows = vis.map(k => {
    const L = LES(k.id), n = lessonDone(k.id), cs = forKap(k.id);
    const qb = L.reduce((s, _, i) => s + (S.quiz[`${k.id}-${i + 1}`]?.best || 0), 0), qo = L.reduce((s, _, i) => s + (S.quiz[`${k.id}-${i + 1}`]?.of || 0), 0);
    let r = 0, w = 0; cs.forEach(c => { const s = S.stats[c.id]; if (s) { r += s.r; w += s.w; } });
    const sat = cs.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length, due = cs.filter(c => S.cards[c.id] && S.cards[c.id].due <= t).length;
    const tal = qo + r + w, rigtig = tal ? (qb + r) / tal : null;
    return { k, L, n, qb, qo, sat, tot: cs.length, due, tal, rigtig };
  });
  const dueAlle = dueList('alt').length, fejlN = Object.keys(S.fejl).length;
  const med = rows.filter(x => x.tal >= 4 && x.rigtig !== null).sort((a, b) => b.rigtig - a.rigtig);
  const staerke = med.filter(x => x.rigtig >= .75).slice(0, 2), svage = [...med].reverse().filter(x => x.rigtig < .75).slice(0, 3);
  const ulaest = rows.find(x => x.n < x.L.length), nyL = ulaest ? ulaest.k.id + '-' + (ulaest.n + 1) : '';
  const skridt = [];
  if (dueAlle) skridt.push(['#oev', `Repeter ${dueAlle} kort`, 'Kort, der er klar til gentagelse i dag, og dine fejl fra lektioner.']);
  if (svage[0]) skridt.push(['#' + svage[0].k.id, `Øv ${svage[0].k.titel}`, `Din svageste del lige nu (${Math.round(svage[0].rigtig * 100)} % rigtige).`]);
  if (ulaest) skridt.push(['#' + nyL, `Læs ${ulaest.L[Math.min(ulaest.n, ulaest.L.length - 1)].titel}`, `Næste lektion, du ikke har gennemført, i ${ulaest.k.titel}.`]);
  if (!skridt.length) skridt.push(['#tutor', 'Spørg tutoren', 'Du er ajour. Træn eksamensspørgsmål eller stil et spørgsmål.']);
  const bar = v => `<span class="ebar"><i style="width:${Math.round(v * 100)}%"></i></span>`;
  const days = S.eksamen ? Math.ceil((new Date(S.eksamen + 'T12:00:00') - new Date(t + 'T12:00:00')) / 864e5) : null;
  app.innerHTML = `<div class="ovb"><div class="kick">Mit overblik</div><h1>Dit overblik</h1>
    <p class="lead">${S.maal ? `Dit mål: <b>${esc(S.maal)}</b>. ` : ''}${days !== null && days >= 0 ? `${days} dage til eksamen. ` : ''}Her ser du, hvad du har gennemgået, hvad der sidder, og hvad du bør gøre næste gang.</p>
    <h2>Næste skridt</h2><div class="ovstep">${skridt.slice(0, 3).map(([h, t2, d]) => `<a class="card ovs" href="${h}"><b>${esc(t2)}</b><span class="mut small">${esc(d)}</span></a>`).join('')}</div>
    <div class="ovtal"><div class="stat"><b>${dueAlle}</b><span>kort til repetition</span></div><div class="stat"><b>${fejlN}</b><span>fejl, du øver igen</span></div><div class="stat"><b>${rows.reduce((s, x) => s + x.n, 0)}/${rows.reduce((s, x) => s + x.L.length, 0)}</b><span>lektioner gennemført</span></div></div>
    <h2>Styrker og svagheder</h2>${med.length ? `<div class="ovsv"><div><h3>Det sidder</h3>${staerke.length ? staerke.map(x => `<p>${esc(x.k.titel)} <span class="mut">${Math.round(x.rigtig * 100)} %</span></p>`).join('') : '<p class="mut">Ingen endnu. Du kommer her, når du har mindst 75 % rigtige.</p>'}</div><div><h3>Det skal øves</h3>${svage.length ? svage.map(x => `<p>${esc(x.k.titel)} <span class="mut">${Math.round(x.rigtig * 100)} %</span></p>`).join('') : '<p class="mut">Intet område under 75 %.</p>'}</div></div>` : '<p class="mut">Svar på quizzer og kort, så viser jeg her, hvor du er stærk, og hvor du skal øve mere. Der skal mindst fire svar til pr. kapitel.</p>'}
    <h2>Kapitler</h2><div class="ovtab">${rows.map(x => `<a class="ovrow card" href="#${x.k.id}"><b>${esc(x.k.titel)}</b>${bar(x.n / x.L.length)}<span class="mut small">${x.n} af ${x.L.length} lektioner · ${x.sat} af ${x.tot} kort sidder${x.due ? ` · ${x.due} til repetition` : ''}${x.rigtig !== null ? ` · ${Math.round(x.rigtig * 100)} % rigtige` : ''}</span></a>`).join('')}</div></div>`;
}

// Rundtur ved første besøg: tre korte trin.
function tur(i = 0) {
  const T = [
    ['Velkommen til Origo Study', 'Lær anatomi og fysiologi med korte lektioner, huskekort og quizzer. Appen husker, hvad du kan, og minder dig om det, du er ved at glemme.'],
    ['Se kroppen', 'Tryk på et af ikonerne på forsiden, fx hjertet. Tryk så på de grønne prikker for at se, hvad delene hedder. Med Skjul navne kan du teste dig selv.'],
    ['Slå op og se i 3D', 'Under Opslag finder du muskler, nerver og knogler. Mange kan drejes og zoomes i 3D, og alle billeder har kreditering.']
  ];
  const [t, d] = T[i], sidste = i === T.length - 1;
  dialog(`<h2>${t}</h2><p>${d}</p><p class="mut">${i + 1} af ${T.length}</p><div class="row"><button class="btn" data-x id="turX">${sidste ? 'Luk' : 'Spring over'}</button>${sidste ? '' : '<button class="btn acc" id="turN">Næste</button>'}</div>`);
  S.tur = 1; save();
  const n = $('#turN'); if (n) n.onclick = () => tur(i + 1);
}
const uddNavn = () => S.udd === 'andre' && S.uddAndet ? S.uddAndet : (UDD.find(u => u[0] === S.udd) || [0, ''])[1];
const uddChips = () => `<div class="sembar" role="group" aria-label="Uddannelse">${UDD.map(([k, t]) => `<button type="button" class="chip semc${S.udd === k ? ' on' : ''}" data-vu="${k}" aria-pressed="${S.udd === k}">${t}</button>`).join('')}</div>`;
const sprogChips = () => `<div class="sembar" role="group" aria-label="Sprog"><span class="mut">Sprog · Language</span>${SPROG.map(([k, n]) => `<button type="button" class="chip semc${k === LANG ? ' on' : ''}" data-sprog="${k}" aria-pressed="${k === LANG}" data-no-t>${n}</button>`).join('')}</div>`;
const sprogWire = root => root.querySelectorAll('[data-sprog]').forEach(b => b.onclick = () => { if (b.dataset.sprog !== LANG) saetSprog(b.dataset.sprog); });
const studieKort = () => `<section class="card studiek" aria-labelledby="sk"><h2 id="sk">Hvad læser du?</h2><p class="mut">Så ser du det, der hører til dit studie. Du kan altid skifte.</p>${uddChips()}</section>`;
function vaelgStudie(k) { if (S.udd !== k) { if (!S.dagens.ok) S.dagens.d = ''; S.plan = null; S.planD = null; } S.udd = k; SIDX = null; EIDX = null; save(); route(); }
function studieDialog(velkomst) {
  const { d, close } = dialog(`<div class="eyebrow">${velkomst ? 'Velkommen til Origo Study' : 'Din uddannelse'}</div><h2>Hvad læser du?</h2>
    ${velkomst ? sprogChips() : ''}<p class="mut">${velkomst ? 'Vælg dit studie, så får du din første patient. Det tager to minutter.' : 'Så ser du det, der hører til dit studie. Du kan altid skifte.'}</p>${uddChips()}
    <div class="accr"><button class="btn" data-spring>${velkomst ? 'Spring over' : 'Luk'}</button></div>`, 'velk');
  const set = () => { try { localStorage.setItem('origo-velkommen', '1'); } catch (e) { } };
  sprogWire(d);
  d.querySelectorAll('[data-vu]').forEach(b => b.onclick = () => { set(); close(); vaelgStudie(b.dataset.vu); if (velkomst && DAG() && !Object.keys(S.done).length && ['', '#', '#hjem'].includes(location.hash)) location.hash = '#dagens'; });
  d.querySelector('[data-spring]').onclick = () => { set(); close(); if (velkomst && !S.udd) vaelgStudie('andre'); };
}
// Forsiden viser kun det kapitel, man er i gang med, og de næste tre. Resten ligger under Lær.
function kapVis() { const [k] = parseLesson(S.sidst) || [''], G = ((OB.FORSIDE || {})[S.udd] || []).map(x => x[0]), l = kapListe().filter(x => x.id === k || !G.includes(x.id)); if (l.length <= 4) return l; // genvejene står allerede højere oppe
  const i = Math.max(0, l.findIndex(x => x.id === k)); return l.slice(i, i + 4).concat(l.slice(0, Math.max(0, i + 4 - l.length))).slice(0, 4); }
// Slides og lektioner: finder lektioner, der handler om det samme som et slide, og omvendt (søgning på ord, uden AI).
let RIX = null, RNOEGLE = '';
function relIx() {
  const fm = filMeta(), n = fm.map(f => f.id + ':' + f.antal).join(',') + '|' + S.udd + KAPS.filter(mitKap).length;
  if (!RIX || n !== RNOEGLE) { RIX = byggIndeks({ OB, S, visKap: mitKap, noteHref: () => '#noter', filer: fm }); RNOEGLE = n; }
  return RIX;
}
function relLek(tekst) {
  if (!tekst || !tekst.trim()) return [];
  const res = soeg(relIx(), tekst, { max: 10 }), lek = res.hits.filter(h => h.p.kilde === 'lek' && !h.p.qz);
  if (!lek.length || sikkerhed({ q: res.q, hits: lek, mangler: res.mangler }) === 'ingen') return [];
  const set = new Set(); return lek.filter((h, i) => (i === 0 || h.idfDæk >= .5) && !set.has(h.p.href) && set.add(h.p.href)).slice(0, 2).map(h => { const pl = parseLesson((/^#?([a-z]+-\d+)/.exec(h.p.href) || [])[1]); return { titel: pl ? LES(pl[0])[pl[1]].titel : h.p.titel, href: h.p.href }; });
}
function relSlides(l) {
  if (!filMeta().length) return [];
  for (const q of [l.titel, l.titel + ' ' + l.intro]) {
    const res = soeg(relIx(), q, { kap: 'filer', max: 3 });
    if (res.hits.length && sikkerhed({ q: res.q, hits: res.hits, mangler: res.mangler }) !== 'ingen') return res.hits.filter((h, i) => i === 0 || h.idfDæk >= .5).slice(0, 3).map(h => ({ titel: h.p.sted || h.p.titel, href: h.p.href }));
  }
  return [];
}
const filNy = () => filMeta().find(f => !f.bil && f.antal > 1 && !(S.filKort && S.filKort[f.id]) && Date.now() - f.u < 14 * 864e5);
// Dagens plan: op til tre skridt (repetition, næste lektion, dit svageste kapitel), som kan krydses af i dag.
const dag7 = d => (new Date(dayStr() + 'T12:00:00') - new Date(d + 'T12:00:00')) / 864e5 <= 7;
function planKort(kap, li, due, days, top) {
  const t = dayStr(), L = LES(kap);
  const svar = Object.entries(S.stats).filter(([id, x]) => CARD[id] && x.t === t);
  const dueNu = CARDS.concat(myCards(), fejlKort()).filter(c => inScope(c, 'alt') && S.cards[c.id] && S.cards[c.id].due <= t).length;
  let nl = li; for (let i = li; i < L.length; i++) { if (!S.done[`${kap}-${i + 1}`]) { nl = i; break; } }
  const les = L[nl] || L[li];
  const sv = {};
  Object.entries(S.stats).forEach(([id, x]) => { const k = CARD[id]?.kaps?.[0]; if (!k || !KAP[k] || !mitKap(KAP[k])) return; const a = sv[k] ||= { r: 0, w: 0 }; a.r += x.r; a.w += x.w; });
  const svag = Object.entries(sv).filter(([, a]) => a.r + a.w >= 4 && a.w / (a.r + a.w) >= .3).sort((a, b) => b[1].w / (b[1].r + b[1].w) - a[1].w / (a[1].r + a[1].w))[0];
  const skridt = [];
  if (due && (!DAG() || dagKlar())) skridt.push({ pt: 'plan_rep', ikon: '↻', titel: dueNu ? 'Repetition' : 'Første kort', tekst: dueNu ? `Klar til gentagelse: ${dueNu}` : `${due} nye kort at prøve`, min: Math.max(1, Math.round(due * 0.4)), href: '#oev', id: 'goRep', ok: dueNu === 0 && svar.length > 0 });
  const nyF = filNy(); if (nyF) skridt.push({ pt: 'plan_slides', ikon: '⧉', titel: 'Dine slides', tekst: `${nyF.navn}: lav kort`, min: 3, href: `#filer/${nyF.id}`, ok: false });
  if (les && !(S.midt?.id && dag7(S.midt.d) && S.midt.id === `${kap}-${nl + 1}`)) skridt.push({ pt: 'plan_lektion', ikon: '▤', titel: 'Næste lektion', tekst: `${les.nr}. ${les.titel}`, min: les.min || Math.round(4 + (les.quiz || []).length * .5), href: `#${kap}-${nl + 1}/kort`, ok: !!S.done[`${kap}-${nl + 1}`] });
  if (svag) skridt.push({ pt: 'plan_svag', ikon: '◎', titel: 'Det der driller', tekst: `${KAP[svag[0]].titel}: ${Math.round(svag[1].w / (svag[1].r + svag[1].w) * 100)} % forkerte`, min: 5, href: '#oev', scope: svag[0], ok: svar.some(([id]) => CARD[id].kaps[0] === svag[0] && S.stats[id].w === 0) && svar.filter(([id]) => CARD[id].kaps[0] === svag[0]).length >= 5 });
  const klar = skridt.filter(x => x.ok).length, min = skridt.filter(x => !x.ok).reduce((a, x) => a + x.min, 0);
  if (!skridt.length) return '';
  const hoved = klar === skridt.length ? 'Du er færdig for i dag' : DAG() ? 'Har du mere tid?' : `Til i dag · ca. ${min} min`;
  const ex = days !== null && days >= 0 ? ` · ${days} ${days === 1 ? 'dag' : 'dage'} til eksamen` : '';
  return `<section class="card plan" aria-labelledby="plh"><div class="plk"><span class="eyebrow">Din plan${ex}</span><h2 id="plh">${hoved}</h2></div>
    <ol class="plsk">${skridt.map(x => `<li class="${x.ok ? 'ok' : ''}"><a href="${x.href}"${x.id ? ` id="${x.id}"` : ''}${x.scope ? ` data-scope="${x.scope}"` : ''} data-pt="${x.pt}"><span class="pli" aria-hidden="true">${x.ok ? '✓' : x.ikon}</span><span class="plt"><b>${x.titel}</b><span>${esc(x.tekst)}</span></span><span class="plm">${x.ok ? 'Klaret' : x.min + ' min'}</span></a></li>`).join('')}</ol></section>`;
}
// Sender en besked til samme tabel som feedback-knappen.
async function sendBesked(type, tekst, side) {
  const cfg = window.OVB_CONFIG || {};
  try { const r = await fetch(cfg.supabaseUrl + '/rest/v1/beta_besked', { method: 'POST', headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ type, tekst: tekst.slice(0, 2000), side: side.slice(0, 200), enhed: enhed(), email: null }) }); return r.ok; } catch (e) { return false; }
}
// ---------- lommekort til praktikken ----------
const LOMME = () => OB.LOMME ? OB.LOMME[LANG === 'en' ? 1 : 0] : [];
const lommeMine = () => LOMME().filter(k => !S.udd || S.udd === 'andre' ? k.fag === 'alle' : k.fag !== 'alle' && k.fag.includes(S.udd)).concat(!S.udd || S.udd === 'andre' ? [] : LOMME().filter(k => k.fag === 'alle'));
const lommeRaekke = k => { const b = (OB.LOMMEB || {})[k.id]; return `<a class="lom lomr" href="#lommekort/${k.id}">${b ? `<img class="lombi" src="img/fl-${b}.svg" alt="" width="84" height="64" loading="lazy">` : ''}<b>${esc(k.titel)}</b><span>${esc(k.naar)}</span></a>`; };
function lommekort(id) {
  const k = LOMME().find(x => x.id === id);
  if (!k) {
    const m = lommeMine(), r = LOMME().filter(x => !m.includes(x));
    app.innerHTML = `<div class="kick">Til praktikken</div><h1>Lommekort</h1><p class="lead" style="margin-bottom:20px">Korte tjeklister, du kan kigge på, lige før du skal bruge dem. De virker også uden net.</p>
      <div class="lomg">${m.map(lommeRaekke).join('')}</div>${r.length && !FAGN[S.udd] ? `<h2 class="lagh" style="margin-top:28px">Fra andre fag</h2><div class="lomg">${r.map(lommeRaekke).join('')}</div>` : ''}`;
    return;
  }
  oevetNu(); TRACK('lektion_start', 'lommekort'); const [lk, ln] = mitLek(k.lek) || [];
  app.innerHTML = `<article class="lomk"><a class="lomb" href="#lommekort">← Alle lommekort</a><h1>${esc(k.titel)}</h1><p class="lead">${esc(k.naar)}</p>
    <div class="lomt" role="group" aria-label="Tjekliste">${k.trin.map(t => `<button type="button" aria-pressed="false"><i aria-hidden="true"></i><span><b>${esc(t[0])}</b><span>${esc(t[1])}</span></span></button>`).join('')}</div>
    <div class="lomn"><b>Husk</b><p>${esc(k.husk)}</p></div>
    ${k.pl && OB.PLANCHER[k.pl] ? `<button type="button" class="lomp" data-pl="${k.pl}" aria-label="Vis planchen i fuld størrelse"><img src="${src(k.pl)}" alt="${esc(OB.PLANCHER[k.pl].t)}" loading="lazy"></button>` : ''}
    <div class="row"><button type="button" class="btn line" id="lomN">Start forfra</button>${lk ? `<a class="btn ghost" href="#${k.lek}">${LANG === 'en' ? 'Read more' : 'Læs mere'}: ${esc(LES(lk)[ln].titel)}</a>` : ''}</div>
    <p class="mut small">Det er en hjælp til at huske, ikke en instruks. Stedets retningslinjer gælder altid. Dine flueben gemmes ikke.</p><button class="kvmeld" id="lomF">Er der en fejl på kortet?</button></article>`;
  const L = app.querySelectorAll('.lomt button'); L.forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
  $('#lomN').onclick = () => { L.forEach(b => b.setAttribute('aria-pressed', 'false')); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  $('#lomF').onclick = () => feedback({ nr: 1, h: k.titel });
  app.querySelector('.lomp') && (app.querySelector('.lomp').onclick = () => openPlate(k.pl, [k.pl]));
}
// ---------- samtaletræning, fælles for alle studier ----------
const SAMT = () => { const L = OB.SAMTALER ? OB.SAMTALER[LANG === 'en' ? 1 : 0] : [], f = (OB.SAMFAG || {})[S.udd] || []; return [...f.map(i => L.find(x => x.id === i)).filter(Boolean), ...L.filter(x => !f.includes(x.id))]; };
const SAMD = () => { const i = LANG === 'en' ? 1 : 0; return { lyt: OB.LYT[i], laes: OB.LAESPERSON[i], set: OB.SETGAET[i], trappe: OB.TRAPPE[i], reak: OB.REAKTIONER[i] }; };
// Ansigt til en opdigtet person (OB.ANSIGT). type: dagens, samtale, program eller proeve.
const ansigt = (type, id, kl = '') => { const n = ((OB.ANSIGT || {})[type] || {})[id]; return n ? `<img class="ans ${kl}" src="img/a-${n}.svg" alt="" width="56" height="56" loading="lazy">` : ''; };
const SAMCTX = () => ({ ansigt, app, L: SAMT(), D: SAMD(), S, esc, shuf, src, touch, save, track: TRACK, meld: (nr, h) => feedback({ nr, h }), laes: lek => { const [k, n] = mitLek(lek) || []; return k ? `<a class="btn ghost" href="#${lek}">${LANG === 'en' ? 'Read more' : 'Læs mere'}: ${esc(LES(k)[n].titel)}</a>` : ''; } });
// ---------- eksamenstræning med cases ----------
const PRV = () => OB.PROEVE ? OB.PROEVE[LANG === 'en' ? 1 : 0] : [];
const FAGN = { fys: ['Fysioterapi', 'Physiotherapy'], syg: ['Sygepleje', 'Nursing'], sosu: ['SOSU', 'Care studies'], erg: ['Ergoterapi', 'Occupational therapy'], idr: ['Idræt', 'Sport science'], med: ['Medicin', 'Medicine'], rad: ['Radiografi', 'Radiography'], bio: ['Bioanalytik', 'Biomedical laboratory science'] };
const PRVCTX = () => ({ ...SAMCTX(), udd: laanFag(), L: PRV(), fag: f => (FAGN[f] || [f, f])[LANG === 'en' ? 1 : 0], anatomi: REN && ['fys', 'erg', 'idr', 'med', ''].includes(S.udd) });
// ---------- byg et program ----------
const PRG = () => OB.PROGRAM ? OB.PROGRAM[LANG === 'en' ? 1 : 0] : [];
const PRGCTX = () => ({ ...SAMCTX(), L: PRG() });
// ---------- planlæg ugen (idræt) ----------
const UGE = () => OB.UGEPLAN ? OB.UGEPLAN[LANG === 'en' ? 1 : 0] : [];
const UGECTX = () => ({ ...SAMCTX(), belast: mitLek('idraetspraksis-2') ? 'idraetspraksis-2' : 'traeningslaere-1', // kun idræt har kapitlet om belastning
  L: UGE(), P: OB.UGEPAS[LANG === 'en' ? 1 : 0], en: LANG === 'en' });
// ---------- byg et notat ----------
const NOT = () => OB.NOTAT ? OB.NOTAT[LANG === 'en' ? 1 : 0] : [];
const NOTCTX = () => ({ ...PRVCTX(), L: NOT() });
// ---------- følg patienten ----------
const FLG = () => OB.FOELG ? OB.FOELG[LANG === 'en' ? 1 : 0] : [];
const FLGCTX = () => ({ ...PRVCTX(), L: FLG() });
// ---------- kroppen i 3D ----------
const KRPCTX = () => ({ app, S, esc, fakta, shuf, touch, save, track: TRACK, en: LANG === 'en', navn: k => N(nameOf(k)), dansk: k => LANG === 'en' ? '' : OB.KNOGLER[k]?.da || window.BONE_NAMES?.[k]?.[1] || '', funktion: k => OB.MUSKLER[k]?.f || '',
  lektion: k => { for (const id of kapsOf(k)) { if (!mitKap(KAP[id])) continue; const i = LES(id).findIndex(l => (l.strukturer || []).includes(k) || (l.tredje && (l.tredje.fokus || []).includes(k))); if (i >= 0) return `${id}-${i + 1}`; } // ellers den lektion, der handler om området
    const har = id => KAP[id]?.r3d?.includes(k), l = OB.KNOGLER[k] || window.BONE_NAMES?.[k] ? 'skelet-4' : har('ryg') || /^x:.*(phragma|intercost)/i.test(k) ? 'muskler-1' : har('skulder') || har('albue') ? 'muskler-2' : har('hofte') || har('fod') ? 'muskler-3' : ''; return l && kapSyn(KAP[l.split('-')[0]]) ? l : ''; },
  quizFor: k => (KAPS.find(x => x.r3d && kapSyn3(x) && x.r3d.includes(k)) || {}).id || '',
  // Øvelser og hyppige skader, der handler om musklen: [{ t: navn, href, type }]
  hjaelp: id => { const h = OB.KROP.hjaelp && OB.KROP.hjaelp[id]; return h && kapSyn(KAP.hjaelpemidler) ? h : null; },
  kobl: k => { const h = OB.KROP.hang && OB.KROP.hang[k]; if (!h) return []; const U = [];
    if (kapSyn(KAP.oevelser)) h.oev.forEach(n => { const l = LES('oevelser')[n - 1]; if (l) U.push({ t: l.titel, href: `#oevelser-${n}`, type: 'oev' }); });
    h.ska.forEach(id => { const s = SKA().find(x => x.id === id); if (s) U.push({ t: s.navn, href: `#skader/${id}`, type: 'ska' }); }); return U; },
  titel: l => { const [a, b] = l.split('/'); return a === 'dagens' ? (DAG() || []).find(x => x.id === b)?.titel : UND().find(x => x.id === b)?.titel; } });
// ---------- find den på en makker ----------
const MAK = () => OB.KROP && OB.MAKKER || [];
const MAKCTX = () => ({ ...SAMCTX(), L: MAK(), OMR: OB.MAKKEROMR, en: LANG === 'en', navn: k => N(nameOf(k)), fakta, dayStr, toast });
const kropKort = () => OB.KROP ? `<a class="krokort" href="#kroppen"><img src="img/kroppen.webp" alt="" width="1320" height="840"><span><b>Se kroppen i 3D</b><span>Skræl musklerne af, lag for lag</span></span></a>` : '';
// ---------- medicinregning og undersøg en patient ----------
const MEDR = () => OB.MEDREGN || [], MEDFAG = ['syg', 'sosu', 'med', 'andre'];
const MEDCTX = () => ({ ...SAMCTX(), en: LANG === 'en', ansigtImg: n => `<img class="ans" src="img/a-${n}.svg" alt="" width="56" height="56" loading="lazy">` });
const UND = () => OB.UNDERSOEG ? OB.UNDERSOEG[LANG === 'en' ? 1 : 0] : [];
const LAB = () => OB.LABSVAR ? OB.LABSVAR[LANG === 'en' ? 1 : 0] : [];
const LABCTX = () => ({ ...SAMCTX(), L: LAB(), M: OB.LABMOENSTRE[LANG === 'en' ? 1 : 0], A: OB.LABAARSAG[LANG === 'en' ? 1 : 0], en: LANG === 'en', ansigt: id => `<img class="ans" src="img/a-${OB.ANSIGT.labsvar[id]}.svg" alt="" width="56" height="56" loading="lazy">` });
const HJM = () => OB.HJEM ? OB.HJEM[LANG === 'en' ? 1 : 0] : [];
const HJMCTX = () => ({ ...SAMCTX(), L: HJM(), en: LANG === 'en', ansigt: id => `<img class="ans" src="img/a-${OB.ANSIGT.hjem[id]}.svg" alt="" width="56" height="56" loading="lazy">` });
const AND = () => OB.ANDERLEDES ? OB.ANDERLEDES[LANG === 'en' ? 1 : 0] : [];
const ANDCTX = () => ({ ...SAMCTX(), L: AND(), en: LANG === 'en', ansigt: id => `<img class="ans" src="img/a-${OB.ANSIGT.anderledes[id]}.svg" alt="" width="56" height="56" loading="lazy">` });
const BT = () => OB.BILLEDTJEK ? OB.BILLEDTJEK[LANG === 'en' ? 1 : 0] : [];
const BTCTX = () => ({ ...SAMCTX(), L: BT(), en: LANG === 'en', ansigt: id => `<img class="ans" src="img/a-${OB.ANSIGT.billedtjek[id]}.svg" alt="" width="56" height="56" loading="lazy">` });
const SKA = () => OB.SKADER ? OB.SKADER[LANG === 'en' ? 1 : 0] : [];
const SKACTX = () => ({ ...SAMCTX(), L: SKA(), OMR: OB.SKADEOMR[LANG === 'en' ? 1 : 0], en: LANG === 'en', har3d: !!OB.KROP });
const UNDCTX = () => ({ ...SAMCTX(), L: UND(), en: LANG === 'en' });
// ---------- forsidens tre genveje (følger studiet, se OB.FORSIDE). Alt andet ligger under Øvelser. ----------
const oevFelter = () => { const al = (L, o) => { const n = L.filter(x => o[x.id] !== undefined).length; return n ? `${n} af ${L.length} prøvet` : ''; }, pk = x => { const p = x.split('|'); return p[LANG === 'en' ? 1 : 0] || p[0]; };
  const fast = anatFast(), O = { uge: [UGE, 'ugeplan'], samtale: [SAMT, 'samt'], program: [PRG, 'prog'], proeve: [PRV, 'proeve'], notat: [NOT, 'notat'], undersoeg: [UND, 'under'], labsvar: [LAB, 'lab'], billedtjek: [BT, 'bt'], hjemmet: [HJM, 'hjem'], anderledes: [AND, 'andet'] };
  const naaet = h => h === 'oev/anat' ? fast ? `${fast} strukturer sidder fast` : '' : O[h] ? al(O[h][0](), S[O[h][1]]) : h === 'makker' ? (makkerFundet(MAK(), S) ? `${makkerFundet(MAK(), S)} af ${MAK().length} fundet` : '') : h === 'medregn' ? (S.medr.s || S.medr.t ? `${medSikre(S, MEDR())} af ${MEDR().length} sidder fast` : '') : KAP[h] && lessonDone(h) ? `${lessonDone(h)} af ${LES(h).length} lektioner` : '';
  const findes = h => h === 'makker' ? MAK().length : h === 'skader' ? SKA().length : h === 'oev/anat' ? KAPS.some(k => k.r3d && kapSyn3(k)) : O[h] ? O[h][0]().length : h === 'medregn' ? MEDR().length : h.startsWith('lommekort') ? LOMME().length : KAP[h] && kapSyn(KAP[h]);
  const eget = (OB.FORSIDE || {})[S.udd], F = (eget || OB.FORSIDE?.andre || []).filter(([h]) => findes(h));
  return F.length ? `<section class="lomh" aria-labelledby="oevh"><h2 id="oevh">${eget && S.udd !== 'andre' ? 'Vigtigst på dit studie' : 'Øv dig'}</h2><div class="flg tre">${F.map(([h, b, t, u]) => `<a class="fl" href="#${h}"><img src="img/fl-${b}.svg" alt="" width="400" height="250"><b>${esc(pk(t))}</b><span>${esc(naaet(h) || pk(u))}</span></a>`).join('')}</div><a class="btn line" href="#oev">Se alle øvelser</a></section>` : ''; };
// Alle øvelser med patienter og opgaver: [adresse, billede, navn, tekst, studier den er lavet til (tom = alle), kapitler den hører til, antal].
const OEV = () => [['makker', 'img/fl-makker.svg', 'Find den på en makker', 'Mærk efter, og kryds af', ['fys', 'erg', 'idr'], ['muskler', 'regioner', 'vaevgreb'], MAK()], ['anderledes', 'img/fl-opdag.svg', 'Noget er anderledes', 'Se det, før det bliver alvorligt', ['sosu'], ['vitale', 'sygeplejepraksis2'], AND()], ['hjemmet', 'img/fl-hjemmet.svg', 'Gør hjemmet klar', 'Find det, der spænder ben', ['erg'], ['aktivitetsanalyse', 'ergonomi', 'ergohaand'], HJM()], ['billedtjek', 'img/fl-billedtjek.svg', 'Er billedet godt nok?', 'Godkend det, eller tag det om', ['rad'], ['straaling', 'billeddiag'], BT()], ['labsvar', 'img/fl-labsvar.svg', 'Find fejlen i prøvesvaret', 'Prøven, apparatet eller patienten?', ['bio'], ['labteknik', 'haemostase'], LAB()], ['medregn', 'img/fl-medregn.svg', 'Medicinregning', 'Regn en patient fra ordination til dosis', ['syg', 'sosu', 'med'], ['farmakologi', 'sygeplejepraksis'], MEDR()], ['undersoeg', 'img/fl-undersoeg.svg', 'Undersøg en patient', 'Hvad spørger og tester du?', ['fys'], ['testpraksis'], UND()], ['uge', 'img/fl-uge.svg', 'Planlæg ugen', 'Din egen, eller vær træner for en anden', ['fys', 'idr'], ['idraetspraksis', 'traeningslaere'], UGE()], ['program', 'img/fl-program.svg', 'Byg et program', 'Hvilke øvelser vælger du?', ['fys', 'erg', 'idr'], ['traeningslaere', 'oevelser'], PRG()],
  ['dyst', 'img/fl-dyst.svg', 'Ugens dyst', 'Dit hold mod et andet, tre spørgsmål om dagen', [], [], [1]], ['samtale', 'img/fl-samtale.svg', 'Øv en samtale', 'Hvad ville du sige?', [], ['psykologi'], SAMT()], ['proeve', 'img/fl-eksamen.svg', 'Øv dig til eksamen', 'Svar højt på tid', [], [], PRV()], ['notat', 'img/fl-svar.svg', 'Byg et notat', 'Hvad hører til hvor?', [], ['journalfoering'], NOT()], ['foelg', 'img/foelg-agnete.svg', esc(FLG()[0]?.titel || ''), esc(FLG()[0]?.kort || ''), [], [], FLG()], ['skader', 'img/fl-skader.svg', 'Hyppige skader', 'Hvad er skadet, og hvorfor?', [], ['patologi', 'led', 'regioner'], SKA()], ['lommekort', 'img/fl-lommekort.svg', 'Lommekort', 'Hurtig hjælp i praktikken', [], [], LOMME()], ['kroppen', 'img/kroppen.webp', 'Kroppen i 3D', 'Skræl musklerne af, lag for lag', [], ['muskler', 'skelet', 'led'], OB.KROP ? [1] : []]].filter(x => x[6].length);
const oevKort = ([h, b, t, k, f], fag) => `<a class="fl" href="#${h}"><img src="${b}" alt="" width="400" height="250" loading="lazy"><b>${t}</b><span>${fag ? `<i class="flf">${f.map(x => FAGN[x][LANG === 'en' ? 1 : 0]).join(', ')}</i>` : ''}${k}</span></a>`;
// Siden Øvelser: først det, der er lavet til ens eget studie, så det fælles. Andre studiers øvelser vises kun, hvis man ikke har valgt et af studierne.
const oevPatienter = () => {
  const u = S.udd, L = OEV(), mit = L.filter(x => x[4].includes(u)), alle = L.filter(x => !x[4].length && x[0] !== 'dyst'), andre = L.filter(x => x[4].length && !x[4].includes(u)), kendt = !!FAGN[u];
  const del = (h, A, fag) => A.length ? `<div class="ovm"><h2>${h}</h2><div class="flg ovp${A.length === 1 ? ' en' : ''}">${A.map(x => oevKort(x, fag)).join('')}</div></div>` : '';
  return del(LANG === 'en' ? 'Made for your programme' : 'Lavet til dit studie', mit) + del(LANG === 'en' ? 'For all programmes' : 'Til alle studier', alle) + (kendt ? '' : del(LANG === 'en' ? 'Made for one programme' : 'Lavet til et bestemt studie', andre, true));
};
// ---------- gennemsyn for fagpersoner (#gennemsyn, ikke i menuen) ----------
// #gennemsyn viser det vigtigste først. #gennemsyn/med (eller fys, syg, sosu, erg, rad, bio) viser kun det, der hører til faget.
function gennemsyn(fag) {
  const HAST = new Set('foelg anafylaksi mi foeling toerst nakke tinding stille svimmel kvarter skaevt rejse cauda dvt reaktion vaek ryster synke bump droparm pakning nat tarm astma hoved pung vaeske baadben gravid m-aande m-bevidst m-hoved m-bryst m-mave s-sepsis s-sidste o-gulv o-ensom e-traet r-traume r-kontrast b-blod b-dyrk f-fald'.split(' '));
  const NK = 'origo-gennemsyn'; let G = {}; try { G = JSON.parse(localStorage.getItem(NK) || '{}'); } catch (e) { } G.s ||= {};
  const gem = () => { try { localStorage.setItem(NK, JSON.stringify(G)); } catch (e) { } };
  const A = [...DAG().map(c => ({ id: 'patient-' + c.id, n: c.id, f: c.hold.map(h => h[0]), t: c.titel, h: `<p>${esc(c.sker)}</p>${c.q.map(q => `<p><b>${esc(q.q)}</b></p><ul>${q.a.map((a, j) => `<li${j === q.r ? ' class="ja"' : ''}>${j === q.r ? '✓ ' : ''}${esc(a)}</li>`).join('')}</ul><p>${esc(q.x)}</p>`).join('')}<p><b>Husk:</b> ${esc(c.husk)}</p><ul>${c.hold.map(h => `<li><b>${esc(h[1])}:</b> ${esc(h[2])}</li>`).join('')}</ul>` })),
    ...FLG().flatMap(P => Object.entries(P.fag).map(([f, x]) => ({ id: `foelg-${P.id}-${f}`, n: 'foelg', f: [f], t: `${P.titel} · ${PRVCTX().fag(f)}`, h: `<p>${esc(P.intro)}</p><p><b>${esc(x.hvor)}</b></p><ul>${x.ting.map(t => `<li${t[2] ? ' class="ja"' : ''}>${t[2] ? '✓' : '✗'} ${esc(t[0])}<br><span class="mut">${esc(t[1])}</span></li>`).join('')}</ul>${[[P.kl11[2] + ' ' + (x.s11 || ''), x.valg11], [(x.kl15 || P.kl15)[2] + ' ' + x.s15, x.valg15]].map(([h, A]) => `<p><b>${esc(h)}</b></p><ul>${A.map(o => `<li${o[1] === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o[1]]} ${esc(o[0])}<br><span class="mut">${esc(o[2])} ${esc(o[3])}</span></li>`).join('')}</ul>`).join('')}<p><b>${esc(P.vagt)}</b></p><ul>${P.vagtvalg.map(t => `<li>${t[1] ? '✓' : '✗'} ${esc(t[0])}</li>`).join('')}</ul><p>${P.husk.map(esc).join(' ')}</p>` }))),
    ...NOT().map(k => ({ id: 'notat-' + k.id, f: [k.fag], t: `Notat: ${k.navn} · ${PRVCTX().fag(k.fag)}`, h: `<p>${esc(k.hvem)}</p><ul>${k.s.map(y => `<li><b>${y[0]}</b> ${esc(y[1])}${y[2] ? `<br><span class="mut">${esc(y[2])}</span>` : ''}</li>`).join('')}</ul><p><b>✓ ${esc(k.m[0])}</b><br>${esc(k.mx)}</p>` })),
    ...UGE().map(k => ({ id: 'uge-' + k.id, f: ['idr'], t: 'Planlæg ugen: ' + k.navn + ' · ' + k.titel, h: `<p>${esc(k.sag)} <i>${esc(k.siger)}</i></p><p>Belastning sidste uge: ${k.foer}. Mål i øvelsen: ${k.krav.maal[0]} til ${k.krav.maal[1]}.</p><p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...PRG().map(k => ({ id: 'program-' + k.id, f: ['fys'], t: 'Program: ' + k.navn + ' · ' + k.titel, h: `<p>${esc(k.sag)} <i>${esc(k.siger)}</i></p><p><b>Tjek først:</b> ${esc(k.tjek)}</p>${[['Mål', k.maal], ['Øvelser', k.oev], ['Mængde', k.dosis], ['Ugen efter: ' + k.uge, k.just]].map(([h, A]) => `<p><b>${esc(h)}</b></p><ul>${A.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}<br><span class="mut">${esc(o.h)}</span></li>`).join('')}</ul>`).join('')}<p>${esc(k.husk)}</p>` })),
    ...AND().map(k => ({ id: 'anderledes-' + k.id, f: ['sosu'], t: 'Noget er anderledes: ' + k.navn + ' · ' + k.titel, h: `<div class="anp">${[0, 1].map(i => `<svg viewBox="0 0 720 680" style="width:100%;border-radius:12px" aria-hidden="true">${OB.ANDSCENE[k.id].b}${Object.values(OB.ANDSCENE[k.id].t).map(x => x[i]).join('')}</svg>`).join('')}</div><p>${esc(k.plejer)}</p><p><i>${esc(k.siger)}</i></p><ul>${k.ting.map(t => `<li${t.vigtig ? ' class="ja"' : ''}>${t.vigtig ? '✓' : '·'} <b>${esc(t.n)}</b> ${esc(t.h)}</li>`).join('')}</ul><p><b>Hvor meget haster det?</b></p><ul>${['Ring efter hjælp nu', 'Giv besked i dag', 'Skriv det ned, og følg med'].map((t, i) => `<li${i === k.haster ? ' class="ja"' : ''}>${i === k.haster ? '✓' : '✗'} ${t}<br>${esc(k.hv[i])}</li>`).join('')}</ul><p><b>Besked</b></p><ul>${k.besked.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}<br>${esc(o.h)}</li>`).join('')}</ul><p>${esc(k.slut)}</p><p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...HJM().map(k => ({ id: 'hjemmet-' + k.id, f: ['erg'], t: 'Hjemmebesøg: ' + k.navn + ' · ' + k.titel, h: `<svg viewBox="0 0 720 680" style="width:100%;max-width:340px;border-radius:12px" aria-hidden="true">${OB.HJEMSCENE[k.scene].b}${Object.values(OB.HJEMSCENE[k.scene].t).map(x => x[0]).join('')}</svg><p>${esc(k.sag)}</p><p><i>${esc(k.maal)}</i></p>${k.ting.map(t => `<p><b>${esc(t.n)}</b>${t.vigtig ? '' : ' (kan blive)'}<br>${esc(t.h)}</p>${t.valg.length ? `<ul>${t.valg.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}<br>${esc(o.h)}</li>`).join('')}</ul>` : ''}`).join('')}<p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...BT().map(k => ({ id: 'billedtjek-' + k.id, f: ['rad'], t: 'Røntgenbillede: ' + k.navn + ' · ' + k.titel, h: `<img src="img/roe-${k.b}.webp" alt="" style="width:100%;max-width:340px;border-radius:12px" loading="lazy"><p>Sidemærke på billedet: <b>${k.m[0]}</b></p><p>${esc(k.sag)}</p><p><b>Lægen spørger:</b> ${esc(k.spm)}<br><b>Det skal kunne ses:</b> ${esc(k.se)}</p><p>${esc(k.hvorfor)}</p>${[['Er billedet godt nok?', k.dom], ['Hvad ser du?', k.aarsag], ['Hvad gør du nu?', k.gor]].map(([h, A]) => `<p><b>${esc(h)}</b></p><ul>${A.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}${o.h ? `<br>${esc(o.h)}` : ''}</li>`).join('')}</ul>`).join('')}<p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...LAB().map(k => ({ id: 'labsvar-' + k.id, f: ['bio'], t: 'Prøvesvar: ' + k.navn + ' · ' + k.titel, h: `<p>${esc(k.sag)}</p><ul>${k.svar.map(r => `<li>${esc(r.n)}: <b>${r.nu > 1 ? 'højt' : r.nu < -1 ? 'lavt' : 'normalt'}</b></li>`).join('')}</ul>${[['Hvad vil du tjekke?', k.tjek], ['Årsag', k.aarsag], ['Hvad gør du nu?', k.gor]].map(([h, A]) => `<p><b>${esc(h)}</b></p><ul>${A.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}${o.s ? `<br><i>${esc(o.s)}</i>` : ''}<br>${esc(o.h)}</li>`).join('')}</ul>`).join('')}<p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...SKA().map(k => ({ id: 'skade-' + k.id, f: ['fys', 'med', 'rad', 'erg'], t: 'Skade: ' + k.navn, h: `<p>${esc(k.sag)}</p><ul>${k.a.map((t, j) => `<li${j ? '' : ' class="ja"'}>${j ? '' : '✓ '}${esc(t)}</li>`).join('')}</ul><p><b>Sådan sker det:</b> ${esc(k.mek)}</p><p><b>Tegn:</b> ${esc(k.tegn)}</p><p><b>Undersøgelse:</b> ${esc(k.test)}</p><p><b>Vær obs på:</b> ${esc(k.obs)}</p>` })),
    ...UND().map(k => ({ id: 'undersoeg-' + k.id, f: ['fys'], t: 'Undersøg: ' + k.navn + ' · ' + k.titel, h: `<p>${esc(k.sag)} <i>${esc(k.siger)}</i></p>${[['Spørgsmål', k.spm], [k.fare.q, k.fare.a], ['Undersøgelser', k.test], ['Konklusion', k.konk]].map(([h, A]) => `<p><b>${esc(h)}</b></p><ul>${A.map(o => `<li${o.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][o.p]} ${esc(o.t)}${o.s ? `<br><i>${esc(o.s)}</i>` : ''}<br><span class="mut">${esc(o.h)}</span></li>`).join('')}</ul>`).join('')}<p><b>Et godt svar:</b> ${esc(k.grund)}</p><p><b>Husk:</b> ${esc(k.husk)}</p>` })),
    ...MAK().map(k => { const p = x => x.split('|')[LANG === 'en' ? 1 : 0]; return { id: 'makker-' + k.id, f: ['fys', 'erg', 'idr'], t: 'Find den på en makker: ' + OB.MUSKLER[k.m].n, h: `<ul><li><b>Makkeren:</b> ${esc(p(k.st))}</li><li><b>Mærk her:</b> ${esc(p(k.hvor))}</li><li><b>Makkeren spænder:</b> ${esc(p(k.goer))}</li><li><b>Det skal du mærke:</b> ${esc(p(k.foel))}</li><li><b>Husk:</b> ${esc(p(k.pas))}</li></ul>` }; }),
    ...MEDR().flatMap(k => [0, 1, 2, 3].map(nr => { const s = nr % 2; let fro = 7 + nr * 101; const p = x => x.split('|')[LANG === 'en' ? 1 : 0], o = OB.MEDLAV(k, s, (d, e) => LANG === 'en' ? e : d, x => (Math.round(x * 1e4) / 1e4).toLocaleString(LANG === 'en' ? 'en-GB' : 'da-DK', { maximumFractionDigits: 4 }), () => (fro = (fro * 16807) % 2147483647) / 2147483647); return { m: 1, id: `medregn-${k.id}-${nr}`, f: ['syg', 'sosu', 'rad'], t: 'Medicinregning: ' + p(k.navn) + (s ? ' (svær)' : ''), h: `<p>${esc(p(k.metode))}</p><p><b>${esc(o.q)}</b></p><ul>${o.trin.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(o.tjek)}</p>` }; })),
    ...(OB.MEDFORLOEB || []).map((k, nr) => { let fro = 11 + nr * 97; const p = x => x.split('|')[LANG === 'en' ? 1 : 0], o = OB.MEDFORLAV(k, (d, e) => LANG === 'en' ? e : d, x => (Math.round(x * 1e4) / 1e4).toLocaleString(LANG === 'en' ? 'en-GB' : 'da-DK', { maximumFractionDigits: 4 }), () => (fro = (fro * 16807) % 2147483647) / 2147483647); return { m: 1, id: 'medforloeb-' + k.id, f: k.fag, t: 'Medicinregning: ' + p(k.navn) + ' · ' + p(k.titel), h: `<p>${esc(o.sag)}</p><ul>${o.ord.map(([a, b]) => `<li>${esc(a)}: <b>${esc(b)}</b></li>`).join('')}<li>${o.etiket.l.filter(Boolean).map(esc).join(', ')} (${esc(o.etiket.u)})</li></ul>${o.trin.map(t => `<p><b>${esc(t.q)}</b></p><ul>${t.trin.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(t.tjek)}</p>`).join('')}<p><b>Husk:</b> ${esc(o.husk)}</p>` }; }),
    ...PRV().map(k => ({ id: 'proeve-' + k.id, n: k.id, f: [k.fag], t: 'Eksamen: ' + k.titel + ' · ' + PRVCTX().fag(k.fag), h: `<p>${esc(k.sag)}</p><p>${esc(k.opg)}</p>${k.g.map(([h, p]) => `<p><b>${esc(h)}</b></p><ul>${p.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`).join('')}${k.spm.map(([q, s]) => `<p><b>${esc(q)}</b><br>${esc(s)}</p>`).join('')}` })),
    ...SAMT().map(k => ({ id: 'samtale-' + k.id, t: 'Samtale: ' + k.titel, h: `<p>${esc(k.hvem)}. ${esc(k.hvor)}</p>${k.ture.map(t => `<p><b>${esc(t.siger)}</b></p><ul>${t.svar.map(a => `<li${a.p === 2 ? ' class="ja"' : ''}>${['✗', '~', '✓'][a.p]} ${esc(a.t)}<br><i>${esc(a.r)}</i><br><span class="mut">${esc(a.h)}</span></li>`).join('')}</ul>`).join('')}<p>${k.raad.map(esc).join(' ')}</p><p>${esc(k.bag)}</p><p><b>Teorien bag:</b> ${esc(k.teori)} <i>${esc(k.sikker)}</i></p>` })),
    { id: 'setgaet', t: 'Set eller gættet?', h: SAMD().set.map(q => `<p>${q.s ? '👁' : '?'} <b>${esc(q.t)}</b>: ${esc(q.h)}</p>`).join('') },
    ...[['lyt', 'Lyt bedre'], ['laes', 'Læs personen'], ['trappe', 'Løs en konflikt'], ['reak', 'Sådan kan folk reagere']].map(([id, t]) => ({ id: 'samtale-' + id, t, h: SAMD()[id].map(r => `<p><b>${esc(r[0])}</b>: ${r.slice(1).map(esc).join(' / ')}</p>`).join('') })),
    ...LOMME().map(k => ({ id: 'lomme-' + k.id, t: 'Lommekort: ' + k.titel, h: `<p>${esc(k.naar)}</p><ul>${k.trin.map(t => `<li><b>${esc(t[0])}:</b> ${esc(t[1])}</li>`).join('')}</ul><p><b>Husk:</b> ${esc(k.husk)}</p>` }))];
  const FN = [...new Set(PRV().map(x => x.fag))];
  // Først det, hvor en fejl kan gøre mest skade, så resten af faget, til sidst det fælles.
  const V = A.filter(x => fag === 'medregn' ? x.m : !fag || !x.f || x.f.includes(fag)).map((x, i) => [x, (HAST.has(x.n) ? 0 : x.f ? 2 : 4) + (fag && x.f && x.f[0] !== fag ? 1 : 0), i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).map(x => x[0]);
  if (fag === 'medregn') { const o = x => x.id.startsWith('medforloeb') ? 0 : 1 + +x.id.slice(-1); V.sort((a, b) => o(a) - o(b)); } // forløbene først, så ét eksempel pr. type
  A.length = 0; A.push(...V); const FOERST = fag === 'medregn' ? 25 : 12;
  app.innerHTML = `<div class="prose gen"><div class="kick">For fagpersoner</div><h1>Fagligt gennemsyn</h1><p class="lead">Tak, fordi du hjælper. Læs så mange, du har tid til. Tryk "Ok" eller "Ret det her", og skriv, hvad der er galt. Du kan holde pause, for dine svar bliver på din enhed, til du sender dem.</p>
    <p><b>Hvad er dit fag?</b></p><div class="chips">${FN.map(f => `<a class="chip" href="#gennemsyn/${f}"${f === fag ? ' aria-current="true" aria-pressed="true"' : ''}>${esc(PRVCTX().fag(f))}</a>`).join('')}<a class="chip" href="#gennemsyn/medregn"${fag === 'medregn' ? ' aria-current="true" aria-pressed="true"' : ''}>Medicinregning</a></div>
    <p class="mut">De vigtigste står først. De første ${Math.min(FOERST, A.length)} tager cirka ${FOERST > 12 ? '25 minutter' : 'et kvarter'}, og det er allerede en stor hjælp.</p>
    <label>Dit navn og din titel <input class="anin" id="gN" maxlength="120" value="${esc(G.n || '')}" placeholder="fx Anna Jensen, læge"></label><p class="mut small">Navn og titel sendes sammen med dine svar, så Origo kan se, hvem der har gennemset hvad. Dit navn bliver ikke vist i appen, uden at du har sagt ja.</p>
    ${A.map((a, nr) => { const s = G.s[a.id] || {}; return `<details class="card" data-id="${a.id}"${nr >= FOERST ? ' hidden' : ''}><summary><b>${esc(a.t)}</b> <em>${s.v === 'ok' ? '✓' : s.v === 'ret' ? '✎' : ''}</em></summary>${a.h}${(OB.KILDE || {})[a.n] ? `<p class="mut small">Sammenlignet med: ${OB.KILDE[a.n].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(', ')}</p>` : ''}<div class="row"><button type="button" class="btn line" data-v="ok" aria-pressed="${s.v === 'ok'}">Ok</button><button type="button" class="btn line" data-v="ret" aria-pressed="${s.v === 'ret'}">Ret det her</button></div><textarea class="anin" rows="3" maxlength="700" placeholder="Hvad skal rettes?" aria-label="Hvad skal rettes?"${s.v === 'ret' ? '' : ' hidden'}>${esc(s.k || '')}</textarea></details>`; }).join('')}
    ${A.length > FOERST ? `<button type="button" class="btn line" id="gM">Vis resten (${A.length - FOERST})</button>` : ''}
    <div class="gens"><span id="gT"></span><button class="btn acc" id="gS">Send svarene</button></div></div>`;
  const tael = () => { const n = A.filter(x => G.s[x.id]?.v).length, i = app.querySelectorAll('.gen details:not([hidden])').length; $('#gT').textContent = `${n} / ${Math.max(n, i)}`; }; tael();
  $('#gN').oninput = e => { G.n = e.target.value; gem(); };
  if ($('#gM')) $('#gM').onclick = e => { app.querySelectorAll('.gen details[hidden]').forEach(d => d.hidden = false); e.target.remove(); tael(); };
  app.querySelectorAll('.gen details').forEach(d => {
    const id = d.dataset.id, tx = d.querySelector('textarea');
    d.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const s = G.s[id] ||= {}; s.v = b.dataset.v; s.sendt = 0; d.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); tx.hidden = s.v !== 'ret'; d.querySelector('em').textContent = s.v === 'ok' ? '✓' : '✎'; gem(); tael(); if (s.v === 'ret') tx.focus(); else { d.open = false; const n = d.nextElementSibling; if (n?.tagName === 'DETAILS' && !n.hidden) { n.open = true; n.scrollIntoView({ block: 'start', behavior: 'smooth' }); } } });
    tx.oninput = () => { G.s[id].k = tx.value; G.s[id].sendt = 0; gem(); };
  });
  $('#gS').onclick = async e => {
    const nye = Object.entries(G.s).filter(([, s]) => s.v && !s.sendt); if (!(G.n || '').trim()) { toast('Skriv dit navn og din titel først.'); $('#gN').focus(); return; }
    if (!nye.length) { toast('Der er ikke noget nyt at sende.'); return; }
    e.target.disabled = true; const hoved = `Gennemsyn af ${G.n.trim()} (${LANG})\n`; let del = [], ok = true;
    const ud = async () => { if (!del.length) return true; const r = await sendBesked('Fagtjek', hoved + del.map(([id, s]) => `${id}: ${s.v === 'ok' ? 'OK' : 'RET: ' + (s.k || '(uden kommentar)')}`).join('\n'), 'gennemsyn'); if (r) del.forEach(([, s]) => s.sendt = 1); del = []; return r; };
    let l = hoved.length; for (const x of nye) { const n = x[0].length + 8 + (x[1].v === 'ret' ? (x[1].k || '').length + 18 : 0); if (l + n > 1900) { ok = await ud() && ok; l = hoved.length; } del.push(x); l += n; } ok = await ud() && ok;
    gem(); e.target.disabled = false; toast(ok ? 'Tak! Dine svar er sendt.' : 'Noget blev ikke sendt. Prøv igen om lidt.');
  };
}
// ---------- dagens patient og dagens 5 minutter ----------
const DAG = () => OB.DAGENS && OB.DAGENS[LANG === 'en' ? 1 : 0];
const dagKlar = () => S.dagens.d === dayStr() && !!S.dagens.ok;
const dagAntal = () => Object.keys(S.sager).length;
// Patienter, hvor dit fag har hovedrollen, kommer først, så dem, hvor det er med. Har man mødt dem alle, begynder rækken forfra. Datoen afgør, hvor i rækken du starter.
// Har du allerede mødt dagens patient, får du den næste, du ikke kender.
function dagSag(ekstra) {
  const L = DAG(), i = Math.floor(Date.parse(dayStr() + 'T12:00:00Z') / 864e5) % L.length;
  if (!ekstra && S.dagens.d === dayStr()) { const x = L.find(c => c.id === S.dagens.id); if (x) return x; }
  const u = S.udd, G = u && u !== 'andre' ? [L.filter(c => c.hold[0][0] === u), u === 'idr' ? L.filter(c => c.hold[0][0] === 'fys') : L.filter(c => c.hold[0][0] !== u && c.hold.some(h => h[0] === u))] : [L], M = G.flat(); // idræt fortsætter med fysioterapiens, når egne er brugt
  for (const g of G) for (let n = 0; n < g.length; n++) { const c = g[(i + n) % g.length]; if (!S.sager[c.id]) return c; }
  return M[(i + (ekstra ? 1 + Math.floor(Math.random() * (M.length - 1)) : 0)) % M.length];
}
const dagRep = () => { const t = dayStr(); return dueList('alt').filter(c => S.cards[c.id] && S.cards[c.id].due <= t && !c.self && (c.d || []).length).slice(0, 4); };
// ---------- min plan (plan.js) ----------
const PLAN = () => { const kort = Object.fromEntries(myCards().concat(fejlKort()).map(k => [k.id, k])); return minPlan({ app, S, esc, en: LANG === 'en', dayStr, addDays, LES, KAP, mitKap, save, track: TRACK, filMeta, uddNavn, uddChips, vaelgStudie, dagSag: () => DAG() ? dagSag() : null, dagKlar, svag,
  kaps: () => kapListe().filter(k => k.klar && KAP[k.id]), fagAf: id => (fagAf(id) || {}).id || '', pool: () => shuf(CARDS.concat(Object.values(kort))), kort: id => CARD[id] || kort[id],
  lomme: lommeMine, samt: SAMT, erApp, toast,
  mundtlig: () => HOLD && ['fys', 'andre'].includes(S.udd), proeve: id => { const m = PRV().filter(x => x.fag === S.udd); return id ? m.find(x => x.id === id) : m.find(y => S.proeve[y.id] === undefined) || [...m].sort((q, w) => S.proeve[q.id] - S.proeve[w.id])[0]; } }); };
// Forsidens store kort viser kun én ting ad gangen: det, der betyder mest for dig lige nu. Resten bliver til højst to små genveje.
// Rækkefølge: snart eksamen, væk i flere dage, midt i en lektion, dagens patient. Er patienten mødt: gentag, øv en samtale, mød én til.
function forsideValg() {
  const c = dagSag(), klar = dagKlar(), idag = dayStr(), dg = d => Math.round((new Date(idag + 'T12:00:00') - new Date(d + 'T12:00:00')) / 864e5);
  const foer = S.days.filter(d => d < idag).sort().pop(), vaek = foer && !S.days.includes(idag) ? dg(foer) : 0, ny = !S.days.length && !dagAntal();
  const eks = S.eksamen ? -dg(S.eksamen) : null, n = dagRep().length, fag = S.udd && S.udd !== 'andre';
  const P = { type: 'patient', ey: S.udd === 'idr' ? ny ? 'Din første case' : 'Dagens case' : ny ? 'Din første patient' : 'Dagens patient', bil: ansigt('dagens', c.id, 'stor'), h: c.titel, p: c.sker, knap: S.udd === 'idr' ? 'Åbn casen' : 'Mød patienten', href: '#dagens', note: n ? `Bagefter: ${n} spørgsmål, du er ved at glemme. I alt ca. ${2 + Math.ceil(n / 2)} minutter.` : 'Ca. 2 minutter.' };
  // Eksamen: en case fra dit fag, du ikke har prøvet, eller den, det gik dårligst med.
  let E = null; if (fag && eks !== null && eks >= 1 && eks <= 14) {
    const m = PRV().filter(x => x.fag === S.udd), x = m.find(y => S.proeve[y.id] === undefined) || [...m].sort((q, w) => S.proeve[q.id] - S.proeve[w.id])[0];
    if (x) E = { type: 'eksamen', ey: `${eks} ${eks === 1 ? 'dag' : 'dage'} til eksamen`, bil: ansigt('proeve', x.id, 'stor'), h: x.titel, p: x.sag, knap: 'Øv en eksamenscase', href: `#proeve/${x.id}`, note: 'Ca. 8 minutter. Du svarer højt på tid.' };
  }
  // Holdet (holdkode): den mundtlige anatomi er det vigtigste frem til eksamen. Punkterne tælles ud fra S.ek.krav, se eksamenkrav.js.
  let A = null; if (HOLD && ['fys', 'andre', ''].includes(S.udd || '') && !(eks < 0)) {
    const q = Object.values(S.ek?.krav || {}).flatMap(r => Object.entries(r)).filter(([k, v]) => !k.startsWith('demo:') && v[1] <= idag).length;
    A = { type: 'anatomi', ey: eks ? `${eks} ${eks === 1 ? 'dag' : 'dage'} til eksamen` : 'Din mundtlige eksamen', h: q ? q === 1 ? '1 punkt at øve i dag' : `${q} punkter at øve i dag` : 'Kan du forklare en hel region?', p: q ? 'Det, du glemte sidst, og det, der er tid til at gentage.' : 'Forbered dig, sig det højt, og se præcis, hvad du mangler.', knap: q ? 'Øv nu' : 'Træk en region', href: q ? '#eks/igen' : '#eks/traek', note: q ? 'Du kan stoppe, når du vil.' : 'Som til eksamen. Du vælger selv, hvor lang tid du har.' };
  }
  let M = null; const m = S.midt, [mk, mn] = m && m.id && !S.done[m.id] && dg(m.d) <= 7 && parseLesson(m.id) || [];
  if (mk && KAP[mk] && mitKap(KAP[mk])) { const l = LES(mk)[mn]; M = { type: 'lektion', ey: 'Fortsæt, hvor du slap', h: l.titel, p: KAP[mk].titel, bar: Math.round(m.i / m.n * 100), knap: 'Fortsæt lektionen', href: `#${m.id}/kort`, note: `Kort ${m.i + 1} af ${m.n}` }; }
  const rep = dueList('alt').filter(k => S.cards[k.id] && S.cards[k.id].due <= idag).length;
  const R = rep ? { type: 'gentag', ey: 'Lige ved at glide ud', h: rep === 1 ? '1 kort, du er ved at glemme' : `${rep} kort, du er ved at glemme`, p: 'Tager du dem nu, husker du dem meget længere.', knap: 'Øv dem nu', href: '#oev', rep: 1, note: `Ca. ${Math.max(1, Math.round(rep * .4))} min` } : null;
  const ss = SAMT().find(x => S.samt[x.id] === undefined), T = ss ? { type: 'samtale', ey: 'Øv en samtale', bil: ansigt('samtale', ss.id, 'stor'), h: ss.titel, p: `${ss.hvem}. ${ss.hvor}`, knap: 'Start samtalen', href: `#samtale/${ss.id}`, note: 'Hvad ville du sige?' } : null;
  const X = dagAntal() < DAG().length ? { ...P, type: 'ekstra', ey: 'Én patient til', h: 'Mød en patient mere', p: `Du har mødt ${dagAntal()} af ${DAG().length} patienter.`, kort: `Du har mødt ${dagAntal()} af ${DAG().length} patienter.`, bil: '', href: '#dagens/ekstra', note: 'Ca. 2 minutter.' } : null;
  const L = (klar ? [A || E, M, R, T, X] : vaek >= 3 ? [A || E, { ...P, note: 'Bare 2 minutter i dag. Det, du har lært, er her stadig.' }, M] : [A || E, M, P]).filter(Boolean);
  const h1 = eks === 0 ? 'Held og lykke i dag' : ny ? 'Velkommen til Origo Study' : klar ? 'Godt klaret i dag' : vaek >= 3 ? 'Godt at se dig igen' : ['eksamen', 'anatomi'].includes(L[0]?.type) ? 'Klar til at øve?' : 'Klar til 5 minutter?';
  return { h1, klar, L };
}
const flamme = st => st > 1 ? `<span class="dagf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1 1 1.5 2 1.5C11 8 10.5 5.5 12 3z"/></svg>${st} dage i træk</span>` : '';
function dagKort(uge, V) {
  if (!V) return '';
  const [x, ...mere] = V.L, w = S.days.length ? `<div class="wkd">${uge}</div>` : '';
  if (!x) return `<section class="card dag klar" aria-labelledby="dagh"><div class="dagt"><span class="eyebrow">Klaret for i dag</span>${flamme(streak())}</div><h2 id="dagh">Næste patient kommer i morgen</h2>${w}</section>`;
  return `<section class="card dag${V.klar ? ' klar' : ''}" data-top="${x.type}" aria-labelledby="dagh"><div class="dagt"><span class="eyebrow">${x.ey}</span>${flamme(streak())}</div>
    <div class="dagp">${x.bil || ''}<h2 id="dagh">${esc(x.h)}</h2></div><p class="dags">${esc(x.p)}</p>${x.bar !== undefined ? `<span class="bar" aria-hidden="true"><i style="width:${x.bar}%"></i></span>` : ''}
    <a class="btn acc dagb" href="${x.href}"${x.rep ? ' data-rep' : ''}>${x.knap}</a><p class="mut small">${x.note}</p>
    ${w}</section>${mere.length ? `<nav class="dagm" aria-label="Eller vælg noget andet">${mere.slice(0, 2).map(y => `<a href="${y.href}"${y.rep ? ' data-rep' : ''} data-top="${y.type}"><b>${y.ey}</b><span>${esc(y.kort || y.h)}</span></a>`).join('')}</nav>` : ''}`;
}
function dagens(ekstra, ven) {
  const c = ven || dagSag(ekstra), rep = ekstra ? [] : dagRep(), foer = dagKlar() && !ekstra, [lk, ln] = mitLek(c.lek) || ['', 0], les = lk ? LES(lk)[ln] : null;
  const eget = c.hold.find(h => h[0] === S.udd), hold = eget ? [eget, ...c.hold.filter(h => h !== eget)] : c.hold;
  const quiz = c.q.map((q, n) => ({ ...q, kick: n ? 'Og hvad så?' : 'Hvad tror du?', fid: `d:${c.id}:${n}`, kap: lk })).concat(rep.map(k => ({ q: k.q, html: true, a: [k.a, ...shuf(k.d).slice(0, 3)], r: 0, x: k.x, kick: 'Det her er du ved at glemme', kid: k.id, fid: k.id, kap: (k.kaps || [])[0] })));
  const kort = [{ k: 'info', fag: S.udd === 'idr' ? 'Dagens case' : ekstra ? 'Én patient til' : 'Dagens patient', h: c.titel, p: esc(c.sker), ans: ansigt('dagens', c.id, 'stor') }, { k: 'quiz', n: 0 }, { k: 'quiz', n: 1 },
    { k: 'info', h: 'Husk det her', p: esc(c.husk), liste: hold.map(h => `<b class="hf hf-${h[0]}">${esc(h[1])}${h === eget ? ' · dit fag' : ''}</b><br>${esc(h[2])}`) }, ...rep.map((_, n) => ({ k: 'quiz', n: n + 2 }))];
  TRACK('lektion_start', ven ? 'ven' : 'dagens'); let gemt = false;
  kortvis({ app, id: 'dagens', luk: 'hjem', src, esc, swipe, shuf, toast, titel: p => OB.PLANCHER[p]?.t || '', l: { kort, quiz }, meld: (nr, h) => feedback({ nr, h: h === c.titel ? h : `${c.titel}, ${h}` }),
    svar: (ok, f) => {
      if (foer) return;
      if (f.kid) { grade(f.kid, ok); touch(ok ? 10 : 0); return; }
      touch(ok ? 10 : 0); TRACK(ok ? 'quiz_ok' : 'quiz_fejl', 'dagens');
      if (!ok) noteFejl(f.id, { k: f.kap, q: `${c.titel}: ${f.q}`, a: f.a, d: f.d, x: f.x }); else if (S.fejl[f.id]) { grade(f.id, true, 1); save(); }
    },
    slut: (ok, af) => {
      if (!foer && !gemt) { gemt = true; S.sager[c.id] = 1; if (!ekstra) S.dagens = { d: dayStr(), id: c.id, ok: 1 }; touch(0); save(); TRACK('lektion_faerdig', 'dagens'); }
      const st = streak(), igen = DAG().length - dagAntal();
      return `<div class="kvtal">${ok}/${af}</div><h1>${ok === af ? 'Alt rigtigt. Flot!' : 'Klaret for i dag'}</h1><span class="chip acc">${st} ${st === 1 ? 'dag' : 'dage'} i træk</span>
        <p>${ok === af ? 'Der kommer en ny patient i morgen.' : 'Det, du svarede forkert på, kommer igen, så du husker det. Der kommer en ny patient i morgen.'}</p>
        <div class="kvvalg"><a class="btn acc" href="#hjem">Færdig for i dag</a><button class="btn line" id="dagD">Send patienten til en ven</button>${igen > 0 ? `<a class="btn line" href="#dagens/ekstra" id="dagE">Én patient til</a>` : ''}${les ? `<a class="btn ghost" href="#${c.lek}">${LANG === 'en' ? 'Read more' : 'Læs mere'}: ${esc(les.titel)}</a>` : ''}</div>
        ${!deling() && !S.delSpurgt ? `<div class="card dagq" id="dagQ"><b>Må Origo tælle, om du kommer igen?</b><p>Så kan vi se, om appen er god nok. Et tilfældigt nummer følger med, men aldrig navn eller svar. Du kan slå det fra på forsiden. <a href="#privatliv">Læs mere</a></p><div class="row"><button class="btn line" data-del="1">Ja, det er fint</button><button class="btn line" data-del="0">Nej tak</button></div></div>` : ''}`;
    },
    slutKlar: box => {
      box.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { S.delSpurgt = 1; save(); if (b.dataset.del === '1') { setDeling(true); TRACK('app_start', 'ja'); } $('#dagQ').remove(); toast(b.dataset.del === '1' ? 'Tak for hjælpen!' : 'Helt i orden.'); });
      const del = box.querySelector('#dagD'); if (del) del.onclick = async () => {
        const url = `${location.origin}${location.pathname}#dagens/${c.id}`, text = LANG === 'en' ? `"${c.titel}". What do you think it is? It takes two minutes.` : `"${c.titel}". Hvad tror du, det er? Det tager to minutter.`;
        try { if (navigator.share) await navigator.share({ title: 'Origo Study', text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); toast('Linket er kopieret.'); } } catch (x) { if (x.name !== 'AbortError') toast('Det kunne ikke deles her.'); }
      };
      const e = box.querySelector('#dagE'); if (e) e.onclick = x => { if (location.hash === '#dagens/ekstra') { x.preventDefault(); route(); } };
    } });
}
function home() {
  const TOM = !KAPS.some(kapSyn);
  let [kap, li] = TOM ? ['', 0] : parseLesson(S.sidst) || [(kapListe().find(k => KAP[k.id]) || KAPS[0]).id, 0];
  if (!TOM && !(KAP[kap] && mitKap(KAP[kap]))) [kap, li] = [(kapListe().find(k => KAP[k.id]) || KAPS.find(kapSyn) || KAPS[0]).id, 0];
  const L = TOM ? [] : LES(kap), les = L[li], last = `${kap}-${li + 1}`, n = TOM ? 0 : lessonDone(kap), pct = TOM ? 0 : Math.round(n / L.length * 100);
  const due = dueList('alt').length;
  const days = S.eksamen ? Math.ceil((new Date(S.eksamen + 'T12:00:00') - new Date(dayStr() + 'T12:00:00')) / 864e5) : null;
  const SYNC = CARDS.filter(c => inScope(c, 'alt')), known = SYNC.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length;
  const weak = Object.entries(S.stats).filter(([id, s]) => CARD[id] && s.w > 0).sort((a, b) => (b[1].w - b[1].r) - (a[1].w - a[1].r)).slice(0, 3);
  const h = new Date().getHours(), tid = h < 10 ? 'morgen' : h < 17 ? 'dag' : 'aften';
  const started = Object.keys(S.done).length > 0 || dagAntal() > 0;
  const idag = dayStr(), ugedag = (new Date(idag + 'T12:00:00').getDay() + 6) % 7, mandag = addDays(idag, -ugedag), strk = streak();
  const uge = (LANG === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn']).map((t, i) => { const d = addDays(mandag, i); return `<div${d === idag ? ' class="nu"' : ''}><span>${t}</span><i${S.days.includes(d) ? ' class="ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '>'}</i></div>`; }).join('');
  const igen = 6 - ugedag, PL = PLAN(), harPl = PL.harPlan(), V = DAG() ? forsideValg() : null, top = V && V.L[0] ? V.L[0].type : '';
  app.innerHTML = `
  <div class="hero">
    <div>${S.udd ? `<button type="button" class="kick studieb" id="skiftStudie" aria-label="Skift uddannelse">${esc(uddNavn())} <span aria-hidden="true">✎</span></button>` : '<div class="kick">For sundhedsfaglige</div>'}<h1${harPl ? ' data-no-t' : ''}>${harPl ? PL.hilsen() : V ? V.h1 : `Hvad vil du lære i <i style="font-weight:500">${tid}</i>?`}</h1></div>
  </div>
  ${harPl ? '' : dystKort(S, dayStr(), esc, LANG === 'en')}
  <div class="topg"><div>${harPl ? PL.kort(S.days.length ? uge : '', flamme(streak())) : dagKort(uge, V) + PL.invitation()}</div>${kropKort()}</div>
  ${harPl ? dystKort(S, dayStr(), esc, LANG === 'en') : ''}
  ${dage() >= 4 && started && !S.tuge && !S.savn ? testKort() : ''}
  ${S.udd ? '' : studieKort()}
  <div class="duo">
    ${TOM ? `<a class="cont" href="#noter"><span class="eyebrow">Kom i gang</span><span class="t">Læg dit eget stof ind</span><p>Upload dine noter, slides og PDF'er under Mit stof, og få kort og spørgsmål ud fra dem.</p><span style="display:flex;align-items:center;gap:14px;margin-top:8px;flex-wrap:wrap;position:relative"><span class="btn acc">Åbn Mit stof</span></span></a>` : started || DAG() ? '' : `<a class="cont" href="#${last}">
      ${les.plancher[0] ? `<img src="${src(les.plancher[0])}" alt="">` : ''}
      <span class="eyebrow">${started ? 'Fortsæt hvor du slap' : 'Start her'}</span>
      <span class="t">${esc(KAP[kap].titel)}</span><span class="les">${les.nr}. ${esc(les.titel)}</span>
      <p>${esc(les.intro)}</p>
      <span style="display:flex;align-items:center;gap:14px;margin-top:8px;flex-wrap:wrap;position:relative"><span class="btn acc">${S.done[last] ? 'Gennemgå igen' : started ? 'Fortsæt lektionen' : 'Start lektionen'}</span><span class="note">Kapitlet er ${pct} % færdigt</span></span>
    </a>`}
    ${TOM ? `<div class="card rep slim">
      <div><span class="eyebrow">Dagens repetition</span><span class="n">${due} <span style="font-size:18px;font-weight:500">kort</span> <span class="mut" style="font-size:14px;font-weight:400">· ca. ${Math.max(1, Math.round(due * 0.4))} min</span></span></div>
      <a class="btn line" href="#oev" id="goRep">Start</a>
    </div>` : !harPl && (Object.keys(S.done).length || dagKlar() || filNy() || S.mine.length) ? planKort(kap, li, top === 'gentag' ? 0 : due, days, top) : ''}
  </div>
  ${oevFelter()}
  <section aria-labelledby="kh" class="dk"><h2 id="kh">Dine kapitler</h2><div class="kgrid">${kapVis().map(kapCard).join('')}</div>${kapListe().length > 4 ? `<a class="btn line" href="#laer" style="margin:14px 0 18px">Se alle kapitler (${kapListe().length})</a>` : ''}
  </section>
  ${Object.keys(S.done).length || S.eksamen ? `<div class="strip" role="group" aria-label="Din status"><span><b class="acc">${videnAlt()} %</b> mestret</span><span class="lv" title="${niveau(S.xp).pct} % til næste niveau"><b>Niveau ${niveau(S.xp).n}</b> <em>${niveau(S.xp).navn}</em><i class="lvb"><i style="width:${niveau(S.xp).pct}%"></i></i></span>${harPl ? '' : days !== null && days > 0 ? `<span><b>${days}</b> ${days === 1 ? 'dag' : 'dage'} til eksamen · <button id="setEx">ændr</button></span>` : started && S.days.length >= 3 && !S.exLuk ? '' : `<span><button id="setEx">Sæt eksamensdato</button></span>`}</div>` : ''}
  ${started && S.days.length >= 3 && !S.eksamen && !S.exLuk && !S.udd ? `<div class="exq card"><label for="exH">Hvornår er din eksamen? Så kan Origo tilpasse din plan.</label><div><input id="exH" type="date"><button class="btn line" id="exHok">Gem</button><button class="btn ghost" id="exHno">Ikke nu</button></div></div>` : ''}
  <div id="exBox" hidden class="card" style="margin:-6px 0 20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center"><label for="exD">Eksamensdato</label><input id="exD" type="date" value="${esc(S.eksamen)}" style="font:16px var(--sans);min-height:44px;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--s2);color:var(--ink)"><button class="btn acc" id="exOk">Gem</button></div>
  ${S.days.length >= 2 ? installKort() : ''}
  <details class="mere"><summary>Din fremgang og profil</summary>
  <div class="stats" style="margin:14px 0">
      <div class="stat"><b class="acc">${known}</b><span>af ${SYNC.length} kort sidder</span></div>
    </div>
  <div class="dstats"><div class="dst"><span>Dage i træk</span><b>${strk}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1 1 1.5 2 1.5C11 8 10.5 5.5 12 3z"/></svg></b></div><div class="dst"><span>Point</span><b>${S.xp}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.5 6L21 12l-6.5 3L12 21l-2.5-6L3 12l6.5-3z"/></svg></b></div></div>
  <div class="wk"><div class="wkh"><b>Din uge</b><span>${igen === 0 ? 'Sidste dag' : igen + (igen === 1 ? ' dag tilbage' : ' dage tilbage')}</span></div><div class="wkd">${uge}</div></div>
  <div class="sembar" role="group" aria-label="Anatomiske navne"><span class="mut">Anatomiske navne</span>${VALG.map(([k, t]) => `<button type="button" class="chip semc${NAVNSPROG === k ? ' on' : ''}" data-nv="${k}" aria-pressed="${NAVNSPROG === k}">${t}</button>`).join('')}</div>
  ${S.udd === 'fys' ? semBar() : ''}
  ${sprogChips()}
  ${delKort()}
  ${S.udd ? profilKort() : ''}
  </details>
  <details class="mere"><summary>Mere i Origo</summary>
  ${REN && (HOLD || ANATFAG()) ? `<a class="exban" href="#mundtlig"><span><span class="eyebrow">Eksamen · mundtlig</span><b>Mundtlig anatomi</b><span class="mut">Træk en region eller et spørgsmål, svar på tid, og tjek dig selv mod stikord.</span></span><span class="btn line">Åbn →</span></a>` : ''}
  ${REN && (HOLD || !KERNEFAG() || KERNEFAG().includes('holdtraening')) ? `<a class="exban" href="#synopsis"><span><span class="eyebrow">Eksamen · holdtræning</span><b>Synopsis-hjælper til holdtræning</b><span class="mut">Vælg målgruppe og træningsform, og få hjælp til synopsis og eksamination.</span></span><span class="btn line">Åbn →</span></a>` : ''}
  ${EKSM && semOn(2) ? `<a class="exban" href="#eksamen"><span><span class="eyebrow">Eksamen · 2. semester</span><b>Regioner, generelle spørgsmål, fysiologi og prøveeksamen</b><span class="mut">Modelbesvarelser, stikord og mundtlig træning på tid.</span></span><span class="btn line">Åbn eksamen →</span></a>` : ''}
  ${REN && !HOLD && ['fys', ''].includes(S.udd || '') ? `<a class="exban" href="#hold"><span><span class="eyebrow">Holdkode</span><b>Åbn stoffet fra dit hold</b><span class="mut">Anatomikapitler, eksamensspørgsmål og forelæsninger.</span></span><span class="btn line">Skriv koden</span></a>` : ''}
  <a class="exban" href="#overblik"><span><span class="eyebrow">Dit overblik</span><b>Se, hvad der sidder, og hvad du skal øve</b><span class="mut">Fremgang pr. kapitel, styrker og svagheder og dine næste skridt.</span></span><span class="btn line">Åbn overblikket →</span></a>
  ${!REN && semOn(2) ? `<a class="exban" href="#synopsis"><span><span class="eyebrow">Eksamen · 2. semester · del 1</span><b>Synopsis-hjælper til holdtræning</b><span class="mut">Vælg målgruppe og træningsform, og få hjælp til synopsis og eksamination.</span></span><span class="btn line">Åbn hjælperen →</span></a>` : ''}
  ${EKSM && (semOn(2) || semOn(3)) ? `<a class="exban" href="#eks/fys"><span><span class="eyebrow">Eksamen · 3. semester · humanfysiologi</span><b>Fysiologi-eksamen: de kendte spørgsmål</b><span class="mut">Kredsløb, åndedræt, muskler, træning og stofskifte med stikord, modelbesvarelser og quiz.</span></span><span class="btn line">Åbn</span></a>` : ''}
${S.tur ? '' : '<button type="button" class="turk" id="turStart"><b>Ny her?</b><span>Tag en rundtur på 30 sekunder</span></button>'}
  <h3 style="margin:18px 0 8px;font-size:17px">Anatomiske billeder og 3D</h3>
  ${(() => { const S8 = [['skeleton', 'Skelet', 'sv-skelet'], ['heart-organ', 'Hjerte', 'sv-hjerte-snit'], ['lungs', 'Lunger', 'sv-lunger'], ['neurology', 'Hjerne', 'sv-hjerne'], ['nerve', 'Nerver', 'sv-nerve'], ['stomach', 'Fordøjelse', 'sv-fordojelse'], ['kidneys', 'Nyrer', 'sv-nyre'], ['ear', 'Øre', 'sv-oere']].filter(x => OB.PLANCHER[x[2]]); return S8.length ? `<div class="osys" role="group" aria-label="Organsystemer">${S8.map(x => `<button type="button" class="os" data-pl="${x[2]}"><i style="--ic:url(ikoner/hi/${x[0]}.svg)"></i><span>${x[1]}</span></button>`).join('')}</div>` : ''; })()}
  ${(() => { const v = Object.keys(OB.PLANCHER).filter(i => OB.PLANCHER[i].sv); return v.length ? `<a class="bilstrip" href="#opslag"><div class="bsh"><span class="eyebrow">Anatomiske billeder</span><span class="t">${v.length} illustrationer til skelet, hjerte, nerver og organer</span></div><div class="bsg">${['sv-skelet', 'sv-hjerte-snit', 'sv-hjerne', 'sv-lunger'].filter(i => OB.PLANCHER[i]).map(i => `<img src="${src(i)}" alt="" loading="lazy">`).join('')}</div></a>` : ''; })()}
  </details>
  ${weak.length ? `<section class="card" aria-labelledby="wh"><h2 id="wh" style="font-size:22px;margin-bottom:8px">Det driller dig lige nu</h2>${weak.length
    ? `<ul class="plain weak">${weak.map(([id, s]) => `<li><span>${CARD[id].q}</span><span>${s.w} forkert, ${s.r} rigtigt</span></li>`).join('')}</ul>`
    : `<p class="mut" style="margin:0">Her samler Origo det, du svarer forkert på, så du ved, hvad du skal øve. Tag en lektion eller en repetitionsrunde for at komme i gang.</p>`}</section>` : ''}`;
  semWire(); profilWire();
  $('#delBtn') && ($('#delBtn').onclick = () => { setDeling(!deling()); toast(deling() ? 'Tak! Du deler nu anonym brug.' : 'Du deler ikke længere anonym brug.'); home(); });
  $$('[data-vu]', app).forEach(b => b.onclick = () => vaelgStudie(b.dataset.vu));
  sprogWire(app);
  $('#tuNej') && ($('#tuNej').onclick = () => { S.tuge = 1; save(); $('#tuK').remove(); });
  $('#skiftStudie') && ($('#skiftStudie').onclick = () => studieDialog(false));
  $('#instLuk') && ($('#instLuk').onclick = () => { S.instLuk = 1; save(); home(); });
  $$('[data-nv]').forEach(b => b.onclick = () => saetNavne(b.dataset.nv));
  $('#setEx') && ($('#setEx').onclick = () => { const b = $('#exBox'); b.hidden = !b.hidden; if (!b.hidden) $('#exD').focus(); });
  $('#turStart') && ($('#turStart').onclick = () => tur(0));
  app.querySelectorAll('.osys .os').forEach(b => b.onclick = () => openPlate(b.dataset.pl, [b.dataset.pl]));
  $('#exHok') && ($('#exHok').onclick = () => { const v = $('#exH').value; if (v) { S.eksamen = v; save(); home(); } });
  $('#exHno') && ($('#exHno').onclick = () => { S.exLuk = 1; save(); home(); });
  $('#exOk').onclick = () => { S.eksamen = $('#exD').value; save(); home(); };
  $('#goRep') && ($('#goRep').onclick = () => { S.scope = 'alt'; pmode = 'kort'; save(); });
  // Tæller kun, hvilken slags kort der blev trykket på, så vi kan se, om forsiden hjælper.
  $$('.dag .dagb, .dagm a', app).forEach(b => b.addEventListener('click', () => { TRACK('plan_lektion', 'top-' + (b.dataset.top || top)); if (b.hasAttribute('data-rep')) { S.scope = 'alt'; pmode = 'kort'; save(); } }));
  $$('.plan a[data-pt]').forEach(a => a.addEventListener('click', () => TRACK(a.dataset.pt)));
  $$('.plan [data-scope]').forEach(a => a.onclick = () => { S.scope = a.dataset.scope; pmode = 'kort'; save(); });
}

function chapters() {
  const tv = kapTvaer();
  app.innerHTML = `<div class="kick">Lær</div><h1 style="margin-bottom:8px">Kapitler</h1><p class="lead" style="margin-bottom:22px">Korte lektioner med plancher, tekst, klinik og en test til sidst.</p>
  ${semBar()}${S.udd ? `<h2 class="lagh">Dit studie</h2>` : ''}${fagGrupper(kapListe())}
  ${tv.length ? `<details class="mere tv"><summary>Mere, der kan være relevant · ${tv.length} kapitler</summary><p class="mut small" style="margin-bottom:6px">Stof fra andre fag, som også er relevant for dit studie.</p>${fagGrupper(tv)}</details>` : ''}`;
  semWire();
}

function chapter(kap) {
  const k = KAP[kap], L = LES(kap);
  app.innerHTML = `<div class="kick">Kapitel ${k.nr}</div><h1>${esc(k.titel)}</h1><p class="lead" style="margin-bottom:28px">${esc(k.intro)}</p>
  <div class="mgrid">${L.map((l, i) => `<a class="card" href="#${kap}-${i + 1}" style="text-decoration:none;color:var(--ink);display:flex;flex-direction:column;gap:8px;padding:0;overflow:hidden">
    ${l.plancher[0] ? `<span style="display:grid;place-items:center;height:170px;background:var(--paper)"><img src="${src(l.plancher[0])}" alt="" style="max-height:150px;max-width:90%;object-fit:contain"></span>` : ''}
    <span style="padding:4px 18px 18px;display:flex;flex-direction:column;gap:6px"><span class="kick">Lektion ${l.nr} · ca. ${l.min} min${S.done[`${kap}-${i + 1}`] ? ' · <b style="color:var(--acc-ink)">✓ gennemført</b>' : ''}${medalje(`${kap}-${i + 1}`) ? ' ' + medSvg(medalje(`${kap}-${i + 1}`), 18) : ''}</span><b style="font:600 22px var(--serif)">${esc(l.titel)}</b><span class="mut small">${esc(l.intro)}</span></span></a>`).join('')}</div>${OEV().filter(x => x[5].includes(kap) && mitFag(x[4])).map(x => `<div class="ovm"><h2>${LANG === 'en' ? 'Practise it' : 'Øv det'}</h2><div class="flg ovp en">${oevKort(x)}</div></div>`).join('')}`;
}

// ---------- dialog, feedback og velkomst ----------
function dialog(html, cls = '') {
  const old = $('#acc'); if (old) old.remove();
  const d = document.createElement('div'); d.id = 'acc'; d.className = 'accw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<div class="accb ${cls}">${html}</div>`;
  const prev = document.activeElement;
  const close = () => { d.remove(); document.removeEventListener('keydown', k); prev?.focus?.(); };
  const k = e => { if (e.key === 'Escape') close(); };
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) close(); });
  document.addEventListener('keydown', k); document.body.append(d);
  (d.querySelector('[autofocus]') || d.querySelector('button, textarea, input'))?.focus();
  return { d, close };
}
const enhed = () => {
  const u = navigator.userAgent, os = /iPhone/.test(u) ? 'iPhone' : /iPad|Macintosh.*Mobile/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : /Linux/.test(u) ? 'Linux' : 'Andet';
  const br = /Edg\//.test(u) ? 'Edge' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : 'Andet';
  const app = matchMedia('(display-mode: standalone)').matches || navigator.standalone ? ', installeret' : '';
  return `${os}, ${br}${app}, ${innerWidth}×${innerHeight}`;
};
function feedback(fejl) {
  TRACK('feedback_aabnet');
  const side = (fejl ? `${location.hash.slice(1)} · kort ${fejl.nr}: ${fejl.h}` : location.hash.slice(1) || 'hjem').slice(0, 200);
  const { d, close } = dialog(`<form class="fbf" novalidate><div class="eyebrow">Beta</div><h2>${fejl ? 'Hvad er forkert?' : 'Hvad skal Origo vide?'}</h2>
    <p class="mut">${fejl ? `${esc(fejl.h)}` : 'Fejl, idéer og ros hjælper alle sammen. Siden, du står på, sendes med, så det er let at finde.'}</p>
    <fieldset class="fbt"><legend>Hvad drejer det sig om?</legend>
      ${['Fejl', 'Idé', 'Ros', 'Andet'].map((t, i) => `<label><input type="radio" name="type" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
    <label>Din besked<textarea name="tekst" maxlength="2000" autofocus placeholder="Fx: 3D-modellen hakker på min telefon, når jeg skræller lag."></textarea></label>
    <label>E-mail <span class="mut" style="font-weight:400">(valgfri, hvis jeg må svare dig)</span><input type="email" name="email" maxlength="160" autocomplete="email" value="${esc(CLOUD.user?.email || '')}"></label>
    <div class="accr"><button class="btn acc" type="submit">Send</button><button class="btn" type="button" data-x>Annullér</button></div>
    <p class="accm" role="status"></p></form>`);
  const f = d.querySelector('form'), m = d.querySelector('.accm'), vis = (t, c) => { m.textContent = t; m.className = 'accm ' + (c || ''); };
  f.oninput = () => { if (m.classList.contains('fejl')) vis(''); };
  f.onsubmit = async e => {
    e.preventDefault();
    const x = new FormData(f), tekst = String(x.get('tekst')).trim(), email = String(x.get('email')).trim() || null;
    if (!tekst) return vis('Skriv lidt om, hvad du har oplevet.', 'fejl');
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return vis('Tjek din e-mail, eller lad feltet stå tomt.', 'fejl');
    const cfg = window.OVB_CONFIG || {}, b = f.querySelector('[type=submit]'); b.disabled = true; vis('Sender …');
    try {
      const r = await fetch(cfg.supabaseUrl + '/rest/v1/beta_besked', { method: 'POST',
        headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ type: x.get('type'), tekst, side, enhed: enhed(), email }) });
      if (!r.ok) throw new Error(r.status);
      vis('Tak! Din besked er sendt.', 'ok'); f.querySelector('textarea').value = ''; setTimeout(close, 1600);
    } catch (err) { vis('Beskeden kunne ikke sendes lige nu. Prøv igen om lidt.', 'fejl'); b.disabled = false; }
  };
}
function velkomst(tving) {
  let set = false; try { set = localStorage.getItem('origo-velkommen') === '1'; } catch (e) { }
  if (tving) { studieDialog(false); return; }
  if (set || S.udd || /^#(gennemsyn|kroppen|medregn|undersoeg|labsvar|billedtjek|hjemmet|anderledes|foelg|lommekort|samtale|proeve|program|uge|skader|makker|dyst\/kode|dagens\/(?!ekstra))/.test(location.hash)) return; // et link fra en ven går direkte til patienten
  studieDialog(true);
}

// ---------- skræl lag i 3D ----------
function skraelInfo(v, peel, out, back, skjulNavne) {
  if (peel) {
    const navne = v.skrael();
    out.innerHTML = navne.length ? (skjulNavne ? `<span class="mut">Lag ${v.antalLag()} er skrællet af (${navne.length} ${navne.length === 1 ? 'muskel' : 'muskler'}). Drej modellen for at skrælle fra en anden side.</span>` : `<span class="mut">Lag ${v.antalLag()} fjernet:</span> ${navne.map(n => `<span class="la">${esc(n)}</span>`).join(', ')}. <span class="mut">Drej modellen for at skrælle fra en anden side.</span>`)
      : '<span class="mut">Der er ikke flere muskler at skrælle fra denne vinkel. Drej modellen, eller læg et lag tilbage.</span>';
  } else {
    const n = v.laegTilbage();
    out.innerHTML = `<span class="mut">${n ? `Lag ${n + 1} er lagt tilbage. ${n} lag er stadig skrællet af.` : 'Alle lag er lagt tilbage.'}</span>`;
  }
  back.disabled = !v.antalLag();
}

// ---------- lektion ----------
const MND = ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];
function tjekLinje(id) {
  const t = (OB.TJEK || {})[id], m = t && /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.dato || '');
  if (!t || !t.af || !m) return '<p class="tjek" title="Lektionen er skrevet til Origo og er ikke gennemlæst af en fagperson endnu.">Ikke fagligt tjekket endnu</p>';
  return `<p class="tjek ok"><span>✓ Fagligt gennemlæst af <b>${esc(t.af)}</b>${t.titel ? `, ${esc(t.titel)}` : ''} · ${+m[3]}. ${MND[+m[2] - 1]} ${m[1]}</span></p>`;
}
function lesson(kap, i) {
  TRACK('lektion_start', kap);
  const K = KAP[kap], L = LES(kap), l = L[i], id = `${kap}-${i + 1}`; S.sidst = id; save();
  const t3 = l.tredje;
  app.innerHTML = `<div class="lesson">
  <aside class="lside" aria-label="Lektioner i ${esc(K.titel)}">
    <a href="#${kap}" class="eyebrow" style="text-decoration:none">Kapitel ${K.nr} · ${esc(K.titel)}</a>
    <div class="bar"><i style="width:${Math.round(lessonDone(kap) / L.length * 100)}%"></i></div>
    <ol>${L.map((x, j) => `<li><a href="#${kap}-${j + 1}"${j === i ? ' aria-current="page"' : ''}><span class="nr">${x.nr}</span>${esc(x.titel)}${S.done[`${kap}-${j + 1}`] ? '<span class="ok">✓</span>' : ''}</a></li>`).join('')}</ol>
  </aside>
  <article class="lart">
    <div><div class="kick">Lektion ${l.nr} · ca. ${l.min} minutter · +40 XP</div><h1 style="margin-top:6px">${esc(l.titel)}</h1><p class="lead">${esc(l.intro)}</p><a class="btn acc kvstart" href="#${id}/kort">Tag lektionen som kort</a>${tjekLinje(id)}${(() => { const r = relSlides(l); return r.length ? `<p class="urel"><b>Dine slides om dette:</b> ${r.map(x => `<a href="${x.href}" data-rel="slides">${esc(x.titel)}</a>`).join(' · ')}</p>` : ''; })()}</div>
    <figure class="fig" style="margin:0${l.plancher.length || l.anim || t3 ? '' : ';display:none'}">
      <div class="ftabs" role="tablist">${l.anim ? '<button role="tab" aria-selected="true" data-t="an">Animation</button>' : ''}<button role="tab" aria-selected="${!l.anim}" data-t="pl">Plancher</button>${t3 ? '<button role="tab" aria-selected="false" data-t="3d">3D-model</button>' : ''}<span class="sp note" id="fHint">Tryk på planchen for at zoome</span></div>
      <div id="fBody"></div>
    </figure>
    ${l.afsnit.map(a => `<section class="sect"><h2>${esc(a.h)}</h2>${a.p}</section>`).join('')}
    ${l.strukturer.length ? `<section><h2 style="margin-bottom:14px">Musklerne</h2><div class="mgrid">${l.strukturer.map(k => mcard(k, true)).join('')}</div></section>` : ''}
    ${l.nerver ? `<section><h2 style="margin-bottom:14px">Nerverne</h2><div class="mgrid">${l.nerver.map(ncard).join('')}</div></section>` : ''}
    <section class="klin"><h2>I klinikken</h2>${l.klinik}</section>
    ${noteBox(id)}
    <section class="card brug" id="brug"></section>
    <section class="card quiz" id="quiz" aria-live="polite"></section>
    <nav style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">${i > 0 ? `<a class="btn ghost" href="#${kap}-${i}">← ${esc(L[i - 1].titel)}</a>` : '<span></span>'}${i < L.length - 1 ? `<a class="btn ghost" href="#${kap}-${i + 2}">${esc(L[i + 1].titel)} →</a>` : ''}</nav>
  </article></div>`;
  eksLoad().then(() => { const el = $('#brug'); if (!el) return; const E = eksForLekt(kap, i + 1); el.innerHTML = `<h2>Brug det her</h2><div class="echips"><a class="chip" href="#tutor/${kap}/${encodeURIComponent(l.titel)}">Spørg om lektionen</a><a class="chip" href="#oev">Øv kortene</a>${((OB.LAESOGSAA || {})[kap] || []).filter(k => KAP[k] && mitKap(KAP[k])).slice(0, 2).map(k => `<a class="chip" href="#${k}">${LANG === 'en' ? 'Read also' : 'Læs også'}: ${esc(KAP[k].titel)}</a>`).join('')}${E.map(e => `<a class="chip" href="#eks/${esc(e.id)}">Eksamen: ${esc(e.titel)}</a>`).join('')}<a class="chip" href="#overblik">Se din fremgang</a></div>`; });
  const fig = { tab: l.anim ? 'an' : 'pl', p: 0, v: null };
  const body = $('#fBody');
  function plates() {
    const pid = l.plancher[fig.p], p = OB.PLANCHER[pid]; if (!p) { body.innerHTML = '<p class="mut">Der er ingen figurer til denne lektion endnu.</p>'; return; }
    body.innerHTML = `<div class="plate"><button class="pimg${innerWidth < 700 && /\.svg$/.test(src(pid)) ? ' mob' : ''}" id="pBig" aria-label="Åbn ${esc(p.t)} i fuld størrelse"><img src="${src(pid)}" alt="${esc(p.t)}"></button>
      <div class="pcap"><b>${p.sv ? 'Illustration' : p.os ? 'OpenStax' : p.src ? 'Diagram' : 'Fig. ' + esc(pid.slice(1).replace(/[a-z]+$/, ''))}</b> · <span>${esc(p.t)}</span>. <span>${esc(p.d)}</span>${p.os ? ' <span class="mut">CC BY-NC-SA 4.0</span>' : p.sv ? ' <span class="mut">CC BY 4.0</span>' : ''}</div>
      <div class="thumbs">${l.plancher.map((x, j) => `<button aria-pressed="${j === fig.p}" data-p="${j}" aria-label="${esc(OB.PLANCHER[x].t)}"><img src="${src(x)}" alt=""></button>`).join('')}</div></div>`;
    // På telefon kan teksten på et skema læses stort under tegningen
    const u = src(pid); if (innerWidth < 700 && /\.svg$/.test(u) && !/-m\.svg$/.test(u)) plantekst(u).then(G => { const c = body.querySelector('.pcap'); if (!G.length || l.plancher[fig.p] !== pid || !c || body.querySelector('.ptx')) return; c.insertAdjacentHTML('afterend', `<details class="ptx"><summary>Læs teksten stort</summary><div data-no-t>${G.map(g => `<p>${g.map(([b, s]) => b ? `<b>${esc(s)}</b>` : esc(s)).join('<br>')}</p>`).join('')}</div></details>`); });
    $('#pBig').onclick = () => openPlate(pid, l.plancher);
    if (l.plancher.length > 1) { $('#pBig').insertAdjacentHTML('afterend', `<button class="pnav pv" aria-label="Forrige planche"${fig.p ? '' : ' disabled'}>‹</button><button class="pnav nx" aria-label="Næste planche"${fig.p < l.plancher.length - 1 ? '' : ' disabled'}>›</button>`); body.querySelector('.pv').onclick = () => step(-1); body.querySelector('.nx').onclick = () => step(1); swipe($('#pBig'), step); }
    body.querySelector('.thumbs').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { fig.p = +b.dataset.p; plates(); } };
    $('#fHint').textContent = l.plancher.length > 1 ? innerWidth < 700 ? `Planche ${fig.p + 1} af ${l.plancher.length}` : `Planche ${fig.p + 1} af ${l.plancher.length} · swipe eller brug piletasterne` : 'Tryk på planchen for at zoome';
  }
  function step(d) { const j = fig.p + d; if (fig.tab !== 'pl' || j < 0 || j >= l.plancher.length) return; fig.p = j; plates(); }
  // Pile til siden blader i lektionens plancher, når man ikke skriver i et felt.
  const pil = e => { if (!body.isConnected) return document.removeEventListener('keydown', pil); if (!lb.hidden || $('#acc') || e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
  document.addEventListener('keydown', pil);
  async function three(sel) {
    body.innerHTML = `<div class="v3" id="v3"></div><div class="v3bar">
      <button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button><button class="pill" data-v="top">Oppefra</button>
      ${(t3.skjul || []).map(k => `<button class="pill" data-h="${k}" aria-pressed="false">Vis ${esc(nameOf(k).replace(/^Mm?\. /, ''))}</button>`).join('')}
      <button class="pill skr" id="vPeel">Skræl et lag</button><button class="pill" id="vBack" disabled>Læg lag tilbage</button>
      <button class="pill" id="vHide">Skjul valgt</button><button class="pill" id="vShow" disabled>Vis skjulte</button>
      <button class="pill" id="vOnly" aria-pressed="false">Kun valgt + knogler</button><button class="pill" id="vReset">Nulstil</button></div>
      <div class="v3sel" id="v3sel"><span class="mut">Træk for at dreje. Tryk på en muskel for at se, hvad den hedder. Lysegrøn = valgt, rød = lektionens fokus.</span></div>`;
    $('#fHint').textContent = K.side || 'Højre side';
    fig.v = await mount($('#v3'), { both: t3.both || K.both, vis: t3.vis, fokus: t3.fokus, skjul: t3.skjul, frameKeys: t3.frame, view: t3.view, name: k => N(nameOf(k)), onPick: k => pickInfo(k) });
    if (!fig.v) return;
    fig.v.fjernModus(true);
    const LG = { n: 'Nerver', kar: 'Kar', led: 'Ledbånd og kapsler' }, ly = fig.v.layers();
    if (ly.length) body.querySelector('#vReset').insertAdjacentHTML('beforebegin', ly.map(l => `<button class="pill lag" data-l="${l}" aria-pressed="false"><i class="dot ${l}"></i>${LG[l]}</button>`).join(''));
    body.querySelector('.v3bar').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) fig.v.view(b.dataset.v);
      if (b.dataset.h) b.setAttribute('aria-pressed', fig.v.toggleHidden(b.dataset.h));
      if (b.dataset.l) b.setAttribute('aria-pressed', fig.v.layer(b.dataset.l, b.getAttribute('aria-pressed') !== 'true'));
      if (b.id === 'vOnly') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); fig.v.only(on); }
      if (b.id === 'vHide') { const n = fig.v.skjulValgt(); pickInfo(null, true); $('#vShow').disabled = !n; }
      if (b.id === 'vShow') { fig.v.visSkjulte(); b.disabled = true; }
      if (b.id === 'vReset') { fig.v.reset(); pickInfo(null); $('#vBack').disabled = true; $('#vShow').disabled = true; }
      if (b.id === 'vPeel' || b.id === 'vBack') skraelInfo(fig.v, b.id === 'vPeel', $('#v3sel'), $('#vBack'));
    };
    if (sel) { fig.v.select(sel, true); pickInfo(sel, true); }
  }
  function pickInfo(k, quiet) {
    if (!quiet && fig.v) fig.v.select(k);
    $('#v3sel').innerHTML = k ? valgtInfo(k) : '<span class="mut">Intet valgt. Tryk på en struktur i modellen.</span>';
  }
  function tab(t, sel) {
    fig.tab = t; $$('.ftabs [data-t]').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    t === 'pl' ? plates() : t === 'an' ? anim() : three(sel);
  }
  async function anim() {
    body.innerHTML = '';
    $('#fHint').textContent = l.anim === 'hjerte' ? 'Træk i grafen for at spole' : 'Træk i fingeren eller skyderen';
    const m = await import(`./anim/${l.anim}.js`);
    if (fig.tab === 'an' && body.isConnected) m.mount(body);
  }
  $('.ftabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b && b.dataset.t !== fig.tab) tab(b.dataset.t); };
  app.querySelectorAll('[data-show3d]').forEach(b => b.onclick = () => { $('.fig').scrollIntoView({ behavior: 'smooth', block: 'start' }); if (fig.tab === '3d' && fig.v) { fig.v.select(b.dataset.show3d, true); pickInfo(b.dataset.show3d, true); } else tab('3d', b.dataset.show3d); });
  l.anim ? anim() : plates();
  noteWire(id, l.titel);
  quiz(kap, i);
}

// Lektioner uden håndskrevne kort får dem lavet af deres egen tekst: ét afsnit pr. kort, og efter hvert afsnit det spørgsmål, der passer bedst til det, man lige har læst.
function autoKort(kap, i) {
  const l = LES(kap)[i], rens = s => String(s || '').replace(/<[^>]+>/g, ' ').toLowerCase(), ord = s => new Set(rens(s).match(/[a-zæøåé]{5,}/g) || []);
  const Q = l.quiz.map((q, j) => {
    if (q.fig) return null;
    const m = q.t === 'par' || q.t === 'raek' ? flervalg(kap, i, j, q) : null;
    if (!m && !(Array.isArray(q.a) && q.r !== undefined)) return null;
    if (m && !m.d.length) return null;
    return { ...(m ? { q: m.q, html: true, a: [m.a, ...shuf(m.d).slice(0, 3)], r: 0, x: q.x || '' } : q), fid: `q:${kap}-${i + 1}:${j}`, w: ord(`${m ? m.q + ' ' + m.a : q.q + ' ' + q.a[q.r]} ${q.x}`) };
  }).filter(Boolean);
  const pl = l.plancher || [], kort = [{ k: 'info', pl: pl[0], h: l.titel, p: esc(l.intro) }], brugt = new Set(), max = 6;
  l.afsnit.forEach((a, n) => {
    kort.push({ k: 'info', pl: pl[n + 1], h: a.h, html: a.p });
    const laest = ord(a.h + ' ' + a.p); let bedst = -1, sc = .34;
    Q.forEach((q, j) => { if (brugt.has(j) || !q.w.size) return; const s = [...q.w].filter(x => laest.has(x)).length / q.w.size; if (s > sc) { sc = s; bedst = j; } });
    if (bedst >= 0 && brugt.size < max) { brugt.add(bedst); kort.push({ k: 'quiz', n: bedst }); }
  });
  if (l.klinik) kort.push({ k: 'info', fag: 'I praksis', h: 'Brug det i praksis', html: l.klinik });
  Q.forEach((q, j) => { if (!brugt.has(j) && brugt.size < max) { brugt.add(j); kort.push({ k: 'quiz', n: j }); } });
  return { ...l, quiz: Q, kort };
}
// Lektionen som små kort (kort.js). Adresse: #<kapitel>-<nr>/kort
function lessonKort(kap, i) {
  const L = LES(kap), l = L[i].kort ? L[i] : autoKort(kap, i), id = `${kap}-${i + 1}`; S.sidst = id; save(); TRACK('lektion_start', kap);
  const m = S.midt && S.midt.id === id && !S.done[id] && S.midt.n === l.kort.length ? S.midt.i : 0;
  kortvis({ app, l, id, src, esc, swipe, shuf, toast, start: m, trin: (i, n) => { if (S.done[id]) return; S.midt = i >= 1 && i < n ? { id, i, n, d: dayStr() } : S.midt?.id === id ? {} : S.midt; save(); }, titel: p => OB.PLANCHER[p]?.t || '', mening: () => feedback(), meld: (nr, h) => feedback({ nr, h }),
    plan: PLAN().iPlan(id) ? LANG === 'en' ? 'Continue with my plan' : 'Videre i min plan' : '', naeste: L[i + 1] ? { id: `${kap}-${i + 2}/kort`, titel: L[i + 1].titel } : null,
    svar: (ok, f) => { touch(ok ? 10 : 0); TRACK(ok ? 'quiz_ok' : 'quiz_fejl', kap); if (!ok) noteFejl(f.id, { k: kap, q: f.q, a: f.a, d: f.d, x: f.x }); else if (S.fejl[f.id]) { grade(f.id, true, 1); save(); } },
    faerdig: () => { const first = !S.done[id]; S.done[id] = true; if (S.midt?.id === id) S.midt = {}; touch(first ? 40 : 0); if (first) TRACK('lektion_faerdig', kap); return first; } });
}
// Alt det vigtigste om en struktur, man har valgt i 3D: muskel, knogle eller nerve. Bruges i lektioner, Opslag og Kroppen.
const NERVN = x => x.toLowerCase().replace(/^nervus /, 'n. ').replace(/ (dexter|sinister)$/, '').trim();
const nervFor = k => k.startsWith('n:') ? Object.values(OB.NERVER).find(n => NERVN(n.n) === NERVN(k.slice(2))) : null;
function fakta(k) {
  const m = OB.MUSKLER[k], b = OB.KNOGLER[k], n = nervFor(k);
  const L = m ? [['Udspring', esc(m.o)], ['Hæfte', esc(m.i)], ['Nerve', `${esc(m.inn)} <span class="rod">${esc(m.rod)}</span>`], ['Funktion', esc(m.f)]]
    : b ? [['Fremspring', esc(b.punkter.join(', '))]]
    : n ? [['Rødder', `<span class="rod">${esc(n.rod)}</span>`], ['Forsyner', esc(n.til)], ...(n.note ? [['Husk', esc(n.note)]] : [])] : [];
  return L.length ? `<dl class="facts">${L.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>` : '';
}
const valgtInfo = k => `<b class="la" style="font-size:20px">${esc(nameOf(k))}</b>${OB.KNOGLER[k] ? ` · ${esc(OB.KNOGLER[k].da)}` : k.includes(':') ? ` · <span class="mut">${KIND[k[0]] || ''}</span>` : ''}${fakta(k)}`;
function mcard(k, btn) {
  const m = OB.MUSKLER[k];
  return `<div class="card mcard"><div class="eyebrow">${esc(m.g)}</div><h3>${esc(m.n)}</h3>
  <dl class="facts"><dt>Udspring</dt><dd>${esc(m.o)}</dd><dt>Hæfte</dt><dd>${esc(m.i)}</dd><dt>Innervation</dt><dd>${esc(m.inn)} <span class="rod">${esc(m.rod)}</span></dd><dt>Funktion</dt><dd>${esc(m.f)}</dd></dl>
  ${btn && OB.MUSKLER[k].r3 !== false ? `<button class="btn ghost" data-show3d="${k}" style="align-self:flex-start;min-height:40px">Vis i 3D</button>` : ''}</div>`;
}
function ncard(k) {
  const n = OB.NERVER[k];
  return `<div class="card mcard"><div class="eyebrow">${esc(n.fra)}</div><h3>${esc(n.n)}</h3>
  <dl class="facts"><dt>Rødder</dt><dd><span class="rod">${esc(n.rod)}</span></dd><dt>Forsyner</dt><dd>${esc(n.til)}</dd>${n.note ? `<dt>Husk</dt><dd>${esc(n.note)}</dd>` : ''}</dl></div>`;
}

const figHtml = q => q && q.fig && OB.FIG && OB.FIG[q.fig] ? `<figure class="qfig">${OB.FIG[q.fig]}</figure>` : '';
// Efter et forkert svar: dit svar over for det rigtige, og genveje til lektionen og tutoren (tutoren er ikke AI, den finder kun i Origos egne tekster).
function fejlHjaelp(kap, q, valgt, rigtigt, tilbage, les) {
  const sp = encodeURIComponent(String(q).replace(/<[^>]+>/g, '').slice(0, 160)), ex = encodeURIComponent(String(rigtigt).replace(/<[^>]+>/g, '').slice(0, 140)), bo = les || kap + '-';
  return `<div class="fh"><div class="fha">${tilbage ? '<button type="button" class="btn line" data-fh="les">Læs lektionen igen</button>' : ''}<a class="btn line" data-fh="tut" href="#tutor/alt/${sp}/go/${ex}/${encodeURIComponent(bo)}">Spørg tutoren om det</a></div></div>`;
}
function quiz(kap, i) {
  const L = LES(kap), l = L[i], id = `${kap}-${i + 1}`;
  const box = $('#quiz'); const st = { i: 0, ok: 0, picked: null };
  const order = l.quiz.map(q => { if (q.t === 'raek' || q.t === 'par') return { ...q }; const m = q.a.map((a, j) => ({ a, r: j === q.r })); return { ...q, o: q.fast ? m : shuf(m) }; });
  const head = q => `<div class="qhead"><h2>Tjek dig selv <span style="font:600 14px var(--sans);color:var(--acc-ink)">+10 XP pr. rigtigt svar</span></h2><span class="mut small">${st.i + 1} af ${order.length}</span></div><p class="qq">${esc(q.q)}</p>`;
  const fin = (q, ok) => { q.ok = ok; st.picked = ok ? 1 : 0; if (ok) st.ok++; touch(ok ? 10 : 0); draw(); $('#qNext')?.focus(); };
  const efter = q => `<div class="expl${q.ok ? '' : ' bad'}"><b>${q.ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(q.x)}</div><div><button class="btn acc" id="qNext">${st.i + 1 < order.length ? 'Næste spørgsmål' : 'Se resultat'}</button></div>`;
  function special(q) {
    const done = st.picked !== null, n = (q.t === 'raek' ? q.a : q.p).length;
    if (q.t === 'raek') {
      q.o ||= shuf(q.a.map((t, i) => ({ t, i }))); q.seq ||= [];
      box.innerHTML = head(q) + (done ? `<ol class="seqv" style="margin:0 0 12px;padding-left:22px">${q.a.map((t, i) => `<li class="${q.seq[i] === i ? 'ok' : ''}">${esc(t)}</li>`).join('')}</ol>${efter(q)}`
        : `<p class="mut small" style="margin:0 0 6px">Tryk på trinnene i rigtig rækkefølge, første trin først.</p><ol style="margin:0 0 10px;padding-left:22px">${q.seq.map(i => `<li>${esc(q.a[i])}</li>`).join('')}</ol><div class="opts" role="group">${q.o.filter(o => !q.seq.includes(o.i)).map(o => `<button class="opt" data-j="${o.i}">${esc(o.t)}</button>`).join('')}</div>${q.seq.length ? '<div><button class="btn ghost" id="qUndo">Fortryd sidste</button></div>' : ''}`);
      box.querySelector('.opts') && (box.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; q.seq.push(+b.dataset.j); if (q.seq.length === n) fin(q, q.seq.every((x, k) => x === k)); else special(q); });
      $('#qUndo') && ($('#qUndo').onclick = () => { q.seq.pop(); special(q); });
    } else {
      q.ro ||= shuf(q.p.map(p => p[1])); q.sel ||= [];
      box.innerHTML = head(q) + (done ? `<div style="margin:0 0 12px">${q.p.map((p, k) => `<div class="expl${q.sel[k] === p[1] ? '' : ' bad'}" style="margin:4px 0"><b>${esc(p[0])}</b> → ${esc(p[1])}${q.sel[k] === p[1] ? ' ✓' : ` <span class="mut">(du valgte: ${esc(q.sel[k] || 'intet')})</span>`}</div>`).join('')}</div>${efter(q)}`
        : `<p class="mut small" style="margin:0 0 6px">Vælg det, der hører til.</p>${q.p.map((p, k) => `<label style="display:flex;flex-direction:column;gap:4px;margin:10px 0"><b style="font-weight:600">${esc(p[0])}</b><select data-k="${k}" style="min-height:44px;font:inherit;width:100%;border-radius:10px;padding:0 10px"><option value="">Vælg …</option>${q.ro.map(r => `<option${q.sel[k] === r ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select></label>`).join('')}<div style="margin-top:10px"><button class="btn acc" id="qCheck">Tjek</button></div>`);
      box.querySelectorAll('select').forEach(el => el.onchange = () => { q.sel[+el.dataset.k] = el.value; });
      $('#qCheck') && ($('#qCheck').onclick = () => { if (q.p.some((_, k) => !q.sel[k])) { toast('Vælg et svar til hver linje.'); return; } fin(q, q.p.every((p, k) => q.sel[k] === p[1])); });
    }
  }
  function draw() {
    if (st.i >= order.length) {
      const medFoer = medalje(id), best = Math.max(st.ok, S.quiz[id]?.best || 0); S.quiz[id] = { best, of: order.length }; const medNu = medalje(id), medNy = medNu && medNu !== medFoer;
      const first = !S.done[id]; S.done[id] = true; touch(first ? 40 : 0); if (first) TRACK('lektion_faerdig', kap);
      const eg = [...kapListe(), ...kapTvaer()].filter(k => KAP[k.id]), nxk = eg[eg.findIndex(k => k.id === kap) + 1];
      const next = i + 1 < L.length ? `<a class="btn acc" href="#${kap}-${i + 2}">Næste lektion: ${esc(L[i + 1].titel)}</a>`
        : `<a class="btn acc" href="#oev" id="qOev">Øv hele kapitlet</a>${nxk ? `<a class="btn ghost" href="#${nxk.id}-1">Næste kapitel: ${esc(nxk.titel)}</a>` : ''}`;
      box.innerHTML = `<div class="qhead"><h2>Lektionen er gennemført</h2><span class="chip acc">${st.ok} af ${order.length} rigtige${first ? ' · +40 XP' : ''}</span></div>
        <p style="margin:0;color:var(--ink2)">${st.ok === order.length ? 'Alt rigtigt. Kortene fra lektionen kommer med i din repetition.' : 'Det, du svarede forkert på, kommer igen i repetitionen.'}</p>
        ${medNu ? `<div class="medr${medNy ? ' ny' : ''}">${medSvg(medNu, 40)}<b>${medNavn(medNu)}</b><span class="mut">${medNy ? 'Ny medalje!' : 'Din bedste medalje i lektionen'}</span></div>` : ''}
        ${medNu === 'guld' ? '' : `<p class="mut small" style="margin:6px 0 0">Alt rigtigt giver guld. Du kan tage testen igen.</p>`}
        <div class="sfin"><span class="sflam"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1 1 1.5 2 1.5C11 8 10.5 5.5 12 3z"/></svg></span><b>${streak()} ${streak() === 1 ? 'dag' : 'dage'} i træk</b><span class="mut">Kom tilbage i morgen, så holder du rækken.</span></div>
        ${S.eksamen || S.exLuk ? '' : `<div class="exq"><label for="exQ">Hvornår er din eksamen? Så kan Origo tilpasse din plan.</label><div><input id="exQ" type="date"><button class="btn line" id="exQok">Gem</button><button class="btn ghost" id="exQno">Ikke nu</button></div></div>`}
        <div class="done">${next}<button class="btn ghost" id="qAgain">Tag testen igen</button></div>`;
      $('#exQok') && ($('#exQok').onclick = () => { const v = $('#exQ').value; if (!v) return; S.eksamen = v; save(); $('.exq').remove(); toast('Eksamensdato gemt.'); });
      $('#exQno') && ($('#exQno').onclick = () => { S.exLuk = 1; save(); $('.exq').remove(); });
      $('#qAgain').onclick = () => { st.i = 0; st.ok = 0; st.picked = null; order.forEach(o => { if (o.t === 'raek' || o.t === 'par') { o.seq = null; o.sel = null; o.o = null; o.ro = null; } }); draw(); };
      $('#qOev') && ($('#qOev').onclick = () => { S.scope = kap; S.scope3d = kap; pmode = 'kort'; save(); });
      return;
    }
    const q = order[st.i], done = st.picked !== null;
    if (q.t === 'raek' || q.t === 'par') { special(q); $('#qNext') && ($('#qNext').onclick = () => { st.i++; st.picked = null; draw(); }); return; }
    box.innerHTML = `<div class="qhead"><h2>Tjek dig selv <span style="font:600 14px var(--sans);color:var(--acc-ink)">+10 XP pr. rigtigt svar</span></h2><span class="mut small">${st.i + 1} af ${order.length}</span></div>
      <p class="qq">${esc(q.q)}</p>${figHtml(q)}
      <div class="opts" role="group">${q.o.map((o, j) => `<button class="opt${done ? (o.r ? ' right' : j === st.picked ? ' wrongo' : '') : ''}" data-j="${j}"${done ? ' aria-disabled="true"' : ''}>${String.fromCharCode(97 + j)}) ${esc(o.a)}${done && o.r ? ' ✓' : ''}</button>`).join('')}</div>
      ${done ? `<div class="expl${q.o[st.picked].r ? '' : ' bad'}"><b>${q.o[st.picked].r ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(q.x)}</div>${q.o[st.picked].r ? '' : fejlHjaelp(kap, q.q, q.o[st.picked].a, q.o.find(o => o.r).a, true, id)}<div><button class="btn acc" id="qNext">${st.i + 1 < order.length ? 'Næste spørgsmål' : 'Se resultat'}</button></div>` : ''}`;
    box.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || st.picked !== null) return;
      st.picked = +b.dataset.j; const ok = q.o[st.picked].r; if (ok) st.ok++; touch(ok ? 10 : 0); TRACK(ok ? 'quiz_ok' : 'quiz_fejl', kap);
      const fid = `q:${id}:${st.i}`, orig = l.quiz[st.i];
      if (!ok && orig) noteFejl(fid, { k: kap, q: orig.q, a: orig.a[orig.r], d: orig.a.filter((_, j) => j !== orig.r), x: orig.x });
      else if (ok && S.fejl[fid]) { grade(fid, true, 1); save(); }
      draw(); $('#qNext')?.focus();
    };
    $('#qNext') && ($('#qNext').onclick = () => { st.i++; st.picked = null; draw(); });
    box.querySelector('[data-fh=tut]') && box.querySelector('[data-fh=tut]').addEventListener('click', () => TRACK('fejl_tutor', kap));
    box.querySelector('[data-fh=les]') && (box.querySelector('[data-fh=les]').onclick = () => { TRACK('fejl_laes', kap); ($('#lesTop') || $('h1') || document.body).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }
  draw();
}

// ---------- øv ----------
let pmode = 'kort';
function practice() {
  const scopes = pmode === 'eks' ? KAPS.filter(mitKap).map(k => [k.id, k.titel]) : pmode === 'kort' ? [['alt', 'Alle kapitler'], ...(S.mine.length ? [['egne', 'Egne kort']] : []), ...KAPS.filter(mitKap).map(k => [k.id, k.titel])] : pmode === '3d' || pmode === 'anat' ? [...(pmode === 'anat' ? [['alle', 'Alle kapitler']] : []), ...KAPS.filter(k => k.r3d && kapSyn3(k)).map(k => [k.id, k.titel])] : [];
  if ((pmode === '3d' || pmode === 'anat') && scopes.length && !scopes.some(([id]) => id === S.scope3d)) S.scope3d = scopes[0][0];
  if (pmode === 'eks' && scopes.length && !scopes.some(([id]) => id === S.scopeEks)) S.scopeEks = scopes[0][0];
  const cur = pmode === 'kort' ? S.scope : pmode === 'eks' ? S.scopeEks : S.scope3d;
  const er3 = pmode === '3d' || pmode === 'anat', vaelg = `<div class="scopew" style="margin:${er3 ? '14px 0 0' : '-8px 0 20px'}"${scopes.length ? '' : ' hidden'}><label class="mut small" for="scopeSel">Kapitel</label><select id="scopeSel" class="scopesel" aria-label="Vælg kapitel">${scopes.map(([id, t]) => `<option value="${id}"${id === cur ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`;
  app.innerHTML = `<div class="prac"><div class="kick">Øvelser</div><h1>${pmode === 'anat' ? 'Anatomi-quiz' : pmode === '3d' ? 'Find i 3D' : 'Øv dig'}</h1>${er3 ? vaelg : dystKort(S, dayStr(), esc, LANG === 'en')}
    <div class="ovk"><div id="pBody"></div>
    <div class="ovm"><h2>Kort og quiz</h2><div class="modes" role="group" aria-label="Vælg øvelse"><button class="mode" data-m="kort" aria-pressed="${pmode === 'kort'}">Dagens repetition</button><button class="mode" data-m="anat" aria-pressed="${pmode === 'anat'}">Anatomi-quiz</button><button class="mode" data-m="3d" aria-pressed="${pmode === '3d'}">Find i 3D</button><button class="mode" data-m="eks" aria-pressed="${pmode === 'eks'}">Eksamenstilstand</button><button class="mode" data-m="egne" aria-pressed="${pmode === 'egne'}">Egne kort</button></div>
    ${er3 ? '' : vaelg}
    </div>${oevPatienter()}</div></div>`;
  $('.modes').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { pmode = b.dataset.m; history.replaceState(null, '', pmode === 'anat' ? '#oev/anat' : '#oev'); practice(); scrollTo(0, 0); } };
  $('#scopeSel').onchange = e => { const v = e.target.value; if (pmode === 'kort') S.scope = v; else if (pmode === 'eks') S.scopeEks = v; else S.scope3d = v; save(); practice(); };
  pmode === 'kort' ? cardRound() : pmode === 'eks' ? eksTilstand(S.scopeEks) : pmode === 'egne' ? mine() : pmode === 'anat' ? anatQuiz(S.scope3d) : find3d(S.scope3d);
}
// Eksamenstilstand: en blanding af spørgsmål fra ét kapitel, med tid. Svarene vises først til sidst, sammen med de lektioner, du bør læse igen.
let EKS = null;
function eksTilstand(kap) {
  const body = $('#pBody'); if (EKS && EKS.t) clearInterval(EKS.t); EKS = null;
  // Rækkefølge- og parspørgsmål gøres til flervalg, så de kan indgå: et par bliver "hvad hører sammen med …", en række "hvad kommer lige efter …".
  const eksQ = q => {
    if (q.t === 'par' && q.p && q.p.length >= 3) { const i = Math.floor(Math.random() * q.p.length), [l, r] = q.p[i], d = shuf([...new Set(q.p.map(x => x[1]))].filter(x => x !== r)).slice(0, 3); return { q: `${q.q}: ${l}`, a: [r, ...d], r: 0, x: q.x || '' }; }
    if (q.t === 'raek' && q.a && q.a.length >= 4) { const i = Math.floor(Math.random() * (q.a.length - 1)), d = shuf(q.a.filter((_, j) => j !== i && j !== i + 1)).slice(0, 3); return { q: `${q.q} Hvad kommer lige efter: ${q.a[i]}?`, a: [q.a[i + 1], ...d], r: 0, x: q.x || '' }; }
    return null;
  };
  const pool = []; (LES(kap) || []).forEach((l, li) => l.quiz.forEach((q, qi) => { if (q.t === 'raek' || q.t === 'par') { if ((q.t === 'par' ? q.p && q.p.length >= 3 : q.a && q.a.length >= 4)) pool.push({ li, qi, q, conv: true }); } else if (q.a && q.a.length > 1) pool.push({ li, qi, q }); }));
  const N = Math.min(20, pool.length), tid = N * 75;
  if (N < 5) { body.innerHTML = `<div class="card"><h2 style="font-size:22px">For få spørgsmål</h2><p class="mut">Dette kapitel har ikke nok spørgsmål til en eksamen endnu.</p></div>`; return; }
  const mmss = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
  body.innerHTML = `<div class="card quiz"><h2 style="font-size:22px">Eksamenstilstand</h2><p style="margin:0 0 6px;color:var(--ink2)">${N} spørgsmål fra ${esc(KAP[kap].titel)} på ${mmss(tid)} minutter. Du ser først svarene til sidst, og bagefter får du en liste over de lektioner, du bør læse igen.</p><div class="done"><button class="btn acc" id="eksGo">Start eksamen</button></div></div>`;
  $('#eksGo').onclick = () => {
    const sæt = shuf(pool).slice(0, N).map(p0 => { const p = p0.conv ? { ...p0, q: eksQ(p0.q) } : p0, m = p.q.a.map((a, j) => ({ a, r: j === p.q.r })); return { ...p, o: p.q.fast ? m : shuf(m), v: null }; });
    const E = EKS = { i: 0, left: tid, t: null }, ud = () => { clearInterval(E.t); slut(); };
    const draw = () => {
      if (!document.body.contains(body) || EKS !== E) return clearInterval(E.t);
      const p = sæt[E.i];
      body.innerHTML = `<div class="card quiz"><div class="qhead"><span class="eyebrow">Eksamen</span><span class="mut small"><b id="eksT">${mmss(E.left)}</b> · ${E.i + 1} af ${N}</span></div><div class="bar"><i style="width:${E.i / N * 100}%"></i></div>
        <p class="qq">${esc(p.q.q)}</p>${figHtml(p.q)}<div class="opts" role="group">${p.o.map((o, j) => `<button class="opt${p.v === j ? ' sel' : ''}" aria-pressed="${p.v === j}" data-j="${j}">${String.fromCharCode(97 + j)}) ${esc(o.a)}</button>`).join('')}</div>
        <div class="done">${E.i > 0 ? '<button class="btn ghost" id="eksP">Forrige</button>' : ''}${E.i + 1 < N ? '<button class="btn acc" id="eksN">Næste</button>' : '<button class="btn acc" id="eksF">Aflever</button>'}</div></div>`;
      body.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; p.v = +b.dataset.j; draw(); };
      $('#eksP') && ($('#eksP').onclick = () => { E.i--; draw(); });
      $('#eksN') && ($('#eksN').onclick = () => { E.i++; draw(); });
      $('#eksF') && ($('#eksF').onclick = () => { ud(); });
    };
    function slut() {
      EKS = null; const ok = sæt.filter(p => p.v !== null && p.o[p.v].r), forkert = sæt.filter(p => !(p.v !== null && p.o[p.v].r)), pct = Math.round(ok.length / N * 100);
      forkert.forEach(p => noteFejl(`q:${kap}-${p.li + 1}:${p.qi}`, { k: kap, q: p.q.q, a: p.q.a[p.q.r], d: p.q.a.filter((_, j) => j !== p.q.r), x: p.q.x }));
      touch(ok.length * 10); S.eksRes = S.eksRes || {}; S.eksRes[kap] = { pct, d: dayStr() }; save();
      const lekt = [...new Set(forkert.map(p => p.li))].sort((a, b) => a - b);
      body.innerHTML = `<div class="card quiz"><h2>Eksamen færdig: ${ok.length} af ${N} rigtige (${pct} %)</h2>
        ${lekt.length ? `<h3>Læs disse lektioner igen</h3><div class="done">${lekt.map(li => `<a class="btn ghost" href="#${kap}-${li + 1}">${esc(LES(kap)[li].titel)}</a>`).join('')}</div>` : '<p style="color:var(--ink2)">Alt rigtigt. Flot.</p>'}
        ${forkert.length ? `<h3>Det gik galt</h3>${forkert.map(p => `<div class="expl bad" style="margin:8px 0"><b>${esc(p.q.q)}</b><br>Dit svar: ${p.v === null ? 'intet' : esc(p.o[p.v].a)}<br>Rigtigt: ${esc(p.q.a[p.q.r])}<br><span class="mut">${esc(p.q.x)}</span></div>`).join('')}<p class="mut small">Spørgsmålene kommer igen i Dagens repetition.</p>` : ''}
        <div class="done"><button class="btn acc" id="eksAgain">Ny eksamen</button></div></div>`;
      $('#eksAgain').onclick = () => eksTilstand(kap);
    }
    E.t = setInterval(() => { E.left--; const el = $('#eksT'); if (el) el.textContent = mmss(Math.max(E.left, 0)); if (E.left <= 0) ud(); }, 1000);
    draw();
  };
}
function cardRound(faste) {
  const body = $('#pBody'), list = Array.isArray(faste) ? faste : dueList(); const st = { i: 0, ok: 0, picked: null, opts: null };
  if (!list.length) { body.innerHTML = `<div class="card"><h2 style="font-size:22px">Ingen kort i dag</h2><p class="mut">Du er helt ajour her. Kom tilbage i morgen, vælg et andet kapitel, eller prøv Find i 3D.</p></div>`; return; }
  function draw() {
    if (st.i < list.length && list[st.i].self) return drawSelf(list[st.i]);
    if (st.i >= list.length) {
      body.innerHTML = `<div class="card quiz"><h2>Runden er færdig</h2><p style="margin:0;color:var(--ink2)">${st.ok} af ${list.length} rigtige. Kortene, du svarede forkert på, kommer igen snart.</p><div class="done"><a class="btn acc" href="#hjem">Til forsiden</a>${list === faste ? '' : '<button class="btn ghost" id="again">Ny runde</button>'}</div></div>`;
      $('#again') && ($('#again').onclick = () => cardRound()); return;
    }
    const c = list[st.i]; st.opts ||= opts4(c.a, c.d); const done = st.picked !== null;
    body.innerHTML = `<div class="card quiz"><div class="qhead"><span class="eyebrow">${S.cards[c.id] ? 'Repetition' : 'Nyt kort'}${c.mine ? ' · eget kort' + (c.emne ? ' · ' + esc(c.emne) : '') : ''}</span><span class="mut small">${st.i + 1} af ${list.length} · ${st.ok} rigtige</span></div>
      <div class="bar"><i style="width:${st.i / list.length * 100}%"></i></div>
      <p class="qq" style="font-size:22px;font-family:var(--serif)">${c.q}</p>
      <div class="opts">${st.opts.map((o, j) => `<button class="opt${done ? (o === c.a ? ' right' : j === st.picked ? ' wrongo' : '') : ''}" data-j="${j}"${done ? ' aria-disabled="true"' : ''}>${esc(o)}</button>`).join('')}</div>
      ${done ? `<div class="expl${st.opts[st.picked] === c.a ? '' : ' bad'}"><b>${st.opts[st.picked] === c.a ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(c.x)}</div>${st.opts[st.picked] === c.a ? '' : fejlHjaelp((c.kaps || [])[0] && KAP[c.kaps[0]] ? c.kaps[0] : 'alt', c.q, st.opts[st.picked], c.a, false)}${kortBil(c)}<div><button class="btn acc" id="nx">Næste</button></div>` : ''}</div>`;
    body.querySelector('.kortbil')?.addEventListener('click', e => openPlate(e.currentTarget.dataset.pl, [e.currentTarget.dataset.pl]));
    body.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || st.picked !== null) return;
      st.picked = +b.dataset.j; const ok = st.opts[st.picked] === c.a; if (ok) st.ok++; grade(c.id, ok); touch(ok ? 10 : 0); draw(); $('#nx')?.focus();
    };
    $('#nx') && ($('#nx').onclick = () => { st.i++; st.picked = null; st.opts = null; draw(); });
  }
  // Egne kort er vendekort: vis spørgsmålet, vend det, og bedøm selv, om du kunne svaret.
  function drawSelf(c) {
    body.innerHTML = `<div class="card quiz"><div class="qhead"><span class="eyebrow">${S.cards[c.id] ? 'Repetition' : 'Nyt kort'} · eget kort${c.emne ? ' · ' + esc(c.emne) : ''}</span><span class="mut small">${st.i + 1} af ${list.length} · ${st.ok} rigtige</span></div>
      <div class="bar"><i style="width:${st.i / list.length * 100}%"></i></div>
      <p class="qq" style="font-size:22px;font-family:var(--serif)">${c.q}</p>
      ${st.shown ? `<div class="expl flipa"><b>Svar:</b> ${esc(c.a)}${c.x ? `<br><span class="mut">${esc(c.x)}</span>` : ''}</div>${c.m3 && has3d(c.m3) ? '<div class="fig"><div class="v3" id="kv3" style="height:min(50vh,380px)"></div></div>' : ''}${kortBil(c)}
      <div class="selfg"><button class="btn acc" data-g="1">Det kunne jeg</button><button class="btn ghost" data-g="0">Det kunne jeg ikke</button></div>`
      : `<div><button class="btn acc" id="vis">Vis svar</button></div>`}</div>`;
    $('#vis') && ($('#vis').onclick = () => { st.shown = true; drawSelf(c); body.querySelector('[data-g="1"]').focus(); });
    if (st.shown && $('#kv3')) vis3d($('#kv3'), c.m3);
    body.querySelector('.kortbil')?.addEventListener('click', e => openPlate(e.currentTarget.dataset.pl, [e.currentTarget.dataset.pl]));
    body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const ok = b.dataset.g === '1'; if (ok) st.ok++; grade(c.id, ok); touch(ok ? 10 : 0); st.i++; st.shown = false; draw(); body.querySelector('button')?.focus();
    });
  }
  draw();
}

// ---------- egne kort ----------
const MAX_MINE = 2000;
let mEdit = null, mEmne = '';
const newId = () => 'e:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function mine() {
  const body = $('#pBody'), L = S.mine, cur = mEdit && L.find(m => m.id === mEdit);
  const emner = [...new Set(L.map(m => m.e).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'da'));
  const grupper = [...emner, ''].map(e => [e, L.filter(m => (m.e || '') === e)]).filter(([, l]) => l.length);
  body.innerHTML = `<div class="mine">
    <div class="mcol">
      <form class="card mform" id="mF"><h2>${cur ? 'Ret kortet' : 'Nyt kort'}</h2>
        <label><span>Emne <span class="mut">(valgfrit)</span></span><input name="e" list="mEmner" maxlength="60" placeholder="fx Farmakologi" value="${esc(cur ? cur.e || '' : mEmne)}"></label>
        <datalist id="mEmner">${emner.map(e => `<option value="${esc(e)}">`).join('')}</datalist>
        <label>Spørgsmål <textarea name="q" maxlength="500" rows="2">${esc(cur ? cur.q : '')}</textarea></label>
        <label>Svar <textarea name="a" maxlength="500" rows="2">${esc(cur ? cur.a : '')}</textarea></label>
        <label><span>Forklaring <span class="mut">(valgfri, vises efter svaret)</span></span><textarea name="x" maxlength="500" rows="2">${esc(cur ? cur.x || '' : '')}</textarea></label>
        <div class="mrow"><button class="btn acc">${cur ? 'Gem ændringer' : 'Gem kort'}</button>${cur ? '<button class="btn ghost" type="button" id="mCancel">Fortryd</button>' : ''}<span class="mmsg" id="mMsg" role="status"></span></div>
      </form>
      <details class="card mbulk"><summary>Indsæt mange kort på én gang</summary>
        <p class="mut small">Ét kort pr. linje: spørgsmål, semikolon, svar. Fx <i>Normal hvilepuls?; 60–100 slag/min</i>. Lister kopieret fra Excel eller Quizlet (med tabulator) virker også. Kortene får emnet fra feltet ovenfor.</p>
        <textarea id="mBulk" rows="6" aria-label="Kort, ét pr. linje"></textarea>
        <div class="mrow"><button class="btn" type="button" id="mBulkGo">Tilføj kortene</button><span class="mmsg" id="mBulkMsg" role="status"></span></div>
      </details>
    </div>
    <div class="mlist">
      <div class="mhead"><h2>Dine kort <span class="mut">${L.length}</span></h2>${L.length ? '<button class="btn acc" type="button" id="mOev">Øv dine kort</button>' : ''}</div>
      ${L.length ? grupper.map(([e, l]) => `<section class="mgrp"><h3>${e ? esc(e) : 'Uden emne'} <span class="mut">${l.length}</span></h3>
        <ul>${l.map(m => `<li><div><b>${m.t === 'quiz' ? '<span class="ktag">Quiz</span> ' : m.t === '3d' ? '<span class="ktag">Find i 3D</span> ' : ''}${esc(m.q)}</b><span class="mut">${esc(m.a)}</span></div><span class="mact"><button class="pill" data-ed="${m.id}">Ret</button><button class="pill" data-del="${m.id}">Slet</button></span></li>`).join('')}</ul></section>`).join('')
      : '<p class="mut">Du har ingen egne kort endnu. Skriv dit første kort, eller indsæt en hel liste på én gang. Dine kort kommer med i Dagens repetition, og Origo spørger oftere om dem, du glemmer.</p>'}
    </div></div>`;
  const F = $('#mF'), msg = (id, t) => { $(id).textContent = t; };
  F.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(F), q = String(d.get('q')).trim(), a = String(d.get('a')).trim(), x = String(d.get('x')).trim(), em = String(d.get('e')).trim();
    if (!q || !a) return msg('#mMsg', 'Skriv både et spørgsmål og et svar.');
    mEmne = em;
    if (cur) { Object.assign(cur, { q, a, x, e: em }); mEdit = null; save(); mine(); msg('#mMsg', 'Kortet er rettet.'); return; }
    if (L.length >= MAX_MINE) return msg('#mMsg', `Du kan højst have ${MAX_MINE} egne kort.`);
    L.push({ id: newId(), q, a, x, e: em }); TRACK('egne_kort_nyt'); save(); mine(); msg('#mMsg', 'Gemt. Skriv det næste.'); $('#mF textarea[name=q]').focus();
  };
  $('#mCancel') && ($('#mCancel').onclick = () => { mEdit = null; mine(); });
  $('#mBulkGo').onclick = () => {
    const em = String(new FormData(F).get('e')).trim(); let n = 0, skip = 0;
    for (const line of $('#mBulk').value.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const i = line.includes('\t') ? line.indexOf('\t') : line.indexOf(';');
      const q = i > 0 ? line.slice(0, i).trim() : '', a = i > 0 ? line.slice(i + 1).trim() : '';
      if (!q || !a || L.length >= MAX_MINE) { skip++; continue; }
      L.push({ id: newId(), q: q.slice(0, 500), a: a.slice(0, 500), x: '', e: em }); n++;
    }
    if (!n) return msg('#mBulkMsg', 'Ingen kort fundet. Husk semikolon mellem spørgsmål og svar.');
    mEmne = em; save(); mine(); msg('#mMsg', `${n} kort tilføjet${skip ? `, ${skip} ${skip === 1 ? 'linje' : 'linjer'} sprunget over` : ''}.`);
  };
  $('#mOev') && ($('#mOev').onclick = () => { S.scope = 'egne'; pmode = 'kort'; save(); practice(); });
  body.querySelector('.mlist').onclick = e => {
    const ed = e.target.closest('[data-ed]'), del = e.target.closest('[data-del]');
    if (ed) { mEdit = ed.dataset.ed; mine(); $('#mF textarea[name=q]').focus(); }
    if (del && confirm('Slet kortet?')) {
      const id = del.dataset.del; S.mine = S.mine.filter(m => m.id !== id); delete S.cards[id]; delete S.stats[id];
      if (!S.mine.length && S.scope === 'egne') S.scope = 'alt';
      save(); mine();
    }
  };
}
async function find3d(kap) {
  const K = KAP[kap], body = $('#pBody');
  body.innerHTML = `<div class="fig"><div class="v3" id="fv"></div><div class="v3bar"><button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button><button class="pill" id="sup" aria-pressed="false">Skjul de overfladiske muskler</button><button class="pill skr" id="fPeel">Skræl et lag</button><button class="pill" id="fBack" disabled>Læg lag tilbage</button><button class="pill" id="fRem" aria-pressed="false">Fjern muskler enkeltvis</button><button class="pill" id="fShow" disabled>Vis fjernede</button></div><div class="v3sel" id="fSt" hidden></div></div><div class="card quiz fq3" id="fq" style="margin-top:16px"><span class="mut">Henter modellen …</span></div>`;
  const pool = K.r3d.filter(k => OB.MUSKLER[k] && k !== 'subcl');
  const st = { t: null, type: 'name', done: false, ok: 0, all: 0, opts: [] };
  let rem = false;
  const v = await mount($('#fv'), { both: K.both, vis: K.r3d, fokus: [], frameKeys: K.f3d, view: K.view3d || 'front', name: k => N(nameOf(k)), onPick: k => { if (rem && k) { $('#fShow').disabled = !v.skjul(k); return; } if (st.type === 'find' && !st.done && k) answer(k === st.t, k); } });
  if (!v) { $('#fq').innerHTML = '<span class="mut">3D-modellen kunne ikke hentes.</span>'; return; }
  v.quiz = true;
  body.querySelector('.v3bar').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v) v.view(b.dataset.v);
    if (b.id === 'fRem') { rem = !rem; v.fjernModus(rem); b.setAttribute('aria-pressed', rem); b.textContent = rem ? 'Tryk på en muskel for at fjerne den' : 'Fjern muskler enkeltvis'; }
    if (b.id === 'fShow') { v.visSkjulte(); b.disabled = true; }
    if (b.id === 'sup') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); (OVER[kap] || []).forEach(k => v.toggleHidden(k)); }
    if (b.id === 'fPeel' || b.id === 'fBack') { $('#fSt').hidden = false; skraelInfo(v, b.id === 'fPeel', $('#fSt'), $('#fBack'), true); }
  };
  function next() {
    let t; do { t = pool[Math.random() * pool.length | 0]; } while (t === st.t && pool.length > 1);
    st.t = t; st.done = false; st.type = Math.random() < 0.5 ? 'name' : 'find';
    st.opts = opts4(OB.MUSKLER[t].n, pool.filter(k => k !== t).map(k => OB.MUSKLER[k].n));
    if (st.type === 'name') { v.select(t); v.view((K.front || []).includes(t) ? 'front' : 'back'); } else { v.select(null); v.view(K.view3d || 'front'); }
    draw();
  }
  function answer(ok, k) {
    st.done = true; st.all++; if (ok) st.ok++; touch(ok ? 10 : 0);
    grade(`m:${st.t}:inn`, ok);
    if (st.type === 'find') { v.select(st.t); if (!ok) v.wrong(k); }
    draw(ok, k);
  }
  function draw(ok, k) {
    const m = OB.MUSKLER[st.t];
    $('#fq').innerHTML = `<div class="qhead"><span class="eyebrow">${st.type === 'name' ? 'Hvad hedder den lysegrønne muskel?' : 'Tryk på musklen i modellen'}</span><span class="mut small">${st.ok} af ${st.all} rigtige</span></div>
      ${st.type === 'find' ? `<p class="qq" style="font:500 italic 26px var(--serif)">${esc(m.n)}</p><p class="note" style="margin:0">Drej modellen, og skjul de overfladiske muskler, hvis du skal ind til de dybe.</p>` : `<div class="opts">${st.opts.map(o => `<button class="opt${st.done ? (o === m.n ? ' right' : '') : ''}" data-o="${esc(o)}"${st.done ? ' aria-disabled="true"' : ''}>${esc(o)}</button>`).join('')}</div>`}
      ${st.done ? `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${st.type === 'find' && !ok && k ? `Du trykkede på ${esc(nameOf(k))} (orange). ` : ''}${esc(m.n)}: ${esc(m.f)}</div>` : ''}
      <div><button class="btn ${st.done ? 'acc' : 'ghost'}" id="fn">${st.done ? 'Næste' : 'Spring over'}</button></div>`;
    const o = $('#fq .opts'); if (o) o.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || st.done) return; const ok = b.dataset.o === m.n; b.classList.add(ok ? 'right' : 'wrongo'); answer(ok); };
    $('#fn').onclick = next;
  }
  next();
}

// ---------- anatomi-quiz: tre niveauer (vælg, skriv navnet, beskriv) ----------
let alvl = 1;
const LVL = [[1, '1 · Vælg navnet'], [2, '2 · Skriv navnet'], [3, '3 · Beskriv']];
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
// Quizzen spørger til muskler og knogler, medmindre man vælger nerver og blodkar. Af dem bruges kun dem med et rigtigt fagnavn: 3D-modellens rå engelske navne er for detaljerede og har fejl.
let aart = 'mb';
const AART = [['mb', 'Muskler og knogler'], ['nk', 'Nerver og blodkar']], FAGNAVN = /^(Nn?|Aa?|Vv?)\. |^(Fasciculus|Truncus|Plexus|Arcus) /;
const visSp = () => { if (innerWidth < 760) $('#pBody .fig')?.scrollIntoView({ block: 'start' }); }; // på telefon: model og spørgsmål på samme skærm
const anatNavn = k => OB.MUSKLER[k]?.n || OB.KNOGLER[k]?.n || nameOf(k);
const anatNavne = k => { const b = k.includes(':') ? [nameOf(k)] : [OB.MUSKLER[k]?.n, OB.KNOGLER[k]?.n, OB.KNOGLER[k]?.da, ...(window.BONE_NAMES?.[k] || [])].filter(Boolean); return [...new Set(b.flatMap(x => [x, ...alleNavne(x)]))]; };
function navnOk(svar, k) {
  const t = normNavn(svar); if (t.length < 3) return false;
  return anatNavne(k).map(normNavn).filter(Boolean).some(n => lev(t, n) <= (n.length >= 12 ? 2 : n.length >= 6 ? 1 : 0));
}
const nerveOf = k => k.startsWith('n:') ? Object.entries(OB.NERVER).find(([, n]) => normNavn(n.n) === normNavn(nameOf(k))) : null;
const isNerve = k => k.startsWith('n:'), isKar = k => /^[av]:/.test(k);
// S.anat: k = hvor mange gange i træk en struktur er svaret rigtigt (0 = sidst forkert), q = de seneste 40, så de ikke kommer igen med det samme.
const ANATN = 10, anatFast = () => Object.values(S.anat.k || {}).filter(n => n >= 2).length;
async function anatQuiz(kap, igen) {
  const body = $('#pBody'), ks = kap === 'alle' ? KAPS.filter(k => k.r3d && kapSyn3(k)) : [KAP[kap]];
  const piller = `<div class="lvls" role="group" aria-label="Niveau">${LVL.map(([n, t]) => `<button class="pill" data-l="${n}" aria-pressed="${n === alvl}">${t}</button>`).join('')}</div><div class="lvls" role="group" aria-label="Hvad vil du øve?">${AART.map(([n, t]) => `<button class="pill" data-a="${n}" aria-pressed="${n === aart}">${t}</button>`).join('')}</div>`, pilWire = () => $$('.lvls', body).forEach(x => x.onclick = e => { const b = e.target.closest('[data-l],[data-a]'); if (b) { b.dataset.l ? alvl = +b.dataset.l : aart = b.dataset.a; anatQuiz(kap); } });
  body.innerHTML = `${piller}
    <div class="fig"><div class="v3" id="fv"></div><div class="v3bar"><button class="pill" data-v="front">Forfra</button><button class="pill" data-v="back">Bagfra</button><button class="pill" data-v="right">Fra siden</button></div></div>
    <div class="card quiz fq3" id="fq" style="margin-top:16px"><span class="mut">Henter modellen …</span></div>`;
  pilWire();
  let K = null, v = null, pool = [];
  const N = igen ? igen.length : ANATN, st = { t: null, kap: '', ph: 'q', ok: 0, all: 0, opts: [], navnOk: false, svar: '', mine: [], brugt: new Set(), miss: [] };
  const husk = (t, ok) => { const A = S.anat; A.k ||= {}; A.k[t] = ok ? Math.min((A.k[t] || 0) + 1, 9) : 0; A.q = [...(A.q || []).filter(x => x !== t), t].slice(-40); if (!ok) st.miss.push([st.kap, t]); };
  // Først en del af dem, der drillede sidst, så nye, og til sidst dem, der er længst siden.
  const traek = () => {
    const fri = pool.filter(k => !st.brugt.has(k)); if (!fri.length) return null;
    const k = S.anat.k || {}, q = (S.anat.q || []).slice(-Math.min(40, Math.floor(pool.length * .6))), ro = fri.filter(x => !q.includes(x)), F = ro.length ? ro : fri;
    const svaere = F.filter(x => k[x] === 0), nye = F.filter(x => k[x] === undefined), x = Math.random(), V = x < .35 && svaere.length ? svaere : nye.length ? nye : F;
    return V[Math.random() * V.length | 0];
  };
  function slut() {
    v?.dispose?.(); v = null; K = null;
    const M = st.miss;
    body.innerHTML = `${piller}<div class="card anslut"><div class="kick">Runden er færdig</div><div class="kvtal">${st.ok}/${st.all}</div>${M.length ? `<h2>Dem her skal du se på igen</h2><div class="echips">${M.map(([, t]) => `<a class="chip" href="#opslag/${encodeURIComponent(t)}">${esc(anatNavn(t))}</a>`).join('')}</div>` : st.all ? '<h2>Alle sad. Flot!</h2>' : ''}<div class="row">${M.length ? '<button class="btn acc" id="anM" type="button">Øv dem, du missede</button>' : ''}<button class="btn${M.length ? '' : ' acc'}" id="anN" type="button">Ny runde</button></div></div>`;
    pilWire(); $('#anM') && ($('#anM').onclick = () => anatQuiz(kap, M)); $('#anN').onclick = () => anatQuiz(kap); scrollTo(0, 0);
  }
  const aktiv = () => !!(app.querySelector('#fq') && $('#fv')?.isConnected);
  async function load(Kn) {
    if (K === Kn) return true;
    v?.dispose?.(); v = null; K = Kn;
    v = await mount($('#fv'), { both: K.both, vis: K.r3d, fokus: [], frameKeys: K.f3d, view: K.view3d || 'front', name: k => N(nameOf(k)) });
    if (!v) return false;
    v.quiz = true;
    const baser = K.r3d.filter(k => k !== 'subcl' && (OB.MUSKLER[k] || OB.KNOGLER[k] || window.BONE_NAMES?.[k]));
    const lag = v.layerKeys(['n', 'a', 'v']).filter(k => FAGNAVN.test(anatNavn(k))).filter(k => isNerve(k) ? (alvl < 3 || nerveOf(k)) : true);
    const alt = igen ? baser.concat(lag) : aart === 'mb' ? baser : lag;
    pool = alvl === 3 ? alt.filter(k => OB.MUSKLER[k] || OB.KNOGLER[k]?.punkter || nerveOf(k)) : alt;
    return true;
  }
  $('.v3bar').onclick = e => { const b = e.target.closest('[data-v]'); if (b && v) v.view(b.dataset.v); };
  const gr = (k, ok) => {
    const n = nerveOf(k);
    if (n) { if (CARD[`n:${n[0]}`]) grade(`n:${n[0]}`, ok); return; }
    for (const f of ['o', 'i', 'inn']) if (CARD[`m:${k}:${f}`]) grade(`m:${k}:${f}`, ok);
  };
  async function next() {
    if (!aktiv()) return;
    $('#fq').innerHTML = '<span class="mut">Henter modellen …</span>';
    if (st.brugt.size >= N) return slut();
    st.kap = igen ? igen[st.brugt.size][0] : ks[Math.random() * ks.length | 0].id;
    if (!(await load(KAP[st.kap]))) { $('#fq').innerHTML = '<span class="mut">3D-modellen kunne ikke hentes.</span>'; return; }
    if (!aktiv() || (!pool.length && ks.length === 1)) { if (aktiv()) $('#fq').innerHTML = '<span class="mut">Der er ingen strukturer på dette niveau i det valgte kapitel.</span>'; return; }
    const t = igen ? igen[st.brugt.size][1] : traek();
    if (!t) { if (ks.length === 1 || (st.tomme = (st.tomme || 0) + 1) > 12) return slut(); return next(); }
    st.brugt.add(t); st.t = t; st.ph = 'q'; st.navnOk = false; st.svar = ''; st.mine = [];
    const sort = k => isNerve(k) ? 'n' : isKar(k) ? 'k' : OB.MUSKLER[k] ? 'm' : 'b';
    const same = pool.filter(k => k !== t && sort(k) === sort(t));
    st.opts = opts4(anatNavn(t), (same.length >= 3 ? same : pool.filter(k => k !== t)).map(anatNavn));
    v.layer('n', isNerve(t)); v.layer('kar', isKar(t));
    v.select(t, isNerve(t) || isKar(t)); if (!isNerve(t) && !isKar(t)) v.view((K.front || []).includes(t) ? 'front' : 'back');
    draw(); visSp();
  }
  const plBtn = t => { const id = planteFor(t); return id ? `<button class="btn ghost" data-pl="${id}" type="button">Se planchen</button>` : ''; };
  function facit(t) {
    const m = OB.MUSKLER[t], b = OB.KNOGLER[t], n = nerveOf(t)?.[1];
    if (m) return `<b>${esc(m.n)}</b><br>Udspring: ${esc(m.o)}<br>Hæfte: ${esc(m.i)}<br>Innervation: ${esc(m.inn)} (${esc(m.rod)})<br>Funktion: ${esc(m.f)}`;
    if (n) return `<b>${esc(n.n)}</b><br>Udspring: ${esc(n.fra)} (${esc(n.rod)})<br>Innerverer: ${esc(n.til)}<br>${esc(n.note)}`;
    return `<b>${esc(anatNavn(t))}</b>${b?.da ? ' (' + esc(b.da) + ')' : ''}${b?.punkter ? '<br>Punkter og fremspring: ' + b.punkter.map(esc).join(', ') : ''}`;
  }
  const felter = t => OB.MUSKLER[t] ? ['Udspring', 'Hæfte', 'Innervation', 'Funktion'] : nerveOf(t) ? ['Udspring (plexus eller rod)', 'Hvad innerverer den?'] : ['Fremspring og punkter, du kan nævne'];
  const hvad = t => isNerve(t) ? 'nerve' : isKar(t) ? 'blodkar' : 'struktur';
  function done(ok) { st.all++; if (ok) st.ok++; husk(st.t, ok); touch(ok ? 10 : 0); }
  function draw() {
    const t = st.t, m = OB.MUSKLER[t], x = hvad(t), navnQ = alvl === 1 ? `Hvad hedder ${isKar(t) ? 'det' : 'den'} markerede ${x}?` : alvl === 2 ? `Skriv, hvad ${isKar(t) ? 'det' : 'den'} markerede ${x} hedder` : st.ph === 'q' || st.ph === 'nm' ? `Trin 1: Hvad hedder ${isKar(t) ? 'det' : 'den'} markerede ${x}?` : `Trin 2: Beskriv ${esc(anatNavn(t))}`;
    let h = `<div class="qhead"><span class="eyebrow">${navnQ}</span><span class="mut small">${st.brugt.size} af ${N}</span></div>`;
    if (st.ph === 'q' && alvl === 1) h += `<div class="opts">${st.opts.map((o, j) => `<button class="opt" data-o="${j}">${esc(o)}</button>`).join('')}</div><div><button class="btn ghost" id="fn">Spring over</button></div>`;
    else if (st.ph === 'q') h += `<form id="nf" class="anf"><label class="sr" for="ni">Navn</label><input id="ni" class="anin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Skriv navnet, fx ${isNerve(t) ? 'axillaris' : OB.MUSKLER[t] ? 'supraspinatus' : 'scapula'}"><button class="btn acc" type="submit">Tjek</button><button class="btn ghost" type="button" id="hint">Hint</button><button class="btn ghost" type="button" id="fn">Spring over</button></form><p class="note" id="hnt" style="margin:0" hidden></p>`;
    else if (st.ph === 'nm') {
      const ok = st.navnOk;
      h += `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${ok ? '' : `Du skrev “${esc(st.svar)}”. `}Det er ${esc(anatNavn(t))}.</div>${ok ? '' : '<button class="btn ghost" id="cnt" type="button">Jeg havde ret, bare stavet anderledes</button>'}`;
      if (alvl === 2 || isKar(t)) h += `<div style="display:flex;gap:10px;flex-wrap:wrap">${plBtn(t)}<button class="btn acc" id="fn">Næste</button></div>`;
      else h += `<form id="df" class="anf" style="flex-direction:column;align-items:stretch">${felter(t).map((l, i) => felter(t).length === 1 ? `<label>${l}<textarea class="anin" name="f${i}" rows="3"></textarea></label>` : `<label>${l}<input class="anin" name="f${i}" autocomplete="off"></label>`).join('')}<button class="btn acc" type="submit">Vis facit</button></form>`;
    } else if (st.ph === 'r') {
      const lab = felter(t);
      h += `<div class="expl"><b>Dit svar</b><br>${st.mine.map((y, i) => `${esc(lab[i])}: ${esc(y) || '–'}`).join('<br>')}</div><div class="expl">${facit(t)}</div><p class="note" style="margin:0">Sammenlign dem. Hvor godt sad det?</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn acc" data-g="1">Rigtigt</button><button class="btn ghost" data-g="0.5">Delvist</button><button class="btn ghost" data-g="0">Ikke rigtigt</button>${plBtn(t)}</div>`;
    } else if (st.ph === 'a') {
      const ok = st.navnOk;
      h += `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> ${esc(anatNavn(t))}${m ? ': ' + esc(m.f) : nerveOf(t) ? ': ' + esc(nerveOf(t)[1].til) : ''}</div><div style="display:flex;gap:10px;flex-wrap:wrap">${plBtn(t)}<button class="btn acc" id="fn">Næste</button></div>`;
    }
    $('#fq').innerHTML = h; wire();
  }
  function wire() {
    const q = $('#fq'), t = st.t;
    q.onclick = e => { const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl); };
    const fn = $('#fn'); if (fn) fn.onclick = next;
    q.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const ok = anatNavn(t) === st.opts[+b.dataset.o]; b.classList.add(ok ? 'right' : 'wrongo'); st.navnOk = ok; done(ok); st.ph = 'a'; draw(); });
    const nf = $('#nf');
    if (nf) {
      $('#ni').focus();
      nf.onsubmit = e => { e.preventDefault(); st.svar = $('#ni').value.trim(); if (!st.svar) return; st.navnOk = navnOk(st.svar, t); if (alvl === 2) done(st.navnOk); else touch(st.navnOk ? 5 : 0); st.ph = 'nm'; draw(); };
      $('#hint').onclick = () => { const n = anatNavn(t), p = $('#hnt'); p.hidden = false; p.textContent = `Starter med “${n.slice(0, Math.min(5, Math.ceil(n.length / 3)))}” og har ${n.split(' ').length} ord.`; };
    }
    const cnt = $('#cnt'); if (cnt) cnt.onclick = () => { st.navnOk = true; if (alvl === 2) { st.ok++; st.miss.pop(); husk(t, true); touch(10); } draw(); };
    const df = $('#df'); if (df) { df.querySelector('input,textarea').focus(); df.onsubmit = e => { e.preventDefault(); st.mine = [...df.querySelectorAll('input,textarea')].map(y => y.value.trim()); st.ph = 'r'; draw(); }; }
    q.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = +b.dataset.g, ok = g === 1; st.all++; if (ok) st.ok++; husk(t, ok); touch(ok ? 10 : g ? 4 : 0); gr(t, ok); next(); });
  }
  next();
}

// ---------- opslag ----------
let lsel = null;
let LQ = '', LCAT = '', LFRA = false;
const smalLook = () => matchMedia('(max-width:800px)').matches;
function lookup(arg) {
  if (arg !== undefined) lsel = arg || null;
  app.innerHTML = `<div class="kick">Opslag</div><h1 style="margin-bottom:22px">Slå op</h1>
  <div class="look${lsel && smalLook() ? ' open' : ''}" id="look"><div class="llist"><input type="search" id="lq" placeholder="Søg muskel, nerve, knogle eller funktion" aria-label="Søg" value="${esc(LQ)}"><div class="lcats" id="lcats" role="group" aria-label="Vælg en gruppe"></div><div class="lres" id="lres"></div></div><div class="ldet" id="ldet"></div></div>`;
  const items = [
    ...Object.entries(OB.MUSKLER).filter(([k]) => kapsOf(k).length).map(([k, m]) => ({ g: 'Muskler', k, t: m.n, s: [m.n, m.o, m.i, m.inn, m.f, m.g].join(' ') })),
    ...Object.entries(OB.NERVER).map(([k, n]) => ({ g: 'Nerver', k: 'n:' + k, t: n.n, s: [n.n, n.til, n.fra, n.note].join(' ') })),
    ...Object.entries(OB.KNOGLER).map(([k, b]) => ({ g: 'Knogler', k, t: b.n, s: [b.n, b.da, ...b.punkter].join(' ') })),
    { g: 'Plancher', k: 'plancher', t: 'Alle plancher', s: 'planche gray spalteholz billede tegning opslagsværk atlas' }
  ];
  const GRP = [['Muskler', 'Muskler'], ['Nerver', 'Nerver'], ['Knogler', 'Knogler'], ['Plancher', 'Billeder']];
  function list(f) {
    f = (f || '').toLowerCase().trim(); LQ = $('#lq') ? $('#lq').value : f;
    $('#lcats').innerHTML = GRP.map(([g, n]) => `<button type="button" class="chip semc${LCAT === g ? ' on' : ''}" data-cat="${g}" aria-pressed="${LCAT === g}">${n} <span class="mut">${items.filter(x => x.g === g && g !== 'Plancher').length || Object.keys(OB.PLANCHER).length}</span></button>`).join('');
    if (!f && !LCAT) {
      const bil = { Muskler: 'muskler', Nerver: 'nerverkar', Knogler: 'skelet', Plancher: 'kredslob' }, tx = { Muskler: 'Udspring, hæfte, nerve og funktion', Nerver: 'Rødder, forløb og udfald', Knogler: 'De steder, du kan mærke', Plancher: 'Alle tegninger og plancher' };
      $('#look').classList.toggle('tom', !lsel); $('#lres').className = 'lres start'; $('#lres').innerHTML = GRP.map(([g, n]) => { const p = KAP[bil[g]] && (LES(bil[g])[0].plancher || [])[0]; return `<button type="button" class="lst" data-start="${g}">${p ? `<img src="${src(p)}" alt="" loading="lazy">` : ''}<b>${n}</b><span>${tx[g]}</span></button>`; }).join(''); return;
    }
    $('#look').classList.remove('tom'); $('#lres').className = 'lres';
    const hit = items.filter(x => (!f || x.s.toLowerCase().includes(f)) && (!LCAT || x.g === LCAT));
    $('#lres').innerHTML = hit.length ? ['Muskler', 'Nerver', 'Knogler', 'Plancher'].map(g => { const h = hit.filter(x => x.g === g); return h.length ? `<div class="grp">${g}</div>` + h.map(x => `<button data-k="${x.k}" aria-pressed="${x.k === lsel}">${esc(x.t)}</button>`).join('') : ''; }).join('') : '<p class="mut" style="padding:14px;margin:0">Ingen træf.</p>';
  }
  const gal = ids => `<div class="gal">${[...ids].sort((a, b) => ownPl(a) - ownPl(b)).map(id => `<button data-pl="${id}"${OB.PLANCHER[id].sv ? ' class="sv"' : ''}><img src="${src(id)}" alt="" loading="lazy"><span>${esc(OB.PLANCHER[id].t)}</span></button>`).join('')}</div>`;
  const galG = () => { const ids = Object.keys(OB.PLANCHER), gr = [...new Set(ids.map(i => OB.PLANCHER[i].sv ? OB.PLANCHER[i].g : 'Plancher'))]; return gr.map(g => { const l = ids.filter(i => (OB.PLANCHER[i].sv ? OB.PLANCHER[i].g : 'Plancher') === g); return `<h3 class="galh">${esc(g === 'Plancher' ? 'Plancher' : g === 'Anatomi' ? 'Anatomiske illustrationer' : g === 'Patologi' ? 'Sygdomme (patologi)' : 'Fysiologi')} <span class="mut">${l.length}</span></h3>${gal(l)}`; }).join(''); };
  async function det(k) {
    lsel = k; list($('#lq').value); const d = $('#ldet'); const bar = '<div class="lbar"><button type="button" class="btn line" id="lBackBtn">‹ Tilbage</button></div>';
    if (!k) { d.innerHTML = '<p class="mut lhint">Vælg en muskel, nerve eller knogle, eller søg øverst.</p>'; return; }
    if (k === 'plancher') {
      const PL = OB.PLANCHER, ids = Object.keys(PL);
      const kind = i => PL[i].nci ? 'nci' : PL[i].cb ? 'cb' : PL[i].py ? 'py' : PL[i].wo ? 'wo' : PL[i].sb ? 'sb' : PL[i].cu ? 'cu' : PL[i].sp ? 'sp' : PL[i].sv ? 'sv' : PL[i].src ? 'ori' : 'gray';
      const area = i => PL[i].nci || PL[i].cb || PL[i].py || PL[i].wo || PL[i].sb || PL[i].cu || PL[i].sp ? PL[i].omr : PL[i].sv ? (PL[i].g === 'Anatomi' ? 'Servier: anatomi' : PL[i].g === 'Patologi' ? 'Servier: sygdomme' : 'Servier: fysiologi') : PL[i].src ? 'Origo-diagrammer' : "Gray's Anatomy (1918)";
      const srcTxt = i => kind(i) === 'nci' ? `NCI nr. ${PL[i].nci}` : kind(i) === 'cb' ? `Cabot 1912${PL[i].f ? ', fig. ' + PL[i].f : ''}` : kind(i) === 'py' ? `Pye 1886${PL[i].f ? ', fig. ' + PL[i].f : ''}` : kind(i) === 'wo' ? `Woodwark 1914${PL[i].f ? ', fig. ' + PL[i].f : ''}` : kind(i) === 'sb' ? `Sobotta 1930, fig. ${PL[i].sb}` : kind(i) === 'cu' ? `Cunningham 1909, fig. ${PL[i].cu}` : kind(i) === 'sp' ? `Spalteholz 1930, fig. ${PL[i].sp}` : kind(i) === 'sv' ? 'Servier Medical Art' : kind(i) === 'ori' ? 'Origo' : `Gray 1918, fig. ${i.slice(1).replace(/[a-z]+$/, '')}`;
      const areas = [...new Set(ids.map(area))].sort((a, b) => (a === 'Origo-diagrammer') - (b === 'Origo-diagrammer') || a.localeCompare(b, 'da'));
      let fa = '', fq = '';
      const draw = () => {
        const q = fq.trim().toLowerCase();
        const hit = ids.filter(i => (!fa || area(i) === fa) && (!q || `${PL[i].t} ${PL[i].d || ''} ${area(i)} ${srcTxt(i)}`.toLowerCase().includes(q)));
        const gr = areas.filter(a => hit.some(i => area(i) === a));
        $('#plcnt').textContent = hit.length + ' af ' + ids.length + ' billeder';
        $('#plres').innerHTML = gr.length ? gr.map(a => { const l = hit.filter(i => area(i) === a); return `<h3 class="galh">${esc(a)} <span class="mut">${l.length}</span></h3><div class="gal">${l.map(i => `<button data-pl="${i}"${PL[i].sv ? ' class="sv"' : ''}><img src="${src(i)}" alt="" loading="lazy"><span>${esc(PL[i].t)}<small class="mut" style="display:block;font-size:11px">${esc(srcTxt(i))}</small></span></button>`).join('')}</div>`; }).join('') : '<p class="mut">Ingen billeder passer. Prøv et andet ord.</p>';
        $('#plchips').innerHTML = `<button type="button" class="chip${fa ? '' : ' on'}" data-a="">Alle</button>` + areas.map(a => `<button type="button" class="chip${fa === a ? ' on' : ''}" data-a="${esc(a)}">${esc(a)}</button>`).join('');
      };
      d.innerHTML = bar + `<h2>Plancher og illustrationer</h2><p class="mut" style="margin:0">Opslagsværk over alle billeder i appen. Søg på led, muskel, organ eller figurnummer, eller vælg et område. Tryk på et billede for at se det stort med kilde.</p><input type="search" id="plq" placeholder="Søg i billeder, fx knæ, hjerte, plexus" aria-label="Søg i billeder" style="width:100%;margin:12px 0 8px;box-sizing:border-box"><div class="lcats" id="plchips" role="group" aria-label="Vælg område"></div><p class="mut" id="plcnt" style="margin:6px 0 0"></p><div id="plres"></div>`;
      draw();
      $('#plq').oninput = e => { fq = e.target.value; draw(); };
      d.onclick = e => { const c = e.target.closest('[data-a]'); if (c) { fa = c.dataset.a; draw(); return; } const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl, [...d.querySelectorAll('#plres [data-pl]')].map(x => x.dataset.pl)); };
      return;
    }
    if (k.startsWith('n:') ? !OB.NERVER[k.slice(2)] : !OB.MUSKLER[k] && !OB.KNOGLER[k]) { lsel = null; d.innerHTML = '<p class="mut lhint">Vælg en muskel, nerve eller knogle, eller søg øverst.</p>'; return; }
    if (k.startsWith('n:')) { d.innerHTML = bar + ncard(k.slice(2)); return; }
    const pl = Object.entries(OB.PL_M).filter(([id, ms]) => ms.includes(k) && OB.PLANCHER[id]).map(([id]) => id);
    if (OB.MUSKLER[k]) d.innerHTML = bar + mcard(k) + `<div class="fig"><div class="v3" id="lv" style="height:min(56vh,460px)"></div></div>` + (pl.length ? `<h3>Ses på plancherne</h3>${gal(pl)}` : '');
    else { const b = OB.KNOGLER[k]; d.innerHTML = bar + `<div class="card mcard"><div class="eyebrow">Knogle</div><h3>${esc(b.n)} <span class="mut" style="font-style:normal;font-size:16px">· ${esc(b.da)}</span></h3><p style="margin:0;color:var(--ink2)">Knoglepunkter: ${esc(b.punkter.join(', '))}.</p></div><div class="fig"><div class="v3" id="lv" style="height:min(56vh,460px)"></div></div>`; }
    d.querySelector('.gal')?.addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) openPlate(b.dataset.pl); });
    const K = KAP[kapsOf(k).filter(c => KAP[c].r3d && KAP[c].r3d.includes(k)).at(-1)];
    if (!K) { $('#lv')?.closest('.fig')?.remove(); return; }
    let rem = false;
    const v = await mount($('#lv'), { rotate: true, both: K.both, vis: K.r3d, fokus: [k], view: (K.front || []).includes(k) ? 'front' : 'back', name: k => N(nameOf(k)), onPick: x => { if (!x) return; if (rem) { $('#lShow').disabled = !v.skjul(x); return; } v.select(x); const st = $('#lSt'); st.hidden = false; st.innerHTML = valgtInfo(x) + (x !== k && (OB.MUSKLER[x] || OB.KNOGLER[x]) ? `<a class="btn line" style="margin-top:10px" href="#opslag/${x}">Åbn i Opslag</a>` : ''); } });
    if (v && lsel === k) v.select(k, true);
    if (v) {
      $('#lv').closest('.fig').insertAdjacentHTML('beforeend', '<div class="v3bar"><button class="pill skr" id="lPeel">Skræl et lag</button><button class="pill" id="lBack" disabled>Læg lag tilbage</button><button class="pill" id="lRem" aria-pressed="false">Fjern muskler enkeltvis</button><button class="pill" id="lShow" disabled>Vis fjernede</button></div><div class="v3sel" id="lSt" hidden></div>');
      $('#lv').closest('.fig').querySelector('.v3bar').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.id === 'lPeel' || b.id === 'lBack') { $('#lSt').hidden = false; skraelInfo(v, b.id === 'lPeel', $('#lSt'), $('#lBack'), true); }
        if (b.id === 'lRem') { rem = !rem; v.fjernModus(rem); b.setAttribute('aria-pressed', rem); b.textContent = rem ? 'Tryk på en muskel for at fjerne den' : 'Fjern muskler enkeltvis'; }
        if (b.id === 'lShow') { v.visSkjulte(); b.disabled = true; }
      };
    }
  }
  list(); $('#lq').oninput = e => list(e.target.value);
  $('#lres').addEventListener('click', e => { const b = e.target.closest('[data-start]'); if (!b) return; LCAT = b.dataset.start; if (LCAT === 'Plancher') { LCAT = ''; location.hash = '#opslag/plancher'; } else list(''); window.scrollTo(0, 0); });
  $('#lcats').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; LCAT = LCAT === b.dataset.cat ? '' : b.dataset.cat; list($('#lq').value); };
  const aabn = k => { if (smalLook()) { LFRA = true; location.hash = '#opslag/' + encodeURIComponent(k); } else det(k); };
  const tilbage = () => { if (LFRA) { LFRA = false; history.back(); } else location.hash = '#opslag'; };
  $('#lres').onclick = e => { const b = e.target.closest('[data-k]'); if (b) aabn(b.dataset.k); };
  $('#ldet').addEventListener('click', e => { if (e.target.closest('#lBackBtn')) tilbage(); });
  det(lsel || null);
  if (lsel && smalLook()) window.scrollTo(0, 0);
}

// ---------- noter ----------
// Egne noter: frie noter og én note pr. lektion. Gemmes i S.noter ({ id, k: lektion eller '', t, x, u }) og følger med profilen.
const MAX_NOTER = 1000, MAX_NOTE = 8000;
let nEdit = null, flushNote = null, nLek = '';
const nId = () => 'n:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const lesNote = id => S.noter.find(n => n.k === id && !n.g);
const forel = id => (OB.FOR?.filer || []).find(f => f.id === id);
const fNavn = f => S.fnavn?.[f.id] || f.t;
// k: en Origo-lektion ('skulder-2'), en af holdets forelæsninger ('f:<id>') eller tom.
const lesTitel = id => { if (id?.startsWith('u:')) { const f = filMeta().find(x => x.id === id.slice(2)); return 'Fil · ' + (f ? f.navn : 'slettet fil'); } if (id?.startsWith('f:')) { const f = forel(id.slice(2)); return f ? 'Forelæsning · ' + fNavn(f) : 'Forelæsning'; } const p = parseLesson(id); return p ? `${KAP[p[0]].titel} · ${LES(p[0])[p[1]].nr}. ${LES(p[0])[p[1]].titel}` : ''; };
const kHref = k => k.startsWith('f:') ? '#eks/f-' + k.slice(2) : k.startsWith('u:') ? '#filer/' + k.slice(2) : '#' + k;
const noteTitel = n => n.t || (n.k ? lesTitel(n.k) : '') || n.x.trim().split(/\n/)[0].slice(0, 80) || 'Note uden titel';
const egneLek = () => [...new Set(S.noter.map(n => n.g).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'da'));
const naar = u => { const d = new Date(u), t = dayStr(); const s = dayStr(d); return s === t ? 'i dag' : s === addDays(t, -1) ? 'i går' : d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }); };
function setLesNote(id, x) {
  const n = lesNote(id);
  if (!x.trim()) { if (n) S.noter = S.noter.filter(m => m !== n); }
  else if (n) { n.x = x; n.u = Date.now(); }
  else if (S.noter.length < MAX_NOTER) S.noter.push({ id: nId(), k: id, t: '', x, u: Date.now() });
  save();
}
function noteBox(id, hvad = 'lektionen') {
  const n = lesNote(id);
  return `<section class="card lnote" aria-labelledby="lnH"><div class="qhead"><h2 id="lnH">Dine noter</h2><span class="mut small" id="lnS" role="status">${n ? 'Gemt ' + naar(n.u) : 'Gemmes automatisk'}</span></div>
    <textarea id="lnT" rows="4" maxlength="${MAX_NOTE}" aria-labelledby="lnH" placeholder="Skriv eller indsæt dine egne noter til ${hvad}: huskeregler, det underviseren sagde, eller tekst fra dine egne slides.">${esc(n ? n.x : '')}</textarea>
    <span class="mut small">Dine noter kan søges i og samles under <a href="#noter">Noter</a>.</span></section>`;
}
function noteWire(id) {
  const ta = $('#lnT'), st = $('#lnS'); let tm = 0, dirty = false;
  const flush = () => { clearTimeout(tm); if (!dirty) return; dirty = false; setLesNote(id, ta.value); if (st.isConnected) st.textContent = 'Gemt'; };
  ta.oninput = () => { dirty = true; st.textContent = 'Gemmer …'; clearTimeout(tm); tm = setTimeout(flush, 700); };
  ta.onblur = flush; flushNote = flush;
}
function notes() {
  flushNote = null;
  const L = [...S.noter].sort((a, b) => b.u - a.u), cur = nEdit && S.noter.find(n => n.id === nEdit);
  const uf = filMeta(), usel = uf.length ? `<optgroup label="Dine filer">${uf.map(f => `<option value="u:${f.id}"${cur && cur.k === 'u:' + f.id ? ' selected' : ''}>${esc(f.navn)}</option>`).join('')}</optgroup>` : '';
  const fs = OB.FOR?.filer || [], fsel = (fs.length ? `<optgroup label="Holdets forelæsninger">${fs.map(f => `<option value="f:${f.id}"${cur && cur.k === 'f:' + f.id ? ' selected' : ''}>${esc(fNavn(f))}</option>`).join('')}</optgroup>` : '') + usel;
  const gl = egneLek(), grp = n => n.g || (n.k ? lesTitel(n.k) : '') || '';
  const grupper = [...new Set(L.map(grp))].sort((a, b) => !a - !b || a.localeCompare(b, 'da')).map(g => [g, L.filter(n => grp(n) === g)]);
  const opts = KAPS.filter(mitKap).map(k => `<optgroup label="${esc(k.titel)}">${LES(k.id).map((l, i) => { const v = `${k.id}-${i + 1}`; return `<option value="${v}"${cur && cur.k === v ? ' selected' : ''}>${l.nr}. ${esc(l.titel)}</option>`; }).join('')}</optgroup>`).join('');
  app.innerHTML = `${stofTabs('noter')}<p class="lead" style="margin-bottom:26px">Skriv dine egne noter, eller indsæt tekst fra dine egne slides, bøger og forelæsninger. Noter, du skriver i en lektion, samles også her. Alt kan findes med søgningen øverst.</p>
  <div class="mine"><div class="mcol">
    <form class="card mform" id="nF"><h2>${cur ? 'Ret noten' : 'Ny note'}</h2>
      <label><span>Titel <span class="mut">(valgfri)</span></span><input name="t" maxlength="120" placeholder="fx Rotatormanchetten med egne ord" value="${esc(cur ? cur.t : '')}"></label>
      <label><span>Din egen lektion <span class="mut">(valgfri)</span></span><input name="g" list="nLek" maxlength="80" placeholder="fx Farmakologi uge 3" value="${esc(cur ? cur.g || '' : nLek)}"></label>
      <datalist id="nLek">${gl.map(g => `<option value="${esc(g)}">`).join('')}</datalist>
      <label><span>Knyt til lektion, forelæsning eller fil <span class="mut">(valgfrit)</span></span><select name="k"><option value="">Ingen</option>${fsel}${opts}</select></label>
      <label>Note <textarea name="x" rows="9" maxlength="${MAX_NOTE}" placeholder="Skriv her, eller indsæt tekst med Ctrl+V / ⌘V.">${esc(cur ? cur.x : '')}</textarea></label>
      <div class="mrow"><button class="btn acc">${cur ? 'Gem ændringer' : 'Gem note'}</button>${cur ? '<button class="btn ghost" type="button" id="nCancel">Fortryd</button>' : ''}<span class="mmsg" id="nMsg" role="status"></span></div>
    </form></div>
    <div class="mlist"><div class="mhead"><h2>Dine noter <span class="mut">${L.length}</span></h2></div>
      ${L.length ? grupper.map(([g, l]) => `<section class="mgrp"><h3>${g ? esc(g) : 'Løse noter'} <span class="mut">${l.length}</span>${g && gl.includes(g) ? ` <button class="pill" data-ren="${esc(g)}">Omdøb</button>` : ''}</h3><ul class="nlist">${l.map(n => `<li><div><b>${esc(n.t || (n.g && n.k ? lesTitel(n.k) : '') || n.x.trim().split(/\n/)[0].slice(0, 80))}</b><span class="nprev">${esc(n.x.slice(0, 220))}${n.x.length > 220 ? ' …' : ''}</span><span class="mut small">${n.k ? `<a href="${esc(kHref(n.k))}">${n.k.startsWith('f:') ? 'Åbn forelæsningen' : n.k.startsWith('u:') ? 'Åbn filen' : 'Åbn lektionen'}</a> · ` : ''}${naar(n.u)}</span></div><span class="mact"><button class="pill" data-ed="${n.id}">Ret</button><button class="pill" data-del="${n.id}">Slet</button></span></li>`).join('')}</ul></section>`).join('')
      : '<p class="mut">Du har ingen noter endnu. Skriv den første her, eller skriv direkte under en lektion. Noterne gemmes i browseren og på din profil, hvis du er logget ind.</p>'}
    </div></div>`;
  const F = $('#nF');
  F.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(F), t = String(d.get('t')).trim(), k = String(d.get('k')), g = String(d.get('g')).trim(), x = String(d.get('x')).replace(/\s+$/, '');
    nLek = g;
    if (!x.trim()) { $('#nMsg').textContent = 'Skriv noget i noten først.'; return; }
    const other = k && !g && S.noter.find(n => n.k === k && !n.g && n !== cur);
    if (other) { other.x = other.x.replace(/\s+$/, '') + '\n\n' + (t ? t + '\n' : '') + x; other.u = Date.now(); if (cur) S.noter = S.noter.filter(n => n !== cur); }
    else if (cur) Object.assign(cur, { t, k, g, x, u: Date.now() });
    else { if (S.noter.length >= MAX_NOTER) { $('#nMsg').textContent = `Du kan højst have ${MAX_NOTER} noter.`; return; } S.noter.push({ id: nId(), k, g, t, x, u: Date.now() }); }
    nEdit = null; save(); notes();
    $('#nMsg').textContent = other ? 'Føjet til din note i lektionen.' : cur ? 'Noten er rettet.' : 'Gemt.';
  };
  $('#nCancel') && ($('#nCancel').onclick = () => { nEdit = null; notes(); });
  app.querySelector('.mlist').onclick = e => {
    const ed = e.target.closest('[data-ed]'), del = e.target.closest('[data-del]'), ren = e.target.closest('[data-ren]');
    if (ren) { const old = ren.dataset.ren, nyt = (prompt('Nyt navn til lektionen:', old) || '').trim().slice(0, 80); if (nyt && nyt !== old) { S.noter.forEach(n => { if (n.g === old) n.g = nyt; }); if (nLek === old) nLek = nyt; save(); notes(); } return; }
    if (ed) { nEdit = ed.dataset.ed; notes(); F.scrollIntoView?.({ block: 'start' }); $('#nF textarea').focus(); }
    if (del && confirm('Slet noten?')) { S.noter = S.noter.filter(n => n.id !== del.dataset.del); save(); notes(); }
  };
  if (cur) $('#nF textarea').focus();
}

const stofTabs = a => `<div class="kick">Dit eget materiale</div><h1 style="margin-bottom:4px">Mit stof</h1>
  <div class="modes" role="group" aria-label="Vælg"><a class="mode" href="#noter" aria-pressed="${a === 'noter'}">Noter</a><a class="mode" href="#filer" aria-pressed="${a === 'filer'}">Slides og PDF</a><a class="mode" href="#grupper" aria-pressed="${a === 'grupper'}">Grupper</a></div>`;
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3200); }

// ---------- søg ----------
// Én søgning på tværs af lektioner, muskler, nerver, knogler, figurer, eksamen og brugerens egne noter og kort.
const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const lc = s => s.toLocaleLowerCase('da');
let SIDX = null;
function fastIdx() {
  if (SIDX && SIDX.udd === S.udd) return SIDX;
  const a = [];
  if (mitFag(['fys', 'idr'])) for (const k of UGE()) a.push({ g: 'Træning', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.husk), go: '#uge/' + k.id });
  if (mitFag(['fys', 'erg', 'idr'])) for (const k of PRG()) a.push({ g: 'Træning', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.husk + ' ' + k.oev.map(o => o.t).join(' ')), go: '#program/' + k.id });
  for (const x of NOT().filter(x => mitFag(x.fag))) a.push({ g: 'Træning', t: `${LANG === 'en' ? 'Build a note' : 'Byg et notat'}: ${x.navn}`, sub: PRVCTX().fag(x.fag), b: plain(x.hvem), go: '#notat/' + x.id });
  for (const P of FLG()) a.push({ g: 'Træning', t: P.titel, sub: P.navn, b: plain(P.intro + ' ' + P.husk.join(' ')), go: '#foelg' });
  if (mitFag('sosu')) for (const k of AND()) a.push({ g: 'SOSU', t: k.titel, sub: k.navn, b: plain(k.plejer + ' ' + k.husk + ' ' + k.ting.map(t => t.h).join(' ')), go: '#anderledes/' + k.id });
  if (mitFag('erg')) for (const k of HJM()) a.push({ g: 'Ergoterapi', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.maal + ' ' + k.husk + ' ' + k.ting.map(t => t.n).join(' ')), go: '#hjemmet/' + k.id });
  if (mitFag('rad')) for (const k of BT()) a.push({ g: 'Radiografi', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.spm + ' ' + k.husk + ' ' + k.aarsag[0].t), go: '#billedtjek/' + k.id });
  if (mitFag('bio')) for (const k of LAB()) a.push({ g: 'Bioanalytik', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.husk + ' ' + k.aarsag[0].t), go: '#labsvar/' + k.id });
  for (const k of SKA()) a.push({ g: 'Skader', t: k.navn, sub: k.a[0], b: plain([k.sag, k.mek, k.tegn, k.test].join(' ')), go: '#skader/' + k.id });
  if (mitFag('fys')) for (const k of UND()) a.push({ g: 'Eksamen', t: k.titel, sub: k.navn, b: plain(k.sag + ' ' + k.husk + ' ' + k.test.map(o => o.t).join(' ')), go: '#undersoeg/' + k.id });
  if (mitFag(MEDFAG)) for (const k of MEDR()) { const p = s => s.split('|')[LANG === 'en' ? 1 : 0]; a.push({ g: 'Medicinregning', t: p(k.navn), sub: p(k.kort), b: plain(p(k.metode)), go: '#medregn/' + k.id }); }
  if (mitFag(MEDFAG)) for (const k of OB.MEDFORLOEB || []) { const p = s => s.split('|')[LANG === 'en' ? 1 : 0]; a.push({ g: 'Medicinregning', t: p(k.titel), sub: p(k.navn), b: '', go: '#medregn/f-' + k.id }); }
  for (const k of PRV().filter(k => mitFag(k.fag))) a.push({ g: 'Eksamen', t: k.titel, sub: PRVCTX().fag(k.fag), b: plain(k.sag + ' ' + k.opg + ' ' + k.g.flat(2).join(' ')), go: '#proeve/' + k.id });
  for (const k of SAMT()) a.push({ g: 'Samtaler', t: k.titel, sub: k.hvem, b: plain(k.hvor + ' ' + k.ture.map(t => t.siger).join(' ') + ' ' + k.raad.join(' ')), go: '#samtale/' + k.id });
  for (const [id, t, d] of [['lyt', 'Lyt bedre', 'lyt'], ['laes', 'Læs personen', 'laes'], ['konflikt', 'Løs en konflikt', 'trappe'], ['reaktioner', 'Sådan kan folk reagere', 'reak']]) a.push({ g: 'Samtaler', t, sub: '', b: plain(SAMD()[d].flat().join(' ')), go: '#samtale/' + id });
  for (const k of LOMME().filter(k => mitFag(k.fag))) a.push({ g: 'Lommekort', t: k.titel, sub: k.naar, b: plain(k.trin.map(t => t.join(': ')).join(' ') + ' ' + k.husk), go: '#lommekort/' + k.id });
  for (const k of KAPS.filter(kapSyn)) LES(k.id).forEach((l, i) => a.push({ g: 'Lektioner', t: l.titel, sub: `Kapitel ${k.nr} · ${k.titel}`, b: plain([l.intro, ...l.afsnit.map(x => x.h + '. ' + x.p), l.klinik].join(' ')), go: `#${k.id}-${i + 1}` }));
  for (const [k, m] of Object.entries(OB.MUSKLER)) if (kapsOf(k).length) a.push({ g: 'Muskler', t: m.n, sub: m.g, b: `Udspring: ${m.o}. Hæfte: ${m.i}. Innervation: ${m.inn} (${m.rod}). Funktion: ${m.f}.`, look: k });
  for (const [k, n] of Object.entries(OB.NERVER)) a.push({ g: 'Nerver', t: n.n, sub: n.rod, b: `${n.fra}. Forsyner ${n.til}. ${n.note || ''}`, look: 'n:' + k });
  for (const [k, b] of Object.entries(OB.KNOGLER)) a.push({ g: 'Knogler', t: b.n, sub: b.da, b: b.punkter.join(', '), look: k });
  const synlig = new Set(KAPS.filter(mitKap).flatMap(k => LES(k.id).flatMap(l => l.plancher || []))), skjult = new Set(KAPS.filter(k => !mitKap(k)).flatMap(k => LES(k.id).flatMap(l => l.plancher || [])));
  for (const [id, p] of Object.entries(OB.PLANCHER)) if (synlig.has(id) || !skjult.has(id)) a.push({ g: 'Figurer', t: p.t, sub: p.sv ? 'Servier Medical Art' : p.os ? 'OpenStax' : p.src ? 'Diagram' : "Gray's Anatomy", b: p.d || '', plate: id });
  a.udd = S.udd; return SIDX = a;
}
let EIDX = null;
function eksIdx() {
  const E = OB.EKS; if (!E) return [];
  return EIDX ||= [
    ...(E.EX || []).filter(x => x.type !== 'Forel' && (semOn(2) || semOn(3))).map(x => ({ g: 'Eksamen', t: x.titel, sub: 'Eksamen · fysiologi · ' + x.emne, b: plain(`${x.q} ${(x.keys || []).join('. ')} ${(x.svar || []).map(v => v[1]).join(' ')}`), go: '#eks/' + x.id })),
    ...(semOn(2) ? (E.REG || []) : []).map(r => ({ g: 'Eksamen', t: r.n, sub: 'Eksamen · region ' + [].concat(r.nr).join(' og '), b: plain(`${r.kort}. ${r.ov || ''}`), go: '#eks/' + r.id })),
    ...(semOn(2) ? (E.GQ || []) : []).map(q => ({ g: 'Eksamen', t: q.t, sub: 'Eksamen · generelt spørgsmål ' + q.nr, b: plain(q.q), go: '#eks/' + q.id }))
  ];
}
function egneIdx() {
  return [
    ...S.noter.map(n => ({ g: 'Dine noter', t: noteTitel(n), sub: [n.g, n.k && lesTitel(n.k)].filter(Boolean).join(' · ') || 'Note', b: n.x, note: n.id })),
    ...filMeta().flatMap(f => [{ g: 'Dine filer', t: f.navn, sub: `${f.typ === 'pdf' ? 'PDF' : f.typ === 'docx' ? 'Word' : 'PowerPoint'} · ${f.antal} ${f.typ === 'pdf' ? 'sider' : f.typ === 'docx' ? 'afsnit' : 'slides'}`, b: f.fil, go: '#filer/' + f.id },
      ...f.s.map(s => ({ g: 'Dine filer', t: s.t || `Slide ${s.nr}`, sub: `${f.navn} · ${f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide'} ${s.nr}`, b: s.x, go: `#filer/${f.id}/${s.nr}` }))]),
    ...S.mine.map(m => ({ g: 'Dine kort', t: m.q, sub: m.e || 'Eget kort', b: `${m.a} ${m.x || ''}`, card: m.id }))
  ];
}
// Hver gruppe i søgningen skal stå her, ellers bliver den ikke vist.
const GRP = ['Dine noter', 'Dine filer', 'Dine kort', 'Lommekort', 'SOSU', 'Ergoterapi', 'Radiografi', 'Bioanalytik', 'Medicinregning', 'Samtaler', 'Træning', 'Skader', 'Lektioner', 'Muskler', 'Nerver', 'Knogler', 'Figurer', 'Eksamen'];
// Danske hverdagsord, der også skal finde de latinske og omvendt.
const SYN = [['rotatormanchet', 'rotatorcuff', 'rotator cuff'], ['skulderblad', 'scapula'], ['kraveben', 'clavicula'], ['overarm', 'humerus', 'brachium'], ['underarm', 'antebrachium'], ['albue', 'cubit'], ['håndled', 'carpus', 'radiocarpal'], ['lårben', 'femur'], ['skinneben', 'tibia'], ['lægben', 'fibula'], ['knæskal', 'patella'], ['hælben', 'calcaneus'], ['bækken', 'pelvis', 'coxae'], ['hofte', 'coxa'], ['ribben', 'costa'], ['brystben', 'sternum'], ['hvirvel', 'vertebra'], ['nakke', 'cervikal', 'cervical'], ['lænd', 'lumbal'], ['korsbånd', 'cruciat'], ['menisk', 'menisc'], ['lyske', 'inguinal'], ['diskus', 'discus'], ['ledbånd', 'ligament'], ['sene', 'tendo'], ['hjerte', 'cardi', 'kardi'], ['blodtryk', 'tryk'], ['lunge', 'pulmo']];
const synOf = w => { const g = SYN.find(x => x.some(y => w.startsWith(y) || (w.length >= 4 && y.startsWith(w)))); return g ? [w, ...g] : [w]; };
function findAll(q) {
  const ws = lc(q).split(/\s+/).filter(Boolean); if (!ws.length) return [];
  const alt = ws.map(synOf);
  const out = [];
  for (const it of [...egneIdx(), ...fastIdx(), ...eksIdx()]) {
    const T = lc(it.t), H = lc(`${it.t} ${it.sub || ''} ${it.b}`);
    if (!alt.every(a => a.some(w => H.includes(w)))) continue;
    let sc = 0; for (const w of alt.flat()) sc += T.startsWith(w) ? 4 : new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'u').test(T) ? 3 : T.includes(w) ? 2 : 0;
    out.push({ ...it, sc });
  }
  return out.sort((a, b) => b.sc - a.sc);
}
function mark(txt, ws) {
  let h = esc(txt); if (!ws.length) return h;
  const re = new RegExp('(' + ws.map(w => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'giu');
  return h.replace(re, '<mark>$1</mark>');
}
function snippet(b, ws) {
  const L = lc(b), i = Math.min(...ws.map(w => L.indexOf(w)).filter(x => x >= 0));
  if (!isFinite(i)) return b.slice(0, 120) + (b.length > 120 ? ' …' : '');
  const s = Math.max(0, i - 50); let e = Math.min(b.length, i + 110);
  return (s ? '… ' : '') + b.slice(s, e).trim() + (e < b.length ? ' …' : '');
}
function sog() {
  TRACK('soeg');
  if (EKSM && !OB.EKS && !sog.loading) { sog.loading = true; const sc = document.createElement('script'); sc.src = 'data/eksamen.js'; sc.onload = () => { EIDX = null; $('#sQ')?.dispatchEvent(new Event('input')); }; document.head.append(sc); }
  const { d, close } = dialog(`<div class="sogh"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="sQ" type="search" autocomplete="off" spellcheck="false" placeholder="Søg i alt, fx rotatormanchet eller n. ulnaris" aria-label="Søg i Origo" aria-controls="sRes" autofocus><button class="pill" type="button" data-x>Luk</button></div>
    <div id="sRes" class="sres" role="region" aria-live="polite"></div>`, 'sog');
  const inp = $('#sQ'), res = $('#sRes'); let hits = [];
  const tom = () => `<div class="stom"><p>Søg i lektioner, muskler, nerver, knogler, figurer og eksamen, og i dine egne noter, filer og kort.</p>
    <div class="stip">${['skulderblad', 'plexus brachialis', 'rotatormanchet', 'diskusprolaps', 'C5'].map(w => `<button class="pill" type="button" data-w="${w}">${w}</button>`).join('')}</div>
    <p class="mut small">Tip: tryk <kbd>/</kbd> eller <kbd>Ctrl</kbd>+<kbd>K</kbd> for at søge fra alle sider.</p></div>`;
  function draw() {
    const q = inp.value.trim(), ws = lc(q).split(/\s+/).filter(Boolean).flatMap(synOf);
    if (!q) { res.innerHTML = tom(); hits = []; return; }
    hits = findAll(q);
    if (!hits.length) { res.innerHTML = `<p class="stom">Ingen træf for «${esc(q)}». Prøv et kortere ord, eller stav det på latin.</p>`; return; }
    const best = g => Math.max(-1, ...hits.filter(x => x.g === g).map(x => x.sc));
    res.innerHTML = [...GRP].sort((a, b) => best(b) - best(a)).map(g => {
      const h = hits.filter(x => x.g === g); if (!h.length) return '';
      return `<section><h3>${g} <span class="mut">${h.length}</span></h3>${h.slice(0, 6).map(x => `<button class="shit" type="button" data-i="${hits.indexOf(x)}"><b>${mark(x.t, ws)}</b>${x.sub ? `<span class="ssub">${esc(x.sub)}</span>` : ''}${x.b ? `<span class="ssn">${mark(snippet(x.b, ws), ws)}</span>` : ''}</button>`).join('')}${h.length > 6 ? `<p class="mut small" style="margin:4px 12px 0">og ${h.length - 6} mere. Skriv flere ord for at finde det præcise.</p>` : ''}</section>`;
    }).join('');
  }
  function go(x) {
    if (x.plate) { close(); openPlate(x.plate); return; }
    let h = x.go;
    if (x.look) { lsel = x.look; h = '#opslag'; }
    if (x.note) { nEdit = x.note; h = '#noter'; }
    if (x.card) { mEdit = x.card; pmode = 'egne'; h = '#oev'; }
    close(); if (location.hash === h) route(); else location.hash = h;
  }
  inp.oninput = draw;
  inp.onkeydown = e => { if (e.key === 'Enter' && hits.length) { e.preventDefault(); res.querySelector('.shit')?.click(); } if (e.key === 'ArrowDown') { e.preventDefault(); res.querySelector('.shit')?.focus(); } };
  res.onkeydown = e => {
    const b = $$('.shit', res), i = b.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); b[Math.min(i + 1, b.length - 1)].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); i ? b[i - 1].focus() : inp.focus(); }
  };
  res.onclick = e => { const w = e.target.closest('[data-w]'); if (w) { inp.value = w.dataset.w; draw(); inp.focus(); return; } const b = e.target.closest('[data-i]'); if (b) go(hits[+b.dataset.i]); };
  draw(); inp.focus();
}

// ---------- router ----------
// ---------- holdkode ----------
// Koden kontrolleres ved at låse data/privat.bin op. Den gemmes på profilen, så stoffet også åbner på ens andre enheder.
async function holdProev(kode) {
  let ok = false;
  try { ok = await tjekKode(kode); } catch (e) { throw new Error('net'); }
  if (ok) try { localStorage.setItem('origo-hold', '1'); } catch (e) {}
  return ok;
}
async function holdAuto() { if (!REN || HOLD || !S.holdkode) return; try { if (await holdProev(S.holdkode)) location.reload(); } catch (e) {} }
function holdside() {
  const sagt = HOLD ? `<p class="lead">Holdets stof er åbent på denne enhed.</p><div class="accr"><a class="btn acc" href="#eksamen">Åbn eksamensstoffet</a><a class="btn" href="#laer">Se kapitlerne</a><button type="button" class="btn" id="hLuk">Skjul det igen</button></div>`
    : `<p class="lead">Har du fået en holdkode, åbner den anatomikapitlerne, eksamensspørgsmålene og forelæsningerne fra dit hold.</p>
    <form class="elockf" id="hForm"><input id="hKode" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Holdkode" aria-label="Holdkode" required><button class="btn acc">Lås op</button><span class="elockm" id="hSvar" role="status"></span></form>
    <p class="mut small">Koden er kun til dig, der går på holdet. Del den ikke med andre. Har du en profil, og er du logget ind, åbner stoffet også på dine andre enheder.</p>`;
  app.innerHTML = `<article class="prose"><div class="kick">Holdkode</div><h1>Stof fra dit hold</h1>${sagt}</article>`;
  const f = $('#hForm'), luk = $('#hLuk');
  if (luk) luk.onclick = () => { S.holdkode = ''; save(); try { localStorage.removeItem('origo-hold'); } catch (e) {} setTimeout(() => location.reload(), 400); };
  if (f) f.onsubmit = async e => {
    e.preventDefault(); const m = $('#hSvar'), b = $('button', f), kode = $('#hKode').value.trim().toLowerCase(); b.disabled = true; m.textContent = 'Låser op …';
    try {
      if (!await holdProev(kode)) { m.textContent = 'Koden passer ikke. Tjek stavningen.'; b.disabled = false; return; }
      S.holdkode = kode; save(); if (CLOUD.user) await push(); m.textContent = 'Koden passer. Åbner …'; location.hash = '#hold'; location.reload();
    } catch (x) { m.textContent = 'Stoffet kunne ikke hentes. Prøv igen, når du har net.'; b.disabled = false; }
  };
}
const eksLoad = () => !EKSM || OB.EKS ? Promise.resolve() : (eksLoad.p ||= new Promise(r => { const sc = document.createElement('script'); sc.src = 'data/eksamen.js'; sc.onload = sc.onerror = r; document.head.appendChild(sc); }));
function route() {
  flushNote?.(); lb.hidden = true; $('#acc')?.remove();
  const h = location.hash.slice(1) || 'hjem';
  const kv = h.endsWith('/kort'), les = parseLesson(kv ? h.slice(0, -5) : h), kap = kapSyn(KAP[h]) ? KAP[h] : null;
  const sec = les || kap || h === 'fag' ? 'laer' : h.startsWith('eks') || h === 'synopsis' || h.startsWith('mundtlig') ? 'eksamen' : h.startsWith('filer') || h.startsWith('egeneksamen') ? 'noter' : h.startsWith('opslag') ? 'opslag' : h.startsWith('tutor') ? 'tutor' : h.startsWith('grupper') ? 'noter' : h.startsWith('dyst') || h === 'overblik' || h.startsWith('dagens') || h.startsWith('lommekort') || h.startsWith('samtale') || h.startsWith('foelg') || h.startsWith('notat') || h.startsWith('proeve') || h.startsWith('program') || h === 'uge' || h.startsWith('uge/') || h.startsWith('kroppen') || h.startsWith('medregn') || h.startsWith('undersoeg') || h.startsWith('labsvar') || h.startsWith('billedtjek') || h.startsWith('hjemmet') || h.startsWith('anderledes') || h === 'gennemsyn' ? 'hjem' : h;
  $$('nav.main a').forEach(a => { if (a.dataset.r === sec) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (les) (kv ? lessonKort : lesson)(les[0], les[1]);
  else if (kap) { TRACK('kapitel_aabnet', h); chapter(h); }
  else if (h === 'hold') holdside();
  else if (!EKSM && (h === 'eksamen' || h.startsWith('eks/'))) location.hash = '#mundtlig';
  else if (DAG() && (h === 'dagens' || h.startsWith('dagens/'))) { const ven = DAG().find(c => c.id === h.slice(7)); dagens(h === 'dagens/ekstra', ven); }
  else if (h === 'lommekort' || h.startsWith('lommekort/')) lommekort(h.slice(10));
  else if (h === 'program' || h.startsWith('program/')) program(PRGCTX(), h.slice(8));
  else if (UGE().length && (h === 'uge' || h.startsWith('uge/'))) h === 'uge/min' ? egenUge({ ...UGECTX(), dayStr, addDays, toast }) : ugeplan(UGECTX(), h.slice(4));
  else if (h === 'kroppen' || h.startsWith('kroppen/')) krop(KRPCTX(), h.slice(8));
  else if (MAK().length && (h === 'makker' || h.startsWith('makker/'))) makker(MAKCTX(), h.slice(7));
  else if (h === 'medregn' || h.startsWith('medregn/')) medregn(MEDCTX(), h.slice(8));
  else if (h === 'anderledes' || h.startsWith('anderledes/')) anderledes(ANDCTX(), h.slice(11));
  else if (h === 'hjemmet' || h.startsWith('hjemmet/')) hjembesoeg(HJMCTX(), h.slice(8));
  else if (h === 'billedtjek' || h.startsWith('billedtjek/')) billedtjek(BTCTX(), h.slice(11));
  else if (h === 'labsvar' || h.startsWith('labsvar/')) labsvar(LABCTX(), h.slice(8));
  else if (SKA().length && (h === 'skader' || h.startsWith('skader/'))) skader(SKACTX(), h.slice(7));
  else if (h === 'undersoeg' || h.startsWith('undersoeg/')) undersoeg(UNDCTX(), h.slice(10));
  else if (h === 'proeve' || h.startsWith('proeve/')) proeve({ ...PRVCTX(), udd: S.udd }, h.slice(7));
  else if (h === 'egeneksamen' || h.startsWith('egeneksamen/')) egenEksamen({ ...SAMCTX(), filTekst }, h.slice(12));
  else if (h === 'samtale' || h.startsWith('samtale/')) samtale(SAMCTX(), h.slice(8));
  else if (/^gennemsyn(\/\w+)?$/.test(h) && DAG()) gennemsyn(h === 'gennemsyn/medregn' || PRV().some(x => x.fag === h.split('/')[1]) ? h.split('/')[1] : '');
  else if (FLG().length && (h === 'foelg' || h.startsWith('foelg/'))) foelg(FLGCTX(), h.slice(6));
  else if (NOT().length && (h === 'notat' || h.startsWith('notat/'))) notat(NOTCTX(), h.slice(6));
  else if (h === 'testuge') testuge({ app, toast, send: t => sendBesked('Testuge', t, 'testuge'), faerdig: () => { S.tuge = 1; save(); } });
  else if (h === 'laer') chapters();
  else if (h === 'fag') chapters();
  else if (h === 'oev/anat') { pmode = 'anat'; TRACK('oev_start', 'anatomi'); practice(); }
  else if (h === 'oev') { if (pmode === 'anat') pmode = 'kort'; TRACK('oev_start', S.scope); practice(); }
  else if (h === 'opslag') lookup(null);
  else if (h.startsWith('opslag/')) lookup(decodeURIComponent(h.slice(7)));
  else if (h === 'noter') notes();
  else if (h === 'filer' || h.startsWith('filer/')) { flushNote = null; filer({ relLek, track: TRACK, app, S, save, route, dialog, noteBox, noteWire, swipe, touch, newId, toast, tabs: stofTabs, findBegreb, has3d, planteFor, src, sky: () => CLOUD.user ? CLOUD.sb : null, login: () => konto('ind') }, h.slice(6)); }
  else if (h === 'privatliv') privatliv();
  else if (h === 'kreditering') kreditering();
  else if (h === 'installer') installer();
  else if (h === 'vilkaar') vilkaar();
  else if (h === 'synopsis') synopsis({ app, S, save, toast, ren: REN });
  else if (h === 'mundtlig' || h.startsWith('mundtlig/')) mundtlig({ app, S, save, toast, OB }, h.slice(9));
  else if (h === 'overblik') overblik();
  else if (h === 'plan') PLAN().opsaet();
  else if (h === 'plan/husk') PLAN().husk();
  else if (h === 'plan/kort') { const l = PLAN().dagensKort(); if (!l.length) location.hash = '#hjem'; else { app.innerHTML = `<div class="prac"><div class="kick">${LANG === 'en' ? 'My plan' : 'Min plan'}</div><h1>${LANG === 'en' ? "Today's cards" : 'Dagens kort'}</h1><div style="margin-top:18px" id="pBody"></div></div>`; TRACK('oev_start', 'plan'); cardRound(l); } }
  else if (h === 'dyst' || h.startsWith('dyst/')) dyst(DYSTCTX(), h.slice(5));
  else if (h === 'grupper' || h.startsWith('grupper/')) grupper(GCTX(), h.slice(8));
  else if (h === 'tutor' || h.startsWith('tutor/')) TRACK('tutor_aabnet'), eksLoad().then(() => location.hash.slice(1) === h && tutor({ start: (p => ({ kap: p[1] || '', q: decodeURIComponent(p[2] || ''), go: p[3] === 'go', extra: decodeURIComponent(p[4] || ''), boost: decodeURIComponent(p[5] || '') }))(h.split('/')), filer: filMeta, eksFor: eksForLekt, app, S, OB, save, $, visKap: mitKap, noteHref: k => k ? kHref(k) : '#noter', udd: S.udd, lektionKort: (kap, n) => { const l = KAP[kap] && LES(kap)[n - 1]; if (!l) return -1; let c = 0; (l.quiz || []).forEach(z => { if (z.t || z.fig || !Array.isArray(z.a) || z.r === undefined || S.mine.some(m => m.q === z.q)) return; S.mine.push({ id: newId(), t: 'quiz', q: z.q, a: z.a[z.r], d: z.a.filter((_, j) => j !== z.r).slice(0, 3), x: z.x || '', e: KAP[kap].titel }); c++; }); if (c) save(); return c; },
    mangler: async spm => { const cfg = window.OVB_CONFIG || {}; try { const r = await fetch(cfg.supabaseUrl + '/rest/v1/beta_besked', { method: 'POST', headers: { apikey: cfg.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ type: 'Idé', tekst: 'Tutor mangler: ' + String(spm).slice(0, 300), side: 'tutor', enhed: enhed(), email: null }) }); return r.ok; } catch (e) { return false; } },
    track: TRACK,
    nytKort: (q, a, x, e) => { if (S.mine.some(m => m.q === q)) return false; S.mine.push({ id: newId(), q: q.slice(0, 500), a: a.slice(0, 500), x: (x || '').slice(0, 300), e: e || 'Fra tutoren' }); save(); return true; }, fejl: (kap, o) => noteFejl('t:' + o.q.slice(0, 80), { k: kap, q: o.q, a: o.valg.find(v => v.ok).t, d: o.valg.filter(v => !v.ok).map(v => v.t), x: o.x }) }));
  else if (h === 'eksamen' || h.startsWith('eks/')) { TRACK('eksamen_start'); eksamen({ app, S, save, src, openPlate, route, noteBox, noteWire }, h.slice(4)); }
  else home();
  window.scrollTo(0, 0);
}
if (!EKSM) $('nav.main a[data-r=eksamen]')?.remove();
addEventListener('hashchange', route);
$('#chips').addEventListener('click', e => { if (e.target.closest('.fbk')) feedback(); });
$('#sogBtn').onclick = () => sog();
document.addEventListener('keydown', e => {
  const t = e.target, typing = t.closest?.('input, textarea, select, [contenteditable]');
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !$('#acc'))) { e.preventDefault(); sog(); }
});
// Sprogvælger i bunden af siden.
$('footer .wrap')?.insertAdjacentHTML('afterbegin', `<label class="sprogv"><span>Sprog · Language</span><select id="sprogV" data-no-t>${SPROG.map(([k, n]) => `<option value="${k}"${k === LANG ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`);
$('#sprogV').onchange = e => saetSprog(e.target.value);
// Fra velkomstsiden kan man vælge studie: app.html?studie=fys#dagens
{ const u = new URLSearchParams(location.search).get('studie'); if (u) { if (!S.udd && UDD.some(([k]) => k === u)) { S.udd = u; save(); } history.replaceState(null, '', location.pathname + location.hash); } }
// Uden net: et billede, der ikke er hentet endnu, bliver til en rolig besked og hentes igen, når nettet er tilbage.
document.addEventListener('error', e => { const i = e.target; if (i.tagName !== 'IMG' || navigator.onLine || i.dataset.mgl) return; i.dataset.mgl = i.getAttribute('src'); i.classList.add('mgl'); if (!(+i.getAttribute('width') < 90 && i.hasAttribute('width')) && i.parentElement.clientWidth > 160 && !i.closest('a') && i.nextElementSibling?.className !== 'mglt') i.insertAdjacentHTML('afterend', `<span class="mglt">${esc(LANG === 'en' ? 'The picture appears when you are online again.' : 'Billedet kommer, når du har net igen.')}</span>`); }, true);
addEventListener('online', () => document.querySelectorAll('img[data-mgl]').forEach(i => { if (i.nextElementSibling?.classList.contains('mglt')) i.nextElementSibling.remove(); i.classList.remove('mgl'); const s = i.dataset.mgl; delete i.dataset.mgl; i.src = s; }));
// Gem stille billederne til lommekortene og de kapitler, man er i gang med, så de også virker uden net (sw.js: beskeden { hent }).
if ('serviceWorker' in navigator && !(navigator.connection || {}).saveData) setTimeout(() => {
  const s = new Set(), i = new Set(Object.keys(S.done || {}).map(k => k.replace(/-\d+$/, '')).filter(k => KAP[k] && kapSyn(KAP[k])));
  JSON.stringify([OB.LOMME, [...i].map(k => OB.LEKTIONER[k])], (k, v) => { if (typeof v === 'string') { if (OB.PLANCHER[v]) s.add(src(v)); for (const m of v.match(/img\/[\w\/-]+\.(?:svg|webp)/g) || []) s.add(m); } return v; });
  navigator.serviceWorker.ready.then(r => r.active && r.active.postMessage({ hent: [...s] })).catch(() => {});
}, 20000);
chips(); route(); velkomst();
// Første gang på en ny dag sendes kun 'dag-2' o.l. i et samlet dagstal. Intet id, så ingen kan følges.
TRACK('app_start', nyDag(dayStr())); if (erApp()) TRACK('installeret');
filIndlaes().then(() => { if (['', '#', '#hjem'].includes(location.hash)) home(); });
}

