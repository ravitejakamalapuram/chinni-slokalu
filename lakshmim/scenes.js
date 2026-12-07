// Lakshmim Ksheera Samudra (Lakshmi stuti): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Lakshmim ksheera samudra raja tanayam sriranga dhameshwareem: we see a white milk ocean churning under a night sky, then the waves part, a pink lotus rises and Lakshmi stands on it while the Srirangam temple glows golden behind her.
// 1 Dasibhuta samasta deva vanitam lokaika deepankuram: we see a dark village at night and two goddesses bowing to Lakshmi, then the lamp in her hand flares and the houses light up one by one, window by window.
// 2 Shrimanmanda kataksha labdha vibhavad brahmendra gangadharam: we see Brahma, Indra and Shiva standing dim and grey, then Lakshmi's gentle golden glance sweeps over them and each one starts to shine with a halo.
// 3 Tvam trailokya kutumbinim sarasijam vande mukunda priyam: we see Lakshmi beside Vishnu and, below, two children at home with an unlit lamp in a dark room, then a child lights the lamp, the room fills with warm light and both children fold their hands and bow as petals fall.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, stars, tx, SH, fig, KID, LAKSHMI, DEVI, SHIVA, lotus, O, GD, RD } = ST;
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
  const petals = (p, n) => [...Array(n)].map((_, i) => `<g id="${p}${i}" opacity="0">${P('', 60 + i * (880 / (n - 1)), -20, 0.8, i % 2 ? SH.petal : SH.marigold)}</g>`).join('');
  const fall = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, y: 0 }, { opacity: 1, y: 520, rotation: 200, duration: 2.6, ease: 'none', immediateRender: false }, t + (i * 0.37) % 1.4); };
  const halo = (id, x, y, r) => `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B0" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r * 0.75}" fill="#FFE066" opacity=".55"/></g>`;
  const VISHNU = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#3456B0', cloth: '#FFC93C', crown: 'kirita', namam: true, hold: 'chakra', holdL: 'conch' }, o));
  const BRAHMA = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#F2B36B', cloth: '#E63946', crown: 'crown', heads4: true, beard: '#F4F4F4', hold: 'book' }, o));
  const INDRA = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#F3C08B', cloth: '#2E86DE', top: '#F3C08B', crown: 'kirita' }, o));
  // a temple gopuram (Srirangam), drawn in tiers
  const gopuram = (x, y, s, c) => P('', x, y, s, `${[0, 1, 2, 3].map(k => `<rect x="${-110 + k * 22}" y="${-70 - k * 60}" width="${220 - k * 44}" height="62" fill="${c}" stroke="${O}" stroke-width="6"/>`).join('')}<path d="M-30 -310 Q0 -350 30 -310Z" fill="${c}" stroke="${O}" stroke-width="6"/><rect x="-30" y="-50" width="60" height="50" rx="26" fill="#5A2A0E" stroke="${O}" stroke-width="5"/>`);
  // the milk ocean: white wavy bands that rock
  const milk = (id, y) => `<g id="${id}">${[0, 1, 2].map(k => `<g id="${id}w${k}"><path d="M-100 ${y + k * 40} ${[...Array(14)].map(() => 'q45 -24 90 0').join(' ')} V560 H-100Z" fill="${['#FFFFFF', '#F4F0E6', '#E9E2D2'][k]}" stroke="${O}" stroke-width="5"/></g>`).join('')}</g>`;
  // a little house with a window that lights up
  const house = (id, x, y, s, c) => P('', x, y, s, `<path d="M-70 0 V-90 L0 -150 L70 -90 V0Z" fill="${c}" stroke="${O}" stroke-width="6"/><path d="M-84 -86 L0 -162 L84 -86" fill="none" stroke="#8E3B1F" stroke-width="14" stroke-linecap="round"/><rect x="-26" y="-80" width="52" height="44" fill="#2A2238" stroke="${O}" stroke-width="5"/><rect id="${id}" x="-26" y="-80" width="52" height="44" fill="#FFD23F" stroke="${O}" stroke-width="5" opacity="0"/>`);

  // ---------- 0: Lakshmi rises from the milk ocean ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#1C2550', '#5B5FA8')}${stars([[80, 60], [230, 110], [760, 70], [920, 130], [600, 40], [380, 90]], 12)}
    <g id="t0tg" opacity=".35">${gopuram(830, 340, 0.6, '#C9A15A')}</g>
    <g id="t0glow" opacity="0"><circle cx="830" cy="230" r="150" fill="#FFE6A8" opacity=".5"/>${gopuram(830, 340, 0.6, '#FFC93C')}<circle cx="500" cy="230" r="190" fill="#FFF3C4" opacity=".35"/></g>
    <g transform="translate(500 0)"><g id="t0l" opacity="0">${lotus(0, 405, 1.2)}${LAKSHMI('t0ll', 0, 215, 0.55)}</g></g>
    ${milk('t0m', 400)}
    <g id="t0part" opacity="0"><path d="M380 560 Q500 380 620 560Z" fill="#FFF8E6" stroke="${O}" stroke-width="5"/></g>
    ${sparks('t0s', [[330, 200], [670, 200], [300, 360], [700, 360], [500, 90]])}
    ${label('t0tx', 'పాలసముద్రం నుండి లక్ష్మీదేవి!')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0glow', '#t0l', '#t0part', '#t0tx'], { opacity: 0 }, a); tl.set('#t0tg', { opacity: 0.35 }, a); tl.set('#t0l', { y: 0 }, a);
    for (let k = 0; k < 3; k++) tl.fromTo(`#t0mw${k}`, { x: -40 + k * 20 }, { x: 30 - k * 20, duration: 0.7 + k * 0.15, yoyo: true, repeat: rep(b - a, 0.7 + k * 0.15), ease: 'sine.inOut', immediateRender: false }, a);
    // the waves part and Lakshmi rises on her lotus; the temple glows
    tl.fromTo('#t0part', { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, transformOrigin: '50% 100%', duration: 0.4, immediateRender: false }, r);
    tl.fromTo('#t0l', { opacity: 0, y: 260 }, { opacity: 1, y: 0, duration: 1.1, ease: 'back.out(1.2)', immediateRender: false }, r + 0.2);
    tl.fromTo('#t0glow', { opacity: 0 }, { opacity: 1, duration: 0.8, immediateRender: false }, r + 0.9);
    tl.to('#t0tg', { opacity: 0, duration: 0.8 }, r + 0.9);
    pop(tl, 't0s', 5, r + 1.1);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.4);
  };

  // ---------- 1: the one lamp that lights the world ----------
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#141A3A', '#2E2A5C')}${stars([[90, 50], [300, 90], [700, 50], [900, 100]], 11)}
    <g id="t1sky" opacity="0"><rect width="${W}" height="${H}" fill="#FFB75E" opacity=".45"/></g>
    ${house('t1w0', 90, 470, 0.8, '#B07A4A')}${house('t1w1', 230, 450, 0.65, '#9E6A86')}${house('t1w2', 770, 450, 0.65, '#6A8E5A')}${house('t1w3', 910, 470, 0.8, '#B0664A')}
    <rect x="-10" y="470" width="1020" height="80" fill="#3B3050" stroke="${O}" stroke-width="6"/>
    ${DEVI('t1g0', 370, 330, 0.42, '#2EC4B6', '#FFC93C', { hold: 'lotus' })}${DEVI('t1g1', 630, 330, 0.42, '#9B5DE5', '#FF8FB1', { hold: 'lotus', flip: true })}
    <g id="t1ry" opacity="0"><circle cx="560" cy="330" r="80" fill="#FFE066" opacity=".6"/><circle cx="560" cy="330" r="150" fill="#FFE6A8" opacity=".3"/></g>
    ${LAKSHMI('t1l', 500, 290, 0.5, { hold: 'lamp' })}
    ${label('t1tx', 'లోకానికి వెలుగు!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1sky', '#t1ry', '#t1tx', '#t1w0', '#t1w1', '#t1w2', '#t1w3'], { opacity: 0 }, a);
    // the goddesses bow to her
    for (let i = 0; i < 2; i++) tl.fromTo(`#t1g${i}`, { rotation: 0 }, { rotation: i ? -10 : 10, transformOrigin: '50% 100%', duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, a + 0.3);
    // the lamp flares and the houses light up one by one
    tl.fromTo('#t1ry', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, transformOrigin: '50% 50%', duration: 0.6, immediateRender: false }, r);
    [1, 2, 0, 3].forEach((k, i) => tl.fromTo(`#t1w${k}`, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, r + 0.5 + i * 0.35));
    tl.fromTo('#t1sky', { opacity: 0 }, { opacity: 1, duration: 1.2, immediateRender: false }, r + 0.6);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.6);
  };

  // ---------- 2: her gentle glance makes Brahma, Indra and Shiva shine ----------
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#3E3A5E', '#8A7FA8')}
    <rect x="-10" y="480" width="1020" height="70" fill="#5E5578" stroke="${O}" stroke-width="6"/>
    <g id="t2day" opacity="0">${bg('q2b', '#FFE7A8', '#FFB86B')}<rect x="-10" y="480" width="1020" height="70" fill="#E59A4A" stroke="${O}" stroke-width="6"/></g>
    ${halo('t2h0', 400, 250, 110)}${halo('t2h1', 620, 250, 100)}${halo('t2h2', 840, 250, 100)}
    <g id="t2b0" opacity=".45">${BRAHMA('t2br', 400, 320, 0.48)}</g><g id="t2b1" opacity=".45">${INDRA('t2in', 620, 320, 0.45)}${P('', 680, 330, 1, SH.bolt)}</g><g id="t2b2" opacity=".45">${SHIVA('t2sh', 840, 320, 0.45)}</g>
    <g id="t2beam" opacity="0"><path d="M190 210 L1000 120 L1000 380 Z" fill="#FFE066" opacity=".45"/></g>
    ${lotus(150, 470, 0.9)}${LAKSHMI('t2l', 150, 300, 0.45, { hold: 'abhaya' })}
    ${sparks('t2s', [[400, 110], [620, 110], [840, 110], [520, 420], [740, 420]])}
    ${label('t2tx', 'అమ్మ చల్లని చూపు!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2day', '#t2beam', '#t2tx', '#t2h0', '#t2h1', '#t2h2'], { opacity: 0 }, a);
    for (let i = 0; i < 3; i++) tl.set(`#t2b${i}`, { opacity: 0.45 }, a);
    face(tl, 't2br', 'sd', a); face(tl, 't2in', 'sd', a); face(tl, 't2sh', 'sd', a);
    // her glance sweeps across; each god lights up in turn and smiles
    tl.fromTo('#t2beam', { opacity: 0, scaleX: 0.1 }, { opacity: 1, scaleX: 1, transformOrigin: '0% 50%', duration: 0.7, immediateRender: false }, r);
    for (let i = 0; i < 3; i++) {
      tl.to(`#t2b${i}`, { opacity: 1, duration: 0.3 }, r + 0.4 + i * 0.4);
      tl.fromTo(`#t2h${i}`, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)', immediateRender: false }, r + 0.4 + i * 0.4);
      face(tl, ['t2br', 't2in', 't2sh'][i], 'sm', r + 0.5 + i * 0.4);
    }
    tl.fromTo('#t2day', { opacity: 0 }, { opacity: 1, duration: 1.0, immediateRender: false }, r + 1.2);
    tl.to('#t2beam', { opacity: 0, duration: 0.6 }, r + 1.8);
    pop(tl, 't2s', 5, r + 1.4);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.6);
  };

  // ---------- 3: Mother of the three worlds, dear to Vishnu: we bow ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#FFD9A0', '#FFB0C4')}
    <g id="t3top"><circle cx="300" cy="210" r="170" fill="#FFF3C4" opacity=".7"/>${VISHNU('t3v', 220, 170, 0.4)}${LAKSHMI('t3l', 380, 170, 0.4)}${lotus(300, 300, 1.4)}</g>
    <g id="t3room"><rect x="560" y="140" width="460" height="420" fill="#2A2238" stroke="${O}" stroke-width="6"/><rect id="t3lit" x="560" y="140" width="460" height="420" fill="#FFC86B" opacity="0"/></g>
    <rect x="560" y="470" width="460" height="80" fill="#6A4A3A" stroke="${O}" stroke-width="6"/>
    <g id="t3glow" opacity="0"><circle cx="790" cy="440" r="140" fill="#FFF3B0" opacity=".6"/></g>
    <g transform="translate(790 470)"><path d="M-40 0 Q0 40 40 0 Z" fill="#C2410C" stroke="${O}" stroke-width="5"/><g id="t3fl" opacity="0"><g class="flick"><path d="M0 -4 Q-16 -28 0 -58 Q16 -28 0 -4Z" fill="#FFB703" stroke="${O}" stroke-width="3"/></g></g></g>
    <g id="t3c0">${KID('t3k0', 680, 360, 0.36)}</g><g id="t3c1">${KID('t3k1', 910, 360, 0.36, { flip: true, top: '#2EC4B6' })}</g>
    ${petals('t3f', 8)}
    ${label('t3tx', 'నమస్కారం అమ్మా!')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3lit', '#t3glow', '#t3fl', '#t3tx'], { opacity: 0 }, a);
    for (let i = 0; i < 2; i++) { face(tl, 't3k' + i, 'op', a); armsDown(tl, 't3k' + i, a); tl.set(`#t3c${i}`, { rotation: 0, x: 0 }, a); }
    for (let i = 0; i < 8; i++) tl.set(`#t3f${i}`, { opacity: 0, y: 0 }, a);
    tl.fromTo('#t3top', { y: 0 }, { y: -6, duration: 0.8, yoyo: true, repeat: rep(b - a, 0.8), ease: 'sine.inOut', immediateRender: false }, a);
    // a child steps to the lamp and lights it; the room fills with warm light
    tl.to('#t3c0', { x: 50, duration: 0.5 }, r - 0.5);
    tl.fromTo('#t3fl', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r);
    tl.fromTo('#t3glow', { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: false }, r + 0.2);
    tl.fromTo('#t3lit', { opacity: 0 }, { opacity: 0.8, duration: 1.0, immediateRender: false }, r + 0.3);
    // both children smile, fold their hands and bow; petals fall
    for (let i = 0; i < 2; i++) {
      face(tl, 't3k' + i, 'sm', r + 0.6); folded(tl, 't3k' + i, r + 0.8);
      tl.to(`#t3c${i}`, { rotation: i ? -8 : 8, transformOrigin: '50% 100%', duration: 0.4, yoyo: true, repeat: 1 }, r + 1.3 + i * 0.1);
    }
    fall(tl, 't3f', 8, r + 1.0);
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
