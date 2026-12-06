# usage: gen.py <model> [clip names...]   -> ugram/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["उग्रं वीरं महाविष्णुं", "ज्वलन्तं सर्वतोमुखम्", "नृसिंहं भीषणं भद्रं", "मृत्युमृत्युं नमाम्यहम्"]
PRON = 'Pronounce "उग्रं" as "ugram", "ज्वलन्तं" as "jva-lantam", "सर्वतोमुखम्" as "sarva-to-mukham", "नृसिंहं" as "nri-simham", "भीषणं" as "bhee-shanam", "मृत्युमृत्युं" as "mrityu-mrityum", "नमाम्यहम्" as "namaa-myaham".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Evening prayer time; she teaches the short Narasimha mantra for courage to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: In the evening, children sit with folded hands before a picture of Lord Narasimha; she chants the Ugram Veeram mantra so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! చిన్నారి ప్రహ్లాదుడిని కాపాడటానికి, స్తంభం లోంచి నరసింహ స్వామి వచ్చాడు, తెలుసా? భయం వేసినప్పుడు ధైర్యం ఇచ్చే ఆయన మంత్రం ఒకటి ఉంది. రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! ఈ మంత్రం చెబితే నరసింహ స్వామి ప్రహ్లాదుడిలా మనల్నీ కాపాడుతాడు. భయం వేసినప్పుడు ఈ మంత్రం చెప్పుకుందాం! జై నరసింహ!"
learn = "ఇప్పుడు ఒక్కో వరుస నేర్చుకుందాం!"
together = "ఇప్పుడు అందరం కలిసి చెబుదాం!"
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class.", intro)), ("02_full", CHANT),
        ("03_learn", T % ("Cheerful.", learn))]
for i, l in enumerate(d['lines']):
    name = d['segments'][3 + i]['audio'][:-4]
    jobs.append((name, T % (LINE + " " + PRON, "... ".join(DEV[i].split()) + ". ... ... అంటే, " + l['mean_te'] + "!")))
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
