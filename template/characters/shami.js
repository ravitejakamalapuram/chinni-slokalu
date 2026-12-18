// Shami tree: the smiling holy tree of Dasara, feathery leaves, red-and-yellow thread on its trunk; golden leaves twinkle in the canopy.
const HERO = {
  headOrigin: '300 640',
  motion(tl, T, rep) {
    tl.fromTo('#leaves', { rotation: -2 }, { rotation: 2, svgOrigin: '300 300', duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: rep(1.6) }, 0);
    tl.fromTo('#goldLeaves', { opacity: 0.35 }, { opacity: 1, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: rep(0.9) }, 0);
    tl.fromTo('#armL', { rotation: 6 }, { rotation: -8, svgOrigin: '232 420', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: rep(1.2) }, 0);
    tl.fromTo('#armR', { rotation: -6 }, { rotation: 8, svgOrigin: '368 420', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: rep(1.2) }, 0.6);
    tl.fromTo('#rangoli', { scale: 1 }, { scale: 1.03, svgOrigin: '300 664', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: rep(1.8) }, 0);
    for (let k = 3; k < T; k += 6.5) {
      tl.to('#pupils', { x: -5, y: -3, duration: 0.25 }, k);
      tl.to('#pupils', { x: 5, y: -3, duration: 0.35 }, k + 1.1);
      tl.to('#pupils', { x: 0, y: 0, duration: 0.25 }, k + 2.2);
    }
  },
  meaning(tl, t) {
    tl.to('#goldLeaves', { scale: 1.08, svgOrigin: '300 170', duration: 0.3, yoyo: true, repeat: 1, ease: 'back.out(2)' }, t);
    tl.to('#smile', { scaleY: 1.5, svgOrigin: '300 446', duration: 0.25, yoyo: true, repeat: 1 }, t);
  },
  chant(tl, t0, span) {
    tl.to(['#armL', '#armR'], { y: -14, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 1 }, t0 + 0.2);
    tl.to(['#armL', '#armR'], { y: -14, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 1 }, t0 + span * 0.5);
  },
  outro(tl, t0) {
    tl.to('#goldLeaves', { y: -20, duration: 0.25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, t0 + 0.3);
    tl.to(['#armL', '#armR'], { y: -24, duration: 0.2, yoyo: true, repeat: 7 }, t0 + 0.3);
  }
};
