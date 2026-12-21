# usage: gen.py <model> [clip names...]   -> shubham/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["शुभं करोति कल्याणम्", "आरोग्यं धनसम्पदः", "शत्रुबुद्धि विनाशाय", "दीपज्योतिर्नमोऽस्तुते"]
PRON = 'Pronounce "शुभं" as "shu-bham", "करोति" as "ka-ro-ti", "कल्याणम्" as "kal-yaa-nam", "आरोग्यं" as "aa-rog-yam", "धनसम्पदः" as "dha-na-sam-pa-dah", "शत्रुबुद्धि" as "shat-ru-bud-dhi", "विनाशाय" as "vi-naa-shaa-ya", "दीपज्योतिर्नमोऽस्तुते" as "dee-pa-jyo-tir-na-mos-tu-tay".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: dusk at home; she lights the evening lamp and teaches small children the lamp sloka.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: At dusk the family sits before the freshly lit brass lamp; she chants the lamp sloka so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. Say it only once. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! సాయంత్రం అమ్మ దేవుడి దగ్గర దీపం వెలిగించినప్పుడు, మనం ఒక చిన్ని శ్లోకం చెప్పాలి. రండి, ఆ దీపం శ్లోకం కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! ఈ రోజు సాయంత్రం దీపం వెలిగించగానే, చేతులు జోడించి ఈ శ్లోకం చెబుదాం. శుభం కరోతి!"
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class. Say it only once.", intro)), ("02_full", CHANT)]
for i, l in enumerate(d['lines']):
    name = d['segments'][3 + i]['audio'][:-4]
    jobs.append((name, T % (LINE + " " + PRON, "... ".join(DEV[i].split()) + ". ... ... అంటే, " + l['mean_te'] + "!")))
jobs += [("09_jai", T % ("Joyful and proud of the children. Say it only once.", outro))]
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
