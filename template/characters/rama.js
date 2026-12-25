// Rama: young blue Rama with his bow (the ST.RAMA figure). Shared motion lives in the reel html.
const HERO = {
  headOrigin: '0 10',
  motion(tl, T, rep) { tl.fromTo('#rm-aR', { rotation: -3 }, { rotation: 3, transformOrigin: '20% 5%', duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: rep(1.3) }, 0); },
  meaning(tl, t) { tl.to('#rm-aL', { rotation: 40, transformOrigin: '80% 5%', duration: 0.25, yoyo: true, repeat: 1 }, t); },
  chant(tl, t0) { tl.to('#rm-aR', { rotation: -12, transformOrigin: '20% 5%', duration: 0.4, yoyo: true, repeat: 3 }, t0 + 0.2); },
  outro(tl, t0) { tl.to('#rm-aL', { rotation: 110, transformOrigin: '80% 5%', duration: 0.25, yoyo: true, repeat: 7 }, t0 + 0.3); }
};
