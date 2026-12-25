// Origo · Ugens dyst: to hold svarer på de samme tre spørgsmål hver dag. Regler og point ligger i Supabase (supabase/dyst.sql).
// Facit hentes først, når man har svaret. Man ser holdenes stilling, dem lige omkring sig og sin egen fremgang, aldrig hele ranglisten.
// #dyst/proev er en øvedyst, der kun kører på enheden med opdigtede spillere. Den virker uden profil.
const PR_DAG = 3, DAGE = 7;
const EMNER = [
  ['alt', 'Krop og bevægelse, blandet|Body and movement, mixed', ['muskler', 'led', 'regioner', 'nerverkar', 'skelet', 'spinalnerver', 'fysiologi', 'kredslob', 'nervesystem', 'biomekanik', 'traeningslaere', 'oevelser']],
  ['anat', 'Anatomi|Anatomy', ['muskler', 'led', 'regioner', 'nerverkar', 'skelet', 'spinalnerver', 'stamme', 'baevsener']],
  ['fys', 'Fysiologi|Physiology', ['fysiologi', 'kredslob', 'nervesystem', 'klinfys', 'cellebiologi', 'nyrehormon', 'fordoejelse']],
  ['traen', 'Træning og biomekanik|Training and biomechanics', ['biomekanik', 'traeningslaere', 'oevelser', 'holdtraening', 'idraetspraksis']],
  ['syg', 'Sygdom og akut hjælp|Disease and emergency care', ['patologi', 'mikrobiologi', 'farmakologi', 'akut', 'hygiejne']]
];
const FEJL = { ai_login: ['Log ind først.', 'Log in first.'], dyst_ukendt: ['Koden findes ikke. Tjek den, og prøv igen.', 'The code does not exist. Check it and try again.'], dyst_slut: ['Den dyst er slut.', 'That contest is over.'], dyst_fuld: ['Holdet er fuldt. Prøv det andet hold.', 'The team is full. Try the other team.'], dyst_for_mange: ['Du kan højst have fem dyster i gang.', 'You can have at most five contests running.'], dyst_lukket: ['Den dag er lukket. Se dagens spørgsmål.', 'That day is closed. See today\'s questions.'], dyst_ikke_med: ['Du er ikke med i den dyst.', 'You are not in that contest.'], ikke_ejer: ['Det kan kun den, der har lavet dysten.', 'Only the person who made the contest can do that.'] };
const nummer = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
// Koden fra et invitationslink huskes i browseren i tre dage, så den overlever login, bekræftelsesmail og genindlæsning.
const KODEKEY = 'origo-dystkode';
const laesKode = () => { try { const o = JSON.parse(localStorage.getItem(KODEKEY)); return o && /^[A-Z0-9]{6}$/.test(o.k) && Date.now() - o.t < 3 * 864e5 ? o.k : ''; } catch (e) { return ''; } };
const saetKode = k => { kode0 = k; try { k ? localStorage.setItem(KODEKEY, JSON.stringify({ k, t: Date.now() })) : localStorage.removeItem(KODEKEY); } catch (e) {} };
let X, T, gang = 0, kode0 = laesKode(), prv = null;

// Spørgsmålene: kun fire svarmuligheder uden billede. Dem, man ikke har mødt i en dyst før, kommer først. Derefter dem, det er længst siden man så.
function pulje(emne) {
  const { OB, plain, S } = X, E = EMNER.find(e => e[0] === emne) || EMNER[0], ud = new Map(), set = S.dystSet || {};
  for (const k of E[2]) { const kap = OB.KAPITLER.find(x => x.id === k); if (!kap || kap.skjult || !Array.isArray(OB.LEKTIONER[k])) continue;
    for (const l of OB.LEKTIONER[k]) for (const z of l.quiz || []) { if (z.t || z.fig || z.fast || !Array.isArray(z.a) || z.a.length !== 4 || !(z.r >= 0)) continue;
      const q = plain(z.q), a = z.a.map(plain), x = plain(z.x); if (!q || q.length > 400 || a.some(y => !y || y.length > 250) || new Set(a).size < 4) continue;
      ud.set(nummer(q), { q, a, r: z.r, x: x.slice(0, 600) }); } }
  return X.shuf([...ud]).sort((m, n) => (set[m[0]] || 0) - (set[n[0]] || 0)).map(m => m[1]);
}
const bland = z => { const o = X.shuf(z.a.map((_, i) => i)); return { q: z.q, a: o.map(i => z.a[i]), r: o.indexOf(z.r), x: z.x }; };
const set = q => { const D = X.S.dystSet ||= {}; D[nummer(q)] = Math.floor(Date.now() / 864e5); const k = Object.keys(D); if (k.length > 1500) k.sort((a, b) => D[a] - D[b]).slice(0, 300).forEach(x => delete D[x]); };

