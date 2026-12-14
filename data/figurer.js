// Origos egne skematiske tegninger til billedspørgsmål. Alle tegninger er lavet til Origo og må bruges kommercielt.
// Bogstaverne A–E er markører, så de virker på alle sprog. Højre og venstre er patientens.
window.OB = window.OB || {};
(function () {
  const M = (x, y, b) => `<g><circle cx="${x}" cy="${y}" r="12" fill="#c8f03c" stroke="#1b1b1b" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#1b1b1b">${b}</text></g>`;
  const S = (w, h, inner, y0 = 0) => `<svg viewBox="0 ${y0} ${w} ${h}" role="img" aria-label="Skematisk tegning med bogstaver" style="width:100%;max-width:${w}px;height:auto;display:block;margin:6px auto 12px"><g stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  const L = '#3a3a3a', F1 = '#e8a0a0', F2 = '#a9c4e8';
  OB.FIG = {
    hjerte: S(300, 270,
      `<path d="M250 150 Q285 150 285 100 V50 Q285 18 245 18 H205" fill="none" stroke="#c86464" stroke-width="16"/>` +
      `<rect x="62" y="14" width="26" height="62" rx="6" fill="${F2}" stroke="${L}" stroke-width="2"/>` +
      `<rect x="45" y="80" width="95" height="65" rx="14" fill="${F2}" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="160" y="80" width="90" height="65" rx="14" fill="${F1}" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="45" y="152" width="95" height="105" rx="18" fill="${F2}" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="160" y="152" width="90" height="105" rx="18" fill="${F1}" stroke="${L}" stroke-width="6"/>` +
      M(75, 45, 'E') + M(92, 112, 'A') + M(205, 112, 'B') + M(92, 205, 'C') + M(205, 205, 'D') + M(280, 70, 'F')),
    ekg: S(320, 172,
      `<path d="M10 100 H45 Q60 72 75 100 H95 L103 110 L113 25 L123 130 L131 100 H168 Q200 55 232 100 H310" fill="none" stroke="${L}" stroke-width="3"/>` +
      M(60, 52, 'A') + M(113, 150, 'B') + M(200, 44, 'C'), -5),
    sarkomer: S(300, 226,
      [60, 100, 140].map(y => `<rect x="105" y="${y - 6}" width="90" height="12" rx="4" fill="#c86464"/>`).join('') +
      [40, 80, 120, 160].map(y => `<line x1="40" y1="${y}" x2="140" y2="${y}" stroke="#4a78b8" stroke-width="4"/><line x1="260" y1="${y}" x2="160" y2="${y}" stroke="#4a78b8" stroke-width="4"/>`).join('') +
      `<line x1="40" y1="25" x2="40" y2="175" stroke="${L}" stroke-width="5"/><line x1="260" y1="25" x2="260" y2="175" stroke="${L}" stroke-width="5"/>` +
      `<line x1="150" y1="174" x2="150" y2="140" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>` + M(75, 14, 'A') + M(150, 186, 'D') + M(150, 14, 'B') + M(40, 190, 'C') + `<line x1="150" y1="14" x2="150" y2="54" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>`, -14),
    lunger: S(300, 270,
      `<path d="M28 75 Q8 160 38 235 Q90 255 122 232 L130 95 Q100 40 28 75Z" fill="#f0c8c8" stroke="${L}" stroke-width="2.5"/>` +
      `<line x1="20" y1="125" x2="128" y2="125" stroke="${L}" stroke-width="2"/><line x1="30" y1="190" x2="128" y2="155" stroke="${L}" stroke-width="2"/>` +
      `<path d="M272 75 Q292 160 262 235 Q215 255 185 225 Q165 190 168 150 L170 95 Q200 40 272 75Z" fill="#f0c8c8" stroke="${L}" stroke-width="2.5"/>` +
      `<line x1="270" y1="110" x2="172" y2="205" stroke="${L}" stroke-width="2"/>` +
      `<rect x="141" y="8" width="18" height="100" rx="8" fill="#a9c4e8" stroke="${L}" stroke-width="2"/>` +
      `<path d="M150 108 L112 150 M150 108 L188 150" fill="none" stroke="#a9c4e8" stroke-width="10"/>` +
      M(70, 100, 'A') + M(230, 100, 'B') + M(150, 40, 'C') + M(70, 160, 'D')),
    ryg: S(300, 220,
      `<rect x="70" y="20" width="90" height="62" rx="12" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="70" y="86" width="90" height="26" rx="10" fill="#8cb8e0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="70" y="116" width="90" height="62" rx="12" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="178" y="10" width="16" height="190" rx="6" fill="#f5e27a" stroke="${L}" stroke-width="2"/>` +
      `<rect x="160" y="32" width="18" height="14" fill="#e8d8b0" stroke="${L}" stroke-width="2"/><rect x="160" y="128" width="18" height="14" fill="#e8d8b0" stroke="${L}" stroke-width="2"/>` +
      `<path d="M194 36 L262 58 L262 70 L194 56Z" fill="#e8d8b0" stroke="${L}" stroke-width="2"/><path d="M194 132 L262 154 L262 166 L194 152Z" fill="#e8d8b0" stroke="${L}" stroke-width="2"/>` +
      M(115, 51, 'A') + M(115, 99, 'B') + M(236, 62, 'C') + M(186, 105, 'D')),
    knae: S(280, 270,
      `<rect x="100" y="6" width="70" height="80" rx="10" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<ellipse cx="105" cy="100" rx="36" ry="26" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/><ellipse cx="165" cy="100" rx="36" ry="26" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="66" y="142" width="138" height="14" rx="5" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="100" y="156" width="70" height="104" rx="8" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<rect x="56" y="162" width="22" height="98" rx="9" fill="#e8d8b0" stroke="${L}" stroke-width="2.5"/>` +
      `<ellipse cx="100" cy="137" rx="28" ry="7" fill="#7aa6d8" stroke="${L}" stroke-width="2"/><ellipse cx="172" cy="137" rx="28" ry="7" fill="#7aa6d8" stroke="${L}" stroke-width="2"/>` +
      `<line x1="128" y1="116" x2="146" y2="138" stroke="#c86464" stroke-width="6"/><line x1="148" y1="116" x2="130" y2="138" stroke="#d98c3c" stroke-width="6"/>` +
      `<line x1="206" y1="104" x2="204" y2="168" stroke="#4a8a4a" stroke-width="7"/><line x1="72" y1="104" x2="66" y2="166" stroke="#8a4a8a" stroke-width="7"/>` +
      `<line x1="46" y1="68" x2="127" y2="113" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="234" y1="68" x2="149" y2="113" stroke="${L}" stroke-width="1.5" stroke-dasharray="3 3"/>` + M(36, 62, 'A') + M(244, 62, 'B') + M(245, 128, 'C') + M(26, 128, 'D') + M(186, 137, 'E')),
  };
})();
