// Mangalam Bhagavan Vishnuh: one picture-story per line (1000x540 window). See sloka.json.
const SC = (() => {
  const { P, stars, tx, SH, KID, DEVI, VEN, lotus, diya, tree, O, GD, RD } = ST;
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
  // Garuda: a great golden eagle with a little crown, wings in their own groups so they can flap
  const wing = (side) => `<path d="M0 0 Q${side * 120} -150 ${side * 300} -110 Q${side * 250} -70 ${side * 280} -40 Q${side * 200} -30 ${side * 230} 10 Q${side * 140} 10 ${side * 150} 50 Q${side * 70} 40 0 40Z" fill="#F2A33A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M${side * 60} 10 Q${side * 150} -60 ${side * 250} -80" stroke="${RD}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const GARUDA = (p, x, y, s) => P('', x, y, s, `<g id="${p}wl">${wing(-1)}</g><g id="${p}wr">${wing(1)}</g>
    <ellipse cx="0" cy="40" rx="60" ry="90" fill="${RD}" stroke="${O}" stroke-width="7"/><path d="M-40 110 L-60 160 M0 120 L0 170 M40 110 L60 160" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="0" cy="-50" r="56" fill="#FFF6E0" stroke="${O}" stroke-width="7"/><path d="M-34 -96 L34 -96 L28 -126 L12 -112 L0 -138 L-12 -112 L-28 -126Z" fill="${GD}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-20" cy="-58" r="8" fill="${O}"/><circle cx="20" cy="-58" r="8" fill="${O}"/><path d="M-18 -34 Q0 -44 18 -34 Q10 6 0 14 Q-10 6 -18 -34Z" fill="#FF9F1C" stroke="${O}" stroke-width="5"/>`);

  const show = (tl, sel, t, d = 0.5) => tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: d, immediateRender: false }, t);
  const up = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, t);
  const grow = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t);
  const cheer = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: -140, transformOrigin: '20% 5%', duration: 0.3 }, t); tl.to(`#${id}-aL`, { rotation: 140, transformOrigin: '80% 5%', duration: 0.3 }, t); face(tl, id, 'op', t); };
  const glowC = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B0" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#FFE27A" opacity=".55"/>`;

  // ---------- 0: Vishnu brings colour ----------
  const FL = [[60, 505], [150, 480], [245, 520], [330, 488], [670, 488], [755, 520], [850, 480], [940, 505]];
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#7C7F8A', '#B9BBC2')}<rect y="440" width="${W}" height="100" fill="#8D8F96" stroke="${O}" stroke-width="6"/>
    <g id="m0day" opacity="0">${bg('q0b', '#9FD8F5', '#FFF3DC')}${ground()}</g>
    <g id="m0g" opacity="0">${glowC(500, 270, 230)}</g>
    <g id="m0vw" opacity="0">${VEN('m0v', 500, 222, 0.85)}</g>
    ${FL.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g id="m0f${i}" opacity="0">${P('', 0, -22, 2.2, i % 2 ? SH.marigold : SH.petal)}</g></g>`).join('')}
    ${label('m0tx', 'శుభం కలుగుతుంది!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); reset(tl, ['#m0day', '#m0g', '#m0vw', '#m0tx'], a); face(tl, 'm0v', 'sm', a);
    tl.fromTo('#m0vw', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'back.out(1.5)', immediateRender: false }, a + 0.4);
    show(tl, '#m0g', r); show(tl, '#m0day', r, 1);
    tl.to('#m0v-aL', { rotation: 120, transformOrigin: '80% 5%', duration: 0.4 }, r);
    FL.forEach((_, i) => grow(tl, `#m0f${i}`, r + 0.3 + i * 0.12));
    up(tl, '#m0tx', r + 1.2);
  };

  // ---------- 1: Garuda frees the kite ----------
  const kite = `<g stroke="${O}" stroke-width="5"><path d="M0 -55 L42 0 L0 55 L-42 0Z" fill="#E63946"/><path d="M0 -55 V55 M-42 0 H42"/><path d="M0 55 q-20 25 0 45 q20 20 0 40" fill="none"/></g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#8FD3F5', '#E4F6FF')}${ground()}
    ${tree(170, 475, 0.95)}
    <line x1="930" y1="480" x2="930" y2="90" stroke="${O}" stroke-width="16" stroke-linecap="round"/><line x1="930" y1="480" x2="930" y2="90" stroke="#C47A3A" stroke-width="8"/>
    <path d="M930 95 L760 130 L930 185Z" fill="#FFC93C" stroke="${O}" stroke-width="6"/><g transform="translate(878 141) scale(.16)">${wing(-1)}${wing(1)}<circle cy="-20" r="45" fill="#FFF6E0" stroke="${O}" stroke-width="20"/></g>
    ${KID('m1k', 580, 236, 0.75, { cloth: '#FFF1C1', top: '#FF8C1A' })}
    <g id="m1kt">${kite}</g>
    <g id="m1gd" opacity="0">${GARUDA('m1', 0, 0, 0.55)}</g>
    ${label('m1tx', 'గరుడుడు సాయం చేశాడు!', 500, 60, 42)}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), t0 = a + 0.6;
    tl.set('#sc1', { opacity: 1 }, a); reset(tl, ['#m1tx', '#m1gd'], a); face(tl, 'm1k', 'sd', a); armsDown(tl, 'm1k', a);
    tl.set('#m1kt', { x: 220, y: 170, rotation: 30 }, a);
    const d = Math.max(0.6, (r - t0) * 0.6);
    tl.fromTo('#m1gd', { opacity: 1, x: 860, y: 110, scale: 0.3 }, { x: 250, y: 110, scale: 1, transformOrigin: '50% 50%', duration: d, ease: 'sine.inOut', immediateRender: false }, t0);
    for (const [w, q] of [['#m1wl', 18], ['#m1wr', -18]]) tl.fromTo(w, { rotation: 0 }, { rotation: q, transformOrigin: q > 0 ? '100% 80%' : '0% 80%', duration: 0.25, yoyo: true, repeat: Math.floor((b - t0) / 0.25), immediateRender: false }, t0);
    tl.to('#m1gd', { x: 420, y: 190, duration: Math.max(0.6, r - t0 - d) + 0.4, ease: 'sine.inOut' }, t0 + d + 0.1);
    tl.to('#m1kt', { x: 470, y: 270, rotation: 0, duration: Math.max(0.6, r - t0 - d) + 0.4, ease: 'sine.inOut' }, t0 + d + 0.1);
    cheer(tl, 'm1k', r + 0.6);
    tl.to('#m1gd', { x: 790, y: 290, duration: 0.8, ease: 'sine.inOut' }, r + 0.8);
    up(tl, '#m1tx', r + 0.9);
  };

  // ---------- 2: lotus eyes, lotus opens ----------
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#FFD9A0', '#FFF3DC')}${ground()}
    <ellipse cx="700" cy="440" rx="270" ry="65" fill="#4FA3D1" stroke="${O}" stroke-width="6"/>
    ${[[510, 455], [890, 435]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="62" ry="18" fill="#3E8E41" stroke="${O}" stroke-width="5"/>`).join('')}
    <g transform="translate(700 440)"><g id="m2bud"><path d="M0 0 Q-60 -70 0 -170 Q60 -70 0 0Z" fill="#FF8FB1" stroke="${O}" stroke-width="7"/><path d="M0 -10 Q-26 -70 0 -140" fill="none" stroke="${O}" stroke-width="4" opacity=".5"/></g></g>
    <g id="m2g" opacity="0">${glowC(700, 360, 150)}</g>
    <g transform="translate(700 440)"><g id="m2op" opacity="0">${lotus(0, 0, 2)}</g></g>
    ${VEN('m2v', 220, 222, 0.85)}
    ${sparks('m2s', [[560, 260], [840, 270], [700, 170], [330, 110]])}
    ${label('m2tx', 'కమలం విరిసింది!', 650, 90, 44)}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); reset(tl, ['#m2tx', '#m2g', '#m2op'], a); tl.set('#m2bud', { opacity: 1, scale: 1 }, a);
    tl.set('#m2v-eo', { opacity: 0 }, a); tl.set('#m2v-ec', { opacity: 1 }, a); face(tl, 'm2v', 'sm', a);
    tl.fromTo('#m2bud', { rotation: -5 }, { rotation: 5, transformOrigin: '50% 100%', duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)) - 1, immediateRender: false }, a);
    tl.set('#m2v-eo', { opacity: 1 }, r); tl.set('#m2v-ec', { opacity: 0 }, r);
    show(tl, '#m2g', r + 0.2);
    tl.to('#m2bud', { opacity: 0, duration: 0.3 }, r + 0.3); show(tl, '#m2op', r + 0.3);
    pop(tl, 'm2s', 4, r + 0.6); up(tl, '#m2tx', r + 0.9);
  };

  // ---------- 3: Hari comes home, lamps light ----------
  const LX = [300, 390, 610, 700];
  const house = `<path d="M270 190 L500 40 L730 190Z" fill="#C2410C" stroke="${O}" stroke-width="7"/><rect x="300" y="190" width="400" height="285" fill="#E8C9A0" stroke="${O}" stroke-width="7"/><rect x="420" y="250" width="160" height="225" rx="10" fill="#5A3A1E" stroke="${O}" stroke-width="6"/>`;
  const toran = `<path d="M420 255 Q500 290 580 255" fill="none" stroke="#3E8E41" stroke-width="8"/>${[...Array(7)].map((_, i) => `<path d="M${434 + i * 22} ${266 + (3 - Math.abs(i - 3)) * 5} q-10 20 0 34 q10 -14 0 -34Z" fill="#4E9A3A" stroke="${O}" stroke-width="3"/>`).join('')}`;
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#232A55', '#6A72A8')}${stars([[90, 60], [200, 150], [880, 70], [950, 200]], 9)}${ground()}
    ${house}
    <g id="m3lit" opacity="0"><rect x="420" y="250" width="160" height="225" rx="10" fill="#FFD66B" stroke="${O}" stroke-width="6"/>${toran}</g>
    <g id="m3vw" opacity="0">${VEN('m3v', 500, 296, 0.55, { hold: 'none' })}</g>
    <g id="m3m">${DEVI('m3d', 180, 234, 0.75, '#E63946', '#FFC93C', { hold: 'none' })}</g>
    <g id="m3c">${KID('m3k', 820, 266, 0.65, { cloth: '#FFD6E8', top: '#E84C8B' })}</g>
    ${LX.map((x, i) => `<g id="m3l${i}" opacity="0">${glowC(x, 470, 45)}${diya(x, 505, 0.8)}</g>`).join('')}
    ${label('m3tx', 'ఇల్లంతా శుభం!', 830, 110, 42)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); reset(tl, ['#m3tx', '#m3lit', '#m3vw'], a); LX.forEach((_, i) => tl.set(`#m3l${i}`, { opacity: 0 }, a));
    face(tl, 'm3k', 'sm', a); face(tl, 'm3d', 'sm', a); face(tl, 'm3v', 'sm', a); folded(tl, 'm3d', a + 0.2);
    show(tl, '#m3lit', r - 0.3);
    tl.fromTo('#m3vw', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.8, ease: 'back.out(1.5)', immediateRender: false }, r);
    LX.forEach((_, i) => show(tl, `#m3l${i}`, r + 0.4 + i * 0.3, 0.3));
    cheer(tl, 'm3k', r + 1.6); up(tl, '#m3tx', r + 1.7);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