// ---------- øvedyst: samme svar som serveren, men kun på enheden ----------
function proevApi() {
  if (!prv) {
    const N = ['Sofie', 'Mads', 'Amir', 'Freja', 'Jonas', 'Laura', 'Emil', 'Nanna'], P = [9, 7, 6, 4, 8, 7, 5, 2];
    prv = { sp: pulje('alt').slice(0, PR_DAG * DAGE).map(bland), sv: {}, N: N.map((navn, i) => ({ navn, hold: i % 2 ? 'b' : 'a', point: P[i] })) };
  }
  const p = prv, dag = 4, ok = () => Object.entries(p.sv).filter(([k, v]) => v === p.sp[k].r).length, i = (r, n) => (r - 1) * PR_DAG + n;
  const vis = (r, n) => ({ nr: n, q: p.sp[i(r, n)].q, a: p.sp[i(r, n)].a, ...(i(r, n) in p.sv ? { valg: p.sv[i(r, n)], r: p.sp[i(r, n)].r, x: p.sp[i(r, n)].x } : {}) });
  return {
    dyst_status: () => {
      const antal = Object.keys(p.sv).length, A = p.N.concat({ navn: T('Dig', 'You'), hold: 'a', point: ok(), mig: true }).sort((a, b) => b.point - a.point), m = A.findIndex(x => x.mig);
      const h = (b, d) => { const L = A.filter(x => x.hold === b && (!x.mig || antal)); return Math.round(L.reduce((s, x) => s + x.point, 0) / Math.max(3, L.length) * 10) / 10; };
      return { id: 'proev', titel: T('Øvedyst', 'Practice contest'), a: T('Fys 2A', 'Physio 2A'), b: T('Idræt 2. semester', 'Sport science year 1'), uger: 1, hold: 'a', dag, uge: 1, slut: false, antal_a: 5, antal_b: 4,
        stilling: [{ uge: 1, a: h('a'), b: h('b'), aktive_a: antal ? 5 : 4, aktive_b: 4 }], mine: [{ uge: 1, ok: ok(), svar: antal }],
        runder: [...Array(DAGE)].map((_, r) => [0, 1, 2].filter(n => i(r + 1, n) in p.sv).length), naer: A.slice(Math.max(0, m - 2), m + 3) };
    },
    dyst_runde: ({ p_runde }) => [0, 1, 2].map(n => vis(p_runde, n)),
    dyst_giv_svar: ({ p_runde, p_nr, p_valg }) => { const k = i(p_runde, p_nr); if (!(k in p.sv)) p.sv[k] = p_valg; return { valg: p.sv[k], r: p.sp[k].r, x: p.sp[k].x }; }
  };
}
async function kald(id, navn, arg = {}) {
  if (id === 'proev') return proevApi()[navn](arg);
  const { data, error } = await X.sb().rpc(navn, arg); if (error) throw error; return data;
}
const mangler = e => /PGRST202|42883/.test(e?.code || ''); // databasedelen er ikke sat op endnu
const fejl = e => { const m = String(e?.message || ''); for (const k in FEJL) if (m.includes(k)) return T(...FEJL[k]); return mangler(e) ? T('Dysten er ikke åbnet endnu. Prøv øvedysten imens.', 'The contest is not open yet. Try the practice contest meanwhile.') : T('Det lykkedes ikke. Tjek din forbindelse, og prøv igen.', 'It did not work. Check your connection and try again.'); };
const tal = n => Number(n).toLocaleString(X.en ? 'en-GB' : 'da-DK', { maximumFractionDigits: 1 });
const ramme = html => { X.app.innerHTML = `<div class="grp dyst" data-no-t>${html}</div>`; };
const tilbage = (h, t) => `<a class="eback" href="#${h}">← ${t}</a>`;
const hent = () => ramme(`<p class="mut" role="status">${T('Henter …', 'Loading …')}</p>`);

