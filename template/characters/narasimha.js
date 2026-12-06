// Narasimha: lion-faced Maha Vishnu with a fiery mane, crown, chakra and conch, kind smile for the children.
const HERO = {
  headOrigin: '300 310',
  motion(tl, T, rep) {
    tl.fromTo('#nh-aR .spinR', { rotation: 0 }, { rotation: 360, transformOrigin: '50% 50%', duration: 3, ease: 'none', repeat: rep(3) }, 0);
    tl.fromTo('#nh-aL', { rotation: -4 }, { rotation: 4, transformOrigin: '50% 10%', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: rep(1.4) }, 0);
  },
  meaning(tl, t) {
    tl.to('#nh-sm', { scaleY: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, t);
  },
  chant(tl, t0, span) {
    tl.to('#halo', { scale: 1.05, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t0 + 0.2);
  },
  outro(tl, t0) {
    tl.to('#nh-aR', { y: -24, duration: 0.25, yoyo: true, repeat: 5 }, t0 + 0.3);
  }
};
