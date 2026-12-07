# usage: gen.py <model> [clip names...]   -> lakshmim/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["लक्ष्मीं क्षीरसमुद्र राजतनयां श्रीरङ्गधामेश्वरीं", "दासीभूत समस्त देव वनितां लोकैक दीपाङ्कुराम्", "श्रीमन्मन्द कटाक्ष लब्ध विभवद् ब्रह्मेन्द्र गङ्गाधरां", "त्वां त्रैलोक्य कुटुम्बिनीं सरसिजां वन्दे मुकुन्द प्रियाम्"]
PRON = 'Pronounce "लक्ष्मीं" as "laksh-meem", "क्षीरसमुद्र" as "kshee-ra-sa-mud-ra", "श्रीरङ्गधामेश्वरीं" as "shree-ranga-dhaa-mesh-va-reem", "दीपाङ्कुराम्" as "dee-paan-ku-raam", "कटाक्ष" as "ka-taak-sha", "ब्रह्मेन्द्र" as "brah-men-dra", "त्रैलोक्य" as "trai-lok-ya", "मुकुन्द" as "mu-kun-da".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Friday evening lamp time; she teaches a beautiful Lakshmi sloka to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: In the evening, children sit with folded hands before a lit lamp and a picture of Goddess Lakshmi on a lotus; she chants the Lakshmim Ksheera Samudra sloka so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! పాలసముద్రం లోంచి తామర పువ్వు మీద లక్ష్మీదేవి వచ్చింది, తెలుసా? ఆమె లోకానికే దీపం లాంటి అమ్మ. శుక్రవారం దీపం పెట్టినప్పుడు చెప్పే ఆమె శ్లోకం, రండి, కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! ఈ శ్లోకం చెబితే లక్ష్మీదేవి మన ఇంటిని వెలుగుతో, సంతోషంతో నింపుతుంది. శుక్రవారం దీపం పెట్టి ఈ శ్లోకం చెప్పుకుందాం! జై లక్ష్మీ మాతా!"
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