export async function dyst(ctx, path) {
  X = ctx; T = (da, en) => X.en ? en : da; const nr = ++gang, [a, b] = path.split('/');
  if (a === 'proev') { b ? await spil('proev', +b, nr) : await vis('proev', nr); return; }
  if (a === 'kode' && /^[a-z0-9]{6}$/i.test(b || '')) saetKode(b.toUpperCase());
  if (!X.sb() || !X.user()) return udenProfil();
  try {
    if (a === 'ny') ny(); else if (a === 'kode') await deltag(kode0, nr);
    else if (/^[0-9a-f-]{36}$/.test(a)) b ? await spil(a, +b, nr) : await vis(a, nr);
    else await liste(nr);
  } catch (e) { if (nr !== gang) return; console.warn(e); ramme(`${top()}<p class="lead">${X.esc(fejl(e))}</p><div class="grow"><a class="btn acc" href="#dyst/proev">${T('Prøv en øvedyst', 'Try a practice contest')}</a>${a ? `<a class="btn" href="#dyst">${T('Dine dyster', 'Your contests')}</a>` : ''}</div>`); }
}
const top = () => `<div class="kick">${T('Hold mod hold', 'Team against team')}</div><h1>${T('Ugens dyst', 'Contest of the week')}</h1>`;
const saadan = () => `<ul class="dyh"><li>${T('Tre spørgsmål om dagen. Begge hold får de samme.', 'Three questions a day. Both teams get the same ones.')}</li><li>${T('Glemte du en dag, kan du indhente den i samme uge.', 'If you miss a day, you can catch up in the same week.')}</li><li>${T('Kun rigtige svar tæller. Holdets tal er point pr. aktiv spiller, så store og små hold kan mødes.', 'Only correct answers count. The team score is points per active player, so big and small teams can meet.')}</li></ul>`;
const privat = () => `<p class="mut small">${T('Alle i dysten ser holdenes stilling. Dit kaldenavn og dine point ses af dem, der ligger lige over og under dig, aldrig din e-mail eller dine svar. Det er frivilligt, og du kan forlade dysten når som helst.', 'Everyone in the contest sees the team scores. Your nickname and points are seen by those just above and below you, never your email or your answers. It is voluntary, and you can leave at any time.')}</p>`;

function udenProfil() {
  ramme(`${top()}<p class="lead">${T('Dit hold mod et andet hold, hele ugen.', 'Your team against another team, all week.')}</p>${saadan()}
    <div class="grow"><a class="btn acc" href="#dyst/proev">${T('Prøv en øvedyst', 'Try a practice contest')}</a><button class="btn" id="dyLog">${T('Log ind for at være med', 'Log in to take part')}</button></div>
    <p class="mut small">${T('Du skal have en profil for at dyste, så holdet ved, hvem der er hvem.', 'You need a profile to take part, so the team knows who is who.')}${kode0 ? ' ' + T(`Når du er logget ind, ligger invitationen klar. Koden er ${kode0}.`, `Once you are logged in, your invitation is waiting. The code is ${kode0}.`) : ''}</p>`);
  X.app.querySelector('#dyLog').onclick = () => X.sb() ? X.login() : X.toast(T('Profiler er ikke slået til.', 'Profiles are not switched on.'));
}

