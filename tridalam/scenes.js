// Tridalam Trigunakaram (first verse of the Bilvashtakam): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Tridalam trigunakaram: we see a girl reach up to a Bilva tree and pick one leaf, then its three leaflets light up one by one, white, red and blue, counted 1, 2, 3.
// 1 Trinetram cha triyayudham: we see the three-leafed Bilva leaf next to Lord Shiva with his third eye shut, then sparks fly from the three leaflets to his three eyes (the third eye opens and glows) and to the three prongs of his trishul, which shine gold.
// 2 Trijanma papa samharam: we see a sad boy beside a slate with three grey smudges (old mistakes), then a glowing Bilva leaf sweeps across the slate, the smudges vanish one by one, the slate sparkles and the boy smiles.
// 3 Ekabilvam shivarpanam: we see a girl with folded hands carry one Bilva leaf to a Shiva lingam, then she places it on top, the lingam glows, Ganga water sprinkles down, the temple bell rings and a smiling Shiva appears above.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, stars, tx, SH, KID, SHIVA, O, GD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const ground = (c = '#7CB342', c2 = '#5E9A2E') => `<path d="M-20 466 Q250 446 500 466 Q750 486 1020 458 V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/><path d="M-20 510 Q400 490 1020 506 V560 H-20Z" fill="${c2}"/>`;
  const reset = (tl, ids, a) => tl.set(ids, { opacity: 0 }, a);
  // a Bilva leaf: three leaflets on one stalk. `${id}c0..2` are the coloured (glowing) copies, `${id}n0..2` the numbers.
  const LEAF = 'M0 0 Q-38 -46 -24 -104 Q-10 -142 0 -150 Q10 -142 24 -104 Q38 -46 0 0Z';
  const ROT = [-72, 0, 72], GUNA = ['#FFFFFF', '#FF5A5F', '#4F7BFF'];
  const bilva = (id, num = false) => `<g id="${id}"><path d="M0 0 V70" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M0 0 V70" stroke="#5E8C2E" stroke-width="7" stroke-linecap="round"/>
    ${ROT.map((r, k) => `<g transform="rotate(${r})"><path d="${LEAF}" fill="#4E9A3A" stroke="${O}" stroke-width="6"/><path d="M0 -8 V-130" stroke="#8FD46A" stroke-width="4" stroke-linecap="round"/>
      <g id="${id}c${k}" opacity="0"><path d="${LEAF}" fill="${GUNA[k]}" opacity=".85" stroke="${O}" stroke-width="6"/><path d="${LEAF}" fill="none" stroke="#FFF3B0" stroke-width="16" opacity=".6" transform="scale(1.12)"/></g></g>`).join('')}
    ${num ? ROT.map((r, k) => { const t = r * Math.PI / 180, x = Math.sin(t) * 185, y = -Math.cos(t) * 175 + 10; return `<g id="${id}n${k}" opacity="0">${tx(String(k + 1), x, y + 22, 66, '#FFF4D6', 10)}</g>`; }).join('') : ''}</g>`;
  // the Shiva lingam on its pedestal, with a glow behind it
  const lingam = (id) => `<g id="${id}g" opacity="0"><ellipse cx="0" cy="-110" rx="150" ry="170" fill="#FFF3B0" opacity=".55"/><ellipse cx="0" cy="-110" rx="105" ry="125" fill="#FFE27A" opacity=".6"/></g>
    <path d="M-150 0 Q-150 -50 -110 -56 H110 Q150 -50 150 0Z" fill="#8A8F9C" stroke="${O}" stroke-width="6"/><path d="M110 -40 H200 Q210 -30 200 -22 H130Z" fill="#8A8F9C" stroke="${O}" stroke-width="6"/>
    <path d="M-62 -56 V-160 Q-62 -230 0 -230 Q62 -230 62 -160 V-56Z" fill="#4A4F60" stroke="${O}" stroke-width="6"/>
    <path d="M-40 -170 H40 M-40 -156 H40 M-40 -142 H40" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-156" r="9" fill="#E63946" stroke="${O}" stroke-width="3"/>`;
  const bell = (id) => `<g id="${id}"><line x1="0" y1="0" x2="0" y2="60" stroke="${O}" stroke-width="6"/><path d="M-34 110 Q-34 60 0 56 Q34 60 34 110Z" fill="${GD}" stroke="${O}" stroke-width="6"/><circle cx="0" cy="116" r="9" fill="${GD}" stroke="${O}" stroke-width="4"/></g>`;

  // ---------- 0: one leaf, three leaflets ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#8FD3F5', '#E4F6FF')}
    ${ground()}
    <g transform="translate(190 470)"><path d="M-30 0 Q-24 -150 -26 -250 L26 -250 Q24 -150 30 0Z" fill="#8B5A2B" stroke="${O}" stroke-width="6"/>
      <g class="sway"><ellipse cx="0" cy="-320" rx="170" ry="110" fill="#3E8E41" stroke="${O}" stroke-width="6"/>${[[-100, -330], [-30, -380], [60, -360], [110, -300], [-60, -280], [20, -300]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.22)"><g transform="rotate(0)">${ROT.map(r => `<path d="${LEAF}" transform="rotate(${r})" fill="#6BBF59" stroke="${O}" stroke-width="10"/>`).join('')}</g></g>`).join('')}</g></g>
    <g transform="translate(560 300)"><g id="t0lw"><g transform="scale(1)">${bilva('t0l', true)}</g></g></g>
    <g transform="translate(850 0)"><g id="t0kw">${KID('t0k', 0, 330, 0.45, { cloth: '#FFD6E8', top: '#E84C8B', flip: true })}</g></g>
    ${sparks('t0s', [[430, 120], [690, 120], [560, 60]])}
    ${label('t0tx', 'మూడు ఆకులు!', 500, 520, 46)}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); reset(tl, ['#t0tx', '#t0lc0', '#t0lc1', '#t0lc2', '#t0ln0', '#t0ln1', '#t0ln2'], a);
    tl.set('#t0lw', { x: -300, y: -60, scale: 0.25, rotation: -20 }, a); tl.set('#t0kw', { x: 0 }, a);
    face(tl, 't0k', 'sm', a); armsDown(tl, 't0k', a);
    // she reaches up to the tree and the leaf comes down into view, big
    tl.to('#t0kw', { x: -120, duration: Math.max(0.4, (r - a) * 0.35), ease: 'sine.out' }, a);
    tl.to('#t0k-aR', { rotation: -150, transformOrigin: '20% 5%', duration: 0.3 }, a + 0.3);
    tl.to('#t0lw', { x: 0, y: 0, scale: 1, rotation: 0, duration: Math.max(0.5, r - a - 0.6), ease: 'power2.inOut' }, a + 0.5);
    tl.to('#t0k-aR', { rotation: 0, duration: 0.3 }, r - 0.2);
    // one, two, three: each leaflet lights up in its own colour
    for (let k = 0; k < 3; k++) {
      const t = r + k * 0.55;
      tl.fromTo(`#t0lc${k}`, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, t);
      tl.fromTo(`#t0ln${k}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', immediateRender: false }, t);
    }
    face(tl, 't0k', 'op', r + 1.2);
    pop(tl, 't0s', 3, r + 1.5);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.4);
  };

  // ---------- 1: three leaflets = three eyes and the trishul ----------
  // Shiva's local coords: eyes at (+-22, -44), third eye at (0, -74), trishul head near (100, -170)
  const eye3 = `<g id="t1e3" opacity="0"><ellipse cx="0" cy="-74" rx="16" ry="22" fill="#FFE27A" opacity=".8"/><ellipse cx="0" cy="-74" rx="7" ry="12" fill="#FF7A1A" stroke="${O}" stroke-width="3"/></g>
    <g id="t1e2" opacity="0"><circle cx="-22" cy="-44" r="22" fill="#FFF3B0" opacity=".7"/><circle cx="22" cy="-44" r="22" fill="#FFF3B0" opacity=".7"/></g>
    <g id="t1tri" opacity="0"><path d="M60 -140 Q60 -90 100 -90 Q140 -90 140 -140 M100 -90 V-200" fill="none" stroke="#FFD23F" stroke-width="12" stroke-linecap="round"/><circle cx="60" cy="-140" r="18" fill="#FFF3B0" opacity=".8"/><circle cx="140" cy="-140" r="18" fill="#FFF3B0" opacity=".8"/><circle cx="100" cy="-200" r="18" fill="#FFF3B0" opacity=".8"/></g>`;
  const SX = 700, SY = 190, SS = 0.8;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#3A4A80', '#9DB4E8')}${stars([[90, 60], [240, 130], [880, 70], [960, 200], [420, 40]], 9)}
    <path d="M-20 470 Q200 400 420 460 Q600 380 820 450 Q920 420 1020 440 V560 H-20Z" fill="#E8EEF8" stroke="${O}" stroke-width="6"/>
    <g transform="translate(250 300)"><g id="t1lw">${bilva('t1l')}</g></g>
    ${SHIVA('t1sh', SX, SY, SS, { extra: eye3 })}
    ${[0, 1, 2].map(k => `<g id="t1f${k}" opacity="0">${P('', 250, 250, 0.7, SH.spark)}</g>`).join('')}
    ${[0, 1, 2].map(k => `<g id="t1g${k}" opacity="0">${P('', 250, 250, 0.7, SH.spark)}</g>`).join('')}
    ${label('t1tx', 'మూడు కళ్ళు, త్రిశూలం!', 500, 520, 42)}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); reset(tl, ['#t1tx', '#t1e3', '#t1e2', '#t1tri', '#t1lc0', '#t1lc1', '#t1lc2'], a);
    for (let k = 0; k < 3; k++) tl.set([`#t1f${k}`, `#t1g${k}`], { opacity: 0, x: 0, y: 0 }, a);
    tl.set('#t1lw', { scale: 1, rotation: 0 }, a);
    face(tl, 't1sh', 'sm', a);
    tl.fromTo('#t1lw', { rotation: -6 }, { rotation: 6, transformOrigin: '50% 100%', duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)), ease: 'sine.inOut', immediateRender: false }, a);
    // the three leaflets glow and send three sparks to Shiva's eyes; his third eye opens
    for (let k = 0; k < 3; k++) tl.fromTo(`#t1lc${k}`, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, r);
    const at = (x, y) => [SX + x * SS, SY + y * SS];
    const eyes = [at(-22, -44), at(0, -74), at(22, -44)];
    const prong = [at(60, -140), at(100, -200), at(140, -140)];
    const tip = [[-70, 27], [0, -25], [70, 27]];
    for (let k = 0; k < 3; k++) {
      const [x0, y0] = tip[k];
      tl.fromTo(`#t1f${k}`, { opacity: 1, x: x0, y: y0 }, { x: eyes[k][0] - 250, y: eyes[k][1] - 250, duration: 0.6, ease: 'power1.in', immediateRender: false }, r + 0.2);
      tl.to(`#t1f${k}`, { opacity: 0, duration: 0.15 }, r + 0.8);
    }
    tl.fromTo('#t1e2', { opacity: 0 }, { opacity: 1, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, r + 0.8);
    tl.fromTo('#t1e3', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 0.8);
    // then three more sparks fly to the three prongs of the trishul, which shine gold
    for (let k = 0; k < 3; k++) {
      const [x0, y0] = tip[k];
      tl.fromTo(`#t1g${k}`, { opacity: 1, x: x0, y: y0 }, { x: prong[k][0] - 250, y: prong[k][1] - 250, duration: 0.6, ease: 'power1.in', immediateRender: false }, r + 1.2);
      tl.to(`#t1g${k}`, { opacity: 0, duration: 0.15 }, r + 1.8);
    }
    tl.fromTo('#t1tri', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, r + 1.8);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.6);
  };

  // ---------- 2: the glowing leaf wipes three smudges off the slate ----------
  const smudge = (k, x) => `<g id="t2m${k}"><path d="M${x - 60} 270 Q${x - 70} 220 ${x - 20} 214 Q${x + 10} 190 ${x + 44} 220 Q${x + 78} 236 ${x + 60} 276 Q${x + 30} 312 ${x - 20} 300 Q${x - 60} 300 ${x - 60} 270Z" fill="#7A7480" opacity=".9"/><path d="M${x - 18} 252 l10 6 M${x + 22} 252 l-10 6 M${x - 14} 282 Q${x} 272 ${x + 14} 282" stroke="#3B3640" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#FFDCA8', '#FFF4E0')}
    <rect x="0" y="420" width="1000" height="140" fill="#C98A4B" stroke="${O}" stroke-width="6"/>
    <g transform="translate(0 -10)"><rect x="300" y="130" width="560" height="290" rx="16" fill="#A0622D" stroke="${O}" stroke-width="7"/><rect x="322" y="152" width="516" height="246" rx="8" fill="#2F4A3A" stroke="${O}" stroke-width="5"/>
      ${smudge(0, 420)}${smudge(1, 580)}${smudge(2, 740)}
      <g id="t2cl" opacity="0">${[[380, 190], [520, 330], [660, 200], [790, 320]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.5)">${SH.spark}</g>`).join('')}</g></g>
    <g transform="translate(330 270)"><g id="t2lw" opacity="0"><g transform="scale(.6)"><g id="t2gl"><circle r="170" cy="-70" fill="#FFF3B0" opacity=".55"/></g>${bilva('t2l')}</g></g></g>
    <g transform="translate(150 0)"><g id="t2kw">${KID('t2k', 0, 330, 0.45, { mood: 'sd' })}</g></g>
    ${label('t2tx', 'పాపాలు పోయాయి!', 500, 520, 46)}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); reset(tl, ['#t2tx', '#t2cl', '#t2lw'], a);
    for (let k = 0; k < 3; k++) tl.set(`#t2m${k}`, { opacity: 1, scale: 1 }, a);
    tl.set('#t2lw', { x: 0, y: 0, rotation: 0 }, a);
    face(tl, 't2k', 'sd', a); armsDown(tl, 't2k', a);
    // the boy looks at his smudged slate and hangs his head
    tl.fromTo('#t2kw', { rotation: 0 }, { rotation: 6, transformOrigin: '50% 100%', duration: 0.8, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.8)), ease: 'sine.inOut', immediateRender: false }, a);
    // the glowing Bilva leaf appears and sweeps across the slate; each smudge vanishes as it passes
    tl.fromTo('#t2lw', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)', immediateRender: false }, r - 0.2);
    tl.to('#t2lw', { x: 500, rotation: 25, duration: 1.4, ease: 'sine.inOut' }, r + 0.1);
    for (let k = 0; k < 3; k++) tl.to(`#t2m${k}`, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.35 + k * 0.4);
    tl.to('#t2lw', { opacity: 0, duration: 0.3 }, r + 1.6);
    tl.fromTo('#t2cl', { opacity: 0 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 3, immediateRender: false }, r + 1.5);
    tl.to('#t2kw', { rotation: 0, duration: 0.2 }, r + 1.5);
    face(tl, 't2k', 'op', r + 1.6);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.6);
  };

  // ---------- 3: one Bilva leaf offered to Shiva ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#FFC98A', '#FFF1D6')}
    <rect x="0" y="440" width="1000" height="120" fill="#D9B48A" stroke="${O}" stroke-width="6"/>
    <g transform="translate(160 0)">${bell('t3b')}</g>
    <g id="t3sv" opacity="0">${SHIVA('t3sh', 820, 150, 0.36)}</g>
    <g transform="translate(600 450)">${lingam('t3li')}</g>
    <g id="t3dr">${[...Array(7)].map((_, i) => `<g id="t3w${i}" opacity="0"><path transform="translate(${540 + i * 20} 130)" d="M0 -12 Q9 2 0 10 Q-9 2 0 -12Z" fill="#7FD0FF" stroke="${O}" stroke-width="2"/></g>`).join('')}</g>
    <g transform="translate(330 330)"><g id="t3lw"><g transform="scale(.32)">${bilva('t3l')}</g></g></g>
    <g transform="translate(330 0)"><g id="t3kw">${KID('t3k', 0, 330, 0.45, { cloth: '#FFD6E8', top: '#E84C8B' })}</g></g>
    ${sparks('t3s', [[480, 160], [720, 150], [600, 90]])}
    ${label('t3tx', 'శివార్పణం!', 500, 520, 48)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); reset(tl, ['#t3tx', '#t3sv', '#t3lig'], a);
    for (let i = 0; i < 7; i++) tl.set(`#t3w${i}`, { opacity: 0, y: 0 }, a);
    tl.set('#t3kw', { x: -180, rotation: 0 }, a); tl.set('#t3lw', { x: -180, y: 0, rotation: 0 }, a); tl.set('#t3b', { rotation: 0 }, a);
    face(tl, 't3k', 'sm', a); armsDown(tl, 't3k', a);
    // she walks to the lingam with folded hands, holding one leaf
    folded(tl, 't3k', a + 0.1);
    const walk = Math.max(0.4, r - a - 0.6);
    tl.to(['#t3kw', '#t3lw'], { x: 0, duration: walk, ease: 'sine.out' }, a + 0.2);
    // she places the leaf on top of the lingam
    tl.to('#t3lw', { x: 270, y: -120, rotation: 10, duration: 0.6, ease: 'power1.inOut' }, r - 0.1);
    tl.to('#t3kw', { rotation: 8, transformOrigin: '50% 100%', duration: 0.4 }, r + 0.4);
    // the lingam glows, Ganga water sprinkles down, the bell rings and Shiva smiles from above
    tl.fromTo('#t3lig', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.5, immediateRender: false }, r + 0.5);
    for (let i = 0; i < 7; i++) tl.fromTo(`#t3w${i}`, { opacity: 1, y: 0 }, { y: 150, duration: 0.7, repeat: 1, ease: 'power1.in', immediateRender: false }, r + 0.6 + i * 0.08);
    for (let i = 0; i < 7; i++) tl.to(`#t3w${i}`, { opacity: 0, duration: 0.1 }, r + 2.2 + i * 0.08);
    tl.fromTo('#t3b', { rotation: -18 }, { rotation: 18, transformOrigin: '50% 0%', duration: 0.25, yoyo: true, repeat: 5, ease: 'sine.inOut', immediateRender: false }, r + 0.6);
    tl.fromTo('#t3sv', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, r + 0.9);
    face(tl, 't3sh', 'sm', r + 0.9);
    tl.to('#t3kw', { rotation: 0, duration: 0.3 }, r + 1.2);
    face(tl, 't3k', 'op', r + 1.2);
    pop(tl, 't3s', 3, r + 1.2);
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
