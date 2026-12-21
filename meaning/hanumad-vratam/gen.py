import os, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__))
keys = os.environ["GEMINI_API_KEYS"].split(",")
N = ['అర్జునుడు (అర్-జు-ను-డు, జ as in jug) ఒక్క దారాన్ని తీసి పారేశాడు. పాండవులకు పదమూడేళ్ల కష్టాలు! ఆ తప్పు మీరు చేయకండి.', 'ఈ రోజే హనుమద్ వ్రతం, మార్గశిర శుద్ధ త్రయోదశి. ఆ దారం పేరు, పదమూడు ముడుల తోరం.', 'కథ ప్రకారం, శ్రీకృష్ణుడు నేర్పగా, ద్రౌపది ఆ తోరాన్ని హనుమంతుడికి పూజించి కట్టుకుంది.', 'అది చూసి అర్జునుడు (అర్-జు-ను-డు, జ as in jug), ఇదేం కోతి పూజ అని ఎగతాళి చేసి, తోరాన్ని తీసి విసిరేశాడు.', 'తర్వాత పాండవులకు పన్నెండేళ్ల వనవాసం, ఒక ఏడాది అజ్ఞాతవాసం. కారణం ఆ తోరమే అని వ్యాసుడు చెప్పాడు.', 'మరి మనం ఎలా చేయాలి? కలశంలో నీళ్లు పోసి, పంపా నదిగా పూజించండి. ఐదు తమలపాకులు పెట్టండి.', 'పసుపు దారానికి పదమూడు ముడులు వేసి, పూజించి, చేతికి కట్టుకోండి. ఏటా, పదమూడేళ్లు.', 'జై హనుమాన్! అందరికీ హనుమద్ వ్రత శుభాకాంక్షలు!']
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
        r = subprocess.run(["python3", "-I", os.path.join(here, "../../voice-tests/tts.py"), sys.argv[1], "Achernar", f"{here}/audio/{n}"], input=T % ("Urgent, curious, a strong hook." if i == 0 else "Cheerful." if i == 7 else "", t), text=True, capture_output=True, env=env)
        print(n, (r.stdout + r.stderr).strip()[:200], flush=True)
        subprocess.run(["rm", "-f", f"{here}/audio/{n}.pcm"])
        if "ok" in r.stdout: break
        time.sleep(3)
