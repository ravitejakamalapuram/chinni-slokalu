// Shadananam Kumkuma Raktavarnam: one picture-story per line, drawn in a 1000x540 window (#vis). The deity is Subrahmanya (Kumara).
// 0 Shadananam Kumkuma Raktavarnam: we see six closed lotus buds on a dim lake, then they open one by one and six smiling rosy-red faces (Kumara's six faces) rise out of them.
// 1 Mahamatim Divya Mayura Vahanam: we see a sad child stuck on a jumbled puzzle with a "?" bubble, then Kumara swoops in on a blue peacock, nods wisely, and the pieces fly into place and the child beams with a bright idea.
// 2 Rudrasya Sunum Surasainya Natham: we see Shiva and Parvati beside young Kumara with empty hands while a dark demon cloud covers the sky, then the Vel flies from Shiva into Kumara's hand, the gods line up behind him and the demon cloud runs away.
// 3 Guham Sadaham Sharanam Prapadye: we see a child getting wet in the rain beside Kumara and his peacock, then the child folds hands, the peacock spreads its tail over them both like an umbrella and the child smiles, safe and dry.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, stars, SH, KID, DEVI, SHIVA, fig, O, RD, GD, lotus, thought, bulb, demonIn } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const glow = (id, c) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="1"/><stop offset=".55" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.4);
  const spark = (id, x, y, s) => `<g id="${id}" opacity="0">${P('', x, y, s, SH.spark)}</g>`;
  const SKIN = '#F28C6B';
  const KUM = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: SKIN, cloth: '#E63946', top: SKIN, crown: 'crown', hold: 'vel' }, o));

  // a small round rosy face (one of the six), r = 1 unit ~ 40px
  const kface = `<circle r="40" fill="${SKIN}" stroke="${O}" stroke-width="5"/><circle cx="-13" cy="-6" r="6" fill="${O}"/><circle cx="13" cy="-6" r="6" fill="${O}"/><path d="M-14 12 Q0 26 14 12" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-24" cy="8" r="7" fill="#FF5C7A" opacity=".6"/><circle cx="24" cy="8" r="7" fill="#FF5C7A" opacity=".6"/><path d="M0 -30 V-20" stroke="${RD}" stroke-width="6" stroke-linecap="round"/><path d="M-30 -34 L30 -34 L24 -56 L12 -46 L0 -62 L-12 -46 L-24 -56Z" fill="${GD}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  const bud = `<path d="M0 0 Q-30 -36 0 -86 Q30 -36 0 0Z" fill="#FF8FB1" stroke="${O}" stroke-width="5"/><path d="M0 -6 Q-12 -36 0 -72" fill="none" stroke="${O}" stroke-width="3" opacity=".5"/>`;

  // peacock facing right; tail: id+'t' (closed trailing tail), id+'f' (open fan, hidden)
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="22" fill="#2FA36B" stroke="${O}" stroke-width="3"/><ellipse cx="${x}" cy="${y + 2}" rx="10" ry="13" fill="#2E86DE"/><ellipse cx="${x}" cy="${y + 3}" rx="5" ry="7" fill="#1B2A6B"/>`;
  const fanIn = `${[...Array(11)].map((_, k) => { const a = -100 + k * 20, r = Math.PI * a / 180; return `<path d="M0 0 L${Math.cos(r) * 250 - 34} ${Math.sin(r) * 250} L${Math.cos(r) * 250 + 34} ${Math.sin(r) * 250}Z" fill="#1E8C5A" stroke="${O}" stroke-width="4" transform="rotate(${0})"/>`; }).join('')}`;
  const fan = () => { let s = '<path d="M0 0 L-250 -20 A250 250 0 0 1 250 -20 Z" fill="#2FA36B" stroke="#2B1407" stroke-width="6"/>'; for (let k = 0; k < 9; k++) { const a = Math.PI * (190 + k * 20) / 180; s += eye(Math.cos(a) * 205, Math.sin(a) * 205) + eye(Math.cos(a + 0.17) * 130, Math.sin(a + 0.17) * 130); } return s; };
  const PEA = (id, x, y, s, open = false) => P('', x, y, s, `
    <g id="${id}f" opacity="${open ? 1 : 0}"><g transform="translate(-30 -60)">${fan()}</g></g>
    <g id="${id}t" opacity="${open ? 0 : 1}"><path d="M-40 -20 Q-200 -10 -260 40 Q-200 50 -40 20Z" fill="#2FA36B" stroke="${O}" stroke-width="5"/>${eye(-200, 28)}${eye(-130, 16)}</g>
    <path d="M-20 40 L-26 110 M20 40 L26 110" stroke="#E8A23A" stroke-width="9" stroke-linecap="round"/>
    <path d="M-70 0 Q-60 -70 10 -60 Q70 -50 60 20 Q40 60 -20 54 Q-70 46 -70 0Z" fill="#2E86DE" stroke="${O}" stroke-width="6"/>
    <path d="M30 -50 Q30 -120 60 -150 Q80 -166 96 -150 Q100 -130 76 -120 Q58 -100 60 -40Z" fill="#2E86DE" stroke="${O}" stroke-width="6"/>
    <circle cx="80" cy="-144" r="5" fill="${O}"/><path d="M96 -146 L118 -140 L96 -134Z" fill="#E8A23A" stroke="${O}" stroke-width="3"/>
    ${[-14, 0, 14].map(d => `<line x1="76" y1="-162" x2="${76 + d}" y2="-196" stroke="${O}" stroke-width="3"/><circle cx="${76 + d}" cy="-198" r="6" fill="#2E86DE" stroke="${O}" stroke-width="2"/>`).join('')}
    <path d="M-40 0 Q0 -30 40 0 Q0 20 -40 0Z" fill="#1B5FAD" opacity=".8"/>`);

  // ---------- 0: six-faced, red like kumkum ----------
  const XS = [130, 278, 426, 574, 722, 870];
  const s0 = `<g id="sc0" opacity="0">${bg('g0', '#5D6C9A', '#C9B8A8')}
    <g id="u0day" opacity="0">${bg('g0b', '#FFD1B8', '#FFF1C9')}</g>${glow('gl0', '#FFE3D6')}
    <circle id="u0halo" cx="500" cy="260" r="330" fill="url(#gl0)" opacity="0"/>
    <path d="M-20 380 Q500 350 1020 380 V560 H-20Z" fill="#4FA3D1" stroke="${O}" stroke-width="6"/>
    ${XS.map((x, k) => `<ellipse cx="${x}" cy="440" rx="62" ry="14" fill="#3E8E41" stroke="${O}" stroke-width="4"/>
      <g id="u0b${k}">${P('', x, 436, 0.85, bud)}</g>
      <g id="u0l${k}" opacity="0">${lotus(x, 440, 0.8)}</g>
      <g id="u0f${k}" opacity="0">${P('', x, 330, 0.95, kface)}</g>`).join('')}
    ${spark('u0s1', 200, 140, 0.9)}${spark('u0s2', 800, 120, 0.8)}
  </g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a);
    tl.set(['#u0day', '#u0halo', '#u0s1', '#u0s2'], { opacity: 0 }, a);
    XS.forEach((_, k) => { tl.set('#u0b' + k, { opacity: 1 }, a); tl.set(['#u0l' + k, '#u0f' + k], { opacity: 0 }, a); });
    tl.fromTo(XS.map((_, k) => '#u0b' + k), { y: 0 }, { y: -8, duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)), ease: 'sine.inOut' }, a);
    // meaning: the buds open one by one and six rosy faces rise out
    tl.to('#u0day', { opacity: 1, duration: 0.8 }, r - 0.2);
    const st = Math.min(0.22, (b - r - 1.2) / 6);
    XS.forEach((_, k) => {
      const t = r + k * st;
      tl.to('#u0b' + k, { opacity: 0, duration: 0.15 }, t);
      tl.fromTo('#u0l' + k, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.4, ease: 'back.out(2)', immediateRender: false }, t);
      tl.fromTo('#u0f' + k, { opacity: 0, y: 90, scale: 0.4 }, { opacity: 1, y: 0, scale: 1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t + 0.1);
    });
    tl.to('#u0halo', { opacity: 0.9, duration: 0.6 }, r + 6 * st);
    tl.fromTo(['#u0s1', '#u0s2'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.15, ease: 'back.out(3)', immediateRender: false }, r + 6 * st);
    tl.fromTo(XS.map((_, k) => '#u0f' + k), { y: 0 }, { y: -12, duration: 0.35, yoyo: true, stagger: 0.06, repeat: Math.max(1, Math.floor((b - r - 6 * st - 0.6) / 0.35)), ease: 'sine.inOut', immediateRender: false }, r + 6 * st + 0.5);
  };

  // ---------- 1: most wise, riding the divine peacock ----------
  const piece = (id, x, y, c, shape) => `<g id="${id}">${P('', x, y, 1, shape === 'sq' ? `<rect x="-34" y="-34" width="68" height="68" rx="6" fill="${c}" stroke="${O}" stroke-width="5"/>` : shape === 'tri' ? `<path d="M0 -40 L40 30 L-40 30Z" fill="${c}" stroke="${O}" stroke-width="5"/>` : `<circle r="36" fill="${c}" stroke="${O}" stroke-width="5"/>`)}</g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('g1', '#9FD3F7', '#FFF1C9')}
    ${grass(440, '#8FBF7A')}
    <rect x="560" y="330" width="300" height="120" rx="10" fill="#C98A4B" stroke="${O}" stroke-width="6"/>
    ${piece('u1p0', 600, 300, '#E63946', 'sq')}${piece('u1p1', 820, 296, '#FFC93C', 'tri')}${piece('u1p2', 700, 312, '#2EC4B6', 'ci')}
    <g id="u1kw">${KID('u1k', 920, 250, 0.42, { mood: 'sd', top: '#7B61FF' })}</g>
    <g id="u1q">${P('', 860, 90, 1, thought(46, `<text x="0" y="22" font-size="64" font-weight="900" text-anchor="middle" fill="${O}">?</text>`))}</g>
    <g id="u1i" opacity="0">${P('', 860, 90, 1, thought(46, `<g transform="scale(.55)">${bulb}</g>`))}</g>
    <g id="u1rider"><g transform="translate(0 0)">${KUM('u1kum', 215, 175, 0.4, { hold: 'vel' })}${PEA('u1pk', 230, 340, 0.66)}</g></g>
    ${spark('u1sp', 700, 220, 1.1)}
  </g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a);
    face(tl, 'u1k', 'sd', a);
    tl.set(['#u1i', '#u1sp'], { opacity: 0 }, a); tl.set('#u1q', { opacity: 1 }, a);
    tl.set('#u1p0', { x: 0, y: 0, rotation: -20 }, a); tl.set('#u1p1', { x: 0, y: 0, rotation: 30 }, a); tl.set('#u1p2', { x: 0, y: 0 }, a);
    // the peacock with Kumara swoops in from the top left
    tl.fromTo('#u1rider', { x: -520, y: -260 }, { x: 0, y: 0, duration: Math.max(0.6, r - a - 0.2), ease: 'power2.out' }, a);
    // meaning: Kumara nods, sparkles, the pieces fly into a neat tower, the child gets the idea
    tl.to('#u1kum', { rotation: 8, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.2, yoyo: true, repeat: 3 }, r - 0.2);
    tl.fromTo('#u1sp', { opacity: 0, scale: 0.3, rotation: 0 }, { opacity: 1, scale: 1.3, rotation: 90, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)', immediateRender: false }, r);
    tl.to('#u1sp', { opacity: 0, duration: 0.3 }, r + 0.9);
    tl.to('#u1p2', { x: 0, y: 0, duration: 0.5, ease: 'back.out(2)' }, r + 0.2);
    tl.to('#u1p0', { x: 100, y: -74, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, r + 0.35);
    tl.to('#u1p1', { x: -120, y: -150, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, r + 0.5);
    tl.to('#u1q', { opacity: 0, duration: 0.2 }, r + 0.6);
    tl.fromTo('#u1i', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 0.6);
    face(tl, 'u1k', 'sm', r + 0.7);
    tl.fromTo('#u1kw', { y: 0 }, { y: -16, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 1.2) / 0.3)), ease: 'sine.out', immediateRender: false }, r + 0.9);
  };

  // ---------- 2: son of Rudra, leader of the gods' army ----------
  const GODS = [['#FFC93C', '#3456B0'], ['#2EC4B6', '#F3C08B'], ['#FF8C1A', '#E9B68A'], ['#7B61FF', '#F3C08B']];
  const s2 = `<g id="sc2" opacity="0">${bg('g2', '#8FB8DE', '#FFE7C2')}
    <g id="u2gods">${GODS.map(([c, sk], k) => `<g id="u2g${k}" opacity="0">${fig({ id: 'u2gf' + k, x: 470 + k * 100, y: 180, s: 0.3, skin: sk, cloth: c, crown: 'crown', hold: 'flag' })}</g>`).join('')}</g>
    <g id="u2dem">${P('', 860, 150, 1, `<path d="M-260 60 Q-300 0 -230 -20 Q-230 -90 -150 -80 Q-120 -150 -40 -120 Q20 -170 90 -120 Q170 -150 200 -70 Q280 -70 270 0 Q310 40 250 70 Z" fill="#3B2A55" stroke="${O}" stroke-width="6"/><g transform="translate(0 0)">${demonIn('#5B3E8A')}</g>`)}</g>
    ${grass(450, '#7FB86A')}
    <g id="u2sh">${SHIVA('u2s', 130, 280, 0.5, { hold: 'trident' })}</g>
    <g id="u2pa">${DEVI('u2p', 330, 300, 0.45, '#2E9E5B', '#E63946', { hold: 'lotus' })}</g>
    <g id="u2kw">${KUM('u2k', 600, 300, 0.45, { hold: '' })}</g>
    <g id="u2vel">${P('', 200, 330, 0.5, `<line x1="0" y1="220" x2="0" y2="-180" stroke="${O}" stroke-width="16" stroke-linecap="round"/><line x1="0" y1="220" x2="0" y2="-180" stroke="#A0622D" stroke-width="7" stroke-linecap="round"/><path d="M0 -290 Q40 -220 0 -170 Q-40 -220 0 -290Z" fill="${GD}" stroke="${O}" stroke-width="6"/>`)}</g>
    ${spark('u2sp', 650, 130, 1)}
  </g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a);
    tl.set('#u2vel', { x: 0, y: 0, opacity: 1 }, a); tl.set('#u2dem', { x: 0, opacity: 1, scale: 1 }, a);
    tl.set(['#u2g0', '#u2g1', '#u2g2', '#u2g3', '#u2sp'], { opacity: 0 }, a);
    tl.fromTo('#u2dem', { y: 0 }, { y: 12, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.5)), ease: 'sine.inOut' }, a);
    // meaning: the Vel flies from Shiva to Kumara, the gods line up, the demon cloud flees
    tl.to('#u2vel', { x: 445, y: -10, duration: 0.6, ease: 'power2.inOut' }, r - 0.3);
    tl.fromTo('#u2sp', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 0.3);
    tl.to('#u2sp', { opacity: 0, duration: 0.3 }, r + 1);
    [0, 1, 2, 3].forEach(k => tl.fromTo('#u2g' + k, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, r + 0.5 + k * 0.15));
    tl.to('#u2dem', { x: 520, scale: 0.6, opacity: 0, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.9, ease: 'power2.in' }, r + 0.7);
    tl.fromTo('#u2kw', { y: 0 }, { y: -10, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 1.4) / 0.3)), ease: 'sine.out', immediateRender: false }, r + 1);
  };

  // ---------- 3: I always take refuge in Guha ----------
  const drops = [...Array(20)].map((_, k) => [30 + k * 50, (k * 97) % 220]);
  const s3 = `<g id="sc3" opacity="0">${bg('g3', '#6F7FA6', '#C7D2E6')}
    <g id="u3sun" opacity="0">${bg('g3b', '#FFD9A0', '#FFF1C9')}</g>
    <g id="u3cl">${P('', 500, 40, 1.5, `<path d="M-260 60 Q-300 0 -230 -20 Q-230 -90 -150 -80 Q-120 -150 -40 -120 Q20 -170 90 -120 Q170 -150 200 -70 Q280 -70 270 0 Q310 40 250 70 Z" fill="#8A8FA8" stroke="${O}" stroke-width="5"/>`)}</g>
    ${grass(450, '#8FBF7A')}
    <g id="u3pc">${PEA('u3pk', 500, 390, 0.8)}</g>
    <g id="u3kum">${KUM('u3m', 610, 250, 0.42, { hold: 'vel' })}</g>
    <g id="u3kw">${KID('u3k', 400, 300, 0.4, { mood: 'sd', top: '#FF8C1A' })}</g>
    <g id="u3rain">${drops.map(([x, y], k) => `<g class="u3d" id="u3d${k}">${P('', x, y + 100, 1.5, SH.drop)}</g>`).join('')}</g>
    ${spark('u3sp', 400, 150, 0.9)}
  </g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a);
    face(tl, 'u3k', 'sd', a);
    tl.set(['#u3pkf', '#u3sun', '#u3sp'], { opacity: 0 }, a); tl.set(['#u3pkt', '#u3rain', '#u3cl'], { opacity: 1 }, a);
    tl.set('#u3kw', { rotation: 0 }, a);
    const n = Math.max(1, Math.floor((r + 0.6 - a) / 0.5));
    drops.forEach((_, k) => tl.fromTo('#u3d' + k, { y: -60 }, { y: 200, duration: 0.5, ease: 'none', repeat: n }, a + (k % 4) * 0.12));
    // meaning: the child folds hands and bows; the peacock opens its tail over them like an umbrella; the rain stops
    tl.to('#u3kw', { rotation: 18, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.4, ease: 'power2.out' }, r - 0.3);
    tl.to('#u3pkt', { opacity: 0, duration: 0.2 }, r);
    tl.fromTo('#u3pkf', { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(1.6)', immediateRender: false }, r);
    tl.to('#u3rain', { opacity: 0, duration: 0.4 }, r + 0.5);
    tl.to('#u3cl', { opacity: 0, y: -80, duration: 0.8 }, r + 0.6);
    tl.to('#u3sun', { opacity: 1, duration: 0.8 }, r + 0.6);
    face(tl, 'u3k', 'sm', r + 0.7);
    tl.fromTo('#u3sp', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, r + 0.8);
    tl.to('#u3sp', { opacity: 0, duration: 0.3 }, r + 1.4);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
