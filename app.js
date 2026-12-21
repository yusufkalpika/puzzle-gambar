(function(){'use strict';
// Gambar-gambar puzzle, digambar langsung dengan kode (orisinal, tanpa file gambar).
// Semua digambar pada kanvas persegi berukuran S x S.
const PZ = (() => {
  const TAU = Math.PI * 2;
  function lin(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(s[0], s[1])); return g; }
  function rad(c, x, y, r0, r1, stops) { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; }
  function circ(c, x, y, r, fill, stroke, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 4; c.strokeStyle = stroke; c.stroke(); } }
  function ell(c, x, y, rx, ry, fill, rot = 0, stroke, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 4; c.strokeStyle = stroke; c.stroke(); } }
  function rr(c, x, y, w, h, r, fill, stroke, lw) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 4; c.strokeStyle = stroke; c.stroke(); }
  }
  function poly(c, pts, fill, stroke, lw) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 4; c.strokeStyle = stroke; c.lineJoin = 'round'; c.stroke(); } }
  function cloud(c, x, y, s, col = '#ffffff') { c.fillStyle = col; c.beginPath(); [[0, 0, 1], [.9, -.35, .85], [1.8, 0, .9], [.9, .25, .9]].forEach(([dx, dy, r]) => { c.moveTo(x + dx * s + r * s, y + dy * s); c.arc(x + dx * s, y + dy * s, r * s, 0, TAU); }); c.fill(); }
  function sun(c, x, y, r, face = true) {
    c.save(); c.translate(x, y);
    c.fillStyle = '#ffd23f';
    for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(r * 1.05, -r * .16); c.lineTo(r * 1.5, 0); c.lineTo(r * 1.05, r * .16); c.fill(); }
    circ(c, 0, 0, r, rad(c, -r * .3, -r * .3, 2, r, [[0, '#fff27a'], [1, '#ffc727']]));
    if (face) {
      circ(c, -r * .33, -r * .12, r * .09, '#5a3a00'); circ(c, r * .33, -r * .12, r * .09, '#5a3a00');
      c.beginPath(); c.arc(0, r * .08, r * .38, .15 * Math.PI, .85 * Math.PI); c.lineWidth = r * .08; c.lineCap = 'round'; c.strokeStyle = '#5a3a00'; c.stroke();
      circ(c, -r * .55, r * .2, r * .12, 'rgba(255,120,90,.5)'); circ(c, r * .55, r * .2, r * .12, 'rgba(255,120,90,.5)');
    }
    c.restore();
  }
  function flower(c, x, y, r, petal = '#ff6fa8', mid = '#ffd23f', stem = true) {
    if (stem) { c.strokeStyle = '#3aa655'; c.lineWidth = r * .35; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + r * 3.2); c.stroke(); ell(c, x + r * .7, y + r * 2.2, r * .7, r * .3, '#4cc26a', -.5); }
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; circ(c, x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, r * .55, petal); }
    circ(c, x, y, r * .45, mid);
  }
  function eye(c, x, y, r) { circ(c, x, y, r, '#1d1d2b'); circ(c, x + r * .35, y - r * .35, r * .35, '#fff'); }
  function smile(c, x, y, r, col = '#1d1d2b', lw) { c.beginPath(); c.arc(x, y, r, .15 * Math.PI, .85 * Math.PI); c.lineWidth = lw || r * .25; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(); }
  function hills(c, S, y, cols) { cols.forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, S); for (let x = 0; x <= S; x += 8) c.lineTo(x, y + i * 40 + Math.sin(x / S * TAU * (1 + i * .5) + i * 2) * 30); c.lineTo(S, S); c.fill(); }); }
  function stars(c, S, n, seed, col = '#fff') { let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) circ(c, rnd() * S, rnd() * S, 1.5 + rnd() * 3.5, col); }
  function star5(c, x, y, r, fill, rot = 0) { const p = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2]); } poly(c, p, fill); }

  // ---------- 1. Kucing ----------
  function kucing(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#ffe3ef'], [1, '#ffc6dc']]); c.fillRect(0, 0, S, S);
    for (let y = 30; y < S; y += 90) for (let x = (y / 90 % 2) * 45 + 30; x < S; x += 90) circ(c, x, y, 10, 'rgba(255,255,255,.55)');
    // lantai
    c.fillStyle = '#ffb0cb'; c.fillRect(0, S * .82, S, S * .18);
    // bola benang
    circ(c, S * .16, S * .82, S * .1, '#5b8def'); c.strokeStyle = '#3a6bd1'; c.lineWidth = 5;
    for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(S * .16, S * .82, S * .1, S * .03 + Math.abs(i) * 6, .6 + i * .3, 0, TAU); c.stroke(); }
    c.beginPath(); c.moveTo(S * .25, S * .87); c.bezierCurveTo(S * .33, S * .95, S * .4, S * .86, S * .46, S * .9); c.stroke();
    // ekor
    c.strokeStyle = '#f39a2e'; c.lineWidth = S * .055; c.lineCap = 'round'; c.beginPath(); c.moveTo(S * .68, S * .8); c.bezierCurveTo(S * .9, S * .82, S * .92, S * .6, S * .82, S * .52); c.stroke();
    // badan
    ell(c, S * .5, S * .72, S * .22, S * .17, '#f7a53b'); ell(c, S * .5, S * .75, S * .12, S * .11, '#fff3e0');
    ell(c, S * .4, S * .86, S * .07, S * .045, '#f7a53b'); ell(c, S * .6, S * .86, S * .07, S * .045, '#f7a53b');
    // telinga
    poly(c, [[S * .26, S * .3], [S * .3, S * .06], [S * .45, S * .22]], '#f7a53b'); poly(c, [[S * .3, S * .26], [S * .315, S * .12], [S * .4, S * .22]], '#ff9ec2');
    poly(c, [[S * .74, S * .3], [S * .7, S * .06], [S * .55, S * .22]], '#f7a53b'); poly(c, [[S * .7, S * .26], [S * .685, S * .12], [S * .6, S * .22]], '#ff9ec2');
    // kepala
    ell(c, S * .5, S * .38, S * .27, S * .23, '#f7a53b');
    c.fillStyle = '#e07f17'; [[-.06, .3], [0, .28], [.06, .3]].forEach(([dx]) => { rr(c, S * (.49 + dx), S * .16, S * .025, S * .08, 6, '#e07f17'); });
    ell(c, S * .5, S * .47, S * .14, S * .1, '#fff3e0');
    eye(c, S * .39, S * .36, S * .045); eye(c, S * .61, S * .36, S * .045);
    poly(c, [[S * .47, S * .43], [S * .53, S * .43], [S * .5, S * .465]], '#ff6f9a');
    c.strokeStyle = '#7a3c12'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(S * .5, S * .465); c.quadraticCurveTo(S * .47, S * .5, S * .44, S * .485); c.moveTo(S * .5, S * .465); c.quadraticCurveTo(S * .53, S * .5, S * .56, S * .485); c.stroke();
    c.lineWidth = 3; c.strokeStyle = '#7a3c12';
    [[-1, -.02], [-1, .02], [1, -.02], [1, .02]].forEach(([d, dy]) => { c.beginPath(); c.moveTo(S * (.5 + d * .09), S * (.46 + dy)); c.lineTo(S * (.5 + d * .24), S * (.44 + dy * 2.5)); c.stroke(); });
    circ(c, S * .33, S * .44, S * .035, 'rgba(255,110,140,.45)'); circ(c, S * .67, S * .44, S * .035, 'rgba(255,110,140,.45)');
    // pita leher
    poly(c, [[S * .5, S * .58], [S * .42, S * .54], [S * .42, S * .62]], '#e8305f'); poly(c, [[S * .5, S * .58], [S * .58, S * .54], [S * .58, S * .62]], '#e8305f'); circ(c, S * .5, S * .58, S * .025, '#ff5c84');
    flower(c, S * .88, S * .12, S * .05, '#ffd23f', '#ff7a45', false); flower(c, S * .1, S * .14, S * .045, '#8fd3ff', '#ffd23f', false);
    star5(c, S * .86, S * .38, S * .035, '#fff');
  }

  // ---------- 2. Mobil ----------
  function mobil(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S * .6, [[0, '#6cc6ff'], [1, '#c9ecff']]); c.fillRect(0, 0, S, S);
    sun(c, S * .15, S * .15, S * .08); cloud(c, S * .52, S * .14, S * .05); cloud(c, S * .8, S * .26, S * .04);
    hills(c, S, S * .45, ['#8fdc7a', '#5cc265']);
    // pohon
    rr(c, S * .84, S * .36, S * .035, S * .2, 6, '#8a5a2b'); circ(c, S * .86, S * .33, S * .09, '#2f9e4f'); circ(c, S * .82, S * .38, S * .06, '#3cb25c');
    // jalan
    c.fillStyle = '#5c6270'; c.fillRect(0, S * .66, S, S * .34); c.fillStyle = '#4a4f5b'; c.fillRect(0, S * .66, S, S * .03);
    c.fillStyle = '#fff'; for (let x = 10; x < S; x += 120) rr(c, x, S * .89, 70, 14, 7, '#fff');
    // mobil
    const y = S * .5;
    rr(c, S * .2, y + S * .05, S * .62, S * .17, S * .06, '#e8323c');
    c.beginPath(); c.moveTo(S * .32, y + S * .06); c.lineTo(S * .4, y - S * .1); c.lineTo(S * .62, y - S * .1); c.lineTo(S * .72, y + S * .06); c.closePath(); c.fillStyle = '#e8323c'; c.fill();
    poly(c, [[S * .36, y + S * .05], [S * .42, y - S * .07], [S * .5, y - S * .07], [S * .5, y + S * .05]], '#bfe8ff');
    poly(c, [[S * .53, y + S * .05], [S * .53, y - S * .07], [S * .61, y - S * .07], [S * .68, y + S * .05]], '#bfe8ff');
    rr(c, S * .2, y + S * .14, S * .62, S * .03, 6, '#b81e28');
    ell(c, S * .8, y + S * .09, S * .02, S * .025, '#ffe066'); rr(c, S * .2, y + S * .08, S * .025, S * .03, 5, '#ff9a3c');
    rr(c, S * .5, y + S * .1, S * .05, S * .012, 4, '#8a1219');
    [S * .33, S * .69].forEach(x => { circ(c, x, y + S * .22, S * .075, '#222'); circ(c, x, y + S * .22, S * .035, '#c8ccd6'); circ(c, x, y + S * .22, S * .012, '#777'); });
    // asap knalpot
    circ(c, S * .14, y + S * .17, S * .025, 'rgba(255,255,255,.8)'); circ(c, S * .09, y + S * .15, S * .018, 'rgba(255,255,255,.6)');
    flower(c, S * .1, S * .55, S * .03, '#ff6fa8'); flower(c, S * .93, S * .56, S * .025, '#ffd23f', '#ff7a45');
  }

  // ---------- 3. Rumah ----------
  function rumah(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#8ad4ff'], [.7, '#d8f2ff']]); c.fillRect(0, 0, S, S);
    // pelangi
    ['#ff5b5b', '#ffa23a', '#ffe14d', '#5fd36a', '#4aa8ff', '#9b6bff'].forEach((col, i) => { c.beginPath(); c.arc(S * .2, S * .55, S * (.42 - i * .035), Math.PI, 1.5 * Math.PI + .25); c.lineWidth = S * .035; c.strokeStyle = col; c.stroke(); });
    sun(c, S * .84, S * .14, S * .075); cloud(c, S * .05, S * .5, S * .045); cloud(c, S * .55, S * .1, S * .04);
    c.fillStyle = '#7dd36b'; c.fillRect(0, S * .72, S, S * .28); c.fillStyle = '#6bc25a'; for (let x = 0; x < S; x += 30) poly(c, [[x, S * .73], [x + 8, S * .7], [x + 15, S * .73]], '#6bc25a');
    // jalan setapak
    poly(c, [[S * .44, S * .8], [S * .56, S * .8], [S * .66, S], [S * .34, S]], '#f2d6a2');
    // rumah
    rr(c, S * .26, S * .44, S * .48, S * .37, 8, '#ffd166'); c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(S * .26, S * .44, S * .48, S * .04);
    rr(c, S * .6, S * .18, S * .07, S * .14, 4, '#b5523b');
    poly(c, [[S * .2, S * .46], [S * .5, S * .2], [S * .8, S * .46]], '#e8494a'); poly(c, [[S * .2, S * .46], [S * .5, S * .2], [S * .8, S * .46]], null, '#b8312f', 8);
    circ(c, S * .5, S * .36, S * .045, '#bfe8ff', '#fff', 6);
    rr(c, S * .44, S * .6, S * .12, S * .21, 10, '#9c5b2e'); circ(c, S * .53, S * .71, S * .012, '#ffd166');
    [S * .3, S * .6].forEach(x => { rr(c, x, S * .54, S * .1, S * .1, 6, '#bfe8ff', '#fff', 6); c.fillStyle = '#fff'; c.fillRect(x + S * .047, S * .54, S * .006, S * .1); c.fillRect(x, S * .587, S * .1, S * .006); });
    // pohon
    rr(c, S * .085, S * .55, S * .04, S * .22, 6, '#8a5a2b'); circ(c, S * .105, S * .5, S * .09, '#2f9e4f'); circ(c, S * .07, S * .55, S * .06, '#3cb25c'); circ(c, S * .07, S * .48, S * .015, '#ff4d4d'); circ(c, S * .14, S * .53, S * .015, '#ff4d4d');
    // pagar
    for (let x = S * .78; x < S; x += S * .05) poly(c, [[x, S * .86], [x, S * .76], [x + S * .017, S * .74], [x + S * .034, S * .76], [x + S * .034, S * .86]], '#fff');
    c.fillStyle = '#fff'; c.fillRect(S * .76, S * .79, S * .24, S * .015);
    [[.12, .88, '#ff6fa8'], [.22, .9, '#ffd23f'], [.8, .92, '#b77bff'], [.9, .9, '#ff7a45']].forEach(([x, y, col]) => flower(c, S * x, S * y, S * .025, col, '#fff6a0', false));
  }

  // ---------- 4. Ikan ----------
  function ikan(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#3fc8f0'], [1, '#1767b8']]); c.fillRect(0, 0, S, S);
    c.fillStyle = 'rgba(255,255,255,.08)'; [[.1, .25], [.4, .55], [.7, .85]].forEach(([a, b]) => poly(c, [[S * a, 0], [S * b, 0], [S * (b - .15), S], [S * (a - .2), S]], 'rgba(255,255,255,.07)'));
    // pasir
    c.fillStyle = '#f5d98b'; c.beginPath(); c.moveTo(0, S); for (let x = 0; x <= S; x += 10) c.lineTo(x, S * .86 + Math.sin(x / 70) * 10); c.lineTo(S, S); c.fill();
    // rumput laut
    [[.08, '#2fbf71'], [.15, '#25a35f'], [.88, '#2fbf71'], [.94, '#25a35f']].forEach(([x, col], i) => { c.strokeStyle = col; c.lineWidth = S * .03; c.lineCap = 'round'; c.beginPath(); c.moveTo(S * x, S * .95); for (let k = 1; k <= 6; k++) c.lineTo(S * x + Math.sin(k + i) * 18, S * (.95 - k * .07)); c.stroke(); });
    star5(c, S * .3, S * .91, S * .045, '#ff7a59', .3); circ(c, S * .3, S * .91, S * .01, '#ffd0b8');
    ell(c, S * .7, S * .92, S * .04, S * .028, '#ffb6c9'); c.strokeStyle = '#ff8fae'; c.lineWidth = 3; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(S * .7, S * .945); c.lineTo(S * (.7 + k * .015), S * .9); c.stroke(); }
    // ikan besar
    const x = S * .48, y = S * .46;
    poly(c, [[x + S * .2, y], [x + S * .34, y - S * .13], [x + S * .34, y + S * .13]], '#ff8a1f');
    poly(c, [[x - S * .02, y - S * .14], [x + S * .1, y - S * .26], [x + S * .14, y - S * .12]], '#ff8a1f');
    ell(c, x, y, S * .24, S * .16, '#ff8a1f');
    c.save(); c.beginPath(); c.ellipse(x, y, S * .24, S * .16, 0, 0, TAU); c.clip();
    [-.1, .05].forEach(dx => { rr(c, x + S * dx, y - S * .2, S * .055, S * .4, 10, '#fff'); c.strokeStyle = '#222'; c.lineWidth = 4; c.strokeRect(x + S * dx, y - S * .2, S * .055, S * .4); });
    c.restore();
    ell(c, x + S * .04, y + S * .1, S * .06, S * .03, '#ff6a00', .5);
    eye(c, x - S * .14, y - S * .03, S * .04); circ(c, x - S * .14, y - S * .03, S * .055, null, '#fff', 4);
    smile(c, x - S * .19, y + S * .03, S * .03, '#8a3a00', 5);
    // ikan kecil
    [[.2, .2, '#ffe14d', 1], [.78, .2, '#b77bff', -1], [.22, .7, '#ff6fa8', -1]].forEach(([fx, fy, col, d]) => { ell(c, S * fx, S * fy, S * .07, S * .045, col); poly(c, [[S * (fx - d * .06), S * fy], [S * (fx - d * .11), S * (fy - .04)], [S * (fx - d * .11), S * (fy + .04)]], col); eye(c, S * (fx + d * .035), S * (fy - .008), S * .012); });
    [[.6, .24, .025], [.64, .14, .018], [.58, .07, .013], [.12, .45, .02], [.86, .55, .022], [.9, .45, .014]].forEach(([bx, by, r]) => { circ(c, S * bx, S * by, S * r, 'rgba(255,255,255,.25)', 'rgba(255,255,255,.8)', 3); });
  }

  // ---------- 5. Roket ----------
  function roket(c, S) {
    c.fillStyle = lin(c, 0, 0, S, S, [[0, '#1b1f5e'], [1, '#3b1d6e']]); c.fillRect(0, 0, S, S);
    stars(c, S, 70, 7); [[.1, .1], [.62, .1], [.9, .7], [.12, .8], [.35, .55]].forEach(([sx, sy]) => star5(c, S * sx, S * sy, S * .025, '#ffe680'));
    // bulan
    circ(c, S * .16, S * .2, S * .09, '#f4f1d8'); circ(c, S * .13, S * .17, S * .018, '#d9d4b0'); circ(c, S * .19, S * .24, S * .025, '#d9d4b0'); circ(c, S * .2, S * .15, S * .012, '#d9d4b0');
    // planet
    circ(c, S * .82, S * .24, S * .1, rad(c, S * .79, S * .2, 5, S * .12, [[0, '#ffb36b'], [1, '#ff6b6b']]));
    ell(c, S * .82, S * .24, S * .17, S * .04, null, -.35, '#ffe08a', 8);
    circ(c, S * .86, S * .82, S * .05, '#5fd3c6'); circ(c, S * .84, S * .8, S * .015, '#3aa99c');
    // api
    const x = S * .5;
    poly(c, [[x - S * .08, S * .73], [x, S * .98], [x + S * .08, S * .73]], '#ff7b2c'); poly(c, [[x - S * .045, S * .73], [x, S * .9], [x + S * .045, S * .73]], '#ffe14d');
    // sirip
    poly(c, [[x - S * .1, S * .5], [x - S * .2, S * .72], [x - S * .1, S * .68]], '#e8323c'); poly(c, [[x + S * .1, S * .5], [x + S * .2, S * .72], [x + S * .1, S * .68]], '#e8323c');
    // badan
    c.beginPath(); c.moveTo(x, S * .08); c.bezierCurveTo(x + S * .16, S * .22, x + S * .12, S * .55, x + S * .1, S * .72); c.lineTo(x - S * .1, S * .72); c.bezierCurveTo(x - S * .12, S * .55, x - S * .16, S * .22, x, S * .08); c.fillStyle = lin(c, x - S * .12, 0, x + S * .12, 0, [[0, '#d9e2f0'], [.45, '#ffffff'], [1, '#b8c4d8']]); c.fill();
    c.save(); c.clip(); c.fillStyle = '#e8323c'; c.fillRect(0, 0, S, S * .2); c.fillRect(0, S * .62, S, S * .03); c.restore();
    circ(c, x, S * .37, S * .06, '#5ec8ff', '#7a8aa8', 8); circ(c, x - S * .02, S * .35, S * .018, 'rgba(255,255,255,.8)');
    rr(c, x - S * .012, S * .68, S * .024, S * .07, 5, '#e8323c');
  }

  // ---------- 6. Bianglala ----------
  function bianglala(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#7b5cd6'], [.55, '#ff8fb1'], [1, '#ffc47a']]); c.fillRect(0, 0, S, S);
    stars(c, S * .9, 25, 3, 'rgba(255,255,255,.8)');
    circ(c, S * .86, S * .14, S * .05, '#fff6c8');
    const cx = S * .5, cy = S * .42, R = S * .3;
    // kaki
    c.strokeStyle = '#4b3a8c'; c.lineWidth = S * .03; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - S * .17, S * .86); c.moveTo(cx, cy); c.lineTo(cx + S * .17, S * .86); c.stroke();
    // roda
    c.lineWidth = S * .012; c.strokeStyle = '#fff';
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke(); }
    circ(c, cx, cy, R, null, '#fff', S * .02); circ(c, cx, cy, R * .78, null, 'rgba(255,255,255,.7)', S * .008);
    for (let i = 0; i < 24; i++) { const a = i * TAU / 24; circ(c, cx + Math.cos(a) * R, cy + Math.sin(a) * R, S * .008, '#fff6a0'); }
    const cols = ['#ff5b5b', '#ffa23a', '#ffe14d', '#5fd36a', '#4aa8ff', '#9b6bff'];
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + .26, gx = cx + Math.cos(a) * R, gy = cy + Math.sin(a) * R; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + S * .03); c.stroke(); rr(c, gx - S * .035, gy + S * .025, S * .07, S * .055, 10, cols[i % 6]); rr(c, gx - S * .025, gy + S * .033, S * .05, S * .02, 4, 'rgba(255,255,255,.7)'); }
    circ(c, cx, cy, S * .04, '#ffd23f', '#fff', 6);
    // tanah & lampu
    c.fillStyle = '#3d2c6e'; c.fillRect(0, S * .86, S, S * .14);
    for (let x = S * .03; x < S; x += S * .06) circ(c, x, S * .89, S * .01, ['#ffe14d', '#ff6fa8', '#5ec8ff'][Math.round(x) % 3]);
    // tenda kecil
    poly(c, [[S * .04, S * .86], [S * .14, S * .68], [S * .24, S * .86]], '#ff5b5b'); poly(c, [[S * .1, S * .86], [S * .14, S * .68], [S * .18, S * .86]], '#fff');
    poly(c, [[S * .76, S * .86], [S * .86, S * .7], [S * .96, S * .86]], '#4aa8ff'); poly(c, [[S * .82, S * .86], [S * .86, S * .7], [S * .9, S * .86]], '#fff');
  }

  // ---------- 7. Perahu ----------
  function perahu(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S * .6, [[0, '#ffcf8a'], [1, '#bfe8ff']]); c.fillRect(0, 0, S, S);
    sun(c, S * .8, S * .18, S * .085); cloud(c, S * .1, S * .16, S * .04);
    // camar
    c.strokeStyle = '#3a3a55'; c.lineWidth = 5; c.lineCap = 'round';
    [[.3, .12], [.42, .2], [.6, .08]].forEach(([bx, by]) => { c.beginPath(); c.arc(S * bx - 14, S * by, 14, 1.15 * Math.PI, 1.95 * Math.PI); c.arc(S * bx + 14, S * by, 14, 1.05 * Math.PI, 1.85 * Math.PI); c.stroke(); });
    // pulau
    ell(c, S * .14, S * .6, S * .16, S * .05, '#f5d98b');
    c.strokeStyle = '#8a5a2b'; c.lineWidth = S * .025; c.beginPath(); c.moveTo(S * .12, S * .59); c.quadraticCurveTo(S * .1, S * .45, S * .15, S * .36); c.stroke();
    [-.9, -.3, .3, .9, 1.5].forEach(a => ell(c, S * .15 + Math.cos(a - 1.6) * S * .06, S * .36 + Math.sin(a - 1.6) * S * .025 + S * .02, S * .07, S * .02, '#2f9e4f', a - 1.6));
    // laut
    c.fillStyle = lin(c, 0, S * .58, 0, S, [[0, '#3fb4e8'], [1, '#1a6fc0']]); c.fillRect(0, S * .6, S, S * .4);
    // perahu
    const x = S * .52, y = S * .66;
    c.fillStyle = '#8a5a2b'; c.fillRect(x - S * .01, S * .14, S * .02, S * .52);
    poly(c, [[x + S * .015, S * .16], [x + S * .26, S * .6], [x + S * .015, S * .6]], '#fff', '#dfe6f0', 4);
    poly(c, [[x - S * .015, S * .24], [x - S * .2, S * .6], [x - S * .015, S * .6]], '#ffd23f', '#f0b400', 4);
    poly(c, [[x + S * .01, S * .14], [x + S * .1, S * .165], [x + S * .01, S * .19]], '#e8323c');
    c.beginPath(); c.moveTo(x - S * .3, y - S * .03); c.lineTo(x + S * .32, y - S * .03); c.lineTo(x + S * .22, y + S * .1); c.lineTo(x - S * .22, y + S * .1); c.closePath(); c.fillStyle = '#e8323c'; c.fill();
    c.fillStyle = '#fff'; c.fillRect(x - S * .27, y + S * .01, S * .56, S * .02);
    [-.12, 0, .12].forEach(d => circ(c, x + S * d, y + S * .055, S * .018, '#bfe8ff', '#fff', 4));
    // ombak
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6;
    for (let r = 0; r < 4; r++) { const yy = S * (.78 + r * .06); c.beginPath(); for (let xx = -20; xx < S + 20; xx += 60) { c.moveTo(xx + (r % 2) * 30, yy); c.quadraticCurveTo(xx + 15 + (r % 2) * 30, yy - 12, xx + 30 + (r % 2) * 30, yy); } c.stroke(); }
  }

  // ---------- 8. Kereta ----------
  function kereta(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#9ad9ff'], [1, '#e6f7ff']]); c.fillRect(0, 0, S, S);
    poly(c, [[S * -.1, S * .55], [S * .2, S * .18], [S * .5, S * .55]], '#8aa4c8'); poly(c, [[S * .12, S * .28], [S * .2, S * .18], [S * .28, S * .28], [S * .24, S * .3], [S * .2, S * .27], [S * .16, S * .3]], '#fff');
    poly(c, [[S * .35, S * .55], [S * .72, S * .12], [S * 1.1, S * .55]], '#6d88b3'); poly(c, [[S * .62, S * .24], [S * .72, S * .12], [S * .82, S * .24], [S * .77, S * .27], [S * .72, S * .23], [S * .67, S * .27]], '#fff');
    sun(c, S * .9, S * .1, S * .06, false); cloud(c, S * .38, S * .1, S * .035);
    c.fillStyle = '#7dd36b'; c.fillRect(0, S * .52, S, S * .48);
    // rel
    c.fillStyle = '#8a5a2b'; for (let xx = 0; xx < S; xx += 36) c.fillRect(xx, S * .77, 18, S * .06);
    c.fillStyle = '#6b7280'; c.fillRect(0, S * .78, S, 8); c.fillRect(0, S * .815, S, 8);
    // gerbong
    const wy = S * .52;
    [[.03, '#4aa8ff'], [.33, '#5fd36a']].forEach(([wx, col]) => { rr(c, S * wx, wy, S * .26, S * .2, 12, col); [0, 1].forEach(k => rr(c, S * (wx + .03 + k * .11), wy + S * .03, S * .09, S * .08, 8, '#fff6c8')); rr(c, S * wx, wy + S * .15, S * .26, S * .03, 4, 'rgba(0,0,0,.15)'); [.06, .2].forEach(o => { circ(c, S * (wx + o), wy + S * .22, S * .04, '#333'); circ(c, S * (wx + o), wy + S * .22, S * .015, '#ffd23f'); }); });
    c.fillStyle = '#444'; c.fillRect(S * .29, wy + S * .16, S * .04, S * .015); c.fillRect(S * .59, wy + S * .16, S * .04, S * .015);
    // lokomotif
    const lx = S * .63;
    rr(c, lx, wy + S * .05, S * .28, S * .15, 12, '#e8323c'); rr(c, lx + S * .17, wy - S * .1, S * .13, S * .3, 10, '#e8323c'); rr(c, lx + S * .155, wy - S * .13, S * .16, S * .04, 6, '#333');
    rr(c, lx + S * .195, wy - S * .06, S * .08, S * .08, 8, '#bfe8ff');
    rr(c, lx + S * .05, wy - S * .06, S * .05, S * .12, 4, '#333'); rr(c, lx + S * .035, wy - S * .08, S * .08, S * .03, 4, '#333');
    circ(c, lx + S * .02, wy + S * .1, S * .02, '#ffe14d');
    poly(c, [[lx - S * .02, wy + S * .2], [lx + S * .03, wy + S * .14], [lx + S * .03, wy + S * .2]], '#555');
    [.07, .2].forEach(o => { circ(c, lx + S * o, wy + S * .22, S * .045, '#333'); circ(c, lx + S * o, wy + S * .22, S * .017, '#ffd23f'); });
    // asap
    [[.09, .38, .035], [.06, .31, .045], [.02, .22, .055]].forEach(([dx, dy, r]) => circ(c, lx + S * dx, S * dy, S * r, 'rgba(255,255,255,.9)'));
    [[.08, .9, '#ff6fa8'], [.3, .93, '#ffd23f'], [.55, .9, '#b77bff'], [.8, .93, '#ff7a45'], [.95, .88, '#fff']].forEach(([fx, fy, col]) => flower(c, S * fx, S * fy, S * .025, col, '#fff6a0', false));
  }

  // ---------- 9. Kupu-kupu ----------
  function kupu(c, S) {
    c.fillStyle = lin(c, 0, 0, 0, S, [[0, '#e9fbe0'], [1, '#bdeeb0']]); c.fillRect(0, 0, S, S);
    sun(c, S * .12, S * .12, S * .06);
    for (let x = 0; x < S; x += 22) { c.strokeStyle = x % 44 ? '#5cc265' : '#4cae57'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, S); c.quadraticCurveTo(x + 6, S * .92, x + 3, S * .86 - (x * 7 % 30)); c.stroke(); }
    [[.1, .7, '#ff6fa8'], [.88, .62, '#ffd23f'], [.75, .84, '#b77bff'], [.25, .86, '#ff7a45'], [.5, .9, '#5ec8ff'], [.92, .2, '#ff6fa8']].forEach(([fx, fy, col]) => flower(c, S * fx, S * fy, S * .045, col, '#fff6a0', fy > .5));
    // kepik
    { const lx = .38, ly = .78; ell(c, S * lx, S * ly, S * .04, S * .032, '#e8323c'); c.fillStyle = '#222'; c.fillRect(S * lx - 2, S * (ly - .03), 4, S * .06); circ(c, S * (lx - .04), S * ly, S * .018, '#222'); [[-.015, -.012], [.018, .01], [.012, -.015], [-.01, .015]].forEach(([dx, dy]) => circ(c, S * (lx + dx), S * (ly + dy), S * .006, '#222')); }
    // kupu-kupu
    const x = S * .5, y = S * .43;
    const wing = (sx) => {
      c.save(); c.translate(x, y); c.scale(sx, 1);
      c.beginPath(); c.moveTo(0, -S * .02); c.bezierCurveTo(S * .1, -S * .32, S * .42, -S * .3, S * .34, -S * .04); c.bezierCurveTo(S * .32, S * .02, S * .1, S * .03, 0, 0); c.fillStyle = lin(c, 0, -S * .3, S * .35, 0, [[0, '#ff5fa2'], [1, '#b05cff']]); c.fill(); c.lineWidth = 8; c.strokeStyle = '#4b2a6e'; c.stroke();
      c.beginPath(); c.moveTo(0, S * .01); c.bezierCurveTo(S * .2, S * .02, S * .3, S * .16, S * .2, S * .26); c.bezierCurveTo(S * .12, S * .32, S * .02, S * .2, 0, S * .04); c.fillStyle = lin(c, 0, 0, S * .25, S * .3, [[0, '#ffb13b'], [1, '#ff6fa8']]); c.fill(); c.stroke();
      circ(c, S * .2, -S * .14, S * .05, '#fff6a0'); circ(c, S * .28, -S * .07, S * .025, '#fff'); circ(c, S * .13, S * .14, S * .035, '#fff6a0'); circ(c, S * .1, -S * .22, S * .02, '#fff');
      c.restore();
    };
    wing(1); wing(-1);
    ell(c, x, y + S * .02, S * .03, S * .17, '#4b2a6e');
    circ(c, x, y - S * .17, S * .05, '#4b2a6e'); eye(c, x - S * .018, y - S * .18, S * .011); eye(c, x + S * .018, y - S * .18, S * .011); smile(c, x, y - S * .17, S * .02, '#fff', 4);
    c.strokeStyle = '#4b2a6e'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - S * .02, y - S * .21); c.quadraticCurveTo(x - S * .06, y - S * .3, x - S * .1, y - S * .31); c.moveTo(x + S * .02, y - S * .21); c.quadraticCurveTo(x + S * .06, y - S * .3, x + S * .1, y - S * .31); c.stroke();
    circ(c, x - S * .1, y - S * .31, S * .015, '#ff5fa2'); circ(c, x + S * .1, y - S * .31, S * .015, '#ff5fa2');
  }

  const LIST = [
    { id: 'kucing', name: 'Kucing', emoji: '🐱', draw: kucing },
    { id: 'mobil', name: 'Mobil', emoji: '🚗', draw: mobil },
    { id: 'rumah', name: 'Rumah', emoji: '🏠', draw: rumah },
    { id: 'ikan', name: 'Ikan', emoji: '🐠', draw: ikan },
    { id: 'roket', name: 'Roket', emoji: '🚀', draw: roket },
    { id: 'bianglala', name: 'Bianglala', emoji: '🎡', draw: bianglala },
    { id: 'perahu', name: 'Perahu', emoji: '⛵', draw: perahu },
    { id: 'kereta', name: 'Kereta', emoji: '🚂', draw: kereta },
    { id: 'kupu', name: 'Kupu-kupu', emoji: '🦋', draw: kupu },
  ];
  return { LIST };
})();
// Suara disintesis di browser (tanpa file rekaman) + suara bacaan Bahasa Indonesia.
const S = (() => {
  let ctx = null, master = null, noiseBuf = null;
  const audio = { muted: false };
  function initAudio() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = audio.muted ? 0 : .9; master.connect(ctx.destination);
    const n = ctx.sampleRate * 2; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  function setMuted(m) { audio.muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : .9, ctx.currentTime, .05); if (m && window.speechSynthesis) speechSynthesis.cancel(); }
  function env(g, t0, a, peak, dur, rel = .08) { g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(peak, t0 + a); g.gain.setValueAtTime(peak, t0 + Math.max(a, dur - rel)); g.gain.linearRampToValueAtTime(0, t0 + dur); }
  function osc({ type = 'sine', f = [200], dur = .5, vol = .2, t = 0, a = .02, lp, vib }) {
    if (!ctx || audio.muted) return; const t0 = ctx.currentTime + t;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f[0], t0);
    for (let i = 1; i < f.length; i++) o.frequency.exponentialRampToValueAtTime(f[i], t0 + dur * i / (f.length - 1));
    let node = o;
    if (vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = vib[0]; lg.gain.value = vib[1]; l.connect(lg); lg.connect(o.frequency); l.start(t0); l.stop(t0 + dur + .05); }
    if (lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; node.connect(fl); node = fl; }
    const g = ctx.createGain(); env(g, t0, a, vol, dur); node.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .05);
  }
  function noise({ dur = .3, vol = .2, t = 0, a = .02, f = 1000, q = 1, f2 }) {
    if (!ctx || audio.muted) return; const t0 = ctx.currentTime + t;
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.setValueAtTime(f, t0); fl.Q.value = q; if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    const g = ctx.createGain(); env(g, t0, a, vol, dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t0, Math.random()); s.stop(t0 + dur + .05);
  }
  const NOTES = [523, 587, 659, 698, 784, 880, 988, 1047, 1175];
  return {
    audio, initAudio, setMuted,
    pick() { osc({ f: [420, 900], dur: .14, vol: .22, a: .005 }); },
    drop() { osc({ f: [300, 140], dur: .16, vol: .18, a: .005 }); },
    // bunyi "klik" masuk tempat, nadanya naik tiap potongan
    snap(n) { const f = NOTES[Math.min(n, 8)]; osc({ type: 'triangle', f: [f, f], dur: .22, vol: .16, a: .004 }); osc({ f: [f * 2, f * 2], t: .06, dur: .18, vol: .06, a: .004 }); noise({ dur: .05, vol: .12, f: 2500, q: 2, a: .002 }); },
    wrong() { osc({ f: [300, 220], dur: .18, vol: .16, a: .01 }); osc({ t: .16, f: [260, 190], dur: .22, vol: .14, a: .01 }); },
    click() { osc({ type: 'triangle', f: [900, 1300], dur: .06, vol: .08, a: .005 }); },
    whoosh() { noise({ dur: .4, vol: .1, f: 600, f2: 2400, q: 1.2, a: .1 }); },
    hint() { [988, 1319].forEach((f, i) => osc({ t: i * .12, f: [f, f], dur: .2, vol: .07, a: .01 })); },
    fanfare() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => osc({ type: 'triangle', t: i * .14, f: [f, f], dur: i === 5 ? .6 : .18, vol: .12, a: .01 })); [1568, 2093, 2637, 3136].forEach((f, i) => osc({ t: .9 + i * .07, f: [f, f * 1.01], dur: .2, vol: .04, a: .005 })); },
    speak(text, onStart, onEnd) {
      if (!window.speechSynthesis || audio.muted) { onEnd && onEnd(); return; }
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = 'id-ID'; if (voice) u.voice = voice; u.rate = .9; u.pitch = 1.2;
        u.onstart = () => onStart && onStart(); u.onend = u.onerror = () => onEnd && onEnd();
        speechSynthesis.speak(u);
      } catch (e) { onEnd && onEnd(); }
    },
  };
})();
let voice = null;
function pickVoice() {
  const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  voice = vs.find(v => /^id([-_]|$)/i.test(v.lang) && /google/i.test(v.name)) || vs.find(v => /^id([-_]|$)/i.test(v.lang)) || vs.find(v => /indones/i.test(v.name)) || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// Puzzle Gambar 3x3 — logika permainan.
const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('pz-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pz-' + k, JSON.stringify(v)); } catch (e) { } },
};
const PICS = PZ.LIST;
const R = 720; // ukuran gambar asli
const IMG = {}; // id -> dataURL
function render(p) {
  if (IMG[p.id]) return IMG[p.id];
  const cv = document.createElement('canvas'); cv.width = cv.height = R;
  p.draw(cv.getContext('2d'), R);
  return (IMG[p.id] = cv.toDataURL('image/jpeg', .92));
}

