# usage: gen.py <model> [clip names...]  -> buddhir/audio/<clip>.mp3, Gemini TTS voice Achernar (clips 07 and 09; the rest came from the 22 Dec run)
import os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Evening prayer time; she teaches a short Hanuman sloka to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Pronounce the Sanskrit words carefully. %s
#### TRANSCRIPT
%s"""
jobs = [("07_line4", T % ("Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning.",
                          "हनुमत्... स्मरणात्... भवेत्. ... ... అంటే, హనుమంతుడిని తలుచుకుంటే ఇవన్నీ వస్తాయి!")),
        ("09_jai", T % ("Joyful and proud of the children.", "భలే పిల్లలూ! భయం వేసినా, కష్టం వచ్చినా, హనుమంతుడిని తలుచుకుని ఈ శ్లోకం చెప్పండి. జై హనుమాన్!"))]
for name, text in jobs:
    if only and name not in only: continue
    r = subprocess.run(["python3", "-I", os.path.join(here, '..', 'voice-tests', 'tts.py'), model, "Achernar", f"{out}/{name}"], input=text, text=True, capture_output=True)
    print(name, (r.stdout + r.stderr).strip()[:300], flush=True)
    subprocess.run(["rm", "-f", f"{out}/{name}.pcm"])
    time.sleep(5)
