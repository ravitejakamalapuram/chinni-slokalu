// Shubham Karoti Kalyanam (evening lamp sloka): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Shubham karoti kalyanam: we see a dark room at dusk, an unlit lamp and a sad family, then the child lights the lamp, warm light fills the room and every sad face turns into a smile.
// 1 Arogyam dhana sampadah: we see grandpa hunched and coughing and an empty rice pot, then the lamp's light reaches them, grandpa sits up strong and smiling and the pot fills with rice and shines with gold coins.
// 2 Shatru buddhi vinashaya: we see two children pulling one ball with angry dark clouds over their heads, then the lamp's light shines on them, the clouds melt away and they share the ball with a hug.
// 3 Deepa jyotir namostute: we see the whole family standing before the lamp, then they all join palms and bow, and the lamp bows back as flowers fall.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
// DRAW (template/characters/deepam.svg, the hero lamp) is injected by build_shu.sh with prefixed ids.
const SC = (() => {
  const { P, tx, SH, fig, KID, TULSI, O, GD } = ST;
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
  const pre = (raw, p) => raw.replace(/id="/g, `id="${p}`).replace(/url\(#/g, `url(#${p}`);
  // the hero lamp, ids prefixed; (x, y) is the bottom of its plate
  const DEEP = (p, x, y, s) => P('', x, y, s, `<g transform="translate(-300 -700)" stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${pre(DRAW, p)}</g>`);
  const flicker = (tl, p, a, d) => {
    ['flame', 'flameL', 'flameR'].forEach((k, i) => tl.fromTo(`#${p}${k}`, { scaleX: 1, scaleY: 1 }, { scaleX: 0.9, scaleY: 1.08, transformOrigin: '50% 100%', duration: 0.3 + i * 0.05, yoyo: true, repeat: rep(d, 0.3 + i * 0.05), ease: 'sine.inOut', immediateRender: false }, a));
  };
  const unlit = (tl, p, t) => tl.set([`#${p}flame`, `#${p}flameL`, `#${p}flameR`, `#${p}halo`], { opacity: 0 }, t);
  const lit = (tl, p, t) => tl.set([`#${p}flame`, `#${p}flameL`, `#${p}flameR`, `#${p}halo`], { opacity: 1, scale: 1 }, t);
  const light = (tl, p, t) => {
    tl.fromTo(`#${p}flame`, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2.5)', immediateRender: false }, t);
    tl.fromTo(`#${p}halo`, { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: false }, t + 0.2);
    tl.fromTo([`#${p}flameL`, `#${p}flameR`], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.3, ease: 'back.out(2.5)', immediateRender: false }, t + 0.4);
  };
  const glowDef = (id, c) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset=".6" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  // a soft beam of lamp light from (x1,y1) towards (x2,y2)
  const beam = (id, x1, y1, x2, y2, w = 90) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    return `<g id="${id}" opacity="0"><defs><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="#FFE9A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A0" stop-opacity=".25"/></linearGradient></defs>
      <path d="M${x1 + nx * 12} ${y1 + ny * 12} L${x2 + nx * w} ${y2 + ny * w} L${x2 - nx * w} ${y2 - ny * w} L${x1 - nx * 12} ${y1 - ny * 12}Z" fill="url(#${id}g)"/></g>`;
  };
  const room = (id, dark) => `${bg(id, '#FFE2A8', '#F6B979')}<rect x="640" y="60" width="150" height="130" rx="8" fill="${dark ? '#2B2A5A' : '#FFB35C'}" stroke="${O}" stroke-width="6"/><path d="M715 60 V190 M640 125 H790" stroke="${O}" stroke-width="5"/><circle cx="745" cy="95" r="14" fill="#FFF3B0"/><rect x="-10" y="470" width="1020" height="80" fill="#B9825A" stroke="${O}" stroke-width="6"/>`;
  const MOM = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E9B68A', cloth: '#E63946', drape: '#FFC93C', female: true, crown: 'none' }, o));
  const DAD = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A27A', cloth: '#FFFFFF', top: '#2E86DE', crown: 'kid' }, o));
  const GIRL = (id, x, y, s, o = {}) => KID(id, x, y, s, Object.assign({ female: true, top: '#C77DFF', cloth: '#FFD6E7', crown: 'none' }, o));
  const ball = (id, x, y) => `<g id="${id}"><g transform="translate(${x} ${y})"><circle r="30" fill="#FF5C7A" stroke="${O}" stroke-width="5"/><path d="M-30 0 Q0 -18 30 0 M-30 0 Q0 18 30 0" stroke="#fff" stroke-width="6" fill="none"/></g></g>`;
  // an angry storm cloud over a child's head
  const angry = (id, x, y) => `<g id="${id}"><g transform="translate(${x} ${y})"><path d="M-70 18 Q-80 -14 -48 -20 Q-40 -56 0 -48 Q32 -72 56 -40 Q88 -40 84 -8 Q104 8 80 24Z" fill="#4A4458" stroke="${O}" stroke-width="5"/><path d="M-26 -14 l16 8 M26 -14 l-16 8" stroke="#FFE066" stroke-width="6" stroke-linecap="round"/><path d="M-14 12 Q0 2 14 12" stroke="#FFE066" stroke-width="5" fill="none"/><path d="M6 24 L-8 52 L8 50 L-4 80" stroke="#FFD23F" stroke-width="7" fill="none" stroke-linejoin="round"/></g></g>`;
  // a clay rice pot; its rice and coins pop up when it fills
  const pot = (p, x, y) => `<g transform="translate(${x} ${y})">
    <g id="${p}rice" opacity="0"><path d="M-62 -60 Q0 -120 62 -60Z" fill="#FFFDF3" stroke="${O}" stroke-width="5"/>${[[-30, -78], [0, -92], [28, -76], [-10, -70], [14, -66]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="3" fill="#EDE6CF"/>`).join('')}</g>
    ${[[-44, -104], [0, -128], [44, -104]].map(([a, b], i) => `<g id="${p}c${i}" opacity="0"><g transform="translate(${a} ${b})">${SH.coin}</g></g>`).join('')}
    <path d="M-70 -60 H70 L60 -46 Q96 10 50 60 H-50 Q-96 10 -60 -46Z" fill="#C8662F" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><path d="M-80 -10 Q0 10 80 -10" stroke="#FFC93C" stroke-width="7" fill="none"/>
    <g id="${p}empty"><path d="M-46 -54 Q0 -44 46 -54" stroke="${O}" stroke-width="4" fill="none" opacity=".5"/></g></g>`;

  // ---------- 0: the child lights the lamp; light and happiness fill the home ----------
  const s0 = `<g id="sc0" opacity="0">${room('q0', true)}
    <g id="t0glow" opacity="0">${glowDef('q0gl', '#FFE9A0')}<circle cx="240" cy="300" r="420" fill="url(#q0gl)"/></g>
    ${DEEP('t0d', 240, 500, 0.5)}
    <g id="t0kw">${KID('t0k', 420, 290, 0.42, { flip: true, mood: 'sd' })}</g>
    ${MOM('t0m', 640, 268, 0.44, { mood: 'sd' })}${DAD('t0f', 820, 250, 0.47, { mood: 'sd' })}
    <rect id="t0dark" x="0" y="0" width="${W}" height="${H}" fill="#140A2A" opacity=".62"/>
    ${sparks('t0s', [[150, 140], [330, 120], [560, 150], [900, 160]])}
    ${label('t0tx', 'శుభం! అందరికీ సంతోషం!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0glow', '#t0tx'], { opacity: 0 }, a); tl.set('#t0dark', { opacity: 0.62 }, a); tl.set('#t0kw', { x: 60 }, a);
    unlit(tl, 't0d', a); ['t0k', 't0m', 't0f'].forEach(k => { face(tl, k, 'sd', a); armsDown(tl, k, a); });
    // before: dusk, a dark room; the child walks up to the unlit lamp
    tl.to('#t0kw', { x: 0, duration: Math.max(0.5, r - a - 0.4), ease: 'sine.inOut' }, a);
    tl.to('#t0k-aR', { rotation: -60, transformOrigin: '20% 5%', duration: 0.3 }, r - 0.4);
    // meaning: the lamp is lit, warm light spreads and every face smiles
    light(tl, 't0d', r);
    tl.to('#t0dark', { opacity: 0, duration: 1.0, ease: 'power1.out' }, r + 0.2);
    tl.fromTo('#t0glow', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '24% 55%', duration: 1.0, immediateRender: false }, r + 0.2);
    flicker(tl, 't0d', r + 0.6, Math.max(0.6, b - r - 0.6));
    tl.to('#t0k-aR', { rotation: 0, duration: 0.3 }, r + 0.5);
    face(tl, 't0k', 'sm', r + 0.6); face(tl, 't0m', 'sm', r + 0.8); face(tl, 't0f', 'sm', r + 1.0);
    pop(tl, 't0s', 4, r + 0.9);
    showL(tl, 't0tx', r + 1.1);
  };

  // ---------- 1: grandpa gets well and the empty pot fills ----------
  const s1 = `<g id="sc1" opacity="0">${room('q1', false)}
    ${DEEP('t1d', 170, 500, 0.42)}
    ${beam('t1bm', 170, 250, 470, 330, 110)}${beam('t1bp', 170, 250, 820, 360, 90)}
    <g id="t1gw">${TULSI('t1g', 470, 300, 0.42, { hold: '', mood: 'sd' })}</g>
    ${[0, 1, 2].map(i => `<g id="t1cf${i}" opacity="0"><circle cx="${520 + i * 18}" cy="${250 - i * 14}" r="${10 + i * 4}" fill="#B8B3C2" stroke="${O}" stroke-width="3"/></g>`).join('')}
    <rect x="690" y="440" width="260" height="22" rx="6" fill="#8E5A36" stroke="${O}" stroke-width="5"/>
    ${pot('t1p', 820, 380)}
    ${sparks('t1s', [[400, 150], [560, 160], [760, 230], [900, 250]])}
    ${label('t1tx', 'ఆరోగ్యం, ధనం, సంపద!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1bm', '#t1bp', '#t1price', '#t1pc0', '#t1pc1', '#t1pc2', '#t1tx'], { opacity: 0 }, a);
    tl.set('#t1pempty', { opacity: 1 }, a); tl.set('#t1gw', { y: 30, rotation: 12, x: 0, transformOrigin: '50% 100%' }, a);
    lit(tl, 't1d', a); flicker(tl, 't1d', a, Math.max(0.6, b - a)); face(tl, 't1g', 'sd', a); armsDown(tl, 't1g', a);
    // before: grandpa is bent over, coughing; the rice pot is empty
    tl.fromTo('#t1gw', { x: -3 }, { x: 3, duration: 0.12, yoyo: true, repeat: rep(r - a, 0.12), ease: 'none', immediateRender: false }, a);
    for (let i = 0; i < 3; i++) tl.fromTo(`#t1cf${i}`, { opacity: 0 }, { opacity: 0.9, duration: 0.25, yoyo: true, repeat: rep(r - a - 0.3, 0.5), ease: 'none', immediateRender: false }, a + 0.2 + i * 0.12);
    tl.set(['#t1cf0', '#t1cf1', '#t1cf2'], { opacity: 0 }, r);
    // meaning: the lamp's light reaches them; grandpa sits up strong, the pot fills with rice and gold
    tl.fromTo(['#t1bm', '#t1bp'], { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, r - 0.2);
    tl.to('#t1gw', { y: 0, rotation: 0, x: 0, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(2)' }, r + 0.2);
    face(tl, 't1g', 'sm', r + 0.4);
    tl.to('#t1g-aR', { rotation: -120, transformOrigin: '20% 5%', duration: 0.4 }, r + 0.8);
    tl.set('#t1pempty', { opacity: 0 }, r + 0.5);
    tl.fromTo('#t1price', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, r + 0.5);
    for (let i = 0; i < 3; i++) tl.fromTo(`#t1pc${i}`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 0.9 + i * 0.15);
    pop(tl, 't1s', 4, r + 1.0);
    showL(tl, 't1tx', r + 1.2);
  };

  // ---------- 2: angry clouds melt, the children share ----------
  const s2 = `<g id="sc2" opacity="0">${room('q2', false)}
    ${DEEP('t2d', 150, 500, 0.4)}
    ${beam('t2bm', 150, 260, 640, 160, 170)}
    <g id="t2aw">${KID('t2a', 520, 290, 0.42, { mood: 'sd' })}</g>
    <g id="t2bw">${GIRL('t2b', 780, 290, 0.42, { mood: 'sd', flip: true })}</g>
    <g id="t2bl">${ball('t2ball', 650, 400)}</g>
    <g id="t2ca">${angry('t2c1', 520, 110)}</g><g id="t2cb">${angry('t2c2', 790, 110)}</g>
    ${[0, 1, 2].map(i => `<g id="t2h${i}" opacity="0">${P('', 590 + i * 60, 150 - (i % 2) * 30, 1.1, SH.heart)}</g>`).join('')}
    ${label('t2tx', 'చెడు ఆలోచనలు పోయాయి!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2bm', '#t2tx', '#t2h0', '#t2h1', '#t2h2'], { opacity: 0 }, a);
    tl.set(['#t2ca', '#t2cb'], { opacity: 1, scale: 1, y: 0 }, a); tl.set(['#t2aw', '#t2bw', '#t2bl'], { x: 0 }, a);
    lit(tl, 't2d', a); flicker(tl, 't2d', a, Math.max(0.6, b - a));
    ['t2a', 't2b'].forEach(k => { face(tl, k, 'sd', a); armsDown(tl, k, a); });
    tl.set(['#t2a-aR', '#t2b-aR'], { rotation: -70, transformOrigin: '20% 5%' }, a);
    // before: both pull the same ball, angry clouds rumble over their heads
    tl.fromTo('#t2bl', { x: -30 }, { x: 30, duration: 0.35, yoyo: true, repeat: rep(r - a, 0.35), ease: 'sine.inOut', immediateRender: false }, a);
    tl.fromTo('#t2aw', { x: -12 }, { x: 8, duration: 0.35, yoyo: true, repeat: rep(r - a, 0.35), ease: 'sine.inOut', immediateRender: false }, a);
    tl.fromTo('#t2bw', { x: -8 }, { x: 12, duration: 0.35, yoyo: true, repeat: rep(r - a, 0.35), ease: 'sine.inOut', immediateRender: false }, a);
    tl.fromTo(['#t2ca', '#t2cb'], { y: -4 }, { y: 4, duration: 0.2, yoyo: true, repeat: rep(r - a, 0.2), ease: 'none', immediateRender: false }, a);
    // meaning: the lamp shines on them, the clouds melt, they smile and share
    tl.fromTo('#t2bm', { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, r - 0.2);
    tl.to(['#t2ca', '#t2cb'], { opacity: 0, scale: 0.2, y: -40, transformOrigin: '50% 50%', duration: 0.8, ease: 'power2.in' }, r + 0.1);
    tl.to(['#t2aw', '#t2bw', '#t2bl'], { x: 0, duration: 0.3 }, r + 0.1);
    face(tl, 't2a', 'sm', r + 0.7); face(tl, 't2b', 'sm', r + 0.8);
    tl.to(['#t2a-aR', '#t2b-aR'], { rotation: -110, duration: 0.4 }, r + 0.9);
    tl.to('#t2bl', { y: -20, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 0.9);
    for (let i = 0; i < 3; i++) tl.fromTo(`#t2h${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 1.0 + i * 0.12);
    showL(tl, 't2tx', r + 1.2);
  };

  // ---------- 3: the family bows to the lamp, the lamp bows back ----------
  const s3 = `<g id="sc3" opacity="0">${room('q3', true)}
    <g id="t3glow">${glowDef('q3gl', '#FFE9A0')}<circle cx="190" cy="300" r="360" fill="url(#q3gl)"/></g>
    <g id="t3dw">${DEEP('t3d', 190, 500, 0.48)}</g>
    <g id="t3f1">${GIRL('t3b', 410, 300, 0.38, { flip: true })}</g>
    <g id="t3f2">${KID('t3a', 530, 300, 0.38, { flip: true })}</g>
    <g id="t3f3">${MOM('t3m', 680, 266, 0.44, { flip: true })}</g>
    <g id="t3f4">${TULSI('t3g', 850, 262, 0.45, { hold: '', flip: true })}</g>
    <g id="t3fl" opacity="0">${[...Array(8)].map((_, k) => `<g class="t3p">${P('', 120 + k * 110, -30 - (k % 3) * 40, 0.9, k % 2 ? SH.petal : SH.marigold)}</g>`).join('')}</g>
    ${label('t3tx', 'దీప జ్యోతీ, నమస్కారం!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    const fam = ['t3b', 't3a', 't3m', 't3g'];
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3tx', '#t3fl'], { opacity: 0 }, a); tl.set('.t3p', { y: 0 }, a);
    tl.set(['#t3f1', '#t3f2', '#t3f3', '#t3f4'], { rotation: 0 }, a); tl.set('#t3dheadNod', { rotation: 0 }, a);
    lit(tl, 't3d', a); flicker(tl, 't3d', a, Math.max(0.6, b - a));
    fam.forEach(k => { face(tl, k, 'op', a); armsDown(tl, k, a); });
    // before: the family stands and looks at the glowing lamp
    tl.fromTo('#t3glow', { opacity: 0.6 }, { opacity: 1, duration: 0.6, yoyo: true, repeat: rep(r - a, 0.6), immediateRender: false }, a);
    // meaning: everyone joins palms and bows; the lamp bows back and flowers fall
    fam.forEach((k, i) => { folded(tl, k, r + i * 0.12); face(tl, k, 'sm', r + 0.2 + i * 0.12); });
    tl.to(['#t3f1', '#t3f2', '#t3f3', '#t3f4'], { rotation: -14, transformOrigin: '50% 100%', duration: 0.5, ease: 'sine.inOut', stagger: 0.1 }, r + 0.4);
    tl.to('#t3dheadNod', { rotation: 12, transformOrigin: '50% 100%', duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, r + 1.0);
    tl.set('#t3fl', { opacity: 1 }, r + 0.6);
    document.querySelectorAll('#sc3 .t3p').forEach((e, k) => tl.to(e, { y: 320 + (k % 3) * 30, duration: Math.max(1, b - r - 0.8), ease: 'none' }, r + 0.6 + k * 0.05));
    showL(tl, 't3tx', r + 1.2);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
