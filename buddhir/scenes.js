// Buddhir Balam (Hanuman sloka): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 we see a child puzzled over a broken puzzle and a heavy bag, then the child thinks of Hanuman, a bulb glows, the pieces join and the bag is lifted high.
// 1 we see a child scared of a big dark shadow with germs around, then the light comes on, the shadow is only a coat on a hook, and the germs pop and the child jumps.
// 2 we see a sleepy yawning child and a silent microphone, then the child wakes up bright, speaks at the microphone and friends listen with hearts.
// 3 we see a child with closed eyes and folded hands, then Hanuman appears in a glow and blesses, and stars gather round the child.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
// GRAW is the hero drawing (template/characters/hanuman.svg), injected by build_bud.sh.
const SC = (() => {
  const { P, cloud, stars, tx, SH, fig, KID, RAMA, demonIn, germIn, mountain, heartP, diya, O, GD, RD } = ST;
  const W = 1000, H = 540;
  const bg = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const when = (a, m, b) => Math.min(Math.max(m, a + 0.9), b - 1.8);
  const rep = (d, p) => Math.max(1, Math.floor(d / p));
  const face = (tl, id, mood, t) => ['sm', 'sd', 'op'].forEach(k => tl.set(`#${id}-${k}`, { opacity: k === mood ? 1 : 0 }, t));
  const grass = (y, c) => `<path d="M-20 ${y} Q250 ${y - 24} 500 ${y} Q750 ${y + 20} 1020 ${y - 8} V560 H-20Z" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const label = (id, t, x = 500, y = 64, fs = 44) => `<g id="${id}" opacity="0">${tx(t, x, y, fs, '#FFF4D6', 9)}</g>`;
  const FUR = '#E0782F';
  // a standing Hanuman (posable arms, gada in his right hand); feet at y + 310 * s
  const HANU = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: FUR, cloth: RD, top: FUR, monkey: FUR, crown: 'crown', hold: 'mace' }, o));
  const MOM = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#E9B68A', cloth: '#2FA36B', drape: '#E63946', female: true, crown: 'none' }, o));
  const DAD = (id, x, y, s, o = {}) => fig(Object.assign({ id, x, y, s, skin: '#D9A06E', cloth: '#FFFFFF', top: '#3E6FD0', crown: 'kid' }, o));
  const CHILD = (id, x, y, s, o = {}) => KID(id, x, y, s, o);
  // the family house with its doorway; the haze (drishti) hangs over the door
  const house = (x, y, dark = false) => `<g transform="translate(${x} ${y})"><rect x="-120" y="-200" width="240" height="200" fill="#F2D29B" stroke="${O}" stroke-width="7"/><path d="M-150 -196 L0 -300 L150 -196Z" fill="#C0553A" stroke="${O}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="-46" y="-130" width="92" height="130" rx="8" fill="${dark ? '#3A2A40' : '#7A4A26'}" stroke="${O}" stroke-width="6"/><path d="M-60 -140 H60" stroke="#2FA36B" stroke-width="10"/>${[-48, -24, 0, 24, 48].map(k => `<path d="M${k} -136 l-7 14 h14Z" fill="#7BC67E" stroke="${O}" stroke-width="2"/>`).join('')}</g>`;
  const haze = (id, x, y, s = 1) => `<g id="${id}">${P('', x, y, s, [[-120, 0, 110, 46], [10, -30, 130, 54], [120, 10, 100, 40], [-30, 40, 140, 40]].map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#6F6A7A" opacity=".55"/>`).join(''))}</g>`;
  const sparks = (p, pts, s = 0.9) => pts.map(([x, y], i) => `<g id="${p}${i}" opacity="0">${P('', x, y, s, SH.spark)}</g>`).join('');
  const pop = (tl, p, n, t) => { for (let i = 0; i < n; i++) tl.fromTo(`#${p}${i}`, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1.2, rotation: 90, transformOrigin: '50% 50%', duration: 0.35, yoyo: true, repeat: 3, ease: 'back.out(3)', immediateRender: false }, t + i * 0.12); };
  const bob = (tl, sel, a, b, amp = 8, per = 0.45) => tl.fromTo(sel, { y: 0 }, { y: -amp, duration: per, yoyo: true, repeat: rep(b - a, per), ease: 'sine.inOut', immediateRender: false }, a);
  const folded = (tl, id, t) => { tl.to(`#${id}-aR`, { rotation: 55, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: -55, transformOrigin: '80% 5%', duration: 0.4 }, t); };
  const armsDown = (tl, id, t) => tl.set([`#${id}-aR`, `#${id}-aL`], { rotation: 0 }, t);
  const nazar = (id, x, y) => `<circle id="${id}" opacity="0" cx="${x}" cy="${y}" r="9" fill="#111"/>`;

  const show = (tl, sel, t, o = {}) => tl.fromTo(sel, { opacity: 0, scale: 0.3 }, Object.assign({ opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.45, ease: 'back.out(2)', immediateRender: false }, o), t);
  const piece = (id, x, y, c) => `<g id="${id}"><g transform="translate(${x} ${y})"><path d="M-40 -40 H-10 Q0 -64 10 -40 H40 V40 H-40Z" fill="${c}" stroke="${O}" stroke-width="6" stroke-linejoin="round"/></g></g>`;
  const floor = (c) => `<rect x="0" y="440" width="${W}" height="100" fill="${c}" stroke="${O}" stroke-width="6"/>`;
  const stand = (id, o) => `<g id="${id}w">${CHILD(id, 0, 0, 0.55, o)}</g>`;
  const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
  const arms = (tl, id, deg, t) => { tl.to(`#${id}-aR`, { rotation: -deg, transformOrigin: '20% 5%', duration: 0.4 }, t); tl.to(`#${id}-aL`, { rotation: deg, transformOrigin: '80% 5%', duration: 0.4 }, t); };

  // ---------- 0: wisdom and strength ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#FFE7B8', '#F6B96B')}${floor('#C98B4F')}
    ${at(330, 235, stand('u0k', { mood: 'sd' }))}
    ${piece('u0p1', 520, 380, '#4FB0E6')}${piece('u0p2', 680, 330, '#7CC26B')}${piece('u0p3', 620, 420, '#FF8FB1')}
    <g id="u0bag"><g transform="translate(170 400)"><rect x="-55" y="-60" width="110" height="100" rx="24" fill="#E63946" stroke="${O}" stroke-width="7"/><path d="M-30 -60 Q0 -100 30 -60" fill="none" stroke="${O}" stroke-width="10"/><rect x="-32" y="-18" width="64" height="40" rx="10" fill="#FFD23F" stroke="${O}" stroke-width="5"/></g></g>
    <g id="u0th" opacity="0">${at(610, 175, ST.thought(100, `<g transform="translate(0 -62)">${HANU('u0h', 0, 38, 0.27)}</g>`))}</g>
    <g id="u0bl" opacity="0">${at(330, 90, ST.bulb)}</g>${sparks('u0s', [[470, 260], [800, 300], [180, 200], [860, 420]])}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#u0th', '#u0bl'], { opacity: 0 }, a); face(tl, 'u0k', 'sd', a); arms(tl, 'u0k', 0, a);
    tl.set('#u0p1', { x: 0, y: 0, rotation: -25, transformOrigin: '50% 50%' }, a); tl.set('#u0p2', { x: 0, y: 0, rotation: 30, transformOrigin: '50% 50%' }, a);
    tl.set('#u0p3', { x: 0, y: 0, rotation: 15, transformOrigin: '50% 50%' }, a); tl.set('#u0bag', { y: 0 }, a);
    show(tl, '#u0th', a + 0.5);
    show(tl, '#u0bl', r);
    tl.to('#u0p1', { x: 100, y: 0, rotation: 0, duration: 0.6 }, r + 0.3); tl.to('#u0p2', { x: 20, y: 50, rotation: 0, duration: 0.6 }, r + 0.4); tl.to('#u0p3', { x: 160, y: -40, rotation: 0, duration: 0.6 }, r + 0.5);
    face(tl, 'u0k', 'sm', r + 0.4); arms(tl, 'u0k', 120, r + 0.9); tl.to('#u0bag', { y: -200, duration: 0.6, ease: 'back.out(2)' }, r + 0.9);
    pop(tl, 'u0s', 4, r + 1.0);
  };

  // ---------- 1: no fear, good health ----------
  const coat = `<path d="M-30 -90 H30 L90 -30 L60 0 L48 -16 V130 H-48 V-16 L-60 0 L-90 -30Z" fill="#3E6FD0" stroke="${O}" stroke-width="7" stroke-linejoin="round"/><path d="M0 -80 V130" stroke="${O}" stroke-width="5"/>`;
  const germ = (id, x, y) => `<g id="${id}">${at(x, y, `<g transform="scale(.8)">${germIn()}</g>`)}</g>`;
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#FFF1C9', '#BFE6FF')}${floor('#C98B4F')}
    <line x1="760" y1="60" x2="760" y2="150" stroke="${O}" stroke-width="12"/><g id="u1coat">${at(760, 240, coat)}</g>
    <g id="u1dark"><rect width="${W}" height="${H}" fill="#141233" opacity=".82"/><g id="u1sh">${at(760, 240, `<path d="M-130 190 L-90 -50 Q-70 -170 0 -170 Q70 -170 90 -50 L130 190Z" fill="#05030F"/><ellipse cx="-30" cy="-90" rx="13" ry="17" fill="#FFF36B"/><ellipse cx="30" cy="-90" rx="13" ry="17" fill="#FFF36B"/>`)}</g></g>
    ${at(330, 235, stand('u1k', { mood: 'sd' }))}
    ${germ('u1g0', 170, 200)}${germ('u1g1', 520, 180)}${germ('u1g2', 150, 390)}
    ${sparks('u1s', [[170, 200], [520, 180], [150, 390], [760, 130]], 1.4)}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#u1dark', '#u1g0', '#u1g1', '#u1g2'], { opacity: 1, scale: 1 }, a); face(tl, 'u1k', 'sd', a); arms(tl, 'u1k', 0, a); tl.set('#u1kw', { y: 0 }, a);
    tl.fromTo('#u1kw', { x: -5 }, { x: 5, duration: 0.08, yoyo: true, repeat: rep(r - a, 0.08), immediateRender: false }, a);
    tl.to('#u1dark', { opacity: 0, duration: 0.7 }, r); tl.set('#u1kw', { x: 0 }, r + 0.1); face(tl, 'u1k', 'sm', r + 0.6);
    ['#u1g0', '#u1g1', '#u1g2'].forEach((g, i) => tl.to(g, { opacity: 0, scale: 1.8, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.7 + i * 0.15));
    pop(tl, 'u1s', 4, r + 0.8); arms(tl, 'u1k', 120, r + 1.0);
    tl.to('#u1kw', { y: -60, duration: 0.3, yoyo: true, repeat: rep(b - r - 1.1, 0.3), ease: 'sine.out' }, r + 1.0);
  };

  // ---------- 2: alert mind, clear speech ----------
  const zz = (id) => `<g id="${id}">${tx('z z z', 420, 200, 60, '#FFFFFF', 8, 'Baloo 2')}</g>`;
  const friend = (id, x) => at(x, 270, CHILD(id, 0, 0, 0.45, { top: '#2FA36B', mood: 'sm' }));
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#FFD9A0', '#FF9F6B')}${floor('#A9713F')}
    <g id="u2night"><rect width="${W}" height="${H}" fill="#1B2450" opacity=".55"/></g>
    ${at(270, 235, stand('u2k', { mood: 'sd' }))}${zz('u2z')}
    <line x1="440" y1="330" x2="440" y2="440" stroke="${O}" stroke-width="14"/><circle cx="440" cy="305" r="34" fill="#8D99AE" stroke="${O}" stroke-width="7"/>
    <g id="u2fr" opacity="0">${friend('u2a', 700)}${friend('u2b', 860)}</g>
    ${[0, 1, 2].map(i => `<g id="u2w${i}" opacity="0"><path d="M${500 + i * 45} ${270 - i * 14} q30 35 0 ${70 + i * 28}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`).join('')}
    ${[0, 1].map(i => `<g id="u2h${i}" opacity="0">${at(700 + i * 160, 200, heartP(0.6))}</g>`).join('')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#u2night', '#u2z'], { opacity: 1 }, a); tl.set(['#u2fr', '#u2w0', '#u2w1', '#u2w2', '#u2h0', '#u2h1'], { opacity: 0 }, a);
    face(tl, 'u2k', 'sd', a); arms(tl, 'u2k', 0, a);
    tl.fromTo('#u2z', { y: 10 }, { y: -20, duration: 0.6, yoyo: true, repeat: rep(r - a, 0.6), immediateRender: false }, a);
    tl.to(['#u2night', '#u2z'], { opacity: 0, duration: 0.5 }, r); face(tl, 'u2k', 'op', r + 0.4); arms(tl, 'u2k', 60, r + 0.4);
    tl.to('#u2fr', { opacity: 1, duration: 0.4 }, r + 0.4);
    [0, 1, 2].forEach(i => tl.fromTo(`#u2w${i}`, { opacity: 0 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 5, immediateRender: false }, r + 0.6 + i * 0.15));
    show(tl, '#u2h0', r + 1.1); show(tl, '#u2h1', r + 1.3);
  };

  // ---------- 3: all of it comes by remembering Hanuman ----------
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#3C3F6E', '#E8A06B')}${floor('#6DAF6B')}
    <g id="u3g" opacity="0"><circle cx="680" cy="250" r="240" fill="#FFE08A" opacity=".35"/><circle cx="680" cy="250" r="160" fill="#FFF3B0" opacity=".55"/></g>
    <g id="u3h" opacity="0">${at(680, 0, HANU('u3hh', 0, 175, 0.85))}</g>
    ${at(270, 235, stand('u3k', { eyes: 'closed' }))}
    ${sparks('u3s', [[120, 200], [420, 180], [150, 360], [420, 350], [270, 110]], 1.3)}
    ${label('u3tx', 'జై హనుమాన్!', 270, 120)}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc3', { opacity: 1 }, a); tl.set(['#u3g', '#u3h', '#u3tx'], { opacity: 0 }, a); face(tl, 'u3k', 'sm', a); armsDown(tl, 'u3k', a);
    folded(tl, 'u3k', a + 0.2);
    show(tl, '#u3g', r, { duration: 0.7 }); tl.fromTo('#u3h', { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.6)', immediateRender: false }, r + 0.3);
    pop(tl, 'u3s', 5, r + 0.9); show(tl, '#u3tx', r + 1.2);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3];
  return { svg: s0 + s1 + s2 + s3, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
