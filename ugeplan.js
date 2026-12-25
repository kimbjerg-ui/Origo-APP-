// Origo · Planlæg ugen: læg syv dage for en udøver, og se belastningen vokse. Data: data/ugeplan.js. Tosproget tekst skrives her, derfor data-no-t.
export const ugeNaeste = (L, S) => L.find(x => S.ugeplan[x.id] === undefined) || [...L].sort((a, b) => S.ugeplan[a.id] - S.ugeplan[b.id])[0];
const SKIFT = ['hvile', 'let', 'teknik', 'styrke', 'lang', 'interval'];
// Reglerne: [navn, opfyldt, forklaring, hvad mangler]. Bruges både til svaret, til forslaget og af testene.
export function tjekUge(x, U, P, T = a => a) {
  const n = k => U.filter(u => u === k).length, sum = U.reduce((s, k) => s + P[k].last, 0), K = x.krav, R = [], hd = k => P[k].h === 3;
  const [mi, ma] = K.maal;
  R.push([T('Ugens belastning', 'The load of the week'), sum >= mi && sum <= ma, T(`${sum} ligger godt. Sidste uge var ${x.foer}.`, `${sum} is a good place. Last week was ${x.foer}.`), sum > ma ? T(`${sum} er for meget lige nu. Sidste uge var ${x.foer}. Gå efter højst ${ma}.`, `${sum} is too much right now. Last week was ${x.foer}. Aim for at most ${ma}.`) : T(`${sum} er lavere end nødvendigt. Der er plads op til cirka ${ma}.`, `${sum} is lower than needed. There is room up to about ${ma}.`)]);
  if (K.hvile) R.push([T('Hvile', 'Rest'), n('hvile') >= K.hvile, T('Der er tid til at komme sig.', 'There is time to recover.'), T(`Der bør være mindst ${K.hvile} ${K.hvile === 1 ? 'hviledag' : 'hviledage'}. Det er i hvilen, kroppen bliver stærkere.`, `There should be at least ${K.hvile} rest day${K.hvile === 1 ? '' : 's'}. The body gets stronger while it rests.`)]);
  if (K.luft) R.push([T('Hårdt og let skifter', 'Hard and easy alternate'), U.every((k, i) => !i || !(hd(k) && hd(U[i - 1]))), T('Der er luft mellem de hårde dage.', 'There is space between the hard days.'), T('To hårde dage ligger i træk. Læg en rolig dag eller hvile imellem.', 'Two hard days are back to back. Put an easy day or rest in between.')]);
  if (K.kampro) R.push([T('Omkring kampen', 'Around the match'), U.every((k, i) => k !== 'kamp' || [i - 1, i + 1].every(j => !U[j] || P[U[j]].h < 2)), T('Dagen før og dagen efter er rolige.', 'The day before and the day after are easy.'), T('Dagen før og dagen efter kampen bør være rolige eller fri.', 'The day before and the day after the match should be easy or off.')]);
  if (K.styrke) R.push([T('Styrke', 'Strength'), n('styrke') >= K.styrke, T('Styrken er med.', 'Strength is included.'), T(`Der mangler styrke. Læg mindst ${K.styrke} pas ind.`, `Strength is missing. Add at least ${K.styrke} session${K.styrke === 1 ? '' : 's'}.`)]);
  if (K.styrkeluft) R.push([T('Tid mellem styrkepas', 'Time between strength sessions'), U.every((k, i) => !i || !(k === 'styrke' && U[i - 1] === 'styrke')), T('Musklerne får en dag imellem.', 'The muscles get a day in between.'), T('To styrkepas ligger i træk. Musklerne skal have tid til at komme sig.', 'Two strength sessions are back to back. The muscles need time to recover.')]);
  if (K.lang) R.push([T('Lang tur', 'Long session'), n('lang') >= K.lang, T('Den lange tur er der.', 'The long session is there.'), T('Til en lang distance skal der være en lang tur om ugen.', 'A long distance needs one long session a week.')]);
  if (K.rolig) R.push([T('Rolige ture', 'Easy sessions'), n('let') >= K.rolig, T('De rolige ture bærer ugen.', 'The easy sessions carry the week.'), T(`Der bør være mindst ${K.rolig} rolige ture.`, `There should be at least ${K.rolig} easy sessions.`)]);
  if (K.interval) { const [a, b] = K.interval, c = n('interval'); R.push([T('Intervaller', 'Intervals'), c >= a && c <= b, c ? T('Passende mængde fart.', 'The right amount of speed.') : T('Godt at vente med det hårde.', 'Good to wait with the hard work.'), c > b ? (b ? T(`Højst ${b} ${b === 1 ? 'gang' : 'gange'} i denne uge.`, `At most ${b === 1 ? 'once' : b + ' times'} this week.`) : T('Det er for tidligt med intervaller her.', 'It is too early for intervals here.')) : T('Der mangler et pas med fart.', 'A session with speed is missing.')]); }
  return { R, sum, ok: R.filter(r => r[1]).length };
}
// Et forslag, der opfylder alt: den første løsning med flest forskellige pas.
export function forslag(x, P) {
  let bedst = null, bp = -99; const U = Array(7).fill('hvile');
  const pt = W => new Set(W).size * 10 - W.filter((k, i) => i && k === W[i - 1]).length * 6;
  const gaa = (i, sum = 0) => {
    if (sum > x.krav.maal[1]) return;
    if (i === 7) { const r = tjekUge(x, U, P); if (r.ok === r.R.length) { const p = pt(U); if (p > bp) { bp = p; bedst = [...U]; } } return; }
    if (x.fast[i]) { U[i] = x.fast[i]; gaa(i + 1, sum + P[U[i]].last); return; }
    for (const k of SKIFT) { U[i] = k; gaa(i + 1, sum + P[k].last); }
  };
  gaa(0); return bedst;
}
export function ugeplan(c, id) {
  const { app, L, P, S, esc, en } = c, T = (da, e) => en ? e : da, x = L.find(y => y.id === id), DAGE = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'];
  const DAGL = en ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] : ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];
  const vis = h => { app.innerHTML = `<div class="ugp" data-no-t>${h}</div>`; };
  if (!x) return liste();
  c.track('lektion_start', 'ugeplan');
  const U = DAGE.map((_, i) => x.fast[i] || null), navn = x.navn.split(',')[0]; let nu = U.findIndex(k => !k);
  const TOP = Math.max(720, ...Object.values(P).map(p => p.last));
  const soejler = (W, valg) => `<div class="ugs" role="group" aria-label="${T('Ugens syv dage', 'The seven days of the week')}">${W.map((k, i) => { const p = k && P[k], t = `<span class="ugd">${DAGE[i]}</span><span class="ugb"><i class="h${p ? p.h : 'x'}" style="height:${p ? Math.max(4, Math.round(p.last / TOP * 100)) : 4}%"></i></span><span class="ugn">${p ? esc(p.n) : '–'}</span><span class="ugt">${p ? p.last : ''}</span>`;
    return valg ? `<button data-d="${i}" aria-pressed="${i === nu}"${x.fast[i] ? ' disabled' : ''} aria-label="${DAGL[i]}: ${p ? esc(p.n) + ', ' + p.last : T('ikke valgt', 'not chosen')}">${t}</button>` : `<div>${t}</div>`; }).join('')}</div>`;
  const maaler = sum => { const [a, b] = x.krav.maal, M = Math.max(b * 1.4, sum * 1.05, x.foer * 1.05), p = z => (z / M * 100).toFixed(1); return `<div class="ugm" role="img" aria-label="${T(`Belastning ${sum}. Sidste uge ${x.foer}.`, `Load ${sum}. Last week ${x.foer}.`)}"><div class="ugz" style="left:${p(a)}%;width:${p(b - a)}%"></div><div class="ugf" style="width:${p(sum)}%"></div><div class="ugl" style="left:${p(x.foer)}%"></div></div><p class="ugk"><b>${sum}</b> ${T('i belastning', 'in load')} <span class="mut">· ${T('sidste uge', 'last week')} ${x.foer} · ${T('grønt felt: et godt sted at være', 'green area: a good place to be')}</span></p>`; };
  function person() {
    vis(`<a class="mut" href="#uge">← ${T('Alle udøvere', 'All athletes')}</a><h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt('uge', x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div><div class="samc"><div class="bob de">${esc(x.siger)}</div></div>
      <div class="lomn"><b>${T('Sådan måles belastningen', 'How the load is measured')}</b><p>${T('Minutter gange anstrengelse fra 0 til 10. 60 minutters styrke med anstrengelse 6 giver 360.', 'Minutes times exertion from 0 to 10. 60 minutes of strength at exertion 6 gives 360.')}</p></div>
      <div class="kvbund"><button class="btn acc" id="ugN">${T('Læg ugen', 'Plan the week')}</button></div><button class="kvmeld" id="ugF">${T('Er der en fejl i casen?', 'Is there a mistake in this case?')}</button>`);
    app.querySelector('#ugN').onclick = () => { byg(); scrollTo(0, 0); }; app.querySelector('#ugF').onclick = () => c.meld(1, x.titel);
  }
  function byg(fokus) {
    const sum = U.reduce((s, k) => s + (k ? P[k].last : 0), 0), mangler = U.filter(k => !k).length;
    vis(`<a class="mut" href="#uge">← ${T('Alle udøvere', 'All athletes')}</a><div class="kick">${esc(navn)} · ${esc(x.titel)}</div><h1>${T('Læg ugen', 'Plan the week')}</h1><p class="mut">${esc(x.sag)}</p>${soejler(U, true)}${maaler(sum)}
      ${nu >= 0 ? `<h2 class="ugh">${DAGL[nu]}</h2><div class="ugv" role="group" aria-label="${DAGL[nu]}">${SKIFT.map(k => `<button data-p="${k}" aria-pressed="${U[nu] === k}"><i class="h${P[k].h}" aria-hidden="true"></i><b>${esc(P[k].n)}</b><span>${P[k].min ? `${P[k].min} min · ${P[k].rpe}/10 · ${P[k].last}` : T('0 i belastning', '0 in load')}</span></button>`).join('')}</div>` : ''}
      <div class="kvbund"><button class="btn acc" id="ugN"${mangler ? ' disabled' : ''}>${mangler ? T(`${mangler} ${mangler === 1 ? 'dag' : 'dage'} mangler`, `${mangler} day${mangler === 1 ? '' : 's'} left`) : T('Se, om ugen holder', 'See if the week holds')}</button></div>`);
    app.querySelector('.ugs').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { nu = +b.dataset.d; byg(`[data-d="${nu}"]`); } };
    const V = app.querySelector('.ugv');
    if (V) V.onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; U[nu] = b.dataset.p; const n = U.findIndex((k, i) => !k && i > nu), m = n >= 0 ? n : U.findIndex(k => !k); if (m >= 0) nu = m; byg(m >= 0 ? `[data-p="${b.dataset.p}"]` : '#ugN'); };
    app.querySelector('#ugN').onclick = svar;
    if (fokus) app.querySelector(fokus)?.focus({ preventScroll: true });
  }
  function svar() {
    const r = tjekUge(x, U, P, T), p = Math.round(r.ok / r.R.length * 100), foer = S.ugeplan[x.id], alt = r.ok === r.R.length;
    S.ugeplan[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : p > foer ? 10 : 0); c.save(); c.track('lektion_faerdig', 'ugeplan');
    const n = ugeNaeste(L.filter(y => y.id !== x.id), S);
    vis(`<div class="kick">${esc(navn)} · ${esc(x.titel)}</div><h1 tabindex="-1">${alt ? T('Ugen holder', 'The week holds') : r.ok * 2 >= r.R.length ? T('Næsten. Ret lidt, og se igen', 'Almost. Adjust a little and look again') : T('Prøv en anden fordeling', 'Try another distribution')}</h1>${soejler(U)}${maaler(r.sum)}
      <ul class="ugr">${r.R.map(q => `<li class="${q[1] ? 'ja' : 'nej'}"><i aria-hidden="true">${q[1] ? '✓' : '✗'}</i><div><b>${q[0]}<span class="sr"> ${q[1] ? T('opfyldt', 'met') : T('ikke opfyldt', 'not met')}</span></b><p>${q[1] ? q[2] : q[3]}</p></div></li>`).join('')}</ul>
      <div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div><div id="ugFo"></div>
      <div class="kvvalg">${alt ? (n ? `<a class="btn acc" href="#uge/${n.id}">${T('Næste', 'Next')}: ${esc(n.navn)}</a>` : '') + `<button class="btn line" id="ugR">${T('Prøv en anden uge', 'Try another week')}</button>` : `<button class="btn acc" id="ugR">${T('Ret ugen', 'Adjust the week')}</button><button class="btn line" id="ugV">${T('Vis et forslag', 'Show a suggestion')}</button>`}${x.les.map(c.laes).join('')}<a class="btn ghost" href="#uge/min">${T('Prøv med din egen uge', 'Try it with your own week')}</a><a class="btn ghost" href="#uge">${T('Alle udøvere', 'All athletes')}</a></div>
      <p class="note">${T('Personen er opdigtet, og målet er valgt til øvelsen. Der findes ingen grænse, der kan forudsige skader. I virkeligheden spørger du også til søvn, ømhed og lyst.', 'The person is invented, and the target was chosen for the exercise. There is no limit that can predict injuries. In real life you also ask about sleep, soreness and motivation.')}</p>`);
    scrollTo(0, 0); app.querySelector('h1').focus({ preventScroll: true });
    app.querySelector('#ugR').onclick = () => { nu = U.findIndex((_, i) => !x.fast[i]); byg(); scrollTo(0, 0); };
    const f = app.querySelector('#ugV'); if (f) f.onclick = () => { const W = forslag(x, P); f.remove(); app.querySelector('#ugFo').innerHTML = `<h2 class="ugh">${T('Et forslag, der holder', 'A suggestion that holds')}</h2>${soejler(W)}<p class="mut">${T('Der er flere gode uger end denne.', 'There are more good weeks than this one.')}</p>`; app.querySelector('#ugFo').scrollIntoView({ block: 'nearest' }); };
  }
  person(); scrollTo(0, 0);
  function liste() {
    vis(`<div class="kick">${T('Træningsplanlægning', 'Training planning')}</div><h1>${T('Planlæg ugen', 'Plan the week')}</h1><p class="lead" style="margin-bottom:18px">${T('Følg din egen træning, eller vær træner for en anden.', 'Follow your own training, or be the coach for someone else.')}</p>
      <a class="dybj ugeg" href="#uge/min"><img src="img/fl-stopur.svg" alt="" width="400" height="250"><span class="dybt"><span class="eyebrow">${T('Dig selv', 'Yourself')}</span><b>${T('Min egen uge', 'My own week')}</b><span class="mut">${T('Skriv dine pas ind, og se din belastning uge for uge.', 'Write down your sessions and see your load week by week.')}</span></span><span class="btn line" aria-hidden="true">${T('Åbn', 'Open')}</span><span class="dybp" aria-hidden="true">›</span></a>
      <h2 class="ugh">${T('Vær træner', 'Be the coach')}</h2><p class="mut" style="margin:0 0 12px">${T('Læg syv dage for en opdigtet udøver, og se, om ugen holder.', 'Plan seven days for an invented athlete and see whether the week holds.')}</p>
      <div class="lomg">${L.map(y => `<a class="lom lomr${S.ugeplan[y.id] !== undefined ? ' ok' : ''}" href="#uge/${y.id}">${c.ansigt('uge', y.id)}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.ugeplan[y.id] !== undefined ? ` · ${S.ugeplan[y.id]} %` : ''}</span></a>`).join('')}</div>
      <p style="margin-top:22px"><a class="btn line" href="#idraetspraksis-2">${T('Læs om belastning', 'Read about load')}</a></p><p class="note">${T('Udøverne er opdigtede. Det er undervisning og ikke et træningsprogram til dig.', 'The athletes are invented. This is teaching and not a training programme for you.')}</p>`);
  }
}
