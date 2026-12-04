# V3.1 audio variety (`tools/audio_engine.py`)

Every new video gets a different background track and sound-effect personality. The engine is seeded by `--episode` + `--slug` and reads a history file (`../_audio_history.json`, next to the project folders), so it never repeats a style within 5 videos, a key within 4, or an SFX palette within 3.

```
python3 audio_engine.py --voice voice.mp3 --cues work/cues.json --moods work/moods.json --episode 18 --slug kenapa-langit-biru
python3 mix.py voice.mp3 music.wav sfx.wav          # unchanged: music and SFX stay at or below 50 % of the voice
python3 audio_engine.py --list                        # styles, palettes, cue types
```
- **Music styles (8):** pizz_playful, ukulele_folk, lofi_chill, chiptune, bossa_jazz, synth_pop, music_box, funk_groove. Style, key, tempo and chord progression are chosen per video; the choice is weighted by the story's moods (mystery -> music_box/lofi, playful -> pizz/uke/chiptune/funk) and written to `audio_choice.json`. Force one with `--style`, `--key`, `--sfx` only when the person asks.
- **SFX palettes (5):** classic, wood, bubble, retro (8-bit), soft. The same cue plays with a different timbre per palette.
- `moods.json`: `[{"a":0,"b":287,"mood":"playful"}, ...]` in frames; moods: playful, calm, warm, reveal, tense, mystery, sneak, sad, think, epic. Each mood sets density and major/minor, and a riser plus crash marks section changes. Build it from the shot plan (one entry per shot or group of shots).
- `cues.json`: `[{"f":154,"type":"thunk","g":0.9,"args":[...]}]`; types: whoosh, thunk, ting, pop, buzzer, boing, sting, sparkles, poof, knock, scrape, zap, squeak, match, hum, chime, coin (aliases: stamp, swish, item, ignite, dust, neon, bell, error). Cue every shot change, every pop-in or stamp, every impact and the final line.
- Never reuse the previous video's stems. If the history file is missing, create it; if the person wants the same sound as an earlier video, pass that video's `--style --key --sfx` explicitly.
- The voiceover is never edited, retimed or gated; stems only fill the gaps (mix.py rules still apply).
