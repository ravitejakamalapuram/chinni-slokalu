// apadam: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a squirrel stuck on a rock with water rising, then Rama reaches down and lifts it to safety.
// 1 we see a bare brown garden, then Rama opens his hand and it fills with flowers and fruit.
// 2 we see people and a deer looking away, then Rama walks in and every face turns to him and smiles.
// 3 we see a child standing, then the child bows to Rama twice as the lamp glows brighter.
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

  const RM = (id, x, y) => `<g id="${id}w">${at(x, y, RAMA(id, 0, 0, 0.68, { mood: 'sm' }))}</g>`;
  const squirrel = `<path d="M-30 10 Q-80 -10 -60 -60 Q-30 -80 -34 -40 Q-36 -20 -14 -6Z" fill="#B9773F" stroke="${O}" stroke-width="5"/><ellipse rx="30" ry="24" fill="#D9944F" stroke="${O}" stroke-width="5"/><circle cx="24" cy="-24" r="20" fill="#D9944F" stroke="${O}" stroke-width="5"/><circle cx="30" cy="-28" r="4" fill="${O}"/><path d="M14 -40 l2 -16 12 12" fill="#D9944F" stroke="${O}" stroke-width="4"/><path d="M-16 -16 Q0 -8 16 -14" stroke="#FFF1C1" stroke-width="5" fill="none"/>`;
  const water = `<path d="M-20 400 q60 -30 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V700 H-20Z" fill="#2D9CDB" opacity=".9" stroke="${O}" stroke-width="6"/>`;
  const s0 = scene(0, ['#8FA3C8', '#D7E6F5'], `<path d="M230 540 Q240 370 340 360 Q440 370 450 540Z" fill="#9C8B7A" stroke="${O}" stroke-width="7"/>${g('r0sq', at(340, 335, squirrel), 1)}<path d="M640 430 H1020 V560 H640Z" fill="#5BAA4A" stroke="${O}" stroke-width="7"/>${RM('r0r', 760, 225)}${g('r0w', water, 1)}${sparks('r0s', [[640, 160], [880, 150], [700, 260]], 1.2)}`);
  const a0 = (tl, a, m, b, r) => {
    tl.set('#r0w', { y: 60 }, a); tl.set('#r0sq', { x: 0, y: 0 }, a); tl.set('#r0rw', { x: 0, rotation: 0 }, a);
    tl.to('#r0w', { y: -30, duration: Math.max(0.8, r - a) }, a); tl.fromTo('#r0sq', { x: -6 }, { x: 6, duration: 0.09, yoyo: true, repeat: rep(r - a, 0.09), immediateRender: false }, a);
    tl.to('#r0rw', { x: -240, rotation: -12, transformOrigin: '50% 100%', duration: 0.6 }, r); tl.to('#r0rw', { x: 0, rotation: 0, duration: 0.8 }, r + 0.8); tl.to('#r0sq', { x: 400, y: -20, duration: 0.8, ease: 'sine.inOut' }, r + 0.8); pop(tl, 'r0s', 3, r + 1.6);
  };
  const bloom = (i, x, y, fruit) => g('r1f' + i, at(x, y, fruit ? `<path d="M0 0 V-80" stroke="#3E8E41" stroke-width="12"/><ellipse cy="-110" rx="62" ry="50" fill="#3FA34D" stroke="${O}" stroke-width="6"/>${[[-28, -112], [20, -126], [18, -90]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="17" fill="#FF9F1C" stroke="${O}" stroke-width="4"/>`).join('')}` : `<path d="M0 0 V-60" stroke="#3E8E41" stroke-width="10"/><g transform="translate(0 -70)">${SH.petal}<g transform="scale(1.6)">${SH.petal}</g></g>`));
  const s1 = scene(1, ['#BDE6FF', '#FFF1C9'], `<rect y="390" width="${W}" height="150" fill="#B08455" stroke="${O}" stroke-width="7"/>${g('r1gr', `<rect y="390" width="${W}" height="150" fill="#5BAA4A" stroke="${O}" stroke-width="7"/>`)}${RM('r1r', 220, 225)}
    ${[[430, 450, 0], [540, 420, 1], [650, 480, 0], [750, 420, 1], [860, 470, 0], [940, 410, 1], [520, 510, 0]].map(([x, y, f], i) => bloom(i, x, y, f)).join('')}${sparks('r1s', [[360, 220], [450, 170], [560, 200]], 1.2)}`);
  const a1 = (tl, a, m, b, r) => {
    tl.set('#r1gr', { opacity: 0 }, a); tl.set([0, 1, 2, 3, 4, 5, 6].map(i => '#r1f' + i), { opacity: 0 }, a); armsDown(tl, 'r1r', a);
    tl.to('#r1r-aR', { rotation: -70, transformOrigin: '20% 5%', duration: 0.4 }, r); pop(tl, 'r1s', 3, r + 0.2); tl.to('#r1gr', { opacity: 1, duration: 0.8 }, r + 0.4);
    for (let i = 0; i < 7; i++) show(tl, '#r1f' + i, r + 0.6 + i * 0.16, { transformOrigin: '50% 100%' });
  };
  const deer = `<ellipse rx="62" ry="38" fill="#C9854A" stroke="${O}" stroke-width="6"/><path d="M-40 28 v50 M-12 34 v46 M20 34 v46 M44 28 v50" stroke="${O}" stroke-width="10"/><path d="M36 -22 L60 -70" stroke="#C9854A" stroke-width="24"/><circle cx="68" cy="-82" r="26" fill="#C9854A" stroke="${O}" stroke-width="6"/><circle cx="76" cy="-86" r="5" fill="${O}"/><path d="M56 -104 l-10 -34 M58 -122 l-20 -8 M74 -106 l8 -34 M78 -124 l18 -10" stroke="${O}" stroke-width="6" fill="none"/>`;
  const s2 = scene(2, ['#FFD9A0', '#FFF4D6'], `<rect y="440" width="${W}" height="100" fill="#7BC67E" stroke="${O}" stroke-width="6"/>${at(170, 265, stand('r2a', { mood: 'sd' }))}${at(830, 265, stand('r2b', { mood: 'sd', top: '#2FA36B' }))}${g('r2d', at(320, 390, deer), 1)}${g('r2r', RM('r2m', 560, 225))}${[0, 1, 2].map(i => g('r2h' + i, at([170, 320, 830][i], [170, 180, 170][i], heartP(0.5)))).join('')}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set(['#r2r', '#r2h0', '#r2h1', '#r2h2'], { opacity: 0 }, a); face(tl, 'r2a', 'sd', a); face(tl, 'r2b', 'sd', a);
    tl.set(['#r2aw', '#r2d', '#r2bw'], { scaleX: -1, transformOrigin: '50% 50%' }, a); tl.set('#r2bw', { scaleX: 1 }, a);
    tl.set('#r2r', { x: 420 }, a); tl.to('#r2r', { opacity: 1, x: 0, duration: 0.9 }, r);
    tl.to(['#r2aw', '#r2d'], { scaleX: 1, duration: 0.3 }, r + 0.7); tl.to('#r2bw', { scaleX: -1, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.7);
    face(tl, 'r2a', 'sm', r + 0.9); face(tl, 'r2b', 'sm', r + 0.9); for (let i = 0; i < 3; i++) show(tl, '#r2h' + i, r + 1.0 + i * 0.15);
  };
  const lampP = `<path d="M-50 0 Q0 46 50 0Z" fill="#C2410C" stroke="${O}" stroke-width="6"/><path d="M0 -4 Q-20 -30 0 -62 Q20 -30 0 -4Z" fill="#FFB703" stroke="${O}" stroke-width="4"/>`;
  const s3 = scene(3, ['#2E2A5B', '#7A5AA6'], `<rect y="440" width="${W}" height="100" fill="#A9713F" stroke="${O}" stroke-width="6"/>${g('r3gl', `<circle cx="500" cy="390" r="200" fill="#FFF36B" opacity=".5"/>`)}${g('r3l', at(500, 420, lampP), 1)}${at(230, 265, stand('r3k', { mood: 'sm' }))}${RM('r3r', 780, 225)}${sparks('r3s', [[420, 200], [580, 180], [500, 100], [660, 290]], 1.2)}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#r3gl', { opacity: 0.15, scale: 0.4, transformOrigin: '50% 50%' }, a); tl.set('#r3kw', { rotation: 0 }, a); folded(tl, 'r3k', a + 0.2);
    bow(tl, 'r3k', r, 0.8); tl.to('#r3gl', { opacity: 0.7, scale: 0.8, duration: 0.5 }, r + 0.3); bow(tl, 'r3k', r + 1.5); tl.to('#r3gl', { opacity: 1, scale: 1.4, duration: 0.6 }, r + 1.8); pop(tl, 'r3s', 4, r + 2.0);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
