// Origos egne skematiske tegninger til billedspørgsmål. Alle tegninger er lavet til Origo og må bruges kommercielt.
// Bogstaverne A–E er markører, så de virker på alle sprog. Højre og venstre er patientens.
window.OB = window.OB || {};
(function () {
  const M = (x, y, b) => `<g filter="url(#ogs)"><circle cx="${x}" cy="${y}" r="12" fill="#c8f03c" stroke="#1b1b1b" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#1b1b1b">${b}</text></g>`;
  const G = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const DEFS = `<defs>${G('ogB', '#cfe0f7', '#7fa6d8')}${G('ogR', '#f6c0bd', '#d9706c')}${G('ogK', '#f6ecd0', '#d8c394')}${G('ogL', '#f8d8d6', '#e3a09c')}${G('ogD', '#a9cdf2', '#5f93cf')}${G('ogA', '#e07a76', '#b13e3b')}` +
    `<filter id="ogs" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".28"/></filter>` +
    `<pattern id="ogG" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#f0b8b8" stroke-width=".6"/></pattern></defs>`;
  const S = (w, h, inner, y0 = 0) => `<svg viewBox="0 ${y0} ${w} ${h}" role="img" aria-label="Skematisk tegning med bogstaver" style="width:100%;max-width:${w}px;height:auto;display:block;margin:6px auto 12px">${DEFS}<g stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  const L = '#34343a', sh = 'filter="url(#ogs)"';
  const gl = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".3"/>`;
  const bone = (d, w = 2.5) => `<path d="${d}" fill="url(#ogK)" stroke="${L}" stroke-width="${w}" ${sh}/>`;
  const KNAE_ATLAS = S(320, 384,
      `<image href="img/knae-3d.webp" x="0" y="0" width="320" height="360" preserveAspectRatio="xMidYMid meet"/>` +
      `<text x="160" y="368" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#777">Billede: Origo, ud fra SPL Knee Atlas (Brigham and Women's Hospital)</text><text x="160" y="379" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8" fill="#777">3D Slicer License. Ændret: knogler gjort gennemsigtige.</text>` +
      M(166, 140, 'A') + M(134, 170, 'B') + M(40, 168, 'C') + M(286, 200, 'D') + M(92, 208, 'E'));
  const KNAE_TEGNET = S(280, 270,
      bone('M104 6 H166 Q172 6 172 12 V70 Q172 86 166 86 H104 Q98 86 98 70 V12 Q98 6 104 6Z') +
      bone('M70 100 Q70 72 104 74 Q138 76 138 100 Q138 128 104 128 Q70 128 70 100Z') + bone('M132 100 Q132 76 166 74 Q200 72 200 100 Q200 128 166 128 Q132 128 132 100Z') +
      bone('M62 142 H208 Q214 142 214 148 V152 Q214 158 208 158 H62 Q56 158 56 152 V148 Q56 142 62 142Z') +
      bone('M100 158 H170 Q176 158 176 164 V254 Q176 262 168 262 H102 Q94 262 94 254 V164 Q94 158 100 158Z') +
      bone('M58 164 Q58 160 66 160 H80 Q86 160 86 166 V250 Q86 262 72 262 Q58 262 58 250Z') +
      `<path d="M66 134 Q98 122 128 134 Q122 148 98 150 Q74 148 66 134Z" fill="url(#ogD)" stroke="${L}" stroke-width="2" ${sh}/><path d="M142 134 Q172 122 204 134 Q198 148 172 150 Q148 148 142 134Z" fill="url(#ogD)" stroke="${L}" stroke-width="2" ${sh}/>` +
      `<line x1="128" y1="116" x2="146" y2="140" stroke="#8f2f2d" stroke-width="7" stroke-linecap="round"/><line x1="128" y1="116" x2="146" y2="140" stroke="#d9706c" stroke-width="4"/><line x1="148" y1="116" x2="130" y2="140" stroke="#a8631f" stroke-width="7" stroke-linecap="round"/><line x1="148" y1="116" x2="130" y2="140" stroke="#e8a85c" stroke-width="4"/>` +
      `<line x1="206" y1="104" x2="204" y2="168" stroke="#2f6a2f" stroke-width="9" stroke-linecap="round"/><line x1="206" y1="104" x2="204" y2="168" stroke="#6fba6f" stroke-width="5"/><line x1="72" y1="104" x2="66" y2="166" stroke="#6a2f6a" stroke-width="9" stroke-linecap="round"/><line x1="72" y1="104" x2="66" y2="166" stroke="#b46fb4" stroke-width="5"/>` +
      `<line x1="46" y1="68" x2="127" y2="113" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="234" y1="68" x2="149" y2="113" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>` + M(36, 62, 'A') + M(244, 62, 'B') + M(245, 128, 'C') + M(26, 128, 'D') + M(186, 137, 'E'));
  // Kontakt: sæt BRUG_ATLAS til false for at fjerne knæbilledet fra SPL Knee Atlas (licens ikke endeligt bekræftet).
  // Så bruges Origos egen tegning i stedet, og billedet img/knae-3d.webp bliver ikke vist.
  const BRUG_ATLAS = true;
  OB.FIG = {
    hjerte: S(300, 270,
      `<path d="M250 150 Q285 150 285 100 V50 Q285 18 245 18 H205" fill="none" stroke="#8f2f2d" stroke-width="20"/><path d="M250 150 Q285 150 285 100 V50 Q285 18 245 18 H205" fill="none" stroke="url(#ogA)" stroke-width="15"/>` +
      `<rect x="62" y="10" width="26" height="70" rx="13" fill="url(#ogD)" stroke="${L}" stroke-width="2" ${sh}/>` +
      `<path d="M45 96 Q45 78 65 78 H125 Q142 78 142 96 V132 Q142 148 125 148 H62 Q45 148 45 130Z" fill="url(#ogB)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<path d="M160 96 Q160 78 180 78 H232 Q252 78 252 96 V132 Q252 148 235 148 H175 Q160 148 160 130Z" fill="url(#ogR)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<path d="M45 154 H142 V212 Q142 262 96 262 Q45 252 45 206Z" fill="url(#ogB)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<path d="M160 154 H252 V208 Q252 266 206 268 Q160 258 160 208Z" fill="url(#ogR)" stroke="#6e2220" stroke-width="7" ${sh}/>` +
      gl(78, 100, 22, 8) + gl(190, 100, 22, 8) + gl(75, 175, 20, 9) + gl(185, 175, 20, 9) +
      `<path d="M151 80 V262" stroke="${L}" stroke-width="1.5" stroke-dasharray="4 3" opacity=".6"/>` +
      M(75, 45, 'E') + M(92, 112, 'A') + M(205, 112, 'B') + M(92, 205, 'C') + M(205, 205, 'D') + M(280, 70, 'F')),
    ekg: S(320, 172,
      `<rect x="0" y="-5" width="320" height="172" rx="8" fill="#fff4f4" stroke="#e8b4b4"/><rect x="0" y="-5" width="320" height="172" rx="8" fill="url(#ogG)"/>` +
      `<path d="M10 100 H45 Q60 72 75 100 H95 L103 110 L113 25 L123 130 L131 100 H168 Q200 55 232 100 H310" fill="none" stroke="#1b1b1b" stroke-width="3"/>` +
      M(60, 52, 'A') + M(113, 150, 'B') + M(200, 44, 'C'), -5),
    sarkomer: S(300, 226,
      `<rect x="30" y="20" width="240" height="160" rx="14" fill="#fbeeee" stroke="#e8c4c4"/>` +
      [60, 100, 140].map(y => `<rect x="105" y="${y - 6}" width="90" height="12" rx="6" fill="url(#ogA)"/>` + [112, 124, 176, 188].map(x => `<path d="M${x} ${y - 6} l${x < 150 ? -5 : 5} -6M${x} ${y + 6} l${x < 150 ? -5 : 5} 6" stroke="#b13e3b" stroke-width="2.5" fill="none"/>`).join('')).join('') +
      [40, 80, 120, 160].map(y => `<line x1="40" y1="${y}" x2="140" y2="${y}" stroke="#3f6fb4" stroke-width="4.5"/><line x1="260" y1="${y}" x2="160" y2="${y}" stroke="#3f6fb4" stroke-width="4.5"/>`).join('') +
      `<line x1="40" y1="25" x2="40" y2="175" stroke="${L}" stroke-width="6"/><line x1="260" y1="25" x2="260" y2="175" stroke="${L}" stroke-width="6"/>` +
      `<line x1="150" y1="174" x2="150" y2="140" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>` + M(75, 14, 'A') + M(150, 186, 'D') + M(150, 14, 'B') + M(40, 190, 'C') + `<line x1="150" y1="14" x2="150" y2="54" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>`, -14),
    lunger: S(300, 270,
      `<path d="M28 75 Q8 160 38 235 Q90 255 122 232 L130 95 Q100 40 28 75Z" fill="url(#ogL)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<line x1="20" y1="125" x2="128" y2="125" stroke="${L}" stroke-width="2" stroke-dasharray="6 3"/><line x1="30" y1="190" x2="128" y2="155" stroke="${L}" stroke-width="2" stroke-dasharray="6 3"/>` +
      `<path d="M272 75 Q292 160 262 235 Q215 255 185 225 Q165 190 168 150 L170 95 Q200 40 272 75Z" fill="url(#ogL)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<line x1="270" y1="110" x2="172" y2="205" stroke="${L}" stroke-width="2" stroke-dasharray="6 3"/>` +
      `<path d="M112 150 L80 190 M112 150 L100 205 M188 150 L220 190 M188 150 L200 205" stroke="#c98a86" stroke-width="3" fill="none"/>` +
      `<path d="M150 108 L112 150 M150 108 L188 150" fill="none" stroke="#5f93cf" stroke-width="10"/>` +
      `<rect x="141" y="8" width="18" height="100" rx="8" fill="url(#ogD)" stroke="${L}" stroke-width="2" ${sh}/>` +
      [24, 38, 52, 66, 80, 94].map(y => `<line x1="142" y1="${y}" x2="158" y2="${y}" stroke="${L}" stroke-width="1.2" opacity=".5"/>`).join('') +
      M(70, 100, 'A') + M(230, 100, 'B') + M(150, 40, 'C') + M(70, 160, 'D')),
    ryg: S(300, 220,
      `<path d="M78 20 H152 Q160 20 160 30 V74 Q160 82 152 82 H78 Q70 82 70 74 V30 Q70 20 78 20Z" fill="url(#ogK)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<path d="M72 88 Q115 82 158 88 V110 Q115 116 72 110Z" fill="url(#ogD)" stroke="${L}" stroke-width="2.5" ${sh}/><ellipse cx="115" cy="99" rx="22" ry="6" fill="#fff" opacity=".3"/>` +
      `<path d="M78 116 H152 Q160 116 160 126 V170 Q160 178 152 178 H78 Q70 178 70 170 V126 Q70 116 78 116Z" fill="url(#ogK)" stroke="${L}" stroke-width="2.5" ${sh}/>` +
      `<rect x="178" y="10" width="16" height="190" rx="8" fill="#f5e27a" stroke="${L}" stroke-width="2" opacity=".9"/>` +
      `<rect x="160" y="32" width="18" height="14" fill="#e8d8b0" stroke="${L}" stroke-width="2"/><rect x="160" y="128" width="18" height="14" fill="#e8d8b0" stroke="${L}" stroke-width="2"/>` +
      `<path d="M194 36 L266 60 L262 72 L194 56Z" fill="url(#ogK)" stroke="${L}" stroke-width="2" ${sh}/><path d="M194 132 L266 156 L262 168 L194 152Z" fill="url(#ogK)" stroke="${L}" stroke-width="2" ${sh}/>` +
      M(115, 51, 'A') + M(115, 99, 'B') + M(236, 62, 'C') + M(186, 105, 'D')),
    knae: BRUG_ATLAS ? KNAE_ATLAS : KNAE_TEGNET,
  };
})();
