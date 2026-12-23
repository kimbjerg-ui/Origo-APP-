// Origo · Væv og greb: skub fingeren ned gennem lagene. Tegnet og programmeret til Origo. Tykkelserne er skematiske og ikke mål.
const en = () => document.documentElement.lang === 'en', v = s => s.split('|')[en() ? 1 : 0];
// Hvilende grænser: hudens overflade, under huden, fascie, muskel, knogle. Klemmes laget sammen, har det stadig en mindste tykkelse.
const Y = [150, 168, 226, 235, 356], MIN = [12, 12, 7, 26], TOP = 150, BUND = Y[4] - MIN.reduce((a, b) => a + b, 0);
export const LAG = [
  ['Huden|The skin', 'Let berøring. Mærk, om huden er varm, kold, tør eller fugtig. Skub den lidt fra side til side.|Light touch. Feel whether the skin is warm, cool, dry or moist. Move it gently from side to side.', 'Læg håndryggen mod din kind og så mod din underarm.|Put the back of your hand against your cheek and then your forearm.'],
  ['Underhuden|Under the skin', 'Blødt og eftergivende. Her er fedt og væske. Bliver der et mærke efter din finger, kan det være hævelse.|Soft and yielding. Here there is fat and fluid. If your finger leaves a dent, it may be swelling.', 'Løft en hudfold på overarmen, og mærk, hvor let den slipper.|Lift a fold of skin on your upper arm and feel how easily it lets go.'],
  ['Fascien|The fascia', 'Lidt fastere. Fascien er bindevæv, der ligger om musklen. Ingen kan mærke helt præcist, hvor den begynder.|A little firmer. Fascia is connective tissue around the muscle. No one can feel exactly where it begins.', 'Skub huden på underarmen på langs og på tværs. Hvilken vej glider den længst?|Slide the skin on your forearm lengthwise and crosswise. Which way does it move furthest?'],
  ['Musklen|The muscle', 'Fast og elastisk. Mærk på tværs af fibrene, så føles de som strenge. Bed personen spænde og slippe.|Firm and elastic. Feel across the fibres, and they feel like strings. Ask the person to tense and let go.', 'Læg to fingre på underarmen, og spil klaver med hånden. Hvad bevæger sig?|Put two fingers on your forearm and play the piano with your hand. What moves?'],
  ['Knoglen|The bone', 'Hårdt, og det giver ikke efter. Knoglen er en god vejviser. Men nu er alt det bløde klemt sammen, så tryk ikke længere, end du behøver.|Hard, and it does not give. Bone is a good landmark. But now all the soft tissue is squeezed, so do not press longer than you need to.', 'Find spidsen af din albue, og følg kanten et stykke ned.|Find the tip of your elbow and follow the edge down a little.']];
