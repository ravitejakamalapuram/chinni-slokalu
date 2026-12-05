// Namo Brahmanya Devaya: one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Namo brahmanya devaya: we see an old sage squinting at his book in a dark hut by a tiny lamp, then Krishna appears, the room fills with light, golden letters rise from the pages and the sage smiles and folds his hands.
// 1 Go brahmana hitaya cha: we see a lost calf crying alone at the edge of the forest, far from its mother cow, then Krishna plays his flute, the calf runs back to its mother, hearts pop up, and the sage is handed a pot of milk.
// 2 Jagaddhitaya krishnaya: we see a dry, grey village with bare trees and cracked brown ground, then Krishna walks in, rain clouds come, the rain falls, everything turns green, flowers bloom and birds fly back.
// 3 Govindaya namo namah: we see the sage, two children and the cows waiting at dusk, then Govinda appears in a golden glow, smiles, and they all bow twice with folded hands.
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


  const SAGEF = (id, x, y, s, o = {}) => ST.SAGE(id, x, y, s, o);
  const KIDF = (id, x, y, s, o = {}) => ST.KID(id, x, y, s, o);
  const hut = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-70" y="-90" width="140" height="90" fill="#E8C07A" stroke="${O}" stroke-width="6"/><path d="M-95 -86 L0 -160 L95 -86Z" fill="#B5764A" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><rect x="-20" y="-60" width="40" height="60" fill="#7A4A26" stroke="${O}" stroke-width="5"/></g>`;
  const pop = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(3)', immediateRender: false }, t);

  // ---------- 0: the sage's dark room fills with light when Krishna comes ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#3A2A4A', '#5A4060')}
    <rect x="0" y="430" width="1000" height="110" fill="#8B5E34" stroke="${O}" stroke-width="6"/>
    <rect x="80" y="80" width="150" height="130" fill="#1B1B3A" stroke="${O}" stroke-width="6"/>${stars([[120, 120], [190, 160]], 6)}
    ${SAGEF('t0sg', 300, 200, 0.62)}
    <g transform="translate(520 400) scale(.95)"><g id="t0bk">${ST.book()}</g></g>
    ${ST.diya(650, 430, 0.9)}
    <g id="t0dark"><rect width="${W}" height="${H}" fill="#0B0820" opacity=".6"/></g>
    <g id="t0glow" opacity="0"><circle cx="520" cy="370" r="170" fill="#FFF3B0" opacity=".35"/></g>
    ${['ॐ', 'అ', 'ఆ', 'క'].map((t, i) => `<g id="t0l${i}" opacity="0">${tx(t, 400 + i * 80, 330 + (i % 2) * 30, 48, '#FFD23F', 6)}</g>`).join('')}
    <g id="t0k" opacity="0"><circle cx="830" cy="250" r="150" fill="#8FB8FF" opacity=".35"/>${KRISHNA('t0kk', 830, 135, 0.66)}</g>
    ${label('t0tx', 'జ్ఞానానికి దేవుడు')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0glow', '#t0k', '#t0tx', '#t0l0', '#t0l1', '#t0l2', '#t0l3'], { opacity: 0 }, a); tl.set('#t0dark', { opacity: 1 }, a);
    face(tl, 't0sg', 'sd', a);
    tl.fromTo('#t0sg-head', { y: 0 }, { y: 10, duration: 0.6, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.6)), ease: 'sine.inOut' }, a);
    // Krishna appears and the dark room fills with light
    tl.fromTo('#t0k', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.6)' }, r);
    tl.to('#t0dark', { opacity: 0, duration: 0.8 }, r + 0.2);
    tl.fromTo('#t0glow', { opacity: 0 }, { opacity: 1, duration: 0.6 }, r + 0.4);
    for (let i = 0; i < 4; i++) tl.fromTo(`#t0l${i}`, { opacity: 0, y: 40 }, { opacity: 1, y: -120 - i * 15, duration: 1.4, ease: 'sine.out', immediateRender: false }, r + 0.6 + i * 0.25);
    face(tl, 't0sg', 'sm', r + 0.6);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1);
  };

  // ---------- 1: the lost calf runs back to its mother when Krishna plays ----------
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#CFEFFF', '#BFE6C8')}${tree(70, 430, 0.6, '#2E7D32')}${tree(960, 420, 0.5, '#2E7D32')}${grass(440, '#7BC67E')}
    <path d="M330 450 Q480 330 640 450Z" fill="#5BAA4A" stroke="${O}" stroke-width="6"/>
    <g id="t1k">${KRISHNA('t1kk', 480, 225, 0.5, { flute: true })}</g>
    ${[0, 1, 2, 3].map(i => `<g id="t1n${i}" opacity="0">${P('', 590, 285, 0.8, SH.note)}</g>`).join('')}
    ${cow('t1m', 800, 500, 0.6, true)}
    <g id="t1c">${cow('t1cf', 160, 500, 0.38, false, 'sd')}</g>
    <g id="t1tear" opacity="0"><g transform="translate(215 465)">${SH.drop}</g></g>
    ${SAGEF('t1sg', 935, 290, 0.36, { hold: 'none' })}
    <g id="t1pot" opacity="0">${P('', 900, 400, 0.8, `<ellipse cx="0" cy="0" rx="34" ry="30" fill="#C2410C" stroke="${O}" stroke-width="5"/><rect x="-18" y="-40" width="36" height="14" rx="5" fill="#C2410C" stroke="${O}" stroke-width="5"/><ellipse cx="0" cy="-40" rx="16" ry="6" fill="#FFFFFF" stroke="${O}" stroke-width="3"/>`)}</g>
    ${[0, 1, 2].map(i => `<g id="t1h${i}" opacity="0">${P('', 640 + i * 50, 300 - (i % 2) * 40, 1.1, SH.heart)}</g>`).join('')}
    ${label('t1tx', 'ఆవులను కాపాడే స్వామి')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1tx', '#t1pot', '#t1h0', '#t1h1', '#t1h2'], { opacity: 0 }, a); tl.set('#t1c', { x: 0 }, a); [0, 1, 2, 3].forEach(i => tl.set('#t1n' + i, { opacity: 0 }, a));
    face(tl, 't1cf', 'sd', a);
    tl.fromTo('#t1tear', { opacity: 1, y: 0 }, { opacity: 0, y: 40, duration: 0.8, repeat: Math.max(1, Math.floor((r - a) / 0.8)), ease: 'none' }, a);
    tl.set('#t1tear', { opacity: 0 }, r);
    // Krishna plays the flute; the calf runs home to its mother
    for (let i = 0; i < 4; i++) tl.fromTo(`#t1n${i}`, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 40 + i * 30, y: -120, duration: 1.2, ease: 'sine.out', repeat: 1, immediateRender: false }, r + i * 0.25);
    tl.fromTo('#t1k', { y: 0 }, { y: -6, duration: 0.4, yoyo: true, repeat: Math.max(1, Math.floor((b - r) / 0.4)), ease: 'sine.inOut' }, r);
    face(tl, 't1cf', 'sm', r + 0.4);
    tl.to('#t1c', { x: 400, duration: 1.3, ease: 'power1.inOut' }, r + 0.4);
    tl.fromTo('#t1c', { y: 0 }, { y: -12, duration: 0.16, yoyo: true, repeat: 7, ease: 'sine.inOut', immediateRender: false }, r + 0.4);
    for (let i = 0; i < 3; i++) pop(tl, `#t1h${i}`, r + 1.7 + i * 0.15);
    tl.fromTo('#t1pot', { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, r + 2.1);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.2);
  };

  // ---------- 2: the dry grey village turns green where Krishna walks ----------
  const fl2 = [[120, 470], [260, 500], [400, 480], [610, 490], [760, 470], [900, 500]];
  const s2 = `<g id="sc2" opacity="0">${bg('q2d', '#C9B79C', '#E2D3B5')}<g id="t2sky" opacity="0">${bg('q2s', '#BFE3FF', '#E6F7FF')}</g>
    ${hut(170, 420)}${hut(840, 420)}
    <g id="t2dry">${tree(330, 430, 0.42, '#9C8565')}${tree(690, 430, 0.42, '#9C8565')}${grass(440, '#B08D5B')}<path d="M100 480 l30 20 l-10 25 M500 470 l-25 25 l15 30 M820 490 l30 15" stroke="${O}" stroke-width="4" fill="none"/></g>
    <g id="t2grn" opacity="0">${tree(330, 430, 0.42, '#3E8E41', '#FF8FB1')}${tree(690, 430, 0.42, '#3E8E41', '#FFD23F')}${grass(440, '#6CC070')}</g>
    ${fl2.map(([x, y], i) => `<g id="t2f${i}" opacity="0">${P('', x, y, 1.2, SH.marigold)}</g>`).join('')}
    <g id="t2cl" opacity="0">${cloud(250, 90, 1.1, '#9FB4D6')}${cloud(700, 70, 1.2, '#9FB4D6')}</g>
    <g id="t2rain" opacity="0">${rainLines('t2r', [...Array(18)].map((_, i) => 30 + i * 55))}</g>
    <g id="t2k">${KRISHNA('t2kk', 500, 270, 0.52)}</g>
    ${[0, 1, 2].map(i => `<g id="t2b${i}" opacity="0">${P('', 300 + i * 200, 150 + (i % 2) * 40, 1, ST.birdIn('#fff'))}</g>`).join('')}
    ${label('t2tx', 'లోకానికి మేలు చేసే కృష్ణుడు')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2sky', '#t2grn', '#t2cl', '#t2rain', '#t2tx'], { opacity: 0 }, a); tl.set('#t2dry', { opacity: 1 }, a);
    fl2.forEach((_, i) => tl.set('#t2f' + i, { opacity: 0 }, a)); [0, 1, 2].forEach(i => tl.set('#t2b' + i, { opacity: 0 }, a));
    // Krishna walks into the dry village
    tl.fromTo('#t2k', { x: -620 }, { x: 0, duration: Math.max(0.8, r - a), ease: 'power1.out' }, a);
    tl.fromTo('#t2kk-head', { y: 0 }, { y: -6, duration: 0.25, yoyo: true, repeat: Math.max(1, Math.floor((r - a) / 0.25)), ease: 'sine.inOut' }, a);
    // rain comes, the land turns green, flowers bloom, birds return
    tl.to('#t2cl', { opacity: 1, duration: 0.5 }, r);
    tl.to('#t2rain', { opacity: 1, duration: 0.2 }, r + 0.3); fall(tl, 't2r', 18, r + 0.3, r + 2.3); tl.to('#t2rain', { opacity: 0, duration: 0.4 }, r + 2.3);
    tl.to('#t2grn', { opacity: 1, duration: 1 }, r + 0.8); tl.to('#t2dry', { opacity: 0, duration: 1 }, r + 0.8);
    tl.to('#t2sky', { opacity: 1, duration: 0.8 }, r + 2.1); tl.to('#t2cl', { opacity: 0, duration: 0.6 }, r + 2.3);
    fl2.forEach((_, i) => pop(tl, '#t2f' + i, r + 1.4 + i * 0.12));
    [0, 1, 2].forEach(i => tl.fromTo('#t2b' + i, { opacity: 1, x: 700, y: -60 }, { x: 0, y: 0, duration: 1.2, ease: 'power1.out', immediateRender: false }, r + 2 + i * 0.2));
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.6);
  };

  // ---------- 3: Govinda appears and everyone bows ----------
  const GP = [[150, 'S'], [300, 'K', '#FF8C1A'], [700, 'K', '#9B5DE5']];
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#FFB38A', '#FFE3B5')}${grass(450, '#7BC67E')}
    <g id="t3glow" opacity="0"><circle cx="500" cy="260" r="210" fill="#FFF3B0" opacity=".6"/><circle cx="500" cy="260" r="130" fill="#FFFBE0" opacity=".7"/></g>
    <g id="t3k" opacity="0">${KRISHNA('t3kk', 500, 170, 0.6, { flute: true })}</g>
    ${GP.map(([x, k, c], j) => `<g id="t3p${j}">${k === 'S' ? SAGEF('t3pp' + j, x, 250, 0.4) : KIDF('t3pp' + j, x, 330, 0.32, { top: c })}</g>`).join('')}
    <g id="t3c0">${cow('t3cc0', 330, 520, 0.42)}</g><g id="t3c1">${cow('t3cc1', 860, 520, 0.5, true)}</g>
    ${[0, 1, 2, 3, 4].map(i => `<g id="t3s${i}" opacity="0">${P('', 380 + i * 60, 130 + (i % 2) * 50, 0.9, SH.petal)}</g>`).join('')}
    ${label('t3tx', 'గోవిందా! నమో నమః')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#t3glow', '#t3k', '#t3tx'], { opacity: 0 }, a);
    GP.forEach((_, j) => tl.set(['#t3p' + j, '#t3pp' + j + '-head'], { y: 0 }, a)); [0, 1, 2, 3, 4].forEach(i => tl.set('#t3s' + i, { opacity: 0 }, a));
    // Govinda appears in a golden glow
    tl.fromTo('#t3glow', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, r);
    tl.fromTo('#t3k', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.6)' }, r + 0.2);
    for (let i = 0; i < 5; i++) tl.fromTo(`#t3s${i}`, { opacity: 1, y: -120 }, { y: 300, rotation: 180, duration: 2, ease: 'none', immediateRender: false }, r + 0.6 + i * 0.2);
    // bow twice, namo namah
    GP.forEach((_, j) => { tl.to('#t3p' + j, { y: 14, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 1 + j * 0.1); tl.to('#t3pp' + j + '-head', { y: 40, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 1 + j * 0.1); });
    [0, 1].forEach(j => tl.to('#t3cc' + j, { rotation: 4, transformOrigin: '50% 100%', duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, r + 1.1));
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 1.2);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
