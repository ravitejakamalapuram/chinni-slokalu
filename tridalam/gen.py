# usage: gen.py <model> [clip names...]   -> tridalam/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["त्रिदलं त्रिगुणाकारं", "त्रिनेत्रं च त्रियायुधम्", "त्रिजन्म पापसंहारं", "एकबिल्वं शिवार्पणम्"]
PRON = 'Pronounce "त्रिदलं" as "tri-da-lam", "त्रिगुणाकारं" as "tri-gu-naa-kaa-ram", "त्रिनेत्रं" as "tri-net-ram", "च" as "cha" as in "church" (never "tsa"), "त्रियायुधम्" as "tri-yaa-yu-dham", "त्रिजन्म" as "tri-jan-ma", "पापसंहारं" as "paa-pa-sam-haa-ram", "एकबिल्वं" as "ae-ka-bil-vam", "शिवार्पणम्" as "shi-vaar-pa-nam".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Monday evening prayer time; she teaches the Bilva leaf sloka of Lord Shiva to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: On a Monday evening, children sit with folded hands before a Shiva lingam holding Bilva leaves; she chants the Bilva sloka so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! శివయ్యకు ఏ ఆకు అంటే చాలా ఇష్టమో తెలుసా? మూడు ఆకులు ఉండే బిల్వ దళం! శివుడికి బిల్వ దళం అర్పించేటప్పుడు చెప్పే శ్లోకం ఒకటి ఉంది. రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! సోమవారం శివయ్యకు ఒక్క బిల్వ దళం పెట్టి ఈ శ్లోకం చెబుదాం. శివయ్య ఎంతో సంతోషిస్తాడు! ఓం నమః శివాయ!"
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
