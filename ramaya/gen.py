# usage: gen.py <model> [clip names...]  -> ramaya/audio/<clip>.mp3, Gemini TTS voice Achernar (03/08 are reused from shubham)
import os, subprocess, sys, time
model = sys.argv[1]; only = sys.argv[2:]
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, 'audio')
T = """# AUDIO PROFILE: Achernar, a soft-spoken young Telugu teacher
## THE SCENE: Story time; she teaches a short Sri Rama sloka to small children.
### DIRECTOR'S NOTES
Style: soft, warm, gentle, smiling. Pace: slow and clear. Read only the transcript. The Sanskrit is in Devanagari: pronounce it exactly, च as in "church". %s
#### TRANSCRIPT
%s"""
LINE = "Chant the Sanskrit words slowly with a short pause between them, then a long pause before the Telugu meaning."
SL = ["रामाय... रामभद्राय", "रामचन्द्राय... वेधसे", "रघुनाथाय... नाथाय", "सीतायाः... पतये... नमः"]
ME = ["మంచివాడు, అందరినీ కాపాడే రాముడికి", "చందమామ లాంటి చల్లని ముఖం గల, అన్నీ తెలిసిన రామచంద్రుడికి",
      "రఘు వంశానికి నాయకుడు, మన ప్రభువుకు", "సీతమ్మ భర్త అయిన రామయ్యకు నమస్కారం"]
jobs = [("01_intro", T % ("Cheerful and excited, like greeting the class.", "హాయ్ పిల్లలూ! రాముడంటే మీకు ఇష్టమేనా? మంచివాడు, ధైర్యవంతుడు, అందరినీ కాపాడేవాడు మన రామయ్య. ఆయనకు నమస్కారం చెప్పే ఒక అందమైన శ్లోకం నేర్చుకుందామా?")),
        ("02_full", T % ("Traditional sloka chanting, slow and sing-song, a short pause after each line.", "रामाय रामभद्राय...\nरामचन्द्राय वेधसे...\nरघुनाथाय नाथाय...\nसीतायाः पतये नमः..."))]
jobs += [(f"0{4+i}_line{i+1}", T % (LINE, s + ". ... ... అంటే, " + ME[i] + "!")) for i, s in enumerate(SL)]
jobs += [("09_jai", T % ("Joyful and proud of the children.", "భలే పిల్లలూ! రోజూ ఈ శ్లోకం చెప్పి, రాముడిలా మంచిగా, ధైర్యంగా ఉందాం. జై శ్రీరామ్!"))]
for name, text in jobs:
    if only and name not in only: continue
    r = subprocess.run(["python3", "-I", os.path.join(here, '..', 'voice-tests', 'tts.py'), model, "Achernar", f"{out}/{name}"], input=text, text=True, capture_output=True)
    print(name, (r.stdout + r.stderr).strip()[:300], flush=True)
    subprocess.run(["rm", "-f", f"{out}/{name}.pcm"])
    time.sleep(22)