const husk = L => { X.S.dyst = L.filter(d => !d.slut).map(d => ({ id: d.id, titel: d.titel, til: d.til })); X.save(); };
async function liste(nr) {
  hent(); const L = await kald('', 'dyst_mine'); if (nr !== gang) return; husk(L);
  const kort = d => `<a class="card gtile" href="#dyst/${d.id}"><b>${X.esc(d.titel)}</b><span class="mut">${X.esc(d.a)} ${T('mod', 'v')} ${X.esc(d.b)}</span><span class="small">${d.slut ? T('Slut. Se resultatet.', 'Finished. See the result.') : d.idag >= PR_DAG ? T('Du har svaret i dag.', 'You have answered today.') : T('Dagens spørgsmål venter.', 'Today\'s questions are waiting.')}</span></a>`;
  ramme(`${top()}<p class="lead">${T('Dit hold mod et andet hold, hele ugen.', 'Your team against another team, all week.')}</p>
    <div class="grow"><a class="btn acc" href="#dyst/ny">${T('Lav en dyst', 'Make a contest')}</a><a class="btn" href="#dyst/kode">${T('Deltag med kode', 'Join with a code')}</a><a class="btn ghost" href="#dyst/proev">${T('Øvedyst', 'Practice contest')}</a></div>
    ${invit(X.en)}
    ${L.length ? `<div class="ggrid">${L.map(kort).join('')}</div>` : saadan()}`);
}

const felt = (n, l, max, v = '', ph = '') => `<label>${l}<input name="${n}" maxlength="${max}" required value="${X.esc(v)}" placeholder="${X.esc(ph)}" autocomplete="off"></label>`;
const nyKald = () => X.S.kaldenavn && !X.S.kaldenavn.includes('@') ? X.S.kaldenavn : '';
function skema(send) {
  const F = X.app.querySelector('form'), m = F.querySelector('.accm');
  F.onsubmit = async e => { e.preventDefault(); const v = Object.fromEntries([...new FormData(F)].map(([k, x]) => [k, String(x).trim()])), b = F.querySelector('.btn.acc'); m.textContent = '';
    if (!v.kald || v.kald.length < 2 || v.kald.includes('@')) { m.textContent = T('Vælg et kaldenavn på mindst to tegn. Ikke en e-mail.', 'Choose a nickname of at least two characters. Not an email.'); return; }
    b.disabled = true; try { await send(v, m); } catch (er) { console.warn(er); m.textContent = fejl(er); } b.disabled = false; };
  return F;
}
function ny() {
  const antal = Object.fromEntries(EMNER.map(e => [e[0], pulje(e[0]).length])), uger = e => [1, 2, 4].filter(u => antal[e] >= u * PR_DAG * DAGE);
  const valg = e => uger(e).map(u => `<option value="${u}">${u} ${u === 1 ? T('uge', 'week') : T('uger', 'weeks')}</option>`).join('');
  ramme(`${tilbage('dyst', T('Dine dyster', 'Your contests'))}<h1>${T('Lav en dyst', 'Make a contest')}</h1><p class="lead">${T('Du får én kode. Den deler du med begge hold.', 'You get one code. Share it with both teams.')}</p>
    <form class="mform card">${felt('a', T('Det ene hold', 'One team'), 40, '', T('Fx Fys 2A', 'E.g. Physio 2A'))}${felt('b', T('Det andet hold', 'The other team'), 40, '', T('Fx Idræt 2. semester', 'E.g. Sport science year 1'))}
      <label>${T('Emne', 'Topic')}<select name="emne">${EMNER.filter(e => uger(e[0]).length).map(e => `<option value="${e[0]}">${e[1].split('|')[X.en ? 1 : 0]}</option>`).join('')}</select></label>
      <label>${T('Hvor længe?', 'How long?')}<select name="uger">${valg('alt')}</select></label>
      ${felt('kald', T('Dit kaldenavn', 'Your nickname'), 30, nyKald())}
      <label>${T('Hvilket hold er du på?', 'Which team are you on?')}<select name="hold"><option value="a">${T('Det ene hold', 'One team')}</option><option value="b">${T('Det andet hold', 'The other team')}</option></select></label>
      ${privat()}<div class="accr"><button class="btn acc">${T('Lav dysten', 'Make the contest')}</button></div><p class="accm" role="status"></p></form>`);
  const F = skema(async v => {
    const n = +v.uger * PR_DAG * DAGE, sp = pulje(v.emne).slice(0, n).map(bland);
    const id = await kald('', 'dyst_opret', { p_titel: `${v.a} ${T('mod', 'v')} ${v.b}`.slice(0, 60), p_a: v.a, p_b: v.b, p_uger: +v.uger, p_kald: v.kald, p_hold: v.hold, p_spm: sp });
    X.S.kaldenavn = v.kald; sp.forEach(z => set(z.q)); X.save(); location.hash = '#dyst/' + id;
  });
  F.emne.onchange = () => { F.uger.innerHTML = valg(F.emne.value); };
  const navn = () => { F.hold.options[0].textContent = F.a.value.trim() || T('Det ene hold', 'One team'); F.hold.options[1].textContent = F.b.value.trim() || T('Det andet hold', 'The other team'); }; F.a.oninput = F.b.oninput = navn;
}

