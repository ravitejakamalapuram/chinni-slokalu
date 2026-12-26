// Tulasi: motion for the hero drawing; shared motion lives in template.html.
const HERO = {
  headOrigin: '300 400',
  motion(tl, T, rep) { tl.fromTo('#body', { scale: 0.98 }, { scale: 1.03, svgOrigin: '300 620', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: rep(1.4) }, 0); },
  meaning(tl, t) { tl.to('#body', { scale: 1.1, svgOrigin: '300 620', duration: 0.3, yoyo: true, repeat: 1, ease: 'back.out(2)' }, t); },
  chant(tl, t0, span) { [0.2, span * 0.5].forEach(k => tl.to('#body', { y: -18, duration: 0.4, yoyo: true, repeat: 1 }, t0 + k)); },
  outro(tl, t0) { tl.to('#body', { y: -30, duration: 0.22, yoyo: true, repeat: 7 }, t0 + 0.3); }
};
