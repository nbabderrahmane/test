
// ---- 16 more animals (indexes 20-35) ----
const leaf = (x, y, rot, c, rx = 22, ry = 8) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`;
const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const ell = (x, y, rx, ry, c, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
const ci = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const hill = (y, c) => `<path d="M0 ${y}Q80 ${y - 28} 160 ${y - 4}T300 ${y - 10}V300H0Z" fill="${c}"/>`;

// 21 koala
ART.push({ id: 'koala', name: 'Le koala', anim: 'sway',
  bg: `<rect width="300" height="300" fill="#CDEFF2"/>${sun(240, 48, 22)}${cloud(40, 50, .9)}${hill(236, '#9BD6A8')}${rect(236, 70, 26, 230, '#B08A5E', 8)}
<path d="M-10 262Q150 240 310 260" stroke="#8A6A44" stroke-width="16" fill="none" stroke-linecap="round"/>
${leaf(40, 80, -30, '#5FA58C', 30, 9)}${leaf(86, 50, 20, '#7BBFA6', 28, 8)}${leaf(250, 54, -20, '#5FA58C', 30, 9)}${leaf(220, 100, 30, '#7BBFA6', 26, 8)}${leaf(36, 220, 10, '#5FA58C', 24, 8)}${leaf(270, 240, -15, '#7BBFA6', 24, 8)}`,
  an: `${ell(118, 262, 24, 12, '#7F8794')}${ell(182, 262, 24, 12, '#7F8794')}${ell(150, 206, 58, 58, '#9BA3AE')}${ell(150, 216, 36, 40, '#E4E8EE')}
${ell(96, 214, 15, 38, '#9BA3AE', 22)}${ell(204, 214, 15, 38, '#9BA3AE', -22)}
${ci(92, 92, 31, '#9BA3AE')}${ci(208, 92, 31, '#9BA3AE')}${ci(92, 94, 18, '#F2C7CF')}${ci(208, 94, 18, '#F2C7CF')}${ci(150, 122, 54, '#9BA3AE')}
${ci(128, 112, 6.5, K)}${ci(172, 112, 6.5, K)}${ci(130, 110, 2, '#fff')}${ci(174, 110, 2, '#fff')}
${ell(150, 134, 16, 21, '#2A2A36')}${ell(145, 126, 4, 3, '#6A6A78')}${ln('M150 156q-10 8-18 2M150 156q10 8 18 2', 3)}${cheek(112, 138, 8)}${cheek(188, 138, 8)}` });

// 22 panda
ART.push({ id: 'panda', name: 'Le panda', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#D5EFC4"/><rect y="200" width="300" height="100" fill="#A9D98A"/>
${[28, 66, 238, 274].map((x, i) => `${rect(x - 7, 0, 14, 260 + (i % 2) * 20, '#6FBF5A', 5)}<path d="M${x - 7} 60h14M${x - 7} 130h14M${x - 7} 200h14" stroke="#4E9A44" stroke-width="3"/>`).join('')}
${leaf(48, 90, -30, '#4E9A44', 20, 6)}${leaf(256, 110, 30, '#4E9A44', 20, 6)}${leaf(86, 170, 20, '#4E9A44', 18, 6)}${tuft(150, 290, '#7FC066')}${flower(120, 262, '#FF8FB1', 7)}`,
  an: `${ell(112, 266, 27, 18, '#2D2D3A')}${ell(188, 266, 27, 18, '#2D2D3A')}${ell(150, 208, 62, 62, '#FAFAFA')}
<path d="M204 270L232 150" stroke="#6FBF5A" stroke-width="12" stroke-linecap="round"/>${leaf(236, 150, -30, '#4E9A44', 16, 6)}
${ell(90, 204, 18, 40, '#2D2D3A', 14)}${ell(212, 206, 18, 40, '#2D2D3A', -14)}
${ci(104, 68, 21, '#2D2D3A')}${ci(196, 68, 21, '#2D2D3A')}${ci(150, 116, 54, '#FAFAFA')}
${ell(125, 112, 15, 21, '#2D2D3A', 24)}${ell(175, 112, 15, 21, '#2D2D3A', -24)}${ci(127, 110, 6, '#fff')}${ci(173, 110, 6, '#fff')}${ci(128, 111, 3.2, K)}${ci(172, 111, 3.2, K)}
${ell(150, 134, 11, 8, '#2D2D3A')}${ln('M150 142v6M150 148q-10 8-18 0M150 148q10 8 18 0', 3)}${cheek(104, 140, 8)}${cheek(196, 140, 8)}` });

