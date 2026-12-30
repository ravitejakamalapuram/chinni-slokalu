// Rama Skandam, a bedtime verse: one picture-story per line (1000x540 window). See sloka.json.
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

  const s0 = scene(0, ['#232A55', '#5A6298'], `${stars([[80, 60], [300, 40], [720, 90], [920, 50]], 9)}<rect x="760" y="120" width="190" height="210" rx="14" fill="#141A3A" stroke="${O}" stroke-width="10"/>${room()}
    <g id="r0sh"><g transform="translate(855 235)">${P('', 0, 0, 1.3, demonIn('#10132A'))}</g></g>
    ${bed}${KID('r0k', 470, 330, 0.5, { cloth: '#CDE7FF', top: '#4F7BFF' })}
    <g id="r0a" opacity="0">${glowC(150, 220, 120)}${RAMA('r0r', 150, 230, 0.66)}</g>
    <g id="r0b" opacity="0">${glowC(690, 225, 110)}${fig({ id: 'r0s', x: 690, y: 250, s: 0.55, skin: '#F6C04E', cloth: '#E63946', crown: 'mukut', hold: '' })}<path d="M752 160 V420" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M752 160 V420" stroke="${GD}" stroke-width="8" stroke-linecap="round"/><path d="M752 108 Q786 148 752 178 Q718 148 752 108Z" fill="#E8EEF5" stroke="${O}" stroke-width="6"/></g>
    <g id="r0c" opacity="0">${glowC(320, 190, 100)}${MONKEY('r0h', 320, 200, 0.52, '#D9662B', { hold: 'mace' })}</g>`);
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 0, a); reset(tl, ['#r0a', '#r0b', '#r0c'], a); face(tl, 'r0k', 'sd', a); tl.set('#r0sh', { opacity: 1, scale: 1 }, a);
    up(tl, '#r0a', a + 0.3); up(tl, '#r0b', a + 1.1); up(tl, '#r0c', r);
    tl.to('#r0sh', { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.9 }, r + 0.5); face(tl, 'r0k', 'op', r + 1);
  };
  const s1 = scene(1, ['#2A2F6A', '#7C8AD0'], `${stars([[90, 60], [500, 40], [930, 90]], 9)}${room()}${bed}${KID('r1k', 500, 330, 0.5, { cloth: '#CDE7FF', top: '#4F7BFF' })}
    <g id="r1g" opacity="0">${GARUDA('r1', 500, 150, 0.6)}</g>
    <g id="r1b" opacity="0">${fig({ id: 'r1h', x: 850, y: 235, s: 0.72, skin: '#E5AD7C', cloth: '#7C4DBE', crown: 'mukut', hold: 'mace', belly: true })}</g>
    <g id="r1t" opacity="0">${tx('గరుడుడు, భీముడు', 190, 90, 40, '#FFF4D6', 9)}</g>`);
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 1, a); reset(tl, ['#r1g', '#r1b', '#r1t'], a); face(tl, 'r1k', 'sm', a);
    tl.fromTo('#r1g', { opacity: 1, y: -220 }, { y: 0, duration: 0.9, immediateRender: false }, a + 0.3);
    for (const [w, d] of [['#r1wl', 16], ['#r1wr', -16]]) tl.fromTo(w, { rotation: -d }, { rotation: d, svgOrigin: '0 0', duration: 0.45, yoyo: true, repeat: Math.floor((b - a) / 0.45), immediateRender: false }, a);
    up(tl, '#r1b', r); face(tl, 'r1k', 'op', r + 0.4); up(tl, '#r1t', r + 0.7);
  };
  const s2 = scene(2, ['#232A55', '#5A6298'], `${moon(860, 100)}${stars([[80, 60], [300, 130], [620, 60]], 9)}${room()}${bed}${KID('r2k', 500, 330, 0.5, { cloth: '#CDE7FF', top: '#4F7BFF' })}
    <g id="r2t" opacity="0"><g transform="translate(225 165)">${thought(120, '')}</g>${RAMA('r2r', 180, 150, 0.3, { hold: '' })}${MONKEY('r2h', 275, 160, 0.3, '#D9662B')}</g>
    ${label('r2tx', 'రోజూ తలచుకో', 640, 90, 44)}`);
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 2, a); reset(tl, ['#r2t', '#r2tx'], a); face(tl, 'r2k', 'sm', a); folded(tl, 'r2k', a + 0.3);
    up(tl, '#r2t', a + 0.8); up(tl, '#r2tx', r);
  };
  const s3 = scene(3, ['#1B2048', '#3F4880'], `${moon(820, 110)}${stars([[80, 60], [230, 140], [420, 50], [620, 130], [940, 230]], 12)}${room()}${bed}
    ${KID('r3k', 500, 330, 0.5, { cloth: '#CDE7FF', top: '#4F7BFF' })}
    <g id="r3cl"><g transform="translate(200 150)">${P('', 0, 0, 1.1, `${cloudP('#6E6E80')}`)}${P('', 0, 0, 0.6, ghostIn)}</g></g>
    ${sparks('r3s', [[200, 150], [130, 100], [280, 110], [160, 220], [270, 210]])}
    ${label('r3tx', 'హాయిగా నిద్ర!', 480, 90, 48)}`);
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 3, a); reset(tl, ['#r3tx'], a); tl.set('#r3cl', { opacity: 1, scale: 1 }, a); face(tl, 'r3k', 'sm', a);
    tl.to('#r3cl', { scale: 1.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.5 }, r); pop(tl, 'r3s', 5, r + 0.2);
    tl.set('#r3k-eo', { opacity: 0 }, r + 0.6); tl.set('#r3k-ec', { opacity: 1 }, r + 0.6); up(tl, '#r3tx', r + 0.8);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