let toastT = 0;
function toast(t, ms = 1600) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), ms); }
let tipT = 0;
function tip(emoji, text, ms) {
  $('tipEmoji').textContent = emoji; $('tipText').textContent = text; $('tip').classList.add('show');
  clearTimeout(tipT); if (ms) tipT = setTimeout(() => $('tip').classList.remove('show'), ms);
}

// ---------- musik latar (YouTube, sama dengan game lain) ----------
const VIDEO = 'N3jCIKXM1Fs';
let started = false;
const music = (() => {
  let player = null, ready = false, want = store.get('music', true), vol = 40, ducked = false;
  const btn = $('btnMusic');
  const ui = () => { btn.classList.toggle('off', !want); btn.title = want ? 'Matikan musik' : 'Putar musik'; };
  function load() {
    if (load.d || location.protocol === 'file:') return; load.d = 1;
    window.onYouTubeIframeAPIReady = () => {
      player = new YT.Player('ytplayer', {
        videoId: VIDEO, width: 200, height: 120,
        playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO, playsinline: 1, rel: 0 },
        events: { onReady: () => { ready = true; player.setVolume(vol); if (want && started) player.playVideo(); }, onError: () => { } },
      });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => toast('Musik tidak bisa dimuat (cek koneksi)'); document.head.appendChild(s);
  }
  ui();
  return {
    load,
    start() { load(); if (ready && want) { player.unMute(); player.playVideo(); } },
    toggle() { want = !want; store.set('music', want); ui(); load(); if (ready) { if (want) { player.unMute(); player.playVideo(); } else player.pauseVideo(); } toast(want ? '🎵 Musik nyala' : '🎵 Musik mati', 1200); },
    kick() { if (!ready || !want || !started) return; try { const st = player.getPlayerState(); if (st !== 1 && st !== 3) { player.unMute(); player.playVideo(); } } catch (e) { } },
    get state() { try { return ready ? player.getPlayerState() : 'loading'; } catch (e) { return 'err'; } },
    duck(on) { if (!ready || ducked === on) return; ducked = on; player.setVolume(on ? 10 : vol); },
  };
})();
const say = (t) => S.speak(t, () => music.duck(true), () => music.duck(false));
const PRAISE = ['Pintar!', 'Hebat!', 'Bagus!', 'Cocok!', 'Keren!', 'Pas!', 'Pintar sekali!'];

