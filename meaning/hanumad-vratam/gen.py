import os, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__))
keys = os.environ["GEMINI_API_KEYS"].split(",")
N = ["ద్రౌపది చేతికి కట్టిన ఒక్క దారాన్ని అర్జునుడు తీసి పారేశాడు. ఆ తర్వాత పాండవులకు పదమూడేళ్ల కష్టాలు! ఏమిటా దారం?",
 "ఈ మంగళవారం, డిసెంబర్ ఇరవై రెండు, మార్గశిర శుద్ధ త్రయోదశి. ఆ రోజే హనుమద్ వ్రతం.",
 "కథ ప్రకారం, శ్రీకృష్ణుడు ద్రౌపదికి ఈ వ్రతం నేర్పాడు. ఆమె పదమూడు ముడుల తోరాన్ని హనుమంతుడికి పూజించి, చేతికి కట్టుకుంది.",
 "అది చూసిన అర్జునుడు (అర్-జు-ను-డు, జ as in jug), ఇదేం కోతి పూజ అని ఎగతాళి చేసి, ఆ తోరాన్ని తీసి విసిరేశాడు.",
 "వ్యాసుడు ధర్మరాజుతో అన్నాడు: ఆ తోరం తీసినందుకే, పన్నెండేళ్ల వనవాసం, ఒక ఏడాది అజ్ఞాతవాసం, మొత్తం పదమూడేళ్ల కష్టాలు వచ్చాయని.",
 "మరి ఇంట్లో ఎలా చేయాలి? ముందు కలశంలో నీళ్లు పోసి, పంపా నదిగా పూజించండి. హనుమంతుడి పటం దగ్గర ఐదు తమలపాకులు పెట్టండి.",
 "పసుపు దారానికి పదమూడు ముడులు వేసి, తోరంగా పూజించి, చేతికి కట్టుకోండి. పెద్దలు చెప్పినట్టు, ఏటా పదమూడేళ్లు చేయండి.",
 "జై హనుమాన్! అందరికీ హనుమద్ వ్రత శుభాకాంక్షలు!"]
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
        r = subprocess.run(["python3", "-I", os.path.join(here, "../../voice-tests/tts.py"), sys.argv[1], "Achernar", f"{here}/audio/{n}"], input=T % ("Curious, with a gentle hook." if i == 0 else "Cheerful." if i == 7 else "", t), text=True, capture_output=True, env=env)
        print(n, (r.stdout + r.stderr).strip()[:200], flush=True)
        subprocess.run(["rm", "-f", f"{here}/audio/{n}.pcm"])
        if "ok" in r.stdout: break
        time.sleep(3)
