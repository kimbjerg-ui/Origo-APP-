// Origo · sprog. Appen er skrevet på dansk. På andre sprog oversættes brugerfladen, mens den vises:
// hver tekst på siden slås op i sprogets ordbog (lang/<sprog>.js), og det, der ikke står i ordbogen, forbliver dansk.
// Lektionerne, muskelbeskrivelserne og eksamensstoffet er endnu kun på dansk (trin 2).
import { N, NAVNSPROG } from './navne.js?v=71';
const NAVNEAKTIV = NAVNSPROG !== 'la';
const FINDES = ['da', 'en'];
export const SPROG = [['da', 'Dansk'], ['en', 'English']];
const NOEGLE = 'origo-sprog';

// Dansk er standard, indtil indholdet også er oversat. Et valgt sprog huskes, og ?lang=en i adressen vælger engelsk.
export const LANG = (() => {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && FINDES.includes(q)) { localStorage.setItem(NOEGLE, q); return q; }
    const s = localStorage.getItem(NOEGLE); if (FINDES.includes(s)) return s;
  } catch (e) { }
  return 'da';
})();
export function saetSprog(l) {
  try { localStorage.setItem(NOEGLE, l); } catch (e) { }
  const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.href);
}

// Ordbogen fylder meget, så den hentes kun, når der er valgt engelsk.
let D = null;
if (LANG === 'en') {
  const [EN, { MERE, MERE_M }, { PLANCHER }] = await Promise.all([import('./lang/en.js?v=95'), import('./lang/mere-en.js?v=94'), import('./lang/plancher-en.js?v=94')]);
  D = { EXACT: { ...MERE, ...EN.EXACT, ...PLANCHER }, PATTERNS: [...EN.PATTERNS, ...MERE_M] };
}
const NUM = '(\\d[\\d.,]*)', ALT = '(.+?)';
const RX = D ? D.PATTERNS.map(([da, en]) => {
  const dele = da.split(/(\{#\}|\{\*\})/), typer = [];
  const re = dele.map(p => p === '{#}' ? (typer.push('#'), NUM) : p === '{*}' ? (typer.push('*'), ALT) : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('');
  return [new RegExp('^' + re + '$', 'u'), en];
}) : [];

// Oversæt én tekst. Ukendte tekster returneres uændret.
export function T(s) {
  if (!D || s == null) return s;
  const str = String(s), m = str.match(/^(\s*)([\s\S]*?)(\s*)$/), kerne = m[2];
  if (!kerne) return str;
  let ud = D.EXACT[kerne];
  if (ud === undefined) for (const [re, en] of RX) {
    const r = kerne.match(re); if (!r) continue;
    let i = 1; ud = en.replace(/\{#\}|\{\*\}/g, () => { const v = r[i++] ?? ''; return D.EXACT[v] ?? v; }); break;
  }
  return ud === undefined ? str : m[1] + ud + m[3];
}

const ATTR = ['placeholder', 'aria-label', 'title', 'alt', 'label'];
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);
function node(n) {
  if (n.nodeType === 3) { const p = n.parentNode; if (p && !SKIP.has(p.nodeName) && !p.closest?.('[data-no-t]') && n.__nv !== n.nodeValue) { const t = N(T(n.nodeValue)); if (t !== n.nodeValue) n.nodeValue = t; n.__nv = n.nodeValue; } return; }
  if (n.nodeType !== 1 || n.nodeName === 'SCRIPT' || n.nodeName === 'STYLE' || n.hasAttribute('data-no-t')) return;
  const av = n.__av || (n.__av = {});
  for (const a of ATTR) if (n.hasAttribute(a)) { const v = n.getAttribute(a); if (av[a] === v) continue; const t = N(T(v)); if (t !== v) n.setAttribute(a, t); av[a] = t; }
  if (SKIP.has(n.nodeName)) return; // tekstfelter: kun pladsholderen oversættes, aldrig det, brugeren har skrevet
  if (n.nodeName === 'INPUT' && (n.type === 'button' || n.type === 'submit')) { const t = N(T(n.value)); if (t !== n.value) n.value = t; }
  for (const c of n.childNodes) node(c);
}

// Start: oversæt det, der allerede er der, og alt, der kommer til senere. Dialoger (alert, confirm, prompt) går også gennem ordbogen.
export function startSprog() {
  document.documentElement.lang = LANG;
  if (!D && !NAVNEAKTIV) return;
  document.title = N(T(document.title));
  node(document.body);
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(node);
      else if (m.type === 'characterData') node(m.target);
      else if (m.type === 'attributes') { const av = m.target.__av || (m.target.__av = {}), v = m.target.getAttribute(m.attributeName); if (av[m.attributeName] === v) continue; const t = v && N(T(v)); if (t && t !== v) m.target.setAttribute(m.attributeName, t); av[m.attributeName] = t || v; }
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  const a = window.alert.bind(window), c = window.confirm.bind(window), p = window.prompt.bind(window);
  window.alert = s => a(T(s)); window.confirm = s => c(T(s)); window.prompt = (s, d) => p(T(s), d);
}
