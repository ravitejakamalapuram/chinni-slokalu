// Kumara (Subrahmanya): rosy young Kumara with six faces (two peeking at the sides), peacock feather and Vel.
const HERO = {
  headOrigin: '300 300',
  motion(tl, T, rep) {
    tl.fromTo('#feather', { rotation: 12 }, { rotation: 24, transformOrigin: '50% 100%', duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: rep(0.9) }, 0);
    tl.fromTo('#vel', { rotation: -3 }, { rotation: 3, transformOrigin: '50% 100%', duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: rep(1.3) }, 0);
  },
  meaning(tl, t) {
    tl.to('#kh-sm', { scaleY: 1.5, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1 }, t);
  },
  chant(tl, t0, span) {
    tl.to('#sides', { scale: 1.06, transformOrigin: '50% 50%', duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t0 + 0.2);
  },
  outro(tl, t0) {
    tl.to('#vel', { y: -30, duration: 0.25, yoyo: true, repeat: 5 }, t0 + 0.3);
  }
};
