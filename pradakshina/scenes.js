// pradakshina: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a sad child with grey clouds of old mistakes behind, then the child folds hands at the temple door.
// 1 we see old faded clouds float up and the child starts walking round the shrine.
// 2 we see as the child walks, the grey clouds break one by one into flower petals.
// 3 we see each step lights a lamp, the circle completes and the child smiles, light and happy.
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

  const ground = `<rect y="400" width="${W}" height="140" fill="#D9A06E" stroke="${O}" stroke-width="6"/>`;
  const shrine = `<rect x="-95" y="-150" width="190" height="150" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-120 -146 Q-60 -170 -44 -230 L0 -290 L44 -230 Q60 -170 120 -146Z" fill="#C0553A" stroke="${O}" stroke-width="7"/><circle cy="-302" r="14" fill="#FFD23F" stroke="${O}" stroke-width="5"/><rect x="-38" y="-105" width="76" height="105" rx="34" fill="#7A2E0B" stroke="${O}" stroke-width="6"/><circle cy="-45" r="14" fill="#FFD23F"/>`;
  const brokenPot = `<path d="M-30 -20 Q-50 34 0 36 Q50 34 30 -20 L12 -2 L0 -22 L-12 0Z" fill="#8E8A96" stroke="${O}" stroke-width="5"/>`;
  const plucked = `<path d="M-24 30 L14 -4" stroke="${O}" stroke-width="7"/><g transform="translate(20 -12)">${[0, 72, 144, 216, 288].map(d => `<ellipse rx="10" ry="18" cy="-16" fill="#A7A3AE" stroke="${O}" stroke-width="4" transform="rotate(${d})"/>`).join('')}<circle r="9" fill="#77737F"/></g>`;
  const smudge = (id, x, y, inner, op = 1) => `<g id="${id}" opacity="${op}"><g transform="translate(${x} ${y})">${[[-40, 6, 52], [20, -22, 58], [46, 16, 46], [-6, 24, 56]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#77737F" opacity=".75"/>`).join('')}${inner}</g></g>`;
  const petals = (id, x, y) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y})">${[[-50, 0], [10, -40], [50, 20], [-10, 34]].map(([a, b]) => `<g transform="translate(${a} ${b}) scale(1.4)">${ST.SH.petal}</g>`).join('')}</g></g>`;
  const path = `<ellipse cx="500" cy="440" rx="270" ry="66" fill="none" stroke="#FFF4D6" stroke-width="9" stroke-dasharray="24 20"/><path d="M490 488 l34 -18 v36Z" fill="#FFF4D6"/>`;
  const walker = (id, o) => at(720, 320, `<g id="${id}m">${stand(id, o)}</g>`);
  const walk = (tl, id, to, t, d) => { tl.to(`#${id}m`, { x: to, duration: d, ease: 'none' }, t); tl.fromTo(`#${id}w`, { y: 0 }, { y: -18, duration: 0.25, yoyo: true, repeat: rep(d, 0.25), immediateRender: false }, t); };
  const s0 = scene(0, ['#BDE6FF', '#FFF1C9'], `${ground}${at(690, 410, shrine)}${smudge('p0a', 150, 230, brokenPot)}${smudge('p0b', 270, 140, plucked)}${at(420, 300, stand('p0k', { mood: 'sd' }))}`);
  const a0 = (tl, a, m, b, r) => {
    face(tl, 'p0k', 'sd', a); armsDown(tl, 'p0k', a); tl.fromTo(['#p0a', '#p0b'], { x: -40 }, { x: 0, duration: 0.8, immediateRender: false }, a);
    tl.to('#p0kw', { x: 70, duration: 0.8 }, r); folded(tl, 'p0k', r + 0.7); bow(tl, 'p0k', r + 1.1); face(tl, 'p0k', 'sm', r + 1.3);
  };
  const s1 = scene(1, ['#BDE6FF', '#FFF1C9'], `${ground}${at(500, 410, shrine)}${path}${smudge('p1a', 160, 200, brokenPot)}${smudge('p1b', 320, 110, plucked)}${smudge('p1c', 700, 120, '')}${smudge('p1d', 860, 220, '')}${walker('p1k', { mood: 'sm' })}`);
  const a1 = (tl, a, m, b, r) => {
    ['a', 'b', 'c', 'd'].forEach((c, i) => tl.fromTo('#p1' + c, { opacity: 0, y: 160 }, { opacity: 0.6, y: 0, duration: 1.0, immediateRender: false }, a + 0.3 + i * 0.2));
    tl.set('#p1km', { x: 0 }, a); folded(tl, 'p1k', a + 0.1); walk(tl, 'p1k', -440, r, Math.max(1.4, b - r - 0.2));
  };
  const s2 = scene(2, ['#9AD7F5', '#FFF4D6'], `${ground}${at(500, 410, shrine)}${path}${smudge('p2a', 160, 200, brokenPot)}${smudge('p2b', 320, 110, plucked)}${smudge('p2c', 700, 120, '')}${smudge('p2d', 860, 220, '')}${petals('p2pa', 160, 200)}${petals('p2pb', 320, 110)}${petals('p2pc', 700, 120)}${petals('p2pd', 860, 220)}${walker('p2k', { mood: 'sm' })}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set('#p2km', { x: 0 }, a); folded(tl, 'p2k', a + 0.1); walk(tl, 'p2k', -440, a + 0.3, Math.max(1.6, b - a - 0.5));
    ['a', 'b', 'c', 'd'].forEach((c, i) => { const t = r + i * 0.3; tl.set('#p2' + c, { opacity: 1 }, a); tl.set('#p2p' + c, { opacity: 0, y: 0 }, a);
      tl.to('#p2' + c, { opacity: 0, duration: 0.3 }, t); tl.to('#p2p' + c, { opacity: 1, duration: 0.2 }, t + 0.1); tl.to('#p2p' + c, { y: 60, duration: 1.0, ease: 'sine.in' }, t + 0.3); });
  };
  const lampX = [770, 660, 500, 340, 230, 300, 500, 700];
  const lampY = [440, 490, 506, 490, 440, 396, 376, 396];
  const s3 = scene(3, ['#2E2A5B', '#B86B7A'], `${ground}${g('p3gl', `<circle cx="500" cy="300" r="250" fill="#FFF36B" opacity=".4"/>`)}${at(500, 410, shrine)}${path}${lampX.map((x, i) => g('p3l' + i, diya(x, lampY[i], 0.8))).join('')}${walker('p3k', { mood: 'sm' })}${sparks('p3s', [[220, 200], [330, 100], [700, 110], [830, 220]], 1.4)}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#p3km', { x: 0 }, a); tl.set('#p3gl', { opacity: 0 }, a); tl.set(lampX.map((_, i) => '#p3l' + i), { opacity: 0 }, a); folded(tl, 'p3k', a + 0.1);
    walk(tl, 'p3k', -440, a + 0.3, Math.max(1.6, r - a + 0.6)); lampX.forEach((_, i) => show(tl, '#p3l' + i, a + 0.5 + i * Math.max(0.15, (r - a) / 8), { transformOrigin: '50% 100%' }));
    tl.to('#p3gl', { opacity: 1, duration: 0.8 }, r + 0.6); arms(tl, 'p3k', 60, r + 0.9); pop(tl, 'p3s', 4, r + 0.9);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