// ---------- keadaan ----------
let cur = Math.min(Math.max(store.get('cur', 0), 0), PICS.length - 1);
if (window.PzEco && !PzEco.owns(PICS[cur].id)) cur = PzEco.nextOwned(cur, PICS);
let ghostOn = store.get('ghost', true);
let done = new Set(store.get('done', []));
let pieces = [], sel = null, finished = false, overlay = false, lastInput = performance.now();
let L = null; // hasil tata letak
const stage = $('stage'), board = $('board');

// ---------- tata letak ----------
function layout() {
  const W = innerWidth, H = innerHeight, pad = 12, g = Math.max(6, Math.min(12, W / 60));
  const land = W > H * 1.05;
  const top = land ? (H < 430 ? 66 : 74) : 116;
  const availH = H - top - pad;
  let B, bx, by, tray;
  if (land) {
    B = Math.min(availH, (W - 3 * pad) * .54);
    const t = B / 3, tw = W - 3 * pad - B;
    const ts = Math.max(30, Math.min(t, (tw - 4 * g) / 3, (availH - 4 * g) / 3));
    const trW = ts * 3 + g * 4, trH = ts * 3 + g * 4;
    const total = B + pad * 1.5 + trW, x0 = (W - total) / 2;
    bx = x0; by = top + (availH - B) / 2;
    tray = { x: x0 + B + pad * 1.5, y: top + (availH - trH) / 2, w: trW, h: trH, ts, g };
  } else {
    B = Math.min(W - 2 * pad, availH * .56);
    const t = B / 3, th = availH - B - pad;
    const ts = Math.max(30, Math.min(t, (W - 2 * pad - 4 * g) / 3, (th - 4 * g) / 3));
    const trW = ts * 3 + g * 4, trH = ts * 3 + g * 4;
    const total = B + pad + trH, y0 = top + Math.max(0, (availH - total) / 2);
    bx = (W - B) / 2; by = y0;
    tray = { x: (W - trW) / 2, y: y0 + B + pad, w: trW, h: trH, ts, g };
  }
  L = { B, bx, by, t: B / 3, tray };
  Object.assign(board.style, { left: bx + 'px', top: by + 'px', width: B + 'px', height: B + 'px' });
  Object.assign($('tray').style, { left: tray.x + 'px', top: tray.y + 'px', width: tray.w + 'px', height: tray.h + 'px' });
  document.documentElement.style.setProperty('--t', L.t + 'px');
}
const slotPos = (k) => ({ x: L.bx + (k % 3) * L.t, y: L.by + Math.floor(k / 3) * L.t, s: L.t });
const trayPos = (k) => { const T = L.tray; return { x: T.x + T.g + (k % 3) * (T.ts + T.g), y: T.y + T.g + Math.floor(k / 3) * (T.ts + T.g), s: T.ts }; };

