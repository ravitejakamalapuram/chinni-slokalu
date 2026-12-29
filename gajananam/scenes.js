// Gajananam Bhutaganadi Sevitam: one picture-story per line (1000x540 window). See sloka.json.
const SC = (() => {
  const { P, tx, SH, KID, DEVI, O, RD, lotus, sunFace } = ST;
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

  // ---------- 0: Gajananam: alone on a rock, then lovingly served by his little ganas ----------
  const fan = `<path d="M0 0 V-90" stroke="${O}" stroke-width="9"/><path d="M0 -80 Q-70 -110 -45 -170 Q0 -200 45 -170 Q70 -110 0 -80Z" fill="#E8A23A" stroke="${O}" stroke-width="6"/>`;
  const brolly = `<path d="M0 0 V-160" stroke="${O}" stroke-width="10"/><path d="M-110 -150 Q0 -270 110 -150 Q55 -175 0 -150 Q-55 -175 -110 -150Z" fill="${RD}" stroke="${O}" stroke-width="6"/>`;
  const flower = `<path d="M0 0 V-60" stroke="#3E8E41" stroke-width="9"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${22 * Math.cos(a / 57.3)}" cy="${-70 + 22 * Math.sin(a / 57.3)}" r="18" fill="#FF8FB1" stroke="${O}" stroke-width="4"/>`).join('')}<circle cy="-70" r="12" fill="#FFD23F"/>`;
  const gana = (id, x, top, held, hx) => `<g id="${id}">${KID(id + 'k', x, 340, 0.36, { mood: 'sm', top })}${P('', x + hx, 420, 0.75, held)}</g>`;
  const rockSeat = `<path d="M330 450 Q340 390 420 385 Q500 360 590 388 Q670 395 675 450Z" fill="#9C8B7A" stroke="${O}" stroke-width="7"/>`;
  const s0 = `<g id="sc0" opacity="0">${bg('g0', '#9AD7F5', '#FFE9C9')}${grass(445, '#8FBF7A')}${rockSeat}
    ${GAN('u0', 500, 415, 0.44, { smile: true })}
    ${gana('u0a', 170, '#2EC4B6', fan, 60)}${gana('u0b', 300, '#E74C8B', brolly, 65)}${gana('u0c', 820, '#7B61FF', flower, -60)}
    ${spark('u0s1', 340, 120, 0.9)}${spark('u0s2', 690, 130, 0.9)}
  </g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a);
    tl.set(['#u0s1', '#u0s2'], { opacity: 0 }, a); tl.set('#u0m0', { opacity: 1 }, a); tl.set('#u0m1', { opacity: 0 }, a);
    walk(tl, '#u0a', -420, 0, r - 0.6, 0.8); walk(tl, '#u0b', -520, 0, r - 0.4, 0.9); walk(tl, '#u0c', 420, 0, r - 0.2, 0.9);
    tl.set(['#u0a', '#u0b', '#u0c'], { x: -900 }, a);
    tl.set('#u0m0', { opacity: 0 }, r + 0.8); tl.set('#u0m1', { opacity: 1 }, r + 0.8);
    tl.fromTo(['#u0s1', '#u0s2'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.15 }, r + 0.9);
  };

  // ---------- 1: Kapittha Jambu: a full leaf plate, then an empty plate and a big smile ----------
  const wood = `<circle r="38" fill="#C9B458" stroke="${O}" stroke-width="6"/><circle cx="-10" cy="-8" r="5" fill="#8C7A2E"/><circle cx="12" cy="8" r="5" fill="#8C7A2E"/><circle cx="8" cy="-16" r="4" fill="#8C7A2E"/>`;
  const jamun = `<ellipse rx="22" ry="30" fill="#5B2A86" stroke="${O}" stroke-width="6"/><ellipse cx="-7" cy="-10" rx="5" ry="9" fill="#B48AE0"/>`;
  const fruits = [[300, 440, wood], [372, 448, jamun], [440, 436, wood], [560, 436, wood], [628, 448, jamun], [700, 440, wood], [500, 462, jamun]];
  const s1 = `<g id="sc1" opacity="0">${bg('g1', '#FFE9C7', '#F7C98B')}<rect y="440" width="${W}" height="100" fill="#C98F5A" stroke="${O}" stroke-width="6"/>
    <g id="u1g">${GAN('u1', 500, 400, 0.45, { halo: false, smile: true })}</g>
    <path d="M230 462 Q500 400 770 462 Q500 540 230 462Z" fill="#4C9F38" stroke="${O}" stroke-width="7"/>
    ${fruits.map(([x, y, f], k) => `<g id="u1f${k}">${P('', x, y, 1, f)}</g>`).join('')}
    ${spark('u1s0', 250, 200, 1)}${spark('u1s1', 760, 210, 1)}
  </g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), ids = fruits.map((_, k) => '#u1f' + k);
    tl.set('#sc1', { opacity: 1 }, a);
    tl.set(ids, { x: 0, y: 0, opacity: 1 }, a); tl.set('#u1m0', { opacity: 1 }, a); tl.set(['#u1m1', '#u1s0', '#u1s1'], { opacity: 0 }, a);
    const step = Math.min(0.3, Math.max(0.12, (b - r - 0.9) / fruits.length));
    fruits.forEach(([x, y], k) => {
      tl.to('#u1f' + k, { x: 500 - x, y: 300 - y, duration: 0.35, ease: 'power1.in' }, r - 0.3 + k * step);
      tl.to('#u1f' + k, { opacity: 0, duration: 0.1 }, r + 0.05 + k * step);
    });
    const done = r + 0.2 + fruits.length * step;
    tl.fromTo('#u1trunk', { rotation: 0 }, { rotation: 14, smoothOrigin: false, transformOrigin: '50% 0%', duration: step / 2, yoyo: true, repeat: fruits.length * 2 - 1, ease: 'sine.inOut' }, r - 0.3);
    tl.set('#u1m0', { opacity: 0 }, done); tl.set('#u1m1', { opacity: 1 }, done);
    tl.fromTo('#u1g', { scale: 1 }, { scale: 1.06, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.3, yoyo: true, repeat: 1 }, done);
    tl.fromTo(['#u1s0', '#u1s1'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.35, immediateRender: false }, done);
  };

  // ---------- 2: Umasutam: Uma's son melts the child's grey cloud into sunshine ----------
  const greyCloud = `<path d="M-90 20 Q-100 -20 -60 -26 Q-50 -70 0 -60 Q40 -90 70 -50 Q110 -50 104 -10 Q130 10 100 30 Z" fill="#8A8F9E" stroke="${O}" stroke-width="6"/>`;
  const tear = x => `<path d="M${x} 0 q-9 16 0 22 q9 -6 0 -22Z" fill="#4FB0E6" stroke="${O}" stroke-width="3"/>`;
  const s2 = `<g id="sc2" opacity="0">${bg('g2', '#8C97B5', '#D9C9B8')}<g id="u2day" opacity="0">${bg('g2b', '#8FD3FF', '#FFE7A8')}</g>
    <g id="u2sun" opacity="0">${P('', 800, 120, 0.34, sunFace)}</g>${grass(450, '#8FBF7A')}
    ${DEVI('u2m', 190, 210, 0.74, '#2E9E5B', '#E63946', { hold: '', mood: 'sm' })}
    <g id="u2g">${GAN('u2', 390, 460, 0.3, { halo: false, smile: true })}</g>
    <g id="u2kw">${KID('u2k', 750, 330, 0.42, { mood: 'sd' })}</g>
    <g id="u2cl">${P('', 750, 180, 1.1, greyCloud)}</g>
    <g id="u2tear">${P('', 750, 340, 1.2, tear(-45) + tear(45))}</g>
    ${spark('u2s0', 520, 220, 1)}${spark('u2s1', 640, 140, 0.8)}
  </g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a);
    face(tl, 'u2k', 'sd', a); tl.set(['#u2day', '#u2sun', '#u2s0', '#u2s1'], { opacity: 0 }, a); tl.set(['#u2cl', '#u2tear'], { opacity: 1 }, a);
    tl.set('#u2m0', { opacity: 1 }, a); tl.set('#u2m1', { opacity: 0 }, a);
    tl.fromTo('#u2tear', { y: -8 }, { y: 30, duration: 0.5, repeat: Math.max(1, Math.floor((r - a) / 0.5)), ease: 'power1.in' }, a);
    tl.fromTo('#u2g', { y: 0 }, { y: -40, duration: 0.3, yoyo: true, repeat: 1 }, r - 0.2);
    tl.fromTo(['#u2s0', '#u2s1'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.3, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15, yoyo: true, repeat: 1 }, r);
    tl.to(['#u2cl', '#u2tear'], { opacity: 0, duration: 0.7 }, r + 0.3);
    tl.to(['#u2day', '#u2sun'], { opacity: 1, duration: 0.7 }, r + 0.3);
    face(tl, 'u2k', 'sm', r + 0.9); tl.set('#u2m0', { opacity: 0 }, r + 0.9); tl.set('#u2m1', { opacity: 1 }, r + 0.9);
    tl.fromTo('#u2kw', { y: 0 }, { y: -18, duration: 0.3, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 1) / 0.3)), ease: 'sine.out' }, r + 1);
  };

  // ---------- 3: Namami: the child bows, a lotus blooms and the big rock rolls off the path ----------
  const school = `<rect x="-90" y="-130" width="180" height="130" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-110 -126 L0 -220 L110 -126Z" fill="#C0553A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><rect x="-28" y="-80" width="56" height="80" rx="8" fill="#7A4A26" stroke="${O}" stroke-width="6"/>${tx('బడి', 0, -135, 44, '#FFF4D6', 7)}`;
  const boulder = `<path d="M-120 0 Q-140 -100 -60 -150 Q10 -190 80 -140 Q140 -100 120 0Z" fill="#8C7B6C" stroke="${O}" stroke-width="8"/><path d="M-40 -120 L-10 -70 L30 -90" fill="none" stroke="${O}" stroke-width="5"/>`;
  const s3 = `<g id="sc3" opacity="0">${bg('g3', '#FFD9A0', '#FFF1C9')}${grass(430, '#8FBF7A')}
    <path d="M0 500 H1000" stroke="#D9B07A" stroke-width="70"/>
    ${P('', 880, 450, 1, school)}
    ${GAN('u3', 250, 420, 0.4, { smile: true })}
    <g id="u3lot" opacity="0">${lotus(250, 480, 1)}</g>
    <g id="u3kw">${KID('u3k', 450, 340, 0.4, { mood: 'sd' })}</g>
    <g id="u3rk">${P('', 660, 520, 1, boulder)}</g>
    ${spark('u3s0', 120, 190, 1)}${spark('u3s1', 400, 160, 1)}
  </g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a);
    face(tl, 'u3k', 'sd', a); tl.set(['#u3lot', '#u3s0', '#u3s1'], { opacity: 0 }, a); tl.set('#u3rk', { x: 0, rotation: 0 }, a); tl.set('#u3kw', { rotation: 0, x: 0 }, a);
    tl.set('#u3m0', { opacity: 0 }, a); tl.set('#u3m1', { opacity: 1 }, a);
    tl.to('#u3kw', { rotation: -28, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.5 }, r - 0.6);
    tl.fromTo('#u3lot', { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, smoothOrigin: false, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)' }, r);
    tl.fromTo(['#u3s0', '#u3s1'], { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1.2, smoothOrigin: false, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.15 }, r + 0.1);
    tl.to('#u3rk', { x: 560, rotation: 200, smoothOrigin: false, transformOrigin: '50% 50%', duration: 1.1, ease: 'power1.in' }, r + 0.4);
    tl.to('#u3kw', { rotation: 0, duration: 0.3 }, r + 1.0); face(tl, 'u3k', 'sm', r + 1.1);
    if (b - r > 2.4) walk(tl, '#u3kw', 0, 240, r + 1.6, Math.max(0.5, b - r - 1.9));
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
