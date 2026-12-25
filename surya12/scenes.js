// Surya 12 Names: one picture-story per line, drawn in a 1000x540 window (#vis); a counter 1-12 fills as names are said.
// 0 Mitraya Ravaye Suryaya: we see a child asleep in the dark, then the sun peeks over the hills like a friend and the child wakes and stretches.
// 1 Bhanave Khagaya Pushne: we see closed buds and a tiny sprout, then the sun rides past on its seven-horse chariot, flowers open and the sprout grows.
// 2 Hiranyagarbhaya Marichaye Adityaya: we see a dull grey egg shape in dim light, then it turns gold, rays stream out and birds and children come to play.
// 3 Savitre Arkaya Bhaskaraya: we see a child holding a water pot low, then the child offers water, the sun smiles back and the village shines.
const SC = (() => {
  const { P, tx, SH, fig, KID, tree, birdIn, sunFace, O, GD, RD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const rep = (d, p) => Math.max(1, Math.floor(d / p));
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const showL = (tl, id, t) => tl.fromTo(`#${id}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, t);
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const GIRL = (id, x, y, s, o = {}) => KID(id, x, y, s, Object.assign({ female: true, top: '#C77DFF', cloth: '#FFD6E7', crown: 'none' }, o));
  const hills = (y, c) => `<path d="M-20 ${y} Q120 ${y - 90} 260 ${y - 20} Q420 ${y - 120} 600 ${y - 30} Q760 ${y - 110} 1020 ${y - 20} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const rect = (id, c, op) => `<rect id="${id}" width="${W}" height="${H}" fill="${c}" opacity="${op}"/>`;
  const sun = (id, x, y, s) => P(id, x, y, 1, P('', 0, 0, s, sunFace));
  const rays = (n, len, op) => [...Array(n)].map((_, i) => `<path d="M0 0 L-24 -${len} L24 -${len}Z" fill="#FFE066" opacity="${op}" transform="rotate(${i * 360 / n})"/>`).join('');
  // 12-name counter: the first 3*k dots are already lit, this scene's 3 light one by one
  const count = (p, k) => `<g>${[...Array(12)].map((_, i) => { const x = 192 + i * 56; return `<circle cx="${x}" cy="506" r="22" fill="#FFF8E6" stroke="${O}" stroke-width="4"/><g id="${p}d${i}" opacity="${i < 3 * k ? 1 : 0}"><circle cx="${x}" cy="506" r="22" fill="#FF9F1C" stroke="${O}" stroke-width="4"/></g><text x="${x}" y="515" text-anchor="middle" font-size="26" font-weight="800" fill="${O}">${i + 1}</text>`; }).join('')}</g>`;
  const tick = (tl, p, k, a, r) => { for (let i = 3 * k; i < 3 * k + 3; i++) { tl.set(`#${p}d${i}`, { opacity: 0 }, a); tl.fromTo(`#${p}d${i}`, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, a + 0.3 + (i - 3 * k) * Math.max(0.3, (r - a) / 3)); } };
  const up = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: -130, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: 130, transformOrigin: '80% 5%', duration: 0.4 }, t); };

  // ---------- 0: the sun rises like a friend and wakes the child ----------
  const s0 = `<g id="sc0" opacity="0">${bg('g0', '#8FD3FF', '#FFE3A8')}${rect('s0night', '#171448', 1)}
    <g id="s0sunW">${sun('s0sun', 690, 260, 0.5)}</g>
    ${hills(390, '#5E9E62')}${grass(450, '#7CC46A')}
    ${KID('s0k', 300, 300, 0.45, { mood: 'sd', eyes: 'closed' })}
    <g id="s0z">${tx('z z z', 390, 250, 48, '#FFFFFF', 7)}</g>
    ${sparks('s0s', [[150, 170], [480, 140], [870, 150]])}
    ${count('s0', 0)}${label('s0tx', 'సూర్యుడు మన స్నేహితుడు!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set('#s0night', { opacity: 0.85 }, a); tl.set('#s0sunW', { y: 320 }, a); tl.set('#s0tx', { opacity: 0 }, a); tl.set('#s0z', { opacity: 1 }, a); tl.set('#s0k', { rotation: 14, transformOrigin: '50% 100%' }, a);
    face(tl, 's0k', 'sd', a); tl.set('#s0k-ec', { opacity: 1 }, a); tl.set('#s0k-eo', { opacity: 0 }, a); armsDown(tl, 's0k', a);
    tick(tl, 's0', 0, a, r);
    tl.to('#s0sunW', { y: 0, duration: 1.4, ease: 'sine.out' }, r - 0.5);
    tl.to('#s0night', { opacity: 0, duration: 1.2 }, r - 0.3);
    tl.set('#s0z', { opacity: 0 }, r); tl.set('#s0k-ec', { opacity: 0 }, r + 0.5); tl.set('#s0k-eo', { opacity: 1 }, r + 0.5);
    tl.to('#s0k', { rotation: 0, transformOrigin: '50% 100%', duration: 0.4 }, r + 0.5); face(tl, 's0k', 'sm', r + 0.6); up(tl, 's0k', r + 0.8);
    tl.fromTo('#s0sun', { rotation: -10 }, { rotation: 10, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: rep(b - r - 1, 0.4), immediateRender: false }, r + 0.9);
    pop(tl, 's0s', 3, r + 1.0); showL(tl, 's0tx', r + 1.0);
  };

  // ---------- 1: the sun rides across the sky; flowers open, a sprout grows ----------
  const horse = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 30 L6 -6 Q14 -34 40 -26 L56 -8 Q48 4 34 -2 L28 30Z" fill="#FFF8EE" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M12 -28 l4 -16 l12 14" fill="#C8662F" stroke="${O}" stroke-width="4"/><circle cx="32" cy="-14" r="4" fill="${O}"/></g>`;
  const petals = (c) => [0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-34" rx="20" ry="32" fill="${c}" stroke="${O}" stroke-width="5" transform="rotate(${a})"/>`).join('') + `<circle r="18" fill="#FFD23F" stroke="${O}" stroke-width="5"/>`;
  const stem = `<path d="M0 0 V80" stroke="#2F7D3A" stroke-width="12"/>`;
  const s1 = `<g id="sc1" opacity="0">${bg('g1', '#8FD3FF', '#E8F8FF')}
    <g id="s1car">${sun('s1sun', 250, 165, 0.3)}<path d="M190 215 H310 L292 252 H208Z" fill="${GD}" stroke="${O}" stroke-width="6"/><circle cx="215" cy="258" r="24" fill="#E63946" stroke="${O}" stroke-width="6"/><circle cx="288" cy="258" r="24" fill="#E63946" stroke="${O}" stroke-width="6"/>${[...Array(7)].map((_, i) => horse(318 + i * 22, 222 - (i % 2) * 20)).join('')}</g>
    ${grass(430, '#7CC46A')}
    ${[[180, '#FF6FA0'], [340, '#C77DFF'], [500, '#FF8C1A']].map(([x, c], i) => `<g transform="translate(${x} 380)">${stem}<g id="s1f${i}">${petals(c)}</g></g>`).join('')}
    <g transform="translate(720 450)"><g id="s1sp"><path d="M0 0 V-120" stroke="#2F7D3A" stroke-width="14"/><path d="M0 -70 Q-70 -110 -88 -60 Q-44 -36 0 -70Z M0 -104 Q64 -156 92 -102 Q48 -70 0 -104Z" fill="#6BBF59" stroke="${O}" stroke-width="5"/></g></g>
    ${count('s1', 1)}${label('s1tx', 'వెలుగుతో అన్నీ పెరుగుతాయి!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set('#s1tx', { opacity: 0 }, a); tl.set('#s1car', { x: -170 }, a);
    tl.set(['#s1f0', '#s1f1', '#s1f2'], { scale: 0.3, svgOrigin: '0 0' }, a); tl.set('#s1sp', { scale: 0.3, svgOrigin: '0 0' }, a);
    tick(tl, 's1', 1, a, r);
    tl.to('#s1car', { x: 360, duration: Math.max(1, b - a), ease: 'none' }, a);
    [0, 1, 2].forEach(i => tl.to(`#s1f${i}`, { scale: 1, svgOrigin: '0 0', duration: 0.6, ease: 'back.out(2)' }, r + i * 0.3));
    tl.to('#s1sp', { scale: 1.3, svgOrigin: '0 0', duration: 1.2, ease: 'back.out(1.5)' }, r + 0.3);
    showL(tl, 's1tx', r + 0.9);
  };

  // ---------- 2: a golden egg of light pours rays; birds and children come out to play ----------
  const s2 = `<g id="sc2" opacity="0">${bg('g2', '#FFE9BF', '#FFC27A')}
    <g transform="translate(500 230)"><g id="s2rays" opacity="0">${rays(16, 620, 0.8)}</g></g>
    <g id="s2egg"><ellipse cx="500" cy="230" rx="100" ry="135" fill="#FFC93C" stroke="${O}" stroke-width="7"/><ellipse cx="465" cy="185" rx="26" ry="44" fill="#FFF3B0" opacity=".8"/></g>
    <g id="s2grey"><ellipse cx="500" cy="230" rx="102" ry="137" fill="#8A8494" stroke="${O}" stroke-width="7"/></g>
    ${grass(430, '#7CC46A')}
    ${rect('s2dim', '#2A2150', 0.45)}
    <g id="s2k1" opacity="0">${KID('s2a', 215, 300, 0.4)}</g><g id="s2k2" opacity="0">${GIRL('s2b', 785, 300, 0.4)}</g>
    ${[[170, 150], [330, 100], [690, 120]].map(([x, y], i) => `<g id="s2bd${i}" opacity="0">${P('', x, y, 2, birdIn('#FF6FA0'))}</g>`).join('')}
    ${count('s2', 2)}${label('s2tx', 'బంగారు కిరణాలు!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#s2rays', '#s2k1', '#s2k2', '#s2bd0', '#s2bd1', '#s2bd2', '#s2tx'], { opacity: 0 }, a); tl.set('#s2grey', { opacity: 1 }, a); tl.set('#s2dim', { opacity: 0.45 }, a);
    tick(tl, 's2', 2, a, r);
    tl.to(['#s2grey', '#s2dim'], { opacity: 0, duration: 0.8 }, r);
    tl.fromTo('#s2rays', { opacity: 0, scale: 0.1, rotation: 0, svgOrigin: '0 0' }, { opacity: 1, scale: 1, rotation: 30, svgOrigin: '0 0', duration: Math.max(1.2, b - r - 0.2), immediateRender: false }, r + 0.2);
    ['#s2k1', '#s2k2', '#s2bd0', '#s2bd1', '#s2bd2'].forEach((k, i) => tl.fromTo(k, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, r + 0.5 + i * 0.15));
    up(tl, 's2a', r + 1.1); up(tl, 's2b', r + 1.2);
    showL(tl, 's2tx', r + 1.0);
  };

  // ---------- 3: the child offers water; the sun smiles and the whole village shines ----------
  const house = (x, p) => `<g transform="translate(${x} 440)"><path d="M-60 0 V-80 H60 V0Z" fill="#D9A066" stroke="${O}" stroke-width="5"/><path d="M-78 -74 L0 -136 L78 -74Z" fill="#C8553D" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="-18" y="-52" width="36" height="52" fill="#6B3A1E"/><g id="${p}" opacity="0"><rect x="-18" y="-52" width="36" height="52" fill="#FFE066" stroke="${O}" stroke-width="4"/></g></g>`;
  const s3 = `<g id="sc3" opacity="0">${bg('g3', '#FFB08A', '#FFE9BF')}${rect('s3dim', '#3A2560', 0.4)}
    <g transform="translate(500 190)"><g id="s3rays" opacity="0">${rays(14, 420, 0.6)}</g></g>
    ${sun('s3sun', 500, 190, 0.42)}
    ${grass(440, '#7CC46A')}${house(720, 's3h0')}${house(880, 's3h1')}
    ${KID('s3k', 270, 295, 0.46)}
    <g id="s3pot"><g transform="translate(270 270)"><path d="M-34 -18 Q-46 30 0 38 Q46 30 34 -18Z" fill="${GD}" stroke="${O}" stroke-width="6"/><rect x="-24" y="-30" width="48" height="14" rx="6" fill="${GD}" stroke="${O}" stroke-width="5"/></g></g>
    ${[0, 1, 2, 3, 4].map(i => `<g id="s3w${i}" opacity="0">${P('', 318, 290, 1, SH.drop)}</g>`).join('')}
    ${count('s3', 3)}${label('s3tx', 'సూర్యాయ నమః!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#s3rays', '#s3h0', '#s3h1', '#s3tx', '#s3w0', '#s3w1', '#s3w2', '#s3w3', '#s3w4'], { opacity: 0 }, a); tl.set('#s3dim', { opacity: 0.4 }, a); tl.set('#s3pot', { y: 110, rotation: 0 }, a); armsDown(tl, 's3k', a); face(tl, 's3k', 'sm', a);
    tick(tl, 's3', 3, a, r);
    // before: pot held low; meaning: lifted, water poured, sun answers
    up(tl, 's3k', r - 0.4); tl.to('#s3pot', { y: -60, duration: 0.5 }, r - 0.4); tl.to('#s3pot', { rotation: 70, transformOrigin: '50% 50%', duration: 0.4 }, r + 0.2);
    for (let i = 0; i < 5; i++) tl.fromTo(`#s3w${i}`, { opacity: 1, x: 0, y: -100 }, { x: 70, y: 150, duration: 0.7, ease: 'power1.in', repeat: rep(b - r - 0.6, 0.7) - 1, immediateRender: false }, r + 0.5 + i * 0.14);
    tl.to('#s3dim', { opacity: 0, duration: 1.0 }, r + 0.6); tl.fromTo('#s3rays', { opacity: 0, rotation: 0, svgOrigin: '0 0' }, { opacity: 1, rotation: 40, svgOrigin: '0 0', duration: Math.max(1, b - r - 0.8), immediateRender: false }, r + 0.7);
    tl.fromTo('#s3sun', { scale: 1 }, { scale: 1.2, transformOrigin: '50% 50%', duration: 0.45, yoyo: true, repeat: 3, immediateRender: false }, r + 0.9);
    tl.to(['#s3h0', '#s3h1'], { opacity: 1, duration: 0.3, stagger: 0.25 }, r + 1.1);
    showL(tl, 's3tx', r + 1.2);
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts };
})();
