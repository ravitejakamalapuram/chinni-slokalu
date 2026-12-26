// adideva: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a child in a dark village, then the Sun rises behind the hills and the child bows.
// 1 we see a closed lotus and a sleepy Sun, then the Sun smiles kindly and the lotus opens.
// 2 we see night, then day comes: birds fly, the rooster crows and the door opens.
// 3 we see a child with a water pot, then rays spread over the fields and the child offers water and bows.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, cloud, stars, tx, SH, fig, KID, RAMA, demonIn, germIn, mountain, heartP, diya, O, GD, RD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const rep = (d, p) => Math.max(1, Math.floor(d / p));
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const FUR = '#E0782F';
  // a standing Hanuman (posable arms, gada in his right hand); feet at y + 310 * s
  const HANU = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: FUR, cloth: RD, top: FUR, monkey: FUR, crown: 'crown', hold: 'mace' }, o));
  const MOM = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E9B68A', cloth: '#2FA36B', drape: '#E63946', female: true, crown: 'none' }, o));
  const DAD = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A06E', cloth: '#FFFFFF', top: '#3E6FD0', crown: 'kid' }, o));
  const CHILD = (id, x, y, s, o = {}) => KID(id, x, y, s, o);
  // the family house with its doorway; the haze (drishti) hangs over the door
  const house = (x, y, dark = false) => `<g transform="translate(${x} ${y})"><rect x="-120" y="-200" width="240" height="200" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-150 -196 L0 -300 L150 -196Z" fill="#C0553A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="-46" y="-130" width="92" height="130" rx="8" fill="${dark ? '#3A2A40' : '#7A4A26'}" stroke="${O}" stroke-width="6"/><path d="M-60 -140 H60" stroke="#2FA36B" stroke-width="10"/>${[-48, -24, 0, 24, 48].map(k => `<path d="M${k} -136 l-7 14 h14Z" fill="#7BC67E" stroke="${O}" stroke-width="2"/>`).join('')}</g>`;
  const haze = (id, x, y, s = 1) => `<g id="${id}">${P('', x, y, s, [[-120, 0, 110, 46], [10, -30, 130, 54], [120, 10, 100, 40], [-30, 40, 140, 40]].map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#6F6A7A" opacity=".55"/>`).join(''))}</g>`;
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const bob = (tl, sel, a, b, amp = 8, per = 0.45) => tl.fromTo(sel, { y: 0 }, { y: -amp, duration: per, yoyo: true, repeat: rep(b - a, per), ease: 'sine.inOut', immediateRender: false }, a);
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const nazar = (id, x, y) => `<circle id="${id}" opacity="0" cx="${x}" cy="${y}" r="9" fill="#111"/>`;

  const show = (tl, sel, t, o = {}) => tl.fromTo(sel, { opacity: 0, scale: 0.3 }, Object.assign({ opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)', immediateRender: false }, o), t);
  const piece = (id, x, y, c) => `<g id="${id}"><g transform="translate(${x} ${y})"><path d="M-40 -40 H-10 Q0 -64 10 -40 H40 V40 H-40Z" fill="${c}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/></g></g>`;
  const floor = (c) => `<rect x="0" y="440" width="${W}" height="100" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const stand = (id, o) => `<g id="${id}w">${CHILD(id, 0, 0, 0.55, o)}</g>`;
  const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
  const arms = (tl, id, deg, t) => { tl.to(`#${id}-aR`, { rotation: -deg, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: deg, transformOrigin: '80% 5%', duration: 0.4 }, t); };

    const sun = (id, x, y, s = 1) => `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})">${[...Array(12)].map((_, i) => `<path d="M0 -112 L-16 -78 H16Z" fill="#FFB703" stroke="${O}" stroke-width="5" transform="rotate(${i * 30})"/>`).join('')}<circle r="70" fill="#FFD23F" stroke="${O}" stroke-width="7"/><circle cx="-24" cy="-12" r="8" fill="${O}"/><circle cx="24" cy="-12" r="8" fill="${O}"/><path d="M-30 18 Q0 46 30 18" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/></g></g>`;
  const g = (id, inner, op = 0) => `<g id="${id}" opacity="${op}">${inner}</g>`;
  const scene = (i, sky, inner) => `<g id="sc${i}" opacity="0">${bg('q' + i, sky[0], sky[1])}<g transform="translate(500 540) scale(1.15) translate(-500 -540)">${inner}</g></g>`;
  const bow = (tl, id, t, up) => { tl.to(`#${id}w`, { rotation: 24, transformOrigin: '50% 100%', duration: 0.5 }, t); if (up) tl.to(`#${id}w`, { rotation: 0, duration: 0.4 }, t + up); };

  const house2 = (x, y, id) => `<g transform="translate(${x} ${y})"><rect x="-90" y="-150" width="180" height="150" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-115 -146 L0 -230 L115 -146Z" fill="#C0553A" stroke="${O}" stroke-width="7"/><rect x="-34" y="-96" width="68" height="96" fill="#FFF36B" stroke="${O}" stroke-width="6"/><g id="${id}"><rect x="-34" y="-96" width="68" height="96" fill="#7A4A26" stroke="${O}" stroke-width="6"/></g></g>`;
  const hill = `<path d="M-20 390 Q180 250 420 370 Q640 230 1020 360 V560 H-20Z" fill="#4E8F4A" stroke="${O}" stroke-width="7"/>`;
  const night = (id) => g(id, `<rect width="${W}" height="${H}" fill="#10142F" opacity=".7"/>`, 1);
  const bird = (id, x, y) => g(id, at(x, y, `<path d="M-40 0 Q-20 -30 0 0 Q20 -30 40 0" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/>`));
  const s0 = scene(0, ['#FFB38A', '#FFE7B8'], `${g('d0sun', sun('d0s', 620, 180), 1)}${hill}${house2(830, 450, 'd0door')}${night('d0n')}${at(280, 270, stand('d0k', { mood: 'sd' }))}`);
  const a0 = (tl, a, m, b, r) => {
    tl.set('#d0sun', { y: 260 }, a); tl.set('#d0n', { opacity: 1 }, a); face(tl, 'd0k', 'sd', a);
    tl.to('#d0sun', { y: 0, duration: 1.2, ease: 'sine.out' }, r); tl.to('#d0n', { opacity: 0, duration: 1.2 }, r);
    face(tl, 'd0k', 'sm', r + 0.6); folded(tl, 'd0k', r + 0.8); bow(tl, 'd0k', r + 1.1);
  };
  const petal = (id, deg) => `<g id="${id}"><path d="M0 0 Q-34 -70 0 -140 Q34 -70 0 0Z" fill="#FF8FB1" stroke="${O}" stroke-width="6"/></g>`;
  const s1 = scene(1, ['#9AD7F5', '#FFF1C9'], `<rect y="420" width="${W}" height="120" fill="#4FA3D1" stroke="${O}" stroke-width="6"/>${g('d1sun', sun('d1s', 250, 170, 1.3), 1)}
    ${at(700, 430, [-60, -30, 30, 60, 0].map((d, i) => petal('d1p' + i, d)).join('') + `<ellipse cy="6" rx="110" ry="24" fill="#3FA34D" stroke="${O}" stroke-width="6"/>`)}${sparks('d1k', [[560, 260], [840, 250], [700, 180], [450, 150]], 1.3)}`);
  const a1 = (tl, a, m, b, r) => {
    const deg = [-60, -30, 30, 60, 0];
    deg.forEach((d, i) => tl.set('#d1p' + i, { rotation: d / 8, svgOrigin: '0 0' }, a)); tl.set('#d1sun', { scale: 0.85, transformOrigin: '50% 50%' }, a);
    tl.to('#d1sun', { scale: 1.1, duration: 0.6, ease: 'back.out(2)' }, r);
    deg.forEach((d, i) => tl.to('#d1p' + i, { rotation: d, svgOrigin: '0 0', duration: 0.9, ease: 'back.out(1.6)' }, r + 0.3)); pop(tl, 'd1k', 4, r + 0.9);
  };
  const rooster = `<ellipse rx="52" ry="40" fill="#fff" stroke="${O}" stroke-width="6"/><circle cx="42" cy="-44" r="24" fill="#fff" stroke="${O}" stroke-width="6"/><path d="M30 -66 q8 -24 18 -4 q10 -18 16 6" fill="#E63946" stroke="${O}" stroke-width="4"/><circle cx="48" cy="-48" r="5" fill="${O}"/><path d="M64 -44 l26 8 -26 8Z" fill="#FFB703" stroke="${O}" stroke-width="4"/><path d="M-44 -10 q-50 -60 -10 -70 q-6 34 26 40" fill="#C2410C" stroke="${O}" stroke-width="5"/><path d="M-10 38 v30 M18 38 v30" stroke="${O}" stroke-width="7"/>`;
  const s2 = scene(2, ['#7FD1F7', '#FFE9A8'], `${g('d2sun', sun('d2s', 500, 160), 1)}${hill}${house2(790, 470, 'd2door')}${g('d2r', at(230, 400, rooster), 1)}${night('d2n')}
    ${bird('d2b0', 140, 150)}${bird('d2b1', 260, 90)}${bird('d2b2', 340, 180)}${g('d2c', tx('కొక్కొరోకో!', 300, 290, 56))}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set('#d2sun', { y: 280 }, a); tl.set('#d2n', { opacity: 1 }, a); tl.set(['#d2b0', '#d2b1', '#d2b2', '#d2c'], { opacity: 0, x: 0 }, a); tl.set('#d2door', { scaleX: 1, transformOrigin: '0% 50%' }, a);
    tl.to('#d2sun', { y: 0, duration: 1.2 }, r); tl.to('#d2n', { opacity: 0, duration: 1 }, r);
    ['#d2b0', '#d2b1', '#d2b2'].forEach((s, i) => { tl.to(s, { opacity: 1, duration: 0.2 }, r + 0.5 + i * 0.15); tl.to(s, { x: 420, y: -30, duration: Math.max(1.2, b - r - 0.8) }, r + 0.5 + i * 0.15); });
    show(tl, '#d2c', r + 0.8); tl.to('#d2r', { y: -26, duration: 0.2, yoyo: true, repeat: 3 }, r + 0.8); tl.to('#d2door', { scaleX: 0.12, duration: 0.6 }, r + 0.9);
  };
  const pot = `<path d="M-30 -20 Q-46 34 0 36 Q46 34 30 -20Z" fill="#C9772E" stroke="${O}" stroke-width="6"/><ellipse cy="-22" rx="32" ry="9" fill="#FFC93C" stroke="${O}" stroke-width="5"/>`;
  const s3 = scene(3, ['#FFD27A', '#FFF4D6'], `${g('d3ray', at(720, 150, [...Array(14)].map((_, i) => `<path d="M0 0 L-60 -900 H60Z" fill="#FFF36B" opacity=".55" transform="rotate(${i * 25.7})"/>`).join('')))}${sun('d3s', 720, 150)}
    <path d="M-20 360 Q500 320 1020 370 V560 H-20Z" fill="#7BC67E" stroke="${O}" stroke-width="7"/>${[400, 450, 500].map(y => `<path d="M-20 ${y} Q500 ${y - 40} 1020 ${y}" fill="none" stroke="#3E8E41" stroke-width="10" stroke-dasharray="6 30"/>`).join('')}
    ${at(300, 270, stand('d3k', { mood: 'sm' }))}${g('d3pot', at(385, 290, pot), 1)}${[0, 1, 2, 3, 4].map(i => g('d3w' + i, `<circle cx="${425 + i * 4}" cy="300" r="11" fill="#4FC3F7" stroke="${O}" stroke-width="3"/>`)).join('')}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#d3ray', { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, a); tl.set('#d3pot', { rotation: 0, transformOrigin: '50% 50%' }, a);
    tl.to('#d3ray', { opacity: 1, scale: 1, duration: 1.1 }, r); tl.to('#d3pot', { rotation: 70, duration: 0.5 }, r + 0.5);
    for (let i = 0; i < 5; i++) tl.fromTo('#d3w' + i, { opacity: 1, y: 0 }, { opacity: 0, y: 140, duration: 0.6, repeat: 2, immediateRender: false }, r + 0.9 + i * 0.12);
    bow(tl, 'd3k', r + 1.6);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
