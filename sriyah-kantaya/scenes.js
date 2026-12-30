// Sriyah Kantaya: one picture-story per line (1000x540 window). See sloka.json.
const SC = (() => {
  const { P, stars, tx, SH, KID, VEN, fig, tree, O, GD, RD, RAMA, MONKEY, LAKSHMI, DEVI, gem, diya, lotus, chest, demonIn, ghostIn, cloud, thought } = ST;
  const cloudP = (c) => cloud(0, 0, 1, c);
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const ground = (c = '#7CB342', c2 = '#5E9A2E') => `<path d="M-20 466 Q250 446 500 466 Q750 486 1020 458 V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/><path d="M-20 510 Q400 490 1020 506 V560 H-20Z" fill="${c2}"/>`;
  const reset = (tl, ids, a) => tl.set(ids, { opacity: 0 }, a);
  // a Bilva leaf: three leaflets on one stalk. `${id}c0..2` are the coloured (glowing) copies, `${id}n0..2` the numbers.
  const LEAF = 'M0 0 Q-38 -46 -24 -104 Q-10 -142 0 -150 Q10 -142 24 -104 Q38 -46 0 0Z';
  const ROT = [-72, 0, 72], GUNA = ['#FFFFFF', '#FF5A5F', '#4F7BFF'];
  const bilva = (id, num = false) => `<g id="${id}"><path d="M0 0 V70" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M0 0 V70" stroke="#5E8C2E" stroke-width="7" stroke-linecap="round"/>
    ${ROT.map((r, k) => `<g transform="rotate(${r})"><path d="${LEAF}" fill="#4E9A3A" stroke="${O}" stroke-width="6"/><path d="M0 -8 V-130" stroke="#8FD46A" stroke-width="4" stroke-linecap="round"/>
      <g id="${id}c${k}" opacity="0"><path d="${LEAF}" fill="${GUNA[k]}" opacity=".85" stroke="${O}" stroke-width="6"/><path d="${LEAF}" fill="none" stroke="#FFF3B0" stroke-width="16" opacity=".6" transform="scale(1.12)"/></g></g>`).join('')}
    ${num ? ROT.map((r, k) => { const t = r * Math.PI / 180, x = Math.sin(t) * 185, y = -Math.cos(t) * 175 + 10; return `<g id="${id}n${k}" opacity="0">${tx(String(k + 1), x, y + 22, 66, '#FFF4D6', 10)}</g>`; }).join('') : ''}</g>`;
  const show = (tl, sel, t, d = 0.5) => tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: d, immediateRender: false }, t);
  const up = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, t);
  const grow = (tl, sel, t) => tl.fromTo(sel, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(2)', immediateRender: false }, t);
  const cheer = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: -140, transformOrigin: '20% 5%', duration: 0.3 }, t); tl.to(`#${id}-aL`, { rotation: 140, transformOrigin: '80% 5%', duration: 0.3 }, t); face(tl, id, 'op', t); };
  const glowC = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B0" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="#FFE27A" opacity=".55"/>`;

  const KR = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#4A7BD8', cloth: '#FFC93C', crown: 'mukut' }, o));
  const feather = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q4 -34 18 -56" stroke="#1F6B4A" stroke-width="7" fill="none"/><ellipse cx="22" cy="-64" rx="17" ry="24" fill="#1FA67A" stroke="${O}" stroke-width="4" transform="rotate(30 22 -64)"/><circle cx="22" cy="-64" r="8" fill="#2E86DE"/></g>`;
  const flute = `<g><rect x="-10" y="-9" width="190" height="18" rx="9" fill="#C47A3A" stroke="${O}" stroke-width="5"/>${[60, 90, 120, 150].map(x => `<circle cx="${x}" cy="0" r="4" fill="${O}"/>`).join('')}</g>`;
  const calf = (c = '#FFF6E8') => `<g stroke="${O}" stroke-width="5"><path d="M-44 20 V62 M-20 24 V62 M20 24 V62 M44 20 V62" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="66" ry="40" fill="${c}"/><ellipse cx="-22" cy="-6" rx="18" ry="14" fill="#B9733F" stroke="none"/><path d="M-64 -6 q-26 8 -20 34" fill="none"/><circle cx="62" cy="-30" r="32" fill="${c}"/><ellipse cx="76" cy="-18" rx="20" ry="14" fill="#F4A9B8"/><path d="M40 -52 l-12 -18 M70 -60 l6 -20" stroke-linecap="round" stroke-width="8"/><circle cx="62" cy="-38" r="6" fill="${O}" stroke="none"/></g>`;
  // Adisesha: coils to rest on and a fan of hoods
  const hoods = (x, y, s) => P('', x, y, s, [-2, -1, 0, 1, 2].map(k => `<g transform="rotate(${k * 26} 0 90)"><path d="M0 90 Q-46 20 -30 -46 Q0 -86 30 -46 Q46 20 0 90Z" fill="#8FB86A" stroke="${O}" stroke-width="6"/><circle cx="-11" cy="-40" r="6" fill="${O}"/><circle cx="11" cy="-40" r="6" fill="${O}"/><path d="M0 -20 v18 l-7 10 m7 -10 l7 10" stroke="${RD}" stroke-width="4" fill="none"/></g>`).join(''));
  const coils = (x, y) => `<g fill="#8FB86A" stroke="${O}" stroke-width="7"><ellipse cx="${x}" cy="${y}" rx="260" ry="44"/><ellipse cx="${x}" cy="${y - 46}" rx="210" ry="38" fill="#A6CC7E"/></g>`;

  // Garuda: a great golden eagle with a little crown, wings in their own groups so they can flap
  const wing = (side) => `<path d="M0 0 Q${side * 120} -150 ${side * 300} -110 Q${side * 250} -70 ${side * 280} -40 Q${side * 200} -30 ${side * 230} 10 Q${side * 140} 10 ${side * 150} 50 Q${side * 70} 40 0 40Z" fill="#F2A33A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M${side * 60} 10 Q${side * 150} -60 ${side * 250} -80" stroke="${RD}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const GARUDA = (p, x, y, s) => P('', x, y, s, `<g id="${p}wl">${wing(-1)}</g><g id="${p}wr">${wing(1)}</g>
    <ellipse cx="0" cy="40" rx="60" ry="90" fill="${RD}" stroke="${O}" stroke-width="7"/><path d="M-40 110 L-60 160 M0 120 L0 170 M40 110 L60 160" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="0" cy="-50" r="56" fill="#FFF6E0" stroke="${O}" stroke-width="7"/><path d="M-34 -96 L34 -96 L28 -126 L12 -112 L0 -138 L-12 -112 L-28 -126Z" fill="${GD}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-20" cy="-58" r="8" fill="${O}"/><circle cx="20" cy="-58" r="8" fill="${O}"/><path d="M-18 -34 Q0 -44 18 -34 Q10 6 0 14 Q-10 6 -18 -34Z" fill="#FF9F1C" stroke="${O}" stroke-width="5"/>`);

  const scene = (i, bgc, inner) => `<g id="sc${i}" opacity="0">${bg('q' + i, ...bgc)}${inner}</g>`;
  const on = (tl, i, a) => tl.set('#sc' + i, { opacity: 1 }, a);
  const room = () => `<path d="M-20 462 H1020 V560 H-20Z" fill="#A9774E" stroke="${O}" stroke-width="6"/>`;
  const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="46" fill="#FFF3C4" stroke="${O}" stroke-width="5"/><circle cx="${x + 20}" cy="${y - 10}" r="38" fill="#232A55"/>`;
  const bed = `<g stroke="${O}" stroke-width="6"><rect x="300" y="420" width="420" height="50" rx="16" fill="#E8776A"/><rect x="290" y="340" width="34" height="140" rx="10" fill="#8B5A2B"/><rect x="330" y="386" width="100" height="40" rx="20" fill="#fff"/><path d="M318 470 V500 M700 470 V500" stroke-width="14"/></g>`;

  const s0 = scene(0, ['#FFD9E8', '#FFF3DC'], `<g id="y0g">${glowC(660, 230, 190)}</g>${room()}${VEN('y0v', 660, 225, 0.75)}
    ${P('', 250, 440, 1.3, '')}${lotus(250, 440, 1.3)}<g id="y0l">${LAKSHMI('y0d', 250, 280, 0.58)}</g>
    <g id="y0h" opacity="0">${P('', 660, 285, 1.3, SH.heart)}</g>`);
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 0, a); reset(tl, ['#y0h'], a); face(tl, 'y0v', 'sm', a);
    tl.fromTo('#y0l', { x: 0, y: 0, opacity: 1 }, { x: 320, y: 20, duration: Math.max(1, r - a), immediateRender: false }, a + 0.3);
    tl.to('#y0l', { opacity: 0, duration: 0.3 }, r + 0.4); grow(tl, '#y0h', r + 0.4); face(tl, 'y0v', 'op', r + 0.5);
  };
  const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="${GD}" stroke="${O}" stroke-width="4"/>`;
  const s1 = scene(1, ['#FFD9A0', '#FFF3DC'], `${ground('#C9A06A', '#A9804E')}${P('', 210, 400, 1.6, chest)}
    ${[...Array(9)].map((_, i) => `<g id="y1c${i}" opacity="0">${coin(0, 0)}</g>`).join('')}
    ${KID('y1a', 640, 300, 0.6, { cloth: '#C9B79C', top: '#8C7A62' })}${KID('y1b', 820, 300, 0.55, { cloth: '#C9B79C', top: '#9C8A72' })}
    <path d="M690 450 H770 Q760 500 730 500 Q700 500 690 450Z" fill="#B9733F" stroke="${O}" stroke-width="6"/>
    <g id="y1f" opacity="0">${[0, 1, 2, 3, 4].map(k => coin(702 + k * 15, 446 - (k % 2) * 14)).join('')}</g>
    ${label('y1tx', 'అడిగినవారికి పెన్నిధి', 500, 90, 44)}`);
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 1, a); reset(tl, ['#y1f', '#y1tx'], a); face(tl, 'y1a', 'sd', a); face(tl, 'y1b', 'sd', a);
    for (let i = 0; i < 9; i++) tl.fromTo(`#y1c${i}`, { opacity: 1, x: 230, y: 340 }, { keyframes: [{ x: 470 + i * 8, y: 180 }, { x: 710 + (i % 4) * 16, y: 450 }], opacity: 1, duration: 1.1, immediateRender: false }, a + 0.5 + i * 0.18);
    show(tl, '#y1f', r + 0.4); face(tl, 'y1a', 'op', r + 0.5); face(tl, 'y1b', 'op', r + 0.6); up(tl, '#y1tx', r + 0.8);
  };
  const temple = `<g stroke="${O}" stroke-width="6" fill="${GD}"><rect x="420" y="210" width="160" height="90"/><path d="M436 210 L456 160 H544 L564 210Z M462 160 L476 122 H524 L538 160Z"/><ellipse cx="500" cy="110" rx="24" ry="16"/><rect x="478" y="244" width="44" height="56" fill="#7A2E0B"/></g>`;
  const hill = (x, y, w, h, c) => `<path d="M${x - w} 560 V${y + h} Q${x} ${y - h} ${x + w} ${y + h} V560Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const s2 = scene(2, ['#8FD3F5', '#E4F6FF'], `${hill(100, 300, 170, 70, '#7CA66A')}${hill(900, 300, 170, 70, '#7CA66A')}${hill(280, 340, 180, 60, '#6B9A55')}${hill(720, 340, 180, 60, '#6B9A55')}${hill(500, 320, 230, 20, '#8FB86A')}<g id="y2t">${temple}</g>${hill(90, 440, 200, 40, '#5E9A2E')}${hill(910, 440, 200, 40, '#5E9A2E')}${hill(500, 460, 260, 30, '#6FAE3A')}
    ${[[250, 280], [520, 190], [760, 300]].map(([x, y], i) => `<g id="y2m${i}">${P('', x, y, 1.5, cloudP('#fff'))}</g>`).join('')}
    ${label('y2tx', 'ఏడు కొండలు', 170, 90, 48)}`);
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 2, a); reset(tl, ['#y2tx'], a);
    [0, 1, 2].forEach(i => tl.fromTo(`#y2m${i}`, { x: 0, opacity: 1 }, { x: i === 0 ? -330 : 330, opacity: 0, duration: 1.6, immediateRender: false }, a + 0.6 + i * 0.3));
    up(tl, '#y2tx', r);
  };
  const s3 = scene(3, ['#3A1A4A', '#B9582E'], `<g id="y3g" opacity="0">${glowC(500, 210, 220)}</g>${room()}${VEN('y3v', 500, 215, 0.78)}${KID('y3a', 170, 300, 0.55, { cloth: '#FFF1C1', top: '#FF8C1A' })}${KID('y3b', 830, 300, 0.55, { cloth: '#FFD6E8', top: '#E84C8B' })}
    ${[80, 280, 370, 630, 720, 920].map((x, i) => `<g id="y3d${i}" opacity="0">${diya(x, 500, 0.8)}</g>`).join('')}
    ${label('y3tx', 'మంగళం!', 180, 100, 56)}`);
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 3, a); reset(tl, ['#y3g', '#y3tx'], a); folded(tl, 'y3a', a + 0.2); folded(tl, 'y3b', a + 0.2);
    for (let i = 0; i < 6; i++) show(tl, '#y3d' + i, a + 0.5 + i * 0.3, 0.2);
    show(tl, '#y3g', r); up(tl, '#y3tx', r + 0.5);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