// 23 tigre
ART.push({ id: 'tigre', name: 'Le tigre', anim: 'sway',
  bg: `<rect width="300" height="300" fill="#BFE8A0"/><path d="M-10 40Q50 0 80 70Q30 90-10 40Z" fill="#4FA860"/><path d="M310 30Q250 0 220 70Q270 90 310 30Z" fill="#4FA860"/><path d="M-10 160Q40 130 70 190Q20 200-10 160Z" fill="#3E9552"/><path d="M310 150Q260 120 232 190Q280 200 310 150Z" fill="#3E9552"/>
<rect y="238" width="300" height="62" fill="#8FCF72"/>${flower(34, 256, '#FF8FB1', 8)}${flower(268, 262, '#FFD84D', 8)}${tuft(150, 292, '#6FB04A')}`,
  an: `${ell(150, 270, 84, 52, '#F59B2D')}<g stroke="#2A2438" stroke-width="7" stroke-linecap="round"><path d="M96 244l14 12M80 270l20 6M204 244l-14 12M220 270l-20 6"/></g>
${ci(86, 92, 25, '#F59B2D')}${ci(214, 92, 25, '#F59B2D')}${ci(86, 94, 12, '#FFE9C8')}${ci(214, 94, 12, '#FFE9C8')}${ell(150, 150, 80, 68, '#F59B2D')}
${ell(90, 172, 30, 24, '#FFF4E0', 10)}${ell(210, 172, 30, 24, '#FFF4E0', -10)}${ell(150, 184, 40, 31, '#FFF4E0')}
<g stroke="#2A2438" stroke-width="6.5" stroke-linecap="round" fill="none"><path d="M150 84v36M126 90l6 28M174 90l-6 28M74 136l24 6M72 156l24 4M226 136l-24 6M228 156l-24 4"/></g>
<path d="M136 168h28q-2 14-14 16q-12-2-14-16z" fill="#E8716B" stroke="#E8716B" stroke-width="3" stroke-linejoin="round"/>${ln('M150 184v8M150 192q-10 10-22 2M150 192q10 10 22 2', 3.5)}
${eye(118, 140, 9.5, 1, 1.5)}${eye(182, 140, 9.5, -1, 1.5)}${cheek(100, 176, 7)}${cheek(200, 176, 7)}` });

