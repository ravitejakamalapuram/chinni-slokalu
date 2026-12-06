// Ugram Veeram Mahavishnum (Narasimha mantra): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Ugram veeram mahavishnum: we see little Prahlada alone and scared in a dark palace hall beside a stone pillar, then the pillar cracks, golden light pours out and brave Narasimha bursts out with a mighty roar.
// 1 Jvalantam sarvatomukham: we see Narasimha standing in the hall with dark shadows in every corner, then fiery rays blaze from him in every direction, the shadows melt and the whole hall turns bright and golden.
// 2 Nrisimham bhishanam bhadram: we see the angry king raising his mace at Prahlada, then Narasimha roars, the king drops his mace and shrinks back in fear, and Narasimha gently lifts Prahlada into his arm and the boy smiles.
// 3 Mrityumrityum namamyaham: we see a dark storm cloud with scary eyes over three frightened children, then Narasimha's light shines, the cloud melts into blue sky and the children fold their hands and bow as flowers fall.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
// GRAW is the hero drawing (template/characters/narasimha.svg), injected by build_ugr.sh.
const SC = (() => {
  const { P, stars, tx, SH, fig, KID, NARA, O, GD, RD } = ST;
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
  // Hiranyakashipu, the angry asura king (mace in hand)
  const KING = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#5E7D4A', cloth: '#7A1F3D', top: '#5E7D4A', crown: 'crown', hold: 'mace', mood: 'op' }, o));
  // the palace hall: dark walls, side columns, floor; `lit` is a golden overlay faded in when light fills the hall
  const hall = (id, dark = '#2B2140', dark2 = '#4A3560') => `${bg(id, dark, dark2)}
    ${[60, 940].map(x => `<rect x="${x - 34}" y="90" width="68" height="390" fill="#6E5A7E" stroke="${O}" stroke-width="6"/><rect x="${x - 46}" y="78" width="92" height="22" fill="#8E7AA0" stroke="${O}" stroke-width="5"/>`).join('')}
    <path d="M0 40 Q500 0 1000 40" fill="none" stroke="#8E7AA0" stroke-width="14"/>
    <rect x="-10" y="470" width="1020" height="80" fill="#5A4636" stroke="${O}" stroke-width="6"/>${[100, 260, 420, 580, 740, 900].map(x => `<path d="M${x} 470 l-30 70" stroke="${O}" stroke-width="3" opacity=".4"/>`).join('')}`;
  const lit = (id) => `<g id="${id}" opacity="0"><rect width="${W}" height="${H}" fill="#FFD36B" opacity=".55"/><rect x="-10" y="470" width="1020" height="80" fill="#C98F4A" opacity=".6"/></g>`;
  const rays = (id, cx, cy, n = 12, len = 520) => `<g id="${id}" opacity="0"><g transform="translate(${cx} ${cy})"><g id="${id}r">${[...Array(n)].map((_, i) => `<path d="M0 0 L${-28} ${-len} L28 ${-len}Z" fill="#FFE27A" opacity=".55" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="150" fill="#FFF3B0" opacity=".55"/></g></g></g>`;

  // ---------- 0: the pillar cracks and Narasimha bursts out ----------
  const pillar = `<g transform="translate(600 470)"><g id="t0pl"><path d="M-70 0 V-370 H0 L-10 -300 L8 -220 L-8 -140 L6 -60 L0 0Z" fill="#B8A890" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><rect x="-84" y="-392" width="84" height="26" fill="#CFC2A8" stroke="${O}" stroke-width="5"/></g>
    <g id="t0pr"><path d="M70 0 V-370 H0 L-10 -300 L8 -220 L-8 -140 L6 -60 L0 0Z" fill="#B8A890" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><rect x="0" y="-392" width="84" height="26" fill="#CFC2A8" stroke="${O}" stroke-width="5"/></g>
    <g id="t0ck" opacity="0"><path d="M0 -370 L-10 -300 L8 -220 L-8 -140 L6 -60 L0 0" fill="none" stroke="#FFF3B0" stroke-width="10" stroke-linejoin="round"/><path d="M-10 -300 l-30 -20 M8 -220 l34 -14 M-8 -140 l-34 10" stroke="#FFE27A" stroke-width="6" stroke-linecap="round"/></g></g>`;
  const s0 = `<g id="sc0" opacity="0">${hall('q0')}${stars([[200, 60], [820, 50]], 6)}
    ${rays('t0ry', 600, 290, 12)}
    <g id="t0n" opacity="0"><g transform="translate(600 0)">${NARA('t0nn', 0, 250, 0.7)}</g></g>
    ${pillar}
    <g transform="translate(230 0)"><g id="t0kw">${KID('t0k', 0, 330, 0.45, { mood: 'sd' })}</g></g>
    ${sparks('t0s', [[480, 180], [720, 170], [500, 380], [730, 400]])}
    ${label('t0tx', 'ఉగ్ర వీర మహావిష్ణువు!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0ry', '#t0n', '#t0ck', '#t0tx'], { opacity: 0 }, a); tl.set('#t0n', { y: 0 }, a);
    tl.set(['#t0pl', '#t0pr'], { x: 0, opacity: 1, rotation: 0 }, a);
    face(tl, 't0k', 'sd', a); armsDown(tl, 't0k', a); face(tl, 't0nn', 'op', a);
    // the boy trembles alone in the dark
    tl.fromTo('#t0kw', { x: -3 }, { x: 3, duration: 0.12, yoyo: true, repeat: rep(r - a, 0.12), ease: 'none', immediateRender: false }, a);
    // the pillar cracks, light pours out, the halves fall apart and Narasimha leaps out roaring
    tl.fromTo('#t0ck', { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, r);
    tl.fromTo('#t0ry', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.5, immediateRender: false }, r + 0.25);
    tl.to('#t0pl', { x: -160, rotation: -14, opacity: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'power2.in' }, r + 0.5);
    tl.to('#t0pr', { x: 160, rotation: 14, opacity: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'power2.in' }, r + 0.5);
    tl.set('#t0ck', { opacity: 0 }, r + 0.6);
    tl.fromTo('#t0n', { opacity: 0, y: 140 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)', immediateRender: false }, r + 0.6);
    tl.to('#t0n', { y: -16, duration: 0.18, yoyo: true, repeat: 3 }, r + 1.2);
    pop(tl, 't0s', 4, r + 0.8);
    face(tl, 't0nn', 'sm', r + 2);
    face(tl, 't0k', 'op', r + 1);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 1: his blazing light reaches every corner ----------
  const shadow = (id, x, y, s) => `<g id="${id}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 40 Q-110 -60 -30 -80 Q20 -130 70 -70 Q120 -40 100 40 Q0 70 -90 40Z" fill="#14101F" opacity=".85"/><ellipse cx="-24" cy="-26" rx="9" ry="6" fill="#FFE066"/><ellipse cx="24" cy="-26" rx="9" ry="6" fill="#FFE066"/></g></g>`;
  const s1 = `<g id="sc1" opacity="0">${hall('q1')}${lit('t1lit')}
    ${shadow('t1d0', 140, 170, 1)}${shadow('t1d1', 860, 170, 1)}${shadow('t1d2', 150, 420, 0.9)}${shadow('t1d3', 850, 420, 0.9)}
    ${rays('t1ry', 500, 230, 16, 700)}
    <g transform="translate(500 0)"><g id="t1n">${NARA('t1nn', 0, 250, 0.7)}</g></g>
    ${sparks('t1s', [[300, 140], [700, 140], [260, 380], [740, 380], [500, 90]])}
    ${label('t1tx', 'అన్ని వైపులా వెలుగు!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1lit', '#t1ry', '#t1tx'], { opacity: 0 }, a);
    for (let i = 0; i < 4; i++) tl.set(`#t1d${i}`, { opacity: 1, scale: 1 }, a);
    face(tl, 't1nn', 'sm', a);
    tl.fromTo('#t1n', { y: 0 }, { y: -6, duration: 0.6, yoyo: true, repeat: rep(b - a, 0.6), ease: 'sine.inOut', immediateRender: false }, a);
    // he blazes: rays shoot out on every side and spin slowly
    tl.fromTo('#t1ry', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.7, ease: 'power2.out', immediateRender: false }, r);
    tl.fromTo('#t1ryr', { rotation: 0 }, { rotation: 40, svgOrigin: '0 0', duration: Math.max(1, b - r), ease: 'none', immediateRender: false }, r);
    // the shadows in every corner melt away and the hall turns golden
    for (let i = 0; i < 4; i++) tl.to(`#t1d${i}`, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.6 }, r + 0.5 + i * 0.12);
    tl.fromTo('#t1lit', { opacity: 0 }, { opacity: 1, duration: 0.8, immediateRender: false }, r + 0.6);
    pop(tl, 't1s', 5, r + 0.9);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 2: scary to the bad king, safe for Prahlada ----------
  const s2 = `<g id="sc2" opacity="0">${hall('q2', '#3A2A4A', '#6A4E70')}
    <g transform="translate(170 0)"><g id="t2kg">${KING('t2g', 0, 190, 0.72)}</g></g>
    <g id="t2mc" opacity="0"><g transform="translate(110 455) rotate(80)"><line x1="0" y1="0" x2="0" y2="-120" stroke="${O}" stroke-width="14" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="-120" stroke="${GD}" stroke-width="6"/><circle cy="-140" r="28" fill="${GD}" stroke="${O}" stroke-width="5"/></g></g>
    <g transform="translate(520 0)"><g id="t2n">${NARA('t2nn', 0, 250, 0.7, { flip: true })}</g></g>
    <g transform="translate(800 0)"><g id="t2kw">${KID('t2k', 0, 330, 0.45, { mood: 'sd' })}</g></g>
    <g id="t2roar" opacity="0">${[0, 1, 2].map(i => `<path d="M${400 - i * 40} ${150 - i * 20} Q${370 - i * 40} 200 ${400 - i * 40} ${250 + i * 20}" fill="none" stroke="#FFF3B0" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>
    ${P('t2h', 720, 140, 0.9, SH.heart, 0)}
    ${label('t2tx', 'చెడుకు భయం, మంచికి రక్ష')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2roar', '#t2mc', '#t2tx', '#t2h'], { opacity: 0 }, a);
    tl.set('#t2kg', { x: 0, y: 0, scale: 1, rotation: 0 }, a); tl.set('#t2kw', { x: 0, y: 0 }, a); tl.set('#t2n', { y: 0 }, a);
    face(tl, 't2g', 'op', a); face(tl, 't2k', 'sd', a); face(tl, 't2nn', 'sm', a); armsDown(tl, 't2k', a);
    tl.set('#t2g-aR', { rotation: -120, transformOrigin: '10% 5%' }, a); tl.set('#t2g-aR .held', { opacity: 1 }, a);
    // the king shakes his raised mace at the boy
    tl.fromTo('#t2g-aR', { rotation: -120 }, { rotation: -100, transformOrigin: '10% 5%', duration: 0.3, yoyo: true, repeat: rep(r - a, 0.3), immediateRender: false }, a);
    // Narasimha roars: the king drops his mace and shrinks back
    face(tl, 't2nn', 'op', r);
    tl.fromTo('#t2roar', { opacity: 0, x: 40 }, { opacity: 1, x: -40, duration: 0.25, yoyo: true, repeat: 3, immediateRender: false }, r);
    tl.to('#t2n', { y: -14, duration: 0.15, yoyo: true, repeat: 3 }, r);
    tl.set('#t2g-aR', { rotation: 0 }, r + 0.3); tl.set('#t2g-aR .held', { opacity: 0 }, r + 0.3);
    tl.fromTo('#t2mc', { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, r + 0.3);
    face(tl, 't2g', 'sd', r + 0.3);
    tl.to('#t2kg', { x: -90, scale: 0.75, rotation: -8, transformOrigin: '50% 100%', duration: 0.7, ease: 'power2.out' }, r + 0.35);
    // then he turns kind and lifts Prahlada up into his arm; the boy smiles
    face(tl, 't2nn', 'sm', r + 1.1);
    tl.to('#t2kw', { x: -140, y: -150, duration: 0.7, ease: 'power2.inOut' }, r + 1.1);
    face(tl, 't2k', 'sm', r + 1.5); folded(tl, 't2k', r + 1.6);
    tl.fromTo('#t2h', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 1.7);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.3);
  };

  // ---------- 3: the fear cloud melts, the children bow ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#3E3A55', '#6C6684')}
    <g id="t3day" opacity="0">${bg('q3d', '#7EC8F0', '#CFEFFF')}</g>
    <path d="M-20 470 Q250 446 500 470 Q750 490 1020 462 V560 H-20Z" fill="#6DAF6B" stroke="${O}" stroke-width="6"/>
    <g id="t3cl"><g transform="translate(500 120)"><path d="M-260 60 Q-300 -10 -220 -40 Q-200 -110 -110 -90 Q-60 -150 30 -110 Q110 -150 170 -80 Q270 -80 260 10 Q300 70 220 80 Q0 110 -260 60Z" fill="#2D2838" stroke="${O}" stroke-width="7"/>
      <path d="M-90 -20 l50 16 M90 -20 l-50 16" stroke="#FFE066" stroke-width="10" stroke-linecap="round"/><ellipse cx="-60" cy="10" rx="14" ry="10" fill="#FFE066"/><ellipse cx="60" cy="10" rx="14" ry="10" fill="#FFE066"/><path d="M-40 54 Q0 30 40 54" stroke="#FFE066" stroke-width="7" fill="none"/>
      ${[-150, 0, 150].map(x => `<path d="M${x} 90 l-20 50 h24 l-16 46" fill="none" stroke="#FFE066" stroke-width="7" stroke-linejoin="round"/>`).join('')}</g></g>
    ${rays('t3ry', 830, 250, 12, 600)}
    <g id="t3n" opacity="0"><g transform="translate(830 0)">${NARA('t3nn', 0, 250, 0.62, { flip: true })}</g></g>
    ${[0, 1, 2].map(i => `<g transform="translate(${170 + i * 170} 0)"><g id="t3c${i}">${KID('t3k' + i, 0, 340, 0.42, i === 1 ? { mood: 'sd', cloth: '#FFD6E8', top: '#E84C8B' } : { mood: 'sd', top: ['#FF8C1A', '#2E86DE', '#2FA36B'][i] })}</g></g>`).join('')}
    ${[...Array(8)].map((_, i) => `<g id="t3f${i}" opacity="0">${P('', 120 + i * 105, -20, 0.9, i % 2 ? SH.marigold : SH.petal)}</g>`).join('')}
    ${label('t3tx', 'నరసింహునికి నమస్కారం!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3day', '#t3ry', '#t3n', '#t3tx'], { opacity: 0 }, a); tl.set('#t3cl', { opacity: 1, y: 0, scale: 1 }, a);
    for (let i = 0; i < 3; i++) { face(tl, 't3k' + i, 'sd', a); armsDown(tl, 't3k' + i, a); tl.set(`#t3c${i}`, { rotation: 0 }, a); }
    for (let i = 0; i < 8; i++) tl.set(`#t3f${i}`, { opacity: 0, y: 0 }, a);
    tl.fromTo('#t3cl', { x: -12 }, { x: 12, duration: 0.8, yoyo: true, repeat: rep(r - a, 0.8), ease: 'sine.inOut', immediateRender: false }, a);
    // Narasimha's light shines in; the fear cloud melts into blue sky
    tl.fromTo('#t3ry', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.6, immediateRender: false }, r);
    tl.fromTo('#t3n', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)', immediateRender: false }, r + 0.1);
    tl.to('#t3cl', { opacity: 0, scale: 0.4, y: -80, transformOrigin: '50% 50%', duration: 0.9, ease: 'power2.in' }, r + 0.5);
    tl.fromTo('#t3day', { opacity: 0 }, { opacity: 1, duration: 0.9, immediateRender: false }, r + 0.6);
    // the children smile, fold their hands and bow; flowers fall
    for (let i = 0; i < 3; i++) {
      face(tl, 't3k' + i, 'sm', r + 1.1); folded(tl, 't3k' + i, r + 1.2);
      tl.to(`#t3c${i}`, { rotation: 8, transformOrigin: '50% 100%', duration: 0.4, yoyo: true, repeat: 1 }, r + 1.6 + i * 0.1);
    }
    for (let i = 0; i < 8; i++) tl.fromTo(`#t3f${i}`, { opacity: 0, y: 0 }, { opacity: 1, y: 420, rotation: 180, duration: 2.4, ease: 'none', immediateRender: false }, r + 1.2 + i * 0.15);
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.4);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