const trin = t => t < 156 ? 0 : t < 200 ? 1 : t < 226 ? 2 : t < BUND - 8 ? 3 : 4;
export function lagSvg(t, tekst = '') {
  const m = [t]; for (let i = 1; i < 5; i++) m[i] = Math.max(Y[i], m[i - 1] + MIN[i - 1]); m[4] = Y[4];
  for (let i = 3; i > 0; i--) m[i] = Math.min(m[i], m[i + 1] - MIN[i]);
  const n = trin(t), kant = i => { let s = ''; const b = 30 + i * 13; for (let x = 0; x <= 400; x += 8) { const d = Math.max(0, Math.abs(x - 200) - 13), y = Y[i] + (m[i] - Y[i]) * Math.exp(-(d * d) / (2 * b * b)); s += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`; } return s; };
  const lag = (i, f) => `<path d="${kant(i)}L400 440L0 440Z" fill="${f}"/>`, fremh = i => i === n ? 1 : .55;
  let fib = ''; for (let k = 1; k < 7; k++) { let s = ''; for (let x = 0; x <= 400; x += 10) { const d = Math.max(0, Math.abs(x - 200) - 13), g = Math.exp(-(d * d) / (2 * 69 * 69)), a = Y[3] + (m[3] - Y[3]) * g; s += `${x ? 'L' : 'M'}${x} ${(a + (Y[4] - a) * k / 7).toFixed(1)}`; } fib += `<path d="${s}" stroke="#A33F34" stroke-width="3" fill="none" opacity=".55"/>`; }
  let fedt = ''; for (let k = 0; k < 15; k++) { const x = 14 + k * 27, d = Math.max(0, Math.abs(x - 200) - 13), g = Math.exp(-(d * d) / (2 * 50 * 50)), a = Y[1] + (m[1] - Y[1]) * g, b = Y[2] + (m[2] - Y[2]) * g, r = Math.min(13, (b - a) / 4.4); fedt += `<ellipse cx="${x}" cy="${(a + (b - a) * .28).toFixed(1)}" rx="12" ry="${r.toFixed(1)}"/><ellipse cx="${x + 13}" cy="${(a + (b - a) * .72).toFixed(1)}" rx="12" ry="${r.toFixed(1)}"/>`; }
  return `<svg viewBox="0 88 400 324" role="img" aria-label="${tekst}"><rect width="400" height="440" fill="#E6EFE9"/>
${lag(0, '#E9B794')}<path d="${kant(0)}" stroke="#C98F6C" stroke-width="4" fill="none"/>${lag(1, '#F4D27A')}<g fill="#FBE6AE">${fedt}</g>${lag(2, '#EDF1F4')}${lag(3, '#C9574A')}${fib}${lag(4, '#EFE6D0')}<path d="${kant(4)}" stroke="#CDBf9C" stroke-width="5" fill="none"/><g fill="#DDD0AE"><circle cx="60" cy="400" r="9"/><circle cx="118" cy="416" r="6"/><circle cx="292" cy="402" r="8"/><circle cx="350" cy="418" r="6"/><circle cx="210" cy="412" r="7"/></g>
<g transform="translate(200 ${t})"><path d="M-27 -30C-27 -10 -14 0 0 0C14 0 27 -10 27 -30L32 -330L-32 -330Z" fill="#B97F57"/><path d="M8 -4C20 -8 27 -18 27 -30L32 -330L14 -330L12 -34C12 -20 12 -10 8 -4Z" fill="#A26C46"/><path d="M-22 -34C-20 -18 -10 -10 0 -10C10 -10 18 -18 20 -34C20 -62 14 -70 0 -70C-14 -70 -22 -62 -22 -34Z" fill="#E9C7AC"/><path d="M-18 -120q18 9 36 0M-18 -132q18 9 36 0" stroke="#8F5C3A" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>
${[0, 1, 2, 3, 4].map(i => { const y = [138, 196, 231, 300, 392][i], h = i === n; return `<g opacity="${fremh(i)}"><rect x="8" y="${y - 15}" width="${v(LAG[i][0]).length * 8.6 + 20}" height="28" rx="14" fill="${h ? '#1C1A17' : '#FBF8F2'}"/><text x="18" y="${y + 5}" font-size="16" font-weight="${h ? 700 : 500}" font-family="Arial, sans-serif" fill="${h ? '#C6F432' : '#1C1A17'}">${v(LAG[i][0])}</text></g>`; }).join('')}</svg>`;
}
export function mount(host) {
  host.innerHTML = `<div class="lagv" data-no-t><div class="lagb"></div><label class="lagl"><span>${v('Træk fingeren ned|Pull the finger down')}</span><input type="range" min="0" max="100" value="0" aria-label="${v('Hvor dybt trykker du?|How deep are you pressing?')}"></label><div class="lagt" aria-live="polite"></div></div>`;
  const b = host.querySelector('.lagb'), r = host.querySelector('input'), t = host.querySelector('.lagt'); let foer = -1;
  const vis = () => {
    const y = TOP + (BUND - TOP) * r.value / 100, n = trin(y), L = LAG[n]; b.innerHTML = lagSvg(y, v(L[0])); r.setAttribute('aria-valuetext', v(L[0]));
    if (n !== foer) { foer = n; t.innerHTML = `<b>${v(L[0])}</b><p>${v(L[1])}</p><p class="lagp"><b>${v('Prøv selv:|Try it yourself:')}</b> ${v(L[2])}</p>`; }
  };
  r.oninput = vis;
  let ned = false; const flyt = e => { const y = new DOMPoint(e.clientX, e.clientY).matrixTransform(b.firstChild.getScreenCTM().inverse()).y; r.value = Math.max(0, Math.min(100, (y - TOP) / (BUND - TOP) * 100)); vis(); };
  b.onpointerdown = e => { ned = true; b.setPointerCapture(e.pointerId); flyt(e); }; b.onpointermove = e => { if (ned) flyt(e); }; b.onpointerup = b.onpointercancel = () => ned = false;
  vis();
}
