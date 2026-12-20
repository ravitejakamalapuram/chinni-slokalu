# usage: gen.py <model> [clip names...]   -> samudra/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["समुद्रवसने देवि", "पर्वतस्तनमण्डले", "विष्णुपत्नि नमस्तुभ्यं", "पादस्पर्शं क्षमस्व मे"]
PRON = 'Pronounce "समुद्रवसने" as "sa-mud-ra-va-sa-nay", "देवि" as "day-vee", "पर्वतस्तनमण्डले" as "par-va-ta-sta-na-man-da-lay", "विष्णुपत्नि" as "vish-nu-pat-nee", "नमस्तुभ्यं" as "na-mas-tub-hyam", "पादस्पर्शं" as "paa-da-spar-sham", "क्षमस्व" as "ksha-mas-va", "मे" as "may".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: early morning at home; she teaches small children the Bhoomi Devi sloka that is said before stepping out of bed.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: At sunrise, children sit up in bed with folded hands; she chants the morning prayer to Mother Earth so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: steady medium, never dragging; one line per breath, a short pause after each line. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! పొద్దున్నే నిద్ర లేవగానే, మంచం దిగే ముందు మనం ఎవరికి నమస్కారం చెప్పాలో తెలుసా? మనల్ని ఎత్తుకుని మోసే భూమాతకి! రండి, ఆ చిన్ని శ్లోకం కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! రేపు పొద్దున్న మంచం దిగే ముందు భూమాతను తాకి నమస్కారం చేసి, ఈ శ్లోకం చెబుదాం. జై భూమాతా!"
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
