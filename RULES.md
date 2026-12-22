# Standing rules for Chinni Slokalu reels

These are the owner's decisions. Follow them on every reel; ask before breaking one.

## Layout (Instagram safe zone, owner 2026-12-22)
- Text and faces stay in y 250-1480 and x 140-940 of the 1080x1920 frame; Instagram's caption and buttons cover the rest. Only the background may bleed past. New reels keep the `#safe` wrapper from `asatoma/asa.html`; older reels are left as they are.

## Content
- Plan first: understand the sloka's meaning, then animate scenes that show it, so a child who can't read still gets it. The Hanuman Chalisa v2 reel is the quality bar.
- Every line gets its own picture-story scene (the `#vis` window; copy `asatoma/`, which shows scenes in all three places), shown while the line is taught, in the listen-first chant and in the sung finale. A plain template reel (one character bobbing on a gradient) is not acceptable for a new reel.
- Each scene must show the line's meaning as an action with a visible before and after, and the change happens on screen at the meaning moment: darkness to light means the room is dark and a lamp is lit; "protect us" means someone is protected from something. Pick the action before drawing anything: write one sentence per line, "we see X, then Y happens", in the reel's scenes.js header.
- Every character and object must come from the sloka. No mascots or decorations with no link to the meaning (Asatoma once had an owl that never did anything). The hero shown in the intro and outro is the sloka's deity, or an object from the sloka when there is none.
- Before rendering, snapshot every scene before and after its meaning moment and check that a child could tell what changed with the sound off.
- Every reel opens with a ~7 s sung hook: the first sung line from the reel's own `audio/10_sung.mp3`, with its scene, karaoke words and "SING ALONG! / పాడుకుందాం!". Then the normal reel; the full song plays once, at the end. The hook reuses existing audio and costs no credits. (The Chalisa has no sung finale, so no hook.)
- Every finished reel gets an Instagram cover (`./reel cover <id>`, row in `covers/covers.json`). Never put a cover frame inside the video.
- No 720p copies. Keep only the latest version of each reel.

## Voices
- Spoken parts: Gemini TTS. New reels use voice Achernar (owner, 2026-11-26); reels already voiced in Leda keep Leda, including their redos. Free quota is about 10 clips per model per day, resetting 1:30 PM IST, shared by every run: never make several reels in parallel.
- Every song must be very melodious (owner, 2026-12-01): a real tune a child hums back, not a flat chant. This holds for every sung part of every reel, now and later.
- Sung finale: ElevenLabs Music, one take (`generations_count` 1), checked before any retry; keep about 10k credits in reserve. Prompt it as a song, not a chant: "a sweet, melodious Telugu devotional lullaby for children, Carnatic raga <Mohanam, Hamsadhwani, Kalyani or Shivaranjani, picked for the mood>, soft warm female voice singing clearly with gentle bhava, lively 95-105 BPM (never slow or dragging), veena, flute, tanpura and soft mridangam, each line sung twice with a small melodic variation, clear Sanskrit pronunciation", then the exact lyrics. A song at 83 BPM was rejected as too slow (3 Dec 2026).
- Sanskrit goes to any voice or song model in Devanagari, not Telugu script: in Telugu script "చ" is read as "tsa", but Sanskrit "च" is "cha" as in "church" (owner rejection, 3 Dec 2026). Add a pronunciation line for words like "च" and "-श्च". Telugu script stays for the meanings and on screen.
- Check the take before using it: listen for a tune that rises and falls (not one note), every word of the sloka sung in order and clearly (have Gemini transcribe it and compare with `sloka.json`), and no noise or cut-off ending. One retry at most; say in the Inbox summary what was off.
- When ElevenLabs credits are short, make the song in Gemini's "Create music" (owner's Pro account, Chrome on the Mac: a one-line style prompt like the one above plus a "Lyrics:" block, Vocals on) and check it the same way. The old chant-over-drone fallback (`voice-tests/bgm.py`) is no longer good enough for a new reel: if neither route gives a melodious take, put the idea back to `approved` and try the next day.
- One voice per reel, never mixed. Reels already made with ElevenLabs Janaki stay as they are.
- Never pay ElevenLabs for word timings; derive them from silence or Gemini.

## When it posts

