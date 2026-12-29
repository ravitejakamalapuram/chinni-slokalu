// Bhojana Mantram, meaning Reel. One picture that grows line by line:
// L1 the plate glows as an offering; L2 a flame in the child's tummy and a first bite;
// L3 a path of light to a lamp in the sky; L4 the same child waters, studies and sweeps in the same gold light.
async function buildScene(art, tl, S) {
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '../bhojana/lib.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const { KID, SH, P, tree, flameIn, O } = ST;
  const L = S.lines.map(l => l.from), D = S.duration;
  const glow = (id, x, y, r) => `<circle id="${id}" opacity="0" cx="${x}" cy="${y}" r="${r}" fill="url(#gold)" stroke="none"/>`;
  const rice = `<ellipse cx="0" cy="0" rx="190" ry="40" fill="#5DA64C" stroke="${O}" stroke-width="6"/><path d="M-95 -4 Q-80 -70 0 -74 Q80 -70 95 -4 Q0 22 -95 -4Z" fill="#FFFDF4" stroke="${O}" stroke-width="6"/><path d="M-40 -46 q14 -8 26 0 M10 -54 q14 -8 26 0 M-6 -28 q14 -8 26 0" stroke="#E5DCC4" stroke-width="6" fill="none"/>`;
  const plant = `<path d="M-40 40 L40 40 L28 90 L-28 90Z" fill="#B5651D" stroke="${O}" stroke-width="6"/><path d="M0 40 V-20 M0 10 q-40 -10 -46 -46 M0 -4 q40 -10 46 -46" stroke="#3E8E41" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="0" cy="-30" r="18" fill="#FF8FB1" stroke="${O}" stroke-width="5"/>`;
  const can = `<path d="M-30 -20 H30 V30 H-30Z M30 -6 L76 -30" fill="#6EC1FF" stroke="${O}" stroke-width="7"/><path d="M82 -18 q6 16 -2 26 M96 -22 q10 20 4 36" stroke="#4FB0E6" stroke-width="7" fill="none"/>`;
  const broom = `<path d="M0 -110 L20 40" stroke="#8A5A36" stroke-width="14" stroke-linecap="round"/><path d="M0 34 L44 28 L70 100 L-18 108Z" fill="#E0A82E" stroke="${O}" stroke-width="6"/>`;
  const work = (i, x, prop) => `<g id="w${i}" opacity="0"><circle cx="${x}" cy="120" r="150" fill="#FFF8E6" stroke="#FFC93C" stroke-width="10"/><circle cx="${x}" cy="120" r="142" fill="url(#gold)" stroke="none"/>${KID('w' + i + 'k', x - 50, 20, 0.6)}${prop}</g>`;
  art.innerHTML = `
  <svg viewBox="0 0 1080 1080" overflow="visible" stroke-linejoin="round" stroke-linecap="round">
    <defs><radialGradient id="gold"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#FFD23F" stop-opacity=".55"/><stop offset="1" stop-color="#FFD23F" stop-opacity="0"/></radialGradient></defs>
    <g id="cam">
      <ellipse cx="540" cy="930" rx="470" ry="60" fill="#E2D6BF"/>
      <path d="M90 880 Q120 690 540 670 Q960 690 990 880 Q990 930 540 935 Q90 930 90 880z" fill="#A6CF72" stroke="${O}" stroke-width="6"/>
      ${tree(160, 790, 0.5)}${tree(920, 790, 0.45, '#F2A93B')}
      <path id="path" d="M540 500 C430 430 650 420 750 360" fill="none" stroke="#FFC93C" stroke-width="34" stroke-dasharray="2 46" opacity="0"/>
      <g id="lamp" opacity="0">${glow('lg', 780, 330, 140).replace('opacity="0"', '')}<path d="M710 340 Q780 420 850 340Z" fill="#F6C343" stroke="${O}" stroke-width="6"/><g id="lf">${P('', 780, 338, 0.75, flameIn)}</g></g>
      ${glow('kg', 540, 640, 330)}
      ${KID('k', 540, 500, 0.85, { sit: true })}
      <g id="tummy" opacity="0"><circle cx="540" cy="672" r="46" fill="#FFF3B0" stroke="#FF9F1C" stroke-width="7" stroke-dasharray="10 8"/>${P('', 540, 704, 0.42, flameIn)}</g>
      ${glow('pg', 540, 830, 260)}
      <g id="plate">${P('', 540, 860, 1, rice)}</g>
      <g id="bite" opacity="0">${P('', 0, 0, 1, '<circle r="22" fill="#FFFDF4" stroke="' + O + '" stroke-width="5"/>')}</g>
      ${[[330, 800], [420, 740], [660, 740], [750, 800], [540, 700]].map(([x, y], i) => `<g id="sp${i}" opacity="0">${P('', x, y, 1.1, SH.spark)}</g>`).join('')}
    </g>
    ${work(0, 185, P('', 260, 170, 1, plant) + P('', 205, 95, 1, can))}
    ${work(1, 540, P('', 550, 150, 1.1, ST.book()))}
    ${work(2, 895, P('', 920, 118, 1.1, broom))}
  </svg>`;
  const fade = (id, t, o = 1, d = 0.6) => tl.to(id, { opacity: o, duration: d }, t);
  const cam = k => ({ attr: { transform: `translate(540 930) scale(${k}) translate(-540 -930)` } });
  tl.fromTo('#cam', cam(1.22), { ...cam(1.32), duration: D, ease: 'none' }, 0);
  // L1: offered
  fade('#pg', L[0] + 1.2, 1, 1.2);
  for (let i = 0; i < 5; i++) tl.fromTo(`#sp${i}`, { opacity: 0 }, { opacity: 1, duration: 0.45, yoyo: true, repeat: 3 }, L[0] + 2.5 + i * 0.3);
  // L2: tummy flame, first bite
  fade('#tummy', L[1] + 0.3);
  tl.fromTo('#bite', { x: 540, y: 800, opacity: 1 }, { x: 540, y: 602, duration: 1, ease: 'power1.inOut', immediateRender: false }, L[1] + 3.2);
  tl.to('#bite', { opacity: 0, duration: 0.15 }, L[1] + 4.2);
  fade('#kg', L[1] + 4.2, 1, 1);
  // L3: the glow flows up to the lamp
  fade('#lamp', L[2] + 0.3); fade('#path', L[2] + 1.6, 1, 2);
  tl.to('#path', { strokeDashoffset: -480, duration: 5.5, ease: 'none' }, L[2] + 1.6);
  // L4: every work, same gold light
  ['#path', '#lamp'].forEach(i => fade(i, L[3], 0));
  [0, 1, 2].forEach(i => tl.fromTo('#w' + i, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, L[3] + 0.4 + i * 2.2));
}
