// Kalash: a smiling brass pot of holy water with mango leaves; river ribbons flow into it.
const HERO = {
  headOrigin: '300 440',
  motion(tl, T, rep) {
    tl.fromTo('#splash', { y: 0, opacity: 0.9 }, { y: -26, opacity: 0.3, duration: 0.8, ease: 'sine.out', repeat: rep(0.8) }, 0);
    tl.fromTo('#ribbons', { opacity: 0.55 }, { opacity: 1, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: rep(0.9) }, 0);
    tl.fromTo('#leaves', { rotation: -3 }, { rotation: 3, svgOrigin: '300 262', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: rep(1.4) }, 0);
    tl.fromTo('#armL', { rotation: 6 }, { rotation: -10, svgOrigin: '148 420', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: rep(1.1) }, 0);
    tl.fromTo('#armR', { rotation: -6 }, { rotation: 10, svgOrigin: '452 420', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: rep(1.1) }, 0.55);
    tl.fromTo('#rangoli', { scale: 1 }, { scale: 1.03, svgOrigin: '300 664', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: rep(1.8) }, 0);
    for (let k = 3; k < T; k += 6.5) {
      tl.to('#pupils', { x: -6, y: -4, duration: 0.25 }, k);
      tl.to('#pupils', { x: 6, y: -4, duration: 0.35 }, k + 1.1);
      tl.to('#pupils', { x: 0, y: 0, duration: 0.25 }, k + 2.2);
    }
  },
  meaning(tl, t) {
    tl.to('#water', { scale: 1.2, svgOrigin: '300 266', duration: 0.3, yoyo: true, repeat: 1, ease: 'back.out(2)' }, t);
    tl.to('#smile', { scaleY: 1.5, svgOrigin: '300 450', duration: 0.25, yoyo: true, repeat: 1 }, t);
  },
  chant(tl, t0, span) {
    tl.to(['#armL', '#armR'], { y: -14, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 1 }, t0 + 0.2);
    tl.to(['#armL', '#armR'], { y: -14, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 1 }, t0 + span * 0.5);
  },
  outro(tl, t0) {
    tl.to('#splash', { scale: 1.4, svgOrigin: '300 200', duration: 0.25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, t0 + 0.3);
    tl.to(['#armL', '#armR'], { y: -24, duration: 0.2, yoyo: true, repeat: 7 }, t0 + 0.3);
  }
};