async function deltag(k, nr) {
  let d = null; if (k) { hent(); try { d = await kald('', 'dyst_find', { p_kode: k }); } catch (e) { if (mangler(e)) throw e; if (/dyst_ukendt/.test(e.message)) saetKode(''); if (nr === gang) X.toast(fejl(e)); } if (nr !== gang) return; }
  if (d?.med) { saetKode(''); location.replace('#dyst/' + d.id); return; }
  if (!d || d.slut) {
    if (d) saetKode('');
    ramme(`${tilbage('dyst', T('Dine dyster', 'Your contests'))}<h1>${T('Deltag med kode', 'Join with a code')}</h1>${d?.slut ? `<p class="lead">${T('Den dyst er slut.', 'That contest is over.')}</p>` : ''}<form class="mform card">${felt('kode', T('Dystens kode (6 tegn)', 'Contest code (6 characters)'), 6, d ? '' : k)}<div class="accr"><button class="btn acc">${T('Find dysten', 'Find the contest')}</button></div></form>`);
    X.app.querySelector('form').onsubmit = e => { e.preventDefault(); kode0 = e.target.kode.value.trim().toUpperCase(); deltag(kode0, gang).catch(er => X.toast(fejl(er))); }; return;
  }
  ramme(`${tilbage('dyst', T('Dine dyster', 'Your contests'))}<h1>${X.esc(d.titel)}</h1><form class="mform card">
    <fieldset class="dyv"><legend>${T('Vælg dit hold', 'Choose your team')}</legend>${['a', 'b'].map(h => `<label><input type="radio" name="hold" value="${h}" required> <span><b>${X.esc(d[h])}</b> <span class="mut">${d['antal_' + h]} ${T('med', 'joined')}</span></span></label>`).join('')}</fieldset>
    ${felt('kald', T('Dit kaldenavn', 'Your nickname'), 30, nyKald())}${privat()}<div class="accr"><button class="btn acc">${T('Gå med', 'Join')}</button><button type="button" class="btn ghost" id="dyNej">${T('Nej tak', 'No thanks')}</button></div><p class="accm" role="status"></p></form>`);
  skema(async v => { const id = await kald('', 'dyst_deltag', { p_kode: k, p_kald: v.kald, p_hold: v.hold }); X.S.kaldenavn = v.kald; saetKode(''); X.save(); location.hash = '#dyst/' + id; });
  X.app.querySelector('#dyNej').onclick = () => { saetKode(''); location.hash = '#dyst'; };
}

