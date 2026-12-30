// Lingashtakam, verse 1: one picture-story per line (1000x540 window). See sloka.json.
const SC = (() => {
  const { P, stars, tx, SH, KID, SHIVA, VEN, SAGE, lotus, O, GD } = ST;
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


  const walk = (tl, sel, x0, t, d) => tl.fromTo(sel, { x: x0 }, { x: 0, duration: d, ease: 'sine.out', immediateRender: false }, t);
  const flowers = (p, n) => [...Array(n)].map((_, i) => `<g id="${p}${i}" opacity="0">${P('', 0, 0, 1.1, i % 2 ? SH.marigold : SH.petal)}</g>`).join('');
  // Brahma: a white-bearded figure with two extra side faces (four-faced)
  const sideFace = (x) => `<g transform="translate(${x} -40)"><circle r="34" fill="#F0A88C" stroke="${O}" stroke-width="5"/><circle cx="-10" cy="-6" r="4" fill="${O}"/><circle cx="10" cy="-6" r="4" fill="${O}"/><path d="M-22 10 Q0 46 22 10Z" fill="#F4F4F4" stroke="${O}" stroke-width="4"/><path d="M-26 -26 L-18 -52 L0 -36 L18 -52 L26 -26Z" fill="${GD}" stroke="${O}" stroke-width="4"/></g>`;
  const brahma = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${sideFace(-66)}${sideFace(66)}</g>${SAGE(id, x, y, s, { skin: '#F0A88C', cloth: '#E63946', crown: 'mukut' })}`;

  // ---------- 0: Brahma and Vishnu offer flowers ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#FFD9A0', '#FFF3DC')}${ground()}
    <g transform="translate(500 470) scale(1.35)">${lingam('n0l')}</g>
    ${[[65, 346], [935, 346]].map(([x, y], i) => `<g id="n0g${i}">${SAGE('n0gd' + i, x, y, 0.4, { skin: '#F3C08B', cloth: i ? '#7B5CD6' : '#2EC4B6', crown: 'crown', beard: '', hold: 'none' })}</g>`).join('')}
    <g id="n0bw">${brahma('n0b', 220, 222, 0.8)}</g>
    <g id="n0vw">${VEN('n0v', 790, 222, 0.8, { hold: 'none' })}</g>
    ${flowers('n0f', 10)}
    ${label('n0tx', 'బ్రహ్మ, విష్ణువు పూజిస్తారు!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); reset(tl, ['#n0tx', '#n0lg'], a);
    face(tl, 'n0b', 'sm', a); face(tl, 'n0v', 'sm', a);
    walk(tl, '#n0bw', -260, a, Math.max(0.6, r - a - 0.2)); walk(tl, '#n0vw', 260, a, Math.max(0.6, r - a - 0.2));
    tl.fromTo('#n0lg', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.6, immediateRender: false }, r);
    for (let i = 0; i < 10; i++) {
      const left = i % 2 === 0, x0 = left ? 310 : 690, x1 = 430 + i * 16, t = r + i * 0.12;
      tl.fromTo(`#n0f${i}`, { opacity: 1, x: x0, y: 290 }, { x: x1, duration: 0.8, ease: 'none', immediateRender: false }, t);
      tl.fromTo(`#n0f${i}`, { y: 290 }, { keyframes: { y: [290, 80, 158 + (i % 3) * 10] }, duration: 0.8, immediateRender: false }, t);
    }
    folded(tl, 'n0gd0', r + 0.4); folded(tl, 'n0gd1', r + 0.4);
    tl.fromTo('#n0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.0);
  };

  // ---------- 1: the washed Lingam shines ----------
  const bel = `<g transform="scale(.3)">${[-70, 0, 70].map(q => `<path transform="rotate(${q})" d="M0 0 Q-38 -46 -24 -104 Q-10 -142 0 -150 Q10 -142 24 -104 Q38 -46 0 0Z" fill="#4E9A3A" stroke="${O}" stroke-width="14"/>`).join('')}</g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#9FD8F5', '#EAF7FF')}${ground()}
    <g transform="translate(620 470) scale(1.4)">${lingam('n1l')}
      <g id="n1d" fill="#A9855B" opacity=".92"><path d="M-62 -90 V-160 Q-62 -230 0 -230 Q62 -230 62 -160 V-90 Q30 -70 0 -96 Q-30 -70 -62 -90Z" stroke="${O}" stroke-width="5"/><circle cx="-30" cy="-60" r="16"/><circle cx="34" cy="-52" r="20"/><circle cx="-90" cy="-20" r="18"/></g></g>
    <g id="n1bl" opacity="0">${P('', 620, 150, 1.4, bel)}</g>
    ${KID('n1k', 270, 206, 0.85, { cloth: '#FFF1C1', top: '#FF8C1A' })}
    <g id="n1pot" transform="translate(430 140)"><g id="n1potr"><path d="M-34 -18 Q-52 40 0 46 Q52 40 34 -18Z" fill="#D98E3A" stroke="${O}" stroke-width="6"/><ellipse cy="-20" rx="30" ry="9" fill="#F2B661" stroke="${O}" stroke-width="5"/></g></g>
    ${flowers('n1w', 0)}${[...Array(12)].map((_, i) => `<g id="n1w${i}" opacity="0">${P('', 0, 0, 1, SH.drop)}</g>`).join('')}
    ${sparks('n1s', [[500, 190], [750, 220], [710, 130], [500, 370], [750, 370]])}
    ${label('n1tx', 'స్వచ్ఛంగా మెరిసే లింగం!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), t0 = a + 0.4;
    tl.set('#sc1', { opacity: 1 }, a); reset(tl, ['#n1tx', '#n1lg', '#n1bl'], a);
    tl.set('#n1d', { opacity: 0.92 }, a); face(tl, 'n1k', 'sm', a); armsDown(tl, 'n1k', a);
    tl.to('#n1k-aR', { rotation: -110, transformOrigin: '20% 5%', duration: 0.35 }, a + 0.1);
    tl.fromTo('#n1potr', { rotation: 0 }, { rotation: 75, transformOrigin: '50% 50%', duration: 0.4, immediateRender: false }, t0);
    for (let i = 0; i < 12; i++) tl.fromTo(`#n1w${i}`, { opacity: 1, x: 465, y: 145 }, { x: 560 + (i % 5) * 30, y: 280 + (i % 3) * 35, opacity: 0, duration: 0.7, ease: 'power1.in', immediateRender: false }, t0 + 0.2 + i * Math.max(0.1, (r - t0) / 12));
    tl.to('#n1d', { opacity: 0, duration: Math.max(0.8, r - t0), ease: 'power1.in' }, t0 + 0.4);
    tl.fromTo('#n1lg', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.6, immediateRender: false }, r + 0.3);
    pop(tl, 'n1s', 5, r + 0.3);
    tl.fromTo('#n1bl', { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.6, ease: 'bounce.out', immediateRender: false }, r + 0.6);
    face(tl, 'n1k', 'op', r + 0.6);
    tl.fromTo('#n1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 0.9);
  };

  // ---------- 2: sorrow goes away ----------
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#4A5080', '#A9B4E0')}<g id="n2day" opacity="0">${bg('q2b', '#FFD9A0', '#FFF3DC')}</g>${ground()}
    <g transform="translate(690 470) scale(1.4)">${lingam('n2l')}</g>
    <g id="n2w" opacity="0"><circle cx="300" cy="300" r="220" fill="#FFF3B0" opacity=".5"/><circle cx="300" cy="300" r="160" fill="#FFE27A" opacity=".5"/></g>
    ${KID('n2k', 300, 206, 0.85, { cloth: '#D9E8FF', top: '#4A7BD8' })}
    ${[0, 1, 2, 3].map(i => `<g id="n2t${i}" opacity="0">${P('', i % 2 ? 319 : 281, 185, 1.3, SH.drop)}</g>`).join('')}
    ${sparks('n2s', [[150, 170], [450, 180], [160, 400], [450, 380]])}
    ${label('n2tx', 'బాధ పోయింది!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); reset(tl, ['#n2tx', '#n2lg', '#n2w', '#n2day'], a);
    face(tl, 'n2k', 'sd', a);
    for (let i = 0; i < 4; i++) tl.fromTo(`#n2t${i}`, { opacity: 1, y: 0 }, { y: 130, opacity: 0, duration: 0.8, ease: 'power1.in', repeat: Math.max(0, Math.floor((r - a) / 1.2) - 1), repeatDelay: 0.4, immediateRender: false }, a + 0.2 + i * 0.25);
    tl.fromTo('#n2lg', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.6, immediateRender: false }, r - 0.3);
    tl.fromTo('#n2w', { opacity: 0, x: 390 }, { opacity: 1, x: 0, duration: 0.8, immediateRender: false }, r);
    tl.set([0, 1, 2, 3].map(i => `#n2t${i}`), { opacity: 0 }, r + 0.5);
    tl.to('#n2day', { opacity: 1, duration: 0.8 }, r + 0.3);
    face(tl, 'n2k', 'op', r + 0.7); pop(tl, 'n2s', 4, r + 0.7);
    tl.fromTo('#n2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 0.9);
  };

  // ---------- 3: bow, and Shiva blesses ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#3D5AA8', '#C9DBFF')}${stars([[90, 60], [200, 160], [880, 70], [950, 200]], 9)}${ground()}
    <g id="n3sv" opacity="0"><circle cx="560" cy="150" r="170" fill="#FFF3B0" opacity=".5"/>${SHIVA('n3sh', 560, 106, 0.6)}</g>
    <g transform="translate(560 510) scale(1.15)">${lingam('n3l')}</g>
    <g id="n3kw">${KID('n3k', 230, 222, 0.8, { cloth: '#FFD6E8', top: '#E84C8B' })}</g>
    ${flowers('n3f', 12)}
    ${label('n3tx', 'హర హర మహాదేవ!', 815, 300, 36)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); reset(tl, ['#n3tx', '#n3lg', '#n3sv'], a);
    face(tl, 'n3k', 'sm', a); face(tl, 'n3sh', 'sm', a); folded(tl, 'n3k', a + 0.1);
    tl.fromTo('#n3kw', { rotation: 0 }, { rotation: 18, svgOrigin: '230 470', duration: 0.6, yoyo: true, repeat: 1, repeatDelay: 0.6, ease: 'sine.inOut', immediateRender: false }, a + 0.5);
    tl.fromTo('#n3lg', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.5, immediateRender: false }, r);
    tl.fromTo('#n3sv', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.6)', immediateRender: false }, r + 0.2);
    tl.to('#n3sh-aL', { rotation: -130, transformOrigin: '80% 5%', duration: 0.4 }, r + 0.9);
    for (let i = 0; i < 12; i++) tl.fromTo(`#n3f${i}`, { opacity: 1, x: 150 + i * 65, y: -30 }, { y: 420 + (i % 4) * 25, rotation: 180, duration: 2.2, ease: 'none', immediateRender: false }, r + 0.8 + i * 0.1);
    face(tl, 'n3k', 'op', r + 1.2);
    tl.fromTo('#n3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.3);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
