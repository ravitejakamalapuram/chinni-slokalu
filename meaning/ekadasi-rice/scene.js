// Why we skip rice on Vaikuntha Ekadashi (Padma Purana: Papa Purusha hides in grains).
// L1 rice bowl steams, red cross appears; L2 Vishnu glows, lamps; L3 little grey Papa Purusha walks in crying;
// L4 Vishnu smiles, Papa hops into the rice; L5 cross on the bowl; L6 bowl swaps for fruit and milk.
function pre(svg, p) {
  return svg.replace(/id="([^"]+)"/g, `id="${p}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}-$1)`);
}
async function buildScene(art, tl, S) {
  const L = S.lines.map(l => l.from), END = S.end.from, D = S.duration;
  art.innerHTML = `
  <svg viewBox="0 0 1080 1080" overflow="visible" stroke="#3A2416" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <defs><radialGradient id="sun"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".6" stop-color="#FFE3A3" stop-opacity=".8"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient></defs>
    <g id="cam">
      <circle id="sunGlow" cx="540" cy="330" r="420" fill="url(#sun)" stroke="none"/>
      <g id="clouds" fill="#FFFFFF"><path id="cl1" d="M90 180 q10-40 55-38 q20-35 65-20 q45-5 50 35 q30 5 25 30 h-215 q-20-5 20-7z"/><path id="cl2" d="M800 120 q10-34 48-32 q18-30 56-17 q38-4 42 30 q26 4 21 26 h-184 q-17-4 17-7z"/></g>
      <ellipse cx="540" cy="975" rx="470" ry="60" fill="#E2D6BF" stroke="none"/>
      <path d="M60 900 Q100 770 540 755 Q980 770 1020 900 Q1020 965 540 970 Q60 965 60 900z" fill="#A6CF72"/>
      <g id="viG"></g>
      <g id="lamps"></g>
      <g id="bowl">
        <ellipse cx="760" cy="905" rx="150" ry="26" fill="#E2D6BF" stroke="none"/>
        <path id="mound" d="M640 835 Q660 745 760 735 Q860 745 880 835z" fill="#FFFFFF"/>
        <g id="grains" fill="#FFF3D6" stroke-width="3"><ellipse cx="715" cy="790" rx="10" ry="5" transform="rotate(-20 715 790)"/><ellipse cx="760" cy="765" rx="10" ry="5" transform="rotate(15 760 765)"/><ellipse cx="805" cy="795" rx="10" ry="5" transform="rotate(-10 805 795)"/><ellipse cx="740" cy="815" rx="10" ry="5"/><ellipse cx="790" cy="820" rx="10" ry="5" transform="rotate(25 790 820)"/></g>
        <path d="M625 830 H895 Q890 905 760 912 Q630 905 625 830z" fill="#E8742A"/><path d="M640 850 H880" stroke="#F6C343" stroke-width="8" fill="none"/>
        <g id="steam" fill="none" stroke="#FFFFFF" stroke-width="9" opacity=".9"><path d="M720 720 q-18-30 0-55 q18-25 0-50"/><path d="M770 715 q-18-30 0-55 q18-25 0-50"/><path d="M820 720 q-18-30 0-55 q18-25 0-50"/></g>
        <g id="cross" opacity="0" stroke="#D93A2B" stroke-width="22"><path d="M680 700 L840 880 M840 700 L680 880"/></g>
      </g>
      <g id="fruit" opacity="0">
        <ellipse cx="760" cy="905" rx="150" ry="26" fill="#E2D6BF" stroke="none"/>
        <path d="M630 830 H890 Q880 910 760 915 Q640 910 630 830z" fill="#C98A4B"/><path d="M640 855 H880 M645 880 H875" stroke="#A8693A" stroke-width="5" fill="none"/>
        <circle cx="700" cy="805" r="38" fill="#E5472F"/><path d="M700 767 q8-18 24-18" fill="none" stroke="#6B8E23"/>
        <path d="M770 830 q-50-70 20-95 q45-5 30 30 q-10 40-50 65z" fill="#F6D84A"/>
        <circle cx="840" cy="810" r="34" fill="#F29A2E"/>
        <path d="M930 770 h60 l-8 90 h-44z" fill="#FFFFFF"/><path d="M936 790 h48 l-5 66 h-38z" fill="#F4F1EA" stroke="none"/>
      </g>
      <g id="papa" transform="translate(-200 835)">
        <g id="papaI">
          <ellipse cx="0" cy="55" rx="55" ry="12" fill="#CFC2A8" stroke="none"/>
          <path d="M-62 40 Q-70-30 0-45 Q70-30 62 40 Q40 62 0 60 Q-40 62 -62 40z" fill="#7C7490"/>
          <path d="M-30-40 l-12-30 l24 14z M30-40 l12-30 l-24 14z" fill="#7C7490"/>
          <circle cx="-22" cy="-5" r="13" fill="#FFFFFF"/><circle cx="22" cy="-5" r="13" fill="#FFFFFF"/>
          <circle id="pL" cx="-22" cy="0" r="6" fill="#3A2416"/><circle id="pR" cx="22" cy="0" r="6" fill="#3A2416"/>
          <path id="sad" d="M-16 38 q16-14 32 0" fill="none"/><path id="grin" d="M-18 28 q18 18 36 0" fill="none" opacity="0"/>
          <path id="tear" d="M-30 14 q-10 22 0 28 q10-6 0-28z" fill="#8EC9F0" stroke-width="3"/>
        </g>
      </g>
      <g id="sparks" opacity="0" fill="#F6C343" stroke="none"><circle cx="700" cy="720" r="9"/><circle cx="830" cy="700" r="7"/><circle cx="760" cy="670" r="10"/><circle cx="880" cy="760" r="6"/><circle cx="650" cy="760" r="6"/></g>
    </g>
    <g id="tags"></g>
  </svg>`;
  const $ = s => art.querySelector(s);
  $('#viG').innerHTML = pre(S.svg.vishnu, 'vi').replace('<svg', '<svg overflow="visible" x="215" y="-70" width="650" height="834"');
  for (let k = 0; k < 5; k++) $('#lamps').insertAdjacentHTML('beforeend', `<g class="lp" transform="translate(${130 + k * 200} 700)" opacity="0"><ellipse rx="34" ry="14" cy="22" fill="#E0A82E"/><path d="M0-30 q16 26 0 44 q-16-18 0-44z" fill="#FFB020"/></g>`);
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
  const tag = (id, text, x, y) => $('#tags').insertAdjacentHTML('beforeend', `<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g class="tagi"><rect x="${-text.length * 13 - 22}" y="-30" width="${text.length * 26 + 44}" height="58" rx="29" fill="#FFF8EC" stroke="#E8742A" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Baloo Tammudu 2" font-weight="800" font-size="34" fill="#E8742A" stroke="none">${text}</text></g></g>`);
  tag('tagRice', 'అన్నం', 760, 640); tag('tagVishnu', 'శ్రీ మహావిష్ణువు', 540, 40); tag('tagPapa', 'పాపపురుషుడు', 330, 700);
  const show = (id, a, b) => { tl.fromTo('#' + id, { opacity: 0 }, { opacity: 1, duration: 0.3 }, a).to('#' + id, { opacity: 0, duration: 0.25 }, b); A(`#${id} .tagi`, { s: 0.5 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, a); };
  show('tagRice', 1.2, L[1] - 0.3); show('tagVishnu', L[1] + 0.8, L[2] - 0.3); show('tagPapa', L[2] + 3.2, L[3] - 0.2);

  const rep = d => Math.ceil(D / d), loop = d => ({ duration: d, yoyo: true, repeat: rep(d), ease: 'sine.inOut' });
  A('#cl1', { x: 0 }, { x: 120, duration: D, ease: 'none' }, 0); A('#cl2', { x: 0 }, { x: -110, duration: D, ease: 'none' }, 0);
  A('#sunGlow', { s: 0.96 }, { s: 1.04, ...loop(2.5) }, 0, 540, 330);
  A('#viG', { y: 0 }, { y: -6, ...loop(2) }, 0);
  A('#steam', { y: 0 }, { y: -14, ...loop(1.2) }, 0);
  const cam = X('#cam', 540, 560);
  tl.fromTo(cam, { s: 1 }, { s: 1.05, duration: L[1], ease: 'sine.inOut' }, 0);
  tl.to(cam, { s: 1.0, duration: D - L[1] - 4, ease: 'sine.inOut' }, L[1]);
  // L1: red cross flashes on the rice, then fades (the question)
  tl.fromTo('#cross', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 3.4).to('#cross', { opacity: 0, duration: 0.3 }, L[1] - 0.3);
  // L2: lamps light up, Vishnu glows
  A('.lp', { s: 0.3 }, { s: 1, each: 0.25, duration: 0.5, ease: 'back.out(3)' }, L[1] + 0.2, 0, 22);
  tl.fromTo('.lp', { opacity: 0 }, { opacity: 1, each: 0.25, duration: 0.3 }, L[1] + 0.2);
  tl.to('#sunGlow', { opacity: 0.6, duration: 0.8, yoyo: true, repeat: 1 }, L[1] + 1);
  // L3: Papa walks in, sobbing
  A('#papa', { x: 0 }, { x: 560, duration: 3, ease: 'power1.out' }, L[2] + 0.2);
  A('#papaI', { y: 0 }, { y: -10, ...loop(0.35) }, L[2] + 0.2, 0, 40);
  A('#tear', { sy: 0.4, y: -6 }, { sy: 1.2, y: 10, ...loop(0.5) }, L[2] + 0.2, -30, 14);
  // L4: Vishnu smiles; Papa hops into the rice and sparkles; the sad face turns to a grin
  A('#vi-smile', { sy: 1 }, { sy: 1.5, duration: 0.3, yoyo: true, repeat: 1 }, L[3] + 0.4, 300, 360);
  tl.to('#sad', { opacity: 0, duration: 0.2 }, L[3] + 3.2).to('#grin', { opacity: 1, duration: 0.2 }, L[3] + 3.2).to('#tear', { opacity: 0, duration: 0.2 }, L[3] + 3.2);
  tl.fromTo(X('#papa'), { x: 560, y: 0 }, { x: 1010, duration: 1.1, ease: 'power1.inOut', immediateRender: false }, L[3] + 3.4);
  tl.to(X('#papa'), { y: -150, duration: 0.55, ease: 'power2.out', yoyo: true, repeat: 1 }, L[3] + 3.4);
  tl.fromTo(X('#papa', 0, 40), { s: 1 }, { s: 0.1, duration: 0.5, ease: 'power2.in', immediateRender: false }, L[3] + 4.3);
  tl.fromTo('#papa', { opacity: 1 }, { opacity: 0, duration: 0.25 }, L[3] + 4.55);
  tl.fromTo('#sparks', { opacity: 0 }, { opacity: 1, duration: 0.2, yoyo: true, repeat: 1 }, L[3] + 4.6);
  A('#sparks', { s: 0.6 }, { s: 1.2, duration: 0.6 }, L[3] + 4.6, 760, 720);
  A('#mound', { sy: 1 }, { sy: 1.12, duration: 0.2, yoyo: true, repeat: 1 }, L[3] + 4.55, 760, 835);
  // L5: big cross on the rice
  A('#cross', { s: 0.4 }, { s: 1, duration: 0.4, ease: 'back.out(3)' }, L[4] + 0.2, 760, 790);
  tl.fromTo('#cross', { opacity: 0 }, { opacity: 1, duration: 0.2 }, L[4] + 0.2);
  // L6: rice out, fruit and milk in
  tl.to('#bowl', { opacity: 0, duration: 0.3 }, L[5] + 0.2).to('#fruit', { opacity: 1, duration: 0.3 }, L[5] + 0.4);
  A('#fruit', { y: 40 }, { y: 0, duration: 0.5, ease: 'back.out(2)' }, L[5] + 0.4);
}
