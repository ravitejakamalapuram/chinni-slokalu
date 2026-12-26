# usage: gen.py <model> [clip names...]   -> surya12/audio/<clip>.mp3, Gemini TTS voice Achernar
import json, os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
d = json.load(open(os.path.join(here, 'sloka.json')))
# Spoken Sanskrit goes to the voice in Devanagari (RULES.md, Voices); Telugu script stays for the meanings.
DEV = ["ॐ मित्राय नमः। ॐ रवये नमः। ॐ सूर्याय नमः", "ॐ भानवे नमः। ॐ खगाय नमः। ॐ पूष्णे नमः",
       "ॐ हिरण्यगर्भाय नमः। ॐ मरीचये नमः। ॐ आदित्याय नमः", "ॐ सवित्रे नमः। ॐ अर्काय नमः। ॐ भास्कराय नमः"]
PRON = 'Say every name clearly and exactly as written, "ॐ" as a short "Om", "नमः" as "na-ma-ha".'
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: sunrise; she teaches small children the twelve names of the Sun.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit names with a short pause between them, then a long pause before the Telugu meaning."
chant = "\n".join(t + "..." for t in DEV)
CHANT = f"""# AUDIO PROFILE: Achernar, a sweet-voiced young Telugu woman leading a devotional chant
## THE SCENE: At sunrise she chants the Sun's twelve names so small children can follow.
### DIRECTOR'S NOTES
Style: traditional mantra chanting, rhythmic and flowing, with a gentle rising and falling sing-song tone. Warm, devotional, bright. Pace: lively, never dragging; one line per breath. Say it only once. {PRON}
#### TRANSCRIPT
{chant}"""
intro = "హాయ్ పిల్లలూ! సంక్రాంతి వస్తోంది, సూర్యుడు మకర రాశిలోకి వెళ్తాడు. సూర్యుడికి పన్నెండు పేర్లు ఉన్నాయి. రండి, ఆ పన్నెండు నామాలు కలిసి నేర్చుకుందాం!"
outro = "భలే పిల్లలూ! రోజూ పొద్దున్నే సూర్యుడికి నమస్కారం చేస్తూ ఈ పన్నెండు పేర్లు చెబుదాం. ఓం సూర్యాయ నమః!"
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class. Say it only once.", intro)), ("02_full", CHANT)]
for i, l in enumerate(d['lines']):
    name = d['segments'][3 + i]['audio'][:-4]
    jobs.append((name, T % (LINE + " " + PRON, DEV[i] + ". ... ... అంటే, " + l['mean_te'] + "!")))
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
