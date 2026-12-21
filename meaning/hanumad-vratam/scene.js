// Hanumad Vratam (Margasira Shukla Trayodashi, Tue 22 Dec 2026), code-drawn.
// L1 hook: a thread with 13 knots hangs over Hanuman, the knots pop one by one, a "13" badge.
// L2 date: calendar card "22 DEC", lamps light.   L3 Krishna teaches, Draupadi ties the thread on her wrist.
// L4 Arjuna mocks, snatches the thread and throws it; sky darkens.   L5 Vyasa: 12 forest tiles + 1 hidden tile = 13.
// L6 kalasam by a river (Pampa) + 5 betel leaves before Hanuman's picture.   L7 13-knot turmeric thread becomes a wrist ring, 13 year chips.
// L8 Hanuman glows, flowers fall.
function pre(svg, p) {
  return svg.replace(/id="([^"]+)"/g, `id="${p}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}-$1)`);
}
const INK = '#3A2416';
// a simple chibi person, feet at (0,0), about 380 tall. o: skin, hair, cloth, trim, kind
function person(id, o) {
  const eye = x => `<ellipse cx="${x}" cy="-268" rx="11" ry="14" fill="#2A1A10" stroke="none"/><circle cx="${x + 3}" cy="-273" r="4" fill="#fff" stroke="none"/>`;
  const hairBack = o.kind === 'draupadi' ? `<path d="M-84-285 Q-100-120 -70-60 Q-40-40 -20-90 L20-90 Q40-40 70-60 Q100-120 84-285 Q60-370 0-372 Q-60-370 -84-285z" fill="${o.hair}"/>`
    : o.kind === 'vyasa' ? `<ellipse cx="0" cy="-352" rx="34" ry="30" fill="${o.hair}"/>` : '';
  const hairFront = o.kind === 'draupadi' ? `<path d="M-80-285 Q-74-352 0-352 Q74-352 80-285 Q40-318 0-318 Q-40-318 -80-285z" fill="${o.hair}"/><path d="M0-352 v18" stroke="#D93A2B" stroke-width="5"/><circle cx="0" cy="-322" r="6" fill="#D93A2B" stroke="none"/>`
    : o.kind === 'arjuna' ? `<path d="M-80-290 Q-80-362 0-362 Q80-362 80-290 Q50-326 0-326 Q-50-326 -80-290z" fill="${o.hair}"/><path d="M-72-330 L-52-372 L-22-338 L0-382 L22-338 L52-372 L72-330 Q0-306 -72-330z" fill="#F6C343"/>`
    : `<path d="M-80-290 Q-78-346 0-346 Q78-346 80-290 Q40-318 0-318 Q-40-318 -80-290z" fill="${o.hair}"/>`;
  const beard = o.kind === 'vyasa' ? `<path d="M-62-236 Q-60-130 0-110 Q60-130 62-236 Q30-200 0-204 Q-30-200 -62-236z" fill="#F4F1EA"/>` : '';
  const mouth = `<path id="${id}-m1" d="M-18-222 q18 18 36 0" fill="none" stroke-width="5"/><path id="${id}-m2" d="M-18-206 q18-18 36 0" fill="none" stroke-width="5" opacity="0"/>`;
  const brow = o.kind === 'arjuna' ? `<path id="${id}-br" d="M-40-298 l26 10 M40-298 l-26 10" fill="none" stroke-width="7" opacity="0"/>` : '';
  const bow = o.kind === 'arjuna' ? `<g id="${id}-bow"><path d="M96-300 Q190-170 96-40" fill="none" stroke="#8A5A2B" stroke-width="12"/><path d="M96-300 L96-40" stroke="#6B4A2A" stroke-width="3" fill="none"/></g>` : '';
  const sari = o.kind === 'draupadi' ? `<path d="M-72-200 L72-160 L66-0 L-70-0z" fill="${o.trim}" opacity=".9"/>` : '';
  return `<g id="${id}">
    <ellipse cx="0" cy="6" rx="105" ry="16" fill="#CDBF9F" stroke="none"/>
    ${hairBack}
    <path d="M-86-190 Q-96-10 -70 0 L70 0 Q96-10 86-190 Q0-214 -86-190z" fill="${o.cloth}"/>${sari}
    <path d="M-60-196 Q0-174 60-196" fill="none" stroke="${o.trim}" stroke-width="10"/>
    <g id="${id}-aL"><path d="M-80-182 Q-120-110 -100-60" fill="none" stroke="${o.skin}" stroke-width="30"/><path d="M-80-182 Q-120-110 -100-60" fill="none" stroke="${INK}" stroke-width="5" opacity=".0"/><circle cx="-100" cy="-56" r="17" fill="${o.skin}"/></g>
    <g id="${id}-aR"><path d="M80-182 Q120-110 100-60" fill="none" stroke="${o.skin}" stroke-width="30"/><circle cx="100" cy="-56" r="17" fill="${o.skin}"/></g>
    <g id="${id}-hd"><circle cx="0" cy="-262" r="82" fill="${o.skin}"/>${beard}${hairFront}
      ${eye(-30)}${eye(30)}${brow}<ellipse cx="-56" cy="-240" rx="14" ry="9" fill="#F2A0A0" opacity=".7" stroke="none"/><ellipse cx="56" cy="-240" rx="14" ry="9" fill="#F2A0A0" opacity=".7" stroke="none"/>${mouth}</g>
    ${bow}
  </g>`;
}
const frame = (id, x, y, w, h) => `<g id="${id}" transform="translate(${x} ${y})"><rect x="-14" y="-14" width="${w + 28}" height="${h + 28}" rx="22" fill="#B8742A"/><rect width="${w}" height="${h}" rx="10" fill="#FFF3C4"/><circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.46}" fill="#FFE07A" stroke="none" opacity=".7"/></g>`;
const thread = (a, b, c, n, id) => { // quadratic curve through a,b(control),c with n knots
  const P = t => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]];
  let k = ''; for (let i = 0; i < n; i++) { const [x, y] = P((i + 0.5) / n); k += `<circle class="${id}k" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="#E8742A" stroke-width="4"/>`; }
  return `<path id="${id}" d="M${a} Q${b} ${c}" fill="none" stroke="#F2B705" stroke-width="14"/><path d="M${a} Q${b} ${c}" fill="none" stroke="#B88400" stroke-width="3" stroke-dasharray="2 14"/>${k}`;
};
async function buildScene(art, tl, S) {
  const L = S.lines.map(l => l.from), END = S.end.from, D = S.duration;
  const tiles = []; for (let i = 0; i < 13; i++) { const r = i < 7 ? 0 : 1, c = i < 7 ? i : i - 7, x = r ? 64 + 68 + c * 136 : 64 + c * 136, y = 330 + r * 190; tiles.push({ i, x, y }); }
  art.innerHTML = `
  <svg viewBox="0 0 1080 1080" overflow="visible" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <defs><linearGradient id="stg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C3A5E" stop-opacity="0"/><stop offset=".25" stop-color="#3C3A5E"/><stop offset=".75" stop-color="#3C3A5E"/><stop offset="1" stop-color="#3C3A5E" stop-opacity="0"/></linearGradient><radialGradient id="sun"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".6" stop-color="#FFE3A3" stop-opacity=".8"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient></defs>
    <g id="cam">
      <circle id="sunGlow" cx="540" cy="360" r="460" fill="url(#sun)" stroke="none"/>
      <g id="clouds" fill="#FFFFFF"><path id="cl1" d="M90 150 q10-40 55-38 q20-35 65-20 q45-5 50 35 q30 5 25 30 h-215 q-20-5 20-7z"/><path id="cl2" d="M800 110 q10-34 48-32 q18-30 56-17 q38-4 42 30 q26 4 21 26 h-184 q-17-4 17-7z"/></g>
      <ellipse cx="540" cy="975" rx="470" ry="60" fill="#E2D6BF" stroke="none"/>
      <path d="M60 900 Q100 790 540 775 Q980 790 1020 900 Q1020 965 540 970 Q60 965 60 900z" fill="#A6CF72"/>
      <rect id="storm" x="-400" y="-60" width="1900" height="1160" fill="url(#stg)" stroke="none" opacity="0"/>
      <!-- G1: Hanuman + hanging thread + calendar + lamps -->
      <g id="g1" opacity="0">
        <g id="hanG"></g>
        <g id="lamps"></g>
        <g id="cal" opacity="0"><rect x="-120" y="-130" width="240" height="270" rx="26" fill="#FFFFFF"/><path d="M-120-104 v-0 a26 26 0 0 1 26-26 h188 a26 26 0 0 1 26 26 v52 h-240z" fill="#D93A2B"/><text y="-78" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="40" fill="#fff" stroke="none">DEC</text><text y="56" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="150" fill="#2E2118" stroke="none">22</text><text y="112" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="32" fill="#E8742A" stroke="none">మంగళవారం</text></g>
        <g id="t1" opacity="0">${thread([90, 250], [540, 560], [990, 250], 13, 'th1')}</g>
        <g id="badge" opacity="0"><circle r="86" fill="#E8742A"/><text y="34" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="104" fill="#fff" stroke="none">13</text></g>
      </g>
      <!-- G3: story stage -->
      <g id="g3">
        <g id="picFrame">${frame('pf', 0, 0, 260, 300)}<g id="picHan"></g></g>
        <g id="krishnaG"></g>
        ${person('dr', { skin: '#E9B58A', hair: '#2A1A14', cloth: '#E8742A', trim: '#D93A2B', kind: 'draupadi' }).replace('<g id="dr">', '<g id="drG"><g id="dr">')}</g>
        <g id="ring" opacity="0"><ellipse rx="30" ry="14" fill="none" stroke="#F2B705" stroke-width="12"/><circle cx="-30" cy="0" r="9" fill="#E8742A" stroke-width="3"/><circle cx="30" cy="0" r="9" fill="#E8742A" stroke-width="3"/><circle cy="14" r="9" fill="#E8742A" stroke-width="3"/></g>
        <g id="arjG">${person('ar', { skin: '#D9A173', hair: '#241810', cloth: '#3E7CC4', trim: '#F6C343', kind: 'arjuna' })}</g>
        <g id="b13" opacity="0"><rect x="-300" y="-70" width="600" height="140" rx="70" fill="#D93A2B"/><text y="30" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="72" fill="#fff" stroke="none">13 ఏళ్ల కష్టాలు!</text></g>
        <g id="bub" opacity="0"><path d="M-150-60 h300 a40 40 0 0 1 40 40 v20 a40 40 0 0 1-40 40 h-130 l-30 52 l-10-52 h-130 a40 40 0 0 1-40-40 v-20 a40 40 0 0 1 40-40z" fill="#FFFFFF"/><text y="12" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="52" fill="#D93A2B" stroke="none">కోతి పూజ!</text></g>
      </g>
      <!-- G5: 13 tiles and Vyasa -->
      <g id="g5" opacity="0">
        <g id="vyG">${person('vy', { skin: '#E3AE85', hair: '#EDE6D8', cloth: '#F8F3E6', trim: '#E8742A', kind: 'vyasa' })}</g>
        <g id="tiles">${tiles.map(t => `<g class="tile" transform="translate(${t.x + 60} ${t.y + 60})"><g class="tin"><rect x="-60" y="-60" width="120" height="120" rx="22" fill="${t.i < 12 ? '#8CC152' : '#6A4C93'}"/>${t.i < 12 ? '<path d="M0-40 L26-4 H10 L32 26 H-32 L-10-4 H-26z" fill="#2F7D32" stroke-width="4"/><rect x="-5" y="26" width="10" height="16" fill="#6B4A2A" stroke-width="3"/>' : '<path d="M-34-20 Q0-50 34-20 Q34 30 0 44 Q-34 30 -34-20z" fill="#EDE6D8" stroke-width="4"/><circle cx="-12" cy="-6" r="6" fill="#2A1A10" stroke="none"/><circle cx="12" cy="-6" r="6" fill="#2A1A10" stroke="none"/>'}<text x="42" y="-34" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="30" fill="#fff" stroke="none">${t.i + 1}</text></g></g>`).join('')}</g>
        <g id="tot" opacity="0"><rect x="-190" y="-62" width="380" height="124" rx="62" fill="#E8742A"/><text y="26" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="84" fill="#fff" stroke="none">13 ఏళ్లు</text></g>
      </g>
      <!-- G6: river, kalasam, picture, betel leaves -->
      <g id="g6" opacity="0">
        <path d="M-40 840 Q200 800 440 840 T920 840 T1120 830 V1000 H-40z" fill="#7FC8F0"/>
        <g id="waves" fill="none" stroke="#FFFFFF" stroke-width="7" opacity=".9"><path d="M60 880 q40-26 80 0 t80 0"/><path d="M300 930 q40-26 80 0 t80 0"/><path d="M600 885 q40-26 80 0 t80 0"/><path d="M820 935 q40-26 80 0 t80 0"/></g>
        <g id="kalG"></g>
        <g id="drops"><path class="dr" d="M0 0 q-14 22 0 30 q14-8 0-30z" fill="#5BB6E8" stroke-width="3"/><path class="dr" d="M0 0 q-14 22 0 30 q14-8 0-30z" fill="#5BB6E8" stroke-width="3"/><path class="dr" d="M0 0 q-14 22 0 30 q14-8 0-30z" fill="#5BB6E8" stroke-width="3"/></g>
        <g id="picFrame2"></g>
        <g id="leaves"></g>
      </g>
      <!-- G7: turmeric thread, wrist ring, year chips -->
      <g id="g7" opacity="0">
        <g id="t7">${thread([70, 400], [540, 640], [1010, 400], 13, 'th7')}</g>
        <g id="wrist"><rect x="-40" y="-46" width="470" height="92" rx="46" fill="#E9B58A"/><rect x="330" y="-58" width="120" height="116" rx="20" fill="#E8742A"/><ellipse cx="-92" cy="0" rx="88" ry="64" fill="#E9B58A"/><ellipse cx="-92" cy="-62" rx="30" ry="42" fill="#E9B58A" transform="rotate(-25 -92 -62)"/><path d="M-170-20 h40 M-176 4 h46 M-170 28 h40" fill="none" stroke-width="4"/><ellipse cx="20" cy="0" rx="20" ry="54" fill="none" stroke="#F2B705" stroke-width="14"/><circle cx="40.0" cy="0.0" r="11" fill="#E8742A" stroke-width="4"/><circle cx="37.7" cy="24.2" r="11" fill="#E8742A" stroke-width="4"/><circle cx="31.4" cy="42.8" r="11" fill="#E8742A" stroke-width="4"/><circle cx="22.4" cy="51.6" r="11" fill="#E8742A" stroke-width="4"/><circle cx="12.9" cy="48.6" r="11" fill="#E8742A" stroke-width="4"/><circle cx="5.0" cy="34.5" r="11" fill="#E8742A" stroke-width="4"/><circle cx="0.6" cy="12.4" r="11" fill="#E8742A" stroke-width="4"/><circle cx="0.6" cy="-12.4" r="11" fill="#E8742A" stroke-width="4"/><circle cx="5.0" cy="-34.5" r="11" fill="#E8742A" stroke-width="4"/><circle cx="12.9" cy="-48.6" r="11" fill="#E8742A" stroke-width="4"/><circle cx="22.4" cy="-51.6" r="11" fill="#E8742A" stroke-width="4"/><circle cx="31.4" cy="-42.8" r="11" fill="#E8742A" stroke-width="4"/><circle cx="37.7" cy="-24.2" r="11" fill="#E8742A" stroke-width="4"/></g>
        <g id="chips">${Array.from({ length: 13 }, (_, i) => `<g class="chip" transform="translate(${96 + i * 74} 900)"><circle r="30" fill="#FFF8EC" stroke="#E8742A" stroke-width="5"/><text y="12" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="32" fill="#E8742A" stroke="none">${i + 1}</text></g>`).join('')}</g>
      </g>
      <g id="flowers"></g>
      <g id="sparks" opacity="0" fill="#F6C343" stroke="none"><circle cx="300" cy="420" r="10"/><circle cx="800" cy="380" r="8"/><circle cx="540" cy="250" r="11"/><circle cx="200" cy="640" r="7"/><circle cx="900" cy="640" r="7"/></g>
    </g>
    <g id="tags"></g>
  </svg>`;
  const $ = s => art.querySelector(s);
  $('#hanG').innerHTML = pre(S.svg.hanuman, 'hn').replace('<svg', '<svg overflow="visible" x="285" y="215" width="510" height="654"');
  $('#krishnaG').innerHTML = pre(S.svg.krishna, 'kr').replace('<svg', '<svg overflow="visible" x="-60" y="395" width="380" height="487"');
  $('#picHan').innerHTML = pre(S.svg.hanuman, 'hp').replace('<svg', '<svg overflow="visible" x="-30" y="-10" width="320" height="410"').replace('stroke-width="6"', 'stroke-width="9"');
  $('#kalG').innerHTML = pre(S.svg.kalash, 'ka').replace('<svg', '<svg overflow="visible" x="60" y="300" width="460" height="590"');
  // placements: Draupadi centre, Arjuna from the right; picture frame on top; (all in g3)
  $('#drG').setAttribute('transform', 'translate(520 885)');
  $('#arjG').setAttribute('transform', 'translate(1250 885)');
  $('#picFrame').setAttribute('transform', 'translate(410 90)');
  $('#ring').setAttribute('transform', 'translate(655 800)');
  $('#vyG').setAttribute('transform', 'translate(160 1010) scale(.82)');
  $('#bub').setAttribute('transform', 'translate(860 360)');
  $('#b13').setAttribute('transform', 'translate(300 290)');
  $('#tot').setAttribute('transform', 'translate(540 720)');
  $('#badge').setAttribute('transform', 'translate(900 560)');
  $('#cal').setAttribute('transform', 'translate(170 420)');
  $('#wrist').setAttribute('transform', 'translate(420 520) scale(1.15)');
  $('#picFrame2').innerHTML = `<g transform="translate(640 330)">${frame('pf2', 0, 0, 260, 300)}<g>${pre(S.svg.hanuman, 'hq').replace('<svg', '<svg overflow="visible" x="-30" y="-10" width="320" height="410"').replace('stroke-width="6"', 'stroke-width="9"')}</g></g>`;
  for (let k = 0; k < 5; k++) $('#leaves').insertAdjacentHTML('beforeend', `<g class="lf" transform="translate(${675 + k * 46} 700) rotate(${(k - 2) * 12})" opacity="0"><path d="M0 0 Q-34-30 0-60 Q34-30 0 0z" fill="#3E9B4F" stroke-width="4"/><path d="M0 0 V-52" stroke="#1F6B33" stroke-width="3" fill="none"/></g>`);
  for (let k = 0; k < 5; k++) $('#lamps').insertAdjacentHTML('beforeend', `<g class="lp" transform="translate(${100 + k * 220} 840)" opacity="0"><ellipse rx="34" ry="14" cy="22" fill="#E0A82E"/><path d="M0-30 q16 26 0 44 q-16-18 0-44z" fill="#FFB020"/></g>`);
  for (let k = 0; k < 14; k++) $('#flowers').insertAdjacentHTML('beforeend', `<g class="fl" opacity="0" transform="translate(${40 + k * 74} -60)"><circle r="14" fill="${k % 2 ? '#F6C343' : '#E8742A'}" stroke-width="3"/><circle r="5" fill="#fff" stroke="none"/></g>`);

  const st = new Map();
  const X = (sel, cx = 0, cy = 0) => {
    const el = typeof sel === 'string' ? art.querySelector(sel) : sel;
    if (!st.has(el)) st.set(el, { x: 0, y: 0, s: 1, sx: 1, sy: 1, r: 0, k: 0, cx, cy, base: el.getAttribute('transform') || '' });
    return st.get(el);
  };
  const A = (sel, from, to, pos, cx, cy) => {
    const els = typeof sel === 'string' ? [...art.querySelectorAll(sel)] : [sel];
    els.forEach((el, n) => tl.fromTo(X(el, cx, cy), { ...from }, { ...to, immediateRender: false }, typeof pos === 'number' && to.each ? pos + n * to.each : pos));
  };
  window.sceneAfter = () => st.forEach((o, el) => el.setAttribute('transform',
    `${o.base} translate(${o.x} ${o.y}) translate(${o.cx} ${o.cy}) rotate(${o.r}) skewX(${o.k}) scale(${o.s * o.sx} ${o.s * o.sy}) translate(${-o.cx} ${-o.cy})`));
  const fade = (sel, a, b, op = 1) => tl.fromTo(sel, { opacity: op ? 0 : 1 }, { opacity: op, duration: b - a, immediateRender: false }, a);
  const tag = (id, text, x, y) => $('#tags').insertAdjacentHTML('beforeend', `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="tagi"><rect x="${-text.length * 13 - 22}" y="-30" width="${text.length * 26 + 44}" height="58" rx="29" fill="#FFF8EC" stroke="#E8742A" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="34" fill="#E8742A" stroke="none">${text}</text></g></g>`);
  const show = (id, a, b) => { tl.fromTo('#' + id, { opacity: 0 }, { opacity: 1, duration: 0.3 }, a).to('#' + id, { opacity: 0, duration: 0.25 }, b); A(`#${id} .tagi`, { s: 0.5 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, a); };
  tag('tgHan', 'శ్రీ హనుమాన్', 540, 150); tag('tgTri', 'త్రయోదశి', 170, 300); tag('tgKr', 'శ్రీకృష్ణుడు', 150, 520); tag('tgDr', 'ద్రౌపది', 560, 480);
  tag('tgAr', 'అర్జునుడు', 880, 480); tag('tgVy', 'వ్యాసుడు', 190, 420); tag('tgKa', 'కలశం', 290, 250); tag('tgBe', '5 తమలపాకులు', 770, 270); tag('tgTu', 'పసుపు దారం', 540, 230);

  const rep = d => Math.ceil(D / d), loop = d => ({ duration: d, yoyo: true, repeat: rep(d), ease: 'sine.inOut' });
  A('#cl1', { x: 0 }, { x: 120, duration: D, ease: 'none' }, 0); A('#cl2', { x: 0 }, { x: -110, duration: D, ease: 'none' }, 0);
  A('#sunGlow', { s: 0.96 }, { s: 1.04, ...loop(2.5) }, 0, 540, 360);
  A('#hanG', { y: 0 }, { y: -7, ...loop(2) }, 0);
  A('#waves', { x: 0 }, { x: 40, ...loop(1.6) }, 0);
  const cam = X('#cam', 540, 560);
  tl.fromTo(cam, { s: 1 }, { s: 1.04, duration: L[2], ease: 'sine.inOut' }, 0);
  tl.to(cam, { s: 1.0, duration: 6, ease: 'sine.inOut' }, L[2]);
  tl.fromTo(cam, { s: 1.0 }, { s: 1.05, duration: END - L[5], ease: 'sine.inOut', immediateRender: false }, L[5]);

  // ---- HOOK (cold open on the story stage): Arjuna snatches the thread, storm, "13 years"
  tl.set('#krishnaG', { opacity: 0 }, 0); tl.set('#picFrame', { opacity: 0 }, 0);
  tl.set(X('#arjG'), { x: -470 }, 0);
  tl.set(X('#dr-aR', 80, -182), { r: -35 }, 0);
  tl.set('#ring', { opacity: 1 }, 0);
  tl.set('#ar-br', { opacity: 1 }, 0); tl.set('#ar-m1', { opacity: 0 }, 0); tl.set('#ar-m2', { opacity: 1 }, 0);
  tl.fromTo('#bub', { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, 0.3); A('#bub', { s: 0.3 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, 0.3, 0, 60);
  A('#ar-aL', { r: 0 }, { r: 40, duration: 0.3, ease: 'power2.out' }, 0.9, -80, -182);
  tl.to('#storm', { opacity: 0.32, duration: 0.9 }, 0.9);
  tl.to(X('#ring'), { x: -60, y: -240, r: 520, duration: 0.4, ease: 'power2.out', immediateRender: false }, 1.1);
  tl.to(X('#ring'), { x: 520, y: -560, r: 1080, s: 0.6, duration: 0.8, ease: 'power1.in', immediateRender: false }, 1.5);
  tl.to('#ring', { opacity: 0, duration: 0.3 }, 2.1);
  tl.to('#dr-m1', { opacity: 0, duration: 0.1 }, 1.2); tl.to('#dr-m2', { opacity: 1, duration: 0.1 }, 1.2);
  tl.fromTo('#b13', { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, 2.6); A('#b13', { s: 0.2 }, { s: 1, duration: 0.5, ease: 'back.out(3)' }, 2.6, 0, 0);
  A('#b13', { r: 0 }, { r: 3, ...loop(0.5) }, 3.2, 0, 0);
  show('tgAr', 0.6, 2.6);
  // hand over to the Hanuman stage
  tl.to('#g3', { opacity: 0, duration: 0.3 }, L[1] - 0.3); tl.to('#g1', { opacity: 1, duration: 0.3 }, L[1] - 0.3);
  // reset the story stage while it is hidden
  const R = L[1] + 1;
  tl.set('#ar-br', { opacity: 0 }, R); tl.set('#ar-m1', { opacity: 1 }, R); tl.set('#ar-m2', { opacity: 0 }, R);
  tl.set('#dr-m1', { opacity: 1 }, R); tl.set('#dr-m2', { opacity: 0 }, R);
  tl.set('#bub', { opacity: 0 }, R); tl.set('#b13', { opacity: 0 }, R); tl.set('#storm', { opacity: 0 }, R);
  tl.set('#ring', { opacity: 0 }, R); tl.set(X('#ring'), { x: 0, y: 0, r: 0, s: 1 }, R);
  tl.set(X('#arjG'), { x: 0 }, R); tl.set(X('#dr-aR', 80, -182), { r: 0 }, R); tl.set(X('#ar-aL', -80, -182), { r: 0 }, R);
  // ---- L2: Hanuman, calendar, lamps, then the 13-knot thread draws over him
  show('tgHan', L[1] + 0.2, L[1] + 2.6);
  tl.fromTo('#cal', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, L[1] + 0.3); A('#cal', { s: 0.3, r: -14 }, { s: 1, r: 0, duration: 0.6, ease: 'back.out(2.5)' }, L[1] + 0.3, 0, 0);
  show('tgTri', L[1] + 2.9, L[1] + 5.0);
  tl.fromTo('.lp', { opacity: 0 }, { opacity: 1, each: 0.2, duration: 0.3, immediateRender: false }, L[1] + 0.8);
  A('.lp', { s: 0.3 }, { s: 1, each: 0.2, duration: 0.5, ease: 'back.out(3)' }, L[1] + 0.8, 0, 22);
  tl.to('#cal', { opacity: 0, duration: 0.3 }, L[1] + 5.0);
  tl.set('#t1', { opacity: 1 }, L[1] + 5.0);
  tl.fromTo('#th1', { strokeDasharray: 1200, strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power1.out', immediateRender: false }, L[1] + 5.0);
  A('.th1k', { s: 0 }, { s: 1, each: 0.12, duration: 0.3, ease: 'back.out(3)' }, L[1] + 5.4, 0, 0);
  tl.fromTo('.th1k', { opacity: 0 }, { opacity: 1, each: 0.12, duration: 0.15, immediateRender: false }, L[1] + 5.4);
  tl.fromTo('#badge', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, L[1] + 7.0); A('#badge', { s: 0.2 }, { s: 1, duration: 0.5, ease: 'back.out(3)' }, L[1] + 7.0, 0, 0);
  tl.to('.lp', { opacity: 0, duration: 0.3 }, L[2] - 0.4);
  tl.to('#t1', { opacity: 0, duration: 0.3 }, L[2] - 0.4); tl.to('#badge', { opacity: 0, duration: 0.3 }, L[2] - 0.4);
  // ---- L3: story stage again: Krishna and Draupadi, the thread ring appears on her wrist
  tl.to('#g1', { opacity: 0, duration: 0.3 }, L[2] - 0.2); tl.to('#g3', { opacity: 1, duration: 0.3 }, L[2] - 0.2);
  tl.to('#krishnaG', { opacity: 1, duration: 0.3 }, L[2]); tl.to('#picFrame', { opacity: 1, duration: 0.3 }, L[2] + 0.2);
  A('#krishnaG', { x: -80 }, { x: 0, duration: 0.7, ease: 'power2.out' }, L[2], 0, 0);
  A('#picFrame', { s: 0.3 }, { s: 1, duration: 0.6, ease: 'back.out(2.5)' }, L[2] + 0.3, 130, 150);
  show('tgKr', L[2] + 0.6, L[2] + 3.0); show('tgDr', L[2] + 2.8, L[3] - 0.3);
  A('#dr-aR', { r: 0 }, { r: -35, duration: 0.5, ease: 'power2.out' }, L[2] + 4.2, 80, -182);
  tl.fromTo('#ring', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, L[2] + 5.2);
  tl.fromTo(X('#ring'), { x: 0, y: 0, s: 0.2 }, { x: 0, y: 0, s: 1, duration: 0.5, ease: 'back.out(3)', immediateRender: false }, L[2] + 5.2);
  A('#drG', { y: 0 }, { y: -8, ...loop(1.1) }, L[2], 0, 0);
  A('#krishnaG', { y: 0 }, { y: -6, ...loop(1.3) }, L[2] + 1, 0, 0);
  // ---- L4: Arjuna storms in, grabs the ring, throws it, sky darkens
  A('#arjG', { x: 0 }, { x: -470, duration: 1.0, ease: 'power2.out' }, L[3] + 0.1, 0, 0);
  show('tgAr', L[3] + 0.9, L[3] + 3.2);
  tl.to('#ar-br', { opacity: 1, duration: 0.1 }, L[3] + 1.1); tl.to('#ar-m1', { opacity: 0, duration: 0.1 }, L[3] + 1.1); tl.to('#ar-m2', { opacity: 1, duration: 0.1 }, L[3] + 1.1);
  tl.fromTo('#bub', { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, L[3] + 1.4); A('#bub', { s: 0.3 }, { s: 1, duration: 0.45, ease: 'back.out(3)' }, L[3] + 1.4, 0, 60);
  A('#ar-aL', { r: 0 }, { r: 40, duration: 0.4, ease: 'power2.out' }, L[3] + 3.4, -80, -182);
  tl.to('#storm', { opacity: 0.32, duration: 1.2 }, L[3] + 3.4);
  tl.to(X('#ring'), { x: -60, y: -240, r: 520, duration: 0.45, ease: 'power2.out', immediateRender: false }, L[3] + 3.8);
  tl.to(X('#ring'), { x: 520, y: -560, r: 1080, s: 0.6, duration: 0.9, ease: 'power1.in', immediateRender: false }, L[3] + 4.25);
  tl.to('#ring', { opacity: 0, duration: 0.3 }, L[3] + 4.8);
  tl.to('#dr-m1', { opacity: 0, duration: 0.1 }, L[3] + 4.0); tl.to('#dr-m2', { opacity: 1, duration: 0.1 }, L[3] + 4.0);
  tl.to('#bub', { opacity: 0, duration: 0.3 }, L[3] + 4.9);
  // ---- L5: Vyasa, 12 green tiles, 1 purple tile, 13 ఏళ్లు
  tl.to('#storm', { opacity: 0, duration: 0.5 }, L[4] - 0.1);
  tl.to('#g3', { opacity: 0, duration: 0.4 }, L[4] - 0.1); tl.to('#g5', { opacity: 1, duration: 0.4 }, L[4] - 0.1);
  A('#vyG', { x: -80 }, { x: 0, duration: 0.7, ease: 'power2.out' }, L[4] + 6.0, 0, 0);
  show('tgVy', L[4] + 6.2, L[5] - 0.3); tl.set('#vyG', { opacity: 0 }, 0); tl.to('#vyG', { opacity: 1, duration: 0.3 }, L[4] + 6.0);
  document.querySelectorAll('#g5 .tile').forEach((el, i) => {
    const at = i < 12 ? L[4] + 0.9 + i * 0.17 : L[4] + 4.0;
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, at);
    tl.fromTo(el.querySelector('.tin'), { scale: 0.3 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', transformOrigin: '0 0', immediateRender: false }, at);
  });
  tl.fromTo('#tot', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, L[4] + 6.0); A('#tot', { s: 0.4 }, { s: 1, duration: 0.5, ease: 'back.out(3)' }, L[4] + 6.0, 0, 0);
  // tiles start hidden
  tl.set('#g5 .tile', { opacity: 0 }, 0);
  // ---- L6: river, kalasam, picture, 5 betel leaves
  tl.to('#storm', { opacity: 0, duration: 0.6 }, L[5]);
  tl.to('#g5', { opacity: 0, duration: 0.4 }, L[5] - 0.1); tl.to('#g6', { opacity: 1, duration: 0.4 }, L[5] - 0.1);
  A('#kalG', { y: 40 }, { y: 0, duration: 0.7, ease: 'back.out(2)' }, L[5], 0, 0);
  show('tgKa', L[5] + 2.2, L[5] + 4.6);
  A('.dr', { y: -40, x: 0 }, { y: 120, each: 0.3, duration: 0.8, ease: 'power1.in', repeat: 3 }, L[5] + 2.4, 0, 0);
  tl.set('#drops', { x: 300, y: 310 }, 0);
  A('#picFrame2', { s: 0.3 }, { s: 1, duration: 0.6, ease: 'back.out(2.5)' }, L[5] + 4.2, 770, 480);
  tl.fromTo('.lf', { opacity: 0 }, { opacity: 1, each: 0.45, duration: 0.25, immediateRender: false }, L[5] + 6.0);
  A('.lf', { s: 0.2 }, { s: 1, each: 0.4, duration: 0.4, ease: 'back.out(3)' }, L[5] + 5.6, 0, 0);
  show('tgBe', L[5] + 5.6, L[6] - 0.3);
  A('#kalG', { y: 0 }, { y: -8, ...loop(1.4) }, L[5] + 1, 0, 0);
  // ---- L7: thread, knots, wrist ring, 13 chips
  tl.to('#g6', { opacity: 0, duration: 0.4 }, L[6] - 0.1); tl.to('#g7', { opacity: 1, duration: 0.4 }, L[6] - 0.1);
  tl.fromTo('#th7', { strokeDasharray: 1300, strokeDashoffset: 1300 }, { strokeDashoffset: 0, duration: 1.0, ease: 'power1.out', immediateRender: false }, L[6] + 0.1);
  A('.th7k', { s: 0 }, { s: 1, each: 0.22, duration: 0.35, ease: 'back.out(3)' }, L[6] + 0.8, 0, 0);
  tl.fromTo('.th7k', { opacity: 0 }, { opacity: 1, each: 0.22, duration: 0.15, immediateRender: false }, L[6] + 0.8);
  show('tgTu', L[6] + 0.2, L[6] + 3.6);
  tl.to('#t7', { opacity: 0, duration: 0.4 }, L[6] + 4.3);
  tl.set('#wrist', { opacity: 0 }, 0); tl.to('#wrist', { opacity: 1, duration: 0.4 }, L[6] + 4.5);
  A('#wrist', { s: 0.6 }, { s: 1.15, duration: 0.6, ease: 'back.out(2)' }, L[6] + 4.5, 0, 0);
  tl.set('#chips .chip', { opacity: 0 }, 0);
  tl.fromTo('#chips .chip', { opacity: 0 }, { opacity: 1, each: 0.13, duration: 0.2, immediateRender: false }, L[6] + 6.2);
  A('#chips .chip', { s: 0.2 }, { s: 1, each: 0.13, duration: 0.35, ease: 'back.out(3)' }, L[6] + 6.2, 0, 0);
  // ---- L8: Hanuman glows, lamps, flowers
  tl.to('#g7', { opacity: 0, duration: 0.4 }, L[7] - 0.1); tl.to('#g1', { opacity: 1, duration: 0.4 }, L[7] - 0.1);
  tl.fromTo('.lp', { opacity: 0 }, { opacity: 1, each: 0.12, duration: 0.2, immediateRender: false }, L[7]);
  A('.lp', { s: 0.3 }, { s: 1, each: 0.12, duration: 0.4, ease: 'back.out(3)' }, L[7], 0, 22);
  tl.fromTo('#sparks', { opacity: 0 }, { opacity: 1, duration: 0.3, yoyo: true, repeat: 3 }, L[7] + 0.2);
  A('#hanG', { s: 1 }, { s: 1.06, duration: 0.5, ease: 'back.out(3)' }, L[7], 540, 700);
  document.querySelectorAll('#flowers .fl').forEach((el, i) => {
    const t0 = L[7] + 0.1 + i * 0.17;
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, t0);
    tl.fromTo(X(el), { y: 0 }, { y: 1200, x: (i % 2 ? 40 : -40), duration: 2.4, ease: 'none', immediateRender: false }, t0);
  });
  show('tgHan', L[7] + 0.4, L[7] + 3.2);
}