// 24 kangourou
ART.push({ id: 'kangourou', name: 'Le kangourou', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#FFE0B8"/>${sun(60, 56, 26, '#FF9F43')}${cloud(190, 48, .8, '#FFF3E4')}${hill(214, '#F0A870')}<path d="M0 262Q100 236 200 258T300 250V300H0Z" fill="#E58E58"/>
<path d="M240 230l14-40l12 40z" fill="#B96B45"/><path d="M258 232l10-26l10 26z" fill="#A25A38"/>${ell(30, 276, 20, 10, '#B96B45')}${tuft(128, 292, '#B8A04A')}${tuft(240, 280, '#B8A04A')}`,
  an: `<path d="M96 236Q50 250 22 278Q58 276 108 262Z" fill="#B87A48"/>
${ell(124, 238, 38, 30, '#C98A55')}<path d="M110 262q30 20 80 12q10-6-6-14q-50 4-74-6z" fill="#B87A48"/>
${ell(140, 178, 48, 70, '#C98A55', 14)}${ell(152, 190, 28, 44, '#F0D2A8', 14)}<path d="M138 200q16 16 36 2" stroke="#B87A48" stroke-width="5" fill="none" stroke-linecap="round"/>
${ci(162, 186, 14, '#C98A55')}${ell(158, 172, 5, 11, '#C98A55', -20)}${ell(172, 174, 5, 11, '#C98A55', 20)}${ci(164, 188, 3, K)}${ci(174, 188, 3, K)}
${ell(176, 124, 24, 30, '#C98A55', 24)}${ell(198, 140, 16, 12, '#D9A06F', 24)}${ell(160, 84, 7, 26, '#C98A55', -14)}${ell(184, 84, 7, 26, '#C98A55', 14)}${ell(160, 86, 3, 16, '#F2C7CF', -14)}${ell(184, 86, 3, 16, '#F2C7CF', 14)}
${ell(206, 142, 6, 4.5, K, 24)}${eye(178, 114, 7, 1.5, 1)}${ln('M190 152q8 4 16-3', 3)}${cheek(176, 134, 6)}
${ell(184, 200, 8, 20, '#B87A48', 30)}` });

// 25 écureuil
ART.push({ id: 'ecureuil', name: "L'écureuil", anim: 'hop',
  bg: `<rect width="300" height="300" fill="#CFEDB6"/>${rect(-6, 0, 40, 300, '#7C4F25')}${rect(268, 0, 38, 300, '#8B5A2B')}${ci(28, 40, 34, '#3E9552')}${ci(280, 70, 30, '#4FA860')}${ci(262, 130, 22, '#3E9552')}
<path d="M26 250Q150 228 280 250" stroke="#8A5A33" stroke-width="16" fill="none" stroke-linecap="round"/>${hill(300, '#9BD27A')}
${ell(70, 276, 12, 8, '#A56A2B')}${ci(72, 270, 8, '#C98A55')}${tuft(240, 292, '#6FB04A')}${leaf(120, 282, 20, '#E8742C', 10, 6)}${leaf(210, 288, -30, '#F2993A', 10, 6)}`,
  an: `${ell(78, 168, 36, 84, '#B5662B', -18)}${ell(78, 168, 20, 62, '#E2A15F', -18)}${ell(78, 100, 24, 24, '#B5662B')}
${ell(130, 258, 20, 9, '#9A5522')}${ell(186, 258, 20, 9, '#9A5522')}${ell(150, 206, 46, 56, '#C97B3A')}${ell(158, 218, 28, 38, '#F3D9B0')}
${ci(160, 128, 40, '#C97B3A')}<path d="M130 100L128 62L152 90Z" fill="#C97B3A"/><path d="M186 98L192 60L170 88Z" fill="#C97B3A"/><path d="M130 94l-2-22l16 16z" fill="#F2C7CF"/><path d="M184 92l6-22l-14 16z" fill="#F2C7CF"/>
${ell(170, 146, 24, 18, '#F3D9B0')}${eye(146, 124, 8, 1.5, 1)}${eye(178, 124, 8, -1, 1)}${ell(168, 140, 8, 6, K)}${ln('M168 146q-8 8-14 3M168 146q8 8 14 3', 2.5)}${cheek(138, 142, 6)}${cheek(198, 142, 6)}
${ell(160, 196, 16, 22, '#B5662B', 0)}${ell(158, 200, 14, 17, '#8A5A33')}<path d="M144 190a16 10 0 0 1 32 0z" fill="#6A4220"/><circle cx="158" cy="180" r="3" fill="#6A4220"/>` });

// 26 grenouille
ART.push({ id: 'grenouille', name: 'La grenouille', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#D5E4F7"/><g stroke="#8FB4DE" stroke-width="3" stroke-linecap="round"><path d="M40 20l-6 18M90 40l-6 18M150 14l-6 18M210 34l-6 18M262 18l-6 18M60 90l-6 18M240 96l-6 18M20 140l-6 18"/></g>${cloud(60, 60, 1, '#B9C8DC')}${cloud(220, 70, .9, '#B9C8DC')}
<rect y="170" width="300" height="130" fill="#5BB0C8"/><path d="M0 176q15-8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
<g stroke="#6FA03A" stroke-width="5" stroke-linecap="round"><path d="M24 176V96M278 176V86"/></g>${rect(17, 80, 14, 28, '#8A5A33', 7)}${rect(271, 70, 14, 28, '#8A5A33', 7)}`,
  an: `${ell(150, 250, 100, 22, '#4FA860')}<path d="M150 250L150 232" stroke="#3E9552" stroke-width="4"/>
${ell(84, 226, 24, 14, '#6CC24A', 20)}${ell(216, 226, 24, 14, '#6CC24A', -20)}${ell(150, 196, 66, 52, '#6CC24A')}${ell(150, 216, 44, 30, '#D6F0A0')}
${ell(104, 236, 28, 11, '#6CC24A')}${ell(196, 236, 28, 11, '#6CC24A')}${ell(120, 236, 8, 4, '#59A83A')}
${ci(112, 120, 27, '#6CC24A')}${ci(188, 120, 27, '#6CC24A')}${ell(150, 150, 62, 40, '#6CC24A')}
${eye(112, 116, 17, 1, 2)}${eye(188, 116, 17, -1, 2)}
${ln('M104 162Q150 196 196 162', 4.5)}${cheek(100, 168, 9)}${cheek(200, 168, 9)}<g fill="#3E9552"><circle cx="146" cy="146" r="2.4"/><circle cx="154" cy="146" r="2.4"/></g>
${flower(236, 232, '#FF8FB1', 8, '#4FA860')}` });

