// Ramaya Ramabhadraya (Sri Rama sloka): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see demons spoiling a sage's fire ritual and the sage sad, then young Rama raises his bow, the demons flee, the fire leaps up and the sage smiles.
// 1 we see a child worried in a dark night, then the full moon rises behind Rama, the night turns cool and bright, and Rama gives the child a little bow.
// 2 we see Rama before an empty throne and people waiting, then Rama sits on the throne, a crown lands on his head, and the people cheer and throw flowers.
// 3 we see a child before Rama and Sita on their throne, then the child folds hands and bows, and they bless with hearts.
const SC = (() => {
  const { P, stars, tx, SH, KID, SAGE, RAMA, SITA, heartP, demonIn, flameIn, palace, O, GD, RD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const rep = (d, p) => Math.max(1, Math.floor(d / p));
  const floor = (c) => `<rect x="-10" y="430" width="1020" height="120" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const arm = (tl, sel, deg, t, side) => tl.to(sel, { rotation: deg, transformOrigin: side === 'R' ? '20% 5%' : '80% 5%', duration: 0.4 }, t);
  const show = (tl, sel, t, o = {}) => tl.fromTo(sel, { opacity: 0, scale: 0.3 }, Object.assign({ opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)', immediateRender: false }, o), t);
  const flowers = (p, n) => [...Array(n)].map((_, i) => `<g id="${p}${i}" opacity="0">${at(60 + i * (880 / (n - 1)), 0, SH.marigold)}</g>`).join('');
  const rain = (tl, p, n, t, b) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { y: -30, opacity: 1, rotation: 0 }, { y: 440 - (i % 3) * 40, rotation: 240, duration: 1.6, ease: 'none', immediateRender: false }, t + (i % 4) * 0.22); };
  const throne = (x, w) => at(x, 0, `<path d="M${-w / 2} 430 V150 Q0 40 ${w / 2} 150 V430Z" fill="${GD}" stroke="${O}" stroke-width="7"/><path d="M${-w / 2 + 28} 400 V175 Q0 90 ${w / 2 - 28} 175 V400Z" fill="#B3243B" stroke="${O}" stroke-width="5"/><rect x="${-w / 2 - 26}" y="380" width="${w + 52}" height="50" rx="14" fill="${GD}" stroke="${O}" stroke-width="7"/>`);
  const crown = `<path d="M-50 -86 L50 -86 L42 -126 L24 -108 L0 -150 L-24 -108 L-42 -126Z" fill="${GD}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-110" r="8" fill="#2EC4B6"/><rect x="-54" y="-94" width="108" height="14" rx="6" fill="${GD}" stroke="${O}" stroke-width="5"/>`;

  // ---------- 0: the protector ----------
  const s0 = `<g id="sc0" opacity="0">${bg('m0', '#FFE7B8', '#F6B96B')}${floor('#7FB35F')}
    ${at(170, 228, SAGE('m0s', 0, 0, 0.62, { mood: 'sd', hold: '' }))}
    ${at(370, 430, `<path d="M-80 -30 H80 L60 20 H-60Z" fill="#B5532F" stroke="${O}" stroke-width="7"/><g id="m0fire"><g transform="translate(-6 -28)">${flameIn}</g></g>`)}
    <g id="m0d1">${at(560, 190, demonIn('#6B3FA0'))}</g><g id="m0d2">${at(720, 300, demonIn('#3F7A5A'))}</g>
    <g id="m0rw" opacity="0">${RAMA('m0r', 760, 215, 0.68, { crown: 'mukut' })}</g>
    <g id="m0ar" opacity="0">${at(650, 225, `<line x1="-70" y1="0" x2="60" y2="0" stroke="${O}" stroke-width="12"/><line x1="-70" y1="0" x2="60" y2="0" stroke="${GD}" stroke-width="6"/><path d="M-96 0 L-62 -18 V18Z" fill="${GD}" stroke="${O}" stroke-width="5"/>`)}</g></g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#m0rw', '#m0ar'], { opacity: 0 }, a); tl.set(['#m0d1', '#m0d2'], { x: 0, y: 0, rotation: 0, opacity: 1 }, a); face(tl, 'm0s', 'sd', a);
    tl.fromTo('#m0fire', { scale: 0.55 }, { scale: 0.65, transformOrigin: '50% 100%', duration: 0.3, yoyo: true, repeat: rep(r - a, 0.3), immediateRender: false }, a);
    tl.fromTo('#m0d1', { y: -16 }, { y: 24, duration: 0.55, yoyo: true, repeat: rep(r - a, 0.55) - 1, immediateRender: false }, a);
    tl.fromTo('#m0d2', { x: 30 }, { x: -50, duration: 0.7, yoyo: true, repeat: rep(r - a, 0.7) - 1, immediateRender: false }, a);
    show(tl, '#m0rw', r - 0.4);
    tl.fromTo('#m0ar', { opacity: 1, x: 40 }, { x: -200, opacity: 0, duration: 0.6, ease: 'power1.in', immediateRender: false }, r + 0.3);
    tl.to('#m0d1', { x: -700, y: -350, rotation: -200, duration: 0.9, ease: 'power2.in' }, r + 0.6);
    tl.to('#m0d2', { x: 420, y: -380, rotation: 220, duration: 0.9, ease: 'power2.in' }, r + 0.7);
    tl.to('#m0fire', { scale: 1.25, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)' }, r + 1.0);
    face(tl, 'm0s', 'sm', r + 1.1);
  };

  // ---------- 1: moon-like, cool and wise ----------
  const s1 = `<g id="sc1" opacity="0">${bg('m1', '#4A5FA8', '#B7C9F0')}${stars([[90, 80], [240, 140], [860, 90], [920, 220]], 12)}
    <g id="m1moon">${at(640, 170, `<circle r="150" fill="#FFF7CF" opacity=".35"/><circle r="112" fill="#FFF7CF" stroke="${O}" stroke-width="6"/>`)}</g>
    ${floor('#4E8A68')}
    ${at(640, 205, RAMA('m1r', 0, 0, 0.7, { crown: 'mukut', hold: '' }))}
    ${at(330, 260, KID('m1k', 0, 0, 0.55, { mood: 'sd' }))}
    <g id="m1bow" opacity="0">${at(400, 325, `<path d="M0 -75 Q70 0 0 75" fill="none" stroke="${O}" stroke-width="18"/><path d="M0 -75 Q70 0 0 75" fill="none" stroke="#A0622D" stroke-width="9"/><line x1="0" y1="-75" x2="0" y2="75" stroke="#fff" stroke-width="4"/>`)}</g>
    <rect id="m1dark" x="0" y="0" width="${W}" height="${H}" fill="#0B0F2E" opacity=".55"/></g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set('#m1dark', { opacity: 0.55 }, a); tl.set('#m1bow', { opacity: 0 }, a); tl.set(['#m1k-aR', '#m1r-aL'], { rotation: 0 }, a); face(tl, 'm1k', 'sd', a);
    tl.fromTo('#m1moon', { y: 340 }, { y: 0, duration: 1.4, ease: 'power2.out', immediateRender: false }, r - 0.6);
    tl.to('#m1dark', { opacity: 0, duration: 1.2 }, r - 0.2);
    face(tl, 'm1k', 'sm', r + 0.4);
    arm(tl, '#m1r-aL', 45, r + 0.8, 'L'); arm(tl, '#m1k-aR', -50, r + 1.0, 'R');
    show(tl, '#m1bow', r + 1.2);
  };

  // ---------- 2: lord of the Raghu clan ----------
  const s2 = `<g id="sc2" opacity="0">${bg('m2', '#BFE3F7', '#FFE7B8')}${palace(170, 260, 1.1)}${palace(830, 260, 1.1)}${floor('#E0A458')}
    ${throne(500, 270)}
    <g id="m2rm">${at(500, 205, RAMA('m2r', 0, 0, 0.68, { crown: 'none', hold: '' }))}</g>
    <g id="m2cr" opacity="0">${at(500, 205, `<g transform="scale(.68)">${crown}</g>`)}</g>
    ${[['m2a', 110, '#2FA36B'], ['m2b', 265, '#8E44AD'], ['m2c', 735, '#E63946'], ['m2d', 890, '#2E86DE']].map(([id, x, c]) => at(x, 295, KID(id, 0, 0, 0.45, { top: c, mood: 'sm' }))).join('')}
    ${flowers('m2f', 12)}</g>`;
  const people = ['m2a', 'm2b', 'm2c', 'm2d'];
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set('#m2cr', { opacity: 0 }, a); tl.set('#m2rm', { y: 45 }, a);
    for (let i = 0; i < 12; i++) tl.set(`#m2f${i}`, { opacity: 0 }, a);
    people.forEach(p => tl.set([`#${p}-aR`, `#${p}-aL`], { rotation: 0 }, a));
    tl.to('#m2rm', { y: 0, duration: 0.6, ease: 'power2.inOut' }, r - 0.3);
    tl.fromTo('#m2cr', { opacity: 0, y: -220 }, { opacity: 1, y: 0, duration: 0.7, ease: 'bounce.out', immediateRender: false }, r + 0.3);
    people.forEach((p, i) => { const t = r + 0.9 + i * 0.08; face(tl, p, 'op', t); arm(tl, `#${p}-aR`, -125, t, 'R'); arm(tl, `#${p}-aL`, 125, t, 'L'); });
    rain(tl, 'm2f', 12, r + 1.0, b);
  };

  // ---------- 3: Sita's husband, we bow ----------
  const s3 = `<g id="sc3" opacity="0">${bg('m3', '#FFD9C2', '#FFF1D6')}${floor('#C9784A')}
    ${throne(640, 440)}
    ${at(550, 215, RAMA('m3r', 0, 0, 0.66, { sit: true }))}${at(740, 225, SITA('m3s', 0, 0, 0.62, { sit: true }))}
    <g id="m3kw">${at(220, 255, KID('m3k', 0, 0, 0.58, {}))}</g>
    ${[0, 1, 2].map(i => `<g id="m3h${i}" opacity="0">${at(330 + i * 70, 190 - i * 45, heartP(0.55))}</g>`).join('')}
    ${flowers('m3f', 12)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set('#m3kw', { rotation: 0 }, a); tl.set(['#m3k-aR', '#m3k-aL'], { rotation: 0 }, a);
    [0, 1, 2].forEach(i => tl.set(`#m3h${i}`, { opacity: 0 }, a)); for (let i = 0; i < 12; i++) tl.set(`#m3f${i}`, { opacity: 0 }, a);
    arm(tl, '#m3k-aR', 55, r - 0.2, 'R'); arm(tl, '#m3k-aL', -55, r - 0.2, 'L');
    tl.to('#m3kw', { rotation: 16, transformOrigin: '50% 100%', duration: 0.6, ease: 'power2.inOut' }, r + 0.3);
    [0, 1, 2].forEach(i => show(tl, `#m3h${i}`, r + 0.8 + i * 0.25));
    rain(tl, 'm3f', 12, r + 1.0, b);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
