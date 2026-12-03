#!/usr/bin/env node
// Render a "meaning" Reel: node meaning/render.js <reel dir> [out.mp4] [--still T ...]
// <reel dir>/spec.json gives the art scenes, the hook, the lines (verse, meaning, English) with times and the end card.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), url = require('url');
(async () => {
  const args = process.argv.slice(2), dir = path.resolve(args.shift());
  const spec = JSON.parse(fs.readFileSync(path.join(dir, 'spec.json'), 'utf8'));
  const si = args.indexOf('--still'), stills = si >= 0 ? args.splice(si).slice(1).map(Number) : [];
  const out = path.resolve(args[0] || path.join(dir, 'out.mp4')), fps = 30;
  (spec.scenes || []).forEach(s => { s.img = url.pathToFileURL(path.join(dir, s.img)).href; });
  if (spec.scene) spec.scene = url.pathToFileURL(path.join(dir, spec.scene)).href;
  spec.svg = {};   // shared Chinni characters, inlined so the scene can animate their parts
  for (const c of spec.characters || []) spec.svg[c] = fs.readFileSync(path.join(__dirname, '../template/characters', c + '.svg'), 'utf8');
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto(url.pathToFileURL(path.join(__dirname, 'page.html')).href);
  await pg.evaluate(s => setup(s), spec);
  const shot = async t => { await pg.evaluate(t => render(t), t); return pg.screenshot({ type: 'jpeg', quality: 93 }); };
  if (stills.length) {
    for (const t of stills) fs.writeFileSync(path.join(dir, `still-${t.toFixed(1)}.jpg`), await shot(t));
    return b.close();
  }
  const D = spec.duration, ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-ss', String(spec.audioStart || 0), '-i', path.join(dir, spec.audio), '-t', String(D),
    '-af', `apad,afade=t=out:st=${D - 1.2}:d=1.2`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20',
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let k = 0; k < Math.round(D * fps); k++) {
    if (!ff.stdin.write(await shot(k / fps))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  console.log('wrote', out);
})();
