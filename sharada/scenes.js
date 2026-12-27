// sharada: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a child alone, then Sharada Devi appears on her lotus, smiles, and the child bows.
// 1 we see a dark mountain temple, then the sun rises and the snowy Kashmir temple lights up.
// 2 we see the sun sets and rises again and again while the child keeps coming back to pray.
// 3 we see Devi gives the child a book, it opens, letters glow and the child is happy.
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
  const devi = (id, x, y, s = 0.68) => at(x, y, fig({ id, x: 0, y: 0, s, skin: '#F0BE96', cloth: '#FFFFFF', top: '#F4C542', drape: '#FFFFFF', female: true, crown: 'crown' }));
  const lotus = `${[-70, -40, 0, 40, 70].map(d => `<path d="M0 0 Q-34 -50 0 -100 Q34 -50 0 0Z" fill="#FF8FB1" stroke="${O}" stroke-width="6" transform="rotate(${d})"/>`).join('')}<ellipse cy="4" rx="100" ry="20" fill="#FF6F9C" stroke="${O}" stroke-width="6"/>`;
  const peaks = `<path d="M-20 440 L160 150 L330 440Z M250 440 L520 80 L800 440Z M640 440 L860 170 L1040 440Z" fill="#6D7FB8" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M111 230 L160 150 L211 235 L160 215Z M450 172 L520 80 L596 180 L520 156Z M805 244 L860 170 L913 248 L860 230Z" fill="#fff" stroke="${O}" stroke-width="5"/>`;
  const temple = `<rect x="-90" y="-110" width="180" height="110" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-115 -106 Q-60 -130 -40 -190 L0 -250 L40 -190 Q60 -130 115 -106Z" fill="#C0553A" stroke="${O}" stroke-width="7"/><circle cy="-262" r="14" fill="#FFD23F" stroke="${O}" stroke-width="5"/><rect x="-30" y="-80" width="60" height="80" rx="28" fill="#7A2E0B" stroke="${O}" stroke-width="6"/>`;
  const s0 = scene(0, ['#FFF1C9', '#FFD9A0'], `${floor2}${g('s0d', `${at(690, 440, lotus)}${devi('s0m', 690, 190)}`)}${at(300, 265, stand('s0k', { mood: 'sm' }))}${sparks('s0s', [[560, 150], [840, 140], [620, 300], [860, 320]], 1.3)}`);
  const a0 = (tl, a, m, b, r) => {
    tl.set('#s0d', { opacity: 0, y: 80 }, a); tl.to('#s0d', { opacity: 1, y: 0, duration: 0.9, ease: 'back.out(1.4)' }, r); pop(tl, 's0s', 4, r + 0.5);
    folded(tl, 's0k', r + 0.8); bow(tl, 's0k', r + 1.1);
  };
  const s1 = scene(1, ['#9AD7F5', '#FFE9C9'], `${g('s1sun', sun('s1su', 250, 140, 0.9), 1)}${peaks}<rect y="440" width="${W}" height="100" fill="#fff" stroke="${O}" stroke-width="6"/>${at(520, 450, temple)}${g('s1n', `<rect width="${W}" height="${H}" fill="#10142F" opacity=".55"/>`, 1)}${g('s1l', tx('కాశ్మీరం', 800, 190, 58))}${sparks('s1s', [[440, 200], [610, 180], [520, 130], [700, 300]], 1.3)}`);
  const a1 = (tl, a, m, b, r) => {
    tl.set('#s1sun', { y: 250 }, a); tl.set('#s1n', { opacity: 1 }, a); tl.set('#s1l', { opacity: 0 }, a);
    tl.to('#s1sun', { y: 0, duration: 1.3, ease: 'sine.out' }, r); tl.to('#s1n', { opacity: 0, duration: 1.2 }, r + 0.2); show(tl, '#s1l', r + 1.0); pop(tl, 's1s', 4, r + 1.1);
  };
  const s2 = scene(2, ['#BDE6FF', '#FFF1C9'], `${floor2}${g('s2sun', sun('s2su', 500, 150, 0.7), 1)}${g('s2n', `<rect width="${W}" height="440" fill="#10142F" opacity=".65"/>`)}${at(300, 265, stand('s2k', { mood: 'sm' }))}${g('s2b', at(420, 400, ST.book()), 1)}${devi('s2m', 750, 225)}
    ${[0, 1, 2].map(i => g('s2d' + i, tx(['సోమ', 'మంగళ', 'బుధ'][i], 300 + i * 200, 170, 48))).join('')}`);
  const a2 = (tl, a, m, b, r) => {
    tl.set('#s2n', { opacity: 0 }, a); tl.set([0, 1, 2].map(i => '#s2d' + i), { opacity: 0 }, a); tl.set('#s2sun', { x: 0, y: 0 }, a); folded(tl, 's2k', a + 0.3);
    const step = Math.max(0.7, Math.min(1.3, (b - a - 0.9) / 3));
    [0, 1, 2].forEach(i => { const t = a + 0.5 + i * step; show(tl, '#s2d' + i, t); bow(tl, 's2k', t, step * 0.45);
      tl.to('#s2sun', { y: 320, duration: step * 0.4 }, t + step * 0.35); tl.to('#s2n', { opacity: 1, duration: step * 0.3 }, t + step * 0.45);
      tl.to('#s2sun', { y: 0, duration: step * 0.25 }, t + step * 0.75); tl.to('#s2n', { opacity: 0, duration: step * 0.25 }, t + step * 0.75); });
  };
  const s3 = scene(3, ['#FFE7B8', '#FFB36B'], `${floor2}${at(730, 440, lotus)}${devi('s3m', 730, 190)}${at(280, 265, stand('s3k', { mood: 'sd' }))}${g('s3b', at(620, 310, ST.book()), 1)}
    ${['అ', 'ఆ', 'ఇ', 'ఈ'].map((c, i) => g('s3l' + i, tx(c, [220, 320, 420, 510][i], [250, 180, 220, 160][i], 84))).join('')}${sparks('s3s', [[150, 130], [470, 220], [860, 130], [600, 100]], 1.3)}`);
  const a3 = (tl, a, m, b, r) => {
    tl.set('#s3b', { x: 0, y: 0, scale: 0.6, transformOrigin: '50% 50%' }, a); tl.set([0, 1, 2, 3].map(i => '#s3l' + i), { opacity: 0 }, a); face(tl, 's3k', 'sd', a); armsDown(tl, 's3k', a);
    tl.to('#s3b', { x: -270, y: 40, scale: 1.3, duration: 1.0, ease: 'sine.inOut' }, r); face(tl, 's3k', 'sm', r + 0.9); arms(tl, 's3k', 55, r + 0.5);
    for (let i = 0; i < 4; i++) show(tl, '#s3l' + i, r + 1.0 + i * 0.18); pop(tl, 's3s', 4, r + 1.3);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { tl.set('#sc' + i, { opacity: 1 }, a); f(tl, a, m, b, when(a, m, b)); }) };
})();
