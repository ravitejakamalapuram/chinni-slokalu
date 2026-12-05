// Om Namo Hanumate Rudravataraya (Hanuman protection mantra): one picture-story per line, drawn in a 1000x540 window (#vis).
// 0 Om namo Hanumate Rudravataraya: we see a worried child at the door of a house with a grey haze (drishti) hanging over it, then Shiva's blue glow and trident shine in the sky and Hanuman rises out of that glow, and the child folds hands and smiles.
// 1 Sarva shatru samharanaya: we see three dark shadow monsters creeping toward the house while the child hides behind the door, then Hanuman leaps in, swings his gada, the monsters fly off and burst into sparkles, and the child cheers.
// 2 Sarva roga haraya: we see the child lying in bed, sad, with green germs floating round, then Hanuman flies in with the Sanjeevani mountain, a glowing leaf floats to the child, the germs pop and the child jumps up happy.
// 3 Sarva vashikaranaya: we see Hanuman standing alone while a mother, a father, a child and a cow stand far off looking away, then red hearts float from Hanuman to each of them, they turn, smile and come close round him.
// 4 Ramadutaya swaha: we see Hanuman by the dark door with the grey haze and an unlit lamp, then he opens his chest and Rama shines inside, the lamp lights, the haze melts away and a black dishti dot appears on the child's cheek.
// SC.act[i](tl, a, m, b): a = scene start, m = the "meaning" moment (the change happens here), b = scene end.
// GRAW is the hero drawing (template/characters/hanuman.svg), injected by build_hnm.sh.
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

  // ---------- 0: Shiva's glow, and Hanuman rises out of it ----------
  const s0 = `<g id="sc0" opacity="0">${bg('q0', '#3C3F6E', '#8C7BB0')}${stars([[90, 60], [260, 40], [930, 70]], 8)}
    ${grass(470, '#6DAF6B')}${house(220, 470)}${haze('t0hz', 220, 330, 1)}
    ${CHILD('t0k', 420, 290, 0.48, { mood: 'sd' })}
    <g id="t0sg" opacity="0"><circle cx="740" cy="250" r="230" fill="#7FC8FF" opacity=".35"/><circle cx="740" cy="250" r="150" fill="#BFE6FF" opacity=".5"/>
      <g transform="translate(740 70) scale(.7)"><line x1="0" y1="0" x2="0" y2="200" stroke="#E3F2FF" stroke-width="14" stroke-linecap="round"/><path d="M-50 10 Q-50 60 0 60 Q50 60 50 10 M0 60 V-30" fill="none" stroke="#E3F2FF" stroke-width="14" stroke-linecap="round"/></g></g>
    <g id="t0h" opacity="0"><g transform="translate(740 0)">${HANU('t0hh', 0, 175, 0.85)}</g></g>
    ${sparks('t0s', [[650, 140], [840, 150], [620, 330], [860, 340]])}
    ${label('t0tx', 'శివుని రూపం హనుమంతుడు')}</g>`;
  const a0 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc0', { opacity: 1 }, a); tl.set(['#t0sg', '#t0h', '#t0tx'], { opacity: 0 }, a); tl.set('#t0hz', { opacity: 1 }, a);
    face(tl, 't0k', 'sd', a); armsDown(tl, 't0k', a);
    tl.fromTo('#t0hz', { x: -10 }, { x: 10, duration: 0.9, yoyo: true, repeat: rep(r - a, 0.9), ease: 'sine.inOut', immediateRender: false }, a);
    // Shiva's blue glow and trident shine, then Hanuman rises out of the glow
    tl.fromTo('#t0sg', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(2)', immediateRender: false }, r);
    tl.fromTo('#t0h', { opacity: 0, y: 160 }, { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.6)', immediateRender: false }, r + 0.5);
    pop(tl, 't0s', 4, r + 0.9);
    tl.to('#t0hz', { opacity: 0.35, duration: 0.8 }, r + 1);
    face(tl, 't0k', 'sm', r + 1.1); folded(tl, 't0k', r + 1.1);
    tl.fromTo('#t0tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 1: shadow monsters swept away by the gada ----------
  const s1 = `<g id="sc1" opacity="0">${bg('q1', '#2A2346', '#5B4A7A')}${grass(470, '#557A4F')}${house(160, 470, true)}
    ${CHILD('t1k', 160, 316, 0.4, { mood: 'sd' })}
    ${[0, 1, 2].map(i => `<g id="t1d${i}"><g transform="translate(${620 + i * 130} ${360 - (i % 2) * 70})"><g opacity=".9">${P('', 0, 0, 1.1 - i * 0.12, demonIn('#3B2E55'))}</g></g></g>`).join('')}
    <g id="t1h" opacity="0"><g transform="translate(440 0)">${HANU('t1hh', 0, 150, 0.9, { flip: true })}</g></g>
    <g id="t1arc" opacity="0"><path d="M500 120 Q700 60 860 260" fill="none" stroke="#FFF3B0" stroke-width="18" stroke-linecap="round" opacity=".8"/></g>
    ${sparks('t1s', [[700, 300], [820, 250], [900, 360], [760, 200], [640, 230]], 1)}
    ${label('t1tx', 'చెడు అంతా పరార్!')}</g>`;
  const a1 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc1', { opacity: 1 }, a); tl.set(['#t1h', '#t1arc', '#t1tx'], { opacity: 0 }, a);
    face(tl, 't1k', 'sd', a); armsDown(tl, 't1k', a); tl.set('#t1hh-aR', { rotation: 0 }, a);
    for (let i = 0; i < 3; i++) {
      tl.set(`#t1d${i}`, { x: 0, y: 0, opacity: 1, rotation: 0 }, a);
      // they creep toward the house
      tl.to(`#t1d${i}`, { x: -120 - i * 30, duration: Math.max(0.5, r - a), ease: 'none' }, a);
    }
    // Hanuman leaps in and swings the gada: the monsters fly off and burst
    tl.fromTo('#t1h', { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, r);
    tl.to('#t1hh-aR', { rotation: -110, transformOrigin: '10% 5%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.in' }, r + 0.5);
    tl.fromTo('#t1arc', { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 1, immediateRender: false }, r + 0.6);
    for (let i = 0; i < 3; i++) tl.to(`#t1d${i}`, { x: 500, y: -420, rotation: 200 + i * 40, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'power2.in' }, r + 0.7 + i * 0.08);
    pop(tl, 't1s', 5, r + 1);
    face(tl, 't1k', 'sm', r + 1.2);
    tl.to('#t1k', { y: -24, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.out' }, r + 1.3);
    tl.fromTo('#t1tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.2);
  };

  // ---------- 2: the Sanjeevani leaf makes the child well ----------
  const bed = `<rect x="-170" y="-40" width="340" height="60" rx="14" fill="#C99A5B" stroke="${O}" stroke-width="6"/><rect x="-150" y="-74" width="110" height="40" rx="16" fill="#FFFFFF" stroke="${O}" stroke-width="5"/><rect x="-60" y="-66" width="220" height="40" rx="14" fill="#7FB3E8" stroke="${O}" stroke-width="5"/><rect x="-170" y="20" width="22" height="50" fill="#8B5E34" stroke="${O}" stroke-width="5"/><rect x="148" y="20" width="22" height="50" fill="#8B5E34" stroke="${O}" stroke-width="5"/>`;
  const leaf = `<path d="M0 30 Q-40 -10 0 -50 Q40 -10 0 30Z" fill="#46C46A" stroke="${O}" stroke-width="5"/><path d="M0 26 V-40" stroke="#1E7A3A" stroke-width="4"/>`;
  const s2 = `<g id="sc2" opacity="0">${bg('q2', '#FFE9C7', '#F6C98E')}<rect x="0" y="420" width="${W}" height="120" fill="#D9A066" stroke="${O}" stroke-width="6"/>
    <rect x="80" y="80" width="140" height="120" fill="#BFE6FF" stroke="${O}" stroke-width="6"/><path d="M150 80 V200 M80 140 H220" stroke="${O}" stroke-width="5"/>
    <g transform="translate(330 430)">${bed}</g>
    <g id="t2lie"><g transform="translate(265 360) rotate(-90)"><g transform="scale(.42)"><g transform="translate(0 -150)">${CHILD('t2k', 0, 0, 1, { mood: 'sd' }).replace(/^<g transform="translate\(0 0\) scale\(1 1\)">/, '<g>')}</g></g></g></g>
    <g id="t2up" opacity="0">${CHILD('t2u', 330, 150, 0.5)}</g>
    ${[[380, 250], [470, 300], [250, 220], [430, 180]].map(([x, y], i) => `<g id="t2g${i}">${P('', x, y, 0.55, germIn('#7BC043'))}</g>`).join('')}
    <g id="t2h" opacity="0"><g transform="translate(780 0)">${HANU('t2hh', 40, 190, 0.66, { flip: true })}<g transform="translate(-150 250) scale(.5)">${mountain.replace('id="mtn"', 'id="t2mtn"')}</g></g></g>
    <g id="t2lf" opacity="0"><g transform="translate(700 200)"><g id="t2lfi"><circle r="44" fill="#E6FFB3" opacity=".6"/>${leaf}</g></g></g>
    ${sparks('t2s', [[330, 250], [420, 220], [250, 300], [460, 330]])}
    ${label('t2tx', 'జబ్బులన్నీ మాయం!')}</g>`;
  const a2 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc2', { opacity: 1 }, a); tl.set(['#t2h', '#t2lf', '#t2up', '#t2tx'], { opacity: 0 }, a); tl.set('#t2lie', { opacity: 1 }, a);
    tl.set('#t2lf', { x: 0, y: 0 }, a); face(tl, 't2k', 'sd', a);
    for (let i = 0; i < 4; i++) { tl.set(`#t2g${i}`, { opacity: 1, scale: 1 }, a); tl.fromTo(`#t2g${i}`, { rotation: 0 }, { rotation: 360, transformOrigin: '50% 50%', duration: 3, repeat: rep(r + 1.5 - a, 3), ease: 'none', immediateRender: false }, a); }
    // Hanuman flies in with the mountain; a glowing leaf floats to the child
    tl.fromTo('#t2h', { opacity: 1, x: 400, y: -200 }, { x: 0, y: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, r - 0.2);
    tl.fromTo('#t2lf', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, r + 0.6);
    tl.to('#t2lf', { x: -380, y: 80, duration: 0.8, ease: 'sine.inOut' }, r + 0.8);
    tl.fromTo('#t2lfi', { rotation: -20 }, { rotation: 20, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 3, immediateRender: false }, r + 0.8);
    for (let i = 0; i < 4; i++) tl.to(`#t2g${i}`, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.in(2)' }, r + 1.5 + i * 0.1);
    pop(tl, 't2s', 4, r + 1.6);
    tl.to('#t2lf', { opacity: 0, duration: 0.3 }, r + 1.7);
    // the child jumps up out of bed, happy
    tl.set('#t2lie', { opacity: 0 }, r + 1.8); tl.set('#t2up', { opacity: 1 }, r + 1.8);
    tl.fromTo('#t2up', { y: 60 }, { y: -30, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, r + 1.8);
    tl.fromTo('#t2tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.9);
  };

  // ---------- 3: hearts from Hanuman win everyone over ----------
  const cow = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}"><g id="${id}-flip">
    ${[-80, -40, 50, 85].map(lx => `<rect x="${lx - 10}" y="-60" width="22" height="60" rx="8" fill="#FFFFFF" stroke="${O}" stroke-width="5"/>`).join('')}
    <ellipse cx="0" cy="-90" rx="115" ry="58" fill="#FFFFFF" stroke="${O}" stroke-width="6"/><ellipse cx="-40" cy="-100" rx="26" ry="18" fill="#B5764A"/>
    <path d="M118 -160 Q104 -190 92 -186 M150 -160 Q164 -190 176 -186" stroke="#E8D8B0" stroke-width="10" stroke-linecap="round" fill="none"/>
    <ellipse cx="134" cy="-130" rx="44" ry="40" fill="#FFFFFF" stroke="${O}" stroke-width="6"/><ellipse cx="146" cy="-104" rx="34" ry="20" fill="#FFC1C1" stroke="${O}" stroke-width="4"/>
    <circle cx="120" cy="-140" r="6" fill="${O}"/><circle cx="152" cy="-140" r="6" fill="${O}"/><path d="M134 -100 Q146 -92 158 -100" stroke="${O}" stroke-width="4" fill="none"/></g></g></g>`;
  const PPL = [['t3m', 120, (id) => MOM(id, 0, 200, 0.42, { mood: 'sd' })], ['t3f', 250, (id) => DAD(id, 0, 190, 0.44, { mood: 'sd' })], ['t3c', 800, (id) => CHILD(id, 0, 268, 0.36, { mood: 'sd' })]];
  const s3 = `<g id="sc3" opacity="0">${bg('q3', '#BFE6FF', '#FFF1C9')}${cloud(150, 80, 0.9)}${cloud(850, 70, 1)}${grass(470, '#7BC67E')}
    ${PPL.map(([id, x, f]) => `<g id="${id}w"><g transform="translate(${x} 0)"><g id="${id}t" transform="scale(-1 1)">${f(id)}</g></g></g>`).join('')}
    <g id="t3ow"><g transform="translate(900 470)">${cow('t3cow', 0, 0, 0.5)}</g></g>
    <g id="t3h">${HANU('t3hh', 500, 150, 0.8, { hold: 'abhaya' })}</g>
    ${[0, 1, 2, 3].map(i => `<g id="t3hr${i}" opacity="0"><g transform="translate(500 250)">${heartP(0.4)}</g></g>`).join('')}
    ${label('t3tx', 'అందరి మనసులూ గెలిచాడు')}</g>`;
  const a3 = (tl, a, m, b) => {
    const r = when(a, m, b);
    const tgt = [[-380, 0], [-250, 0], [300, 20], [400, 130]];
    tl.set('#sc3', { opacity: 1 }, a); tl.set('#t3tx', { opacity: 0 }, a);
    PPL.forEach(([id]) => { tl.set(`#${id}w`, { x: 0 }, a); tl.set(`#${id}t`, { scaleX: -1, transformOrigin: '50% 50%' }, a); face(tl, id, 'sd', a); });
    tl.set('#t3ow', { x: 0 }, a); tl.set('#t3cow-flip', { scaleX: 1 }, a);
    bob(tl, '#t3h', a, b, 6, 0.6);
    // hearts float out to each of them; they turn round, smile and come closer
    for (let i = 0; i < 4; i++) {
      tl.set(`#t3hr${i}`, { x: 0, y: 0, opacity: 0 }, a);
      tl.to(`#t3hr${i}`, { opacity: 1, duration: 0.2 }, r + i * 0.15);
      tl.to(`#t3hr${i}`, { x: tgt[i][0], y: tgt[i][1], duration: 0.8, ease: 'sine.inOut' }, r + i * 0.15);
      tl.to(`#t3hr${i}`, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%', duration: 0.3 }, r + 0.9 + i * 0.15);
    }
    PPL.forEach(([id], i) => { tl.to(`#${id}t`, { scaleX: 1, transformOrigin: '50% 50%', duration: 0.3 }, r + 1 + i * 0.15); face(tl, id, 'sm', r + 1 + i * 0.15); });
    tl.to('#t3cow-flip', { scaleX: -1, transformOrigin: '50% 50%', duration: 0.3 }, r + 1.45);
    tl.to('#t3mw', { x: 130, duration: 0.8, ease: 'power1.out' }, r + 1.4);
    tl.to('#t3fw', { x: 110, duration: 0.8, ease: 'power1.out' }, r + 1.4);
    tl.to('#t3cw', { x: -120, duration: 0.8, ease: 'power1.out' }, r + 1.4);
    tl.to('#t3ow', { x: -150, duration: 0.8, ease: 'power1.out' }, r + 1.5);
    tl.fromTo('#t3tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.6);
  };

  // ---------- 4: Rama in Hanuman's heart; the lamp lights and the haze is gone ----------
  const s4 = `<g id="sc4" opacity="0">${bg('q4', '#3B2E55', '#8C6BA8')}
    <g id="t4day" opacity="0">${bg('q4b', '#FFE9A8', '#FFC46B')}</g>
    ${grass(470, '#6DAF6B')}${house(170, 470)}${haze('t4hz', 170, 340, 1)}
    ${CHILD('t4k', 360, 300, 0.46, { mood: 'sd' })}${nazar('t4dot', 366, 314)}
    ${HANU('t4hh', 690, 160, 0.82, { hold: '' })}
    <g id="t4rg" opacity="0"><circle cx="690" cy="${160 + 0.82 * 150}" r="70" fill="#FFF3B0" stroke="${O}" stroke-width="5"/><g transform="translate(690 ${160 + 0.82 * 150 - 50}) scale(.25)">${RAMA('t4r', 0, 0, 1)}</g></g>
    <g id="t4dl"><path d="M${690 - 72} ${160 + 0.82 * 150 - 60} h72 v120 h-72 Q${690 - 82} ${160 + 0.82 * 150} ${690 - 72} ${160 + 0.82 * 150 - 60}Z" fill="${FUR}" stroke="${O}" stroke-width="5"/></g>
    <g id="t4dr"><path d="M690 ${160 + 0.82 * 150 - 60} h72 Q${690 + 82} ${160 + 0.82 * 150} ${690 + 72} ${160 + 0.82 * 150 + 60} h-72Z" fill="${FUR}" stroke="${O}" stroke-width="5"/></g>
    <g transform="translate(470 470)"><path d="M-40 0 Q0 40 40 0 Z" fill="#C2410C" stroke="${O}" stroke-width="5"/></g>
    <g id="t4fl" opacity="0"><g transform="translate(470 466)"><circle cy="-30" r="40" fill="#FFE07A" opacity=".5"/><path d="M0 -4 Q-14 -24 0 -50 Q14 -24 0 -4Z" fill="#FFB703" stroke="${O}" stroke-width="3"/></g></g>
    ${sparks('t4s', [[620, 200], [760, 210], [690, 360], [470, 400]])}
    ${label('t4tx', 'రాముని దూత హనుమ')}</g>`;
  const a4 = (tl, a, m, b) => {
    const r = when(a, m, b);
    tl.set('#sc4', { opacity: 1 }, a); tl.set(['#t4day', '#t4rg', '#t4fl', '#t4dot', '#t4tx'], { opacity: 0 }, a);
    tl.set('#t4hz', { opacity: 1 }, a); tl.set(['#t4dl', '#t4dr'], { x: 0, opacity: 1 }, a); face(tl, 't4k', 'sd', a);
    tl.fromTo('#t4hz', { x: -10 }, { x: 10, duration: 0.9, yoyo: true, repeat: rep(r - a, 0.9), ease: 'sine.inOut', immediateRender: false }, a);
    // he opens his chest: Rama shines inside
    tl.to('#t4dl', { x: -70, opacity: 0, duration: 0.6, ease: 'power2.out' }, r);
    tl.to('#t4dr', { x: 70, opacity: 0, duration: 0.6, ease: 'power2.out' }, r);
    tl.fromTo('#t4rg', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2)', immediateRender: false }, r + 0.1);
    // the lamp lights, the haze melts and the day comes back; a drishti dot on the child's cheek
    tl.fromTo('#t4fl', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, r + 0.8);
    tl.to('#t4hz', { opacity: 0, y: -40, duration: 0.8 }, r + 1);
    tl.fromTo('#t4day', { opacity: 0 }, { opacity: 1, duration: 0.8, immediateRender: false }, r + 1);
    face(tl, 't4k', 'sm', r + 1.2); folded(tl, 't4k', r + 1.2);
    tl.fromTo('#t4dot', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: 0.3, ease: 'back.out(3)', immediateRender: false }, r + 1.4);
    pop(tl, 't4s', 4, r + 1.1);
    tl.fromTo('#t4tx', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, r + 1.3);
  };

  const idle = (tl, i, a, b) => {
    const d = Math.max(0.5, b - a), sc = document.getElementById('sc' + i);
    if (!sc) return;
    sc.querySelectorAll('.twk').forEach((c, k) => tl.fromTo(c, { opacity: 0.4 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: Math.floor(d / 0.5) }, a + k * 0.1));
  };
  const acts = [a0, a1, a2, a3, a4];
  return { svg: s0 + s1 + s2 + s3 + s4, act: acts.map((f, i) => (tl, a, m, b) => { f(tl, a, m, b); idle(tl, i, a, b); }) };
})();
