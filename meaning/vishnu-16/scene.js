// Vishnu Shodasha Nama Stotram: 16 names for 16 moments, code-drawn (no AI art).
// One persistent page: progress dots, a 1-16 counter, a disc whose colour follows the three batches
// (home, outside, big moments), a small Vishnu resting at the bottom. Each stop pops in one picture.
function pre(svg, p) {
  return svg.replace(/id="([^"]+)"/g, `id="${p}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}-$1)`);
}
const F = 'font-family="Baloo Tammudu 2" font-weight="800"';
const flame = (s = 1, c1 = '#E8742A', c2 = '#F6C343') => `<g transform="scale(${s})"><path d="M0-120 Q70-40 56 30 Q40 90 0 90 Q-40 90 -56 30 Q-70-30 -20-70 Q-14-30 10-30 Q30-70 0-120z" fill="${c1}"/><path d="M0-50 Q38 0 28 40 Q18 70 0 70 Q-18 70 -28 40 Q-36 0 0-50z" fill="${c2}"/></g>`;
const cloud = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 40 q-40 0 -40-40 q0-40 50-40 q10-60 80-60 q60 0 80 50 q60-10 70 40 q0 50-50 50z" fill="${fill}"/></g>`;
const tree = (x, y, s, c = '#4E9F4A') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="0" width="28" height="60" fill="#8A5A2B"/><path d="M0-150 L70-30 H34 L84 40 H-84 L-34-30 H-70z" fill="${c}"/></g>`;
const person = (x, y, c, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><path d="M-48 150 Q-52 40 0 36 Q52 40 48 150z" fill="${c}"/><circle cx="0" cy="-10" r="44" fill="#E9B58A"/><path d="M-44-14 Q-40-62 0-62 Q40-62 44-14 Q10-36 -44-14z" fill="#2A1A14"/><circle cx="-14" cy="-6" r="5" fill="#2A1A14" stroke="none"/><circle cx="14" cy="-6" r="5" fill="#2A1A14" stroke="none"/><path d="M-10 12 q10 10 20 0" fill="none" stroke-width="4"/></g>`;
const ICON = [
  null,
  // 1 medicine
  `<g transform="translate(-30 20)"><rect x="-70" y="-130" width="140" height="220" rx="30" fill="#FFFFFF"/><rect x="-80" y="-170" width="160" height="56" rx="16" fill="#D93A2B"/><rect x="-50" y="-60" width="100" height="90" rx="12" fill="#CFE8F5"/><path d="M0-50 v70 M-35-15 h70" stroke="#D93A2B" stroke-width="16"/></g><g transform="translate(130 110) rotate(-25)"><ellipse cx="0" cy="-30" rx="44" ry="32" fill="#E8E8EE"/><rect x="-8" y="-6" width="16" height="130" rx="8" fill="#E8E8EE"/></g><circle cx="150" cy="-110" r="22" fill="#F6C343"/><circle cx="110" cy="-70" r="22" fill="#E8742A"/>`,
  // 2 meals (thali)
  `<circle cx="0" cy="20" r="190" fill="#D9DDE6"/><circle cx="0" cy="20" r="150" fill="#EEF0F6"/><ellipse cx="0" cy="0" rx="76" ry="52" fill="#FFFFFF"/><circle cx="-30" cy="-12" r="9" fill="#F4F1EA" stroke-width="3"/><circle cx="14" cy="-24" r="9" fill="#F4F1EA" stroke-width="3"/><circle cx="36" cy="-2" r="9" fill="#F4F1EA" stroke-width="3"/><circle cx="-110" cy="-80" r="36" fill="#E8742A"/><circle cx="110" cy="-80" r="36" fill="#8CC152"/><circle cx="-112" cy="112" r="36" fill="#F6C343"/><circle cx="112" cy="112" r="36" fill="#D93A2B"/>`,
  // 3 sleep
  `<rect x="-200" y="40" width="400" height="120" rx="24" fill="#8A5A2B"/><rect x="-190" y="-30" width="380" height="90" rx="30" fill="#FFFFFF"/><rect x="-170" y="-60" width="110" height="60" rx="26" fill="#CFE8F5"/><path d="M-40-10 H190 V60 H-40z" fill="#7B6CC4"/><path d="M130-200 a70 70 0 1 0 60 100 a56 56 0 1 1 -60-100z" fill="#F6C343"/><text x="-110" y="-110" ${F} font-size="70" fill="#7B6CC4" stroke="none">z</text><text x="-60" y="-160" ${F} font-size="90" fill="#7B6CC4" stroke="none">Z</text>`,
  // 4 bad dream
  `${cloud(-10, -20, 1.35, '#8D93A8')}<path d="M-90-40 l50 22 M90-40 l-50 22" stroke-width="12" fill="none"/><circle cx="-50" cy="-5" r="12" fill="#2A1A10" stroke="none"/><circle cx="50" cy="-5" r="12" fill="#2A1A10" stroke="none"/><path d="M-50 60 q50-40 100 0" fill="none" stroke-width="10"/><path d="M-150 150 q30-60 60 0 q30-60 60 0" fill="none" stroke="#7B6CC4" stroke-width="10"/><circle cx="170" cy="-150" r="14" fill="#F6C343"/><circle cx="-170" cy="-160" r="10" fill="#F6C343"/>`,
  // 5 wedding: garland + rings
  `<ellipse cx="0" cy="-10" rx="190" ry="130" fill="none" stroke="#3E9F4A" stroke-width="30"/>${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.2832; return `<circle cx="${(190 * Math.cos(a)).toFixed(0)}" cy="${(-10 + 130 * Math.sin(a)).toFixed(0)}" r="22" fill="${i % 2 ? '#E8742A' : '#F6C343'}" stroke-width="4"/>`; }).join('')}<circle cx="-34" cy="-10" r="52" fill="none" stroke="#F2B705" stroke-width="20"/><circle cx="34" cy="-10" r="52" fill="none" stroke="#E0A82E" stroke-width="20"/>`,
  // 6 travel
  `<rect x="-220" y="120" width="440" height="40" rx="8" fill="#6B6B76"/><path d="M-160 120 h60 M-30 120 h60 M100 120 h60" stroke="#FFFFFF" stroke-width="8"/><path d="M-170 100 V20 Q-170-10 -140-10 H-80 L-40-80 H90 L140-10 H170 Q190-10 190 20 V100z" fill="#3E7CC4"/><path d="M-60-10 L-30-62 H30 V-10z M50-62 H78 L112-10 H50z" fill="#CFE8F5"/><circle cx="-90" cy="108" r="36" fill="#2E2E36"/><circle cx="100" cy="108" r="36" fill="#2E2E36"/><circle cx="-90" cy="108" r="14" fill="#CFCFD6" stroke="none"/><circle cx="100" cy="108" r="14" fill="#CFCFD6" stroke="none"/><circle cx="170" cy="-110" r="42" fill="#F6C343"/>`,
  // 7 stepping out: door + shoes + arrow
  `<rect x="-200" y="-190" width="190" height="330" rx="14" fill="#B8742A"/><circle cx="-50" cy="-30" r="12" fill="#F6C343"/><path d="M-10-190 L90-150 V180 L-10 140z" fill="#FFF3C4"/><path d="M60-30 H200 M150-80 L205-30 L150 20" fill="none" stroke="#E8742A" stroke-width="22"/><ellipse cx="-70" cy="190" rx="48" ry="24" fill="#D93A2B"/><ellipse cx="40" cy="190" rx="48" ry="24" fill="#D93A2B"/>`,
  // 8 forest
  `${tree(-150, -20, 1.2)}${tree(150, -10, 1.1, '#3E8A4A')}${tree(0, 20, 1.5, '#5BB04E')}<ellipse cx="-30" cy="190" rx="60" ry="14" fill="#CDBF9F" stroke="none"/><circle cx="-60" cy="130" r="9" fill="#2A1A10" stroke="none"/><circle cx="-24" cy="136" r="9" fill="#2A1A10" stroke="none"/><circle cx="12" cy="128" r="9" fill="#2A1A10" stroke="none"/><circle cx="44" cy="136" r="9" fill="#2A1A10" stroke="none"/>`,
  // 9 mountain
  `<path d="M-230 170 L-70-110 L40 40 L100-60 L230 170z" fill="#8E96A8"/><path d="M-70-110 L-120-30 L-90-50 L-70-20 L-40-50 L-20-30z" fill="#FFFFFF"/><path d="M100-60 L70-10 L100-24 L125-8z" fill="#FFFFFF"/><path d="M-70-110 V-170" stroke-width="8"/><path d="M-70-170 L-10-150 L-70-130z" fill="#E8742A"/><circle cx="170" cy="-130" r="40" fill="#F6C343"/>`,
  // 10 water
  `<path d="M-230 -40 q60-50 115 0 q58 50 115 0 q58-50 115 0 q58 50 115 0 V190 H-230z" fill="#5BA7E0"/><path d="M-230 60 q60-50 115 0 q58 50 115 0 q58-50 115 0 q58 50 115 0 V190 H-230z" fill="#3C86C6"/><path d="M-90-60 q60-110 130-30 l40-30 v90 l-40-20 q-70 40-130-10z" fill="#E8742A" transform="translate(0 -20)"/><circle cx="-150" cy="-110" r="14" fill="#CFE8F5"/><circle cx="-120" cy="-150" r="9" fill="#CFE8F5"/>`,
  // 11 fire
  `<path d="M-170 160 L170 100 M-170 100 L170 160" stroke="#8A5A2B" stroke-width="40"/><g transform="translate(0 100)">${flame(1.7)}</g>`,
  // 12 battle: shield + chakra
  `<path d="M0-190 Q110-170 180-190 V-20 Q180 110 0 200 Q-180 110 -180-20 V-190 Q-110-170 0-190z" fill="#3E7CC4"/><circle cx="0" cy="-5" r="92" fill="#F6C343"/><circle cx="0" cy="-5" r="22" fill="#E8742A"/>${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.2832; return `<path d="M${(26 * Math.cos(a)).toFixed(0)} ${(-5 + 26 * Math.sin(a)).toFixed(0)} L${(80 * Math.cos(a)).toFixed(0)} ${(-5 + 80 * Math.sin(a)).toFixed(0)}" stroke-width="7" fill="none"/>`; }).join('')}`,
  // 13 trouble: storm + umbrella
  `${cloud(0, -90, 1.4, '#6E7488')}<path d="M10 -20 L-30 60 H10 L-20 140 L60 40 H20 L50-20z" fill="#F6C343"/><path d="M-170 70 q0 0 0 0M-130 40 v40 M-80 70 v40 M110 60 v40 M150 90 v40 M190 50 v40" stroke="#5BA7E0" stroke-width="10"/><path d="M-170 190 Q-170 110 -90 100 Q-10 110 -10 190z" fill="#D93A2B" transform="translate(220 0)"/><path d="M130 190 v60" stroke-width="8" fill="none"/>`,
  // 14 meeting loved ones
  `${person(-90, -60, '#E8742A')}${person(90, -60, '#3E7CC4', -1)}<path d="M-20 60 q20-14 40 0" fill="none" stroke-width="0"/><path d="M0-150 q-50-60-80-10 q-20 50 80 90 q100-40 80-90 q-30-50-80 10z" fill="#E8508A" transform="translate(0 -30) scale(0.9)"/>`,
  // 15 last moment: tulsi + lamp
  `<path d="M-90 40 H90 L70 190 H-70z" fill="#C4693A"/><rect x="-100" y="20" width="200" height="34" rx="12" fill="#B35A2E"/><path d="M0 20 V-120" stroke="#3E8A4A" stroke-width="12" fill="none"/>${[[-60, -30, -30], [60, -50, 30], [-70, -100, -40], [70, -120, 40], [0, -160, 0]].map(l => `<path d="M0 0 q40-60 0-110 q-40 50 0 110z" fill="#5BB04E" transform="translate(${l[0]} ${l[1]}) rotate(${l[2]})"/>`).join('')}<g transform="translate(160 150)"><ellipse rx="40" ry="16" cy="12" fill="#E0A82E"/>${flame(0.4)}</g>`,
  // 16 every task: checklist
  `<rect x="-150" y="-190" width="300" height="390" rx="26" fill="#FFFFFF"/><rect x="-60" y="-220" width="120" height="50" rx="14" fill="#8A5A2B"/>${[-100, -10, 80].map((y, i) => `<path d="M-110 ${y} l22 22 l42-46" fill="none" stroke="#3E9F4A" stroke-width="14"/><path d="M-30 ${y + 6} H110" stroke="#B9B0A0" stroke-width="12"/>`).join('')}<g transform="translate(110 130) rotate(40)"><rect x="-12" y="-100" width="24" height="140" fill="#F6C343"/><path d="M-12 40 L0 74 L12 40z" fill="#E9B58A"/></g>`
];
const SHEET = ['మందు', 'భోజనం', 'నిద్ర', 'చెడు కల', 'పెళ్లి', 'ప్రయాణం', 'బయలుదేరుతూ', 'అడవి', 'కొండ', 'నీళ్లు', 'అగ్ని', 'యుద్ధం', 'కష్టం', 'ప్రియులతో భేటీ', 'చివరి క్షణం', 'ప్రతి పని'];
const NAMES = ['', 'విష్ణు', 'జనార్దన', 'పద్మనాభ', 'గోవింద', 'ప్రజాపతి', 'త్రివిక్రమ', 'వామన', 'నరసింహ', 'రఘునందన', 'వరాహ', 'జలశాయి', 'చక్రధర', 'మధుసూదన', 'శ్రీధర', 'నారాయణ', 'మాధవ'];
async function buildScene(art, tl, S) {
  const L = S.lines.map(l => l.from), END = S.end.from, D = S.duration;
  const batch = i => (i <= 5 ? 0 : i <= 11 ? 1 : 2);
  const dots = Array.from({ length: 16 }, (_, i) => `<circle class="dot" cx="${108 + i * 56}" cy="48" r="16" fill="#E6DAC2" stroke-width="4"/>`).join('');
  const stops = Array.from({ length: 16 }, (_, i) => `<g id="st${i + 1}" opacity="0"><g class="sti" transform="translate(560 430)">${ICON[i + 1]}</g></g>`).join('');
  const counts = Array.from({ length: 16 }, (_, i) => `<text id="ct${i + 1}" x="940" y="176" text-anchor="middle" ${F} font-size="68" fill="#fff" stroke="none" opacity="0">${i + 1}</text>`).join('');
  const tabs = [['ఇంట్లో', 5], ['బయట', 6], ['పెద్ద క్షణాలు', 5]].map((t, i) => `<g id="tab${i}" opacity=".45"><rect x="${340 + [0, 160, 340][i]}" y="900" width="${[150, 170, 300][i]}" height="70" rx="35" fill="#fff"/><text x="${340 + [0, 160, 340][i] + [75, 85, 150][i]}" y="950" text-anchor="middle" ${F} font-size="38" fill="#2E2118" stroke="none">${t[0]} ${t[1]}</text></g>`).join('');
  art.innerHTML = `
  <svg viewBox="0 0 1080 1080" overflow="visible" stroke="#3A2416" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <g id="cam">
      <circle id="d0" cx="560" cy="430" r="300" fill="#FFD9B0" stroke="none"/>
      <circle id="d1" cx="560" cy="430" r="300" fill="#CFE8B0" stroke="none" opacity="0"/>
      <circle id="d2" cx="560" cy="430" r="300" fill="#C9C3EA" stroke="none" opacity="0"/>
      <g id="clouds" fill="#FFFFFF" stroke="none"><path id="cl1" d="M60 190 q10-40 55-38 q20-35 65-20 q45-5 50 35 q30 5 25 30 h-215z"/><path id="cl2" d="M800 700 q10-34 48-32 q18-30 56-17 q38-4 42 30 q26 4 21 26 h-184z"/></g>
      <g id="dots">${dots}</g>
      <g id="badge"><circle cx="940" cy="150" r="76" fill="#E8742A"/>${counts}<text x="940" y="264" text-anchor="middle" ${F} font-size="34" fill="#2E2118" stroke="none">/ 16</text></g>
      ${stops}
      <ellipse cx="540" cy="1040" rx="500" ry="40" fill="#E2D6BF" stroke="none"/>
      <g id="viG"></g>
      <g id="tabs">${tabs}</g>
      <text id="q" x="560" y="560" text-anchor="middle" ${F} font-size="360" fill="#E8742A" stroke="none">?</text>
      <g id="sheet" opacity="0"><rect x="60" y="100" width="960" height="560" rx="40" fill="#FFFFFF"/>${SHEET.map((t, i) => { const x = i < 8 ? 100 : 560, y = 168 + (i % 8) * 64; return `<circle cx="${x + 24}" cy="${y - 13}" r="24" fill="#E8742A" stroke="none"/><text x="${x + 24}" y="${y - 2}" text-anchor="middle" ${F} font-size="28" fill="#fff" stroke="none">${i + 1}</text><text x="${x + 62}" y="${y}" ${F} font-size="34" fill="#2E2118" stroke="none"><tspan fill="#C85A14">${NAMES[i + 1]}</tspan> · ${t}</text>`; }).join('')}</g>
    </g>
  </svg>`;
  const $ = s => art.querySelector(s);
  $('#viG').innerHTML = pre(S.svg.vishnu, 'vi').replace('<svg', '<svg overflow="visible" x="-30" y="690" width="300" height="385"');
  const st = new Map();
  const X = (sel, cx = 0, cy = 0) => {
    const el = typeof sel === 'string' ? art.querySelector(sel) : sel;
    if (!st.has(el)) st.set(el, { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, k: 0, cx, cy, base: el.getAttribute('transform') || '' });
    return st.get(el);
  };
  const A = (sel, from, to, pos, cx, cy) => {
    const els = typeof sel === 'string' ? [...art.querySelectorAll(sel)] : [sel];
    els.forEach((el, n) => tl.fromTo(X(el, cx, cy), { ...from }, { ...to }, typeof pos === 'number' && to.each ? pos + n * to.each : pos));
  };
  window.sceneAfter = () => st.forEach((o, el) => el.setAttribute('transform',
    `${o.base} translate(${o.x} ${o.y}) translate(${o.cx} ${o.cy}) rotate(${o.r}) skewX(${o.k}) scale(${o.s * o.sx} ${o.s * o.sy}) translate(${-o.cx} ${-o.cy})`));
  const rep = d => Math.ceil(D / d), loop = d => ({ duration: d, yoyo: true, repeat: rep(d), ease: 'sine.inOut' });
  A('#cl1', { x: 0 }, { x: 120, duration: D, ease: 'none' }, 0); A('#cl2', { x: 0 }, { x: -110, duration: D, ease: 'none' }, 0);
  A('#viG', { y: 0 }, { y: -6, ...loop(2) }, 0);
  const cam = X('#cam', 540, 540);
  tl.fromTo(cam, { s: 1 }, { s: 1.04, duration: D, ease: 'sine.inOut' }, 0);
  for (let i = 1; i <= 16; i++) {
    const a = L[i], b = i < 16 ? L[i + 1] : END;
    tl.fromTo(`#st${i}`, { opacity: 0 }, { opacity: 1, duration: 0.2 }, a).to(`#st${i}`, { opacity: 0, duration: 0.2 }, b - 0.2);
    A(`#st${i} .sti`, { s: 0.4, r: -8 }, { s: 1, r: 0, duration: 0.5, ease: 'back.out(2.6)' }, a, 560, 430);
    A(`#st${i} .sti`, { y: 0 }, { y: -10, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, a + 0.6, 560, 430);
    tl.set(`#ct${i}`, { opacity: 1 }, a).set(`#ct${i}`, { opacity: 0 }, b);
    tl.to(art.querySelectorAll('.dot')[i - 1], { attr: { fill: '#E8742A' }, duration: 0.2 }, a);
    tl.to(art.querySelectorAll('.dot')[i - 1], { attr: { fill: '#F6C343' }, duration: 0.2 }, b);
  }
  // batch changes: disc colour and tab highlight
  [[1, 0], [6, 1], [12, 2]].forEach(([i, k]) => {
    ['d0', 'd1', 'd2'].forEach((d, j) => tl.to('#' + d, { opacity: j === k ? 1 : 0, duration: 0.5 }, L[i]));
    [0, 1, 2].forEach(j => tl.to('#tab' + j, { opacity: j === k ? 1 : 0.45, duration: 0.4 }, L[i]));
  });
  // hook: a question mark instead of the dots; end card: the 16-line sheet to save
  const hookEnd = S.hook.until;
  tl.set('#badge', { opacity: 0 }, 0).to('#badge', { opacity: 1, duration: 0.3 }, hookEnd);
  tl.set('#dots', { opacity: 0 }, 0).to('#dots', { opacity: 1, duration: 0.3 }, hookEnd);
  art.querySelectorAll('.dot').forEach((d, n) => A(d, { s: 0.2 }, { s: 1, duration: 0.3, ease: 'back.out(3)', immediateRender: false }, hookEnd + n * 0.04, +d.getAttribute('cx'), +d.getAttribute('cy')));
  A('#q', { s: 0.85 }, { s: 1.05, duration: 0.6, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0, 560, 430);
  tl.to('#q', { opacity: 0, duration: 0.25 }, L[1] - 0.25);
  ['#d0', '#d1', '#d2', '#badge', '#dots'].forEach(e => tl.to(e, { opacity: 0, duration: 0.3 }, END));
  tl.to('#sheet', { opacity: 1, duration: 0.4 }, END + 0.1);
}
