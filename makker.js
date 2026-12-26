// Origo · Find den på en makker (#makker): to studerende, én telefon. Appen viser musklen i 3D, stedet at mærke og det, makkeren skal gøre. Data: data/makker.js.
// Intet kamera. Der gemmes kun, hvilke muskler man selv har fundet: S.makker = { id: [antal gange fundet, dato] }.
import { kropScene } from './krop.js?v=26';
export const makkerFundet = (L, S) => L.filter(x => S.makker[x.id]?.[0]).length;
// Først dem, man ikke har fundet, så dem, det er længst siden.
export const makkerRunde = (L, S, n = 5, shuf = a => a) => shuf(L).sort((a, b) => (S.makker[a.id]?.[0] ? 1 : 0) - (S.makker[b.id]?.[0] ? 1 : 0) || String(S.makker[a.id]?.[1] || '').localeCompare(String(S.makker[b.id]?.[1] || ''))).slice(0, n);
export function makker(c, arg) {
  const { app, L, OMR, S, esc, en, shuf, fakta, navn, dayStr } = c, T = (da, e) => en ? e : da, P = x => { const [a, b] = x.split('|'); return en ? b || a : a; }, $ = s => app.querySelector(s);
  let v = null; const luk = () => { v?.slut(); v = null; };
  const omr = OMR[arg] ? arg : '', en1 = L.find(x => x.id === arg);
  if (en1) return klar([en1]);
  if (omr) return klar(makkerRunde(L.filter(x => x.o === omr), S, 6, shuf));
  if (arg === 'runde') return klar(makkerRunde(L, S, 5, shuf));
  liste();

  function liste() {
    const f = makkerFundet(L, S);
    app.innerHTML = `<div class="mak" data-no-t><div class="kick">${T('Øvelse for to', 'Exercise for two')}</div><h1>${T('Find den på en makker', 'Find it on a partner')}</h1>
      <p class="lead">${T('Appen viser musklen i 3D, og hvor du skal mærke. Makkeren spænder den, og du finder den med fingrene.', 'The app shows the muscle in 3D and where to feel. Your partner tightens it, and you find it with your fingers.')}</p>
      <div class="row"><a class="btn acc" href="#makker/runde">${T('Start med fem', 'Start with five')}</a><button type="button" class="btn line" id="maD">${T('Send til en makker', 'Send to a partner')}</button></div>
      <p class="mak-t"><b>${f}</b> ${T(`af ${L.length} fundet`, `of ${L.length} found`)}</p><span class="bar" aria-hidden="true"><i style="width:${f / L.length * 100}%"></i></span>
      ${Object.entries(OMR).map(([o, t]) => { const A = L.filter(x => x.o === o); return `<section><div class="mak-h"><h2>${esc(P(t))}</h2><a href="#makker/${o}">${T('Øv alle', 'Practise all')} ${A.length}</a></div><div class="mak-l">${A.map(x => `<a href="#makker/${x.id}" class="${S.makker[x.id]?.[0] ? 'ok' : ''}"><span aria-hidden="true">${S.makker[x.id]?.[0] ? '✓' : ''}</span><b class="la">${esc(navn(x.m))}</b>${S.makker[x.id]?.[0] ? `<span class="sr">${T('fundet', 'found')}</span>` : ''}</a>`).join('')}</div></section>`; }).join('')}
      <p class="mut small">${T('Uden kamera. Kun dine flueben gemmes. Grebene er sammenlignet med lærebogen Hands-on Anatomy (Phillips og O\'Hara, CC BY 4.0), men er ikke gennemgået af en underviser endnu.', "No camera. Only your ticks are saved. The techniques have been compared with the textbook Hands-on Anatomy (Phillips and O'Hara, CC BY 4.0) but have not yet been reviewed by a teacher.")}</p></div>`;
    $('#maD').onclick = async () => {
      const url = `${location.origin}${location.pathname}#makker`, text = T('Skal vi øve anatomi på hinanden? Appen viser, hvor man skal mærke.', 'Shall we practise anatomy on each other? The app shows where to feel.');
      try { if (navigator.share) await navigator.share({ title: 'Origo Study', text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); c.toast(T('Linket er kopieret.', 'The link has been copied.')); } } catch (e) { if (e.name !== 'AbortError') c.toast(T('Det kunne ikke deles her.', 'It could not be shared here.')); }
    };
  }
  // Aftalen før man begynder. Den vises hver gang, fordi det kan være en ny makker.
  function klar(R, tur = 1) {
    app.innerHTML = `<div class="mak" data-no-t><a class="mpr" href="#makker">← ${T('Tilbage', 'Back')}</a><h1>${tur === 2 ? T('Byt roller', 'Swap roles') : T('Klar, I to?', 'Ready, you two?')}</h1>
      <div class="mak-r"><div><b>1</b><p>${T('<b>Den, der holder telefonen,</b> finder musklen.', '<b>The one holding the phone</b> finds the muscle.')}</p></div><div><b>2</b><p>${T('<b>Makkeren</b> spænder den og siger, hvordan det føles.', '<b>The partner</b> tightens it and says how it feels.')}</p></div></div>
      <div class="lomn"><b>${T('Aftal det først', 'Agree on this first')}</b><ul><li>${T('Spørg, før du rører. Makkeren kan altid sige stop eller springe over.', 'Ask before you touch. The partner can always say stop or skip.')}</li><li>${T('Mærk roligt med flade fingre. Det må ikke gøre ondt.', 'Feel calmly with flat fingers. It must not hurt.')}</li><li>${T('Spring steder over, der er ømme, skadede eller nyligt opererede.', 'Skip places that are sore, injured or recently operated on.')}</li><li>${T('Det er øvelse, ikke en undersøgelse. I kan ikke stille en diagnose med det.', 'This is practice, not an examination. You cannot make a diagnosis with it.')}</li></ul></div>
      <button type="button" class="btn acc mak-s" id="maS">${T('Vi er enige. Start', 'We agree. Start')}</button></div>`;
    $('#maS').onclick = () => { c.track('lektion_start', 'makker'); spil(R, tur); }; scrollTo(0, 0);
  }
  function spil(R, tur) {
    const G = {}; let i = 0;
    app.innerHTML = `<div class="mak spil"><div class="kvtop"><a class="kvx" href="#makker" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i id="maB"></i></div><span class="mut small" id="maN"></span></div>
      <div class="mak-g"><div class="mak-3" id="ma3"><div class="krl"><i></i>${T('Henter kroppen …', 'Loading the body …')}</div></div><div id="maK" aria-live="polite"></div></div></div>`;
    const vis = async x => {
      try { v ||= await kropScene($('#ma3'), { sprog: en, label: T('Kroppen i 3D. Musklen er grøn, og prikken viser, hvor du skal mærke. Træk for at dreje.', 'The body in 3D. The muscle is green, and the dot shows where to feel. Drag to turn.'), tryk: () => { } }); }
      catch (e) { console.error(e); const b = $('#ma3'); if (b) b.innerHTML = `<div class="krl">${T('3D-kroppen kunne ikke hentes. Teksten virker stadig.', 'The 3D body could not be loaded. The text still works.')}</div>`; return; }
      if (R[i] !== x || !$('#ma3')) return;
      v.stop();
      if (!G.set) { v.vaelg(null); v.prik(null); v.dybde(0); return; }
      v.dybde(x.d ?? v.dele[x.m].lag); v.vaelg(x.m, false); v.prik(x.m, x.s, x.r, T('Mærk her', 'Feel here'), x.x);
    };
    // Trin 1: gæt først. Trin 2: vis stedet, og find den.
    function kort() {
      const x = R[i]; G.set = false; $('#maB').style.width = `${i / R.length * 100}%`; $('#maN').textContent = `${i + 1} ${T('af', 'of')} ${R.length}`;
      $('#maK').innerHTML = `<div class="eyebrow">${T('Peg først', 'Point first')}</div><h1 class="la" id="maH" tabindex="-1">${esc(navn(x.m))}</h1><p class="lead">${T('Hvor sidder den? Peg på makkeren, før I kigger.', 'Where is it? Point on your partner before you look.')}</p><button type="button" class="btn acc mak-s" id="maV">${T('Vis mig stedet', 'Show me the place')}</button>`;
      $('#maV').onclick = () => svar(x); vis(x);
    }
    function svar(x) {
      G.set = true; vis(x);
      $('#maK').innerHTML = `<h1 class="la" id="maH" tabindex="-1">${esc(navn(x.m))}</h1>
        <dl class="mak-d" data-no-t><dt>${T('Makkeren', 'The partner')}</dt><dd>${esc(P(x.st))}</dd><dt>${T('Mærk her', 'Feel here')}</dt><dd>${esc(P(x.hvor))}</dd><dt>${T('Makkeren spænder', 'The partner tightens')}</dt><dd>${esc(P(x.goer))}</dd><dt>${T('Det skal du mærke', 'What you should feel')}</dt><dd>${esc(P(x.foel))}</dd></dl>
        <div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(P(x.pas))}</p></div>
        <div class="kvbund mak-b"><button type="button" class="btn line" data-f="0">${T('Ikke endnu', 'Not yet')}</button><button type="button" class="btn acc" data-f="1">${T('Jeg fandt den', 'I found it')}</button></div>
        ${fakta(x.m) ? `<details class="mdhj"><summary>${T('Udspring, hæfte og nerve', 'Origin, insertion and nerve')}</summary><div id="maF">${fakta(x.m)}</div></details>` : ''}<button type="button" class="kvmeld" id="maE">${T('Er der en fejl her?', 'Is something wrong here?')}</button>`;
      $('#maH').focus({ preventScroll: true });
      $('#maE').onclick = () => c.meld(i + 1, `${T('Makker', 'Partner')}: ${navn(x.m)}`);
      app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
        const ok = b.dataset.f === '1', f = S.makker[x.id] || [0, '']; G[x.id] = ok; if (ok) S.makker[x.id] = [f[0] + 1, dayStr()]; c.touch(ok ? 10 : 0); c.save();
        if (++i < R.length) { kort(); scrollTo(0, 0); $('#maH').focus({ preventScroll: true }); } else slut();
      });
    }
    function slut() {
      luk(); c.track('lektion_faerdig', 'makker'); const ok = R.filter(x => G[x.id]).length, igen = R.filter(x => !G[x.id]);
      app.innerHTML = `<div class="samslut mak" data-no-t><div class="kvtal">${ok}/${R.length}</div><h1>${ok === R.length ? T('Du fandt dem alle', 'You found them all') : T('Godt arbejde', 'Good work')}</h1>
        ${igen.length ? `<p>${T('Prøv dem her igen en anden dag', 'Try these again another day')}: ${igen.map(x => `<span class="la">${esc(navn(x.m))}</span>`).join(', ')}.</p>` : ''}
        <p>${tur === 1 ? T('Nu er det makkerens tur. Giv telefonen videre.', "Now it is your partner's turn. Hand over the phone.") : T('Nu har I begge prøvet. Sig tak for lån af muskler.', 'Now you have both tried. Say thanks for the loan of the muscles.')}</p>
        <div class="kvvalg">${tur === 1 ? `<button type="button" class="btn acc" id="maR">${T('Byt roller', 'Swap roles')}</button>` : `<a class="btn acc" href="#makker">${T('Vælg nye', 'Choose new ones')}</a>`}<a class="btn line" href="#hjem">${T('Færdig', 'Done')}</a></div></div>`;
      const b = $('#maR'); if (b) b.onclick = () => klar(R, 2); scrollTo(0, 0);
    }
    kort(); scrollTo(0, 0);
  }
}