function setPos(p, x, y, s, anim) {
  p.x = x; p.y = y; p.s = s;
  p.el.classList.toggle('anim', !!anim);
  p.el.style.transform = `translate(${x}px,${y}px)`; p.el.style.width = p.el.style.height = s + 'px';
}
function home(p, anim = true) { const q = p.placed ? slotPos(p.k) : trayPos(p.tray); setPos(p, q.x, q.y, q.s, anim); }

// ---------- membuat puzzle ----------
function shuffled(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function newPuzzle(idx, intro = true) {
  cur = (idx + PICS.length) % PICS.length; store.set('cur', cur);
  const pic = PICS[cur], url = render(pic);
  pieces.forEach(p => p.el.remove()); pieces = []; sel = null; finished = false;
  board.classList.remove('complete'); stage.classList.remove('complete'); $('whole').style.backgroundImage = `url(${url})`;
  $('ghost').style.backgroundImage = `url(${url})`; board.classList.toggle('noghost', !ghostOn);
  const order = shuffled(9);
  for (let k = 0; k < 9; k++) {
    const el = document.createElement('div'); el.className = 'piece';
    el.style.backgroundImage = `url(${url})`; el.style.backgroundPosition = `${(k % 3) * 50}% ${Math.floor(k / 3) * 50}%`;
    el.setAttribute('role', 'button'); el.setAttribute('aria-label', `Potongan ${k + 1}`);
    const p = { k, el, placed: false, tray: order[k], x: 0, y: 0, s: 0 };
    el.addEventListener('pointerdown', (e) => onDown(e, p));
    stage.appendChild(el); pieces.push(p);
  }
  updateHud(); fillPanel();
  if (intro) {
    // tampilkan gambar utuh sebentar, lalu potongan terbang ke nampan
    pieces.forEach(p => { const q = slotPos(p.k); setPos(p, q.x, q.y, q.s, false); p.el.classList.add('intro'); });
    board.classList.add('peek');
    setTimeout(() => {
      board.classList.remove('peek');
      pieces.forEach((p, i) => { p.el.classList.remove('intro'); setTimeout(() => { if (!p.placed && !p.drag) home(p); }, i * 45); });
      if (started) S.whoosh();
    }, started ? 1300 : 300);
  } else pieces.forEach(p => home(p, false));
  lastInput = performance.now();
  tip('👆', 'Seret potongan ke papan', 0);
}

function updateHud() {
  const n = pieces.filter(p => p.placed).length;
  $('pbThumb').style.backgroundImage = `url(${render(PICS[cur])})`;
  $('pbName').textContent = PICS[cur].name; $('pbCount').textContent = `${n}/9`;
  $('dots').innerHTML = pieces.map((p, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
}

// ---------- seret & ketuk ----------
let drag = null;
function onDown(e, p) {
  if (overlay || finished || p.placed || drag) return;
  e.preventDefault(); S.initAudio(); lastInput = performance.now();
  const r = p.el.getBoundingClientRect();
  setPos(p, r.left, r.top, r.width, false);
  drag = { p, id: e.pointerId, sx: e.clientX, sy: e.clientY, fx: (e.clientX - r.left) / r.width, fy: (e.clientY - r.top) / r.height, moved: false };
  try { p.el.setPointerCapture(e.pointerId); } catch (_) { }
  p.drag = true; p.el.classList.add('lift'); bringTop(p);
}
let zTop = 10;
function bringTop(p) { p.el.style.zIndex = ++zTop; }
addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const p = drag.p, dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) < 8) return;
  if (!drag.moved) { drag.moved = true; S.pick(); unselect(); p.el.classList.add('dragging'); }
  const s = L.t; // saat diseret, ukurannya sama dengan kotak papan
  setPos(p, e.clientX - drag.fx * s, e.clientY - drag.fy * s, s, false);
  lastInput = performance.now();
});
function endDrag(e, cancel) {
  if (!drag || e.pointerId !== drag.id) return;
  const { p, moved } = drag; drag = null; p.drag = false;
  p.el.classList.remove('lift', 'dragging');
  if (cancel) { home(p); return; }
  if (!moved) { tapPiece(p); return; }
  const cx = p.x + p.s / 2, cy = p.y + p.s / 2, q = slotPos(p.k);
  const d = Math.hypot(cx - (q.x + q.s / 2), cy - (q.y + q.s / 2));
  if (d < L.t * .6) place(p);
  else if (inBoard(cx, cy)) { miss(p, slotAt(cx, cy)); home(p); }
  else { S.drop(); home(p); }
}
addEventListener('pointerup', (e) => endDrag(e, false));
addEventListener('pointercancel', (e) => endDrag(e, true));

