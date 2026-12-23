// Origo · Teksten på en tegning, vist stort under den på telefonen. Læser selve SVG-filen, så teksten altid passer med tegningen.
// Tekster i samme kasse hører sammen. Løse tekster samles, når de står lige under hinanden.
const HUSK = {};
export function plantekst(url) { return HUSK[url] ||= fetch(url).then(r => r.ok ? r.text() : '').then(laes).catch(() => { delete HUSK[url]; return []; }); }
function laes(kode) {
  const d = new DOMParser().parseFromString(kode, 'image/svg+xml').documentElement; if (d.nodeName !== 'svg') return [];
  const vb = (d.getAttribute('viewBox') || '0 0 800 600').split(/[ ,]+/).map(Number), W = vb[2], H = vb[3];
  const boks = document.createElement('div'); boks.setAttribute('data-no-t', ''); boks.style.cssText = `position:absolute;left:-9999px;top:0;width:${W}px;height:${H}px;visibility:hidden`; boks.setAttribute('aria-hidden', 'true');
  d.setAttribute('width', W); d.setAttribute('height', H); boks.append(document.importNode(d, true)); document.body.append(boks);
  const o = boks.firstChild.getBoundingClientRect(), R = e => { const r = e.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
  const kasser = [...boks.querySelectorAll('rect,ellipse,circle')].map(e => ({ ...R(e), T: [] })).filter(k => k.w > 40 && k.h > 24 && k.w * k.h < W * H * .55);
  const T = [...boks.querySelectorAll('text')].map(e => ({ ...R(e), s: e.textContent.trim().replace(/\s+/g, ' '), z: parseFloat(getComputedStyle(e).fontSize), b: +getComputedStyle(e).fontWeight >= 600 })).filter(t => t.s); boks.remove();
  if (T.length < 3) return [];
  // overskriften står allerede under tegningen
  const top = [...T].sort((a, b) => b.z - a.z || a.y - b.y)[0]; if (top.y < H * .16) T.splice(T.indexOf(top), 1);
  const G = [];
  for (const t of T) {
    const cx = t.x + t.w / 2, cy = t.y + t.h / 2, k = kasser.filter(k => cx > k.x && cx < k.x + k.w && cy > k.y && cy < k.y + k.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (k) { if (!k.T.length) G.push(k); k.T.push(t); } else { t.l = 1; }
  }
  for (const t of T.filter(t => t.l).sort((a, b) => a.y - b.y)) {
    const g = G.find(g => g.los && (u => t.y - (u.y + u.h) < Math.max(t.z, u.z) * .75 && t.y >= u.y && (Math.abs(t.x - u.x) < 14 || Math.abs(t.x + t.w / 2 - u.x - u.w / 2) < 14 || Math.abs(t.x + t.w - u.x - u.w) < 14) && !(t.b && !u.b))(g.T[g.T.length - 1]));
    if (g) g.T.push(t); else G.push({ los: 1, x: t.x, y: t.y, w: t.w, h: t.h, T: [t] });
  }
  for (const g of G) { g.T.sort((a, b) => a.y - b.y || a.x - b.x); g.y0 = g.T[0].y; g.x0 = Math.min(...g.T.map(t => t.x)); }
  // læserækkefølge: række for række, fra venstre mod højre
  G.sort((a, b) => a.y0 - b.y0); const ud = []; let r = [];
  // en række med tre eller flere korte felter er en række i et skema: første felt er navnet
  const ned = () => { r.sort((a, b) => a.x0 - b.x0); if (r.length > 2 && r.every(g => g.T.length < 3 && g.T.reduce((n, t) => n + t.s.length, 0) < 60)) { const c = r.map(g => g.T.map(t => t.s).join(' ')); ud.push({ T: [{ b: true, z: 1, y: 0, s: c[0] }, { b: false, z: 1, y: 9, s: c.slice(1).join(' · ') }] }); } else ud.push(...r); r = []; };
  for (const g of G) { if (r.length && g.y0 - r[0].y0 > Math.max(16, r[0].T[0].z)) ned(); r.push(g); } ned();
  return ud.map(g => { const L = []; for (const t of g.T) { const s = L[L.length - 1]; if (s && s.b === t.b && s.z === t.z && t.y - s.y > 3 && !/^[•·✓✗–\d]/.test(t.s)) { s.s += (/-$/.test(s.s) ? '' : /[a-zæøå0-9)%]$/.test(s.s) && /^[A-ZÆØÅ][a-zæøå]/.test(t.s) && !/(^| )(og|i|på|til|fra|af|med|som|ved|er|for|en|et|den|det|and|in|on|to|from|of|with|the|a|is|by|or|eller|at|via)$/.test(s.s) ? '. ' : ' ') + t.s; s.y = t.y; } else L.push({ ...t }); } return L.map(t => [t.b, t.s]); }).filter(g => !(g.length === 1 && (/^[\d.,%°+−–-]{1,4}$/.test(g[0][1]) || /(tegning|drawing|diagram)[^.]{0,12}: Origo|^(Origo|Tegning|Egen tegning|Drawing)\b/i.test(g[0][1]))));
}
