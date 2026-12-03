# usage: gen.py <model> [clip names...]   -> krishnaya/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Evening prayer time; she teaches a short namaskara sloka to Lord Krishna to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully, exactly as written in Telugu script. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join("... ".join(l['te'].split()) + "..." for l in d['lines'])
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: At evening prayer, children sit with folded hands before a picture of Krishna; she chants the Krishnaya Vasudevaya sloka slowly so small children can follow.
### DIRECTOR'S NOTES
Style: traditional sloka chanting, slow and rhythmic, with a gentle rising and falling sing-song tone. Warm, devotional, calm. Pace: slow, one line per breath, a short pause after each line.
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! చిన్ని కృష్ణుడు పుట్టిన రాత్రి, వసుదేవుడు ఆ బిడ్డను బుట్టలో పెట్టుకుని పొంగే యమునా నదిని దాటాడు, తెలుసా? ఆ కృష్ణయ్యకు చెప్పే ఒక చిన్న నమస్కార శ్లోకం ఉంది. రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! మనం కృష్ణయ్యకు మొక్కితే, ఆయన మన కష్టాలన్నీ తీసేస్తాడు. రోజూ ఈ శ్లోకం చెప్పుకుందాం! జై శ్రీ కృష్ణ!"
learn = "ఇప్పుడు ఒక్కో వరుస నేర్చుకుందాం!"
together = "ఇప్పుడు అందరం కలిసి చెబుదాం!"
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class.", intro)), ("02_full", CHANT),
        ("03_learn", T % ("Cheerful.", learn))]
for i, l in enumerate(d['lines']):
    jobs.append((f"0{4+i}_line{i+1}", T % (LINE, "... ".join(l['te'].split()) + ". ... ... అంటే, " + l['mean_te'] + "!")))
jobs += [("08_together", T % ("Cheerful, inviting.", together)), ("09_jai", T % ("Joyful and proud of the children.", outro))]
for name, text in jobs:
    if only and name not in only: continue
    for attempt in range(2):
        r = subprocess.run(["python3", "-I", os.path.join(here, '..', 'voice-tests', 'tts.py'), model, "Achernar", f"{out}/{name}"], input=text, text=True, capture_output=True)
        print(name, (r.stdout + r.stderr).strip()[:300], flush=True)
        subprocess.run(["rm", "-f", f"{out}/{name}.pcm"])
        if "ok" in r.stdout: break
        time.sleep(25)
    else:
        sys.exit(1)
    time.sleep(22)