const inBoard = (x, y) => x >= L.bx && y >= L.by && x <= L.bx + L.B && y <= L.by + L.B;
const slotAt = (x, y) => Math.min(2, Math.floor((x - L.bx) / L.t)) + 3 * Math.min(2, Math.floor((y - L.by) / L.t));

function select(p) { unselect(); sel = p; p.el.classList.add('sel'); bringTop(p); S.pick(); tip('👉', 'Ketuk tempatnya di papan'); }
function unselect() { if (sel) sel.el.classList.remove('sel'); sel = null; }
function tapPiece(p) {
  if (sel === p) { // ketuk dua kali = dibantu
    unselect(); glow(p.k); setTimeout(() => { if (!p.placed) place(p); }, 250); return;
  }
  select(p); home(p);
}
board.addEventListener('pointerdown', (e) => {
  if (overlay || finished || drag) return;
  S.initAudio(); lastInput = performance.now();
  if (!sel) { if (!pieces.every(p => p.placed)) { tip('👆', 'Pilih potongan dulu, lalu bawa ke sini', 2600); } return; }
  const k = slotAt(e.clientX, e.clientY);
  if (k === sel.k) { const p = sel; unselect(); place(p); }
  else if (pieces.some(p => p.placed && p.k === k)) { S.click(); }
  else { miss(sel, k); }
});

