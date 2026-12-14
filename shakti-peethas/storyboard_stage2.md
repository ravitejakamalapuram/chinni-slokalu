# Stage 2: story, character sheet, storyboard (DRAFT for approval)

Format: 1080x1920, ~52s, English narration (calm female voice) + soft tanpura/bell bed. Text readable with sound off.
Verse text in [brackets] is a PLACEHOLDER until the exact Sanskrit is verified against an edition you approve. Meanings below are my plain-language paraphrase of the goddess/place pairs, not a quote.

## Story in one line
A young pilgrim (yatri) carries a diya from the southern sea to the Himalayas; at each stop Maa Shakti appears in a different form and the stotram line is sung.

## Characters (layered SVG parts, each part animated separately)
1. Maa Adi Parashakti (hero): crown, face, 4 arms (rotate independently), lotus seat, halo, flowing dupatta; idle = breathing + arm sway, bangles shimmer. Colour changes per region (saffron, crimson, emerald, indigo).
2. Simha (lion vahana): body, mane, tail, blink; walks beside the pilgrim, roars once at Jwala.
3. Yatri (pilgrim girl, 8 parts: head, hair, torso, 2 arms, 2 legs, bag, diya): walk cycle, lifts diya at each peetha.
4. Diya + petals + sparkles as particles; diya flame is the through-line and "counter" (a new flame lights per peetha, 18 in the end).

## Visual system
Parallax in 4 depth layers per region, slow camera push-in per beat, whip-pan between verses, gold dust particles, region-specific backdrop (below). Peetha name and place as big lower-third; verse line as subtitle.

## Storyboard (6 verse beats, 3 peethas each)
0-5s HOOK: Dark. One diya flame. Maa's eyes open; 18 flames ripple across a map of Bharat. Text: "18 Shakti Peethas. How many have you visited?" Voice: "Adi Shankara named eighteen seats of the Mother. Can you name them?"
Beat 1 (5-12s) South: sea and Lanka coast to Kanchi gopuram to Mysuru hill. Shankari - Lanka; Kamakshi - Kanchipuram; Chamundeshwari - Kraunchapattana/Mysuru. [verse 1] Backdrop: waves, gopuram silhouette, Chamundi hill, lion walks.
Beat 2 (12-19s) Krishna river lands: Shrinkhala (Pradyumna, location shown as "traditionally"); Jogulamba - Alampur; Bhramaramba - Srisailam. Backdrop: river, hills, forest.
Beat 3 (19-26s) Deccan: Mahalakshmi - Kolhapur; Ekaveerika - Mahur; Mahakali - Ujjain. Backdrop: golden lamps, Shipra ghat at night.
Beat 4 (26-33s) East coast: Puruhutika - Pithapuram; Girija - Odisha (Oddiyana, "traditionally"); Manikyamba - Draksharamam. Backdrop: Godavari, temple tank.
Beat 5 (33-40s) North-east and Ganga: Kamarupa - Guwahati; Madhaveshwari - Prayagraj; Jwala - Jwalamukhi flame. Backdrop: Brahmaputra mist, Sangam, flame vents; lion roars.
Beat 6 (40-47s) Final: Sarvamangala - Gaya; Vishalakshi - Varanasi ghats; Saraswati - Kashmir (shown as a snowy peak, no border lines, to avoid dispute). 18th flame lights, Maa blesses.
47-52s OUTRO: all 18 flames form a Sri-chakra glow. "Your score? Comment it /18. Save for your next yatra. Jai Maa."

## Voice plan
Free TTS, English, one voice for the series. Generate per beat, transcribe back (Whisper) and compare to the script; regenerate any clip that differs. Sanskrit lines: sung/chanted line is NOT synthesised unless a Sanskrit-capable free voice passes the transcription check; otherwise on-screen text only plus bell, and you may record the chant yourself.

## Open questions for you
1. Approve the story and characters (yatri girl + lion + Maa)?
2. Which verse source to treat as final?
3. Show disputed places as "traditionally X" (my default)?
4. Can the cloud environment's blocked hosts (voice/npm) be allowed, or should I build on your device?