// 27 abeille
{
  let hex = '';
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = 30 + c * 60 + (r % 2) * 30, y = 20 + r * 52; hex += `<path d="M${x} ${y - 28}l24 14v28l-24 14l-24-14v-28z" fill="${(r + c) % 2 ? '#FFD56A' : '#FFE08A'}" stroke="#F2B63C" stroke-width="3"/>`; }
  ART.push({ id: 'abeille', name: "L'abeille", anim: 'fly',
    bg: `<rect width="300" height="300" fill="#FFE9A8"/>${hex}${flower(34, 250, '#FF8FB1', 11)}${flower(266, 246, '#fff', 11)}`,
    an: `<g stroke="#4A3A5A" stroke-width="4" fill="none" stroke-linecap="round"><path d="M136 100q-12-28-30-30M164 100q12-28 30-30"/></g>${ci(105, 70, 5, '#4A3A5A')}${ci(195, 70, 5, '#4A3A5A')}
${ell(104, 150, 46, 26, '#D9F0FF', -30)}${ell(196, 150, 46, 26, '#D9F0FF', 30)}${ell(104, 150, 46, 26, 'none', -30)}
<g stroke="#9FCBEA" stroke-width="3" fill="none"><ellipse cx="104" cy="150" rx="46" ry="26" transform="rotate(-30 104 150)"/><ellipse cx="196" cy="150" rx="46" ry="26" transform="rotate(30 196 150)"/></g>
<clipPath id="bee"><ellipse cx="150" cy="196" rx="56" ry="68"/></clipPath>${ell(150, 196, 56, 68, '#FFC93C')}<g clip-path="url(#bee)" fill="#2A2438"><rect x="80" y="180" width="140" height="18"/><rect x="80" y="220" width="140" height="18"/><rect x="80" y="256" width="140" height="18"/></g>
<path d="M150 262v22" stroke="#2A2438" stroke-width="7" stroke-linecap="round"/>${ci(150, 120, 38, '#FFC93C')}${eye(133, 116, 11, 1, 1.5)}${eye(167, 116, 11, -1, 1.5)}${ln('M134 138q16 12 32 0', 3.5)}${cheek(122, 134, 6)}${cheek(178, 134, 6)}` });
}

// 28 coccinelle
ART.push({ id: 'coccinelle', name: 'La coccinelle', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#DFF3C8"/><g fill="#A5D87A"><path d="M0 300V230l14 30l10-40l14 40l10-48l14 48l10-30V300Z"/><path d="M200 300l10-50l12 30l12-60l12 60l12-40l12 60V300Z"/></g>${ci(260, 50, 22, '#FFD84D')}${ci(260, 50, 12, '#FFEA8A')}${flower(40, 70, '#FF8FB1', 9)}`,
  an: `<path d="M20 252Q150 130 280 252Q150 292 20 252Z" fill="#4FA860"/><path d="M40 252Q150 200 260 252" stroke="#3E9552" stroke-width="4" fill="none"/>${ci(70, 240, 5, '#CFF0F5')}${ci(228, 244, 5, '#CFF0F5')}
<g stroke="#2A2438" stroke-width="6" stroke-linecap="round"><path d="M92 222l-24 -4M96 186l-28 -12M210 222l24 -4M206 186l28 -12"/></g>
<path d="M120 90q-10-30-30-34M180 90q10-30 30-34" stroke="#2A2438" stroke-width="5" fill="none" stroke-linecap="round"/>
<clipPath id="lady"><circle cx="150" cy="178" r="76"/></clipPath>${ci(150, 178, 76, '#E5383B')}
<g clip-path="url(#lady)" fill="#2A2438"><path d="M146 90h8v180h-8z"/><circle cx="108" cy="150" r="13"/><circle cx="192" cy="150" r="13"/><circle cx="100" cy="206" r="12"/><circle cx="200" cy="206" r="12"/><circle cx="124" cy="244" r="10"/><circle cx="176" cy="244" r="10"/><path d="M60 70a90 90 0 0 1 180 0v36a96 96 0 0 0-180 0z"/></g>
<path d="M106 112a50 44 0 0 1 88 0q-44 20-88 0z" fill="#2A2438"/>${ci(130, 112, 11, '#fff')}${ci(170, 112, 11, '#fff')}${ci(132, 114, 5, K)}${ci(168, 114, 5, K)}${ln('M138 130q12 8 24 0', 3, '#fff')}` });

