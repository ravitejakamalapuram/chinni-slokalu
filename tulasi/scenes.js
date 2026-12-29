// tulasi: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a child with a water pot, then water pours on the Tulasi and little rivers flow at its roots.
// 1 we see a plain Tulasi stem, then little gods light up one by one along it.
// 2 we see closed palm-leaf books at the top, then they open and glow.
// 3 we see a child standing, then the child folds hands and bows and the Tulasi sways in blessing.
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

  const leaf = (x, y, d) => `<path transform="translate(${x} ${y}) rotate(${d})" d="M0 0 Q30 -34 74 0 Q30 34 0 0Z" fill="#3FA34D" stroke="${O}" stroke-width="5"/>`;
  const plant = (id) => `<g id="${id}"><path d="M0 0 V-250" stroke="#5B7F2B" stroke-width="18"/>${[[-30, 160], [-90, 210], [-150, 160], [-200, 215]].map(([y, d]) => leaf(0, y, d) + leaf(0, y, 180 - d)).join('')}${leaf(0, -250, -90)}</g>`;
  const kota = `<path d="M-100 0 H100 L80 90 H-80Z" fill="#E0782F" stroke="${O}" stroke-width="7"/><rect x="-118" y="-22" width="236" height="30" rx="8" fill="#FFC93C" stroke="${O}" stroke-width="6"/>${[-48, 0, 48].map(x => `<circle cx="${x}" cy="44" r="16" fill="#E63946" stroke="${O}" stroke-width="4"/>`).join('')}`;
  const tul = (x, id) => at(x, 390, plant(id) + kota);
  const yard = `<rect y="470" width="${W}" height="70" fill="#C98B4F" stroke="${O}" stroke-width="6"/>`;
  const s0 = scene(0, ['#BDE6FF', '#FFF1C9'], `${yard}${tul(620, 't0p')}${at(300, 265, stand('t0k', { mood: 'sm' }))}${g('t0pot', at(392, 300, `<path d="M-30 -20 Q-46 34 0 36 Q46 34 30 -20Z" fill="#C9772E" stroke="${O}" stroke-width="6"/>`), 1)}
    ${[0, 1, 2, 3, 4].map(i => g('t0w' + i, `<circle cx="${470 + i * 30}" cy="${290 + i * 8}" r="12" fill="#4FC3F7" stroke="${O}" stroke-width="3"/>`)).join('')}
    ${[[-1, 0], [1, 1], [-1, 2], [1, 3]].map(([s, i]) => `<path id="t0r${i}" d="M620 478 q${s * 90} ${10 + i * 8} ${s * 120} ${40 + i * 10} t${s * 140} ${50 + (i % 2) * 12}" fill="none" stroke="#2D9CDB" stroke-width="18" stroke-linecap="round" stroke-dasharray="600" stroke-dashoffset="600"/>`).join('')}`);
  const a0 = (tl, a, m, b, r) => {
    tl.set('#t0pot', { rotation: 0, transformOrigin: '50% 50%' }, a); tl.set(['#t0r0', '#t0r1', '#t0r2', '#t0r3'], { strokeDashoffset: 600 }, a);
    tl.to('#t0pot', { rotation: 75, duration: 0.5 }, r);
    for (let i = 0; i < 5; i++) tl.fromTo('#t0w' + i, { opacity: 0, y: 0 }, { opacity: 1, y: 60, duration: 0.45, repeat: 2, immediateRender: false }, r + 0.4 + i * 0.1);
    tl.to(['#t0r0', '#t0r1', '#t0r2', '#t0r3'], { strokeDashoffset: 0, duration: 1.2 }, r + 0.8);
  };
  const god = (id, x, y, c) => g(id, at(x, y, `<circle r="46" fill="#FFF3B0" opacity=".85"/><path d="M-26 34 Q0 -4 26 34Z" fill="${c}" stroke="${O}" stroke-width="4"/><circle cy="-8" r="19" fill="#F3C08B" stroke="${O}" stroke-width="4"/><path d="M-18 -22 L-12 -46 L0 -32 L12 -46 L18 -22Z" fill="#FFC93C" stroke="${O}" stroke-width="3"/><circle cx="-7" cy="-10" r="3" fill="${O}"/><circle cx="7" cy="-10" r="3" fill="${O}"/><path d="M-8 0 q8 8 16 0" fill="none" stroke="${O}" stroke-width="3"/>`));
  const s1 = scene(1, ['#3D4F8F', '#8FB8DE'], `${yard}${at(500, 390, `<g transform="scale(1.25)">${plant('t1p')}</g>${kota}`)}
    ${god('t1g0', 370, 350, '#E63946')}${god('t1g1', 640, 300, '#4A7BD8')}${god('t1g2', 350, 220, '#FF8C1A')}${god('t1g3', 660, 170, '#2FA36B')}${god('t1g4', 390, 100, '#9B5DE5')}`);
  const a1 = (tl, a, m, b, r) => {
    tl.set(['#t1g0', '#t1g1', '#t1g2', '#t1g3', '#t1g4'], { opacity: 0 }, a);
    for (let i = 0; i < 5; i++) show(tl, '#t1g' + i, r + i * 0.3);
  };
  const s2 = scene(2, ['#1F2A5C', '#5B6FB5'], `${yard}${tul(500, 't2p')}${g('t2glow', `<circle cx="500" cy="170" r="190" fill="#FFF36B" opacity=".45"/>`)}
    ${[[300, 185], [700, 185]].map(([x, y], i) => g('t2c' + i, at(x, y, `<rect x="-80" y="-30" width="160" height="60" rx="10" fill="#C9A45C" stroke="${O}" stroke-width="6"/><path d="M-80 -10 H80 M-80 10 H80 M-40 -30 V30 M40 -30 V30" stroke="${O}" stroke-width="4"/>`), 1) + g('t2o' + i, at(x, y, `<g transform="scale(1.2)">${ST.book('#C2410C')}</g>`))).join('')}
    ${g('t2v', '')}${sparks('t2s', [[220, 60], [420, 40], [600, 40], [790, 70]], 1.3)}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set(['#t2glow', '#t2o0', '#t2o1', '#t2v'], { opacity: 0 }, a); tl.set(['#t2c0', '#t2c1'], { opacity: 1 }, a);
    tl.to(['#t2c0', '#t2c1'], { opacity: 0, duration: 0.3 }, r); show(tl, '#t2o0', r + 0.2); show(tl, '#t2o1', r + 0.4); show(tl, '#t2glow', r + 0.5); show(tl, '#t2v', r + 0.8); pop(tl, 't2s', 4, r + 0.8);
  };
  const s3 = scene(3, ['#FFD9A0', '#FF9F6B'], `${yard}${tul(640, 't3p')}${at(320, 265, stand('t3k', { mood: 'sm' }))}${g('t3h', at(520, 160, heartP(0.8)))}${sparks('t3s', [[520, 160], [770, 180], [560, 300], [780, 320]], 1.2)}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#t3h', { opacity: 0 }, a); armsDown(tl, 't3k', a); folded(tl, 't3k', r); bow(tl, 't3k', r + 0.4);
    tl.fromTo('#t3p', { rotation: -6, svgOrigin: '0 0' }, { rotation: 8, svgOrigin: '0 0', duration: 0.6, yoyo: true, repeat: rep(b - r - 0.9, 0.6), immediateRender: false }, r + 0.9);
    show(tl, '#t3h', r + 1.2); pop(tl, 't3s', 4, r + 1.0);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
