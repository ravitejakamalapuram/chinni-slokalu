# Meaning Reels ("do you know what it means?")

A short Reel (30 to 45 s) that sings one verse everyone has heard and shows, line by line, what it means. Owner pick of 3 Dec 2026: this format belongs to Chinni Slokalu, next to the long teaching reels. It copies the *look* of a format that works on Instagram; it never copies anyone's art, characters, audio or script.

## What makes the format work

Studied 3 Dec 2026 on a public account of this genre (22k followers, Reels at 1.2M, 910k and 847k views):

1. **The hook is a line the viewer already knows.** The first 3 s show the famous opening words in quotes and the question "దీని అర్థం తెలుసా?". Curiosity about something familiar, no introduction.
2. **The audio carries the reach.** Their biggest Reels use famous recordings from Instagram's music library. We cannot post those through the publisher (and never on YouTube: Content ID). Two routes:
   - **Own song** (default, posts automatically everywhere): our own melody from Gemini "Create music", sung in Devanagari, melodious per RULES.md.
   - **Famous recording** (Instagram only): export the video silent, give the card `data.handPost: true`, and the owner posts it by hand with "Use audio". Never download or re-upload someone's recording.
3. **One calm picture that grows.** A single cute scene on a cream page; each line adds or changes one thing that shows its meaning (the serpent garland, the third eye glowing, ash, the cosmos as his clothes). Nothing cuts away: the scene cross-fades into its next state and the whole Reel slowly pushes in (8% over the Reel).
4. **Three tiers of text under the art, synced to the singing:** the verse in Telugu script filling in saffron as it is sung (karaoke), the meaning in Telugu with the key words in saffron, the English meaning small and muted underneath.
5. **Small header after the hook** (the stotram's name, underlined in saffron) so a viewer who joins late knows what this is.
6. **End card with one ask**, tied to what comes next (series of verses): "మిగతా … కోసం Follow అవ్వండి".

## Look: code-drawn (default, free)

Owner ask of 3 Dec 2026: make it with free tools only. The scene is drawn and animated in code, so it costs nothing, never drifts between lines, and every motion is under control. `<id>/scene.js` defines `buildScene(art, TL, S)`: it draws one SVG scene (cream page, round grassy island, peaks, trees, clouds) inside a camera group, places the reel's characters from `template/characters/` (`spec.characters`, given to the scene as `S.svg.<name>`; prefix their ids with `pre()`), and adds tweens to the paused GSAP timeline `TL` at each line's `from` time. Model: `karpura-1/scene.js`.

- One thing appears or changes per line and shows that line's words (Karpura: the camphor flame, the world and serpent garland, a lotus blooming at the heart, Bhavani joining). Small saffron pill labels name the new thing.
- Keep things alive between changes: drifting clouds, swaying trees, a breathing glow, a slow camera push-in, small character bobs.
- Use the transform helper in `karpura-1/scene.js` (state objects that GSAP tweens, written out by `window.sceneAfter()` after each seek). GSAP's own `svgOrigin`/`transformOrigin` put things in the wrong place inside the moving camera group.
- Match the verse, not habit: the verse says camphor-white, so Shiva is drawn white here, not blue.
- Fade out anything that would cross a face before the next character arrives.

FYI (optional): the skill `reel-animation-effects` has tested recipes for camera push-ins, the karaoke caption pill, squash-and-stretch with anticipation, onion-skin arcs, light pools and whip-pan cuts. Load it when a scene needs more life than a bob and a push-in; keep the cute look and the three text tiers below.

## Look: Gemini images (optional)

Art comes from Gemini web, made from words alone: no reference images from other creators. Put the **subject first** and the style after it (with the style first, Gemini dropped the deity, 3 Dec 2026). Ask for "flat 2D vector sticker", or it drifts to a painted picture with a full sky.

Base scene prompt (scene 1):

> Create an image: a flat 2D vector sticker illustration of a cute chibi `<deity, pose and every attribute the verse names>` on a tiny round grassy hill island. `<background props: peaks, trees, flowers>`.
>
> Art style: flat vector clip-art, solid flat colour fills, thick smooth dark-brown outline around every shape, one flat darker shade for shadows, no gradients, no painting, no texture, no realistic light. Big round heads about one third of the body, simple oval eyes with one white highlight, rosy cheeks. Palette: saffron, marigold yellow, leaf green, soft sky blue, soft pink. The island floats in the middle of a plain flat warm cream background (#F4ECDC) that fills the whole square; no sky, no frame, wide empty cream margins. Square 1:1. No text.

Each next state, in the same chat: "Keep this exact image, same characters, same positions, same style and same cream background. Change only this: `<one visible change for the line>`. No text." One change per line, so the cross-fade looks like the picture coming alive. Look at every image before using it (count faces, arms, heads).

Text never goes into the art; the page draws it (Baloo Tammudu 2, the font of every Chinni reel).

## Song

Gemini web, "+ > More tools > Create music", Vocals on, a one-line style prompt and a "Lyrics:" block in Devanagari (RULES.md "Voices"). Style line used for the first one:

> A sweet, melodious Carnatic devotional song, raga Hamsadhwani, warm female voice singing clearly with gentle bhava, 96 BPM, veena, flute, tanpura and soft mridangam, each line sung once, clear Sanskrit pronunciation.

Transcribe the take and check every word against the verse before using it. Transcribe the final cut too (Gemini API, `gemini-2.5-flash` with the audio inline, temperature 0): it should return the verse once, in order. Karpura Gauram redo, 5 Dec 2026: the owner rejected the first take (wrong grammar, one word spoken as two, wrong voice). Gemini Create music failed twice with a Devanagari lyrics block ("Audio Generation Failure") and worked at once with a short style line and Latin-letter lyrics (`Karpoora gauram karunaavataaram / ...`), sung in a new chat with the Music chip on; Latin lyrics gave the right Sanskrit words. The track came as a 100 s video file: cut the first sung pass (about 23 s to 64 s) into `<id>/song.mp3` with a fade in and a 2.6 s fade out, then time the lines from word timestamps. I cannot hear a take, so the Inbox summary asks the owner to listen for gaps inside long words. Then write each line's start and end time into `spec.json` (`from`, `to`) and each word's sung start and end (`words`).

## Build

```bash
node meaning/render.js meaning/<id> out/<id>-meaning.mp4       # full render, about 1 min for 33 s
node meaning/render.js meaning/<id> --still 1 6 20 38            # check frames first
```

`meaning/<id>/spec.json` is the whole Reel: `audio` (path relative to the reel folder; leave it out for a silent video), `duration`, `title`, `hook` (`until`, `big`, `small`), `scene` (a `scene.js`, plus `characters`: names in `template/characters/`) or `scenes` (`img`, `from`, for Gemini images), `lines` (`from`, `to`, `verse`, `mean`, `en`, optional `words`: one `[start, end]` per space-separated word of `verse`, else the fill runs evenly from `from` to `to`; optional `labels` with `text`, `x`, `y`), `end` (`from`, `line1`, `ask`). Wrap a word in `*stars*` to colour it saffron. Art and the song stay out of git (`.gitignore`); they go to Drive `Chinni Slokalu/Sources` like the voice clips, and the finished Reel to `Chinni Slokalu/Reels`.

## Checks before the Inbox card

Every word of the sung take matches the verse; every line's text appears while it is sung; the meaning comes from a cited source (`story.md` in the folder, with the folk claims marked); the art shows what the line says; frames at the hook, the middle and the end card were looked at; 30 to 45 s.
