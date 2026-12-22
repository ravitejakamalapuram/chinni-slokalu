import os, subprocess, sys, time
here = os.path.dirname(os.path.abspath(__file__))
keys = os.environ["GEMINI_API_KEYS"].split(",")
N = {
 "l0": "మందు వేసుకునేటప్పుడు ఏ దేవుని పేరు చెప్పాలో తెలుసా? విష్ణువుకు పదహారు పేర్లు, పదహారు సందర్భాలు!",
 "l1": "ఇంట్లో ఉన్నప్పుడు. మందు వేసుకునేటప్పుడు: విష్ణు.",
 "l2": "భోజనం చేసేటప్పుడు: జనార్దన.",
 "l3": "నిద్రపోయే ముందు: పద్మనాభ.",
 "l4": "చెడు కల వస్తే: గోవింద.",
 "l5": "పెళ్లి సమయంలో: ప్రజాపతి.",
 "l6": "ఇక బయట. ప్రయాణంలో: త్రివిక్రమ.",
 "l7": "ఎక్కడికైనా బయలుదేరేటప్పుడు: వామన.",
 "l8": "అడవిలో: నరసింహ.",
 "l9": "కొండ ఎక్కేటప్పుడు: రఘునందన.",
 "l10": "నీళ్ల మధ్యలో: వరాహ.",
 "l11": "అగ్ని దగ్గర: జలశాయి.",
 "l12": "పెద్ద క్షణాలు. యుద్ధంలో: చక్రధర.",
 "l13": "కష్టం వచ్చినప్పుడు: మధుసూదన.",
 "l14": "ప్రియమైన వారిని కలిసేటప్పుడు: శ్రీధర.",
 "l15": "చివరి క్షణంలో: నారాయణ.",
 "l16": "ఏ పని మొదలుపెట్టినా: మాధవ.",
 "l17": "ఈ పదహారు పేర్లు పొద్దున్నే చదివితే పాపాలు పోతాయని స్తోత్రం చెబుతుంది. సేవ్ చేసుకోండి! జై శ్రీమన్నారాయణ!",
}
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: She tells a small child a gentle story.
### DIRECTOR'S NOTES
Style: warm, smiling, clear, not too slow. %s
#### TRANSCRIPT
%s"""
n = sys.argv[2]
for a in range(len(keys) * 2):
    env = dict(os.environ, GEMINI_API_KEY=keys[a % len(keys)])
    r = subprocess.run(["python3", "-I", os.path.join(here, "../../voice-tests/tts.py"), sys.argv[1], "Achernar", f"{here}/audio/{n}"],
        input=T % ("Curious, a strong hook." if n == "l0" else "Cheerful." if n == "l17" else "Short and crisp, a small pause after the colon.", N[n]), text=True, capture_output=True, env=env)
    print(n, (r.stdout + r.stderr).strip()[:160], flush=True)
    subprocess.run(["rm", "-f", f"{here}/audio/{n}.pcm"])
    if "ok" in r.stdout: break
    time.sleep(3)
