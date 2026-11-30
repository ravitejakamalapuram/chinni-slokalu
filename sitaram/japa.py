"""japa.py <index.html>: turns the built Sitaram 108 reel into the japa version (see build_japa.sh)."""
import sys
p = sys.argv[1]; h = open(p).read()
def sub(old, new):
    global h
    assert old in h, old[:60]
    h = h.replace(old, new, 1)
sub('<div class="sub">రండి, కలిసి 108 సార్లు జపిద్దాం</div>', '<div class="sub">కళ్ళు మూసుకుని, కలిసి 108 సార్లు జపిద్దాం</div>')
# one scene, the crowning, for the whole song; no per-scene captions
sub("document.getElementById('scn')", "{ const i = SC.ids.indexOf(11); SC.act = [SC.act[i]]; SC.cap = [['', '']]; SC.ids = [11]; SC.len = [108]; }\ndocument.getElementById('scn')")
sub('#cap .abs>div{', '#cap .abs{display:none}#cap .abs>div{')
sub('<div id="cap" class="abs"></div>', '<div id="cap" class="abs"><div class="pill">ప్రతి నామానికి కామెంట్‌లో “జై శ్రీరామ్” 🙏</div></div>')
sub('#cap{left:90px;top:1555px', '#cap{left:90px;top:1600px')
sub("tl.to(['#top', '#cnt'], ", "tl.to(['#top', '#cnt', '#cap'], ")
sub('#cap{', '#cap .pill{display:inline-block;background:#E63946;border:6px solid #2B1407;border-radius:40px;padding:8px 34px 2px;font-weight:800;font-size:40px;color:#fff;box-shadow:0 8px 0 rgba(0,0,0,.35)}#cap{')
# deities bigger, centred in the ring
sub("tl.set('#scn', { scale: 1.1, x: 0, transformOrigin: '50% 72%' }, a)", "tl.set('#scn', { scale: 1.3, x: 0, transformOrigin: '545px 1150px' }, a)")
# mala as a ring around the deities, guru bead at the bottom
sub("const bx = i => 70 + i * (940 / 107), by = i => 1705 + 90 * Math.pow((bx(i) - 540) / 470, 2) * -1 + 90;",
    "const RA = i => Math.PI * 2 * (i + 1) / 109, bx = i => 545 - 400 * Math.sin(RA(i)), by = i => 1150 + 400 * Math.cos(RA(i));")
sub('<g transform="translate(540 1885)">', '<g transform="translate(545 1572)">')
sub('r="6.5" fill="#6B4423"', 'r="9" fill="#6B4423"')
sub("{ attr: { r: 9, fill: '#FFD23F' }", "{ attr: { r: 13, fill: '#FFD23F' }")
sub("{ attr: { r: 7 }", "{ attr: { r: 10 }")
open(p, 'w').write(h)
