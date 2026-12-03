// Karpura Gauram, meaning Reel. One picture that grows line by line:
// L1 camphor flame lit, Shiva glows white as camphor; L2 the snake king rises, the world (samsara) appears;
// L3 a lotus blooms in his heart and spring flowers pop up; L4 Bhavani (Parvati) joins him, petals fall.
function pre(svg, p) {   // give one character's ids a prefix so two characters can share the page
  return svg.replace(/id="([^"]+)"/g, `id="${p}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}-$1)`);
}
async function buildScene(art, tl, S) {
  const L = S.lines.map(l => l.from), END = S.end.from, D = S.duration;
  art.innerHTML = `
  <svg viewBox="0 0 1080 1080" overflow="visible" stroke="#3A2416" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <radialGradient id="sun"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".6" stop-color="#FFE3A3" stop-opacity=".8"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>
      <radialGradient id="camphorG"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#EAF4FF" stop-opacity=".9"/><stop offset="1" stop-color="#EAF4FF" stop-opacity="0"/></radialGradient>
    </defs>
    <g id="cam">
      <circle id="sunGlow" cx="540" cy="360" r="380" fill="url(#sun)" stroke="none"/>
      <g id="clouds" fill="#FFFFFF">
        <path id="cl1" d="M90 250 q10-40 55-38 q20-35 65-20 q45-5 50 35 q30 5 25 30 h-215 q-20-5 20-7z"/>
        <path id="cl2" d="M800 170 q10-34 48-32 q18-30 56-17 q38-4 42 30 q26 4 21 26 h-184 q-17-4 17-7z"/>
      </g>
      <g id="peaks">
        <path d="M210 640 L380 300 L550 640z" fill="#B9C4D6"/><path d="M380 300 L330 400 L360 390 L380 420 L405 385 L430 400z" fill="#FFFFFF"/>
        <path d="M530 640 L700 330 L870 640z" fill="#AEBBD0"/><path d="M700 330 L652 420 L682 410 L700 440 L722 405 L748 420z" fill="#FFFFFF"/>
        <path d="M340 660 L540 220 L740 660z" fill="#C7D0E0"/><path d="M540 220 L482 345 L515 330 L540 368 L566 330 L598 345z" fill="#FFFFFF"/>
      </g>
      <ellipse cx="540" cy="930" rx="470" ry="70" fill="#E2D6BF" stroke="none"/>
      <path id="hill" d="M90 880 Q120 690 540 670 Q960 690 990 880 Q990 930 540 935 Q90 930 90 880z" fill="#A6CF72"/>
      <path d="M110 885 Q540 960 970 885" fill="none" stroke="#86B455" stroke-width="10"/>
      <g id="treeL"><rect x="150" y="700" width="22" height="110" rx="8" fill="#8A5A36"/><circle cx="161" cy="680" r="70" fill="#7DB84F"/><circle cx="130" cy="700" r="40" fill="#8CC65C"/></g>
      <g id="treeR"><rect x="905" y="705" width="22" height="105" rx="8" fill="#8A5A36"/><circle cx="916" cy="685" r="66" fill="#F2A93B"/><circle cx="946" cy="705" r="38" fill="#F6BC5A"/></g>
      <g id="world" opacity="0">
        <circle cx="250" cy="400" r="62" fill="#7EC4E8"/>
        <path d="M210 370 q20-25 45-10 q15 20-5 35 q-25 10-40-25z M260 425 q25-10 35 10 q-5 22-30 15z" fill="#8CC65C"/>
        <g id="orbit" fill="#F6C343" stroke="none"><circle cx="250" cy="320" r="8"/><circle cx="330" cy="400" r="6"/><circle cx="170" cy="410" r="6"/></g>
      </g>
      <g id="springFlowers"></g>
      <g id="shivaG"></g>
      <g id="lotus" opacity="0">
        <circle cx="540" cy="575" r="64" fill="#FFD6E2" stroke="none" opacity=".6"/>
        <g id="petals"></g><circle cx="540" cy="567" r="11" fill="#F6C343"/>
      </g>
      <g id="durgaG" opacity="0"></g>
      <g id="aarti" opacity="0">
        <circle id="camphorGlow" cx="380" cy="790" r="75" fill="url(#camphorG)" stroke="none"/>
        <path d="M300 830 Q380 870 460 830 Q460 845 380 862 Q300 845 300 830z" fill="#E0A82E"/>
        <ellipse cx="380" cy="830" rx="80" ry="18" fill="#F6C343"/>
        <path id="flame" d="M380 735 Q405 780 392 812 Q380 822 368 812 Q355 780 380 735z" fill="#FFFFFF" stroke="#9FC3E8"/>
        <path d="M380 765 Q390 790 383 806 Q380 810 377 806 Q370 790 380 765z" fill="#CFE6FF" stroke="none"/>
      </g>
      <g id="butterflies" opacity="0"></g>
    </g>
    <g id="tags"></g>
    <g id="rain" opacity="0"></g>
  </svg>`;
  const NS = 'http://www.w3.org/2000/svg', $ = s => art.querySelector(s);
  const put = (id, svg, x, y, w) => {   // nest a character svg at x,y with width w
    const g = $(id); g.innerHTML = svg.replace('<svg', `<svg x="${x}" y="${y}" width="${w}" height="${w * 770 / 600}"`);
  };
  put('#shivaG', pre(S.svg.shiva.replace(/#5B8DEF/gi, '#EEF2F8'), 'sh'), 290, 120, 500);
  put('#durgaG', pre(S.svg.durga, 'du'), 610, 250, 400);
  $('#sh-seat').setAttribute('opacity', '0');   // the hill is his seat here
  $('#du-seat').setAttribute('opacity', '0');
  // lotus petals and spring flowers
  for (let k = 0; k < 8; k++) $('#petals').insertAdjacentHTML('beforeend', `<ellipse cx="540" cy="545" rx="14" ry="32" fill="${k % 2 ? '#F7A1BB' : '#FBC2D3'}" transform="rotate(${k * 45} 540 575)"/>`);
  const fl = [[230, 880], [330, 905], [430, 915], [650, 915], [760, 905], [860, 880], [180, 840], [900, 845], [560, 925]];
  fl.forEach(([x, y], k) => $('#springFlowers').insertAdjacentHTML('beforeend', `<g class="fl" transform="translate(${x} ${y})"><g class="fli">${[0, 72, 144, 216, 288].map(r => `<circle cx="0" cy="-12" r="9" fill="${['#F7A1BB', '#F6C343', '#FFFFFF'][k % 3]}" transform="rotate(${r})" stroke-width="3"/>`).join('')}<circle r="6" fill="#E8742A" stroke-width="3"/></g></g>`));
  [[300, 560], [800, 520]].forEach(([x, y]) => $('#butterflies').insertAdjacentHTML('beforeend', `<g class="bf" transform="translate(${x} ${y})"><g class="bfi"><path d="M0 0 q-30-30-34 0 q4 22 34 0 q30-30 34 0 q-4 22-34 0z" fill="#9AD0F5" stroke-width="4"/></g></g>`));
  for (let k = 0; k < 18; k++) $('#rain').insertAdjacentHTML('beforeend', `<ellipse class="pt" cx="${60 + (k * 137) % 960}" cy="-40" rx="10" ry="16" fill="${k % 2 ? '#F7A1BB' : '#F6C343'}" stroke="none"/>`);

  // Transforms: our own helper, not GSAP's svgOrigin (it went wrong under a moving camera).
  // Each element keeps a state {x, y, s, sx, sy, r, k} around its pivot (cx, cy) in its own coordinates;
  // tweens change the state and after every seek the page calls sceneAfter() to write all transforms.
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
  // labels: inside the picture, so they follow the camera
  const tag = (id, text, x, y) => $('#tags').insertAdjacentHTML('beforeend', `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="tagi"><rect x="${-text.length * 13 - 22}" y="-30" width="${text.length * 26 + 44}" height="58" rx="29" fill="#FFF8EC" stroke="#E8742A" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="34" fill="#E8742A" stroke="none">${text}</text></g></g>`);
  tag('tagCamphor', 'కర్పూరం', 380, 905); tag('tagSnake', 'నాగరాజు', 760, 470); tag('tagWorld', 'లోకం', 250, 510);
  tag('tagLotus', 'హృదయ కమలం', 540, 665); tag('tagBhavani', 'భవాని', 820, 300);
  const show = (id, a, b) => { tl.fromTo('#' + id, { opacity: 0 }, { opacity: 1, duration: 0.3 }, a).to('#' + id, { opacity: 0, duration: 0.25 }, b); A(`#${id} .tagi`, { s: 0.5 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, a); };
  show('tagCamphor', L[0] + 1.4, L[1] - 0.3); show('tagSnake', L[1] + 3.4, L[2] - 0.3); show('tagWorld', L[1] + 1, L[2] - 0.3);
  show('tagLotus', L[2] + 1.4, L[3] - 0.5); show('tagBhavani', L[3] + 1.2, END - 0.2);

  // idle life, whole Reel
  const rep = d => Math.ceil(D / d), loop = d => ({ duration: d, yoyo: true, repeat: rep(d), ease: 'sine.inOut' });
  A('#cl1', { x: 0 }, { x: 120, duration: D, ease: 'none' }, 0); A('#cl2', { x: 0 }, { x: -110, duration: D, ease: 'none' }, 0);
  A('#treeL', { r: -2 }, { r: 2, ...loop(1.8) }, 0, 161, 810); A('#treeR', { r: 2 }, { r: -2, ...loop(2.1) }, 0, 916, 810);
  A('#sunGlow', { s: 0.96 }, { s: 1.04, ...loop(2.5) }, 0, 540, 360);
  A('#shivaG', { y: 0 }, { y: -6, ...loop(1.6) }, 0);
  A('#sh-snakeHead', { r: -8 }, { r: 8, ...loop(1.4) }, 0, 386, 444);
  A('#sh-damaru', { r: -12 }, { r: 12, ...loop(0.35) }, 0, 130, 236);
  A('#sh-ganga', { k: -4 }, { k: 4, ...loop(0.6) }, 0, 330, 100);
  tl.fromTo('#sh-moon', { opacity: 0.8 }, { opacity: 1, duration: 1.5, yoyo: true, repeat: rep(1.5) }, 0);
    // camera: slow push-in, then lean toward what each line names
  const cam = X('#cam', 540, 560);
  tl.fromTo(cam, { s: 1 }, { s: 1.06, duration: L[1], ease: 'sine.inOut' }, 0);

  // L1 karpura gauram, karunavataram: camphor lit, Shiva glows white
  tl.fromTo('#aarti', { opacity: 0 }, { opacity: 1, duration: 0.4 }, L[0] + 0.6);
  A('#aarti', { y: 40 }, { y: 0, duration: 0.5, ease: 'back.out(2)' }, L[0] + 0.6);
  A('#flame', { sy: 0.85 }, { sy: 1.12, ...loop(0.18) }, L[0] + 0.6, 380, 815);
  tl.fromTo('#camphorGlow', { opacity: 0 }, { opacity: 1, duration: 0.8 }, L[0] + 1);
  A('#camphorGlow', { s: 0.5 }, { s: 1, duration: 0.8 }, L[0] + 1, 380, 790);
  const halo = X('#sh-halo', 300, 260);
  tl.to(halo, { s: 1.12, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, L[0] + 2);
  tl.to('#sunGlow', { opacity: 0.55, duration: 1 }, L[0] + 2);
  const smile = X('#sh-smile', 300, 360);
  tl.to(smile, { sy: 1.5, duration: 0.3, yoyo: true, repeat: 1 }, L[0] + 3.6);
  // L2 samsara saram, bhujagendra haram: the world appears, camera leans to the snake king
  tl.to(cam, { s: 1.14, x: -30, y: 20, duration: 1.2, ease: 'power2.inOut' }, L[1]);
  tl.fromTo('#world', { opacity: 0 }, { opacity: 1, duration: 0.4 }, L[1] + 0.3);
  A('#world', { s: 0.3 }, { s: 1, duration: 0.6, ease: 'back.out(2)' }, L[1] + 0.3, 250, 400);
  A('#orbit', { r: 0 }, { r: 360 * 4, duration: 16, ease: 'none' }, L[1] + 0.3, 250, 400);
  tl.to(X('#sh-snakeHead'), { y: -28, duration: 0.3, yoyo: true, repeat: 3, ease: 'power1.inOut' }, L[1] + 3.6);
  tl.to('#sunGlow', { opacity: 1, duration: 1 }, L[1]);
  // L3 sada vasantam hridayaravinde: lotus blooms in his heart, spring flowers, butterflies
  tl.to(cam, { s: 1.12, x: 0, y: -20, duration: 1.2, ease: 'power2.inOut' }, L[2] - 0.3);
  const lotus = X('#lotus', 540, 575);
  tl.fromTo('#lotus', { opacity: 0 }, { opacity: 1, duration: 0.3 }, L[2] + 0.4);
  tl.fromTo(lotus, { s: 0 }, { s: 0.75, duration: 0.8, ease: 'back.out(1.8)' }, L[2] + 0.4);
  A('#petals', { r: -40 }, { r: 0, duration: 1.2, ease: 'power2.out' }, L[2] + 0.4, 540, 575);
  tl.to(lotus, { sx: 1.08, sy: 1.08, duration: 0.9, yoyo: true, repeat: 8, ease: 'sine.inOut' }, L[2] + 1.3);
  art.querySelectorAll('.fl').forEach((f, k) => {
    tl.fromTo(X(f), { s: 0 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, L[2] + 1.6 + k * 0.18);
    A(f.firstChild, { r: 0 }, { r: 20, ...loop(1) }, L[2] + 1.6);
  });
  tl.to('#butterflies', { opacity: 1, duration: 0.4 }, L[2] + 2.2);
  A('.bfi', { sx: 1 }, { sx: 0.3, ...loop(0.15) }, L[2] + 2.2);
  art.querySelectorAll('.bf').forEach((b, k) => tl.to(X(b), { x: 160, y: -90, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: 2 }, L[2] + 2.2 + k * 0.5));
  tl.to('#butterflies', { opacity: 0, duration: 0.4 }, L[3] - 0.5);
  tl.to('#world', { opacity: 0, duration: 0.4 }, L[3] - 0.4);
  // L4 bhavam bhavani sahitam namami: Bhavani joins him, petals fall
  tl.to(cam, { s: 1, x: 0, y: 0, duration: 1.2, ease: 'power2.inOut' }, L[3] - 0.4);
  tl.to(X('#shivaG'), { x: -150, duration: 1, ease: 'power2.inOut' }, L[3] - 0.2);
  tl.to(lotus, { x: -150, duration: 1, ease: 'power2.inOut' }, L[3] - 0.2);
  tl.fromTo('#durgaG', { opacity: 0 }, { opacity: 1, duration: 0.6 }, L[3] + 0.1);
  A('#durgaG', { x: 260 }, { x: 0, duration: 1, ease: 'back.out(1.4)' }, L[3] + 0.1);
  A('#du-lionTail', { r: -10 }, { r: 10, ...loop(0.5) }, L[3], 540, 470);
  tl.to(X('#du-smile', 300, 350), { sy: 1.4, duration: 0.3, yoyo: true, repeat: 1 }, L[3] + 1.4);
  tl.set('#rain', { opacity: 1 }, L[3] + 0.8);
  art.querySelectorAll('.pt').forEach((p, k) => A(p, { x: 0, y: 0, r: 0 }, { x: (k % 3 - 1) * 60, y: 1250, r: 360, duration: 5 + (k % 4), ease: 'none', repeat: 2 }, L[3] + 0.8 + (k % 6) * 0.4, +p.getAttribute('cx'), -40));
  // end: hold the full picture and bring the camera in a little
  tl.to(cam, { s: 1.05, duration: D - END, ease: 'sine.inOut' }, END);
  window.sceneAfter();
}
