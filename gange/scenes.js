// Gange cha Yamune: one picture-story per line, drawn in a 1000x540 window (#vis). The same child, the same brass pot
// of water and the same map of India are in every scene; rivers lit in a line stay lit in the next, and the pot fills up.
// 0 Gange cha Yamune chaiva: we see a child by a nearly empty pot and a map with no rivers, then the Ganga and Yamuna draw in as blue ribbons, two drops fly to the pot and its water rises.
// 1 Godavari Saraswati: we see the pot a quarter full, then the Godavari (across Telugu land) and the Saraswati draw in, their drops fly to the pot and it rises to half.
// 2 Narmade Sindhu Kaveri: we see the pot half full, then the Narmada, Sindhu and Kaveri draw in, three drops fly over and the pot is nearly full.
// 3 Jalesmin sannidhim kuru: we see all seven rivers on the map, then they all glow, the pot water sparkles (holy), and the child lifts the pot and pours it over the head, eyes closed and smiling.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
const SC = (() => {
  const { P, tx, KID, O, GD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.6);
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const floor = (y, c) => `<rect x="-10" y="${y}" width="${W + 20}" height="${H - y + 10}" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  // map of India in the box x 560..960, y 20..525
  const M = (nx, ny) => [Math.round(560 + nx * 400), Math.round(20 + ny * 505)];
  const pts = (arr) => arr.map(([x, y]) => M(x, y).join(' '));
  const india = [[.36, 0], [.47, .05], [.43, .15], [.55, .24], [.7, .29], [.86, .27], [1, .29], [.95, .42], [.86, .4], [.8, .46], [.74, .49], [.66, .6], [.56, .74], [.46, .92], [.42, 1], [.37, .9], [.31, .76], [.26, .6], [.21, .48], [.13, .44], [.02, .39], [.09, .33], [.15, .26], [.26, .16], [.3, .05]];
  const mapG = `<path d="M${pts(india).join(' L')}Z" fill="#B9E08A" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>`;
  const seaG = `<rect x="530" y="0" width="${W - 530}" height="${H}" fill="#9ED8F2"/>${[[600, 470], [900, 470], [930, 110]].map(([x, y]) => `<path d="M${x - 24} ${y} q12 -10 24 0 q12 10 24 0" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}`;
  // the seven rivers: path (map coords), label spot, end point the drop leaves from
  const RV = [
    { n: 'గంగ', d: [[.41, .17], [.5, .29], [.62, .35], [.76, .45]], l: [.7, .25] },
    { n: 'యమున', d: [[.35, .16], [.37, .27], [.47, .32]], l: [.25, .27] },
    { n: 'గోదావరి', d: [[.23, .5], [.38, .55], [.52, .64], [.62, .63]], l: [.52, .6] },
    { n: 'సరస్వతి', d: [[.31, .1], [.24, .2], [.16, .32]], l: [.36, .07], dash: true },
    { n: 'నర్మద', d: [[.42, .42], [.3, .43], [.16, .45]], l: [.2, .5] },
    { n: 'సింధు', d: [[.34, .02], [.2, .14], [.06, .36]], l: [.08, .2] },
    { n: 'కావేరి', d: [[.32, .79], [.41, .83], [.51, .8]], l: [.42, .88] },
  ];
  const curve = (d) => { const p = d.map(([x, y]) => M(x, y)); let s = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i]; s += ` Q${x0 + (x1 - x0) * 0.5 + (y1 - y0) * 0.2} ${y0 + (y1 - y0) * 0.5 - (x1 - x0) * 0.2} ${x1} ${y1}`; } return s; };
  const plen = (d) => { const p = d.map(([x, y]) => M(x, y)); let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return Math.ceil(L * 1.15) + 20; };
  const river = (k, pre, lit) => { const r = RV[k], L = plen(r.d), off = lit ? 0 : L; const [lx, ly] = M(...r.l);
    return `<g id="${pre}r${k}"><path d="${curve(r.d)}" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${off}" class="rvO"/><path d="${curve(r.d)}" fill="none" stroke="${r.dash ? '#BDEBFF' : '#2E86DE'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${off}" class="rvI"/></g>
      <g id="${pre}l${k}"${lit ? '' : ' opacity="0"'}>${tx(r.n, lx, ly, 32, '#FFFFFF', 7)}</g>`; };
  const end = (k) => M(...RV[k].d[RV[k].d.length - 1]);
  // the brass pot, cut away so the water level shows; level 0..1
  const POTX = 330, POTY = 440;
  const potShape = `M-70 -110 Q-120 -60 -110 -10 Q-100 40 0 46 Q100 40 110 -10 Q120 -60 70 -110Z`;
  const pot = (pre, lvl) => `<g transform="translate(${POTX} ${POTY - 46})"><defs><clipPath id="${pre}clip"><path d="${potShape}"/></clipPath></defs>
      <path d="${potShape}" fill="#FCE9B8"/>
      <g clip-path="url(#${pre}clip)"><g id="${pre}wat" transform="translate(0 ${Math.round(46 - lvl * 156)})"><rect x="-130" y="0" width="260" height="200" fill="#3FA7D6"/><path d="M-130 0 q22 -10 44 0 q22 10 44 0 q22 -10 44 0 q22 10 44 0 q22 -10 44 0 q22 10 44 0" fill="#7FD3F0" stroke="none"/></g></g>
      <path d="${potShape}" fill="none" stroke="#C98512" stroke-width="14"/><path d="${potShape}" fill="none" stroke="${O}" stroke-width="5"/>
      <rect x="-82" y="-126" width="164" height="22" rx="10" fill="${GD}" stroke="${O}" stroke-width="5"/></g>`;
  const levelY = (l) => Math.round(46 - l * 156);
  const drop = (id) => `<path id="${id}" opacity="0" d="M0 -22 Q-16 0 0 12 Q16 0 0 -22Z" fill="#4FB0E6" stroke="${O}" stroke-width="4"/>`;
  const sparkle = (x, y, id) => `<path id="${id}" opacity="0" d="M${x} ${y - 18} L${x + 5} ${y - 5} L${x + 18} ${y} L${x + 5} ${y + 5} L${x} ${y + 18} L${x - 5} ${y + 5} L${x - 18} ${y} L${x - 5} ${y - 5}Z" fill="#FFF36B" stroke="${O}" stroke-width="3"/>`;
  const room = (id) => `${bg(id, '#EAF8FF', '#CDEBFA')}${floor(440, '#7FB8C9')}${[...Array(8)].map((_, i) => `<line x1="${i * 70}" y1="440" x2="${i * 70 - 30}" y2="540" stroke="${O}" stroke-width="3" opacity=".3"/>`).join('')}${seaG}${mapG}`;
  const scene = (i, lit, lvl, extra = '') => `<g id="sc${i}" opacity="0">${room('g' + i)}
    ${RV.map((_, k) => river(k, 'n' + i, lit.includes(k))).join('')}
    <g id="n${i}kid">${KID('n' + i + 'k', 150, 270, 0.56)}</g>
    <g id="n${i}pot">${pot('n' + i, lvl)}</g>
    ${[0, 1, 2, 3, 4, 5, 6].map(k => drop(`n${i}d${k}`)).join('')}${extra}</g>`;
  // a line draws its rivers in, then each river sends a drop into the pot and the water rises
  const flow = (tl, i, ks, t, lv0, lv1, step) => {
    ks.forEach((k, j) => {
      const s = t + j * step;
      tl.to([`#n${i}r${k} .rvO`, `#n${i}r${k} .rvI`], { strokeDashoffset: 0, duration: step * 0.6, ease: 'power1.inOut' }, s);
      tl.fromTo(`#n${i}l${k}`, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(2)' }, s + step * 0.3);
      const [ex, ey] = end(k);
      tl.set(`#n${i}d${k}`, { x: ex, y: ey, opacity: 1 }, s + step * 0.6);
      tl.to(`#n${i}d${k}`, { x: POTX, duration: step * 0.5, ease: 'none' }, s + step * 0.6);
      tl.to(`#n${i}d${k}`, { keyframes: [{ y: Math.min(ey, 200) - 90, duration: step * 0.25, ease: 'power1.out' }, { y: POTY - 140, duration: step * 0.25, ease: 'power1.in' }] }, s + step * 0.6);
      tl.set(`#n${i}d${k}`, { opacity: 0 }, s + step * 1.1);
      const lv = lv0 + (lv1 - lv0) * (j + 1) / ks.length;
      tl.to(`#n${i}wat`, { y: levelY(lv), duration: 0.35, ease: 'back.out(2)' }, s + step * 1.1);
    });
  };
  const LIT = [[], [0, 1], [0, 1, 2, 3], [0, 1, 2, 3, 4, 5, 6]], LV = [0.08, 0.3, 0.55, 0.85];
  const sp = [[260, 300], [400, 290], [330, 250], [290, 340], [370, 345]];
  const s0 = scene(0, LIT[0], LV[0]), s1 = scene(1, LIT[1], LV[1]), s2 = scene(2, LIT[2], LV[2]);
  const s3 = scene(3, LIT[3], LV[3], `${sp.map(([x, y], j) => sparkle(x, y, 'n3s' + j)).join('')}
    <g id="n3glow" opacity="0"><path d="M${pts(india).join(' L')}Z" fill="#FFF36B" opacity=".35"/></g>
    <g id="n3pour" opacity="0"><g transform="translate(150 70) rotate(-35)"><path d="M-40 -30 Q-60 30 0 44 Q60 30 40 -30Z" fill="${GD}" stroke="${O}" stroke-width="5"/><rect x="-30" y="-44" width="60" height="16" rx="6" fill="${GD}" stroke="${O}" stroke-width="4"/></g>
      <g id="n3stream">${[-30, -10, 10, 30].map((dx, j) => `<path d="M${120 + dx * 0.4} 60 Q${130 + dx} 160 ${150 + dx * 2} ${250 + j * 6}" fill="none" stroke="#4FB0E6" stroke-width="9" stroke-linecap="round" opacity=".85"/>`).join('')}
      ${[[90, 330], [210, 330], [70, 400], [230, 410]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#7FD3F0" stroke="${O}" stroke-width="3" class="twk"/>`).join('')}</g></g>
    <g id="n3txt" opacity="0">${tx('పవిత్ర జలం!', 330, 215, 42, '#FFD23F', 7)}</g>`);
  const intro = (tl, i, a) => { tl.set('#sc' + i, { opacity: 1 }, a); tl.set(`#n${i}d0,#n${i}d1,#n${i}d2,#n${i}d3,#n${i}d4,#n${i}d5,#n${i}d6`.split(','), { opacity: 0 }, a); };
  const reset = (tl, i, a) => { RV.forEach((_, k) => { if (!LIT[i].includes(k)) { tl.set([`#n${i}r${k} .rvO`, `#n${i}r${k} .rvI`], { strokeDashoffset: plen(RV[k].d) }, a); tl.set(`#n${i}l${k}`, { opacity: 0 }, a); } }); tl.set(`#n${i}wat`, { y: levelY(LV[i]) }, a); };
  const lineAct = (i, ks) => (tl, a, m, b) => {
    const r = when(a, m, b), step = Math.max(0.6, Math.min(1.1, (b - r - 0.6) / ks.length));
    intro(tl, i, a); reset(tl, i, a); face(tl, `n${i}k`, 'op', a);
    flow(tl, i, ks, r, LV[i], LV[i + 1], step);
    face(tl, `n${i}k`, 'sm', r + step * ks.length);
  };
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    intro(tl, 3, a); reset(tl, 3, a); face(tl, 'n3k', 'op', a);
    tl.set(['#n3glow', '#n3pour', '#n3txt', '#n3s0', '#n3s1', '#n3s2', '#n3s3', '#n3s4'], { opacity: 0 }, a);
    tl.set('#n3pot', { opacity: 1, x: 0, y: 0 }, a);
    tl.set(['#n3k-eo'], { opacity: 1 }, a); tl.set(['#n3k-ec'], { opacity: 0 }, a);
    // all seven rivers glow and the pot water fills to the brim and sparkles: the rivers are in the water now
    tl.fromTo('#n3glow', { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 3 }, r);
    RV.forEach((_, k) => tl.fromTo(`#n3r${k} .rvI`, { stroke: k === 3 ? '#BDEBFF' : '#2E86DE' }, { stroke: '#FFF36B', duration: 0.3, yoyo: true, repeat: 3 }, r));
    tl.to('#n3wat', { y: levelY(1), duration: 0.5, ease: 'back.out(2)' }, r + 0.2);
    sp.forEach((_, j) => tl.fromTo('#n3s' + j, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1 }, r + 0.3 + j * 0.12));
    tl.fromTo('#n3txt', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)' }, r + 0.4);
    // the child lifts the pot and pours the holy water over the head
    const p = Math.min(r + 1.6, b - 1.2);
    tl.to('#n3txt', { opacity: 0, duration: 0.2 }, p - 0.2);
    tl.to('#n3pot', { opacity: 0, y: -120, x: -120, duration: 0.4 }, p);
    tl.fromTo('#n3pour', { opacity: 0 }, { opacity: 1, duration: 0.3 }, p + 0.2);
    tl.fromTo('#n3stream', { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0%', duration: 0.4 }, p + 0.3);
    face(tl, 'n3k', 'sm', p + 0.4);
    tl.set('#n3k-eo', { opacity: 0 }, p + 0.4); tl.set('#n3k-ec', { opacity: 1 }, p + 0.4);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [lineAct(0, [0, 1]), lineAct(1, [2, 3]), lineAct(2, [4, 5, 6]), a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
