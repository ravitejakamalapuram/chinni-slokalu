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
