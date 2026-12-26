// vidya: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a proud child holding a new book, standing stiffly, then after reading the child smiles and bows to the teacher.
// 1 we see a teacher holding an empty pot, then the teacher trusts the child with it.
// 2 we see a child with an empty pot, then the child works and the pot fills with gold coins.
// 3 we see a hungry friend, then the child shares food, both laugh and the whole place brightens.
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

  const floor2 = `<rect y="440" width="${W}" height="100" fill="#C98B4F" stroke="${O}" stroke-width="6"/>`;
  const teacher = (id, x, y) => at(x, y, fig({ id, x: 0, y: 0, s: 0.68, skin: '#E5AD7C', cloth: '#FFFFFF', top: '#FF9F43', crown: 'bald', beard: '#F4F4F4' }));
  const pot = `<path d="M-52 -40 Q-90 60 0 64 Q90 60 52 -40Z" fill="#C9772E" stroke="${O}" stroke-width="7"/><ellipse cy="-42" rx="56" ry="15" fill="#5A3416" stroke="${O}" stroke-width="6"/>`;
  const coin = `<circle r="22" fill="#FFD23F" stroke="#C2410C" stroke-width="5"/><circle r="9" fill="none" stroke="#C2410C" stroke-width="3"/>`;
  const s0 = scene(0, ['#FFF1C9', '#FFD9A0'], `${floor2}${teacher('v0t', 720, 225)}${at(330, 265, stand('v0k', { mood: 'sd' }))}${g('v0b', at(420, 320, ST.book()), 1)}${g('v0up', at(330, 190, tx('నాకే తెలుసు!', 0, 0, 50)), 1)}${sparks('v0s', [[240, 180], [460, 150], [620, 130], [860, 160]], 1.2)}`);
  const a0 = (tl, a, m, b, r) => {
    face(tl, 'v0k', 'sd', a); tl.set('#v0up', { opacity: 1 }, a); tl.set('#v0b', { x: 0, y: 0, scale: 1 }, a); tl.set('#v0kw', { rotation: -7, transformOrigin: '50% 100%' }, a);
    tl.to('#v0up', { opacity: 0, duration: 0.3 }, r - 0.3); tl.to('#v0b', { scale: 1.4, y: -50, transformOrigin: '50% 50%', duration: 0.5 }, r - 0.3);
    face(tl, 'v0k', 'sm', r + 0.6); tl.to('#v0b', { scale: 0.8, y: 90, x: -40, duration: 0.4 }, r + 0.6); folded(tl, 'v0k', r + 0.9); bow(tl, 'v0k', r + 1.1); pop(tl, 'v0s', 4, r + 1.2);
  };
  const s1 = scene(1, ['#BDE6FF', '#FFF1C9'], `${floor2}${teacher('v1t', 720, 225)}${at(320, 265, stand('v1k', { mood: 'sm' }))}${g('v1p', at(620, 320, pot), 1)}${g('v1h', at(470, 130, heartP(0.9)))}`);
  const a1 = (tl, a, m, b, r) => {
    tl.set('#v1h', { opacity: 0 }, a); tl.set('#v1p', { x: 0, y: 0 }, a); armsDown(tl, 'v1k', a);
    arms(tl, 'v1k', 60, r); tl.to('#v1p', { x: -210, y: 30, duration: 1.0, ease: 'sine.inOut' }, r + 0.2); show(tl, '#v1h', r + 1.2);
  };
  const s2 = scene(2, ['#9AD7F5', '#FFE9A8'], `${floor2}${at(320, 265, stand('v2k', { mood: 'sm' }))}${at(640, 370, `<g transform="scale(1.5)">${pot}</g>`)}
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => g('v2c' + i, at([600, 650, 695, 575, 625, 675, 720, 610, 660][i], [270, 262, 272, 250, 232, 236, 250, 205, 200][i], coin))).join('')}
    ${g('v2br', at(440, 330, `<rect x="-12" y="-90" width="24" height="120" rx="8" fill="#8B5A2B" stroke="${O}" stroke-width="5"/><path d="M-44 30 H44 L60 100 H-60Z" fill="#FFC93C" stroke="${O}" stroke-width="6"/>`), 1)}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set([0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => '#v2c' + i), { opacity: 0 }, a);
    tl.fromTo('#v2br', { rotation: -18, transformOrigin: '50% 0%' }, { rotation: 18, duration: 0.3, yoyo: true, repeat: rep(b - a, 0.3), immediateRender: false }, a);
    for (let i = 0; i < 9; i++) tl.fromTo('#v2c' + i, { opacity: 0, y: -240 }, { opacity: 1, y: 0, duration: 0.4, ease: 'bounce.out', immediateRender: false }, r + i * 0.17);
  };
  const roti = `<ellipse rx="44" ry="20" fill="#E9C27A" stroke="${O}" stroke-width="6"/><circle cx="-14" cy="-3" r="4" fill="#8B5A2B"/><circle cx="12" cy="5" r="4" fill="#8B5A2B"/>`;
  const s3 = scene(3, ['#FFE7B8', '#FFB36B'], `${floor2}${at(330, 265, stand('v3k', { mood: 'sm' }))}${at(670, 265, stand('v3f', { mood: 'sd', top: '#2FA36B' }))}${g('v3r', at(420, 330, roti), 1)}
    ${g('v3dim', `<rect width="${W}" height="${H}" fill="#2B2350" opacity=".45"/>`, 1)}${g('v3ha', tx('హహ్హ హా!', 500, 215, 60))}${sparks('v3s', [[200, 140], [800, 140], [500, 250], [860, 300]], 1.3)}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#v3r', { x: 0 }, a); tl.set('#v3dim', { opacity: 1 }, a); tl.set('#v3ha', { opacity: 0 }, a); face(tl, 'v3f', 'sd', a);
    tl.to('#v3r', { x: 170, duration: 0.7 }, r); face(tl, 'v3f', 'sm', r + 0.7); tl.to('#v3dim', { opacity: 0, duration: 0.8 }, r + 0.7); show(tl, '#v3ha', r + 0.9); pop(tl, 'v3s', 4, r + 0.9);
    tl.to(['#v3kw', '#v3fw'], { y: -30, duration: 0.25, yoyo: true, repeat: rep(b - r - 1.1, 0.25) }, r + 1.0);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
