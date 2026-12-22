# Builds spec.json (and voice.mp3 when audio/l0..l17.mp3 exist). Without audio it uses stand-in timings for stills.
import json, os, subprocess
here = os.path.dirname(os.path.abspath(__file__))
rows = [  # (name Telugu, occasion Telugu with *key*, English)
 ("విష్ణు", "*మందు* వేసుకునేటప్పుడు", "While taking *medicine*"),
 ("జనార్దన", "*భోజనం* చేసేటప్పుడు", "While *eating*"),
 ("పద్మనాభ", "*నిద్రపోయే* ముందు", "Before *sleeping*"),
 ("గోవింద", "*చెడు కల* వస్తే", "After a *bad dream*"),
 ("ప్రజాపతి", "*పెళ్లి* సమయంలో", "At a *wedding*"),
 ("త్రివిక్రమ", "*ప్రయాణంలో*", "On a *journey*"),
 ("వామన", "*బయలుదేరేటప్పుడు*", "When *setting out*"),
 ("నరసింహ", "*అడవిలో*", "In a *forest*"),
 ("రఘునందన", "*కొండ* ఎక్కేటప్పుడు", "On a *mountain*"),
 ("వరాహ", "*నీళ్ల* మధ్యలో", "In the *water*"),
 ("జలశాయి", "*అగ్ని* దగ్గర", "Near *fire*"),
 ("చక్రధర", "*యుద్ధంలో*", "In *battle*"),
 ("మధుసూదన", "*కష్టం* వచ్చినప్పుడు", "In *trouble*"),
 ("శ్రీధర", "*ప్రియమైన వారిని* కలిసేటప్పుడు", "Meeting *loved ones*"),
 ("నారాయణ", "*చివరి క్షణంలో*", "At the *last moment*"),
 ("మాధవ", "*ప్రతి పనికి*", "For *every task*"),
]
clips = [os.path.join(here, "audio", f"l{i}.mp3") for i in range(18)]
real = all(os.path.exists(c) for c in clips)
GAP = 0.25
if real:
    dur = [float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", c]).decode()) for c in clips]
else:
    dur = [5.0] + [3.1] * 16 + [6.0]
starts, t = [], 0.0
for d in dur:
    starts.append(round(t, 2)); t += d + GAP
total = round(t - GAP + 1.6, 2)
lines = [{"from": 0, "to": starts[1], "verse": "16 పేర్లు, 16 సందర్భాలు", "mean": "*విష్ణు షోడశ నామ స్తోత్రం*: ఏ సమయంలో ఏ పేరు?", "en": "*16 names*, *16 moments*"}]
for i, (n, m, e) in enumerate(rows, 1):
    lines.append({"from": starts[i], "to": starts[i + 1], "verse": n, "mean": m, "en": e, "words": [[round(starts[i] + 0.1, 2), round(starts[i] + 0.6, 2)]]})
spec = {"audio": "voice.mp3", "audioStart": 0, "duration": total, "scene": "scene.js", "characters": ["vishnu"],
 "title": "విష్ణు షోడశ నామ స్తోత్రం",
 "hook": {"until": min(starts[1], 4.8) - 0.2, "big": "మందు వేసుకునేటప్పుడు ఏ పేరు చెప్పాలో తెలుసా?", "small": "విష్ణువుకు 16 పేర్లు"},
 "lines": lines,
 "end": {"from": starts[17], "line1": "పొద్దున్నే చదివితే సర్వపాపాలు పోతాయి అని *స్తోత్రం* చెబుతుంది", "ask": "సేవ్ చేసి, మీ వారికి పంపండి"}}
json.dump(spec, open(os.path.join(here, "spec.json"), "w"), ensure_ascii=False, indent=1)
if real:
    ins, fl = [], []
    for i, c in enumerate(clips):
        ins += ["-i", c]
        fl.append(f"[{i}:a]adelay={int(starts[i]*1000)}|{int(starts[i]*1000)}[a{i}]")
    mix = "".join(f"[a{i}]" for i in range(18)) + f"amix=inputs=18:normalize=0[v];sine=f=110:d={total}[s1];sine=f=165:d={total}[s2];[s1][s2]amix=inputs=2,volume=0.018,lowpass=f=400[bed];[v][bed]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]"
    subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", *ins, "-filter_complex", ";".join(fl) + ";" + mix, "-map", "[o]", "-t", str(total), "-b:a", "160k", os.path.join(here, "voice.mp3")])
print("real audio" if real else "stand-in timings", total, starts)