function glow(k) {
  const el = $('slots').children[k]; el.classList.remove('glow'); void el.offsetWidth; el.classList.add('glow');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('glow'), 2400);
}
function miss(p, k) {
  S.wrong();
  const el = $('slots').children[k]; if (el) { el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); }
  setTimeout(() => glow(p.k), 250);
  tip('✨', 'Bukan di situ. Coba yang bersinar', 2600);
}

function place(p) {
  if (p.placed) return;
  p.placed = true; if (sel === p) unselect();
  const q = slotPos(p.k); setPos(p, q.x, q.y, q.s, true);
  p.el.classList.add('placed'); p.el.style.zIndex = 2;
  const n = pieces.filter(x => x.placed).length;
  S.snap(n - 1); burst(q.x + q.s / 2, q.y + q.s / 2, 14);
  updateHud();
  if (n === 9) { complete(); return; }
  if (n % 2 === 1 || n === 8) say(PRAISE[Math.floor(Math.random() * PRAISE.length)]);
  tip(n >= 7 ? '🌟' : '👍', n >= 7 ? `Tinggal ${9 - n} lagi!` : 'Pas! Ayo lanjut', 2200);
}

function complete() {
  finished = true; done.add(PICS[cur].id); store.set('done', [...done]); fillPanel(); try { window.PzEco && PzEco.solved(PICS[cur].id, done.size); } catch (e) { }
  $('tip').classList.remove('show');
  setTimeout(() => {
    board.classList.add('complete'); stage.classList.add('complete');
    S.fanfare(); confetti();
    say(`Hore! Gambar ${PICS[cur].name.toLowerCase()} sudah jadi!`);
  }, 350);
  setTimeout(() => {
    if (!finished) return;
    $('doneTitle').textContent = `Hore, ${PICS[cur].name} jadi!`;
    $('doneBig').textContent = PICS[cur].emoji;
    $('doneText').textContent = done.size >= PICS.length ? `Semua ${PICS.length} gambar sudah selesai. Hebat sekali! 🏆` : `Sudah ${done.size} dari ${PICS.length} gambar.`;
    showOverlay('done');
  }, 2600);
}