async function vis(id, nr) {
  hent(); const d = await kald(id, 'dyst_status', { p_dyst: id }); if (nr !== gang) return;
  const u = d.stilling[d.stilling.length - 1], max = Math.max(u.a, u.b, 3), dagIUge = (d.dag - 1) % DAGE, foerste = (d.uge - 1) * DAGE + 1, idag = d.runder[dagIUge], mangl = d.runder.map((n, i) => i < dagIUge && n < PR_DAG ? i : -1).filter(i => i >= 0);
  const foran = u.a === u.b ? T('I står lige.', 'It is a tie.') : T(`${d[u.a > u.b ? 'a' : 'b']} fører.`, `${d[u.a > u.b ? 'a' : 'b']} leads.`), rest = d.uger * DAGE - d.dag, ugerest = DAGE - 1 - dagIUge;
  const sejr = s => s.a === s.b ? T('Uafgjort', 'A draw') : T(`${d[s.a > s.b ? 'a' : 'b']} vandt`, `${d[s.a > s.b ? 'a' : 'b']} won`);
  const bar = h => `<div class="dyb dy${h}"><span><b>${X.esc(d[h])}</b>${h === d.hold ? ` <em>${T('dit hold', 'your team')}</em>` : ''}</span><b>${tal(u[h])}</b><i><i style="width:${Math.round(u[h] / max * 100)}%"></i></i><small class="mut">${u['aktive_' + h]} ${T('af', 'of')} ${d['antal_' + h]} ${T('har spillet i ugen', 'have played this week')}</small></div>`;
  const navn = i => T(`Dag ${i + 1}`, `Day ${i + 1}`);
  ramme(`${tilbage('dyst', T('Dine dyster', 'Your contests'))}<div class="kick">${d.slut ? T('Dysten er slut', 'The contest is over') : `${T('Uge', 'Week')} ${d.uge} ${T('af', 'of')} ${d.uger} · ${ugerest ? T(`${ugerest} ${ugerest === 1 ? 'dag' : 'dage'} tilbage`, `${ugerest} ${ugerest === 1 ? 'day' : 'days'} left`) : T('sidste dag i ugen', 'last day of the week')}`}</div><h1>${X.esc(d.titel)}</h1>
    ${id === 'proev' ? `<p class="mut small">${T('En øvedyst med opdigtede spillere. Intet gemmes.', 'A practice contest with made-up players. Nothing is saved.')}</p>` : ''}
    <section class="card dys" aria-labelledby="dyS"><h2 id="dyS">${X.esc(d.slut ? sejr(u) + (d.uger > 1 ? T(' den sidste uge', ' the last week') : '') : foran)}</h2>${bar('a')}${bar('b')}<p class="mut small">${T('Rigtige svar pr. aktiv spiller i ugen.', 'Correct answers per active player this week.')}${Math.min(u.aktive_a, u.aktive_b) < 3 ? ' ' + T('Der deles altid med mindst tre, så få flere med.', 'It is always divided by at least three, so bring more people.') : ''}</p></section>
    ${d.slut ? '' : `<div class="grow"><a class="btn acc big" href="#dyst/${id}/${idag < PR_DAG || !mangl.length ? foerste + dagIUge : foerste + mangl[0]}">${idag === 0 ? T('Svar på dagens tre', 'Answer today\'s three') : idag < PR_DAG ? T('Svar færdig', 'Finish answering') : mangl.length ? T(`Indhent ${navn(mangl[0]).toLowerCase()}`, `Catch up on ${navn(mangl[0]).toLowerCase()}`) : T('Se dagens svar', 'See today\'s answers')}</a></div>
    <div class="dyd" role="group" aria-label="${T('Ugens dage', 'Days of the week')}">${d.runder.map((n, i) => { const c = n >= PR_DAG ? 'ok' : i === dagIUge ? 'nu' : ''; return i <= dagIUge ? `<a class="${c}" href="#dyst/${id}/${foerste + i}">${navn(i)}<b>${n}/${PR_DAG}</b></a>` : `<span>${navn(i)}<b>–</b></span>`; }).join('')}</div>`}
    <div class="dyg"><section class="card"><h2>${T('Tæt på dig', 'Close to you')}</h2><ul class="dyn">${(d.naer || []).map(p => `<li class="${p.mig ? 'mig' : ''}"><span>${X.esc(p.navn)}${p.mig && id !== 'proev' ? ` (${T('dig', 'you')})` : ''} <small>${X.esc(d[p.hold])}</small></span><b>${p.point}</b></li>`).join('')}</ul><p class="mut small">${T('Du ser kun dem lige omkring dig.', 'You only see those right around you.')}</p></section>
    <section class="card"><h2>${T('Din fremgang', 'Your progress')}</h2><ul class="dyn">${d.mine.map(m => `<li class="${m.uge === d.uge ? 'mig' : ''}"><span>${T('Uge', 'Week')} ${m.uge}</span><b>${m.ok} ${T('af', 'of')} ${m.svar} ${T('rigtige', 'correct')}</b></li>`).join('')}</ul>${d.stilling.length > 1 ? `<h2>${T('Ugerne indtil nu', 'The weeks so far')}</h2><ul class="dyn">${d.stilling.slice(0, d.slut ? undefined : -1).map(s => `<li><span>${T('Uge', 'Week')} ${s.uge}: ${X.esc(sejr(s))}</span><b>${tal(s.a)}–${tal(s.b)}</b></li>`).join('')}</ul>` : ''}</section></div>
    ${id === 'proev' ? `<div class="grow"><a class="btn" href="#dyst">${T('Lav en rigtig dyst', 'Make a real contest')}</a></div>` : `${d.slut ? '' : `<section class="card"><h2>${T('Få flere med', 'Bring more people')}</h2><div class="gkode"><b class="kode">${X.esc(d.kode)}</b><button class="btn" id="dyK">${T('Kopiér link', 'Copy link')}</button></div><p class="mut small">${T('Samme kode til begge hold. Man vælger selv sit hold.', 'The same code for both teams. People choose their own team.')}</p></section>`}
    <div class="grow"><button class="pill" id="dyF">${T('Forlad dysten', 'Leave the contest')}</button>${d.ejer ? `<button class="pill" id="dyX">${T('Slet dysten for alle', 'Delete the contest for everyone')}</button>` : ''}</div>`}`);
  const k = X.app.querySelector('#dyK'); if (k) k.onclick = async () => { const l = `${location.origin}${location.pathname}#dyst/kode/${d.kode}`; try { await navigator.clipboard.writeText(l); X.toast(T('Linket er kopieret. Send det til begge hold.', 'The link is copied. Send it to both teams.')); } catch (e) { X.toast(T('Kunne ikke kopiere. Skriv koden af.', 'Could not copy. Write down the code.')); } };
  const vaek = (s, f, t) => { const b = X.app.querySelector(s); if (b) b.onclick = async () => { if (!confirm(t)) return; try { await kald(id, f, { p_dyst: id }); X.S.dyst = (X.S.dyst || []).filter(x => x.id !== id); X.save(); location.hash = '#dyst'; } catch (e) { X.toast(fejl(e)); } }; };
  vaek('#dyF', 'dyst_forlad', T('Dine svar og point fjernes fra dysten. Forlad den?', 'Your answers and points are removed from the contest. Leave it?')); vaek('#dyX', 'dyst_slet', T('Dysten og alles svar slettes og kan ikke hentes igen. Slet den?', 'The contest and everyone\'s answers are deleted and cannot be restored. Delete it?'));
  if (id !== 'proev' && !d.slut && !(X.S.dyst || []).some(x => x.id === id)) { const t = new Date(Date.now() + rest * 864e5); X.S.dyst = (X.S.dyst || []).concat({ id, titel: d.titel, til: X.dayStr(t) }); X.save(); }
}

