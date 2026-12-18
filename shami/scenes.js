// Shami Shamayate Papam (the Shami tree sloka of Dasara): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Shami shamayate papam: we see a sad boy with a grumpy dark rain cloud over his head beside the Shami tree, then he folds his hands to the tree, the cloud melts away, the sun comes out and he smiles.
// 1 Shami shatru vinashini: we see a big thorny monster blocking a little girl's path to the Shami tree, then the tree's leaves glow, golden light strikes the monster and it crumbles to dust, and the girl walks on happily.
// 2 Arjunasya dhanurdhari: we see Arjuna and Bhima hide their bow and mace in a cloth bundle up in the Shami tree and the seasons pass (sun and moon), then the bundle comes down, the bow shines golden in Arjuna's hand, safe as ever.
// 3 Ramasya priyadarshini: we see Lord Rama, bow on his shoulder, come to the Shami tree and fold his hands, then the tree glows and showers golden leaves, and two children catch the gold leaves, share them and hug.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, stars, tx, SH, fig, KID, RAMA, demonIn, O, GD, RD } = ST;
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
  const ground = (c = '#7CB342', c2 = '#5E9A2E') => `<path d="M-20 466 Q250 446 500 466 Q750 486 1020 458 V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/><path d="M-20 510 Q400 490 1020 506 V560 H-20Z" fill="${c2}"/>`;
  const sun = (id, x, y, s) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y}) scale(${s})">${[...Array(12)].map((_, i) => `<path d="M0 -70 L12 -100 L-12 -100Z" fill="#FFB703" stroke="${O}" stroke-width="4" transform="rotate(${i * 30})"/>`).join('')}<circle r="62" fill="#FFD23F" stroke="${O}" stroke-width="6"/><circle cx="-20" cy="-8" r="7" fill="${O}"/><circle cx="20" cy="-8" r="7" fill="${O}"/><path d="M-22 18 Q0 36 22 18" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
  const moon = (id, x, y, s) => `<g id="${id}" opacity="0"><g transform="translate(${x} ${y}) scale(${s})"><path d="M20 -60 A62 62 0 1 0 20 60 A48 48 0 1 1 20 -60Z" fill="#FFF3B0" stroke="${O}" stroke-width="6"/></g></g>`;
  // the Shami tree: thorny trunk with the red-and-yellow sacred thread, feathery leaf clouds; `${id}g` is its glow, `${id}gl` its golden leaves
  const leafCl = (cx, cy, rx, ry, c, c2) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${O}" stroke-width="6"/>${[...Array(7)].map((_, k) => { const t = k / 7 * 6.283, x = cx + Math.cos(t) * rx * 0.55, y = cy + Math.sin(t) * ry * 0.5; return `<path d="M${x - 18} ${y} q18 -12 36 0" fill="none" stroke="${c2}" stroke-width="5" stroke-linecap="round"/>`; }).join('')}`;
  const shamiT = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}">
    <g id="${id}g" opacity="0"><circle cx="0" cy="-300" r="250" fill="#FFF3B0" opacity=".55"/><circle cx="0" cy="-300" r="190" fill="#FFE27A" opacity=".6"/></g>
    <path d="M-34 0 Q-26 -150 -30 -250 L30 -250 Q26 -150 34 0Z" fill="#8B5A2B" stroke="${O}" stroke-width="6"/>
    <path d="M-28 -170 l-14 -8 M28 -120 l14 -8 M-30 -80 l-14 -6" stroke="${O}" stroke-width="4"/>
    <path d="M-32 -60 Q0 -48 32 -60" fill="none" stroke="#E63946" stroke-width="10"/><path d="M-32 -46 Q0 -34 32 -46" fill="none" stroke="#FFC93C" stroke-width="8"/>
    <path d="M-20 -240 Q-80 -280 -120 -300 M20 -240 Q80 -280 120 -300" fill="none" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M-20 -240 Q-80 -280 -120 -300 M20 -240 Q80 -280 120 -300" fill="none" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/>
    <g class="sway">${leafCl(-130, -310, 110, 70, '#4E9A3A', '#7CC45A')}${leafCl(130, -310, 110, 70, '#4E9A3A', '#7CC45A')}${leafCl(0, -380, 140, 85, '#5BAA4A', '#8FD46A')}${leafCl(-60, -260, 90, 50, '#3E8E41', '#6BBF59')}${leafCl(60, -260, 90, 50, '#3E8E41', '#6BBF59')}</g>
    <g id="${id}gl" opacity="0">${[[-150, -330], [-60, -400], [40, -420], [140, -330], [-90, -270], [80, -270], [0, -340]].map(([a, b]) => `<path transform="translate(${a} ${b})" d="M0 -16 Q12 0 0 16 Q-12 0 0 -16Z" fill="#FFD23F" stroke="${O}" stroke-width="3"/>`).join('')}</g>
  </g></g>`;
  const glow = (tl, id, t) => {
    tl.fromTo(`#${id}g`, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.5, immediateRender: false }, t);
    tl.fromTo(`#${id}gl`, { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 5, immediateRender: false }, t + 0.2);
  };
  const reset = (tl, ids, a) => tl.set(ids, { opacity: 0 }, a);

  // ---------- 0: the sad cloud of wrongs melts away ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#8C93A6', '#C9CDD6')}
    <g id="t0day" opacity="0">${bg('q0d', '#7EC8F0', '#D8F2FF')}</g>
    ${sun('t0sun', 860, 110, 0.9)}
    ${ground()}
    ${shamiT('t0t', 300, 470, 0.95)}
    <g transform="translate(640 0)"><g id="t0kw">${KID('t0k', 0, 330, 0.45, { mood: 'sd' })}</g></g>
    <g transform="translate(640 150)"><g id="t0cl"><path d="M-110 30 Q-130 -14 -84 -24 Q-74 -74 -14 -62 Q30 -96 70 -54 Q120 -60 116 -10 Q140 20 104 34 Z" fill="#4A4658" stroke="${O}" stroke-width="6"/>
      <path d="M-40 -20 l24 8 M40 -20 l-24 8" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M-20 18 Q0 4 20 18" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g id="t0rn">${[-70, -30, 10, 50, 90].map((x, i) => `<path d="M${x} ${50 + (i % 2) * 14} l-6 18" stroke="#7FD0FF" stroke-width="6" stroke-linecap="round"/>`).join('')}</g></g></g>
    ${sparks('t0s', [[560, 120], [740, 110], [520, 260], [760, 250]])}
    ${label('t0tx', 'బాధలు పోయాయి!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); reset(tl, ['#t0day', '#t0sun', '#t0tx', '#t0tg', '#t0tgl'], a);
    tl.set('#t0cl', { opacity: 1, scale: 1, y: 0 }, a); tl.set('#t0kw', { rotation: 0 }, a);
    face(tl, 't0k', 'sd', a); armsDown(tl, 't0k', a);
    // the grumpy cloud follows the boy and rains on him
    tl.fromTo('#t0rn', { y: 0 }, { y: 16, duration: 0.3, repeat: rep(r - a, 0.3), ease: 'none', immediateRender: false }, a);
    tl.fromTo('#t0cl', { x: -6 }, { x: 6, duration: 0.5, yoyo: true, repeat: rep(r - a, 0.5), ease: 'sine.inOut', immediateRender: false }, a);
    // he folds his hands and bows to the Shami tree
    folded(tl, 't0k', r - 0.4);
    tl.to('#t0kw', { rotation: -10, transformOrigin: '50% 100%', duration: 0.4 }, r - 0.3);
    glow(tl, 't0t', r);
    // the cloud shrinks and melts away; the sky clears and the sun smiles
    tl.to('#t0cl', { scale: 0.2, opacity: 0, y: -60, transformOrigin: '50% 50%', duration: 0.8, ease: 'power2.in' }, r + 0.3);
    tl.fromTo('#t0day', { opacity: 0 }, { opacity: 1, duration: 0.8, immediateRender: false }, r + 0.4);
    tl.fromTo('#t0sun', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, r + 0.6);
    tl.to('#t0kw', { rotation: 0, duration: 0.3 }, r + 1);
    face(tl, 't0k', 'sm', r + 1);
    pop(tl, 't0s', 4, r + 1);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 1: the thorny monster crumbles ----------
  const thorny = `<g transform="translate(560 330) scale(1.6)"><g id="t1m">${demonIn('#6B3FA0')}${[[-62, 0], [62, 0], [-50, 44], [50, 44], [-40, -40], [40, -40]].map(([x, y]) => `<path d="M${x} ${y} l${x < 0 ? -22 : 22} -8 l${x < 0 ? 6 : -6} 18Z" fill="#3E8E41" stroke="${O}" stroke-width="3"/>`).join('')}</g></g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#7EA6C9', '#DCEBF5')}
    ${ground('#C9A36B', '#B08850')}
    <path d="M60 500 Q400 470 960 492" fill="none" stroke="#E8D5B0" stroke-width="30" stroke-linecap="round"/>
    ${shamiT('t1t', 840, 470, 0.85)}
    <g id="t1beam" opacity="0"><path d="M800 200 L600 300 L620 330 Z" fill="#FFE27A" stroke="#FFB703" stroke-width="5"/><path d="M760 140 L590 270 L610 290Z" fill="#FFF3B0"/></g>
    ${thorny}
    <g id="t1dust">${[...Array(8)].map((_, i) => `<g id="t1d${i}" opacity="0">${P('', 500 + (i % 4) * 40, 300 + Math.floor(i / 4) * 70, 0.8, SH.dust)}</g>`).join('')}</g>
    <g transform="translate(200 0)"><g id="t1kw">${KID('t1k', 0, 330, 0.45, { mood: 'sd', cloth: '#FFD6E8', top: '#E84C8B' })}</g></g>
    ${sparks('t1s', [[700, 140], [880, 120], [620, 220]])}
    ${label('t1tx', 'శత్రువు మాయం!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); reset(tl, ['#t1beam', '#t1tx', '#t1tg', '#t1tgl'], a);
    for (let i = 0; i < 8; i++) tl.set(`#t1d${i}`, { opacity: 0, x: 0, y: 0 }, a);
    tl.set('#t1m', { opacity: 1, scale: 1, y: 0 }, a); tl.set('#t1kw', { x: 0 }, a);
    face(tl, 't1k', 'sd', a); armsDown(tl, 't1k', a);
    // the monster stomps and growls, blocking the path; the girl steps back
    tl.fromTo('#t1m', { y: 0 }, { y: -14, duration: 0.25, yoyo: true, repeat: rep(r - a, 0.25), ease: 'power1.out', immediateRender: false }, a);
    tl.fromTo('#t1kw', { x: 0 }, { x: -30, duration: 0.5, immediateRender: false }, a + 0.2);
    // the Shami tree glows and its light strikes the monster
    glow(tl, 't1t', r);
    tl.fromTo('#t1beam', { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, r + 0.3);
    // it crumbles to dust that blows away
    tl.to('#t1m', { scale: 0.1, opacity: 0, transformOrigin: '50% 80%', duration: 0.6, ease: 'power2.in' }, r + 0.6);
    for (let i = 0; i < 8; i++) tl.fromTo(`#t1d${i}`, { opacity: 0, x: 0, y: 0 }, { opacity: 0.9, x: 60 + i * 25, y: -40 - (i % 3) * 30, duration: 1.2, ease: 'power1.out', immediateRender: false }, r + 0.7 + i * 0.05);
    for (let i = 0; i < 8; i++) tl.to(`#t1d${i}`, { opacity: 0, duration: 0.5 }, r + 1.9);
    // the girl smiles and walks on towards the tree
    face(tl, 't1k', 'sm', r + 0.8);
    tl.to('#t1kw', { x: 300, duration: 1.2, ease: 'sine.inOut' }, r + 0.9);
    pop(tl, 't1s', 3, r + 1);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 2: the tree keeps Arjuna's bow safe ----------
  const ARJ = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A066', cloth: '#FFFFFF', top: '#2E86DE', crown: 'mukut' }, o));
  const BHIMA = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#B97A45', cloth: '#E63946', top: '#B97A45', crown: 'mukut', hold: 'mace', belly: true }, o));
  const bowSvg = (stroke = '#A0622D') => `<path d="M0 -120 Q70 0 0 120" fill="none" stroke="${O}" stroke-width="18"/><path d="M0 -120 Q70 0 0 120" fill="none" stroke="${stroke}" stroke-width="9"/><line x1="0" y1="-120" x2="0" y2="120" stroke="#fff" stroke-width="3"/>`;
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#9FD3F0', '#E2F5FF')}
    <g id="t2nt" opacity="0">${bg('q2n', '#1E2A55', '#3A4A80')}${stars([[120, 60], [260, 120], [420, 50], [880, 90]], 9)}</g>
    ${sun('t2sun', 120, 110, 0.7)}${moon('t2mn', 120, 110, 0.7)}
    ${ground()}
    ${shamiT('t2t', 520, 470, 0.95)}
    <g id="t2bd"><g transform="translate(330 300)"><path d="M-46 -30 Q0 -56 46 -30 L40 40 Q0 56 -40 40Z" fill="#C49A6C" stroke="${O}" stroke-width="6"/><path d="M-40 -6 Q0 8 40 -6" stroke="${O}" stroke-width="4" fill="none"/><path d="M0 -40 q-14 -22 0 -30 q14 8 0 30" fill="#E63946" stroke="${O}" stroke-width="3"/></g></g>
    <g transform="translate(250 0)"><g id="t2aw">${ARJ('t2a', 0, 260, 0.68)}</g></g>
    <g id="t2bw" opacity="0"><g transform="translate(320 300) rotate(-10)">${bowSvg(GD)}</g></g>
    <g transform="translate(110 0)"><g id="t2bh">${BHIMA('t2b', 0, 260, 0.68)}</g></g>
    ${sparks('t2s', [[260, 180], [380, 200], [300, 420], [420, 360]])}
    <g id="t2yr" opacity="0">${tx('ఒక సంవత్సరం తర్వాత...', 760, 140, 38, '#FFF4D6', 8)}</g>
    ${label('t2tx', 'అర్జునుడి విల్లు భద్రం!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b), h = a + (r - a) * 0.45;
    tl.set('#sc2', { opacity: 1 }, a); reset(tl, ['#t2nt', '#t2mn', '#t2bw', '#t2yr', '#t2tx', '#t2tg', '#t2tgl'], a);
    tl.set('#t2sun', { opacity: 1, x: 0, y: 0 }, a); tl.set('#t2bd', { x: 0, y: 0, opacity: 1, scale: 1 }, a);
    face(tl, 't2a', 'sm', a); face(tl, 't2b', 'sm', a); armsDown(tl, 't2a', a);
    // Arjuna lifts the cloth bundle (bow and weapons) up into the branches
    tl.to('#t2bd', { x: 170, y: -150, duration: Math.max(0.4, h - a), ease: 'power1.inOut' }, a);
    tl.to('#t2a-aR', { rotation: -120, transformOrigin: '20% 5%', duration: 0.3 }, a);
    tl.to('#t2a-aR', { rotation: 0, duration: 0.3 }, h);
    // a whole year goes by: sun and moon turn in the sky
    tl.fromTo('#t2yr', { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, h);
    tl.to('#t2sun', { x: 760, y: -20, opacity: 0, duration: Math.max(0.3, (r - h) / 2), ease: 'none' }, h);
    tl.fromTo('#t2nt', { opacity: 0 }, { opacity: 1, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, h + (r - h) * 0.2);
    tl.fromTo('#t2mn', { opacity: 1, x: 0 }, { x: 760, opacity: 0, duration: Math.max(0.3, (r - h) / 2), ease: 'none', immediateRender: false }, h + (r - h) / 2);
    tl.set('#t2sun', { x: 0, y: 0 }, r - 0.05); tl.to('#t2sun', { opacity: 1, duration: 0.2 }, r);
    tl.to('#t2yr', { opacity: 0, duration: 0.2 }, r);
    // the bundle comes down and opens: the bow shines in Arjuna's hand, safe as ever
    tl.to('#t2bd', { x: 0, y: 0, duration: 0.4, ease: 'power2.in' }, r);
    tl.to('#t2bd', { opacity: 0, scale: 1.4, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.4);
    glow(tl, 't2t', r);
    tl.fromTo('#t2bw', { opacity: 0, y: 30 }, { opacity: 1, y: -30, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, r + 0.5);
    tl.to('#t2a-aR', { rotation: -40, transformOrigin: '20% 5%', duration: 0.3 }, r + 0.5);
    face(tl, 't2a', 'op', r + 0.6); face(tl, 't2a', 'sm', r + 1.4);
    pop(tl, 't2s', 4, r + 0.7);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.1);
  };

  // ---------- 3: Rama bows to the Shami tree; children share its golden leaves ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#FFC98A', '#FFF1D6')}
    ${ground()}
    ${shamiT('t3t', 470, 470, 0.95)}
    <g transform="translate(170 0)"><g id="t3rw">${RAMA('t3r', 0, 250, 0.7)}</g></g>
    ${[0, 1].map(i => `<g transform="translate(${740 + i * 150} 0)"><g id="t3c${i}">${KID('t3k' + i, 0, 340, 0.42, i ? { cloth: '#FFD6E8', top: '#E84C8B', flip: true } : { top: '#2FA36B' })}</g></g>`).join('')}
    ${[...Array(8)].map((_, i) => `<g id="t3f${i}" opacity="0">${P('', 380 + (i % 4) * 60, 140 + Math.floor(i / 4) * 40, 2, `<path d="M0 -16 Q12 0 0 16 Q-12 0 0 -16Z" fill="#FFC400" stroke="${O}" stroke-width="3"/><path d="M0 -10 V10" stroke="#FFF3B0" stroke-width="2"/>`)}</g>`).join('')}
    ${P('t3h', 815, 200, 1, SH.heart, 0)}
    ${label('t3tx', 'రాముడికి ఇష్టమైన శమీ!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); reset(tl, ['#t3tx', '#t3h', '#t3tg', '#t3tgl'], a);
    tl.set('#t3rw', { x: -80, rotation: 0 }, a); tl.set(['#t3c0', '#t3c1'], { x: 0 }, a);
    for (let i = 0; i < 8; i++) tl.set(`#t3f${i}`, { opacity: 0, x: 0, y: 0, rotation: 0 }, a);
    face(tl, 't3r', 'sm', a); armsDown(tl, 't3r', a);
    for (let i = 0; i < 2; i++) { face(tl, 't3k' + i, 'sm', a); armsDown(tl, 't3k' + i, a); }
    // Rama walks up to the tree, folds his hands and bows
    tl.to('#t3rw', { x: 0, duration: Math.max(0.4, r - a - 0.6), ease: 'sine.out' }, a);
    folded(tl, 't3r', r - 0.5);
    tl.to('#t3rw', { rotation: 8, transformOrigin: '50% 100%', duration: 0.4 }, r - 0.4);
    // the tree glows and showers golden leaves on the children
    glow(tl, 't3t', r);
    for (let i = 0; i < 8; i++) tl.fromTo(`#t3f${i}`, { opacity: 0, x: 0, y: 0, rotation: 0 }, { opacity: 1, x: 260 + (i % 4) * 30, y: 180, rotation: 200, transformOrigin: '50% 50%', duration: 1.0, ease: 'sine.in', immediateRender: false }, r + 0.2 + i * 0.05);
    for (let i = 0; i < 2; i++) { tl.to(`#t3k${i}-aR`, { rotation: -120, transformOrigin: '20% 5%', duration: 0.3 }, r + 0.6); tl.to(`#t3k${i}-aL`, { rotation: 120, transformOrigin: '80% 5%', duration: 0.3 }, r + 0.6); face(tl, 't3k' + i, 'op', r + 0.8); }
    // the children share the gold leaves and hug
    for (let i = 0; i < 8; i++) tl.to(`#t3f${i}`, { opacity: 0, duration: 0.2 }, r + 1.6);
    for (let i = 0; i < 2; i++) { armsDown(tl, 't3k' + i, r + 1.6); face(tl, 't3k' + i, 'sm', r + 1.6); }
    tl.to('#t3c0', { x: 55, duration: 0.3 }, r + 1.6); tl.to('#t3c1', { x: -55, duration: 0.3 }, r + 1.6);
    tl.fromTo('#t3h', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.3, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 1.75);
    tl.to('#t3rw', { rotation: 0, duration: 0.3 }, r + 1.2);
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