// ---------- panel pilih gambar ----------
function fillPanel() {
  $('picGrid').innerHTML = PICS.map((p, i) => `<button class="pcard${i === cur ? ' cur' : ''}" data-i="${i}" type="button"><span class="pth" style="background-image:url(${render(p)})"></span><b>${p.emoji} ${p.name}</b>${done.has(p.id) ? '<em>✓</em>' : ''}</button>`).join('');
  try { window.PzEco && PzEco.mark(PICS); } catch (e) { }
  $('picDone').textContent = `${done.size}/${PICS.length} selesai`;
  $('ghostOn').classList.toggle('on', ghostOn); $('ghostOff').classList.toggle('on', !ghostOn);
}
function showOverlay(id) { overlay = true; $(id).hidden = false; }
function hideOverlay(id) { $(id).hidden = true; overlay = !$('pics').hidden || !$('done').hidden || !started; }
function openPics() { S.click(); unselect(); fillPanel(); showOverlay('pics'); }
function closePics() { hideOverlay('pics'); }
$('btnPics').addEventListener('click', openPics);
$('picsClose').addEventListener('click', () => { S.click(); closePics(); });
$('pics').addEventListener('click', (e) => { if (e.target === $('pics')) closePics(); });
$('picGrid').addEventListener('click', (e) => {
  const b = e.target.closest('.pcard'); if (!b) return;
  const i = +b.dataset.i; if (window.PzEco && !PzEco.owns(PICS[i].id)) { S.click(); PzEco.open(); return; } closePics(); hideOverlay('done'); S.click();
  newPuzzle(i); say(`Ayo susun gambar ${PICS[i].name.toLowerCase()}!`);
});
function setGhost(on) { ghostOn = on; store.set('ghost', on); board.classList.toggle('noghost', !on); fillPanel(); S.click(); }
$('ghostOn').addEventListener('click', () => setGhost(true));
$('ghostOff').addEventListener('click', () => setGhost(false));