// 29 escargot
ART.push({ id: 'escargot', name: "L'escargot", anim: 'sway',
  bg: `<rect width="300" height="300" fill="#CFEFFF"/>${sun(46, 46, 20)}${cloud(150, 40, .8)}${hill(210, '#9BD27A')}<rect y="250" width="300" height="50" fill="#7DC163"/>
<path d="M250 250V190" stroke="#E8D8C4" stroke-width="12" stroke-linecap="round"/><path d="M228 192a28 20 0 0 1 56 0z" fill="#E5383B"/><circle cx="242" cy="182" r="3.5" fill="#fff"/><circle cx="262" cy="178" r="3.5" fill="#fff"/><circle cx="272" cy="188" r="3" fill="#fff"/>
${leaf(40, 262, -10, '#4FA860', 30, 12)}${ci(40, 254, 3, '#CFF0F5')}${flower(120, 236, '#FF8FB1', 8)}`,
  an: `<path d="M44 266Q20 262 20 250Q30 244 60 246L230 252Q276 252 268 224Q262 190 250 170" fill="none"/>
<path d="M30 268H236q36 0 36-30q0-24-14-44l-18 6q10 16 8 30q-2 14-18 14H60q-30 0-30 24z" fill="#E8C98A"/>
<path d="M246 196l-12-52M262 192l8-54" stroke="#E8C98A" stroke-width="9" stroke-linecap="round"/>${ci(233, 142, 9, '#E8C98A')}${ci(271, 136, 9, '#E8C98A')}${eye(233, 141, 6, 1, 1)}${eye(271, 135, 6, -1, 1)}
${ln('M246 214q10 8 20 0', 3)}${cheek(238, 206, 6)}${ci(120, 188, 66, '#E58E3C')}${ci(120, 188, 50, '#F2B35E')}${ci(120, 188, 34, '#E58E3C')}${ci(120, 188, 18, '#F2B35E')}
<path d="M120 188m-6 0a6 6 0 1 1 6 6" stroke="#B5651D" stroke-width="4" fill="none"/><path d="M60 150q50-60 110-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>` });

// 30 vache
ART.push({ id: 'vache', name: 'La vache', anim: 'sway',
  bg: `<rect width="300" height="300" fill="#C9ECFF"/>${sun(250, 44, 22)}${cloud(40, 56, 1)}${cloud(140, 90, .6)}${hill(200, '#9BD27A')}${hill(260, '#7DC163')}${flower(40, 232, '#FFD84D', 7)}${flower(262, 250, '#fff', 7)}${flower(24, 270, '#FF8FB1', 7)}${flower(280, 222, '#FFD84D', 7)}`,
  an: `${rect(86, 262, 20, 38, '#FAFAFA', 8)}${rect(194, 262, 20, 38, '#FAFAFA', 8)}${rect(86, 284, 20, 16, '#2A2438', 6)}${rect(194, 284, 20, 16, '#2A2438', 6)}
${rect(114, 160, 72, 60, '#FAFAFA', 22)}${ell(150, 232, 104, 54, '#FAFAFA')}${ell(100, 220, 24, 20, '#2A2438', 20)}${ell(206, 244, 22, 16, '#2A2438', -10)}${ell(160, 206, 14, 10, '#2A2438', 8)}<path d="M250 214q30 6 28 40" stroke="#2A2438" stroke-width="7" fill="none" stroke-linecap="round"/>${ell(278, 258, 6, 12, '#2A2438')}
<g transform="translate(37.5 8.5) scale(.75)">
<path d="M88 76q-12-26 4-34q4 12 16 20z" fill="#F6E3BE" stroke="#E0C890" stroke-width="2"/><path d="M212 76q12-26-4-34q-4 12-16 20z" fill="#F6E3BE" stroke="#E0C890" stroke-width="2"/>
${ell(70, 106, 30, 17, '#FAFAFA', 22)}${ell(230, 106, 30, 17, '#FAFAFA', -22)}${ell(66, 108, 17, 8, '#F2C7CF', 22)}${ell(234, 108, 17, 8, '#F2C7CF', -22)}
<path d="M96 80C100 52 200 52 204 80L200 150C198 180 102 180 100 150Z" fill="#FAFAFA"/>${ell(116, 80, 22, 18, '#2A2438', -20)}${ell(150, 168, 54, 40, '#F5B5C0')}
${ell(130, 166, 7, 9, '#C9707F')}${ell(170, 166, 7, 9, '#C9707F')}${ln('M120 190Q150 206 180 190', 3.5, '#C9707F')}
${eye(122, 112, 9.5, 1, 1.5)}${eye(178, 112, 9.5, -1, 1.5)}${cheek(104, 140, 7)}${cheek(196, 140, 7)}
<path d="M108 204q42 18 84 0" stroke="#E5383B" stroke-width="11" fill="none" stroke-linecap="round"/>${ci(150, 224, 10, '#FFD84D')}${ci(150, 224, 4, '#C9A22E')}</g>` });

