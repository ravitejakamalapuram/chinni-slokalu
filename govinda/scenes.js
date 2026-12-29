// Sri Krishna Govinda: one picture-story per line (1000x540 window). See sloka.json.
const SC = (() => {
  const { P, stars, tx, SH, KID, VEN, fig, tree, O, GD, RD } = ST;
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
  const show = (tl, sel, t, d = 0.5) => tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: d, immediateRender: false }, t);
  const up = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, t);
  const grow = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t);
  const cheer = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: -140, transformOrigin: '20% 5%', duration: 0.3 }, t); tl.to(`#${id}-aL`, { rotation: 140, transformOrigin: '80% 5%', duration: 0.3 }, t); face(tl, id, 'op', t); };
  const glowC = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B0" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#FFE27A" opacity=".55"/>`;

  const KR = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#4A7BD8', cloth: '#FFC93C', crown: 'mukut' }, o));
  const feather = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q4 -34 18 -56" stroke="#1F6B4A" stroke-width="7" fill="none"/><ellipse cx="22" cy="-64" rx="17" ry="24" fill="#1FA67A" stroke="${O}" stroke-width="4" transform="rotate(30 22 -64)"/><circle cx="22" cy="-64" r="8" fill="#2E86DE"/></g>`;
  const flute = `<g><rect x="-10" y="-9" width="190" height="18" rx="9" fill="#C47A3A" stroke="${O}" stroke-width="5"/>${[60, 90, 120, 150].map(x => `<circle cx="${x}" cy="0" r="4" fill="${O}"/>`).join('')}</g>`;
  const calf = (c = '#FFF6E8') => `<g stroke="${O}" stroke-width="5"><path d="M-44 20 V62 M-20 24 V62 M20 24 V62 M44 20 V62" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="66" ry="40" fill="${c}"/><ellipse cx="-22" cy="-6" rx="18" ry="14" fill="#B9733F" stroke="none"/><path d="M-64 -6 q-26 8 -20 34" fill="none"/><circle cx="62" cy="-30" r="32" fill="${c}"/><ellipse cx="76" cy="-18" rx="20" ry="14" fill="#F4A9B8"/><path d="M40 -52 l-12 -18 M70 -60 l6 -20" stroke-linecap="round" stroke-width="8"/><circle cx="62" cy="-38" r="6" fill="${O}" stroke="none"/></g>`;
  // Adisesha: coils to rest on and a fan of hoods
  const hoods = (x, y, s) => P('', x, y, s, [-2, -1, 0, 1, 2].map(k => `<g transform="rotate(${k * 26} 0 90)"><path d="M0 90 Q-46 20 -30 -46 Q0 -86 30 -46 Q46 20 0 90Z" fill="#8FB86A" stroke="${O}" stroke-width="6"/><circle cx="-11" cy="-40" r="6" fill="${O}"/><circle cx="11" cy="-40" r="6" fill="${O}"/><path d="M0 -20 v18 l-7 10 m7 -10 l7 10" stroke="${RD}" stroke-width="4" fill="none"/></g>`).join(''));
  const coils = (x, y) => `<g fill="#8FB86A" stroke="${O}" stroke-width="7"><ellipse cx="${x}" cy="${y}" rx="260" ry="44"/><ellipse cx="${x}" cy="${y - 46}" rx="210" ry="38" fill="#A6CC7E"/></g>`;

  // ---------- 0: the flute calls the calves ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#8FD3F5', '#E4F6FF')}${ground()}
    ${tree(150, 475, 0.95)}
    <g id="g0g" opacity="0">${glowC(330, 210, 130)}</g>
    ${KR('g0k', 330, 222, 0.8)}${feather(352, 122)}<g transform="translate(300 268) rotate(-8)">${flute}</g>
    ${[[600, 400, '#FFF6E8'], [760, 420, '#E8C9A0'], [915, 395, '#FFF6E8']].map(([x, y, c], i) => `<g id="g0c${i}"><g transform="translate(${x} ${y}) scale(-1 1)">${calf(c)}</g></g>`).join('')}
    ${[0, 1, 2, 3].map(i => `<g id="g0n${i}" opacity="0">${P('', 0, 0, 1, SH.note)}</g>`).join('')}
    ${label('g0tx', 'దూడలు పరిగెత్తుకొచ్చాయి!', 660, 80, 42)}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); reset(tl, ['#g0tx', '#g0g'], a); face(tl, 'g0k', 'sm', a);
    for (let i = 0; i < 4; i++) tl.fromTo(`#g0n${i}`, { opacity: 1, x: 470, y: 260 }, { x: 640 + i * 60, y: 140 + (i % 2) * 60, opacity: 0, duration: 1.4, repeat: Math.max(0, Math.floor((b - a) / 2) - 1), repeatDelay: 0.3, immediateRender: false }, a + 0.3 + i * 0.35);
    show(tl, '#g0g', a + 0.5);
    [0, 1, 2].forEach(i => { tl.fromTo(`#g0c${i}`, { x: 420 }, { x: 0, duration: Math.max(0.8, r - a), ease: 'sine.out', immediateRender: false }, a + 0.3 + i * 0.2); tl.to(`#g0c${i}`, { y: -26, duration: 0.25, yoyo: true, repeat: 3 }, r + 0.3 + i * 0.15); });
    up(tl, '#g0tx', r + 0.6);
  };

  // ---------- 1: Mura is stopped ----------
  const demon = `<g stroke="${O}" stroke-width="8"><path d="M-130 170 Q-160 -80 0 -100 Q160 -80 130 170 Q0 210 -130 170Z" fill="#6B3FA0"/><path d="M-80 -74 L-116 -160 L-36 -96 M80 -74 L116 -160 L36 -96" fill="#F2E6C8"/><circle cx="-42" cy="-26" r="22" fill="#fff"/><circle cx="42" cy="-26" r="22" fill="#fff"/><circle cx="-36" cy="-22" r="9" fill="${O}"/><circle cx="36" cy="-22" r="9" fill="${O}"/><path d="M-76 -66 L-20 -48 M76 -66 L20 -48" stroke-linecap="round" stroke-width="12"/><path d="M-60 50 Q0 20 60 50 Q0 100 -60 50Z" fill="#3A1A4A"/><path d="M-36 40 l10 26 l10 -30 M20 36 l10 30 l10 -26" fill="#fff" stroke-width="4"/></g>`;
  const chakra = `<g><circle r="52" fill="none" stroke="${O}" stroke-width="26"/><circle r="52" fill="none" stroke="${GD}" stroke-width="16"/>${[...Array(8)].map((_, i) => `<path d="M0 -62 L10 -84 L-10 -84Z" fill="${GD}" stroke="${O}" stroke-width="4" transform="rotate(${i * 45})"/><line x1="0" y1="0" x2="0" y2="-48" stroke="${GD}" stroke-width="7" transform="rotate(${i * 45})"/>`).join('')}</g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#FFD9A0', '#FFF3DC')}${ground('#C9A06A', '#A9804E')}
    <g transform="translate(560 300)"><g id="g1d">${demon}</g></g>
    ${KR('g1k', 190, 222, 0.8)}${feather(212, 122)}
    <g id="g1cw" opacity="0"><g id="g1c">${chakra}</g></g>
    <g id="g1a" opacity="0">${KID('g1x', 800, 290, 0.57, { cloth: '#FFF1C1', top: '#FF8C1A' })}${KID('g1y', 920, 290, 0.57, { cloth: '#FFD6E8', top: '#E84C8B' })}</g>
    ${sparks('g1s', [[480, 170], [660, 200], [520, 380], [680, 360]], 1.4)}
    ${label('g1tx', 'ముర రాక్షసుడు మాయం!', 500, 70, 42)}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); reset(tl, ['#g1tx', '#g1cw', '#g1a'], a); tl.set('#g1d', { opacity: 1, scale: 1, rotation: 0 }, a); face(tl, 'g1k', 'sm', a);
    tl.fromTo('#g1d', { y: 0 }, { y: -20, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((r - a - 0.8) / 0.3)), immediateRender: false }, a);
    tl.fromTo('#g1cw', { opacity: 1, x: 300, y: 250 }, { x: 560, y: 300, duration: 0.9, ease: 'power1.in', immediateRender: false }, r - 0.9);
    tl.fromTo('#g1c', { rotation: 0 }, { rotation: 1080, transformOrigin: '50% 50%', duration: 1.3, immediateRender: false }, r - 0.9);
    tl.to('#g1d', { opacity: 0, scale: 0.2, rotation: 180, transformOrigin: '50% 50%', duration: 0.6 }, r);
    tl.to('#g1cw', { opacity: 0, duration: 0.3 }, r + 0.4); pop(tl, 'g1s', 4, r + 0.2);
    tl.fromTo('#g1a', { opacity: 1, x: 250 }, { x: -260, duration: Math.max(1, b - r - 0.6), ease: 'none', immediateRender: false }, r + 0.6);
    face(tl, 'g1x', 'op', r + 0.8); face(tl, 'g1y', 'op', r + 0.8); up(tl, '#g1tx', r + 0.8);
  };

  // ---------- 2: Narayana hears a child ----------
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#2A2F6A', '#7C8AD0')}${stars([[90, 70], [180, 160], [420, 60], [950, 150]], 9)}
    <rect y="460" width="${W}" height="80" fill="#2E86DE" stroke="${O}" stroke-width="6"/>
    <g id="g2g" opacity="0">${glowC(680, 220, 200)}</g>
    ${hoods(680, 170, 1.25)}${coils(680, 470)}
    ${VEN('g2v', 680, 230, 0.68, { sit: true })}
    ${KID('g2k', 180, 266, 0.65, { cloth: '#FFD6E8', top: '#E84C8B' })}
    ${[0, 1, 2].map(i => `<g id="g2h${i}" opacity="0">${P('', 0, 0, 1.2, SH.heart)}</g>`).join('')}
    ${label('g2tx', 'స్వామి విన్నారు!', 260, 90, 44)}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); reset(tl, ['#g2tx', '#g2g'], a); face(tl, 'g2k', 'sm', a); face(tl, 'g2v', 'sm', a); folded(tl, 'g2k', a + 0.2);
    tl.set('#g2v-eo', { opacity: 0 }, a); tl.set('#g2v-ec', { opacity: 1 }, a);
    for (let i = 0; i < 3; i++) tl.fromTo(`#g2h${i}`, { opacity: 1, x: 240, y: 260 }, { x: 540, y: 160 + i * 40, opacity: 0, duration: 1.3, immediateRender: false }, a + 0.5 + i * 0.4);
    tl.set('#g2v-eo', { opacity: 1 }, r); tl.set('#g2v-ec', { opacity: 0 }, r);
    show(tl, '#g2g', r); face(tl, 'g2k', 'op', r + 0.3); up(tl, '#g2tx', r + 0.6);
  };

  // ---------- 3: across the Yamuna ----------
  const waves = (y, c) => `<path d="M-200 ${y} ${[...Array(10)].map(() => 'q35 -28 70 0 q35 28 70 0').join(' ')} V580 H-200Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const basket = `<g stroke="${O}" stroke-width="6"><circle cx="0" cy="-22" r="30" fill="#4A7BD8"/><path d="M-10 -26 q4 4 8 0 M6 -26 q4 4 8 0 M-6 -10 q8 6 14 0" fill="none" stroke-width="4"/><path d="M-70 -8 H70 L52 46 H-52Z" fill="#C47A3A"/><path d="M-64 10 H64 M-58 28 H58" fill="none" stroke-width="4"/></g>`;
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#232A55', '#5A6298')}
    <path d="M840 420 Q930 370 1030 400 V560 H840Z" fill="#5E9A2E" stroke="${O}" stroke-width="6"/>
    <g id="g3m">${hoods(0, 120, 0.85)}${fig({ id: 'g3v', x: 0, y: 270, s: 0.62, skin: '#E5AD7C', cloth: '#FFF1C1', top: '#FF9F43', crown: 'kid', beard: '#3A2A1A' })}<g transform="translate(0 205)">${basket}</g></g>
    <g id="g3w">${waves(430, '#2E6FB0')}</g><g id="g3w2">${waves(480, '#4FA3D1')}</g>
    ${[...Array(24)].map((_, i) => `<g id="g3r${i}" opacity="0"><line x1="${40 + (i * 131) % 940}" y1="0" x2="${28 + (i * 131) % 940}" y2="34" stroke="#BFE3FF" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
    ${label('g3tx', 'క్షేమంగా చేరారు!', 250, 80, 42)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b), d = b - a;
    tl.set('#sc3', { opacity: 1 }, a); reset(tl, ['#g3tx'], a); face(tl, 'g3v', 'sm', a);
    tl.fromTo('#g3m', { x: 170, y: 0 }, { x: 800, duration: Math.max(1.5, r - a + 0.8), ease: 'none', immediateRender: false }, a);
    tl.to('#g3m', { y: -40, duration: 0.4 }, r + 0.8);
    for (const [w, q] of [['#g3w', -70], ['#g3w2', 70]]) tl.fromTo(w, { x: 0 }, { x: q, duration: 0.9, yoyo: true, repeat: Math.floor(d / 0.9), immediateRender: false }, a);
    for (let i = 0; i < 24; i++) tl.fromTo(`#g3r${i}`, { opacity: 0.8, y: -40 }, { y: 460, duration: 0.8, ease: 'none', repeat: Math.floor(d / 0.8), immediateRender: false }, a + (i % 8) * 0.1);
    face(tl, 'g3v', 'op', r + 1.2); up(tl, '#g3tx', r + 1);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
