import os, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__))
keys = os.environ["GEMINI_API_KEYS"].split(",")
N = ["నేడు వైకుంఠ ఏకాదశి! ఈ రోజు అన్నం ఎందుకు తినకూడదో తెలుసా?",
 "పద్మ పురాణం ప్రకారం, పాపపురుషుడు అంటే పాపాలకు రూపం. మనుషుల పాపాలే ఒక రూపంగా నిలిచాయి.",
 "ఏకాదశి నాడు ఉపవాసం చేసేవారి పాపాలు తొలగిపోతాయి. అందుకే పాపపురుషుడు భయపడి, విష్ణువును శరణు కోరాడు.",
 "విష్ణువు అన్నారు: ఏకాదశి రోజున నువ్వు ధాన్యాల్లో ఆశ్రయం పొందు!",
 "అందుకే ఏకాదశి నాడు మనం అన్నం తినం. పండ్లు, పాలు తీసుకుని, నారాయణ నామం చెబుదాం.",
 "అందరికీ వైకుంఠ ఏకాదశి శుభాకాంక్షలు! నారాయణ, నారాయణ!"]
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