// 31 mouton
{
  let wool = '';
  [[100, 190], [150, 176], [200, 190], [84, 230], [130, 232], [176, 232], [220, 228], [110, 150], [190, 150], [150, 140], [70, 190], [232, 190]].forEach(([x, y]) => { wool += ci(x, y, 36, '#FFF7EA'); });
  ART.push({ id: 'mouton', name: 'Le mouton', anim: 'sway',
    bg: `<rect width="300" height="300" fill="#BFE3FA"/><path d="M-10 190L60 80l50 70l40-50l60 90l60-70l50 80V300H-10Z" fill="#9FB6CF"/><path d="M60 80l14 22l-24 8zM150 100l10 14l-20 6zM250 108l12 20l-26 4z" fill="#fff"/>${cloud(40, 40, .8)}${cloud(200, 34, .9)}
<rect y="214" width="300" height="86" fill="#8FCF72"/>${rect(10, 230, 6, 52, '#fff', 2)}${rect(50, 230, 6, 52, '#fff', 2)}${rect(8, 240, 60, 6, '#fff', 2)}${rect(8, 260, 60, 6, '#fff', 2)}${flower(256, 250, '#FFD84D', 8)}${tuft(200, 292, '#6FB04A')}`,
    an: `${rect(108, 246, 16, 40, '#3A3A46', 7)}${rect(176, 246, 16, 40, '#3A3A46', 7)}<g stroke="#E8DCC4" stroke-width="2">${wool}</g>${wool}
${ell(88, 118, 28, 14, '#3A3A46', 25)}${ell(212, 118, 28, 14, '#3A3A46', -25)}${ell(150, 128, 38, 48, '#3A3A46')}${ci(150, 92, 30, '#FFF7EA')}${ci(130, 90, 18, '#FFF7EA')}${ci(172, 90, 18, '#FFF7EA')}
${eye(136, 126, 8, 1, 1.5)}${eye(164, 126, 8, -1, 1.5)}${ell(150, 146, 7, 5, '#D58A94')}${ln('M150 151v5M150 156q-8 6-14 0M150 156q8 6 14 0', 2.8, '#fff')}${cheek(128, 146, 5)}${cheek(172, 146, 5)}` });
}

// 32 cheval
ART.push({ id: 'cheval', name: 'Le cheval', anim: 'sway',
  bg: `<rect width="300" height="300" fill="#FFE2C2"/><rect y="90" width="300" height="70" fill="#FFC9A0" opacity=".7"/>${sun(70, 150, 40, '#FF9F43')}${hill(214, '#A8D678')}<rect y="236" width="300" height="64" fill="#8FCF72"/>
${rect(0, 190, 300, 8, '#A56A2B', 3)}${rect(0, 214, 300, 8, '#A56A2B', 3)}${rect(24, 176, 12, 70, '#8A5A33', 4)}${rect(140, 176, 12, 70, '#8A5A33', 4)}${rect(270, 176, 12, 70, '#8A5A33', 4)}${tuft(60, 290, '#6FB04A')}${tuft(250, 290, '#6FB04A')}`,
  an: `<path d="M132 58C98 80 62 140 52 300H80C88 220 98 150 122 100Z" fill="#3D2A22"/>
<path d="M76 300C84 224 96 150 124 92L134 56L158 84C196 92 228 122 246 160C264 162 270 196 254 208C236 216 216 206 202 196C186 216 186 256 196 300Z" fill="#B0652E"/>
<path d="M134 56l-6 30l24-4z" fill="#B0652E"/><path d="M134 66l-2 14l12-3z" fill="#F2C7CF"/>
<path d="M140 84C160 96 156 126 142 144C136 120 128 100 140 84Z" fill="#3D2A22"/>
<path d="M238 158C256 170 258 196 246 204C252 190 250 172 238 158Z" fill="#FFF4E8"/>
${ell(252, 190, 7, 5, '#8A4A22', 30)}${ell(251, 188, 3, 2, '#2A2438', 30)}${eye(186, 120, 10, 2, 1)}${ln('M232 204q8 2 14-4', 3)}${cheek(206, 160, 9)}
<path d="M96 300C100 230 120 190 160 180" stroke="#9A5524" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>` });