async function spil(id, runde, nr) {
  hent(); const L = await kald(id, 'dyst_runde', { p_dyst: id, p_runde: runde }); if (nr !== gang) return;
  X.track('oev_start', 'dyst'); let i = L.findIndex(z => z.valg === undefined), nye = 0; const foer = i < 0; if (foer) i = 0;
  const tegn = () => {
    const z = L[i], sv = z.valg !== undefined;
    ramme(`<div class="kvtop"><a class="kvx" href="#dyst/${id}" aria-label="${T('Tilbage til dysten', 'Back to the contest')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${(i + (sv ? 1 : 0)) / L.length * 100}%"></i></div><span class="mut small">${i + 1} ${T('af', 'of')} ${L.length}</span></div>
      <h1 class="dyq" tabindex="-1">${X.esc(z.q)}</h1><div class="topt">${z.a.map((t, j) => `<button class="mode${sv && j === z.r ? ' ok' : sv && j === z.valg ? ' bad' : ''}" data-j="${j}"${sv ? ' disabled' : ''}>${X.esc(t)}</button>`).join('')}</div>
      <div role="status">${sv ? `<p><b>${z.valg === z.r ? T('Rigtigt. Ét point til holdet.', 'Correct. One point for the team.') : T('Ikke helt.', 'Not quite.')}</b> ${X.esc(z.x)}</p>` : ''}</div>${sv ? `<button class="btn acc" id="dyN">${i + 1 < L.length ? T('Næste', 'Next') : T('Se stillingen', 'See the score')}</button>` : ''}`);
    X.app.querySelectorAll('[data-j]').forEach(b => b.onclick = async () => {
      X.app.querySelectorAll('[data-j]').forEach(x => x.disabled = true);
      try { Object.assign(z, await kald(id, 'dyst_giv_svar', { p_dyst: id, p_runde: runde, p_nr: z.nr, p_valg: +b.dataset.j })); } catch (e) { if (nr === gang) { X.toast(fejl(e)); tegn(); } return; }
      if (id !== 'proev') { set(z.q); if (z.valg === z.r) nye++; X.save(); } if (nr !== gang) return; tegn(); X.app.querySelector('#dyN').focus();
    });
    const n = X.app.querySelector('#dyN'); if (n) n.onclick = () => { if (++i < L.length) { tegn(); X.app.querySelector('.dyq').focus(); return; }
      if (id !== 'proev' && !foer) { X.S.dystDag = { ...(X.S.dystDag || {}), [id]: X.dayStr() }; X.touch(nye * 2); X.save(); } location.hash = '#dyst/' + id; };
  };
  tegn(); window.scrollTo(0, 0);
}