$('doneNext').addEventListener('click', () => { S.click(); hideOverlay('done'); const i = window.PzEco ? PzEco.nextOwned(cur, PICS) : (cur + 1) % PICS.length; newPuzzle(i); say(`Ayo susun gambar ${PICS[i].name.toLowerCase()}!`); });
$('doneAgain').addEventListener('click', () => { S.click(); hideOverlay('done'); newPuzzle(cur); });
$('donePick').addEventListener('click', () => { hideOverlay('done'); openPics(); });

// ---------- tombol atas ----------
const muteUi = () => { $('btnMute').textContent = S.audio.muted ? '🔇' : '🔊'; $('btnMute').classList.toggle('off', S.audio.muted); };
S.setMuted(store.get('muted', false)); muteUi();
$('btnMute').addEventListener('click', () => { S.initAudio(); S.setMuted(!S.audio.muted); store.set('muted', S.audio.muted); muteUi(); toast(S.audio.muted ? '🔇 Suara mati' : '🔊 Suara nyala', 1200); });
$('btnMusic').addEventListener('click', () => { S.initAudio(); music.toggle(); });

// ---------- mulai ----------
$('btnStart').addEventListener('click', () => {
  S.initAudio(); started = true; $('start').classList.add('hide'); overlay = false; music.start();
  newPuzzle(cur); say(`Ayo susun gambar ${PICS[cur].name.toLowerCase()}!`);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (!$('pics').hidden) closePics(); else unselect(); }
  else if (e.key === 'p' || e.key === 'P') { if (started) ($('pics').hidden ? openPics() : closePics()); }
  else if (e.key === 'm' || e.key === 'M') $('btnMute').click();
  else if ((e.key === 'Enter' || e.key === ' ') && !started) $('btnStart').click();
});

// petunjuk kalau diam lama
setInterval(() => {
  if (!started || overlay || finished || drag) return;
  if (performance.now() - lastInput < 9000) return;
  lastInput = performance.now();
  const left = pieces.filter(p => !p.placed); if (!left.length) return;
  const p = sel || left[Math.floor(Math.random() * left.length)];
  p.el.classList.remove('wiggle'); void p.el.offsetWidth; p.el.classList.add('wiggle');
  glow(p.k); S.hint(); tip('💡', 'Potongan ini masuk ke tempat yang bersinar', 3500);
}, 1000);

// ---------- efek: kilau & konfeti ----------
const fx = $('fx'), fc = fx.getContext('2d'); let parts = [], fxOn = false;
function sizeFx() { const d = Math.min(2, devicePixelRatio || 1); fx.width = innerWidth * d; fx.height = innerHeight * d; fc.setTransform(d, 0, 0, d, 0, 0); }
const COLS = ['#ff5b5b', '#ffa23a', '#ffe14d', '#5fd36a', '#4aa8ff', '#b77bff', '#ff6fa8'];
function burst(x, y, n) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 4; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, g: .12, life: 40 + Math.random() * 20, c: COLS[i % COLS.length], r: 3 + Math.random() * 3, star: true }); } runFx(); }
function confetti() { for (let i = 0; i < 160; i++) parts.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .5, vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3, g: .04, life: 260, c: COLS[i % COLS.length], r: 4 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - .5) * .3 }); runFx(); }
function runFx() {
  if (fxOn) return; fxOn = true;
  const step = () => {
    fc.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => (p.life -= 1) > 0 && p.y < innerHeight + 30);
    for (const p of parts) {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; fc.globalAlpha = Math.min(1, p.life / 25); fc.fillStyle = p.c;
      if (p.star) { fc.beginPath(); fc.arc(p.x, p.y, p.r, 0, 7); fc.fill(); }
      else { p.rot += p.vr; fc.save(); fc.translate(p.x, p.y); fc.rotate(p.rot); fc.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); fc.restore(); }
    }
    fc.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(step); else { fxOn = false; fc.clearRect(0, 0, innerWidth, innerHeight); }
  };
  requestAnimationFrame(step);
}

// ---------- awal ----------
$('slots').innerHTML = '<i></i>'.repeat(9);
function relayout() { layout(); sizeFx(); if (!drag) pieces.forEach(p => { if (!p.el.classList.contains('intro')) home(p, false); else { const q = slotPos(p.k); setPos(p, q.x, q.y, q.s, false); } }); }
addEventListener('resize', relayout);
addEventListener('orientationchange', () => setTimeout(relayout, 200));
layout(); sizeFx();
newPuzzle(cur, false);
overlay = true; // layar Mulai
$('loading').classList.add('hide');
music.load();
let kickT = 0;
addEventListener('pointerdown', () => { const t = performance.now(); if (t - kickT > 2500) { kickT = t; music.kick(); } }, true);

window.__game = { pieces: () => pieces, place, newPuzzle, get cur() { return cur; }, music, L: () => L, openPics, closePics, PICS };
})();
