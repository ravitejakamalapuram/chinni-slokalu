// Samudra Vasane Devi (Bhoomi Devi morning prayer): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Samudra vasane Devi: we see a round blue-green Earth floating among the stars, then it glows and turns into Bhoomi Devi, and blue ocean waves rise and wrap around her like a flowing sari.
// 1 Parvata stana mandale: we see Bhoomi Devi standing on a flat, empty plain, then green mountains rise up around her one by one like a necklace of hills and sparkle.
// 2 Vishnu patni namastubhyam: we see Bhoomi Devi alone and a child sitting up in bed, then Vishnu appears beside her in a golden glow and the child folds hands and bows to her.
// 3 Pada sparsham kshamasva me: we see the child sitting on the edge of the bed with feet above the floor, then the child touches the floor with a hand, gently steps down, flowers bloom where the foot lands and Bhoomi Devi smiles.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, stars, tx, SH, fig, KID, DEVI, globe, mountain, O } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const rep = (d, p) => Math.max(1, Math.floor(d / p));
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const halo = (id, x, y, r) => `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B0" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r * 0.75}" fill="#FFE066" opacity=".55"/></g>`;
  const BHOOMI = (id, x, y, s, o = {}) => DEVI(id, x, y, s, '#2E9E5B', '#2E86DE', Object.assign({ hold: 'lotus' }, o));
  const VISHNU = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#3456B0', cloth: '#FFC93C', crown: 'kirita', namam: true, hold: 'chakra', holdL: 'conch' }, o));
  const MT = mountain.replace('id="mtn"', '');
  // ocean waves as a band (the sari), clipped to the window
  const sea = (id, y, c, k) => `<g id="${id}${k}"><path d="M-200 ${y} ${[...Array(8)].map(() => 'q45 -30 90 0 q45 30 90 0').join(' ')} V${H + 20} H-200Z" fill="${c}" stroke="${O}" stroke-width="5"/></g>`;
  const bed = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-150" y="-10" width="300" height="60" rx="10" fill="#C8875A" stroke="${O}" stroke-width="6"/><rect x="-150" y="-40" width="300" height="34" rx="12" fill="#F4EBD9" stroke="${O}" stroke-width="5"/><ellipse cx="-110" cy="-46" rx="40" ry="18" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="-146" y="50" width="20" height="40" fill="#8E5A36" stroke="${O}" stroke-width="5"/><rect x="126" y="50" width="20" height="40" fill="#8E5A36" stroke="${O}" stroke-width="5"/></g>`;
  const flowers = (p, pts) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, 0.9, i % 2 ? SH.petal : SH.marigold)}</g>`).join('');
  const room = (id) => `${bg(id, '#FFE7B8', '#FFC98B')}<rect x="60" y="70" width="170" height="150" rx="8" fill="#BDE6FF" stroke="${O}" stroke-width="6"/><circle cx="145" cy="170" r="34" fill="#FFD23F" stroke="${O}" stroke-width="4"/><path d="M145 70 V220 M60 145 H230" stroke="${O}" stroke-width="5"/><rect x="-10" y="470" width="1020" height="80" fill="#B9825A" stroke="${O}" stroke-width="6"/>`;

  // ---------- 0: the Earth becomes Bhoomi Devi, the ocean is her sari ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#0E1A3C', '#28407A')}${stars([[80, 60], [230, 120], [760, 70], [920, 150], [600, 40], [380, 90], [130, 300], [880, 330]], 12)}
    <g id="t0e">${P('', 500, 290, 0.95, globe('t0gl'))}</g>
    ${halo('t0h', 500, 290, 200)}
    <g id="t0d" opacity="0">${BHOOMI('t0b', 500, 240, 0.7)}</g>
    <g id="t0sea" opacity="0">${sea('t0w', 285, '#2E86DE', 0)}${sea('t0w', 330, '#4FB0E6', 1)}</g>
    ${sparks('t0s', [[300, 180], [700, 180], [260, 360], [740, 360], [500, 70]])}
    ${label('t0tx', 'సముద్రమే భూదేవి చీర!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0h', '#t0d', '#t0sea', '#t0tx'], { opacity: 0 }, a); tl.set('#t0e', { opacity: 1, scale: 1, rotation: 0 }, a); tl.set('#t0sea', { y: 200 }, a);
    tl.fromTo('#t0e', { rotation: -6 }, { rotation: 6, transformOrigin: '50% 50%', duration: 1.2, yoyo: true, repeat: rep(r - a, 1.2), ease: 'sine.inOut', immediateRender: false }, a);
    // the Earth glows and turns into Bhoomi Devi
    tl.fromTo('#t0h', { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, r);
    tl.to('#t0e', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.6 }, r + 0.2);
    tl.fromTo('#t0d', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '50% 60%', duration: 0.8, ease: 'back.out(1.5)', immediateRender: false }, r + 0.4);
    // ocean waves rise and wrap around her like a sari
    tl.fromTo('#t0sea', { opacity: 0, y: 200 }, { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out', immediateRender: false }, r + 0.9);
    for (let k = 0; k < 2; k++) tl.fromTo(`#t0w${k}`, { x: -40 + k * 30 }, { x: 40 - k * 30, duration: 0.8 + k * 0.2, yoyo: true, repeat: rep(b - r, 0.8 + k * 0.2), ease: 'sine.inOut', immediateRender: false }, r + 0.9);
    pop(tl, 't0s', 5, r + 1.2);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.4);
  };

  // ---------- 1: mountains rise around her like a necklace ----------
  const mts = [[120, 470, 0.75], [280, 450, 0.6], [720, 450, 0.6], [880, 470, 0.75]];
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#BFE9FF', '#FFF3D6')}<circle cx="840" cy="100" r="50" fill="#FFD23F" stroke="${O}" stroke-width="5"/>
    ${mts.map(([x, y, s], i) => `<g id="t1m${i}" opacity="0">${P('', x, y, s, MT)}</g>`).join('')}
    <path d="M-10 470 Q500 440 1010 470 V550 H-10Z" fill="#8BC34A" stroke="${O}" stroke-width="6"/>
    ${BHOOMI('t1b', 500, 250, 0.55)}
    ${sparks('t1s', [[120, 330], [280, 340], [720, 340], [880, 330]], 0.8)}
    ${label('t1tx', 'కొండలే భూదేవి ఆభరణాలు!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set('#t1tx', { opacity: 0 }, a); face(tl, 't1b', 'op', a);
    mts.forEach((_, i) => tl.set(`#t1m${i}`, { opacity: 0, y: 160 }, a));
    // green mountains rise one by one around her
    mts.forEach((_, i) => tl.fromTo(`#t1m${i}`, { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)', immediateRender: false }, r + [0, 0.25, 0.25, 0][i] + (i % 3 ? 0.3 : 0)));
    face(tl, 't1b', 'sm', r + 0.8);
    tl.to('#t1b-aR', { rotation: -20, transformOrigin: '20% 5%', duration: 0.4, yoyo: true, repeat: 1 }, r + 0.9);
    pop(tl, 't1s', 4, r + 1.0);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 2: Vishnu appears beside her; the child bows ----------
  const s2 = `<g id="sc2" opacity="0">${room('q2')}
    ${halo('t2h', 360, 230, 190)}
    ${BHOOMI('t2b', 280, 220, 0.45)}
    <g id="t2v" opacity="0">${VISHNU('t2vi', 440, 220, 0.45)}</g>
    ${bed(780, 420)}
    <g id="t2c">${KID('t2k', 800, 290, 0.36, { flip: true })}</g>
    ${sparks('t2s', [[250, 90], [470, 90], [360, 60]], 0.8)}
    ${label('t2tx', 'నమస్కారం అమ్మా!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2h', '#t2v', '#t2tx'], { opacity: 0 }, a); tl.set('#t2c', { rotation: 0 }, a);
    face(tl, 't2k', 'op', a); armsDown(tl, 't2k', a);
    // Vishnu appears beside Bhoomi Devi in a golden glow
    tl.fromTo('#t2h', { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, r);
    tl.fromTo('#t2v', { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.6)', immediateRender: false }, r + 0.1);
    pop(tl, 't2s', 3, r + 0.5);
    // the child smiles, folds hands and bows to her
    face(tl, 't2k', 'sm', r + 0.7); folded(tl, 't2k', r + 0.8);
    tl.to('#t2c', { rotation: -12, transformOrigin: '50% 100%', duration: 0.4, yoyo: true, repeat: 1 }, r + 1.3);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 3: touch the floor, step down gently, flowers bloom ----------
  const s3 = `<g id="sc3" opacity="0">${room('q3')}
    <g id="t3bd">${BHOOMI('t3b', 150, 290, 0.32)}</g>
    ${bed(660, 420)}
    <g id="t3c">${KID('t3k', 760, 290, 0.36)}</g>
    <g id="t3tch" opacity="0"><circle cx="560" cy="476" r="30" fill="#FFF3B0" opacity=".8"/></g>
    ${flowers('t3f', [[470, 470], [530, 488], [590, 470], [500, 500], [570, 502]])}
    ${label('t3tx', 'క్షమించు భూమాతా!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3tch', '#t3tx'], { opacity: 0 }, a); tl.set('#t3c', { x: 0, y: 0, rotation: 0 }, a);
    for (let i = 0; i < 5; i++) tl.set(`#t3f${i}`, { opacity: 0, scale: 0 }, a);
    face(tl, 't3k', 'op', a); face(tl, 't3b', 'op', a); armsDown(tl, 't3k', a);
    // the child bends and touches the floor with a hand
    tl.to('#t3c', { x: -90, rotation: -30, transformOrigin: '50% 100%', duration: 0.5 }, r - 0.6);
    tl.to('#t3k-aR', { rotation: -70, transformOrigin: '20% 5%', duration: 0.4 }, r - 0.4);
    tl.fromTo('#t3tch', { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, r);
    // ...then steps down gently onto the floor
    tl.to('#t3c', { x: -230, y: 88, rotation: 0, duration: 0.7, ease: 'power1.inOut' }, r + 0.4);
    tl.set('#t3k-aR', { rotation: 0 }, r + 0.6);
    // flowers bloom where the foot lands; Bhoomi Devi smiles
    for (let i = 0; i < 5; i++) tl.fromTo(`#t3f${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 1.0 + i * 0.1);
    face(tl, 't3b', 'sm', r + 1.1); face(tl, 't3k', 'sm', r + 1.1); folded(tl, 't3k', r + 1.3);
    tl.to('#t3bd', { y: -10, duration: 0.3, yoyo: true, repeat: 3 }, r + 1.1);
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.3);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
