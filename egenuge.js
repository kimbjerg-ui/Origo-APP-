// Origo · Min egen uge: skriv din egen træning ind, og se belastningen uge for uge. Hører til Planlæg ugen (#uge/min).
// Gemmes i S.traening = { 'ÅÅÅÅ-MM-DD': [[slags, minutter, anstrengelse 1-10], ...] }. En hviledag er ['hvile', 0, 0]. Kun fakta og spørgsmål, aldrig en dom: ingen formel kan sige, om en uge er farlig.
export const SLAGS = { loeb: ['Løb', 'Running'], styrke: ['Styrke', 'Strength'], bold: ['Boldspil', 'Ball game'], cykel: ['Cykling', 'Cycling'], svoem: ['Svømning', 'Swimming'], gang: ['Gang', 'Walking'], hold: ['Holdtræning', 'Group class'], andet: ['Andet', 'Other'] };
// Ordene følger den ændrede Borg CR10-skala, som session-RPE bruger (Foster m.fl. 2001).
const SKALA = [null, ['Meget let. Du mærker det næsten ikke.', 'Very easy. You hardly notice it.'], ['Let. Du kunne synge imens.', 'Easy. You could sing while doing it.'], ['Moderat. Du kan tale i hele sætninger.', 'Moderate. You can talk in full sentences.'], ['Lidt hårdt. Du taler, men mærker det.', 'Somewhat hard. You can talk but feel it.'], ['Hårdt. Kun korte sætninger.', 'Hard. Only short sentences.'], ['Hårdt og vedvarende. Du skal tage dig sammen.', 'Hard and steady. You have to push yourself.'], ['Meget hårdt. Kun enkelte ord.', 'Very hard. Only single words.'], ['Meget hårdt. Du vil gerne stoppe.', 'Very hard. You want to stop.'], ['Næsten alt, hvad du har.', 'Almost everything you have.'], ['Maksimalt. Du kunne ikke mere.', 'Maximal. You could not do more.']];
const UGER = 26;
export const mandag = (d, addDays) => addDays(d, -((new Date(d + 'T12:00:00').getDay() + 6) % 7));
export function ugeTal(T, man, addDays) {
  const dage = Array.from({ length: 7 }, (_, i) => { const A = (T || {})[addDays(man, i)] || []; return { d: addDays(man, i), A, sum: A.reduce((s, p) => s + p[1] * p[2], 0), top: Math.max(0, ...A.map(p => p[2])), hvile: A.length > 0 && A.every(p => p[0] === 'hvile') }; });
  return { dage, sum: dage.reduce((s, x) => s + x.sum, 0), min: dage.reduce((s, x) => s + x.A.reduce((q, p) => q + p[1], 0), 0), pas: dage.reduce((s, x) => s + x.A.filter(p => p[0] !== 'hvile').length, 0), aktive: dage.filter(x => x.sum > 0).length };
}
// Det, appen har lagt mærke til: højst tre linjer, skrevet som fakta og et spørgsmål.
export function tanker(U, F, faerdig, t) {
  const ud = [];
  if (!U.pas) return ud;
  if (F.sum) { const p = Math.round((U.sum - F.sum) / F.sum * 100);
    ud.push(!faerdig ? t(`Du er på ${U.sum} indtil nu. Hele sidste uge var ${F.sum}.`, `You are at ${U.sum} so far. The whole of last week was ${F.sum}.`) : p > 25 ? t(`Ugen var ${p} % over ugen før. Var det meningen? Hvordan har du sovet, og er du øm?`, `The week was ${p}% above the week before. Was that the plan? How have you slept, and are you sore?`) : p < -25 ? t(`Ugen var ${-p} % under ugen før. Var det en planlagt let uge, eller kom livet i vejen?`, `The week was ${-p}% below the week before. Was it a planned easy week, or did life get in the way?`) : t('Ugen lignede ugen før.', 'The week was similar to the week before.')); }
  const i = U.dage.findIndex((x, j) => j && x.top >= 7 && U.dage[j - 1].top >= 7);
  if (i > 0) ud.push(t('Du havde to hårde dage i træk. Hvordan var den anden af dem?', 'You had two hard days in a row. How was the second one?'));
  if (U.aktive === 7) ud.push(t('Du har trænet alle syv dage. Hvornår får kroppen en fridag?', 'You have trained all seven days. When does your body get a day off?'));
  if (faerdig && ud.length < 2) ud.push(t('Hvad gik godt, og hvad vil du gøre anderledes i næste uge?', 'What went well, and what will you do differently next week?'));
  return ud.slice(0, 3);
}
export function egenUge(c) {
  const { app, S, esc, en, dayStr, addDays } = c, t = (a, b) => en ? b : a, T = S.traening, idag = dayStr(), denne = mandag(idag, addDays);
  const DAGE = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'], navn = k => k === 'hvile' ? t('Hviledag', 'Rest day') : (SLAGS[k] || SLAGS.andet)[en ? 1 : 0];
  const dato = (d, o) => new Date(d + 'T12:00:00').toLocaleDateString(en ? 'en-GB' : 'da-DK', o || { weekday: 'long', day: 'numeric', month: 'long' });
  let man = denne, dag = idag, ny = { k: '', m: '', r: 0 };
  const vis = fokus => {
    const U = ugeTal(T, man, addDays), F = ugeTal(T, addDays(man, -7), addDays), TOP = Math.max(600, ...U.dage.map(x => x.sum)), harData = Object.keys(T).length > 0, faerdig = addDays(man, 6) < idag, P = T[dag] || [];
    const H = Array.from({ length: 8 }, (_, i) => { const m = addDays(man, (i - 7) * 7); return { m, s: ugeTal(T, m, addDays).sum }; }), HT = Math.max(1, ...H.map(x => x.s)), tk = tanker(U, F, faerdig, t), kl = x => x.hvile ? 0 : x.top >= 7 ? 3 : x.top >= 5 ? 2 : x.top ? 1 : 'x';
    app.innerHTML = `<div class="ugp eg" data-no-t><a class="mut" href="#uge">← ${t('Planlæg ugen', 'Plan the week')}</a><h1>${t('Min egen uge', 'My own week')}</h1><p class="lead">${t('Skriv tre ting om hvert pas, og se, hvor meget din træning fylder.', 'Write three things about each session and see how much your training takes.')}</p>
      <details class="mere egh"${harData ? '' : ' open'}><summary>${t('Hvad skal jeg skrive?', 'What should I write?')}</summary>
        <ol class="egg"><li><b>${t('Hvad lavede du?', 'What did you do?')}</b><p>${t('Vælg den slags, der fylder mest. Passer intet, så vælg Andet.', 'Choose the kind that took up most. If nothing fits, choose Other.')}</p></li>
        <li><b>${t('Hvor længe?', 'How long?')}</b><p>${t('Minutter, du var i gang. Tag opvarmningen med, men ikke bad og omklædning.', 'Minutes you were active. Include the warm-up but not showering and changing.')}</p></li>
        <li><b>${t('Hvor hårdt, fra 1 til 10?', 'How hard, from 1 to 10?')}</b><p>${t('Hele passet under ét. Vent gerne en halv time, så den sidste spurt ikke bestemmer det hele. Der er ikke et rigtigt svar. Det er din oplevelse, der tæller.', 'The whole session as one. Feel free to wait half an hour, so the final sprint does not decide it all. There is no right answer. It is your experience that counts.')}</p></li></ol>
        <p class="ege"><b>${t('Eksempel', 'Example')}:</b> ${t('Løb, 45 minutter, 4 af 10. Så er belastningen 45 × 4 = 180.', 'Running, 45 minutes, 4 of 10. Then the load is 45 × 4 = 180.')}</p>
        <p class="mut small"><b>${t('Det skal du ikke skrive', 'What not to write')}:</b> ${t('vægt, puls, sygdom, medicin eller noget om andre. Appen beder ikke om det og bruger det ikke. Kun du kan se din træning. Den gemmes i din browser og på din profil, hvis du er logget ind, og du kan slette alt nederst på siden.', 'weight, heart rate, illness, medicine or anything about others. The app does not ask for it and does not use it. Only you can see your training. It is stored in your browser, and on your profile if you are logged in, and you can delete everything at the bottom of the page.')}</p></details>
      <div class="egn"><button class="btn line" data-u="-7" aria-label="${t('Ugen før', 'Previous week')}"${man <= addDays(denne, -7 * (UGER - 1)) ? ' disabled' : ''}>‹</button><b>${man === denne ? t('Denne uge', 'This week') : man === addDays(denne, -7) ? t('Sidste uge', 'Last week') : dato(man, { day: 'numeric', month: 'short' }) + ' – ' + dato(addDays(man, 6), { day: 'numeric', month: 'short' })}</b><button class="btn line" data-u="7" aria-label="${t('Ugen efter', 'Next week')}"${man === denne ? ' disabled' : ''}>›</button></div>
      <div class="ugs" role="group" aria-label="${t('Ugens syv dage', 'The seven days of the week')}">${U.dage.map((x, i) => `<button data-d="${x.d}" aria-pressed="${x.d === dag}"${x.d > idag ? ' disabled' : ''} aria-label="${dato(x.d)}: ${x.hvile ? t('hviledag', 'rest day') : x.sum || t('intet skrevet', 'nothing written')}"><span class="ugd">${DAGE[i]}</span><span class="ugb"><i class="h${kl(x)}" style="height:${x.sum ? Math.max(6, Math.round(x.sum / TOP * 100)) : 4}%"></i></span><span class="ugn">${x.hvile ? t('Hvile', 'Rest') : x.A.length > 1 ? `${x.A.length} ${t('pas', 'sessions')}` : x.A[0] ? navn(x.A[0][0]) : x.d > idag ? '' : '+'}</span><span class="ugt">${x.sum || ''}</span></button>`).join('')}</div>
      <p class="ugk"><b>${U.sum}</b> ${t('i belastning', 'in load')} <span class="mut">· ${U.pas} ${t('pas', U.pas === 1 ? 'session' : 'sessions')} · ${U.min} min</span></p>
      ${tk.length ? `<div class="lomn"><b>${t('Læg mærke til', 'Notice')}</b>${tk.map(x => `<p>${x}</p>`).join('')}</div>` : ''}
      <section class="card egf" aria-labelledby="egd"><h2 id="egd" class="ugh" tabindex="-1">${dato(dag)}</h2>
        ${P.length ? `<ul class="egl">${P.map((p, i) => `<li><span><b>${navn(p[0])}</b>${p[0] === 'hvile' ? '' : ` <span class="mut">${p[1]} min · ${p[2]}/10 · ${p[1] * p[2]}</span>`}</span><button class="btn ghost" data-x="${i}" aria-label="${t('Slet', 'Delete')} ${navn(p[0])}">${t('Slet', 'Delete')}</button></li>`).join('')}</ul>` : ''}
        <h3>1. ${t('Hvad lavede du?', 'What did you do?')}</h3><div class="egc" role="group">${Object.keys(SLAGS).map(k => `<button class="chip" data-k="${k}" aria-pressed="${ny.k === k}">${navn(k)}</button>`).join('')}</div>
        <h3><label for="egM">2. ${t('Hvor mange minutter?', 'How many minutes?')}</label></h3><div class="egc">${[15, 30, 45, 60, 90].map(m => `<button class="chip" data-m="${m}" aria-pressed="${+ny.m === m}">${m}</button>`).join('')}<input id="egM" type="number" inputmode="numeric" min="1" max="600" value="${esc(ny.m)}" placeholder="${t('Skriv selv', 'Type it')}"></div>
        <h3 id="egr">3. ${t('Hvor hårdt var det?', 'How hard was it?')}</h3><div class="egs" role="group" aria-labelledby="egr">${SKALA.slice(1).map((x, i) => `<button data-r="${i + 1}" class="s${i < 4 ? 1 : i < 6 ? 2 : 3}" aria-pressed="${ny.r === i + 1}" aria-label="${i + 1}: ${x[en ? 1 : 0]}">${i + 1}</button>`).join('')}</div><p class="egt" role="status">${ny.r ? SKALA[ny.r][en ? 1 : 0] : t('Tryk på et tal, så ser du, hvad det betyder.', 'Tap a number to see what it means.')}</p>
        <div class="kvbund"><button class="btn acc" id="egG"${ny.k && ny.r && gyldig() ? '' : ' disabled'}>${knap()}</button>${P.length ? '' : `<button class="btn line" id="egH">${t('Det var en hviledag', 'It was a rest day')}</button>`}</div></section>
      ${H.filter(x => x.s).length > 1 ? `<h2 class="ugh">${t('Uge for uge', 'Week by week')}</h2><div class="egu" role="img" aria-label="${t('Belastning de seneste uger', 'Load in recent weeks')}: ${H.map(x => x.s).join(', ')}">${H.map(x => `<div${x.m === man ? ' class="nu"' : ''}><span>${x.s || ''}</span><i style="height:${Math.round(x.s / HT * 100)}%"></i><small>${dato(x.m, { day: 'numeric', month: 'numeric' })}</small></div>`).join('')}</div>` : ''}
      <p class="note">${t('Tallene kan ikke sige, om en uge er god eller farlig. Det kan ingen formel. Brug dem sammen med, hvordan du sover, føler dig og har lyst. Får du ondt eller trykken i brystet, eller besvimer du under træning, så stop. Ring 112, hvis det ikke går over med det samme, og bliv undersøgt af en læge, før du træner igen.', 'The numbers cannot say whether a week is good or dangerous. No formula can. Use them together with how you sleep, feel and whether you want to train. If you get chest pain or pressure, or faint during exercise, stop. Call 112 (or your local emergency number) if it does not pass at once, and see a doctor before you train again.')}</p>
      <div class="kvvalg"><a class="btn line" href="#uge">${t('Vær træner for en anden', 'Be the coach for someone else')}</a><a class="btn ghost" href="#idraetspraksis-2">${t('Læs om belastning', 'Read about load')}</a>${harData ? `<button class="btn ghost" id="egA">${t('Slet al min træning', 'Delete all my training')}</button>` : ''}</div></div>`;
    const Q = s => app.querySelector(s);
    if (fokus) Q(fokus)?.focus({ preventScroll: true });
    app.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { man = addDays(man, +b.dataset.u); dag = man === denne ? idag : man; ny = { k: '', m: '', r: 0 }; vis(`[data-u="${b.dataset.u}"]`); });
    Q('.ugs').onclick = e => { const b = e.target.closest('[data-d]'); if (b && !b.disabled) { dag = b.dataset.d; vis(`[data-d="${dag}"]`); } };
    Q('.egf').onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
      if (D.k) { ny.k = D.k; opdater(); } else if (D.m) { ny.m = D.m; Q('#egM').value = D.m; opdater(); } else if (D.r) { ny.r = +D.r; opdater(); }
      else if (D.x) { const A = [...P]; A.splice(+D.x, 1); if (A.length) T[dag] = A; else delete T[dag]; c.save(); c.toast(t('Slettet', 'Deleted')); vis('#egd'); }
      else if (b.id === 'egH') gem(['hvile', 0, 0]); else if (b.id === 'egG' && ny.k && ny.r && gyldig()) gem([ny.k, Math.round(+ny.m), ny.r]);
    };
    Q('#egM').oninput = e => { ny.m = e.target.value; opdater(); };
    const a = Q('#egA'); if (a) a.onclick = () => { if (confirm(t('Vil du slette al din træning? Det kan ikke fortrydes.', 'Delete all your training? This cannot be undone.'))) { for (const k of Object.keys(T)) delete T[k]; c.save(); vis('#egd'); } };
  };
  const gyldig = () => +ny.m >= 1 && +ny.m <= 600;
  const knap = () => ny.k && ny.r && gyldig() ? `${t('Gem', 'Save')} · ${Math.round(+ny.m)} × ${ny.r} = ${Math.round(+ny.m) * ny.r}` : ny.m !== '' && !gyldig() ? t('Skriv 1 til 600 minutter', 'Write 1 to 600 minutes') : !ny.k ? t('Vælg, hvad du lavede', 'Choose what you did') : !gyldig() ? t('Skriv, hvor længe', 'Write how long') : t('Vælg, hvor hårdt det var', 'Choose how hard it was');
  // Opdaterer kun valgene, så skærmen ikke hopper, mens man skriver.
  function opdater() {
    app.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === ny.k)); app.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === String(ny.m))); app.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === ny.r));
    if (ny.r) app.querySelector('.egt').textContent = SKALA[ny.r][en ? 1 : 0];
    const g = app.querySelector('#egG'); g.textContent = knap(); g.disabled = !(ny.k && ny.r && gyldig());
  }
  function gem(p) {
    const foerste = !(T[idag] || []).length && dag === idag;
    T[dag] = [...(T[dag] || []).filter(q => q[0] !== 'hvile'), p]; ny = { k: '', m: '', r: 0 };
    const gr = addDays(denne, -7 * UGER); for (const k of Object.keys(T)) if (k < gr) delete T[k]; // et halvt år er nok
    if (foerste) c.touch(5); else c.save(); // samme point for hvile og træning, og kun én gang om dagen
    c.toast(p[0] === 'hvile' ? t('Hviledag gemt. Den tæller også.', 'Rest day saved. It counts too.') : t('Gemt', 'Saved')); vis('#egd');
  }
  c.track('lektion_start', 'egenuge'); vis(); scrollTo(0, 0);
}
