# QA (silent draft)
- Sources: named in fact_sheet.md; legend/tradition tagged on screen. Counts shown as approx.
- No map, no deity drawings. Safe margins: captions end above y 1700.
- Contact sheet viewed; fixed bar/title collision in fact 1. Silent, no audio track (by design). Telugu wording unverified.
- ffprobe: 1080x1920, 30 fps, h264, 42.0 s, faststart.
- Loop: outro title matches hook title.

## Voiced version (v2)
- MMS-TTS Telugu (CC BY-NC, personal accounts only), seed 7, one take per clip, 7 clips. Scenes retimed to clip lengths, 53 s. Music: plain soft drone (D) ducked ~50% under voice; no chant.
- Not Whisper-checked; pronunciation unverified, ears decide. Mix peak about -1 dB. ffprobe: 1080x1920, h264+aac, 53.0 s.

## Voiced v3 (ElevenLabs, replaces MMS)
- Voice: ElevenLabs "Punnamaraju - Telugu Narrator" (voice_id ZkN6a6cgdOqImz0vUUT1), model eleven_v4, one take per clip, 7 clips, ~228 credits. Used under the user's own plan; credit in caption notes.
- Scenes retimed to clip lengths (47 s). Music: plain soft drone, ducked. Mix peak -1.8 dB. ffprobe 1080x1920, h264+aac, 47.0 s.
- Not Whisper-checked; ElevenLabs word timings matched the script text. Pronunciation judged by ears.
- Old MMS version kept in old_mms_voice/.

## v4 (21 Dec 2026, owner: fix hook and numbers, post on Anaadi)
- Same ElevenLabs voice clips, no new credits. Scenes reordered: the old fact 2 (Mahabharata hides the Ramayana) is now the cold open at 0 s with headline text on the first frame; title card second; length, Hanuman-Bhima, structure, authors, outro as before.
- Fixed the length chart: bars now 24,000 : 1,00,000 to scale (they were about 2.4x), label "traditional count".
- End card: one ask with a reason ("మరిన్ని పురాణ కథల కోసం Follow అవ్వండి"); the comment ask is no longer on screen.
- Sources and caveats: story.md. 4x claim re-checked against Wikipedia (Mahabharata, Ramayana, Ramopakhyana) and BORI.
- ffprobe 1080x1920, 30 fps, h264+aac, 47.0 s. Contact sheet viewed: first frame shows the hook headline, no black, no undefined, outro matches the title card.
- Not transcribed again; narration is the already-approved clips.
