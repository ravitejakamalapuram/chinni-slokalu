import os, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__))
keys = os.environ["GEMINI_API_KEYS"].split(",")
N = ["నేడు వైకుంఠ ఏకాదశి! ఈ రోజు అన్నం ఎందుకు తినకూడదో తెలుసా?",
 "ఏకాదశి రోజున అందరూ శ్రీ మహావిష్ణువును తలచుకుని, భక్తితో ఉపవాసం చేస్తారు.",
 "అప్పుడు ఒక బుజ్జి పాపపురుషుడు ఏడుస్తూ వచ్చాడు. ఈ రోజు నాకు ఎక్కడా చోటు లేదు! అన్నాడు.",
 "విష్ణువు నవ్వి, ఏకాదశి రోజున నువ్వు ధాన్యాల్లో, అన్నంలో దాక్కో, అన్నారట!",
 "అందుకే ఏకాదశి రోజు మనం అన్నం తినం.",
 "బదులుగా పండ్లు, పాలు తీసుకుని, నారాయణ నామం చెబుదాం!"]
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: She tells a small child a gentle festival story.
### DIRECTOR'S NOTES
Style: warm, smiling, storytelling, clear and not too slow. %s
#### TRANSCRIPT
%s"""
only = sys.argv[2:]
for i, t in enumerate(N):
    n = f"l{i+1}"
    if only and n not in only: continue
    for a in range(len(keys) * 2):
        env = dict(os.environ, GEMINI_API_KEY=keys[a % len(keys)])
        r = subprocess.run(["python3", "-I", os.path.join(here, "../../voice-tests/tts.py"), sys.argv[1], "Achernar", f"{here}/audio/{n}"], input=T % ("Cheerful." if i in (0, 5) else "", t), text=True, capture_output=True, env=env)
        print(n, (r.stdout + r.stderr).strip()[:200], flush=True)
        subprocess.run(["rm", "-f", f"{here}/audio/{n}.pcm"])
        if "ok" in r.stdout: break
        time.sleep(3)
