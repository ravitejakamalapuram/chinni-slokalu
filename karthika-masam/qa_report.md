# QA (ElevenLabs voice, 49 s)
- ffprobe: 1080x1920, 30 fps, h264, aac audio, lengths match, faststart.
- Contact sheets viewed: all 9 scenes, hook and outro match (loop). No page errors; Telugu font loads.
- Facts: all marked traditional; dates only in caption note. Sources in fact_sheet.md.
- Maps: none used.
- Unverified: Telugu wording typed by Claude, not checked by a native reader. Scene timing follows the voice clips.
- Known nits: a faint carry-over of the previous scene's number badge during crossfades; art is simple (lingam, Tulasi, temple are basic shapes).
- Voice: ElevenLabs eleven_v4, voice Rajeswari (warm Telugu storytelling), one take per clip, about 230 credits. Not Whisper-checked; your ears decide. Peak about -2 dB, scene lengths = clip + 0.9 s (hook + 1 s).
- Music: synthesised drone plus pitch-mapped robotic 'Om Namah Shivaya' chant (Praat), ducked under voice. Sparse on purpose; say what you want changed.


## 21 Dec 2026 fixes (held for Karthika 2027)
- Removed the empty dark box under the Tulasi (scene 5), the number badge, card and text now vanish at the start of a crossfade, and the robotic Praat chant is gone (drone + ElevenLabs narration only).
- The narration clips were lost, so `source/remix_no_chant.py` recovers the narration from the old mp4 by subtracting the regenerated chant, then remixes without it (gap noise checked, not listened to).
- Slot: Karthika Pournami 2027, evening of Sat 13 Nov (tithi 13 Nov 09:55 to 14 Nov 08:55 IST, Hyderabad; Telangana lists 14 Nov).