// Forsidens linje, kun når man er med i en dyst og ikke har svaret i dag.
export const invit = en => laesKode() ? `<a class="exban inv" data-no-t href="#dyst/kode/${laesKode()}"><span><span class="eyebrow">${en ? 'Contest of the week' : 'Ugens dyst'}</span><b>${en ? 'You are invited to a contest' : 'Du er inviteret til en dyst'}</b><span class="mut">${en ? 'Choose your team and join.' : 'Vælg dit hold, og gå med.'}</span></span><span class="btn line">${en ? 'See the invitation' : 'Se invitationen'}</span></a>` : '';
// Den smalle bjælke øverst på forsiden og på siden Øvelser. Den er der altid, så alle studier ser dysten: lav en, svar i dag, eller se stillingen.
export function dystKort(S, dag, esc, en) {
  const i = invit(en); if (i) return i;
  const L = (S.dyst || []).filter(x => x.til >= dag), venter = L.find(x => (S.dystDag || {})[x.id] !== dag), d = venter || L[0];
  const [h, p, k] = venter ? [esc(d.titel), en ? 'Three questions for your team today.' : 'Tre spørgsmål til dit hold i dag.', en ? 'Answer' : 'Svar']
    : d ? [esc(d.titel), en ? 'You have answered today.' : 'Du har svaret i dag.', en ? 'Standings' : 'Se stillingen']
    : [en ? 'Challenge another team' : 'Udfordr et andet hold', en ? 'Three questions a day. Who wins the week?' : 'Tre spørgsmål om dagen. Hvem vinder ugen?', en ? 'Compete' : 'Dyst'];
  return `<a class="dybj${venter ? ' nu' : ''}" data-no-t href="#dyst${d ? '/' + esc(d.id) : ''}"><img src="img/fl-dyst.svg" alt="" width="400" height="250"><span class="dybt"><span class="eyebrow">${en ? 'Contest of the week' : 'Ugens dyst'}</span><b>${h}</b><span class="mut">${p}</span></span><span class="btn line" aria-hidden="true">${k}</span><span class="dybp" aria-hidden="true">›</span></a>`;
}
