# usage: gen.py <model> [clip names...]   -> shami/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["शमी शमयते पापं", "शमी शत्रुविनाशिनी", "अर्जुनस्य धनुर्धारी", "रामस्य प्रियदर्शिनी"]
PRON = 'Pronounce "शमी" as "sha-mee", "शमयते" as "sha-ma-ya-te", "पापं" as "paa-pam", "शत्रुविनाशिनी" as "shatru-vi-naa-shi-nee", "अर्जुनस्य" as "ar-ju-nas-ya", "धनुर्धारी" as "dha-nur-dhaa-ree", "प्रियदर्शिनी" as "pri-ya-dar-shi-nee".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Evening prayer time; she teaches the Shami tree sloka of Dasara to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: In the evening, on Dasara, children sit with folded hands before a Shami tree; she chants the Shami sloka so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! దసరా పండుగ రోజు మనం శమీ చెట్టుకు పూజ చేసి, దాని ఆకులను బంగారంలా పంచుకుంటాం, తెలుసా? ఆ శమీ చెట్టు శ్లోకం ఒకటి ఉంది. రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! అర్జునుడి విల్లును కాపాడిన శమీ చెట్టు మనల్నీ కాపాడుతుంది. దసరా రోజు ఈ శ్లోకం చెప్పి, శమీ ఆకులు పంచుకుందాం! జై శ్రీరామ!"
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
