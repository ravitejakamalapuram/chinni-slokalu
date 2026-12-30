// Kasturi Tilakam: one picture-story per line (1000x540 window). See sloka.json.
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

  const big = (p, extra = '') => `${KR(p, 500, 250, 1.25)}${feather(538, 90)}${extra}`;
  const pearl = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${O}" stroke-width="4"/>`;
  const s0 = scene(0, ['#2F8F7A', '#BDEBDD'], `${glowC(500, 220, 230)}${big('k0k')}
    <g id="k0t" opacity="0"><path d="M500 140 V178" stroke="#FFD23F" stroke-width="13" stroke-linecap="round"/><path d="M500 146 V174" stroke="${RD}" stroke-width="6" stroke-linecap="round"/></g>
    <g id="k0g" opacity="0">${glowC(500, 372, 44)}${P('', 500, 372, 1.1, gem('#E63946'))}</g>
    ${label('k0a', 'కస్తూరి బొట్టు', 180, 130, 40)}${label('k0b', 'కౌస్తుభ మణి', 820, 360, 40)}`);
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 0, a); reset(tl, ['#k0t', '#k0g', '#k0a', '#k0b'], a); face(tl, 'k0k', 'sm', a);
    show(tl, '#k0t', a + 0.6); up(tl, '#k0a', a + 0.9); grow(tl, '#k0g', r); up(tl, '#k0b', r + 0.4);
  };
  const s1 = scene(1, ['#6A5BC0', '#D9D2FF'], `${glowC(500, 220, 230)}${big('k1k')}
    <g id="k1p" opacity="0">${pearl(500, 215)}</g>
    <g id="k1f" opacity="0"><g transform="translate(360 440) rotate(-10)">${P('', 0, 0, 1.6, flute)}</g></g>
    <g id="k1b" opacity="0"><ellipse cx="635" cy="435" rx="34" ry="14" fill="none" stroke="${O}" stroke-width="18"/><ellipse cx="635" cy="435" rx="34" ry="14" fill="none" stroke="${GD}" stroke-width="9"/></g>
    ${label('k1a', 'ముత్యం', 190, 160, 44)}${label('k1c', 'మురళి', 160, 440, 44)}${label('k1d', 'కంకణం', 850, 440, 44)}`);
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b), q = a + (r - a) / 2; on(tl, 1, a); reset(tl, ['#k1p', '#k1f', '#k1b', '#k1a', '#k1c', '#k1d'], a); face(tl, 'k1k', 'sm', a);
    grow(tl, '#k1p', a + 0.5); up(tl, '#k1a', a + 0.7); grow(tl, '#k1f', q + 0.3); up(tl, '#k1c', q + 0.5); grow(tl, '#k1b', r + 0.4); up(tl, '#k1d', r + 0.6);
  };
  const s2 = scene(2, ['#FFB36B', '#FFF0D6'], `${glowC(500, 220, 230)}${big('k2k')}
    <g id="k2s" opacity="0" stroke="#FFF3C4" stroke-width="14" stroke-linecap="round" opacity=".9"><path d="M425 345 q30 14 56 6 M522 351 q28 8 54 -6 M430 400 q70 26 140 0"/></g>
    ${[...Array(13)].map((_, i) => { const t = i / 12; return `<g id="k2p${i}" opacity="0">${pearl(432 + 136 * t, 285 + Math.sin(t * Math.PI) * 100, 10)}</g>`; }).join('')}
    ${label('k2a', 'గంధం', 180, 200, 44)}${label('k2b', 'ముత్యాల హారం', 800, 140, 40)}`);
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 2, a); reset(tl, ['#k2s', '#k2a', '#k2b', ...[...Array(13)].map((_, i) => '#k2p' + i)], a); face(tl, 'k2k', 'sm', a);
    show(tl, '#k2s', a + 0.5); up(tl, '#k2a', a + 0.8); for (let i = 0; i < 13; i++) show(tl, '#k2p' + i, r + i * 0.08, 0.15); up(tl, '#k2b', r + 0.9);
  };
  const s3 = scene(3, ['#232A55', '#7C6AD0'], `${moon(880, 90)}${stars([[90, 60], [260, 110], [700, 60]], 10)}${ground('#4E9A3A', '#3A7A2C')}
    <g id="k3g" opacity="0">${glowC(500, 260, 170)}</g>${KR('k3k', 500, 265, 0.75)}${feather(521, 172)}<g transform="translate(470 310) rotate(-8)">${flute}</g>
    ${[[110, 330, '#E63946', '#FFC93C'], [270, 285, '#2FA36B', '#FF8FB1'], [730, 285, '#FF8C1A', '#7C4DBE'], [890, 330, '#E84C8B', '#4F7BFF']].map(([x, y, c, d], i) => `<g id="k3d${i}" opacity="0">${DEVI('k3v' + i, x, y, 0.48, c, d, { hold: '' })}</g>`).join('')}
    ${label('k3tx', 'గోపాలుడికి జయం!', 500, 80, 48)}`);
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b); on(tl, 3, a); reset(tl, ['#k3g', '#k3tx', '#k3d0', '#k3d1', '#k3d2', '#k3d3'], a); face(tl, 'k3k', 'sm', a);
    for (let i = 0; i < 4; i++) { up(tl, '#k3d' + i, a + 0.4 + i * 0.4); tl.to('#k3d' + i, { y: -24, duration: 0.3, yoyo: true, repeat: 3 }, r + i * 0.15); }
    show(tl, '#k3g', r); face(tl, 'k3k', 'op', r); up(tl, '#k3tx', r + 0.4);
  };
  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
