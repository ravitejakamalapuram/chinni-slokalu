// Agajanana Padmarkam: one picture-story per line, drawn in a 1000x540 window (#vis). The deity is Ganesha.
// 0 Agajanana Padmarkam: we see Mother Parvati sitting sad and still beside a closed lotus bud in a dim dawn, then little Ganesha toddles in, the sun comes up, the lotus opens and her face opens into a big smile.
// 1 Gajananam Aharnisham: we see a child praying with folded hands to a small Ganesha in the daytime, then the sun sets and the moon and stars come out, and the child is still praying (day and night).
// 2 Anekadam Tam Bhaktanam: we see three children each wishing in a thought bubble (a book, a ball, a mango), then Ganesha waves his trunk, sparkles fly and each wish lands in the child's hands.
// 3 Ekadantam Upasmahe: we see Ganesha with his one tusk and children standing in a row, then his single tusk shines with a sparkle and all the children bow to him together.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, cloud, stars, tx, SH, KID, DEVI, O, RD, BL, GD, lotus, book, mango, thought, sunFace } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const glow = (id, c) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="1"/><stop offset=".55" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`;
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const eyes = (tl, id, open, t) => { tl.set(`#${id}-eo`, { opacity: open ? 1 : 0 }, t); tl.set(`#${id}-ec`, { opacity: open ? 0 : 1 }, t); };
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.4);
  const walk = (tl, sel, x0, x1, t, dur) => {
    tl.fromTo(sel, { x: x0 }, { x: x1, duration: dur, ease: 'none' }, t);
    const n = Math.max(2, Math.round(dur / 0.32));
    tl.fromTo(sel, { y: 0 }, { y: -10, duration: dur / n / 2, ease: 'sine.out', yoyo: true, repeat: n * 2 - 1 }, t);
  };

  // Vinayaka from the hero drawing (feet at x, y), ids prefixed with p. Extras, all hidden until animated:
  // p+white = white silk over his body, p+arm3/p+arm4 = the extra two arms (noose, goad), p+m0/p+m1 = plain mouth / big smile.
  const SKIN = '#FDB9A0';
  const arm = (id, d, hx, hy, held) => `<g id="${id}" opacity="0"><path d="${d}" fill="none" stroke="${O}" stroke-width="58"/><path d="${d}" fill="none" stroke="${SKIN}" stroke-width="46"/><circle cx="${hx}" cy="${hy}" r="30" fill="${SKIN}"/>${held}</g>`;
  const noose = (x, y) => `<ellipse cx="${x}" cy="${y - 70}" rx="34" ry="44" fill="none" stroke="${O}" stroke-width="16"/><ellipse cx="${x}" cy="${y - 70}" rx="34" ry="44" fill="none" stroke="#E8A23A" stroke-width="9"/><path d="M${x} ${y - 26} V${y}" stroke="#E8A23A" stroke-width="9"/>`;
  const goad = (x, y) => `<path d="M${x} ${y + 30} V${y - 120}" stroke="${O}" stroke-width="18" stroke-linecap="round"/><path d="M${x} ${y + 30} V${y - 120}" stroke="#C9CED6" stroke-width="9" stroke-linecap="round"/><path d="M${x} ${y - 120} Q${x + 50} ${y - 130} ${x + 40} ${y - 80}" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M${x} ${y - 120} Q${x + 50} ${y - 130} ${x + 40} ${y - 80}" fill="none" stroke="#C9CED6" stroke-width="8" stroke-linecap="round"/>`;
  const GAN = (p, x, y, s, o = {}) => {
    let g = GRAW.replace(/id="/g, `id="${p}`).replace(/url\(#/g, `url(#${p}`).replace(`id="${p}mouse"`, `id="${p}mouse" display="none"`);
    if (o.halo === false) g = g.replace(`id="${p}halo"`, `id="${p}halo" display="none"`);
    if (o.four) g = g.replace(`<g id="${p}bodyG"`, arm(p + 'arm3', 'M190 450 Q80 480 50 390', 50, 386, noose(50, 386)) + arm(p + 'arm4', 'M410 450 Q520 480 550 390', 550, 386, goad(550, 386)) + `<g id="${p}bodyG"`);
    if (o.white) g = g.replace(`<g id="${p}armL"`, `<g id="${p}white" opacity="0"><path d="M150 540 Q300 610 450 540 L452 585 Q300 650 148 585 Z" fill="#FFFFFF"/><path d="M180 560 Q300 610 420 560" fill="none" stroke="#DDE4EE" stroke-width="6"/><path d="M210 400 Q300 470 410 560" fill="none" stroke="#2B1407" stroke-width="52"/><path d="M210 400 Q300 470 410 560" fill="none" stroke="#FFFFFF" stroke-width="40"/></g><g id="${p}armL"`);
    if (o.smile) g = g.replace('<path d="M328 300 Q350 320 374 300" fill="none" stroke-width="6"/>', `<g id="${p}m0"><path d="M332 306 L372 306" fill="none" stroke-width="6"/></g><g id="${p}m1" opacity="0"><path d="M300 288 Q352 380 410 288 Z" fill="#B23A48" stroke-width="7"/><path d="M330 300 Q352 318 378 300" fill="none" stroke="#fff" stroke-width="7"/></g>`);
    if (o.tusk) g = g.replace('<path d="M258 290 Q232 330 248 362 Q262 336 282 300 Z"', `<circle id="${p}tglow" cx="262" cy="326" r="70" fill="#FFF6C2" opacity="0" stroke="none"/><path id="${p}tusk" d="M258 290 Q232 330 248 362 Q262 336 282 300 Z"`);
    return P('', x, y, s, `<g transform="translate(-300 -700)" stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${g}</g>`);
  };

  const spark = (id, x, y, s) => `<g id="${id}" opacity="0">${P('', x, y, s, SH.spark)}</g>`;
  const bud = `<path d="M0 0 Q-34 -40 0 -96 Q34 -40 0 0Z" fill="#FF8FB1" stroke="${O}" stroke-width="5"/><path d="M0 -6 Q-14 -40 0 -80" fill="none" stroke="${O}" stroke-width="3" opacity=".5"/>`;
  const pond = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="170" ry="34" fill="#4FA3D1" stroke="${O}" stroke-width="6"/><ellipse cx="${x - 70}" cy="${y + 4}" rx="44" ry="12" fill="#3E8E41" stroke="${O}" stroke-width="4"/><ellipse cx="${x + 80}" cy="${y - 2}" rx="38" ry="10" fill="#3E8E41" stroke="${O}" stroke-width="4"/>`;

  // ---------- 0: Agajanana Padmarkam: the sun that makes Mother Parvati's lotus face bloom ----------
  const s0 = `<g id="sc0" opacity="0">${bg('g0', '#7E8DB5', '#E8C9A8')}
    <g id="u0day" opacity="0">${bg('g0b', '#7FC8F8', '#FFE7A8')}</g>
    <g id="u0sun">${P('', 500, 560, 0.42, sunFace)}</g>
    ${grass(440, '#8FBF7A')}
    ${pond(560, 470)}
    <g id="u0bud">${P('', 560, 468, 0.9, bud)}</g>
    <g id="u0lot" opacity="0">${lotus(560, 470, 0.95)}</g>
    <g id="u0mw">${DEVI('u0m', 220, 250, 0.68, '#2E9E5B', '#E63946', { hold: '', sit: true, mood: 'sd' })}</g>
    <g id="u0gw">${GAN('u0', 0, 505, 0.38, { halo: false })}</g>
    ${spark('u0s1', 170, 150, 0.9)}${spark('u0s2', 300, 120, 0.7)}
  </g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a);
    face(tl, 'u0m', 'sd', a);
    tl.set(['#u0day', '#u0lot', '#u0s1', '#u0s2'], { opacity: 0 }, a); tl.set('#u0bud', { opacity: 1 }, a);
    tl.set('#u0sun', { y: 0 }, a);
    // little Ganesha toddles in from the right towards his mother
    walk(tl, '#u0gw', 1100, 760, a, Math.max(0.6, r - a - 0.2));
    // meaning: the sun rises, the lotus opens, and Mother Parvati's face opens into a smile
    tl.to('#u0sun', { y: -470, duration: 0.9, ease: 'power1.out' }, r - 0.3);
    tl.to('#u0day', { opacity: 1, duration: 0.8 }, r - 0.3);
    tl.to('#u0bud', { opacity: 0, duration: 0.2 }, r + 0.2);
    tl.fromTo('#u0lot', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.6, ease: 'back.out(2)' }, r + 0.2);
    face(tl, 'u0m', 'sm', r + 0.3);
    tl.fromTo(['#u0s1', '#u0s2'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.15, ease: 'back.out(3)' }, r + 0.4);
    tl.fromTo('#u0gw', { y: 0 }, { y: -15, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 0.6) / 0.3)), ease: 'sine.inOut' }, r + 0.5);
  };

  // ---------- 1: Gajananam Aharnisham: the elephant-faced Lord, day and night ----------
  const s1 = `<g id="sc1" opacity="0">${bg('g1', '#7FC8F8', '#FFF1C9')}
    <g id="u1night" opacity="0">${bg('g1n', '#0F1A40', '#2B3F8F')}${stars([[80, 70], [200, 140], [320, 60], [700, 80], [840, 150], [940, 60]], 14)}</g>
    <g id="u1sun">${P('', 820, 120, 0.3, sunFace)}</g>
    <g id="u1moon" opacity="0"><circle cx="180" cy="110" r="56" fill="#FFF8DC" stroke="${O}" stroke-width="6"/><circle cx="160" cy="96" r="9" fill="#EDE3BF"/><circle cx="196" cy="126" r="12" fill="#EDE3BF"/></g>
    <rect y="430" width="${W}" height="110" fill="#C98F5A" stroke="${O}" stroke-width="6"/>
    <rect x="560" y="380" width="200" height="60" rx="8" fill="#E8A23A" stroke="${O}" stroke-width="6"/>
    ${GAN('u1', 660, 390, 0.36, { halo: false })}
    ${ST.diya(560, 425, 0.8)}
    <g id="u1kw">${KID('u1k', 300, 330, 0.42, { sit: true, mood: 'sm', hold: 'namaste' })}</g>
  </g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), d = Math.max(0.9, b - r - 0.3);
    tl.set('#sc1', { opacity: 1 }, a);
    tl.set(['#u1night', '#u1moon'], { opacity: 0 }, a); tl.set('#u1sun', { x: 0, y: 0, opacity: 1 }, a);
    // daytime: the sun moves across the sky while the child prays
    tl.to('#u1sun', { x: -300, duration: Math.max(0.6, r - a), ease: 'none' }, a);
    // meaning: the sun sets, night falls, the moon and stars come out, and the child is still praying; then day comes back
    tl.to('#u1sun', { y: 400, opacity: 0, duration: 0.6, ease: 'power1.in' }, r);
    tl.to('#u1night', { opacity: 1, duration: 0.6 }, r + 0.2);
    tl.fromTo('#u1moon', { opacity: 0, y: 120 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power1.out' }, r + 0.4);
    if (d > 2.6) {
      tl.to(['#u1night', '#u1moon'], { opacity: 0, duration: 0.6 }, r + d * 0.75);
      tl.fromTo('#u1sun', { x: -300, y: 300, opacity: 0 }, { x: -300, y: 0, opacity: 1, duration: 0.7 }, r + d * 0.75);
    }
    tl.fromTo('#u1kw', { y: 0 }, { y: -6, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor((b - a) / 0.5)), ease: 'sine.inOut' }, a);
  };

  // ---------- 2: Anekadam Tam Bhaktanam: he gives his devotees many gifts ----------
  const ball = `<circle r="40" fill="#E63946" stroke="${O}" stroke-width="6"/><path d="M-40 0 Q0 -20 40 0 M-40 0 Q0 20 40 0" fill="none" stroke="#fff" stroke-width="6"/>`;
  const wishes = [[170, P('', 0, 0, 0.5, book(BL))], [500, P('', 0, 0, 0.8, ball)], [830, P('', 0, 0, 0.55, mango)]];
  const s2 = `<g id="sc2" opacity="0">${bg('g2', '#FFE9C7', '#F7C98B')}
    <rect y="440" width="${W}" height="100" fill="#C98F5A" stroke="${O}" stroke-width="6"/>
    <g id="u2gw" opacity="0">${GAN('u2', 500, 300, 0.3, { halo: false })}</g>
    ${wishes.map(([x], k) => `<g id="u2kw${k}">${KID('u2k' + k, x, 360, 0.36, { mood: 'sd', top: ['#FF8C1A', '#2EC4B6', '#E74C8B'][k] })}</g>`).join('')}
    ${wishes.map(([x, w], k) => `<g id="u2th${k}"><g id="u2b${k}">${P('', x + 70, 150, 0.7, thought(100, ''))}</g><g id="u2w${k}">${P('', x + 70, 150, 1, w)}</g></g>`).join('')}
    ${spark('u2s0', 260, 260, 0.8)}${spark('u2s1', 500, 200, 0.8)}${spark('u2s2', 740, 260, 0.8)}
  </g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a);
    tl.set('#u2gw', { opacity: 0 }, a);
    [0, 1, 2].forEach(k => { face(tl, 'u2k' + k, 'sd', a); tl.set('#u2th' + k, { opacity: 1 }, a); tl.set('#u2w' + k, { x: 0, y: 0 }, a); tl.set('#u2b' + k, { opacity: 1 }, a); tl.set('#u2s' + k, { opacity: 0 }, a); });
    // each child wishes: the thought bubbles pop up one by one
    [0, 1, 2].forEach(k => tl.fromTo('#u2th' + k, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.35, ease: 'back.out(3)' }, a + 0.1 + k * Math.min(0.5, (r - a) / 4)));
    // Ganesha appears in the middle and waves his trunk
    tl.fromTo('#u2gw', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.45, ease: 'back.out(2)' }, r - 0.5);
    tl.fromTo('#u2trunk', { rotation: 0 }, { rotation: 14, smoothOrigin: false, transformOrigin: '50% 0%', duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r - 0.1);
    // meaning: sparkles fly and each wish drops out of its bubble into the child's hands
    [0, 1, 2].forEach(k => {
      tl.fromTo('#u2s' + k, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, r + 0.1 + k * 0.15);
      tl.to('#u2w' + k, { x: -70, y: 240, duration: 0.6, ease: 'power2.in' }, r + 0.3 + k * 0.15);
      tl.fromTo('#u2b' + k, { opacity: 1 }, { opacity: 0, duration: 0.3, immediateRender: false }, r + 0.3 + k * 0.15);
      face(tl, 'u2k' + k, 'sm', r + 0.9 + k * 0.15);
    });
    tl.fromTo(['#u2kw0', '#u2kw1', '#u2kw2'], { y: 0 }, { y: -16, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 1.4) / 0.3)), ease: 'sine.out' }, r + 1.3);
  };

  // ---------- 3: Ekadantam Upasmahe: we pray to the one-tusked Lord ----------
  const s3 = `<g id="sc3" opacity="0">${bg('g3', '#FFD9A0', '#FF9F6B')}${glow('gl3', '#FFF3B0')}
    <circle id="u3halo" cx="500" cy="200" r="230" fill="url(#gl3)" opacity=".4"/>
    ${grass(450, '#8FBF7A')}
    <g id="u3g">${GAN('u3', 500, 420, 0.5, { halo: false, tusk: true })}</g>
    ${spark('u3sp', 460, 230, 1.1)}
    ${[110, 240, 760, 890].map((x, k) => `<g id="u3kw${k}">${KID('u3k' + k, x, 380, 0.34, { mood: 'sm', top: ['#FF8C1A', '#2EC4B6', '#E74C8B', '#7B61FF'][k] })}</g>`).join('')}
  </g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a);
    tl.set(['#u3tglow', '#u3sp'], { opacity: 0 }, a); tl.set(['#u3kw0', '#u3kw1', '#u3kw2', '#u3kw3'], { rotation: 0 }, a);
    // slowly move closer to his face
    tl.fromTo('#u3g', { scale: 1 }, { scale: 1.12, smoothOrigin: false, transformOrigin: '50% 100%', duration: Math.max(0.6, r - a), ease: 'sine.inOut' }, a);
    // meaning: his one tusk shines, then all the children bow to him together
    tl.fromTo('#u3tglow', { opacity: 0 }, { opacity: 0.9, duration: 0.3, yoyo: true, repeat: 3 }, r - 0.2);
    tl.fromTo('#u3sp', { opacity: 0, scale: 0.3, rotation: 0 }, { opacity: 1, scale: 1.2, rotation: 90, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)' }, r - 0.1);
    tl.to('#u3sp', { opacity: 0, duration: 0.3 }, r + 0.8);
    tl.to('#u3halo', { opacity: 1, duration: 0.6 }, r);
    tl.to(['#u3kw0', '#u3kw1'], { rotation: 28, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.5, ease: 'power2.out' }, r + 0.6);
    tl.to(['#u3kw2', '#u3kw3'], { rotation: -28, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.5, ease: 'power2.out' }, r + 0.6);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