// 33 chat
ART.push({ id: 'chat', name: 'Le chat', anim: 'sway',
  bg: `<rect width="300" height="300" fill="#FFE3D0"/>${rect(184, 28, 90, 110, '#CFEFFF', 6)}<path d="M184 83h90M229 28v110" stroke="#fff" stroke-width="6"/>${rect(178, 22, 102, 10, '#C98A55', 4)}${sun(250, 60, 10, '#FFD84D')}
<path d="M180 30Q160 80 176 140L196 140Q186 80 196 30Z" fill="#E96A82"/><rect y="236" width="300" height="64" fill="#D9A06F"/><path d="M0 236h300" stroke="#B5762F" stroke-width="5"/>
${ci(60, 266, 22, '#E5383B')}<path d="M44 256q16 14 32 6M42 270q18 -8 36 4M52 248q24 12 22 34" stroke="#FF8FA0" stroke-width="3" fill="none"/><path d="M80 272q50 20 70 8" stroke="#E5383B" stroke-width="3" fill="none"/>`,
  an: `<path d="M214 262C268 262 280 214 250 184" stroke="#8E8E9C" stroke-width="18" fill="none" stroke-linecap="round"/>${ell(112, 270, 22, 12, '#8E8E9C')}${ell(188, 270, 22, 12, '#8E8E9C')}
${ell(150, 208, 56, 66, '#8E8E9C')}${ell(150, 224, 32, 46, '#F4F4F8')}${ell(124, 262, 14, 8, '#F4F4F8')}${ell(176, 262, 14, 8, '#F4F4F8')}
<path d="M96 100L88 40L136 74Z" fill="#8E8E9C"/><path d="M204 100L212 40L164 74Z" fill="#8E8E9C"/><path d="M100 88l-4-30l26 20zM200 88l4-30l-26 20z" fill="#F2C7CF"/>
${ell(150, 120, 62, 52, '#8E8E9C')}<g stroke="#6F6F7C" stroke-width="5" stroke-linecap="round"><path d="M150 70v18M130 74l4 14M170 74l-4 14M92 118l12 2M94 134l12-2M208 118l-12 2M206 134l-12-2"/></g>
${ell(150, 144, 26, 20, '#F4F4F8')}${eye(122, 114, 11, 0, 1)}${eye(178, 114, 11, 0, 1)}<ellipse cx="122" cy="115" rx="3.5" ry="8" fill="${K}"/><ellipse cx="178" cy="115" rx="3.5" ry="8" fill="${K}"/><path d="M143 134h14l-7 8z" fill="#E8716B"/>${ln('M150 142q-8 8-16 2M150 142q8 8 16 2', 3)}
<g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M108 146l-30-6M108 152l-30 6M192 146l30-6M192 152l30 6"/></g>${cheek(104, 140, 7)}${cheek(196, 140, 7)}` });

