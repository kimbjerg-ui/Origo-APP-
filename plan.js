// Origo · Min plan (#plan): studie, semester, eksamensdato og tid. Ud fra det lægger appen én kort plan hver dag, med kortene fra ens egne slides.
// S.plan = { sem, praktik, min, fag: [kapitler], uden: [filnavne, der ikke skal med], fra: dato }. Eksamensdatoen ligger i S.eksamen som før.
// S.planD = dagens plan. Den lægges én gang pr. dag og ændrer sig ikke, mens man øver: { d, trin: [{ t: 'kort', ids } | { t: 'lek', id } | { t: 'slides', id } | { t: 'case' } | { t: 'lomme', id } | { t: 'samt', id } | { t: 'proeve', id } | { t: 'mundt', sig }] }
// Semestrene er et forslag til rækkefølge, ikke en studieordning. Derfor kan man altid rette emnerne selv.
export const SEMESTRE = { fys: 7, syg: 7, erg: 7, rad: 7, bio: 7, med: 12, idr: 10 };
export const TID = { 10: { kort: 15, lek: .5 }, 20: { kort: 15, lek: 1 }, 30: { kort: 20, lek: 2 } };
const GRUND = ['anat', 'fys', 'kem', 'blod'], METODE = ['evidens', 'etikjura', 'folkesundhed'], TIDLIG = ['straaling', 'billeddiag'];
export const fase = (id, fagAf) => METODE.includes(id) ? 'm' : TIDLIG.includes(id) || GRUND.includes(fagAf(id)) ? 'g' : 'k';
// Forslag til emner: tidligt i studiet grundfagene først, senere og i praktik det kliniske, og på sidste semester metode først.
// plads: så mange lektioner er der tid til før eksamen. lek(k): antal ulæste lektioner i kapitlet. Mindst tre kapitler.
export function forslag({ udd, sem, praktik, kaps, fagAf, antal = 8, plads = Infinity, lek = () => 0 }) {
  const max = SEMESTRE[udd], raek = praktik ? 'kmg' : !sem || !max ? '' : sem === max || (udd === 'idr' && sem === 6) ? 'mkg' : sem <= (udd === 'med' ? 4 : 2) ? 'gkm' : 'kgm';
  let sum = 0; const alle = raek ? [...raek].flatMap(f => kaps.filter(k => fase(k, fagAf) === f)) : kaps;
  return alle.slice(0, antal).filter((k, i) => (sum += lek(k)) <= plads || i < 3);
}
const dg = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
// De sidste dage før eksamen er kun til gentagelse. Er der lang tid til, er det den sidste uge.
export const slutDage = (fra, eks) => { const n = dg(fra, eks); return n > 14 ? 7 : n > 5 ? 2 : 0; };
// Når man det? Regner med, at man øver hver dag. rest: lektioner tilbage.
export function prognose({ rest, min, idag, fra, eks }) {
  const dage = Math.ceil(rest / TID[min].lek);
  if (!eks || dg(idag, eks) < 0) return { dage };
  const laes = Math.max(0, dg(idag, eks) - slutDage(fra, eks)); // dage, hvor der er plads til nye lektioner
  return { dage, laes, ok: dage <= laes, slut: dg(idag, eks) <= slutDage(fra, eks) };
}
const flet = (a, b) => { const u = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) u.push(a[i]); if (b[i]) u.push(b[i]); } return u; };
// Dagens kort: først dem, man er ved at glemme, så nye. Kort fra egne slides får hver anden plads, så ens eget stof altid er med.
export function vaelgKort({ pool, S, idag, fag, uden, laest, n, svag }) {
  const eget = c => c.mine || c.id.startsWith('e:'), med = c => eget(c) ? !uden.includes(c.emne || '') : c.kaps.some(k => fag.includes(k)) || c.fejl;
  const M = pool.filter(med), due = M.filter(c => S.cards[c.id] && S.cards[c.id].due <= idag).sort((a, b) => svag(b) - svag(a)), ny = M.filter(c => !S.cards[c.id]);
  const bland = L => flet(L.filter(eget), L.filter(c => !eget(c)));
  return bland(due).concat(bland(ny.filter(c => eget(c) || c.kaps.some(k => laest.includes(k)))).slice(0, 10)).slice(0, n);
}
// Påmindelsen er en aftale i ens egen kalender. Origo sender intet og gemmer intet, og den fjernes ved at slette aftalen.
// Uden eksamensdato stopper den af sig selv efter et halvt år.
export function paamind({ kl, idag, eks, min, url, en, addDays }) {
  const D = x => x.replace(/-/g, ''), [h, m] = kl.split(':').map(Number), sl = h * 60 + m + min, start = `${D(idag)}T${kl.replace(':', '')}00`;
  const slut = `${D(sl >= 1440 ? addDays(idag, 1) : idag)}T${String(Math.floor(sl / 60) % 24).padStart(2, '0')}${String(sl % 60).padStart(2, '0')}00`, til = D(eks || addDays(idag, 182));
  const titel = en ? 'Practise in Origo Study' : 'Øv i Origo Study', tekst = en ? `Your plan for today is ready. About ${min} minutes.` : `Dagens plan er klar. Ca. ${min} minutter.`, regel = `RRULE:FREQ=DAILY;UNTIL=${til}T235959`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Origo//Min plan//DA', 'BEGIN:VEVENT', `UID:origo-min-plan-${D(idag)}@origo`, `DTSTAMP:${D(idag)}T000000Z`, `DTSTART:${start}`, `DTEND:${slut}`, regel, `SUMMARY:${titel}`, `DESCRIPTION:${tekst.replace(/,/g, '\\,')}`, `URL:${url}`, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${titel}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  const google = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: titel, details: `${tekst} ${url}`, dates: `${start}/${slut}`, recur: regel + 'Z' });
  return { ics, google };
}
export function plan(c) {
  const { S, esc, en, dayStr, LES, KAP } = c, t = (a, b) => en ? b : a, P = () => S.plan, idag = dayStr();
  const kaps = () => c.kaps().map(k => k.id), fag = () => P().fag.filter(id => KAP[id] && c.mitKap(KAP[id])), lekId = (k, i) => `${k}-${i + 1}`;
  const ulaest = () => fag().flatMap(k => LES(k).map((l, i) => ({ id: lekId(k, i), l, k })).filter(x => !S.done[x.id]));
  const filer = () => c.filMeta().filter(f => !f.bil && f.antal > 0), navn = f => f.navn.slice(0, 60);
  const eks = () => S.eksamen && dg(idag, S.eksamen) >= 0 ? S.eksamen : '', prog = () => prognose({ rest: ulaest().length, min: P().min, idag, fra: P().fra, eks: eks() });
  const harPlan = () => !!P() && (fag().length > 0 || (P().egne && (S.mine.length > 0 || filer().length > 0)));
  const mSig = () => { let h = 7; for (const x of JSON.stringify(S.ek?.krav || {})) h = (h * 31 + x.charCodeAt(0)) | 0; return h; };

  const nyFil = () => filer().find(f => !P().uden.includes(navn(f)) && !(S.filKort || {})[f.id] && !S.mine.some(m => m.e === navn(f)));
  const kortIds = (n, laest) => vaelgKort({ pool: c.pool(), S, idag, fag: fag(), uden: P().uden, laest, n, svag: c.svag }).map(x => x.id);
  // I praktik: skiftevis et lommekort og en samtale. Det, man ikke har øvet, eller som ligger længst tilbage, kommer først.
  const aeldst = (L, type) => [...L].sort((a, b) => (S.oevet[`${type}/${a.id}`] || '').localeCompare(S.oevet[`${type}/${b.id}`] || ''))[0];
  function praktikTrin(dag) {
    const l = aeldst(c.lomme(), 'lommekort'), A = c.samt(), s = A.find(x => S.samt[x.id] === undefined && !S.oevet[`samtale/${x.id}`]) || aeldst(A, 'samtale');
    return s && (dag % 2 || !l) ? { t: 'samt', id: s.id } : l ? { t: 'lomme', id: l.id } : null;
  }
  const iDag = k => S.oevet[k] === idag;
  function lag() {
    const p = P(), T = TID[p.min], g = prog(), slut = !!g.slut, dag = dg(p.fra, idag), trin = [], U = ulaest();
    const lekDag = p.min !== 10 || dag % 2 === 0;
    const nyF = nyFil();
    if (nyF) trin.push({ t: 'slides', id: nyF.id });
    const laest = fag().filter(k => LES(k).some((_, i) => S.done[lekId(k, i)]));
    const ids = kortIds(slut ? T.kort + 5 : T.kort, laest);
    const lek = slut || !(lekDag || !ids.length) ? [] : U.slice(0, Math.max(1, Math.floor(T.lek)));
    if (ids.length && (p.min !== 10 || !lek.length || !lekDag)) trin.push({ t: 'kort', ids });
    lek.forEach(x => trin.push({ t: 'lek', id: x.id }));
    const pk = p.praktik && !slut && praktikTrin(dag);
    if (pk) trin.push(pk);
    else if (p.min !== 10 || !lek.length) {
      const pr = slut && c.proeve();
      trin.push(c.mundtlig() ? { t: 'mundt', sig: mSig() } : pr ? { t: 'proeve', id: pr.id } : { t: 'case' });
    }
    S.planD = { d: idag, trin }; c.save();
  }
  // Lægger man slides op i dag, eller laver man de første kort af dem, kommer de med i dag. Resten af dagens plan står fast.
  const D = () => {
    if (!S.planD || S.planD.d !== idag || !Array.isArray(S.planD.trin)) lag();
    const T = S.planD.trin, har = x => T.some(y => y.t === x), f = !har('slides') && nyFil();
    if (f) { T.unshift({ t: 'slides', id: f.id }); c.save(); }
    if (!har('kort') && S.mine.some(m => !P().uden.includes(m.e || '') && !S.cards[m.id])) { const ids = kortIds(TID[P().min].kort, []); if (ids.length) { T.splice(har('slides') ? 1 : 0, 0, { t: 'kort', ids }); c.save(); } }
    return S.planD;
  };
  const mangler = ids => ids.filter(id => { const k = c.kort(id); return k && S.stats[id]?.t !== idag; });
  // Ét trin, som det vises: titel, tekst, minutter, link og om det er klaret.
  function vis(x) {
    if (x.t === 'kort') {
      const m = mangler(x.ids), e = x.ids.filter(id => id.startsWith('e:')).length;
      return { ikon: '↻', titel: t(`Øv ${x.ids.length} kort`, `Practise ${x.ids.length} cards`), tekst: e ? e === x.ids.length ? t('Alle fra dit eget stof', 'All from your own material') : t(`${e} fra dit eget stof`, `${e} from your own material`) : t('Det, du er ved at glemme, og lidt nyt', 'What you are about to forget, and a little new'), min: Math.max(1, Math.round(m.length * .4)), href: '#plan/kort', ok: !m.length };
    }
    if (x.t === 'lek') { const m = /^(.+)-(\d+)$/.exec(x.id), l = m && KAP[m[1]] && LES(m[1])[m[2] - 1]; return l ? { ikon: '▤', titel: l.titel, tekst: KAP[m[1]].titel, min: l.min || 9, href: `#${x.id}/kort`, ok: !!S.done[x.id] } : null; }
    if (x.t === 'slides') { const f = filer().find(y => y.id === x.id); return f ? { ikon: '⧉', titel: t('Lav kort af dine slides', 'Make cards from your slides'), tekst: f.navn, min: 3, href: `#filer/${f.id}`, ok: !!(S.filKort || {})[f.id] || S.mine.some(m => m.e === navn(f)) } : null; }
    if (x.t === 'mundt') return { ikon: '◉', titel: t('Øv den mundtlige eksamen', 'Practise the oral exam'), tekst: t('Sig det højt, og se, hvad du mangler', 'Say it out loud and see what you miss'), min: 5, href: '#eks/igen', ok: x.sig !== mSig() };
    if (x.t === 'proeve') { const q = c.proeve(x.id); return q ? { ikon: '◉', titel: t('Øv en eksamenscase', 'Practise an exam case'), tekst: q.titel, min: 8, href: `#proeve/${x.id}`, ok: iDag(`proeve/${x.id}`) } : null; }
    if (x.t === 'lomme') { const k = c.lomme().find(y => y.id === x.id); return k ? { ikon: '☑', titel: t('Læs et lommekort', 'Read a pocket card'), tekst: k.titel, min: 2, href: `#lommekort/${k.id}`, ok: iDag(`lommekort/${k.id}`) } : null; }
    if (x.t === 'samt') { const k = c.samt().find(y => y.id === x.id); return k ? { ikon: '❝', titel: t('Øv en samtale', 'Practise a conversation'), tekst: k.titel, min: 5, href: `#samtale/${k.id}`, ok: iDag(`samtale/${k.id}`) } : null; }
    const s = c.dagSag(); return s ? { ikon: '♡', titel: S.udd === 'idr' ? t('Dagens case', 'Case of the day') : t('Dagens patient', 'Patient of the day'), tekst: s.titel, min: 2, href: '#dagens', ok: c.dagKlar() } : null;
  }
  const semTekst = () => P().praktik ? t('I praktik', 'On placement') : P().sem ? t(`${P().sem}. semester`, `Semester ${P().sem}`) : '';
  const dato = d => new Date(d + 'T12:00:00').toLocaleDateString(en ? 'en-GB' : 'da-DK', { day: 'numeric', month: 'long' });
  function tempo() {
    const g = prog(), n = ulaest().length; if (!fag().length) return '';
    if (!n) return t('Du har læst alle lektioner i din plan. Nu gælder det om at holde det ved lige.', 'You have read every lesson in your plan. Now it is about keeping it fresh.');
    if (g.slut) return t('Nu er det kun gentagelse. Du skal ikke lære nyt så tæt på eksamen.', 'Only revision now. No new material this close to the exam.');
    if (g.ok === undefined) return t(`${n} ${n === 1 ? 'lektion' : 'lektioner'} tilbage. Øver du hver dag, er du igennem ${dato(c.addDays(idag, g.dage))}.`, `${n} ${n === 1 ? 'lesson' : 'lessons'} left. If you practise every day, you will be through on ${dato(c.addDays(idag, g.dage))}.`);
    return g.ok ? t(`Du når det. ${n} ${n === 1 ? 'lektion' : 'lektioner'} tilbage, og der er plads til dem alle før eksamen.`, `You will make it. ${n} ${n === 1 ? 'lesson' : 'lessons'} left, and there is room for all of them before the exam.`)
      : t(`Det bliver stramt: ${n} lektioner tilbage. Vælg mere tid eller færre emner.`, `It will be tight: ${n} lessons left. Choose more time or fewer topics.`);
  }
  // Forsidens kort. Uden plan: en kort invitation.
  function kort(uge, flamme) {
    if (!harPlan()) return '';
    const V = D().trin.map(vis).filter(Boolean), nu = V.find(x => !x.ok), min = V.filter(x => !x.ok).reduce((a, x) => a + x.min, 0), klar = V.filter(x => x.ok).length, e = eks(), n = e ? dg(idag, e) : null;
    const over = S.eksamen && !e, tp = tempo();
    return `<section class="card dag mplan${nu ? '' : ' klar'}" data-top="plan" aria-labelledby="mpH" data-no-t><div class="dagt"><span class="eyebrow">${[t('Min plan', 'My plan'), semTekst(), n === null ? '' : n === 0 ? t('Eksamen i dag', 'Exam today') : t(`${n} ${n === 1 ? 'dag' : 'dage'} til eksamen`, `${n} ${n === 1 ? 'day' : 'days'} to the exam`)].filter(Boolean).join(' · ')}</span>${flamme}</div>
      <h2 id="mpH">${nu ? t(`I dag: ca. ${min} minutter`, `Today: about ${min} minutes`) : t('Klaret for i dag', 'Done for today')}</h2>
      <span class="bar" role="img" aria-label="${t(`${klar} af ${V.length} klaret`, `${klar} of ${V.length} done`)}"><i style="width:${V.length ? Math.round(klar / V.length * 100) : 100}%"></i></span>
      <ol class="plsk mpl">${V.map(x => `<li class="${x.ok ? 'ok' : x === nu ? 'nu' : ''}"><a href="${x.href}"><span class="pli" aria-hidden="true">${x.ok ? '✓' : x.ikon}</span><span class="plt"><b>${esc(x.titel)}</b><span>${esc(x.tekst)}</span></span><span class="plm">${x.ok ? t('Klaret', 'Done') : x.min + ' min'}</span></a></li>`).join('')}</ol>
      ${nu ? `<a class="btn acc dagb" href="${nu.href}">${klar ? t('Fortsæt', 'Continue') : t('Start', 'Start')}</a>` : `<a class="btn line dagb" href="#oev">${t('Jeg vil øve mere', 'I want to practise more')}</a>`}
      ${over ? `<p class="mpt">${t('Din eksamen er overstået. Skal vi lægge en ny plan?', 'Your exam is over. Shall we make a new plan?')}</p>` : tp ? `<p class="mpt">${tp}</p>` : ''}
      <a class="mpr" href="#plan/husk">${t('Få en påmindelse', 'Get a reminder')}</a><a class="mpr" href="#plan">${over ? t('Lav en ny plan', 'Make a new plan') : t('Ret planen', 'Edit the plan')}</a>
      ${uge ? `<div class="wkd">${uge}</div>` : ''}</section>`;
  }
  const invitation = () => !S.udd || harPlan() ? '' : `<a class="exban mpi" href="#plan" data-no-t><span><span class="eyebrow">${t('Min plan', 'My plan')}</span><b>${t('Få en plan for hver dag', 'Get a plan for every day')}</b><span class="mut">${t('Vælg semester og eksamensdato. Så siger Origo, hvad du skal øve i dag.', 'Choose your semester and exam date. Origo then tells you what to practise today.')}</span></span><span class="btn acc">${t('Lav min plan', 'Make my plan')}</span></a>`;

  // Opsætningen: én side med fire spørgsmål. Alt er valgt på forhånd, så man kan nøjes med at trykke Gem.
  function opsaet() {
    if (!S.udd) { c.app.innerHTML = `<div class="mpo"><div class="kick">${t('Min plan', 'My plan')}</div><h1>${t('Hvad læser du?', 'What do you study?')}</h1><p class="lead">${t('Vælg dit studie, så kan vi lægge planen.', 'Choose your programme, and we can make the plan.')}</p>${c.uddChips()}</div>`; c.app.querySelectorAll('[data-vu]').forEach(b => b.onclick = () => c.vaelgStudie(b.dataset.vu)); return; }
    const p0 = P(), max = SEMESTRE[S.udd], K = c.kaps(), F = filer(), kendt = p0 && p0.fag.filter(id => K.some(k => k.id === id));
    const st = { sem: p0?.sem || 0, praktik: !!p0?.praktik, min: p0?.min || 20, eks: eks(), uden: new Set(p0?.uden || []), fag: new Set(kendt && kendt.length ? kendt : []), roert: !!(kendt && kendt.length), alle: false };
    const rest = k => LES(k).filter((_, i) => !S.done[lekId(k, i)]).length, fra = () => p0 && S.eksamen === st.eks ? p0.fra : idag;
    const plads = () => st.eks ? Math.floor(Math.max(0, dg(idag, st.eks) - slutDage(fra(), st.eks)) * TID[st.min].lek) : Infinity;
    const foreslaa = () => { if (!st.roert) st.fag = new Set(forslag({ udd: S.udd, sem: st.sem, praktik: st.praktik, kaps: kaps(), fagAf: c.fagAf, plads: plads(), lek: rest })); };
    // Siger med det samme, om det valgte kan nås.
    const status = () => { const n = [...st.fag].reduce((a, k) => a + rest(k), 0); if (!n) return ''; const g = prognose({ rest: n, min: st.min, idag, fra: fra(), eks: st.eks });
      return g.ok === undefined ? t(`${n} lektioner. Øver du hver dag, tager det ca. ${g.dage} dage.`, `${n} lessons. If you practise every day, it takes about ${g.dage} days.`) : g.ok ? t(`${n} lektioner. Det kan du nå før eksamen.`, `${n} lessons. You can make that before the exam.`) : t(`${n} lektioner er mere, end du når før eksamen. Vælg mere tid eller færre kapitler.`, `${n} lessons is more than you can fit in before the exam. Choose more time or fewer chapters.`); };
    foreslaa();
    const chip = (n, v, on, tx) => `<button type="button" class="chip semc${on ? ' on' : ''}" data-${n}="${v}" aria-pressed="${on}">${tx}</button>`;
    const emner = [...F.map(f => navn(f)), ...new Set(S.mine.map(m => m.e).filter(Boolean))].filter((x, i, A) => A.indexOf(x) === i);
    function tegn(fokus) {
      const vises = st.alle ? K : K.filter((k, i) => st.fag.has(k.id) || i < 8), flere = K.length - vises.length;
      c.app.innerHTML = `<div class="mpo" data-no-t><div class="kick">${t('Min plan', 'My plan')} · ${esc(c.uddNavn())}</div><h1>${p0 ? t('Ret din plan', 'Edit your plan') : t('Lad os lægge din plan', "Let's make your plan")}</h1><p class="lead">${t('Fire spørgsmål. Du kan altid ændre det igen.', 'Four questions. You can always change it later.')}</p>
        <section><h2>1. ${t('Hvor er du i studiet?', 'Where are you in your studies?')}</h2><div class="sembar" role="group">${max ? Array.from({ length: max }, (_, i) => chip('se', i + 1, st.sem === i + 1, t(`${i + 1}. semester`, `Semester ${i + 1}`))).join('') : ''}${chip('pr', 1, st.praktik, t('Jeg er i praktik nu', "I'm on placement now"))}</div>${st.praktik ? `<p class="mut">${t('Så får du et lommekort eller en samtale hver dag.', 'You will get a pocket card or a conversation every day.')}</p>` : ''}</section>
        <section><h2><label for="mpE">2. ${t('Hvornår er din næste eksamen?', 'When is your next exam?')}</label></h2><div class="mpe"><input id="mpE" type="date" min="${idag}" value="${esc(st.eks)}">${st.eks ? `<button type="button" class="btn ghost" id="mpX">${t('Fjern datoen', 'Remove the date')}</button>` : `<span class="mut">${t('Spring over, hvis du ikke kender datoen.', 'Skip this if you do not know the date.')}</span>`}</div></section>
        <section><h2>3. ${t('Hvor meget tid har du om dagen?', 'How much time do you have a day?')}</h2><div class="sembar" role="group">${[10, 20, 30].map(m => chip('mi', m, st.min === m, t(`Ca. ${m} min`, `About ${m} min`))).join('')}</div></section>
        <section><h2>4. ${t('Hvad skal du kunne?', 'What do you need to know?')}</h2>
          <h3>${t('Dine egne slides', 'Your own slides')}</h3>${emner.length ? `<div class="mpl2">${emner.map((e, i) => `<label><input type="checkbox" data-eg="${i}"${st.uden.has(e) ? '' : ' checked'}><span>${esc(e)}</span></label>`).join('')}</div><a class="mpr" href="#filer">${t('Læg flere slides op', 'Add more slides')}</a>` : `<p class="mut">${t('Læg dine slides op, og lav kort af dem. Så kommer dit eget pensum med hver dag.', 'Add your slides and make cards from them. Then your own syllabus is included every day.')}</p><a class="btn line" href="#filer">${t('Læg slides op', 'Add slides')}</a>`}
          <h3>${t('Kapitler i Origo', 'Chapters in Origo')} <span class="mut" id="mpN">${st.fag.size}</span></h3><p class="mut small">${t('Det er Origos forslag. Følg din egen studieordning, og ret til, hvis noget ikke passer.', 'This is what Origo suggests. Follow your own curriculum and adjust anything that does not fit.')}</p>
          <div class="mpl2">${vises.map(k => `<label><input type="checkbox" data-ka="${k.id}"${st.fag.has(k.id) ? ' checked' : ''}><span>${esc(k.titel)}</span></label>`).join('')}</div>${flere > 0 ? `<button type="button" class="btn ghost" id="mpA">${t(`Vis alle ${K.length} kapitler`, `Show all ${K.length} chapters`)}</button>` : ''}</section>
        <p class="mps" id="mpP" role="status">${status()}</p><div class="mpb"><button type="button" class="btn acc" id="mpG">${p0 ? t('Gem planen', 'Save the plan') : t('Lav min plan', 'Make my plan')}</button>${p0 ? `<button type="button" class="btn ghost" id="mpS">${t('Slet planen', 'Delete the plan')}</button>` : ''}<p class="mut small" id="mpM" role="status"></p></div></div>`;
      const Q = s => c.app.querySelector(s), A = (s, f) => c.app.querySelectorAll(s).forEach(b => b.onclick = () => f(b));
      if (fokus) Q(fokus)?.focus({ preventScroll: true });
      A('[data-se]', b => { const n = +b.dataset.se; st.sem = st.sem === n ? 0 : n; foreslaa(); tegn(`[data-se="${n}"]`); });
      A('[data-pr]', () => { st.praktik = !st.praktik; foreslaa(); tegn('[data-pr]'); });
      A('[data-mi]', b => { st.min = +b.dataset.mi; foreslaa(); tegn(`[data-mi="${st.min}"]`); });
      Q('#mpE').onchange = e => { st.eks = e.target.value && e.target.value >= idag ? e.target.value : ''; foreslaa(); tegn('#mpE'); };
      Q('#mpX') && (Q('#mpX').onclick = () => { st.eks = ''; foreslaa(); tegn('#mpE'); });
      Q('#mpA') && (Q('#mpA').onclick = () => { st.alle = true; tegn(); });
      c.app.querySelectorAll('[data-ka]').forEach(b => b.onchange = () => { st.roert = true; b.checked ? st.fag.add(b.dataset.ka) : st.fag.delete(b.dataset.ka); Q('#mpN').textContent = st.fag.size; Q('#mpP').textContent = status(); });
      c.app.querySelectorAll('[data-eg]').forEach(b => b.onchange = () => { const e = emner[+b.dataset.eg]; b.checked ? st.uden.delete(e) : st.uden.add(e); });
      Q('#mpS') && (Q('#mpS').onclick = () => { if (!confirm(t('Vil du slette planen? Din fremgang bliver.', 'Delete the plan? Your progress stays.'))) return; S.plan = null; S.planD = null; c.save(); location.hash = '#hjem'; });
      Q('#mpG').onclick = () => {
        const egne = emner.some(e => !st.uden.has(e));
        if (!st.fag.size && !egne) { Q('#mpM').textContent = t('Vælg mindst ét kapitel eller nogle af dine egne slides.', 'Choose at least one chapter or some of your own slides.'); return; }
        const ny = { sem: st.sem, praktik: st.praktik, min: st.min, fag: kaps().filter(k => st.fag.has(k)), uden: [...st.uden], egne, fra: idag };
        if (p0 && S.eksamen === st.eks) ny.fra = p0.fra; // samme eksamen: behold startdatoen
        S.plan = ny; S.eksamen = st.eks; S.planD = null; c.track('plan_lektion', 'gemt'); c.save(); location.hash = '#hjem';
      };
    }
    tegn();
  }
  // Påmindelse (#plan/husk): vælg et tidspunkt, og læg en daglig aftale i kalenderen.
  function husk() {
    if (!harPlan()) { location.hash = '#plan'; return; }
    let kl = '19:00';
    c.app.innerHTML = `<div class="mpo" data-no-t><a class="mpr" href="#hjem">← ${t('Tilbage', 'Back')}</a><h1>${t('Få en påmindelse', 'Get a reminder')}</h1><p class="lead">${t('Vælg et tidspunkt, så lægger du en daglig aftale i din egen kalender.', 'Choose a time and add a daily event to your own calendar.')}</p>
      <section><h2>${t('Hvornår passer det dig?', 'When does it suit you?')}</h2><div class="sembar" role="group">${['07:30', '12:00', '16:00', '19:00', '21:00'].map(x => `<button type="button" class="chip semc${x === kl ? ' on' : ''}" data-kl="${x}" aria-pressed="${x === kl}">${x}</button>`).join('')}</div><div class="mpe"><label for="mpK">${t('Eller vælg selv', 'Or choose your own')}</label><input id="mpK" type="time" value="${kl}"></div></section>
      <div class="mpb"><button type="button" class="btn acc" id="mpI">${t('iPhone, Mac eller Outlook', 'iPhone, Mac or Outlook')}</button><a class="btn line" id="mpGo" target="_blank" rel="noopener noreferrer">${t('Google Kalender', 'Google Calendar')}</a></div>
      <ul class="mpu"><li>${t('Én om dagen, og kun hvis du selv lægger den ind.', 'One a day, and only if you add it yourself.')}</li><li>${eks() ? t(`Den stopper af sig selv efter din eksamen den ${dato(eks())}.`, `It stops by itself after your exam on ${dato(eks())}.`) : t('Den stopper af sig selv efter et halvt år.', 'It stops by itself after half a year.')}</li><li>${t('Vil du ikke have den mere? Slet aftalen i din kalender.', 'Do not want it any more? Delete the event in your calendar.')}</li><li>${t('Origo får ikke noget at vide om din kalender. Derfor kommer den også på dage, hvor du allerede har øvet.', 'Origo learns nothing about your calendar. That is why it also comes on days you have already practised.')}</li></ul></div>`;
    const Q = s => c.app.querySelector(s), data = () => paamind({ kl, idag, eks: eks(), min: P().min, url: location.origin + location.pathname + '#hjem', en, addDays: c.addDays });
    const vaelg = x => { if (!/^\d\d:\d\d$/.test(x)) return; kl = x; Q('#mpK').value = x; c.app.querySelectorAll('[data-kl]').forEach(b => { const on = b.dataset.kl === x; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); Q('#mpGo').href = data().google; };
    c.app.querySelectorAll('[data-kl]').forEach(b => b.onclick = () => vaelg(b.dataset.kl)); Q('#mpK').onchange = e => vaelg(e.target.value); vaelg(kl);
    Q('#mpI').onclick = async () => {
      const f = new File([data().ics], 'origo-paamindelse.ics', { type: 'text/calendar' });
      // Som app på hjemmeskærmen kan iPhone ikke altid hente filer. Der bruges delemenuen i stedet.
      if (c.erApp() && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
      const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000);
      c.toast(t('Åbn filen, og tryk Tilføj.', 'Open the file and tap Add.'));
    };
  }
  const hilsen = () => S.eksamen === idag ? t('Held og lykke i dag', 'Good luck today') : D().trin.map(vis).filter(Boolean).every(x => x.ok) ? t('Godt klaret i dag', 'Well done today') : t('Klar til at øve?', 'Ready to practise?');
  return { husk, hilsen, kort, invitation, opsaet, harPlan, iPlan: id => harPlan() && fag().includes(id.replace(/-\d+$/, '')), dagensKort: () => { const x = harPlan() && D().trin.find(y => y.t === 'kort'); return x ? mangler(x.ids).map(c.kort) : []; } };
}
