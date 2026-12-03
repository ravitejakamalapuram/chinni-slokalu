# usage: gen.py <model> [clip names...]   -> twameva/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari: in Telugu script "చ" reads as "tsa", but the prayer needs "cha" (owner, 3 Dec 2026).
DEV = ["त्वमेव माता च पिता त्वमेव", "त्वमेव बन्धुश्च सखा त्वमेव", "त्वमेव विद्या द्रविणं त्वमेव", "त्वमेव सर्वं मम देव देव"]
CHA = 'Say "च" as "cha" as in "church", never "tsa"; "बन्धुश्च" is "bandhush-cha".'

T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Evening prayer time; she teaches a short prayer to Lord Krishna to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully, exactly as written in Telugu script. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(" ".join(t.split()) + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: At evening prayer, children sit with folded hands before a picture of Krishna; she chants the Twameva Mata prayer slowly so small children can follow.
### DIRECTOR'S NOTES
Style: traditional sloka chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {CHA}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! మనల్ని ప్రేమగా చూసుకునే అమ్మ, నాన్న, స్నేహితులు, మనం నేర్చుకునే చదువు, అన్నిటిలోనూ ఉన్నది ఎవరో తెలుసా? మన కృష్ణయ్య! ఆ దేవుడికి చెప్పే ఒక అందమైన ప్రార్థన ఉంది. రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! ఇక రోజూ పడుకునే ముందు ఈ ప్రార్థన చెప్పుకుందాం. అమ్మ, నాన్న, స్నేహితులు, చదువు, అన్నిటిలోనూ దేవుడు ఉన్నాడని గుర్తుంచుకుందాం! జై శ్రీ కృష్ణ!"
learn = "ఇప్పుడు ఒక్కో వరుస నేర్చుకుందాం!"
together = "ఇప్పుడు అందరం కలిసి చెబుదాం!"
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class.", intro)), ("02_full", CHANT),
        ("03_learn", T % ("Cheerful.", learn))]
for i, l in enumerate(d['lines']):
    jobs.append((f"0{4+i}_line{i+1}", T % (LINE + " " + CHA, "... ".join(DEV[i].split()) + ". ... ... అంటే, " + l['mean_te'] + "!")))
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
