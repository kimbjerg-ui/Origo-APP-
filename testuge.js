// Origo · tre korte spørgsmål til dem, der har brugt appen nogle dage (#testuge). Vises én gang på forsiden og kan springes over.
// Svaret sendes kun, når man selv trykker Send, og kun til tabellen beta_besked.
const NOEGLE = 'origo-dage';
const laes = () => { try { return JSON.parse(localStorage.getItem(NOEGLE)) || {}; } catch (e) { return {}; } };
// Tæller kun på telefonen, hvor mange dage appen har været åbnet. Giver 'dag-3' første gang på en ny dag, ellers ''.
export function nyDag(idag) {
  const x = laes(); if (x.d === idag) return '';
  const n = (x.n || 0) + 1; try { localStorage.setItem(NOEGLE, JSON.stringify({ n, d: idag })); } catch (e) { return ''; }
  return 'dag-' + (n < 8 ? n : n < 15 ? '8-14' : '15');
}
export const dage = () => laes().n || 0;
export const testKort = () => `<section class="card dagq" id="tuK" aria-labelledby="tuH"><b id="tuH">Du har brugt Origo i nogle dage</b><p>Må vi stille tre korte spørgsmål? Det tager et minut, og ærlige svar hjælper mest.</p><div class="row"><a class="btn line" href="#testuge">Ja, spørg bare</a><button type="button" class="btn ghost" id="tuNej">Ikke nu</button></div></section>`;
const BRUGT = ['Dagens patient', 'Lektioner', 'Øvekort', 'Samtaler', 'Eksamenscases', 'Lommekort', 'Billeder og 3D', 'Mine egne slides'], IGEN = ['Ja', 'Måske', 'Nej'];
export function testuge({ app, send, faerdig, toast }) {
  const knap = (t, n) => `<button type="button" class="chip semc" data-${n}="${t}" aria-pressed="false">${t}</button>`;
  app.innerHTML = `<form class="prose tu"><div class="kick">Hjælp Origo</div><h1>Tre korte spørgsmål</h1>
    <fieldset><legend>1. Hvad har du brugt?</legend><p class="mut small">Vælg gerne flere.</p><div class="sembar">${BRUGT.map(t => knap(t, 'b')).join('')}</div></fieldset>
    <label for="tuT">2. Hvad var forvirrende, eller hvad mangler du?</label><textarea class="anin" id="tuT" rows="4" maxlength="1500"></textarea><p class="mut small">Skriv ikke noget om patienter.</p>
    <fieldset><legend>3. Vil du åbne Origo igen?</legend><div class="sembar">${IGEN.map(t => knap(t, 'i')).join('')}</div></fieldset>
    <label for="tuH2">Hvorfor? (valgfrit)</label><input class="anin" id="tuH2" maxlength="300">
    <p class="mut small">Dit svar er uden navn. Det sendes sammen med, hvilken slags enhed du bruger, og hvor mange dage du har åbnet appen.</p>
    <div class="row"><button class="btn acc" type="submit">Send</button><a class="btn ghost" href="#hjem">Tilbage</a></div><p class="accm" id="tuM" role="status"></p></form>`;
  const f = app.querySelector('form'), saet = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); };
  f.querySelectorAll('[data-b]').forEach(b => b.onclick = () => saet(b, !b.classList.contains('on')));
  const ig = f.querySelectorAll('[data-i]'); ig.forEach(b => b.onclick = () => ig.forEach(x => saet(x, x === b)));
  f.onsubmit = async e => {
    e.preventDefault(); const v = n => [...f.querySelectorAll(`[data-${n}].on`)].map(b => b.dataset[n]), t = f.querySelector('#tuT').value.trim(), h = f.querySelector('#tuH2').value.trim(), m = f.querySelector('#tuM'), k = f.querySelector('[type=submit]');
    if (!v('b').length && !t && !v('i').length) { m.textContent = 'Svar på mindst ét af spørgsmålene.'; return; }
    k.disabled = true; m.textContent = 'Sender …';
    if (await send(`Brugt: ${v('b').join(', ') || '-'}\nForvirrende/mangler: ${t || '-'}\nIgen: ${v('i')[0] || '-'}${h ? ' (' + h + ')' : ''}\nDage åbnet: ${dage()}`)) { faerdig(); toast('Tak! Dit svar er sendt.'); location.hash = '#hjem'; }
    else { k.disabled = false; m.textContent = 'Svaret kunne ikke sendes lige nu. Det, du har skrevet, står her stadig. Prøv igen om lidt.'; }
  };
}
