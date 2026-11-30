// Twameva Mata: one picture-story per line, drawn in a 1000x540 window (#vis). The same child is in every scene, and a
// soft blue Krishna glow shows that God is inside each person and thing the line names.
// 0 Twameva mata cha pita twameva: we see the child alone and crying in a garden, then Mother and Father come in from both sides and hug the child, a blue Krishna glow lights up behind them, and the child smiles.
// 1 Twameva bandhushcha sakha twameva: we see the child alone with empty hands, then a cousin brings a mango and a friend comes to hold hands; the friend glows and turns into little Krishna, laughing.
// 2 Twameva vidya dravinam twameva: we see a blank slate and an empty pot, then letters glow on the slate one by one and gold coins drop into the pot until it is full.
// 3 Twameva sarvam mama deva deva: we see the four pictures (parents, family, slate, coins) floating around the child, then they fly together and become Krishna, who opens his arms; the child runs to him and hearts float up.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { tx, KID, fig, heartP, mango, tree, O, GD, RD } = ST;
  const W = 1000, H = 540, BLUE = '#3B6FD8';
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const feather = (s = 1) => `<g transform="scale(${s})"><path d="M0 60 Q-4 0 0 -60" stroke="${O}" stroke-width="6" fill="none"/><ellipse cy="-50" rx="24" ry="42" fill="#2FA36B" stroke="${O}" stroke-width="5"/><ellipse cy="-44" rx="14" ry="24" fill="#2E86DE"/><ellipse cy="-42" rx="7" ry="12" fill="#1B2A6B"/></g>`;
  const KRISHNA = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: BLUE, cloth: '#FFC93C', top: BLUE, crown: 'mukut', extra: `<g transform="translate(26 -150) rotate(18)">${feather()}</g>` }, o));
  const LITTLEK = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: BLUE, cloth: '#FFC93C', top: '#FFC93C', crown: 'kid', extra: `<g transform="translate(20 -130) rotate(18)">${feather(0.8)}</g>` }, o));
  const MOM = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E9B68A', cloth: '#2FA36B', drape: '#E63946', female: true, crown: 'none' }, o));
  const DAD = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A06E', cloth: '#FFFFFF', top: '#4A7BD8', crown: 'none' }, o));
  // feet sit at y + 310 * s
  const glow = (id, x, y, r) => `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="${r}" fill="#8FB8FF" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="#BFD6FF" opacity=".45"/></g>`;
  const heart = (id, x, y, s = 0.35) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})">${heartP(s, '#FF5C8A')}</g>`;
  const tear = (id, x, y) => `<path id="${id}" d="M${x} ${y} q-8 14 0 20 q8 -6 0 -20Z" fill="#7FD3F0" stroke="${O}" stroke-width="3"/>`;
  const garden = (id) => `${bg(id, '#DDF3FF', '#BFE6C8')}${tree(110, 400, 0.55, '#3E8E41')}${tree(900, 400, 0.5, '#4FA04A', '#FF8FB1')}${grass(430, '#7BC67E')}`;

  // 0: Mother and Father come to the crying child
  const s0 = `<g id="sc0" opacity="0">${garden('g0')}
    ${glow('t0g', 500, 270, 300)}
    <g id="t0m">${MOM('t0mo', 330, 160, 0.86)}</g><g id="t0d">${DAD('t0da', 670, 150, 0.9)}</g>
    <g id="t0kw">${KID('t0k', 500, 300, 0.44, { mood: 'sd' })}</g>${tear('t0tr', 485, 300)}
    ${heart('t0h0', 420, 120)}${heart('t0h1', 590, 100)}${heart('t0h2', 500, 70, 0.28)}
    <g id="t0tx" opacity="0">${tx('అమ్మ - నాన్న', 500, 60, 46, '#FFFFFF', 9)}</g></g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); face(tl, 't0k', 'sd', a);
    tl.set('#t0m', { x: -420, opacity: 1 }, a); tl.set('#t0d', { x: 420, opacity: 1 }, a);
    tl.set(['#t0g', '#t0tx', '#t0h0', '#t0h1', '#t0h2'], { opacity: 0 }, a); tl.set('#t0tr', { opacity: 1, y: 0 }, a);
    tl.to('#t0tr', { y: 30, opacity: 0, duration: 0.8, repeat: 2, repeatDelay: 0.1 }, a + 0.2);
    tl.to('#t0m', { x: 40, duration: 0.7, ease: 'power2.out' }, r);
    tl.to('#t0d', { x: -40, duration: 0.7, ease: 'power2.out' }, r + 0.15);
    tl.set('#t0tr', { opacity: 0 }, r + 0.6); face(tl, 't0k', 'sm', r + 0.7);
    tl.fromTo('#t0kw', { y: 0 }, { y: -26, duration: 0.25, yoyo: true, repeat: 3, ease: 'power1.out' }, r + 0.7);
    tl.fromTo('#t0g', { opacity: 0 }, { opacity: 1, duration: 0.6 }, r + 0.8);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.9);
    ['#t0h0', '#t0h1', '#t0h2'].forEach((h, j) => tl.fromTo(h, { opacity: 0, y: 0 }, { opacity: 1, y: -30, duration: 0.6 }, r + 1 + j * 0.2));
  };

  // 1: a cousin brings a mango, a friend holds hands and turns into little Krishna
  const s1 = `<g id="sc1" opacity="0">${garden('g1')}
    <g id="t1kw">${KID('t1k', 400, 290, 0.44, { mood: 'sd' })}</g>
    <g id="t1c">${KID('t1c0', 160, 290, 0.44, { top: '#E63946', hold: '' })}</g>
    <g id="t1mg" opacity="0" transform="translate(300 330) scale(0.55)">${mango}</g>
    ${glow('t1g', 640, 340, 150)}
    <g id="t1f">${KID('t1f0', 640, 290, 0.44, { top: '#2FA36B' })}</g>
    <g id="t1kr" opacity="0">${LITTLEK('t1lk', 640, 290, 0.44)}</g>
    <g id="t1tx" opacity="0">${tx('బంధువు - స్నేహితుడు', 500, 60, 44, '#FFFFFF', 9)}</g></g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), q = Math.min(r + 1.4, b - 1.2);
    tl.set('#sc1', { opacity: 1 }, a); face(tl, 't1k', 'sd', a);
    tl.set('#t1c', { x: -300 }, a); tl.set('#t1f', { x: 420, opacity: 1 }, a);
    tl.set(['#t1mg', '#t1kr', '#t1g', '#t1tx'], { opacity: 0 }, a);
    tl.to('#t1c', { x: 0, duration: 0.6, ease: 'power2.out' }, r);
    tl.fromTo('#t1mg', { opacity: 0, x: 230, y: 330 }, { opacity: 1, x: 320, y: 300, duration: 0.4 }, r + 0.5);
    face(tl, 't1k', 'sm', r + 0.7);
    tl.to('#t1f', { x: 0, duration: 0.6, ease: 'power2.out' }, r + 0.5);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.6);
    // the friend glows and is little Krishna, laughing
    tl.fromTo('#t1g', { opacity: 0 }, { opacity: 1, duration: 0.5 }, q);
    tl.to('#t1f', { opacity: 0, duration: 0.4 }, q + 0.3);
    tl.fromTo('#t1kr', { opacity: 0 }, { opacity: 1, duration: 0.4 }, q + 0.3);
    face(tl, 't1lk', 'op', q + 0.7);
    tl.fromTo('#t1kr', { y: 0 }, { y: -20, duration: 0.25, yoyo: true, repeat: 3 }, q + 0.7);
  };

  // 2: letters glow on the slate, gold coins fill the pot
  const LET = ['అ', 'ఆ', 'ఇ', 'ఈ'];
  const coin = (id, x, y) => `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><ellipse rx="24" ry="24" fill="${GD}" stroke="${O}" stroke-width="5"/><text y="9" font-size="26" font-weight="800" text-anchor="middle" fill="#B7791F">₹</text></g>`;
  const COINS = [[690, 380], [735, 372], [780, 382], [712, 345], [758, 342], [735, 310]];
  const s2 = `<g id="sc2" opacity="0">${bg('g2', '#FFF4DA', '#F6D9A6')}<rect x="-10" y="440" width="1020" height="110" fill="#C98A4B" stroke="${O}" stroke-width="6"/>
    ${KID('t2k', 140, 290, 0.44, { mood: 'op' })}
    ${glow('t2sg', 400, 280, 190)}${glow('t2pg', 735, 360, 150)}
    <g transform="translate(400 280)"><rect x="-150" y="-110" width="300" height="220" rx="18" fill="#A86A32" stroke="${O}" stroke-width="7"/><rect x="-128" y="-90" width="256" height="180" rx="8" fill="#2E3B32" stroke="${O}" stroke-width="5"/></g>
    ${LET.map((l, j) => `<g id="t2l${j}" opacity="0">${tx(l, 330 + (j % 2) * 140, 260 + Math.floor(j / 2) * 90, 70, '#FFF6B0', 0)}</g>`).join('')}
    <g transform="translate(735 400)"><path d="M-90 -40 Q-120 20 -80 50 Q0 74 80 50 Q120 20 90 -40Z" fill="#B5652B" stroke="${O}" stroke-width="7"/><rect x="-98" y="-58" width="196" height="26" rx="12" fill="#D9843E" stroke="${O}" stroke-width="6"/></g>
    ${COINS.map(([x, y], j) => coin('t2c' + j, x, y)).join('')}
    <g id="t2tx" opacity="0">${tx('చదువు - సంపద', 560, 70, 46, '#FFFFFF', 9)}</g></g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b), st = Math.max(0.25, Math.min(0.45, (b - r - 1.2) / 10));
    tl.set('#sc2', { opacity: 1 }, a); face(tl, 't2k', 'op', a);
    tl.set([...LET.map((_, j) => '#t2l' + j), ...COINS.map((_, j) => '#t2c' + j), '#t2sg', '#t2pg', '#t2tx'], { opacity: 0 }, a);
    LET.forEach((_, j) => tl.fromTo('#t2l' + j, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)' }, r + j * st));
    tl.fromTo('#t2sg', { opacity: 0 }, { opacity: 1, duration: 0.3 }, r + 3 * st);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.3);
    const c0 = r + 4 * st + 0.2;
    COINS.forEach(([x, y], j) => tl.fromTo('#t2c' + j, { opacity: 1, x, y: y - 260 }, { x, y, duration: 0.35, ease: 'bounce.out' }, c0 + j * st));
    tl.fromTo('#t2pg', { opacity: 0 }, { opacity: 1, duration: 0.3 }, c0 + COINS.length * st);
    face(tl, 't2k', 'sm', c0 + COINS.length * st);
  };

  // 3: the four pictures fly together and become Krishna, who hugs the child
  const bub = (id, x, y, inner) => `<g id="${id}" transform="translate(${x} ${y})"><circle r="70" fill="#FFFFFF" stroke="${O}" stroke-width="6"/><circle r="70" fill="#BFD6FF" opacity=".35"/>${inner}</g>`;
  const ICONS = [
    [150, 120, `<g transform="translate(0 6)">${heartP(0.55, '#FF5C8A')}</g>`],
    [850, 120, `<g transform="scale(0.5)">${mango}</g>`],
    [150, 340, `<rect x="-44" y="-34" width="88" height="68" rx="8" fill="#2E3B32" stroke="${O}" stroke-width="5"/>${tx('అ', 0, 18, 46, '#FFF6B0', 0)}`],
    [850, 340, `<ellipse rx="34" ry="34" fill="${GD}" stroke="${O}" stroke-width="5"/><text y="13" font-size="38" font-weight="800" text-anchor="middle" fill="#B7791F">₹</text>`],
  ];
  const s3 = `<g id="sc3" opacity="0">${bg('g3', '#1F2E6E', '#6E8FE0')}${grass(450, '#5BAA5E')}
    ${[[80, 50], [300, 40], [700, 60], [920, 40], [520, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#FFF1A8" class="twk"/>`).join('')}
    ${glow('t3g', 500, 280, 250)}
    <g id="t3kr" opacity="0">${KRISHNA('t3kk', 500, 170, 0.85, { hold: 'abhaya' })}</g>
    <g id="t3kw">${KID('t3k', 500, 310, 0.44, { mood: 'op' })}</g>
    ${ICONS.map(([x, y, inner], j) => bub('t3i' + j, x, y, inner)).join('')}
    ${heart('t3h0', 380, 150)}${heart('t3h1', 620, 140)}${heart('t3h2', 500, 60, 0.3)}
    <g id="t3tx" opacity="0">${tx('అన్నీ నువ్వే కృష్ణా!', 760, 70, 44, '#FFD23F', 9)}</g></g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); face(tl, 't3k', 'op', a);
    tl.set(['#t3kr', '#t3g', '#t3tx', '#t3h0', '#t3h1', '#t3h2'], { opacity: 0 }, a);
    tl.set('#t3kw', { x: 0, y: 0 }, a);
    ICONS.forEach(([x, y], j) => {
      tl.set('#t3i' + j, { opacity: 1, x, y, scale: 1 }, a);
      tl.to('#t3i' + j, { y: y - 14, duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)), ease: 'sine.inOut' }, a + j * 0.15);
    });
    // child steps aside, the pictures fly to the centre and become Krishna
    tl.to('#t3kw', { x: 250, duration: 0.5 }, r);
    ICONS.forEach((_, j) => tl.to('#t3i' + j, { x: 500, y: 250, scale: 0.2, opacity: 0, duration: 0.6, ease: 'power2.in', overwrite: 'auto' }, r + 0.1 + j * 0.08));
    tl.fromTo('#t3g', { opacity: 0 }, { opacity: 1, duration: 0.6 }, r + 0.7);
    tl.fromTo('#t3kr', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, r + 0.8);
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.1);
    // the child runs into Krishna's arms
    tl.to('#t3kw', { x: 70, y: 40, duration: 0.5, ease: 'power2.out' }, r + 1.4);
    face(tl, 't3k', 'sm', r + 1.6);
    ['#t3h0', '#t3h1', '#t3h2'].forEach((h, j) => tl.fromTo(h, { opacity: 0, y: 0 }, { opacity: 1, y: -30, duration: 0.6 }, r + 1.7 + j * 0.2));
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
