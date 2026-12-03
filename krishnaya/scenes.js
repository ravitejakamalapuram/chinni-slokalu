// Krishnaya Vasudevaya: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Krishnaya vasudevaya: we see Vasudeva wading through the stormy Yamuna at night with baby Krishna in a basket on his head, the water up to his waist, then the waters part to both sides, a dry path opens, and a glow lights the baby.
// 1 Haraye paramatmane: we see baby Krishna in a cradle in a village with a woman, a cow and a bird, then the baby becomes a big glowing Hari, and a small blue light flies from him into the woman, the cow and the bird and stays shining in each.
// 2 Pranata klesha nashaya: we see heavy rain and flood water rising round sad villagers and a cow, the hill Govardhana sitting on the right, then Krishna lifts the hill on one finger like an umbrella, the rain stops under it, the water drains and everyone smiles.
// 3 Govindaya namo namah: we see grey clouds and gopas and cows standing still, then the clouds roll away, the sun comes out, Krishna plays the flute, the cows walk in and the gopas bow with folded hands.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, cloud, stars, tree, tx, SH, fig, O, GD, RD } = ST;
  const W = 1000, H = 540, BLUE = '#3E6FD0';
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const label = (id, t, x = 500, y = 70, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const feather = `<g transform="translate(26 -150) rotate(18)"><path d="M0 40 Q-4 -10 0 -60" stroke="${O}" stroke-width="6" fill="none"/><ellipse cy="-58" rx="22" ry="38" fill="#2FA36B" stroke="${O}" stroke-width="5"/><ellipse cy="-52" rx="13" ry="22" fill="#2E86DE"/><ellipse cy="-50" rx="7" ry="11" fill="#1B2A6B"/></g>`;
  const flute = `<g transform="translate(14 -6) rotate(16)"><rect x="0" y="-9" width="200" height="18" rx="9" fill="#A0622D" stroke="${O}" stroke-width="5"/>${[60, 95, 130, 165].map(x => `<circle cx="${x}" r="4" fill="${O}"/>`).join('')}<rect x="40" y="-11" width="10" height="22" fill="${GD}"/></g>`;
  const KRISHNA = (id, x, y, s, o = {}) => { const g = fig(Object.assign({ id, x, y, s, skin: BLUE, cloth: '#FFC93C', top: BLUE, crown: 'mukut', extra: feather + (o.flute ? flute : '') }, o));
    return o.flute ? g.replace(`<g id="${id}-aR">`, `<g id="${id}-aR" transform="rotate(-99 56 60)">`).replace(`<g id="${id}-aL">`, `<g id="${id}-aL" transform="rotate(-128 -56 60)">`) : g; };
  const VASU = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E0A875', cloth: '#FFFFFF', top: '#F4A259', crown: 'kid', beard: '#2B1407' }, o));
  const GOPI = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E9B68A', cloth: '#2FA36B', drape: '#E63946', female: true, crown: 'none' }, o));
  const GOPA = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A06E', cloth: '#FFF1C1', top: '#FF8C1A', crown: 'kid' }, o));
  // feet sit at y + 310 * s
  const baby = (id) => `<g id="${id}"><ellipse cx="0" cy="30" rx="62" ry="34" fill="#FFC93C" stroke="${O}" stroke-width="5"/><path d="M-50 22 Q0 52 50 22" stroke="#E8A23A" stroke-width="6" fill="none"/><circle cx="0" cy="-10" r="36" fill="${BLUE}" stroke="${O}" stroke-width="5"/><path d="M-30 -26 Q0 -56 30 -26 Q10 -38 0 -36 Q-12 -38 -30 -26Z" fill="#1B1B3A"/><path d="M-14 -12 q5 5 10 0 M4 -12 q5 5 10 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-9 2 Q0 10 9 2" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-2" r="5" fill="#FF8FB1" opacity=".7"/><circle cx="20" cy="-2" r="5" fill="#FF8FB1" opacity=".7"/><g transform="translate(14 -44) rotate(20) scale(.5)"><ellipse cy="-30" rx="18" ry="30" fill="#2FA36B" stroke="${O}" stroke-width="5"/><ellipse cy="-26" rx="9" ry="15" fill="#2E86DE"/></g></g>`;
  const basket = `<path d="M-90 -10 Q-80 60 0 64 Q80 60 90 -10Z" fill="#C99A5B" stroke="${O}" stroke-width="6"/><path d="M-80 10 H80 M-70 32 H70" stroke="#8B5E34" stroke-width="5"/>`;
  // a cow facing right, feet at y=0, ~260 wide at s=1
  const cow = (id, x, y, s, flip = false, mood = 'sm') => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g id="${id}">
    <path d="M-110 -70 Q-150 -60 -140 -10" stroke="${O}" stroke-width="7" fill="none"/><circle cx="-140" cy="-6" r="10" fill="#5A3A1E"/>
    ${[-80, -40, 50, 85].map(lx => `<rect x="${lx - 10}" y="-60" width="22" height="60" rx="8" fill="#FFFFFF" stroke="${O}" stroke-width="5"/>`).join('')}
    <ellipse cx="0" cy="-90" rx="115" ry="58" fill="#FFFFFF" stroke="${O}" stroke-width="6"/><ellipse cx="-40" cy="-100" rx="26" ry="18" fill="#B5764A"/><ellipse cx="40" cy="-76" rx="20" ry="14" fill="#B5764A"/>
    <path d="M118 -160 Q104 -190 92 -186 M150 -160 Q164 -190 176 -186" stroke="#E8D8B0" stroke-width="10" stroke-linecap="round" fill="none"/>
    <ellipse cx="134" cy="-130" rx="44" ry="40" fill="#FFFFFF" stroke="${O}" stroke-width="6"/><ellipse cx="146" cy="-104" rx="34" ry="20" fill="#FFC1C1" stroke="${O}" stroke-width="4"/>
    <circle cx="120" cy="-140" r="6" fill="${O}"/><circle cx="152" cy="-140" r="6" fill="${O}"/>
    <path id="${id}-sm"${mood === 'sm' ? '' : ' opacity="0"'} d="M134 -100 Q146 -92 158 -100" stroke="${O}" stroke-width="4" fill="none"/>
    <path id="${id}-sd"${mood === 'sd' ? '' : ' opacity="0"'} d="M134 -94 Q146 -104 158 -94" stroke="${O}" stroke-width="4" fill="none"/><path id="${id}-op" opacity="0" d="M0 0"/>
    <circle cx="0" cy="-36" r="9" fill="${GD}" stroke="${O}" stroke-width="3"/></g></g>`;
  const light = (id, x, y) => `<g transform="translate(${x} ${y})"><g id="${id}" opacity="0"><circle r="30" fill="#8FB8FF" opacity=".5"/><circle r="15" fill="#E3EEFF" stroke="${BLUE}" stroke-width="4"/></g></g>`;
  const waterL = (y, c, x0, x1) => `<path d="M${x0} ${y} ${[...Array(Math.ceil((x1 - x0) / 180))].map(() => 'q45 -30 90 0 q45 30 90 0').join(' ')} V560 H${x0}Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const rainLines = (id, xs) => xs.map((x, i) => `<line id="${id}${i}" x1="${x}" y1="0" x2="${x - 14}" y2="34" stroke="#BFD4FF" stroke-width="5" stroke-linecap="round" opacity=".85"/>`).join('');
  const fall = (tl, id, n, a, b) => { for (let i = 0; i < n; i++) tl.fromTo(`#${id}${i}`, { y: -40 - (i % 5) * 90 }, { y: 580, duration: 0.8, repeat: Math.ceil((b - a) / 0.8), ease: 'none' }, a + (i % 7) * 0.1); };

  // ---------- 0: the Yamuna parts for Vasudeva and baby Krishna ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#1E2752', '#3B4C8C')}${stars([[90, 60], [260, 40], [720, 50], [930, 90]], 9)}
    ${cloud(170, 90, 1.1, '#5B6290')}${cloud(830, 70, 1.2, '#5B6290')}
    <path d="M-20 470 Q500 440 1020 470 V560 H-20Z" fill="#C9A66B" stroke="${O}" stroke-width="6"/>
    <g id="t0v"><g transform="translate(500 40)">${VASU('t0f', 0, 255, 0.5)}
      <g id="t0glow" opacity="0"><circle cx="0" cy="150" r="100" fill="#FFF3B0" opacity=".75"/></g>
      ${P('', 0, 150, 0.7, basket)}<g transform="translate(0 132) scale(.7)">${baby('t0b')}</g></g></g>
    <g id="t0wl">${waterL(390, '#2E86DE', -200, 520)}${waterL(430, '#1F6FB8', -260, 520)}</g>
    <g id="t0wr">${waterL(390, '#2E86DE', 480, 1200)}${waterL(430, '#1F6FB8', 480, 1260)}</g>
    <g id="t0rain">${rainLines('t0r', [...Array(22)].map((_, i) => (i * 47) % 1000))}</g>
    ${[[-90, 90], [90, 100], [-70, 200], [80, 210]].map(([x, y], i) => `<g id="t0s${i}" opacity="0">${P('', 500 + x, 40 + y, 0.9, SH.spark)}</g>`).join('')}
    ${label('t0tx', 'వసుదేవుని కొడుకు కృష్ణుడు')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0glow', '#t0tx'], { opacity: 0 }, a);
    tl.set(['#t0wl', '#t0wr'], { x: 0 }, a); tl.set('#t0rain', { opacity: 1 }, a);
    tl.fromTo('#t0v', { y: 0 }, { y: -10, duration: 0.35, yoyo: true, repeat: Math.max(1, Math.floor((b - a) / 0.35)), ease: 'sine.inOut' }, a);
    tl.fromTo('#t0wl', { y: 0 }, { y: 10, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.5)), ease: 'sine.inOut' }, a);
    tl.fromTo('#t0wr', { y: 10 }, { y: 0, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.5)), ease: 'sine.inOut' }, a);
    fall(tl, 't0r', 22, a, b);
    // the waters part to both sides and a dry path opens under Vasudeva
    tl.to('#t0wl', { x: -560, y: 0, duration: 1, ease: 'power2.inOut' }, r);
    tl.to('#t0wr', { x: 560, y: 0, duration: 1, ease: 'power2.inOut' }, r);
    tl.to('#t0rain', { opacity: 0.25, duration: 0.8 }, r + 0.3);
    tl.fromTo('#t0glow', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.1, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)' }, r + 0.5);
    for (let i = 0; i < 4; i++) tl.fromTo(`#t0s${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, rotation: 90, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: 3, ease: 'back.out(3)' }, r + 0.7 + i * 0.15);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.8);
  };

  // ---------- 1: the baby becomes Hari, and his light shines in everyone ----------
  const hut = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-70" y="-90" width="140" height="90" fill="#E8C07A" stroke="${O}" stroke-width="6"/><path d="M-95 -86 L0 -160 L95 -86Z" fill="#B5764A" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><rect x="-20" y="-60" width="40" height="60" fill="#7A4A26" stroke="${O}" stroke-width="5"/></g>`;
  const cradle = `<path d="M-80 -10 Q0 50 80 -10" fill="#C99A5B" stroke="${O}" stroke-width="6"/><path d="M-80 -10 L-60 -90 M80 -10 L60 -90 M-60 -90 H60" stroke="#8B5E34" stroke-width="7" fill="none"/>`;
  const bird = `<g transform="translate(860 190)"><ellipse rx="34" ry="24" fill="#FFB703" stroke="${O}" stroke-width="5"/><circle cx="28" cy="-18" r="16" fill="#FFB703" stroke="${O}" stroke-width="5"/><path d="M42 -18 L58 -12 L42 -8Z" fill="#E85D04" stroke="${O}" stroke-width="3"/><circle cx="32" cy="-22" r="3" fill="${O}"/><path d="M-10 -6 Q-30 -30 -40 -4" fill="#FF8C1A" stroke="${O}" stroke-width="4"/></g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#DDF3FF', '#BFE6C8')}${hut(120, 400)}${tree(880, 410, 0.55, '#3E8E41')}${grass(430, '#7BC67E')}${bird}
    ${GOPI('t1w', 230, 290, 0.42)}${cow('t1c', 690, 490, 0.62, true)}
    <g id="t1cr"><g transform="translate(470 450)">${cradle}<g transform="translate(0 -40) scale(.75)">${baby('t1b')}</g></g></g>
    <g id="t1g" opacity="0"><circle cx="470" cy="300" r="190" fill="#8FB8FF" opacity=".35"/><circle cx="470" cy="300" r="130" fill="#BFD6FF" opacity=".45"/></g>
    <g id="t1k" opacity="0">${KRISHNA('t1kk', 470, 205, 0.86)}</g>
    ${light('t1l0', 230, 370)}${light('t1l1', 610, 420)}${light('t1l2', 860, 190)}
    ${label('t1tx', 'అందరిలోనూ హరి')}</g>`;
  const L1 = [[230, 370], [610, 420], [860, 190]];
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1g', '#t1k', '#t1tx', '#t1l0', '#t1l1', '#t1l2'], { opacity: 0 }, a); tl.set('#t1cr', { opacity: 1 }, a);
    tl.fromTo('#t1cr', { rotation: -4 }, { rotation: 4, transformOrigin: '50% 0%', duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)), ease: 'sine.inOut' }, a);
    // the baby grows into a big glowing Hari
    tl.fromTo('#t1g', { opacity: 0 }, { opacity: 1, duration: 0.7 }, r);
    tl.to('#t1cr', { opacity: 0, duration: 0.4 }, r + 0.2);
    tl.fromTo('#t1k', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.6)' }, r + 0.2);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.6);
    // a small light flies from him into the woman, the cow and the bird, and stays
    L1.forEach(([x, y], j) => {
      tl.fromTo('#t1l' + j, { opacity: 1, x: 470 - x, y: 300 - y }, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' }, r + 0.9 + j * 0.25);
      tl.fromTo('#t1l' + j, { scale: 1 }, { scale: 1.3, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: Math.max(1, Math.floor((b - r - 1.6) / 0.4)), ease: 'sine.inOut' }, r + 1.5 + j * 0.25);
    });
  };

  // ---------- 2: Krishna lifts Govardhana hill and everyone shelters dry ----------
  const hill = `<path d="M-380 0 Q-360 -120 -230 -150 Q-150 -230 -40 -200 Q60 -260 170 -190 Q300 -170 380 0 Q0 30 -380 0Z" fill="#5BAA4A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>${[[-250, -90], [-120, -150], [10, -120], [140, -150], [260, -70], [-60, -60], [90, -50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#3E8E41" stroke="${O}" stroke-width="4"/>`).join('')}<path d="M-380 0 Q0 30 380 0" stroke="#7A4A26" stroke-width="16" fill="none"/>`;
  const rx2 = [...Array(24)].map((_, i) => 20 + i * 42);
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#5E6B86', '#9AA8BF')}${cloud(150, 70, 1.1, '#6E7894')}${cloud(520, 50, 1.3, '#6E7894')}${cloud(870, 80, 1.1, '#6E7894')}
    ${grass(470, '#6FA96B')}
    <g id="t2rin">${rainLines('t2ri', rx2.filter(x => x > 140 && x < 900))}</g><g id="t2rout">${rainLines('t2ro', rx2.filter(x => x <= 140 || x >= 900))}</g>
    ${GOPI('t2w', 260, 318, 0.33)}${GOPA('t2g', 360, 318, 0.33)}${cow('t2c', 760, 470, 0.5, true, 'sd')}
    <g id="t2k">${KRISHNA('t2kk', 560, 325, 0.5)}<path id="t2fg" opacity="0" d="M586 293 V258" stroke="${O}" stroke-width="10" stroke-linecap="round"/></g>
    <g id="t2h"><g transform="translate(586 262)">${hill}</g></g>
    <g id="t2fl"><path d="M-20 450 ${[...Array(6)].map(() => 'q90 -18 180 0').join(' ')} V560 H-20Z" fill="#4D8FD6" opacity=".85" stroke="${O}" stroke-width="5"/></g>
    ${label('t2tx', 'కష్టాలు దూరం!', 500, 520)}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b), nin = rx2.filter(x => x > 140 && x < 900).length;
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2tx', '#t2fg'], { opacity: 0 }, a); tl.set('#t2rin', { opacity: 1 }, a);
    ['t2w', 't2g', 't2kk'].forEach(id => face(tl, id, id === 't2kk' ? 'sm' : 'sd', a)); face(tl, 't2c', 'sd', a);
    tl.set('#t2h', { x: 330, y: 210 }, a); tl.set('#t2kk-aR', { rotation: 0 }, a);
    fall(tl, 't2ri', nin, a, b); fall(tl, 't2ro', rx2.length - nin, a, b);
    tl.fromTo('#t2fl', { y: 60 }, { y: 0, duration: Math.max(0.5, r - a), ease: 'power1.in' }, a);
    // Krishna raises his hand and the hill rises onto his little finger like an umbrella
    tl.to('#t2kk-aR', { rotation: -168, transformOrigin: '22% 8%', duration: 0.5, ease: 'power2.out' }, r);
    tl.set('#t2fg', { opacity: 1 }, r + 0.45);
    tl.to('#t2h', { x: 0, y: 0, duration: 1, ease: 'back.out(1.2)' }, r + 0.2);
    tl.to('#t2rin', { opacity: 0, duration: 0.4 }, r + 1);
    tl.to('#t2fl', { y: 120, duration: 1.2, ease: 'power1.in' }, r + 1.1);
    ['t2w', 't2g', 't2c'].forEach((id, j) => face(tl, id, 'sm', r + 1.3 + j * 0.1));
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.4);
  };

  // ---------- 3: the sun comes out, Krishna plays the flute, cows come, gopas bow ----------
  const sun = `<g id="t3sun" opacity="0"><circle cx="830" cy="110" r="70" fill="#FFD23F" stroke="${O}" stroke-width="6"/>${[...Array(10)].map((_, i) => `<path d="M830 20 L842 -6 L818 -6Z" fill="#FFB703" stroke="${O}" stroke-width="4" transform="rotate(${i * 36} 830 110)"/>`).join('')}</g>`;
  const GP = [[150, 'GOPA', '#FF8C1A'], [270, 'GOPI', ''], [730, 'GOPA', '#9B5DE5'], [850, 'GOPI', '']];
  const s3 = `<g id="sc3" opacity="0">${bg('q3g', '#8C96AE', '#B8C2D4')}<g id="t3sky" opacity="0">${bg('q3s', '#CFE8FF', '#FFE3F1')}</g>${sun}
    <g id="t3cl">${cloud(220, 80, 1.2, '#7D879E')}${cloud(620, 60, 1.3, '#7D879E')}</g>
    ${grass(450, '#7BC67E')}
    ${GP.map(([x, k, c], j) => `<g id="t3p${j}">${k === 'GOPA' ? GOPA('t3pp' + j, x, 290, 0.36, { top: c }) : GOPI('t3pp' + j, x, 290, 0.36)}</g>`).join('')}
    <g id="t3c0">${cow('t3cc0', 330, 505, 0.5)}</g><g id="t3c1">${cow('t3cc1', 670, 505, 0.5, true)}</g>
    <g id="t3k">${KRISHNA('t3kk', 500, 230, 0.6, { flute: true })}</g>
    <g id="t3notes">${[0, 1, 2, 3, 4].map(i => `<g id="t3n${i}" opacity="0">${P('', 640, 250, 0.9, SH.note)}</g>`).join('')}</g>
    ${label('t3tx', 'గోవిందా! నమో నమః')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3sky', '#t3sun', '#t3tx'], { opacity: 0 }, a); tl.set('#t3cl', { x: 0, opacity: 1 }, a);
    tl.set('#t3c0', { x: -420 }, a); tl.set('#t3c1', { x: 420 }, a);
    GP.forEach((_, j) => tl.set(['#t3p' + j, '#t3pp' + j + '-head'], { y: 0 }, a)); tl.set('#t3notes g[id]', { opacity: 0 }, a);
    // the clouds roll away and the sun comes out
    tl.to('#t3cl', { x: -700, opacity: 0, duration: 1, ease: 'power2.in' }, r);
    tl.to('#t3sky', { opacity: 1, duration: 0.8 }, r + 0.2);
    tl.fromTo('#t3sun', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.6)' }, r + 0.4);
    // Krishna plays, the cows walk in, the gopas bow with folded hands
    tl.fromTo('#t3k', { y: 0 }, { y: -8, duration: 0.4, yoyo: true, repeat: Math.max(1, Math.floor((b - r) / 0.4)), ease: 'sine.inOut' }, r + 0.5);
    for (let i = 0; i < 5; i++) tl.fromTo(`#t3n${i}`, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 60 + i * 30, y: -160 - i * 10, duration: 1.4, ease: 'sine.out', repeat: 1, immediateRender: false }, r + 0.6 + i * 0.3);
    tl.to('#t3c0', { x: 0, duration: 1.2, ease: 'power1.out' }, r + 0.7);
    tl.to('#t3c1', { x: 0, duration: 1.2, ease: 'power1.out' }, r + 0.7);
    // bow twice, namo namah: the whole gopa dips and the head bends low
    GP.forEach((_, j) => { tl.to('#t3p' + j, { y: 14, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 1.2 + j * 0.1); tl.to('#t3pp' + j + '-head', { y: 40, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 1.2 + j * 0.1); });
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.3);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