// 34 chien
ART.push({ id: 'chien', name: 'Le chien', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#BFE8FF"/>${sun(250, 44, 20)}${cloud(50, 50, .9)}<rect y="214" width="300" height="86" fill="#8FCF72"/>
<path d="M24 226V150l40-34l40 34v76z" fill="#C0392B"/><path d="M14 154L64 108l50 46" fill="#8A3A2E" stroke="#8A3A2E" stroke-width="6" stroke-linejoin="round"/><path d="M44 226v-40a20 20 0 0 1 40 0v40z" fill="#4A2A22"/>
${ell(246, 268, 22, 8, '#F6EDDA', 25)}${ci(232, 262, 7, '#F6EDDA')}${ci(262, 274, 7, '#F6EDDA')}${tuft(130, 292, '#6FB04A')}${flower(274, 236, '#FF8FB1', 7)}`,
  an: `${ell(118, 270, 24, 12, '#C98A55')}${ell(182, 270, 24, 12, '#C98A55')}${ell(150, 214, 56, 62, '#D9A066')}${ell(150, 230, 32, 44, '#F6E3C4')}
${ell(76, 126, 22, 46, '#7A4A2A', 14)}${ell(224, 126, 22, 46, '#7A4A2A', -14)}${ell(150, 122, 58, 54, '#D9A066')}
${ell(150, 150, 36, 28, '#F6E3C4')}${ell(150, 104, 14, 30, '#F6E3C4')}${eye(124, 112, 10, 1, 1.5)}${eye(176, 112, 10, -1, 1.5)}${ell(150, 138, 14, 10, '#2A2438')}${ci(146, 135, 3, '#6A6A78')}
${ln('M150 148v8M150 156q-12 10-24 0M150 156q12 10 24 0', 3.5)}<path d="M140 160q10 22 22 0z" fill="#F0707F"/>${cheek(104, 140, 8)}${cheek(196, 140, 8)}
<path d="M104 178q46 20 92 0" stroke="#E5383B" stroke-width="10" fill="none" stroke-linecap="round"/>${ci(150, 192, 8, '#FFD84D')}` });

// 35 lapin
ART.push({ id: 'lapin', name: 'Le lapin', anim: 'hop',
  bg: `<rect width="300" height="300" fill="#D8F0FF"/>${sun(48, 46, 22)}${cloud(150, 40, .8)}${hill(190, '#A8E07A')}<rect y="236" width="300" height="64" fill="#8B6A4A"/>
${[34, 98, 202, 266].map(x => `<path d="M${x - 14} 244q14 22 28 0z" fill="#FF8A3D"/><path d="M${x - 10} 244l-6-14M${x} 244v-18M${x + 10} 244l6-14" stroke="#4FA860" stroke-width="5" stroke-linecap="round"/>`).join('')}`,
  an: `${ell(150, 262, 62, 20, '#E8E4EE')}${ell(150, 206, 54, 62, '#F2EEF6')}${ell(150, 224, 32, 42, '#fff')}${ell(112, 270, 24, 11, '#E8E4EE')}${ell(188, 270, 24, 11, '#E8E4EE')}
${ell(102, 54, 17, 52, '#F2EEF6', -12)}${ell(198, 54, 17, 52, '#F2EEF6', 12)}${ell(102, 56, 8, 38, '#F5B5C5', -12)}${ell(198, 56, 8, 38, '#F5B5C5', 12)}
${ell(150, 124, 56, 50, '#F2EEF6')}${ell(150, 144, 26, 20, '#fff')}${eye(126, 114, 9.5, 1, 1.5)}${eye(174, 114, 9.5, -1, 1.5)}${ell(150, 136, 8, 6, '#F08AA0')}${ln('M150 142v6M150 148q-8 6-14 0M150 148q8 6 14 0', 2.8)}<rect x="144" y="150" width="12" height="13" rx="3" fill="#fff" stroke="#C8C2D4" stroke-width="2"/>${cheek(106, 138, 8)}${cheek(194, 138, 8)}
<g stroke="#C8C2D4" stroke-width="2" stroke-linecap="round"><path d="M112 142l-26-4M112 148l-26 6M188 142l26-4M188 148l26 6"/></g>
<path d="M176 236l24-40" stroke="#4FA860" stroke-width="0"/><path d="M168 220l34-30l12 14l-30 34z" fill="#FF8A3D"/><path d="M204 190l8-14M212 198l16-6" stroke="#4FA860" stroke-width="6" stroke-linecap="round"/>${ell(180, 214, 12, 10, '#F2EEF6')}` });

// 36 autruche
ART.push({ id: 'autruche', name: "L'autruche", anim: 'sway',
  bg: `<rect width="300" height="300" fill="#9FDCFA"/>${sun(250, 52, 24, '#FFD84D')}${cloud(40, 54, 1)}${cloud(150, 30, .6)}${hill(214, '#E3C874')}<rect y="250" width="300" height="50" fill="#D2B05C"/>
${rect(40, 150, 8, 70, '#7C4F25', 3)}<path d="M8 150q32-30 74 0q-20 14-74 0z" fill="#4E8A3C"/>${tuft(250, 270, '#A89236')}${tuft(120, 290, '#A89236')}${tuft(30, 274, '#A89236')}`,
  an: `<path d="M142 214V272M178 214V272" stroke="#F0A8B0" stroke-width="9" stroke-linecap="round"/><path d="M142 272l-12 6M142 272l12 6M178 272l-12 6M178 272l12 6" stroke="#F0A8B0" stroke-width="7" stroke-linecap="round"/>
<path d="M96 176C70 168 56 140 62 112C82 124 100 138 110 158Z" fill="#fff"/><path d="M92 196C60 200 40 180 36 150C60 156 84 168 98 184Z" fill="#F4F4F8"/>
${ell(144, 176, 60, 50, '#2A2438')}<path d="M110 180q40 34 90 -4q-30 -4 -60 -16q-20 6 -30 20z" fill="#fff" opacity=".0"/><path d="M104 168C128 150 168 160 184 186C150 204 120 196 104 168Z" fill="#fff"/>
<path d="M196 160C214 130 200 96 214 62" stroke="#F0A8B0" stroke-width="16" fill="none" stroke-linecap="round"/>${ell(222, 52, 22, 17, '#F0A8B0')}<path d="M238 52l26 4q4 4 0 8l-26 2z" fill="#F4C6A0" stroke="#E8A878" stroke-width="2" stroke-linejoin="round"/>
${eye(222, 46, 8, 1.5, 1)}<path d="M214 38q4-8 10-6M222 36q4-8 12-4" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${cheek(218, 60, 6)}` });
