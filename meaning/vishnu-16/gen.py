import os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
# The free TTS quota is 10 requests per key per day, so the whole script is read in ONE request
# (writes audio/full.mp3). Then cut it at the long pauses into audio/l0.mp3 ... l17.mp3 and run mkspec.py.
# Cuts used for the 22 Dec take (seconds): 0-7.55 7.95-12.55 13.25-16.5 17.05-19.85 20.6-23.3 24.05-26.75
# 27.2-31.1 31.6-35.15 35.7-38.4 38.9-42.15 42.8-45.4 45.9-48.95 49.45-54.15 54.75-57.8 58.5-62.1
# 62.75-65.6 66.25-68.9 69.3-75.6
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
Style: warm, smiling, clear, not too slow. Read every line in order. After each line stop for two full seconds of silence.
#### TRANSCRIPT
""" + "\n\n[long pause]\n\n".join(N[f"l{i}"] for i in range(18))
model = sys.argv[1] if len(sys.argv) > 1 else "gemini-3.8-flash-lite-tts"
os.makedirs(f"{here}/audio", exist_ok=True)
for key in keys:
    r = subprocess.run(["python3", "-I", os.path.join(here, "../../voice-tests/tts.py"), model, "Achernar", f"{here}/audio/full"],
        input=T, text=True, capture_output=True, env=dict(os.environ, GEMINI_API_KEY=key))
    print((r.stdout + r.stderr).strip()[:160], flush=True)
    subprocess.run(["rm", "-f", f"{here}/audio/full.pcm"])
    if r.stdout.startswith("ok"): break