- Every reel says which days matter for it: `occasion` in its `reels.json` entry and `data.occasion` on its Inbox item, `{"keys": [...], "weekdays": [...]}`. Keys are festival keys of the publisher's calendar (`social-media-publisher/scheduler/publisher/festivals.json`, e.g. `hanuman-jayanti`, `maha-shivaratri`, `ekadashi`, `pradosham`, `vijayadashami`); weekdays are the deity's days (`mon` Shiva, `tue`/`sat` Hanuman, `thu` Guru/Dattatreya, `fri` Lakshmi/Devi, `sun` Surya). Use the sloka's real purpose: Shami sloka is said on Vijayadashami, Bilva for Shiva on Mondays, Pradosham and Shivaratri.
- The publisher then posts it on its festival when that is within the "Festival window" (Inbox Settings, Chinni Slokalu; 7 days), else on its weekday this week, else in the normal queue. It never holds a reel longer than the window, so a Dasara sloka made in December just goes in the queue.

## Storage
- Voice clips live in Drive `Chinni Slokalu/Sources`, listed in `sources.json`, never in git. Each reel's Inbox item `sloka-<id>` names its clips so the Inbox can hand them out.
- Finished reels and covers go only to Drive `Chinni Slokalu/Reels`, through the Inbox upload (`./reel upload`). Never the How To Hero folder.
- Nothing is copied to the owner's Mac (no disk space). On the Mac, touch only this project's files.

## Redos of existing reels
- A rejected `video` item of app Chinni Slokalu named `sloka-<reel id>` (an existing reel in `reels.json`) is a redo, exactly like a rejected `sloka-video-*` item: the daily video job picks it first, one per run, and fixes what `data.rejections` says.
- A visual redo keeps the reel's voice clips as they are (`./reel fetch <id>`): no new voice, no ElevenLabs or Gemini voice credits. Rebuild it as a picture-story reel modelled on `asatoma/`: copy `asa.html`, `lib.js` and `build_asa.sh` into the reel's folder, rename the build script and fix its hardcoded `SRC` folder and html file name, write a new `scenes.js`, then point its `reels.json` "build" at the new script and keep its "out" name.
- A voice redo (a reason about pronunciation or the voice) keeps the pictures and fixes only the clips with the fault. Find them first: ask Gemini to transcribe each clip (`./reel fetch <id>`) and list the ones with the named mistake, including `10_sung.mp3`. Remake those clips in the reel's own voice, so the reel still sounds like one person (`voice-tests/redo_gen.py` takes clip names; Telugu script in the prompt helps pronunciation). Transcribe each new clip and check the word is right before rebuilding; retry at most twice. A faulty sung clip needs a new ElevenLabs song (one take) or the free chant-over-drone fallback in the reel's own voice. Upload the new clips to Drive `Chinni Slokalu/Sources` and update `sources.json`, then rebuild, render and upload as below.
- Upload with `./reel upload` (`DRIVE_REELS_FOLDER` = Chinni Slokalu/Reels) so the new file replaces the old one, make a new cover, then update the same Inbox item: new `driveId`, `link`, `data.thumb` and `data.links`, a summary of what changed, status `pending`. Keep `data.rejections` and `data.posted`.
- Owner rule (2026-11-25): after a redo, don't ask for approval in chat or wait for it. Replace the old video and cover in Drive (`./reel upload` replaces by name; keep only the latest version) and update the same Inbox item to the new files with status `pending`; the owner reviews from the Inbox only. Posts already on YouTube or Instagram are left untouched.

## Posting

- Approved reels are posted by the shared publisher in `howtohero-studio` (`publisher/channels.json` lists "Chinni Slokalu"): one a day at 18:30 IST by slot (`"time"` in `channels.json`), to the accounts in "Posts to" on the Inbox Settings page (`youtube:chitti, instagram:chinni`). Nothing in this repo posts.
- What it posts is `data.meta` on the reel's Inbox item (made by `./reel meta <id> --push`; see `jobs/video.md`, "Post text"). A reel without it goes out with only its title and a sign-off, so every reel item must have it before approval.
- The captions follow the owner's own Instagram style (Guru Brahma reel, 2026-11-26): an emoji hook line, two warm sentences for parents ending in ❤️🪔, "🎶 Learn • Chant • Grow with Devotion!", a blessing line for the deity, then hashtags: the reel's own 2 or 3 tags, then #ChinniSlokalu #TeluguSlokalu #TeluguDevotional, 5 at most (Instagram's limit since Dec 2025). YouTube adds the sloka and its meaning in the middle, a "📸 Follow on Instagram: https://www.instagram.com/chinnislokalu/" line before the hashtags, and keeps at most 15 hashtags. Each platform gets its own text: Facebook (read like a post) adds the "when to say it" line in English and Telugu and keeps only 3 hashtags (the reel's own and #ChinniSlokalu). `./reel meta` stops when a text is over a platform's limit (`LIMITS` in `reel`; YouTube counts the description in bytes, 3 per Telugu letter).

