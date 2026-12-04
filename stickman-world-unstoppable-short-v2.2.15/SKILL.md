---
name: stickman-world-unstoppable-short-v2.2.15
description: Stickman World Unstoppable Short V2.2.15, a special skill to make a vertical animated short with cute 3D characters (round head, blush, a huge wardrobe of skin tones, hats, hair, long or short sleeves, long or short trousers and accessories) inside a stylized 3D cartoon world, with realistic painted props, animals, scenery and on-screen text, smooth character motion, a camera-move library (zoom, dolly, pan, tilt, truck, crane, orbit, whip, dutch, vertigo, plus third-person TPP and first-person FPP cameras), an EPS title HUD, and different background music and sound effects for every video. Offers ideas, writes scripts, replies narration-only for ElevenLabs, and turns voiceover into a finished MP4 mixed by mix.py. Works without a GPU through a Node fallback renderer. No subtitle files are generated.
---

## Indeks cepat (v2.2.10)

Skill ini panjang (1.900+ baris) karena pola ditumpuk versi demi versi — semuanya tetap berlaku, tidak ada yang dihapus (aturan Ade: skill hanya DITAMBAH, tidak pernah diubah/dihapus). Cari pola yang dibutuhkan di bawah ini:

| Bagian | Isi | Versi |
|---|---|---|
| Stage 1–4 | Alur utama: intake → 10 ide → naskah → bangun video → render + finish | v1 |
| 4.4 Cast | Karakter 3D (Dito), kostum, pose, ekspresi, aturan karakter utama pria | v1.10, v2.2.6, v2.2.7 |
| 4.5 Motion | Kamera, gerakan karakter, lensa DOF | v1 |
| Motion graphics | Layar tidak boleh diam; motion floor terukur | v2.2.2 |
| Dialogue Q&A | Format dialog dua karakter | v2.2.3 |
| Object protagonist | Benda sebagai tokoh utama | v2.2.4 |
| Animasi Rasa | Gerakan halus + metafora visual | v2.2.5 |
| Kamera Eps 40 | Pola shot + teks visual per beat gaya Eps 40 | v2.2.8 |
| Pola Ayat Suci | Ayat suci / hadits, satu ayat = satu metafora visual | v2.2.9 |
| Penutup pertanyaan | Akhiri episode dengan pertanyaan ke penonton + ajakan komentar | v2.2.10 |
| Pola Kartun 3D | Cerita kisah nyata absurd, karakter kartun 2D di dunia 3D | v2.2.10 |
| Gerakan ikut teks | Gerakan karakter mengikuti teks audio, bukan hanya idle otomatis | v2.2.11 |
| Kategori tanaman | Padi, jagung, gandum, rumput — bisa diinjak/dirusak | v2.2.11 |
| Motion graphic di Kartun 3D | Teks kinetik, count-up, callout di format Kartun 3D | v2.2.11 |
| Prinsip Ade | Perlihatkan barangnya; tidak ada yang melayang; benda mirip aslinya; tanpa judul di dalam video | v2.2.12 |
| Lip-sync | Mulut mengikuti narasi (RMS + 5 viseme) | v2.2.12 |
| Tipografi | Ukuran font, zona aman teks, maks 6 kata per blok | v2.2.12 |
| Palet | Maks 5 warna, aksen hanya untuk hal penting, kontras ≥4,5:1 | v2.2.12 |
| Pacing | Visual ganti tiap 1,5–3 dtk, jeda mikro & dramatis | v2.2.12 |
| Desain suara | Suara tiap karakter benar-benar berbeda (4 parameter) | v2.2.12 |
| Motion graphic 4 jenis | Teks kinetik, count-up, callout, ikon animasi — membuktikan angka | v2.2.12 |
| Pola Eps 40 | Beat visual tiap 2–4 dtk, pustaka aset reuse, latar 3 lapis | v2.2.12 |
| Sudut kamera | 7 sudut yang disengaja, low/high 15–30° | v2.2.12 |
| Pergerakan kamera | 8 gerakan, 1 gerakan per segmen, kamera diam saat momen penting | v2.2.12 |
| Transisi | Cut default, maks 2–3 transisi beranimasi per 30 dtk | v2.2.12 |
| Ukuran shot | Medium close-up default, hook = close-up karakter bertanya | v2.2.12 |
| Kedalaman & lapisan | BG/MG/FG, maks ~6 elemen per shot | v2.2.12 |
| Pencahayaan & bayangan | Bayangan kontak wajib, arah konsisten, panjang = waktu | v2.2.12 |
| Atmosfer & partikel | Maks 20–40 partikel, opacity 10–30%, di bawah teks | v2.2.12 |
| Ekspresi & bahasa tubuh | 7 ekspresi dasar, alis pembawa emosi, 1 shot = 1 ekspresi | v2.2.12 |
| Checklist 8 ronde | Detik pertama, karakter, ekspresi, cahaya, kamera, gerakan, cerita tanpa suara, penutup | v2.2.12 |
| Perbaikan bug Eps 42 v2 | Sepatu menempel saat lompat, wajah tak tertutup di split | v2.2.12 |
| Aturan gelap-terang VS | Sisi yang dijelaskan diterangi; fokus ikut narasi, bukan menang/kalah | v2.2.13 |
| Sinkronisasi teks–audio | Durasi diukur ffprobe + "Sesuaikan Movement dengan audio" | v2.2.13 |
| Siang/malam berwarna | "Hitam-putih" = pencahayaan siang/malam, bukan grayscale | v2.2.13 |
| Thumbnail keres | Frame video asli, tanpa watermark, momen paling mencolok | v2.2.13 |
| Benda & senjata 3D | Dimodelkan dari bagian aslinya; kotak hanya untuk barang segi empat | v2.2.13 |
| Momen terkuat Eps 40 | Split detik 35–37 + resep pencahayaan dari TikTok | v2.2.13 |
| Dialog beda suara (bukti ukur) | Timbre lebih penting dari pitch; m21 vs m22; lip-sync RMS per frame | v2.2.13 |
| Kerapian karakter | Semua karakter rapih — rambut tersisir, pakaian sopan; yang tidak rapih DIHAPUS; kopeah + sarung saat sholat | v2.2.14 |
| Lembar gaya rambut Ade | Target visual rambut resmi: "Berbagai Macam Gaya Rambut Rapi" (12 laki-laki + 12 perempuan) di `references/sheets-v2.2/06-hair.webp`; gaya yang belum terverifikasi engine wajib uji render dulu | v2.2.15 |

Aturan yang selalu berlaku di semua format: karakter utama SELALU pria dan SELALU diprioritaskan (v2.2.6); tekstur karakter gaya Eps 40 — gradasi lembut, bukan flat fill (v2.2.7); kamera TIDAK PERNAH diam >3 detik (v2.2.2); **gerakan karakter MENGIKUTI teks audio, bukan hanya idle otomatis (v2.2.11)**; tidak ada subtitle yang dibuat skill ini; musik/SFX di 50% level suara narasi; fakta harus terverifikasi.

# 3D Stickman × 3D World: idea → script → voiceover → finished MP4

The look: 3D cartoon characters built from low-poly toon meshes, staged inside a colourful, dimensional 3D cartoon world. Characters follow the supplied reference design: oversized round head (about 35–40% of character height), large black expressive eyes with brows and highlights, no or nearly invisible nose, small highly expressive mouth, compact short body wearing a coloured shirt, thin simple stick-like arms and legs, cartoon hands with readable fingers/gloves, and simple shoes. Use thick consistent black outlines and flat colours with cel-style toon shading. Characters must look like illustrated cartoon mascots, not bare-line stick figures and not realistic humans. Environments and major objects are real 3D geometry with painted textures, toon lighting, black ink outlines, depth-of-field and gliding cameras. The main cast ARE 3D models now (v1.10) — the old rule that forbade turning them into 3D models was revoked by the user on 27 Nov 2026, when he ordered the whole skill converted from 2D to 3D. The output is 1080x1920, 30 fps, exactly as long as the voiceover. The user's voice is unchanged. The music bed and SFX are synthesized and sit at **50 % of the voice level**. Proven on "The Soldier Who Never Left" (19.7 s, 8 shots).

## Rules
- Stories, characters and shots are always original. Never recreate another creator's video shot for shot. Offer an original take on the same idea instead.
- No real, named living people as characters, and no brand mascots or logos.
- **No subtitles or caption assets are generated.** Never create `.srt`, subtitle `.txt`, WebVTT, burned-in captions, or subtitle tracks. The user adds subtitles later during editing. A plain narration script text file may be used internally by `timing.py` for timing only; it is not a subtitle file. Diegetic text (a carved message, a sign) is allowed and must read correctly (not mirrored).
- Never edit or re-time the voice. The picture is timed to it, and every visual reaction lands 0-3 frames before its word.
- **Audio levels:** the music bed sits at 50 % of the voice level (−6 dB, gated RMS). SFX sit at 50 % or slightly less, with peaks capped so no hit pokes out over the narration. Always mix with `mix.py`, never by hand. Use no ducking or compression that would change this ratio; only one linear gain plus a peak limiter goes on the whole mix.
- Keep the user informed with a task list. Send a stills contact sheet before the long render.

## Stage 1: Intake (always first)
If an audio file is already attached, skip to Stage 4. If a script was also given, use it for the timing.
Otherwise ask one AskUserQuestion (or plain text if that tool is missing): **"Where are you starting from?"**
- **Voiceover ready**: ask them to upload it, plus the script text if they have it (the script makes the timing exact). Go to Stage 4 when it arrives.
- **I have a script, need the voiceover**: tighten the script per Stage 3 if needed, give it back with recording tips, ask for the upload, then go to Stage 4.
- **Need video ideas and a script**: go to Stage 2.
Also ask the target length if they haven't said. The default is 20-30 s; 45-60 s is allowed.

## Stage 2: 10 video ideas
Give exactly 10 ideas in one reply, numbered, and ask the user to reply with a number (or "more"). Each idea gets:
- **Title** (5-8 words, curiosity-driven, e.g. "The Soldier Who Never Left").
- **Hook line**: the first spoken sentence, a paradox stated as fact ("A man sold the Eiffel Tower. Twice.").
- **The twist** in one line (the ironic payoff that ends the video).
- **Why it animates well**: the 2-3 big visual moments (a collapse, a reveal, a chase).
- **True or legend**: say plainly whether it is documented history, a disputed account or folklore.

What makes an idea "perfect" for this format:
- One surprising story with a physical cause and effect you can show.
- A clear everyman character, stakes that escalate, and a twist in the last line.
- A setting that can be built from simple 3D shapes plus cartoon cards (towns, bridges, ships, castles, deserts, labs, palaces).
- Mix the 10 across eras and themes: ancient, medieval, 1800s, modern, science, animals, inventions, disasters, weird laws, lucky accidents.
- For anything presented as true, verify the key facts with a web search before offering it. Don't present a viral legend as fact. If the user wants it anyway, frame it as "legend says".
- No real living people as the butt of a joke, nothing graphic and nothing political.

## Stage 3: Script (after they pick)
Write the narration only (no stage directions in the spoken text), sized at about 3.7 words/s: 20 s ≈ 75 words, 30 s ≈ 110, 60 s ≈ 220. Formula:
1. **Hook** (sentence 1, no setup): the absurd fact.
2. **Setting** in 1-2 lines: when, where, who, a concrete detail.
3. **Escalation**, 2-4 beats, each bigger. Others doubt or mock. Use one exaggeration joke.
4. **Mystery or pivot**: "But when..." / "You see," introduces the real mechanism, often with an everyday analogy.
5. **Twist / payoff**: short, ironic, and the last words of the video.
Use plain spoken English, contractions, sentences around 8-15 words, and numbers written as words. Never describe what the viewer already sees.

Then reply with:
- The script in a copyable block, with the word count and estimated length.
- A one-paragraph visual plan (the shots you'll animate).
- Recording tips: one steady, warm narrator voice; ElevenLabs works well (a deep narrator voice, speed about 1.05-1.1, stability about 45-55 %). Mp3 or wav is fine. Leave natural pauses at sentence ends. Export without music.
- The ask: **"Upload the voiceover when it's ready and I'll make the full video."**
Keep the final script text. It drives the timing in Stage 4, so no speech recognition is needed. If they recorded a changed version, ask for the final text.

## Stage 4: Build the video (after the voiceover is uploaded)
Do everything from here without stopping. Ask only if the timing cannot be resolved.

### 4.0 Get the kit
The code kit ships **inside this skill folder** at `kit/` (engine, tools, worked example, plus vendored three.js r160 and the `toon.ts` Pen library from github.com/mromidev/claude-animated-shorts, both MIT). Locate the folder with `find / -name SKILL.md -path "*cartoon-audio-short*" 2>/dev/null` and treat its `kit/` as read-only.

Then run `bash <skill>/kit/tools/setup.sh ~/shorts/<slug>`. It copies the engine and tools into the project, installs the vendored three.js, strips the types from `toon.ts` with Node 22 `module.stripTypeScriptTypes`, and links Playwright. No network is needed. If the vendored files are missing, it falls back to npm or a git clone.
- Requirements: Node 22.6+, Python 3 with numpy + Pillow, ffmpeg, and Playwright with Chromium (`npm i -g playwright && npx playwright install chromium` if missing).
- If package registries are blocked, git over GitHub usually works. Never disable TLS or route around the proxy.
- Chromium: use the pre-installed Playwright browser with `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. That gives CPU WebGL at about 3-10 s per frame.

### 4.1 Timing
Run `python3 timing.py voice.mp3 script.txt --out work`.
- With whisper or faster-whisper installed, it uses word timestamps.
- Otherwise it aligns script phrases (split at punctuation) to silence-detected speech segments, with a DP that matches syllables to duration and penalises sentence ends inside a segment and long gaps inside a phrase.
- With no ASR and no script, ask for the script. Claude cannot hear audio.
- Check `work/phrases.json`: pauses should fall at sentence ends. Total frames = round(duration × 30).

### 4.2 Shot plan (`work/PLAN.md` before code)
Make one row per shot: frames, words, setting, light, camera move, characters/poses/expressions, effects and SFX cue.
- Frame 0 is already the hook image.
- Usually one shot per phrase. Merge tiny phrases into the next shot.
- Illustrate every sentence literally. Props carry the jokes.
- Vary shot sizes: hook MCU → wide reveal → two-shot → insert close-up on the key object → reaction close-up → environment move for the payoff.
- Use light for beats: day for normal, golden for decline or drama, night-blue for explanation. A time jump gets a 6-frame white flash.
- The twist line gets a sting (music stops, low hit, push-in with roll). The last shot's physical payoff lands on the final word.

### 4.3 World (`web/main.js`)
Keep the engine sections: toon materials, ink contract, `add`/`tbox`, sky, lights, cards, render targets/post, `applyLight`, `drawActors`, `swapForNd`, `renderFrame`. Replace the example world between `// ---------- world ----------` and `// ---------- cards ----------`, plus the story parts of `worldState()`.
- Build from primitives with painted canvas textures (`paint.js`: planks, beams, rotten wood, stone, moss/ivy, grass, dirt, plaster, roof tiles, marble, banners, carved text). Write new painters in the same flat-with-dark-seams style.
- Use `tbox` for constant texel density, a 2-step toon gradient, and fog = horizon colour.
- Background: hills (half-buried spheres), mountains (cones + snow caps), cypress/pine trees, distant houses, painted cloud billboards.
- Set pieces (collapses, falls, doors) are pivoted groups driven by 0..1 progress from `worldAt(f)`, with eased and staggered parts.
- Curved diegetic text uses planar UVs. Check it isn't mirrored.

### 4.4 Cast — 3D meshes (`engine/char3d.js`, `engine/mesh3d.js`)
- Main characters are **3D cartoon characters built from low-poly toon meshes** (v1.10). Use `char3D(opts)` / `robot3D(opts)` from `engine/char3d.js`, or `char3DFromTimeline(tl, f, base, scale)` / `person3d(f, tl, base, scale)` from `fallback/kit.mjs` for timeline-driven stories. The same 24 costumes (`CH_COSTUMES`), the same poses (`CH_POSES`) and the same faces (`CH_FACES`) as before — only the shape is 3D now, not a new character. The old 2D card renderer (`charFront` / `robotFront` in `engine/chars.js`, `stickmanFront` in `engine/stickman.js`) is legacy; do not use it for new stories.
- Match the user's character-sheet reference: oversized round head, large black eyes with white catchlights, expressive eyebrows, tiny or absent nose, small mouth with distinct smile/laugh/shock/sad/angry shapes, compact coloured short-sleeve shirt, thin stick-like arms and legs, white cartoon gloves/hands with separated fingers, and simple flat shoes. The head should dominate the silhouette; do not render a plain circle-on-lines stick figure.
- Keep the anatomy deliberately simple and mascot-like: no realistic human proportions, no realistic human meshes, no skin texture, and no complex clothing folds. Use bold dark outlines, flat colour fills and only restrained cel-style shading. The character meshes are low-poly on purpose (faceted toon look).
- Character identity comes from consistent head size/shape, face, shirt colour, trousers/shoes, hair/hat, glasses and small role-specific accessories. Give each recurring character a locked colour/accessory design and reuse it in every shot. Accessories are optional per character; a backwards baseball cap like the reference is supported with `hat: true` or `cap: true`, plus `capStyle` and `hatColor`.
- Renderer supports the existing story API (`expr`, `blink`, `look`, `facing`, `L`, `R`, `tilt`, `headTilt`, `bob`, `step`, `role`, `color`) and keeps the same timeline interface (`tl.at(f)` → `{ pos, yaw, facing, pose, rot, phase, moving, kind, eyeX, eyeY }`). Expressions include neutral/smile, laugh/grin, shock, sad, angry/stern, nervous and sleep/snore. Arm poses include hang, point, up, wave, hip, belly, temple, lift, reach, cheek, shield, cross, thumb and spear.
- Supported arm poses include hang, point, up, wave, hip, belly, temple, lift, reach, cheek, shield, cross, thumb and spear. Supported expressions include neutral, shock, laugh, grin, squint, stubborn, nervous and sleep/snore. Extend `char3d.js` when a story needs a new pose or expression.
- Characters are real 3D volume in the scene now: they turn, walk and orbit in full 3D, cast a soft contact shadow on the ground, and are seen from any angle — front, side and back are the same mesh, no separate back-view drawing. Yaw follows the 2D timeline convention (yaw 180 = facing the camera); `char3DFromTimeline` translates it to the mesh rotation internally.
- Character motion is driven by frame-based pose changes, blinks, head tilt, bob, arm gestures and walk cycles. Maintain feet contact and consistent scale between shots. Preserve the oversized-head/compact-shirt/thin-limb proportions in every pose; never let the renderer regress to a plain line-figure silhouette.
- `roman.js` may remain for legacy hand-drawn props such as a detached helmet, but it must not be used to render the main cast.
- Render a character test sheet before using new designs: `node tools/char3dsheet.mjs` (all 24 costumes front + back, 6 poses, 6 face close-ups → `example/char3d_demo/`).
- **Karakter utama SELALU pria dan SELALU diprioritaskan (v2.2.6, 1 Des 2026; perintah Ade):** di setiap video, karakter utama adalah pria — jangan pernah membuat karakter utama perempuan. Dia selalu diprioritaskan: posisi tengah/depan, ukuran lebih besar dari karakter lain, dan fokus kamera pertama selalu padanya. Karakter pendukung/lawan lebih kecil dan ditempatkan di belakang. Jangan pernah menukar prioritas ini, di format apa pun (narasi, dialog dua karakter, VS-explainer, maupun benda sebagai tokoh utama).
- **Tekstur karakter seperti Eps 40 (v2.2.7, 1 Des 2026; perintah Ade: "tekstur karakternya seperti video barusan, bagus"):** desain karakter TETAP Dito (stickman, proporsi dan bentuk yang sama — kepala bulat besar, mata hitam besar, badan kompak, lengan/kaki tipis) — yang berubah hanya TEKSTURNYA, menjadi gaya 3D lembut seperti clay di video Eps 40 "Penabung vs Pembelanja". Frame acuan: `references/sheets-v2.2/18-tekstur-eps40-dua-karakter.webp` sampai `22-tekstur-eps40-baju-celengan.webp` — ikuti frame itu sebagai patokan tekstur, bukan deskripsi ini saja.
  - **Kulit:** peach lembut bergradasi halus (terang di tengah wajah, sedikit lebih gelap ke arah tepi), BUKAN satu warna flat. Blush merah muda bulat di kedua pipi, selalu ada.
  - **Mata:** hitam bulat mengilap dengan titik putih catchlight yang jelas; alis hitam tebal pendek.
  - **Rambut:** hitam dengan highlight mengilap (garis kilau putih keabu-abuan mengikuti arah rambut); rambut lancip tiap ujungnya berkilau. Dari belakang pun kilau rambut tetap terlihat.
  - **Baju:** ber-volume dengan bayangan lembut — gradasi gelap di sisi dan bawah lipatan baju, BUKAN flat fill. Warna dasar baju tetap (mis. hijau Penabung, oranye Pembelanja).
  - **Prop:** glossy mengilap — celengan babi pink dengan highlight putih besar, permen dengan kilau; semua prop keras punya satu highlight terang yang jelas.
  - **JANGAN flat fill untuk karakter:** mulai v2.2.7, patokan tekstur karakter adalah frame Eps 40 di atas; gradasi dan bayangan lembut menggantikan flat fill untuk karakter. Outline hitam tebal tetap dipertahankan. Aturan ini berlaku untuk karakter utama maupun pendukung, di semua format.

### 4.5 Motion: smooth and alive (`web/motion.js`)
- **Cameras**: `camFromKeys(keys, f, {kicks})`. Use smootherstep glides (18-45 f), `easeOut` for reveals and whips, and `path` via-points (Catmull-Rom) for curved moves. Every hold creeps and nothing is static for 4+ frames. Use 3-5° rolls on drama and 7-frame flip-shakes on impacts.
- **Continuity**: prefer continuous moves (pull back from a close-up into the wide, rack focus, crane through the deck, push into an object). Hard cut only on place or time jumps, with a flash.
- **Characters never freeze**: apply `idle(f, seed)` to every card, `blinkAt` blinks, and head bobs on stressed words.
- **Actions**: anticipation → `back` overshoot → `spring` settle. A stamp is a 2-frame dip + dust puff + kick. Laughs are an alternating tilt + bob.
- **Secondary motion**: banner cloth waves, leaves/dust/drips/Zzz effect cards, flowing water. Something always moves.
- **Walks**: `walk()` gives distance + step phase. Feet planted, bob 3-7 %.
- **Lens**: DOF on close-ups and mediums (cInf 8-14 px), focus on the eyes. Wides are sharp. Racks take ~14 f.

### 4.6 Look check (before the full render)
Render stills at each shot's middle plus the transitions and key actions: `node render.mjs stills/a "5,40,..."` then `python3 sheet.py stills/a stills/sheet_a.jpg`. Look at the sheet and fix these traps:
- **Narrow vertical frame**: horizontal half-width = d·tan(hfov/2), with hfov = 2·atan(tan(vfov/2)·0.5625). At 4 m and fov 40 that is ±0.8 m, so stage characters in depth.
- Railings or posts across faces (camera inside the rail or ~2.5 m up). The camera path through houses, roofs or bushes. Foreground props under ~2 m away. The hero hidden behind a pillar.
- Mirrored text. A detached-part card offset the wrong way.
- Extrude material groups: 0 = caps, 1 = sides+top.
- Missing ink: debug the edge-only output. Ink radius ~2.5 px at 1080. The sky counts as far depth, not a card.
Send the sheet to the user with a one-line shot summary, then start the full render.

### 4.7 Sound (`audio.py` → stems → `mix.py`)
Rewrite the cue table for the story; the synths stay. `audio.py` writes only stems (`music.wav`, `sfx.wav`).
- Music: a short march-like loop (kick/snare, plucked bass, brass pad). It stops at the twist line, then a low drone continues.
- SFX on events (in frames/30): whooshes on big moves, thunk on stamps, rumble+crash on collapses, scrape on metal, ting on reveals, sting on the twist, creaks, snap, splash, snore, leaves, water ambience.
- Mix with `python3 mix.py voice.mp3 music.wav sfx.wav`. The script decodes the voice and stems, measures gated RMS, applies a linear gain so music is 50 % of voice RMS (−6.02 dB), sets SFX to no more than 50 % RMS, and caps SFX peaks at 0.70× the voice peak. It prints measured levels and writes `mix_raw.wav`. No ducking, sidechain, or compression is used.
- Lock picture timing before making sound. Any timing change means re-running audio.py and mix.py.

### 4.8 Render + finish
- Run `node render.mjs frames "0-<N-1>"` with Bash `run_in_background`, watched by a Monitor loop that reports progress and catches errors or process exit. `RESUME=1` continues after an interruption. Don't run heavy Python at the same time on small machines.
- Run `bash finish.sh "Title"`. It applies one linear gain to about −14 LUFS plus a −1 dBFS peak limiter, encodes H.264 CRF 17 + AAC, runs freeze/black and loudness QA, and writes `out/qa_sheet.jpg`. Look at the sheet. Frozen spans ≥0.4 s or black frames need a fix.
- Deliver the MP4 with SendUserFile and a few lines on what each shot shows. Do not generate subtitle files; the user adds subtitles in their editor. Offer visual/audio tweaks or the next idea from the list.

## Engine gotchas (kept in the kit; keep them if rebuilding)
- `#include <fog_vertex>` / `<fog_fragment>` go on their own lines.
- The final pass writes `linearToOutputTexel(...)` (render targets are linear HalfFloat).
- The normal+depth pass swaps materials per mesh: world → normal/depth, cards → alpha-tested mask (rgb 0, a = depth), blobs/clouds/sky hidden, water → flat normal. Fog and shadows are off during it.
- Ink goes on the near side of depth jumps only. Creases come from the normal dot. Card neighbours are skipped. Ink fades at ~140-520 m.
- DOF: 48 taps with a per-sample CoC test (no foreground bleed).
- The sun comes from az/el per light preset. The shadow camera is centred on each shot's action.

## Architecture (reference for editing the kit)
- `web/index.html` loads `main.js` (ES module) over a local HTTP server.
- `main.js`: renderer, toon materials, world, cards (1200x2000 CanvasTexture planes, origin at soles), passes colour (RT samples 4) → normal/depth → ink+grade (saturation, gain/lift, vignette, flash) → DOF to screen. It exposes `window.renderFrame(f)` and `window.ready`.
- `story.js` exports SHOTS, `shotAt`, `camAt`, `dofAt`, LIGHTS/`lightFor`, `worldAt`, `actorsAt(f, T)`, `fxAt(f, T)`. All are pure functions of the frame.
- `render.mjs`: Playwright → `renderFrame(f)` → `toDataURL('image/jpeg', .95)` → `frames/f0000.jpg`.
- `mix.py`: gated-RMS level matching for music and SFX, with an SFX peak cap. `finish.sh`: final loudness, encode and QA.
- Main cast: `stickman.js` draws flat 2D stickman cards. `roman.js` and the Pen helpers remain available only for compatible hand-drawn props/effects.

---

# V3 additions (everything above still applies unchanged)

V3.1 adds to the v2 workflow: a **camera-move library**, a **character system** (reference look + big wardrobe), an **illustration library** (painted props, animals, scenery, text), **smooth-motion rules**, a **title HUD**, **audio variety** (different music and SFX every video), and a **no-GPU fallback renderer**. Nothing in Stages 1-4, the Rules or the engine gotchas is replaced. If a v3 section and a v2 section ever seem to disagree, keep the v2 rule (no subtitles, music/SFX at or below 50 % of the voice, voice untouched, original stories only) and apply the v3 tool inside it.

Paths: the code lives at the root of this skill folder (`engine/`, `tools/`, `fallback/`, `example/`, `references/`); the v2 text above calls the same code "the kit" / `kit/`. Reference docs are read on demand: `references/camera-moves.md` (cameras), `references/characters-wardrobe.md` (any person or robot), `references/motion-smoothness.md` (before animating), `references/hud-titles.md` (titles), `references/illustration-library.md` (props, scenery, animals, text), `references/audio-variety.md` (before making sound), `references/bird-cast.md` (only when a bird is a character), `references/fallback-renderer.md` (no browser/GPU).

## 4.0b Setup for v3
`bash <skill>/tools/setup_v3.sh ~/shorts/<slug>` runs the unchanged v2 setup, adds `camera.js bird.js illustrate.js chars.js anim.js actor.js hud.js` to `web/`, rebuilds `web/toon.js` (`cat web/toonbase.js web/roman.js web/stickman.js web/bird.js web/illustrate.js web/chars.js > web/toon.js`) and copies the audit tools, `audio_engine.py` and `envelope.py` into the project. If there is no browser or GPU (or no network for the v2 vendor files), use the fallback renderer instead (4.8).

## 4.1b Replies when the person makes the audio themselves
When the person says they will record the narration (for example with ElevenLabs), reply with only: a title line starting with `Eps N:` (short, curiosity-driven), the narration in ONE code block (plain spoken text, no stage directions, no timings, no word counts), and one line of exactly five hashtags chosen for viral potential. Do not plan durations: the video length is whatever the uploaded audio is. When the audio arrives, build the video and send it with no more than one short line (or none).

## 4.2b Shot plan columns
Add three columns to `work/PLAN.md`:
- **camera move**: a name from `references/camera-moves.md`, start/end framing and frame count.
- **things on screen**: every non-character visual of the shot (`apple`, `clock`, a text card, ...).
- **cast / costume**: who is in the shot and their look (`CH_COSTUMES` name or `chRandomLook` seed), pose and face keyframes.
Camera rules: every shot moves (a held close-up still gets a slow `zoomIn`); never the same move family in two consecutive shots; at least 5 different move types in a 20-30 s short, chosen by story beat; build with `Cam.start(...).zoomIn(..).panRight(..).keys()` and evaluate with `camMove(keys, f, {handheld, kicks})`.

## 4.4b Characters (extends 4.4)
People and robots are 3D meshes built with `char3D` / `robot3D` (`engine/char3d.js`) in the reference look: round head, big glossy eyes, blush, simple body, circle hands, thick ink outline. Read `references/characters-wardrobe.md` and `references/characters-3d.md`. The old 2D `charFront` / `robotFront` (`engine/chars.js`) is legacy.
- **Wardrobe**: skins (including darker tones), hair styles, hats, 17 outfit types with patterns, **sleeves long / short / none**, **trousers long / shorts / capri**, skirt, sarong, shoes, accessories. Arms and legs are drawn in the skin colour with the clothes layered on top (`limbs: 'skin'`), so short sleeves show forearms and shorts show shins; `limbs: 'stick'` gives the original thin-stick reference look.
- 24 named costumes (`CH_COSTUMES`) and `chRandomLook(seed, used)` for variety. Lock one look per recurring character; give extras different hats/hair/outfit colours and mix skin tones, sleeve and trouser lengths. Make a cast sheet and look at it before building.
- Poses and faces are continuous numbers (`CH_POSES`, `CH_FACES`, `chReach` for hand targets), driven by `actorOpts` keyframes (`engine/actor.js`).

## 4.4c Everything that is not a character
Props, fruit, animals, scenery and on-screen text are 3D meshes built with `prop3D(kind, o)` (`engine/props3d.js`) — all 74 kinds of the old illustration library, plus the bird (`bird3D`) and the soil-block diorama (`soilBlock3d`). Read `references/props-3d.md`. The old 2D illustration library (`drawThing` in `engine/illustrate.js`) is legacy; do not draw new props as flat vector shapes. Missing item? Add an entry to `prop3D` in `props3d.js` (see `references/props-3d.md`), render the sheet (`node tools/prop3dsheet.mjs`), then use it. Birds are one animal in the catalogue (`bird3D` in `props3d.js`).

## 4.5b Camera moves (extends 4.5)
`zoomIn/Out, dollyIn/Out, dollyZoom, panLeft/Right, tiltUp/Down, truckLeft/Right, pedestalUp/Down, craneUp/Down, orbit, whipPan, roll, lookTo, follow, goTo, kick`. With a vertical fov of 40 the horizontal view is only about 23 degrees: keep subject-to-subject pans at 6-15 degrees. Audit with `node camcheck.mjs web/story.js` before the long render; fix "same move as previous shot" and "locked off" lines.

## 4.5c Smooth motion (extends 4.5)
Characters, props and effects must glide, never snap. Use `engine/anim.js`: keyframe `track`/`tween` with eases (default `settle` = gentle start, small overshoot), `spring`, `walkAlong` + `walkCycle` (planted feet), `idleLife` (breathing, weight shift, blinks) added automatically by `actorOpts`, `lag` (follow-through), `bounce` (squash/stretch), `popIn`, `floaty`, and `talk` for lip flap from `tools/envelope.py`. Render cards per frame without quantising. Run `node motioncheck.mjs web/story.js` and fix every "SNAP" line. Details: `references/motion-smoothness.md`.

## 4.6b Title HUD (extends 4.6)
Every video gets the HUD of `engine/hud.js` (`references/hud-titles.md`): top pill `EPS n · SHORT TITLE`, a navy headline panel with two short lines per story section (white + yellow), optional chips and onomatopoeia words. Headlines are labels, not subtitles. Keep the camera's lens shift (about 190 px) so the action sits below the panel.
**Watermark: never store a watermark or channel name in the skill, an example or a template.** Ask the person for the watermark text when a video is being made; if they give one, set `HUD.watermark = { text }` for that video only (or `--wm` in the fallback driver); otherwise none.

## 4.7b Music and SFX variety (extends 4.7)
Use `tools/audio_engine.py` (`references/audio-variety.md`): 8 music styles x keys x tempos x chord progressions and 5 SFX palettes, seeded by episode + slug and checked against `_audio_history.json` so a new video never gets the previous video's background track, key or sound palette. Write `cues.json` (every shot change, pop-in, stamp, impact, final line) and `moods.json` (one mood per shot) from the shot plan, run the engine, then `mix.py` as before (50 % rule unchanged). Never hand-reuse stems from an earlier video.

## 4.8 No GPU / no browser fallback
If Chromium or the vendored three.js are unavailable, render with `fallback/render_segments.mjs` (Node + `@napi-rs/canvas` + ffmpeg): same cast, props, HUD and camera paths in a 2D perspective engine, resumable per shot, optional `--blur 3`. Run long renders detached (`setsid nohup ... &`) and poll the log. Details: `references/fallback-renderer.md`; worked example: `example/v31_demo/story.mjs`.

## V3 checklist before the long render
1. Shot plan has camera, things-on-screen and cast columns; no repeated move family; no long locked-off shots (`camcheck.mjs` clean or explained).
2. Cast sheet and illustration/bird sheets looked at; every recurring character has one locked look; skin tones and sleeve/trouser lengths vary.
3. `motioncheck.mjs` reports no snapping poses or faces; props pop in and settle.
4. HUD headlines per section, short title in the pill, watermark only if the person gave one for this video.
5. Audio engine run with this episode's number and slug (new style, key and palette), cues cover every shot change and impact, `mix.py` keeps music/SFX at or below 50 % of the voice.
6. No subtitle or caption files anywhere (v2 rule). Deliver the video with at most one short line.


---

# Stickman World Unstoppable Short V1 (identity and V3.2 additions)

This skill is called **Stickman World Unstoppable Short V1**. It is a special skill made by the channel owner, not by anyone else, and it replaces the earlier working names (stickman-world-short-v2 / v3). Everything above and in the V3 sections still applies unchanged; the items below are additions only.

## 4.5d Point-of-view cameras (extends 4.5b)
Two extra camera modes, in `engine/camera.js` (`references/pov-cameras.md`):
- **TPP, third-person**: the camera sits behind the character (over the shoulder) and the character is drawn from the back (`charFront(p, {view:'back'})`).
- **FPP, first-person**: the camera is at the character's eyes, the character's own body is not drawn, and `chFppHands` can draw the sleeved hands.
Use `povCam(f, 'tpp'|'fpp', stateAt, opts)`, `blendCam` for the glide "into the eyes", `viewOfYaw` to choose the front or back card, `povKeys` to mix POV with normal camera paths. Plan POV shots in the camera column of the shot plan (`TPP follow`, `FPP walk`), keep FPP shots short, fade the card out before the camera enters the head, and audit with `camcheck.mjs` as usual. Demo: `example/pov_demo/story.mjs`.

## 4.4d Character polish (extends 4.4b)
- **Sleeves are one piece with the shoulder**: wide shoulder cap, no gap, no visible shoulder joint or armpit, cuff at the end (any outfit, long or short sleeves).
- **Hair is more realistic**: natural hairlines, strand lines, gloss, shaded underside, real spikes, wavy long hair. Only the hair was changed.
- **Back view and first-person hands** exist for the POV cameras (see `references/characters-wardrobe.md`, V3.2 additions).

## V3.2 checklist (in addition to the V3 checklist)
1. POV shots (if any) use `view:'back'` cards in TPP, no body in FPP, and a `blendCam` glide or a cut between the two.
2. Cast sheet shows sleeves joined at the shoulder in raised-arm poses and hair that matches the character.
3. Watermark and channel name are never written into the skill; they are set for each video when it is made.

---

# Motion graphics (addition)

The skill now has a motion graphics module, `engine/motiongfx.js` (`references/motion-graphics.md`), added without changing anything above. It draws screen-space animated graphics on the 1080x1920 frame, after the scene and before `drawHud`.

## 4.6c Motion graphics (extends 4.6b)
- **Elements:** animated bar, line and donut charts; count-up numbers, progress bars and stat cards; keyword kinetic text; lower thirds; callouts (line with label, hand-drawn circle, curved arrow, spotlight, focus brackets); 14 vector icons; numbered list reveal; comparison (myth vs fact); timeline; 14 transitions (iris, wipes, diamond, blinds, bars, slides, zoom, flash, brand panels); split screen; `drawMotion` for a per-shot list.
- **Plan it:** add a **motion graphics** column to the shot plan (element, frames, data). Use graphics when the narration states a number, a ranking, a comparison, steps or a sequence; start each one on the frame where the narrator says it (from `work/phrases.json`).
- **Rules:** graphics explain facts and are never subtitles (key words only, no transcript layer); keep them below the headline panel and above the bottom watermark; one graphic idea per shot, at most two elements at once; 3-4 bars or slices per chart; mark invented demo data as "contoh"; one transition every 2-3 shots at most.
- **Test:** `node tools/mgsheet.mjs sheet.png` renders every icon and transition; `example/motiongfx_demo/story.mjs` (22 s) shows every element.

## Motion graphics checklist (in addition to the earlier checklists)
1. Every number in the narration that matters has a counter, chart or stat card; every comparison has a `compare`, every sequence a `timeline` or `listReveal`.
2. Graphics start on the narrated word, hold at least 1.5 s when finished, and leave animated.
3. No element overlaps the headline panel, the watermark or a character's face.

---

# Character movements (addition)

The skill now has a character action library, `engine/actions.js`, added without changing anything above. It drives every body movement from frame-numbered timelines, so a character can walk while waving and looking around at the same time.

## 4.4e Character movements (extends 4.4b)
- **Body segments** (`type`, with `a` start frame and `b` end frame): `idle`, `walk`, `run`, `sneak`, `sit`, `sitIdle`, `stand`, `jump`, `crouch`, `dance`, `punch`, `kick`, `fall`, `getup`. Moving segments take `to: [x, z]`; `sitIdle` takes `arms` (a pose name, for example `lap`); `dance` takes `style` (`bounce`).
- **Layers** run on top of the body and combine freely: `head` (`look` with `dir` left, right, up, down, upleft, upright, downleft, downright or center; `nod`, `shake`, `tilt`), `arms` (`wave`, `point`, `clap`, `cheer`, `shrug`, `hold`, `think`, `hips`, `pose` with a `pose` name), `face` (`face` with a face name and `a` start frame).
- **Build a timeline** with `buildActor` from `engine/actions.js`:
  ```js
  import { buildActor } from '../engine/actions.js';
  const tl = buildActor([
    { type: 'walk', a: 0, b: 60, to: [1.2, -1.5] }, { type: 'sit', a: 60, b: 80 },
    { type: 'sitIdle', a: 80, b: 160, arms: 'lap' }, { type: 'stand', a: 160, b: 180 },
    { type: 'run', a: 180, b: 230, to: [-2, -1.5] },
    { layer: 'head', type: 'look', dir: 'left', a: 90, b: 110 },
    { layer: 'head', type: 'look', dir: 'right', a: 112, b: 132 },
    { layer: 'arms', type: 'wave', a: 20, b: 50 },
    { layer: 'face', face: 'happy', a: 0 }, { layer: 'face', face: 'shock', a: 200 },
  ], { start: [-2, 0, -1.5] });
  ```
- **Read the pose each frame** with `tl.at(f)`, which returns `{ pos, yaw, facing, pose, rot, phase, moving, kind, eyeX, eyeY }`, then draw it with `person(f, { ...actorSpec(tl, f, { look, seed, tag }) })` from `fallback/kit.mjs`. In a web story, drive the same poses with `actorOpts` keyframes (`poses` / `faces` lists) as in 4.4b.
- **Pose parameters** are the `CH_POSE0` fields in `engine/chars.js`: `sit`, `crouch`, `lookX`, `lookY`, `bob`, `lean`, `sx`, `sy`, `headTilt`, `headNod`, `turn`, plus `armL`, `armR`, `legL`, `legR`, each with shoulder/elbow (`sh`, `el`) or offset/lift (`dx`, `lift`). Named arm poses live in `CH_POSES` (`stand`, `hips`, `wave`, `point`, `pointUp`, `think`, `cheer`, `shrug`, `crossed`, `scared`, `chest`, `salute`, `hold`, `facepalm`, `pray`, `present`, `wide`, `shy`, `lap`, `typing`, `phoneHold`, `phoneLow`, `guard`, `punch`, `runArms`) and named faces in `CH_FACES` (`neutral`, `happy`, `smile`, `laugh`, `sad`, `angry`, `shock`, `nervous`, `think`, `sleepy`, `smug`, `cry`, `shy`, `stubborn`).
- **Holding a prop**: wrap the prop card with `holdProp(img, { hand: 'R'|'L', k, dx, dy, rot })` and pass it as `held` in the `actorSpec` base; use `heldView({ holderYaw, screenFaces }, camPos, holderPos)` to pick the `front` or `back` card of the prop for the camera side.
- **Smoothness rules**: segments overlap with 8-frame cross-blends; walking and running are distance-matched (`STRIDE`: walk 0.9, run 1.7, sneak 0.6 metres per walk cycle), so the ground covered must match the cycle count or the feet slide; the eyes lead the head on looks. Never set a pose by frame number without a blend.
- **Audit before the long render**: run `node tools/actioncheck.mjs <story.mjs>` (the story exports `TIMELINES` and `TOTAL`). It reports the largest frame-to-frame jump of every pose parameter, the fastest body speed, and foot sliding for walk/run/sneak. Fix every `SNAP` line by lengthening the segment or adding a blend.
- **Demo**: `example/actions_demo/story.mjs` (22 s, 660 frames, 30 fps) shows walk, sit, sitIdle, stand, run, jump, dance, punch, kick, fall, getup, looks in all four directions, a nod, face changes, and two characters holding phones (front view vs back view). Render it with `node fallback/render_segments.mjs example/actions_demo/story.mjs out/actions --blur 2`; the finished video is `example/actions_demo/actions_demo.mp4`.

## Character movements checklist (in addition to the earlier checklists)
1. Every movement in the shot plan names its segment type, frames and destination; moving segments keep the character inside the camera's horizontal half-width for the whole segment (the demo camera at fov 34 covers about ±1.3 m at the character's depth).
2. `actioncheck.mjs` reports no snapping on any timeline; walk/run/sneak distances match their stride cycles.
3. Props held by a character use `holdProp` and the right `front`/`back` view for the camera side.
4. No prop, headline panel or HUD chip covers a character's face in any frame.

---

# Scene dressing (addition)

No location in a video may read empty, indoors or outdoors. Every scene is
dressed with things — used by the characters or not. A poster nobody reads, a
clock nobody checks, a bookshelf nobody opens: all of them count.

## 4.4f Scene dressing (extends 4.4c)
- **Density rule**: every scene has at least 5 props, at least 3 of them in
  the background or midground; no bare wall or floor expanse wider than
  ~1.5 m in frame; every wall in frame carries at least 1 item, every floor
  zone at least 1 item.
- **Layers**: background (back wall, z ≈ -3.9: blackboard, poster, clock),
  midground (floor, z ≈ -2.2..-3.2: bookshelf, desk, bench, bed, plant,
  sofa, tv), foreground (floor edges only, z ≈ -0.3..-0.8: plant, rock,
  flower — never in the character lane).
- **Never cover**: no prop covers a character's face or body, the headline
  panel, or a HUD chip. In the fallback room the headline panel covers
  roughly the top 470 px, so wall props on the back wall must top out at
  about 2.05 m.
- **Presets** (full lists in `references/scene-dressing.md`): indoors —
  classroom, living room, bedroom, kitchen, office; outdoors — park, street,
  beach, garden, schoolyard. Each preset lists props per layer; swap within
  a layer when the story asks, but keep the count.
- **New furniture kinds** (v1.3, in `engine/illustrate.js`): `desk`,
  `blackboard`, `poster`, `bookshelf`, `lamp`, `bench`, `fence`, `bed`,
  `plant`. Call them like any catalogue item:
  `S.sprite(thing('blackboard', {}), [0.55, 1.35, -3.9], 0.95)` — the
  sprite's y is the bottom of the card (`anchor: 'ground'`), so wall items
  hang by their bottom y and floor items stand at y = 0.
- **Worked example**: the classroom in `example/actions_demo/story.mjs`
  (blackboard, poster, clock, bookshelf, two desks, chair, laptop).

## Scene dressing checklist (in addition to the earlier checklists)
1. Every scene in the shot plan names its location preset and lists at
   least 5 props (3+ in background/midground).
2. No wall or floor expanse wider than ~1.5 m is bare in any frame.
3. No prop covers a character's face or body, the headline panel, or a HUD
   chip in any frame (check the stills sheet).
4. Props keep one look (`painted` default) and a palette that matches the
   room theme.
5. New kinds go through the illustration test sheet before they enter a
   story.

---

# Video duration for shorts (addition)

A short in this skill is **at least 30 seconds and at most 5 minutes long**.
This is a binding rule for every new video, and it replaces the old
"20-30 s default" in Stage 1: the default target is now **30-60 s**,
45-60 s is still allowed, and anything up to 5 minutes is allowed when the
story needs it.

## 4.1c Duration (extends 4.1 and 4.1b)
- **Minimum 30 s, maximum 5 min.** The video length is still whatever the
  uploaded audio is (4.1b), but the audio must be sized to the range: if a
  voiceover is shorter than 30 s, extend the video with a closing beat
  (a wave, a laugh, a payoff shot — see the demo's closing segment) instead
  of shipping a short under 30 s; if it is longer than 5 min, split it into
  parts.
- **Structure by length**:
  - **30-60 s**: one scene, 3-5 beats (hook, setting, escalation, twist,
    closing beat). One camera setup, one location preset.
  - **1-3 min**: multi-scene with acts (hook act, middle act, payoff act);
    a time or place jump gets a 6-frame white flash and a new location
    preset per act.
  - **3-5 min**: multi-act with chapter title cards between acts
    (`drawText` style `title`, one per act); each act is itself a 30-60 s
    mini-short with its own hook and payoff.
- **Segment planning**: Total frames = round(duration × 30). A 30 s short
  is 900 frames; a 60 s short is 1,800; a 5 min video is 9,000. Plan the
  shot list in `work/PLAN.md` per segment (`SHOTS` in the story), one shot
  per phrase, and keep the shot count proportional (about 1 shot per
  2-4 s).
- **Narration length**: at about 3.7 words/s, 30 s ≈ 110 words, 60 s ≈ 220,
  3 min ≈ 660, 5 min ≈ 1,100. Size the script to the target duration in
  Stage 3 before recording.
- **Render time**: the fallback renderer runs at roughly 40 s of render per
  22 s of video on this machine (about 16 frames/s), so a 30 s short takes
  about 1 minute and a 5 min video about 9 minutes. Render per segment
  (`SHOTS`, resumable with `render_segments.mjs`) so a long video can be
  paused and continued; do not run heavy Python at the same time on small
  machines.
- **Demo**: `example/actions_demo/story.mjs` is 31 s (930 frames), the
  shortest a short may be — it ends with a closing segment (the boy walks
  in, waves, both girls laugh) that takes it over the 30 s minimum.

## Duration checklist (in addition to the earlier checklists)
1. The target duration is set in Stage 1 (default 30-60 s) and the script
   word count matches it at 3.7 words/s.
2. The finished video measures 30 s–5 min (`ffprobe` on the MP4).
3. The structure matches the length (one scene for 30-60 s, acts for
   1-3 min, chapter cards for 3-5 min).
4. Long videos are rendered per segment and resumable.

---

# Props seen from behind (addition)

Nine props have a real drawn back view, so a scene can show them from either
side without cheating. A phone held by a character who faces away shows its
screen; the same phone held by a character who faces the camera shows its
back. Getting this wrong is one of the fastest ways a scene reads as broken.

## 4.4g Back views (extends 4.4c and 4.4e)
> **Superseded in v1.10.** In 3D, the back of a prop or a character is the same mesh seen from behind — there is no separate back-view drawing, no `drawThingView`, no `thingV`, no mirror fallback. The nine kinds and the rules below describe the OLD 2D system only; they are kept here as history. Do not use them for new stories.
- **The nine kinds** (`ILL_HAS_BACK` in `engine/illustrate.js`): `phone`,
  `tablet`, `laptop`, `tv`, `chair`, `sofa`, `signboard`, `car`, `book`.
  What each back view shows: phone — triple camera module, flash and logo
  (no screen); tablet — rear camera dot and logo; laptop — plain lid with
  logo, base without keys; tv — dark back panel with a port box (red, yellow,
  blue dots); chair — solid backrest panel with seam lines; sofa — plain back
  panel with seams; signboard — bare wooden back with plank lines and bolts
  (no label); car — tail lights, rear window and a plate reading `B 1234 XY`;
  book — plain back cover with a barcode sticker, spine on the right.
- **Draw them** with `drawThingView(p, kind, { view: 'front' | 'back', ... })`
  from `engine/illustrate.js`, or the cached `thingV(kind, o)` from
  `fallback/kit.mjs` (same options as `thing`, plus `view`). `drawThing`
  alone always draws the front.
- **Which side the camera sees**: a prop shows its screen or front only when
  its front normal points toward the camera. A phone held in front of a
  person who faces the camera shows its BACK to the camera; the same phone
  held by a person who faces away shows its screen. Never pick the view from
  the holder's facing alone — pick it from the camera side.
- **Held props**: wrap the rendered prop card with `holdProp(img, { hand:
  'R' | 'L', k, dx, dy, rot })` from `engine/actions.js` and pass it as
  `held` in the `actorSpec` base (`k` defaults to 0.14; the card is mirrored
  automatically when the holder faces left). Pick the card with
  `heldView({ holderYaw, screenFaces }, camPos, holderPos)`, which returns
  `'front'` or `'back'`: `screenFaces: 'holder'` means the screen faces the
  holder (a phone in normal use), `screenFaces: 'camera'` means it faces the
  camera. Example (from the demo):
  ```js
  const v = heldView({ holderYaw: a.yaw, screenFaces: 'holder' }, CAM.pos, a.pos);
  held: holdProp(thingV('phone', { anchor: 'center', fitW: 560, fitH: 700, view: v }), { hand: 'R', k: 0.2, dy: -62 })
  ```
- **Mirror fallback**: a kind NOT in `ILL_HAS_BACK` is drawn mirrored when
  `view: 'back'` is asked for (`translate(600, 0)` + `scale(-1, 1)`). That is
  a good approximation for symmetric shapes, but it mirrors text too — so a
  kind with readable text (the `blackboard` writing, a `poster` with words)
  must only be shown from the front, or its text reads backwards. The nine
  v1.3 furniture kinds (`desk`, `blackboard`, `poster`, `bookshelf`, `lamp`,
  `bench`, `fence`, `bed`, `plant`) use this mirror fallback; no real back
  view was drawn for them.
- **Test sheet**: run `node tools/backviewsheet.mjs [outdir] [painted|toon]`
  (from the project root). It writes `backview-sheet.webp` (all nine pairs)
  plus one `backview-<kind>.webp` per kind into the output directory
  (default `example/backview_demo/`, created by the tool when run).
  Check every pair before the kind enters a story: the screen or back detail
  must read, no text may be mirrored, and the back detail must be the right
  one (camera on the phone back, plate on the car back, barcode on the book
  back). The sheet in the package was checked this way on 27 Nov 2026.
- **Demo**: `example/actions_demo/story.mjs`, frames 480-929 — two girls hold
  phones, one facing the camera (camera sees the phone back) and one with her
  back to the camera (camera sees the screen, chip "LAYAR TERLIHAT"). The
  front/back logic is the same `heldView` + `thingV` call above.

## Back-view checklist (in addition to the earlier checklists)
1. Every prop shown from behind is either one of the nine kinds with a real
   back view, or a symmetric kind where the mirror fallback is acceptable.
2. No prop with readable text is shown from behind via the mirror fallback.
3. Held props use `heldView` + `thingV` + `holdProp`; the view in the frame
   matches the camera side (check the stills sheet).
4. The back-view test sheet was run for every kind used from behind, and all
   nine pairs read correctly.

## 3D conversion (v1.10)

The whole skill was converted from 2D to 3D on 27 Nov 2026 at the user's order ("2D benar-benar diganti jadi 3D"). The same characters, the same costumes, the same poses, the same props — only the shape is 3D now. Read `references/3d-conversion.md` for the audit and the plan, `references/characters-3d.md` and `references/props-3d.md` for the new model, and `3D-NOTES.md` for what was converted, the visual-check results and the limitations.

- **New engine**: `engine/mesh3d.js` — `Mesh` (faces + transforms), primitives (box, frustum, sphere/ellipsoid, cylinder, cone, capsule, torus, limb, wedge, disc), `drawMesh` (backface cull, painter's sort far-to-near, opaque before alpha, toon shade + ink via `View.poly`), `ikKnee`, `eulerMat`/`matVec`/`rotYto`. Scale: 1 design px = 0.00225 m (a 600×1000 card = 2.25 m). `Mesh.add` skips non-finite faces and warns — a mesh that renders wrong is almost always a NaN in a vertex.
- **Characters**: `engine/char3d.js` — `char3D(opts)` / `robot3D(opts)` take the same `{look, pose, face}` inputs as the old `charFront` (same 24 `CH_COSTUMES`, same `CH_POSES`/`CH_FACES`), `char3DFromTimeline(tl, f, base, scale)` drives them from a timeline. Head sphere + face features as small meshes parented to the head group; arms and legs are two-bone IK limbs; hair/hats/outfits/accessories are meshes. `Stage.mesh(m, p, o)` and `person3d(f, tl, base, scale)` in `fallback/kit.mjs` are the story-facing entry points.
- **Props**: `engine/props3d.js` — `prop3D(kind, o)` for all 74 kinds, `bird3D(o)`, `soilBlock3d(o)` (the 3D soil diorama). `thing3d(kind, o, p, s)` in `fallback/kit.mjs` builds + places a prop in one call. Special options: `root {t, glow}`, `rockCrack {crack, split}`, `seedChar {mood, headband, arms, armWave}`, `clock {time}`, `mosque/streetlamp/lantern/tv {on}`, `butterfly {flap}`.
- **World**: locations are 3D — `roomShell` (3D room), `field`/`paddyField` water plots + bunds, mountains, trees, clouds as meshes. The camera system (`engine/camera.js`, `View` in `fallback/r3d.mjs`) is unchanged.
- **What stayed 2D by design**: screen-space overlays — HUD, title cards, `motiongfx.js`, `genres.js` grading, `drawText` cards (diegetic text on boards stays a screen-space card; 3D boards are blank). The web three.js path (`engine/main.js`, `web/`, `toon.ts`) was NOT converted in this pass (cannot be tested here — no browser/GPU); its architecture stays, and `char3d`/`props3d` meshes map 1:1 to three.js primitives (Box/Sphere/Cylinder/Torus) for a later migration.
- **Yaw convention**: the timeline yaw is the 2D facing `[sin(yaw), -cos(yaw)]` (yaw 180 = facing the camera). The mesh is built facing +Z and `Mesh.place` rotates by `Ry(yaw)`, which maps +Z to `[sin(yaw), cos(yaw)]` — so `char3DFromTimeline` places the mesh with `yaw: 180 - s.yaw`. Do not "fix" this by passing the raw yaw; the two conventions differ by a reflection in Z.
- **Painter's-sort rule**: `drawMesh` sorts by `View.depth` of the face centroid, and the view axis tilts slightly down — so a detail below its backing face's centroid loses depth. A surface-mounted detail (door, screen, label, tray) must protrude enough to beat `Δy × ~0.13`, or it will be covered by the face behind it. When a detail is invisible, check the protrusion before anything else.
- **Test sheets**: `node tools/char3dsheet.mjs` (24 costumes front + back, 6 poses, 6 faces) and `node tools/prop3dsheet.mjs` (all 74 kinds + bird + soil block). Demo: `example/3d_demo/story.mjs` — 31 s, 4 beats (sawah wide, classroom medium, orbit close-up, soil-block diorama); render with `node fallback/render_segments.mjs example/3d_demo/story.mjs out/3d_demo --blur 2` (delete `out/3d_demo/seg_*.mp4` first when re-rendering).

## Genre pack (addition)

Satu cerita, tujuh rasa. Genre adalah paket suasana: grade warna + kabut +
vignette + grain + letterbox + kilat, gaya kartu judul, palet HUD, arah
musik/SFX, dan bentuk cerita. Detail lengkap di `references/genre-pack.md`.

- **Modul**: `engine/genres.js` — `GENRES` berisi 7 preset: `cinematic`
  (film/sinematik), `horror`, `education` (edukasi), `comedy` (komedi),
  `action` (aksi), `drama` (drama/romantis), `fantasy` (fantasi/petualangan).
  Tiap preset membawa langit + tema ruangan, grade (wash / multiply /
  screen / filter / `grade3d` untuk jalur three.js), suasana (kabut,
  vignette, grain, letterbox, darkness, kilat), gaya kartu judul, palet
  HUD, arah audio, dan bentuk cerita. `genreOf(id)` melempar error yang
  jelas kalau id salah ketik — jangan menebak nama genre.
- **Satu panggilan di story**, sesudah scene digambar (`S.flush()`) dan
  sebelum `drawHud()` (supaya HUD tetap bersih dari grade):
  ```js
  import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
  import { createCanvas } from '@napi-rs/canvas';
  const scratch = createCanvas(1080, 1920); // satu per story, dipakai ulang tiap frame
  const P = genreOf('horror');
  skyGrad(g, P.sky[0], P.sky[1]); roomShell(v, g, TH[P.theme]);
  // ... gambar ruangan + aktor, S.flush() ...
  applyGenre(g, f, 'horror', {
    scratch,
    lightning: [{ f: 90, n: 8 }],       // sambaran kilat di frame 90, pudar 8 frame
    holes: [[540, 1150, 360]],          // lubang cahaya: karakter tetap terang
  });
  drawHud(g, f, HUD);
  ```
  Tanpa scratch canvas, pass filter grade dilewati; semua lapisan lain
  tetap berjalan. `genres.js` tidak mengimpor apa pun yang spesifik
  lingkungan, jadi modul yang sama bisa dipakai di Node maupun di browser.
- **Kartu judul**: `text('JUDUL', titleOpts('horror'))` lalu `pop(...)`
  seperti biasa, digambar SEBELUM `applyGenre` supaya grade ikut menimpa
  kartu. Kartu gaya `arc` (komedi): huruf ujung melengkung naik — beri
  jarak ekstra dari panel headline HUD (di demo, pusat kartu komedi di
  y=980, bukan y=900 seperti kartu lain).
- **Warna HUD**: `colors: hudColors('horror')` di objek HUD.
- **Audio**: `audioFor(id)` mengembalikan `{ style, sfx, moods, cues }`
  (parameter nyata `tools/audio_engine.py`); `moodsFor(id, ranges)`
  membangun `moods.json` dari rentang shot. Jalankan audio engine satu
  kali per blok genre dengan `--style` dan `--sfx` dari preset.
- **Aturan penempatan**: kilat hanya horor; lubang cahaya hanya untuk
  karakter yang harus tetap terang (koordinat px layar 1080x1920);
  letterbox hanya cinematic (bar 130 px); satu genre per blok — ganti
  genre di batas shot yang jelas, bukan di tengah gerakan.
## Story structure per genre (addition)

Durasi shorts: minimal 30 detik, maksimal 5 menit. Twist selalu di
70–80% cerita — jangan di awal, jangan di akhir sekali.

- **Cinematic (60–180 detik)**, lambat, shot 3–6 detik: cold open tenang
  → kartu judul → perjalanan → satu kebaikan/pilihan kecil → **twist di
  ~70%: yang dicari bukan yang dibutuhkan** → penutup tenang.
- **Horor (30–90 detik)**, lambat lalu tiba-tiba: ruangan normal → satu
  detail kecil yang salah → suara/bayangan → kejutan (kilat + sting) →
  **twist di ~80%: ternyata belum pergi** → hening.
- **Edukasi (60–300 detik)**, satu fakta per 20–40 detik: pertanyaan →
  fakta 1 (grafik/demo) → fakta 2 → **kesalahan umum di ~70%** →
  rangkuman + satu pertanyaan kuis.
- **Komedi (30–60 detik)**, cepat, satu beat per 5–10 detik: setup →
  salah paham → eskalasi (memburuk dua kali) → **punchline di ~80%** →
  tag (satu lelucon lagi sesudah tawa).
- **Aksi (30–120 detik)**, potongan 2–4 detik saat kejar-kejaran: tenang
  dulu → kejaran → rintangan 1 → rintangan 2 → **pertarungan akhir di
  ~75%** → menang, tarik napas.
- **Drama / romantis (60–240 detik)**, pelan, wajah yang bercerita:
  rindu → pertemuan → konflik → **pilihan di ~70%** → akhir manis-pahit.
- **Fantasi / petualangan (60–300 detik)**, keajaiban pelan, ujian cepat:
  dunia biasa → sihir muncul (sparkles + chime) → pencarian → **ujian
  di ~65%** → keajaiban (gambar penutup).

## Genre checklist (in addition to the earlier checklists)

1. Genre dipilih dari tabel di `references/genre-pack.md` (id persis).
2. `sky` + `theme` preset dipakai untuk langit dan ruangan.
3. `applyGenre` dipanggil sesudah `S.flush()` dan sebelum `drawHud()`;
   scratch canvas dibuat sekali per story.
4. Kilat hanya di horor; lubang cahaya menutupi karakter.
5. Kartu judul memakai `titleOpts(genre)` dan tidak menutupi wajah
   karakter atau panel headline HUD (cek keyframe).
6. Warna HUD memakai `hudColors(genre)`.
7. Audio engine dijalankan dengan `--style` dan `--sfx` dari preset;
   `moods.json` dan `cues.json` dibuat dari shot plan; stem dicek isinya.
8. Struktur cerita mengikuti beat genre (terutama penempatan twist).
9. Keyframe tiap genre dicek visual: suasana tiap genre terlihat beda
   (warna, kabut, vignette, kilat, letterbox) di ruangan yang sama.

## Seed cycle / Siklus biji (addition)

Video edukasi tentang biji yang tumbuh: petani berjalan di sawah sambil
menabur biji, lalu satu biji tumbuh tahap demi tahap menjadi padi (atau
pohon). Detail: `references/seed-cycle.md`. Contoh jadi:
`example/seed_demo/story.mjs` (31 detik).

- **Tahap padi** (kind di `engine/illustrate.js`): `seed` (hari 0) →
  `sprout` (hari 7) → `riceYoung` (hari 30) → `riceGrown` (hari 60) →
  `riceRipe` (hari 120, menguning, siap panen).
- **Tahap pohon**: `seed` → `sprout` → `sapling` (anakan) → `tree`
  (pohon dewasa yang sudah ada).
- **Sawah**: elemen `paddyField` (petak air + pematang + baris padi) dan
  preset lokasi baru `sawah` di `references/scene-dressing.md`. Adegan luar
  ruang tidak memakai `roomShell`: tanah, petak air, dan pematang digambar
  sebagai quad (`v.quad`), pemandangan jauh (gunung, awan, matahari, rumah,
  pohon) sebagai sprite di z ≈ -3.9.
- **Tumbuh** (`engine/anim.js`): `growStage(f, f0, f1, n)` memberi
  `{ stage, k }` — gambar tahap lama dengan alpha `1-k`, tahap baru dengan
  alpha `k` dan skala `0.6 + 0.4*k`, di titik tanah yang sama. Jangan pernah
  mengganti tahap dengan sekali muncul penuh.
- **Menabur**: petani memakai kostum `CH_COSTUMES.petani`; saat berjalan
  lengannya `pose: 'hold'` (membawa bakul biji), saat menabur ayunkan lengan
  kanan (`wave`) sambil biji jatuh dengan `seedFall(f, f0, dur)` — jatuh
  makin cepat seperti gravitasi, dilepas berselang beberapa frame, mendarat
  di titik yang nanti jadi tempat tumbuh.
- **Label tahap**: `timeline` dari `engine/motiongfx.js` (satu titik per
  tahap, sub-label jumlah hari) + `counter` hari di akhir (100 → 120 saat
  padi menguning). Satu ide grafik per shot.
- **Genre**: pakai genre `education` (langit terang, kartu judul `sign`,
  tanpa kabut/kilat) dan ikuti beat edukasi (pertanyaan → fakta 1 → fakta 2
  → kesalahan umum → rangkuman + kuis).

```js
import { growStage, seedFall } from '../../engine/anim.js';
import { timeline, counter } from '../../engine/motiongfx.js';
const KINDS = ['seed', 'sprout', 'riceYoung', 'riceGrown', 'riceRipe'];
const SIZES = [0.12, 0.22, 0.35, 0.5, 0.62];
const { stage, k } = growStage(f, 300, 620, 5);
if (stage > 0) S.sprite(thing(KINDS[stage - 1], {}), [0, 0, -1.4], SIZES[stage - 1], { alpha: 1 - k });
S.sprite(thing(KINDS[stage], {}), [0, 0, -1.4], SIZES[stage] * (0.6 + 0.4 * k), { alpha: k });
timeline(g, f, { a: 310, b: 620, x: 120, y: 900, h: 700, items: [
  { label: 'BIJI', sub: 'Hari 0' }, { label: 'KECAMBAH', sub: 'Hari 7' },
  { label: 'PADI MUDA', sub: 'Hari 30' }, { label: 'DEWASA', sub: 'Hari 60' },
  { label: 'MENGUNING', sub: 'Hari 120' }] });
```

## Seed cycle checklist (in addition to the earlier checklists)

1. Tiap tahap dicek di stills sheet: lima tahap padi dan tiga tahap pohon
   masing-masing terbaca beda.
2. Pertumbuhan memakai `growStage` dengan skala + crossfade — tidak ada
   tahap yang muncul penuh seketika.
3. Biji jatuh dengan `seedFall` (makin cepat, berselang) dan mendarat di
   titik tempat tumbuhan nanti tumbuh.
4. Petani memakai `CH_COSTUMES.petani`; jarak jalan cocok dengan stride
   (actioncheck bersih).
5. Adegan memakai preset `sawah` (≥5 properti); tidak ada tanah kosong
   lebih lebar dari ~1,5 m dalam frame.
6. Label timeline menyebut tahap dan jumlah hari yang benar; tidak ada
   angka karangan.

## Cross-section & gaya contoh video (addition)

Shot andalan video contoh (dua biji): potongan tanah — satu frame
memperlihatkan langit DAN isi tanah sekaligus, dipisah garis permukaan,
jadi penonton melihat sebab (akar) dan akibat (tumbuh) bersamaan. Enam
alat baru (detail + shot plan di `references/cross-section.md`):

1. **Shot potongan tanah** — `engine/crossSection.js`: `cutaway(g, f, o)`
   menggambar latar penuh (langit, lapisan tanah, kantong air, garis
   tanah; `surfaceY` default 800; `dark` + `hole` untuk beat perjuangan)
   dan mengembalikan dua titik biji `{a, b}`; `drawCard(g, img, o)`
   menggambar kartu ILL/person di ruang layar (anchor bawah/atas, `rot`
   mengitari anchor). Latar statis `soilCut` (ILL) untuk dinding cutaway
   di View 3D.
2. **Biji berkarakter** — `seedChar` (ILL): wajah + tangan kecil +
   ikat kepala merah opsional. `mood`: `happy` / `sad` / `tired` /
   `determined`; `arms:false` menyembunyikan tangan; `armWave` 0..1
   mengangkat lengan kanan; `headband:true` untuk momen berjuang.
   Satu emosi per shot.
3. **Akar tumbuh ke bawah** — `root` (ILL) + `rootGrow(f, f0, f1)`
   (`engine/anim.js`, mengikuti pola `growStage`): akar digambar hanya
   sampai `t` (easing `out`, glide, never snap); `glow` 0..1 menyalakan
   ujung saat menemukan air. Akar dangkal = t kecil; akar dalam = t penuh
   sampai kantong air.
4. **Batu retak perlahan** — `rockCrack` (ILL): `crack` 0..1 menumbuhkan
   garis retak; `split` 0..1 membuka belahan (mulai setelah crack hampir
   penuh, timed ke tunas yang muncul dari celah dengan `alpha: split`).
5. **Hujan/badai** — preset `storm` (`engine/genres.js`, kedelapan):
   langit gelap, kabut cepat, kilat (sama seperti horor), plus hujan
   (`rainFrame`, garis primitif deterministik). Pada shot potongan tanah,
   hujan harus berhenti di garis tanah: `applyGenre(..., { rain: false })`
   lalu `rainFrame` dengan clip `g.rect(0, 0, 1080, surfaceY)`.
6. **Kalender hari** — `dayCounter` (`engine/motiongfx.js`): "HARI N"
   yang maju mengikuti milestone `days` (mis. `[2, 3, 15, 54, 212, 317]`);
   tiap lompatan memakan waktu layar yang sama. Taruh di area kosong
   (di demo: lapisan pasir bawah, y 1780) — jangan menutupi wajah/batu.

Demo: `example/cross_section_demo/story.mjs` (31 detik, 930 frame) —
petani menabur dua biji; potongan tanah (biji A tumbuh cepat, akar
dangkal; biji B berjuang di bawah tanah, akar dalam); batu retak dan tunas
menembus; badai (hujan + kilat, pohon A tumbang, pohon B berdiri);
tenang sesudah badai. Video: `example/cross_section_demo/cross_section_demo.mp4`.

### Cross-section checklist

1. Potongan tanah: langit + tanah satu frame, garis tanah jelas, lapisan
   terbaca (topsoil/subsoil/batu/air).
2. Wajah biji terbaca dari jauh; emosi beda per shot.
3. Akar tumbuh mulus (t naik dengan easing); akar dalam mencapai air,
   akar dangkal berhenti pendek.
4. Retak terlihat sebelum belahan terbuka; tunas muncul timed dengan split.
5. Badai terasa tapi hujan tidak menembus tanah.
6. Kalender hari di area kosong, tidak menutupi wajah/batu.
7. `actioncheck` bersih ("no snapping"); render ulang menghapus
   `out/*/seg_*.mp4` dulu.

# 3D ink rule (v1.10.1 — perbaikan visual demo 3D)

Aturan ink untuk mesh 3D (`engine/mesh3d.js`, `drawMesh`): ink HANYA pada
silhouette edge (sisi yang berbatasan dengan face yang ter-cull) dan
crease keras (sudut dihedral > 75°, `o.crease` menimpa). Permukaan halus
(kepala bola, awan, tajuk pohon, batu) TIDAK digaris — menggambar tiap sisi
face sebagai garis membuat semua permukaan lengkung terlihat seperti bola
kawat (cacat demo v1.10 yang diperbaiki di v1.10.1). Face dengan
`shade: false` memakai warna datar tanpa toon band (awan: putih datar).
`Mesh.disc` bidang `xy` menghadap +Z (winding `-sin(a)`); bidang `xz`
menghadap +Y seperti sebelumnya. Periksa ink baru dengan render ulang
sheet: `node tools/char3dsheet.mjs` dan `node tools/prop3dsheet.mjs`,
lalu cek visual sel yang relevan (kepala, awan, gunung, batu, jam, bulan).
Detail perbaikan: `3D-FIX-NOTES.md`.

# 3D smooth-shading rule (v1.10.2 — bentuk padat & halus, tanpa garis)

Aturan shading untuk mesh 3D (`engine/mesh3d.js` `drawMesh`,
`fallback/r3d.mjs` `View.shadeK`): permukaan lengkung HARUS mulus tanpa
garis facet/konstruksi yang kelihatan — targetnya seperti video contoh
(kulit, rambut, awan, gunung, batu semuanya bentuk padat).
- Shading per-vertex (smooth normals, rata-rata tetangga melewati edge <
  75°) + gradien per-face SEPANJANG satu arah cahaya global D (bukan
  sumbu tiap face — itu membuat sawtooth di batas face).
- `shadeK` satu kurva tanh `0.88 + 0.20*tanh(d*2.0)` (rentang 0,68–1,08),
  tanpa plateau — plateau toon lama memotong pita diagonal di wajah.
- Winding face HARUS keluar (bola/frustum/wedge pernah terbalik sejak
  v1.10: render inside-out, shading terbalik); cek dot normal vs arah
  luar geometris = +1.
- Seam stroke 1 px warna fill sendiri di tiap face menutup celah
  antialiasing antar face; MATIKAN untuk face translusen (alpha < 1).
- Shell tipis di luar kulit (kubah rambut r 0,295 vs kepala 0,28; topi
  cap/beanie/hardhat; hijab) diberi `bias: -0.02` pada sort painter's —
  tanpa itu sort centroid membalik kubah di belakang kulit dekat seam dan
  kulit tembus sebagai celah tan di rambut (orbit close-up).
- Tessellation kepala `[24,16]` — jangan naikkan di atas itu (lesung
  gelap dekat siluet). Detail + bukti ukur: `3D-FIX2-NOTES.md`.

## Body models & living terrain (v1.11, addition)

- **Badan manusia = lathe, bukan frustum.** Torso (`engine/char3d.js`
  `torso3D`) adalah permukaan revolusi (`Mesh.lathe`, seg 32) dengan satu
  profile kurva-S mengalir (dada→pinggang→pinggul); lathe ITU bajunya, jadi
  baju mengikuti lekuk badan. Leher = silinder meruncing (trapezius).
  Lengan/kaki = kapsul meruncing dengan **bola sendi siku/lutut**; tangan =
  bola pipih + benjolan jempol. Detail baju duduk di permukaan lewat
  `frontZ(prof, y)` — jangan pakai z tetap.
- **Lima model badan** (`BODY_MODELS` di `engine/char3d.js`): `adult`,
  `fem`, `slim`, `heavy`, `child` — dipilih lewat `look.body` (default
  'adult'). Masing-masing punya profile lathe, tinggi kepala, panjang
  anggota, dan lebar sendiri. Karakter yang sama dengan `look.body` berbeda
  = siluet berbeda; jangan pakai satu model untuk semua.
- **Rambut & hijab = lathe drape.** Rambut panjang/bob dan hijab menjuntai
  sebagai lathe (ph parsial, terbuka di depan), bukan slab/silinder. Hijab =
  topi mahkota penuh (bola th [0,62°]) + shell belakang/samping + drape +
  pita undercap (patch bola, bukan torus datar).
- **Terrain hidup** (`engine/props3d.js`): `ridge` (heightfield 3 puncak +
  lereng dua-nada + garis salju bergelombang), `valley`, `river` (pita air
  berliku + buih + batu), `ocean` (gelombang sinus animasi via `o.t`,
  satu warna dasar + tint pantai + fade horizon), `beach`, `wave` (barrel
  torus terbuka + buih), `roadHill` (pita mengikuti terrain + garis kuning
  putus), `paddyTerrace` (3 tingkat + bund membulat + jalan di puncak bund),
  `forest`. Primitif baru: `Mesh.lathe` dan `Mesh.heightfield`.
- **Karakter berjalan DI ATAS terrain:** fungsi tinggi diekspor dari
  `engine/props3d.js` (`valleyH`, `beachH`, `roadPath`) dan dipakai bersama
  oleh prop tanah DAN story — setelah `person3d`, translasi mesh dengan
  tinggi tanah di posisi karakter (`tl.at(f).pos`). Jangan tebak tinggi;
  pakai fungsi yang sama.
- **Pita air/jalan: `lw: 0`.** Garis segmen ribbon yang di-ink terbaca
  seperti papan — air dan jalan tanah harus mulus.
- Detail + bukti ukur + batasan: `3D-BODY-NOTES.md`. Demo:
  `example/body_terrain_demo/` (31 detik, 4 beat).

## Hair & hairline (v1.12)

- **Aturan dahi (perintah Ade, 28 Nov 2026): bagian atas dahi TIDAK BOLEH
  kosong.** Setiap style rambut harus menutupi dahi atas dengan garis
  rambut (hairline) yang natural — tidak terlalu rendah menutupi alis/mata,
  tidak terlalu tinggi meninggalkan kulit kosong. Satu-satunya pengecualian
  adalah style `none` (botak, memang disengaja).
- **Poni = patch sphere `fringe()` di `engine/char3d.js` (hair3D), BUKAN
  kotak.** Patch memakai radius & pusat yang SAMA dengan dome rambut
  (r 0.295), langkah th disamakan dengan grid lat dome (th1/12) — tepi
  samping patch bertepatan persis dengan tepi depan dome sehingga `keyOf`
  menggabungkan mereka (tidak ada garis celah di pelipis). Hanya tepi
  BAWAH patch yang di-ink: tepi itu adalah garis rambut. Tinggi garis:
  thEdge 58° → y 0.156 (natural, di atas alis y 0.12); 67° → y 0.117
  (poni rendah); 48° → y 0.197 (garis tinggi — elder & belahan curtain).
  `bangs` = fringe(58) + dip tengah fringe(67, -18..18°) yang jatuh di
  antara alis tanpa menutupinya; `elder` = fringe(48); style lain =
  fringe(58).
- **10 style rambut modern** (semua pakai fringe): `undercut`, `pompadour`,
  `twoblock`, `comma`, `wolfcut`, `curtain`, `buzz`, `crop`, `wavy`,
  `topknot`. Ditambah ke picker acak (`engine/chars.js`) bersama `bangs`
  dan `elder`. Pelajaran: bola terpisah di depan dahi SELALU terbaca
  sebagai bola menempel — tempelkan bola PADA permukaan fringe/dome (rata,
  setengah terbenam) atau hapus bola dan pakai fringe saja. Tuft wolfcut
  harus di BAWAH tepi dome agar keluar dari siluet dome.
- **Topi + rambut:** dome topi yang menutupi alis harus dinaikkan (cap /
  hardhat: th [0, 0.44π], tepi y ≈ 0.19; beanie: th [0, 82°] + cuff) dan
  brim diselipkan di bawah tepi dome agar tidak ada strip rambut/celah
  botak di antaranya. Hijab sudah bagus (crown cap th 62° + undercap) —
  jangan diubah.
- **Motif baju (torso3D):** torso lathe ADALAH pakaian — motif digambar di
  permukaan depannya. `O.pattern`: `stripes` (sudah ada), `vstripes`,
  `colorblock`, `dots`, `stars`. `O.print` (gambar di dada): `heart`,
  `bolt`, `smiley`, `num7`, `letterA` — di atas patch terang, warna lewat
  `O.printColor`. Helper `surfZ(x, y)` menempelkan detail kecil pada
  lengkung torso (interpolasi profil lathe) agar tidak melayang di tepi.
  Segitiga print yang bertumpuk HARUS `lw: 0` — kalau tidak, garis tinta
  di sambungan membuat keduanya terbaca sebagai dua segitiga terpisah.
- Detail + bukti ukur + batasan: `HAIR-NOTES.md`. Demo:
  `example/hair_demo/` (31 detik, 4 beat: 2 baris style modern, orbit
  close-up, baris motif baju).

## Family hair (v1.13)

Katalog rambut per kelompok (Ade, 28 Nov 05:18 WIB): laki-laki, perempuan
berhijab, anak-anak, orang tua, kakek-nenek. Semua style pakai `fringe()`
v1.12 — dahi atas tertutup garis rambut natural di SEMUA style.
- **Laki-laki baru:** `sidepart` (belah samping rapi — celah belah tipis
  6° di ph −28..−22; lebih lebar dari itu terbaca botak) dan `quiff`
  (jambul pendek — massa lebar & rata menempel di depan-atas dome; bola
  bulat di atas dome terbaca sanggul). `sidepart`/`short` + `H.gray`
  (6 titik uban kecil di pelipis) = ayah.
- **Hijab 3 gaya** (`look.hat = { type: 'hijab', color, style, inner, pin }`):
  `pasmina` (drape bahu), `syari` (drape panjang + panel depan menutup
  dada), `bergo` (pendek/instan). `inner` = warna undercap; `pin: true` =
  bros emas kecil + mutiara di pelipis kanan. Bingkai wajah bersih
  (crown cap + undercap menempel di dahi); rambut dalam tidak terlihat.
- **Anak (badan `child`):** `bowl` (mangkuk, dome th 120), `kidspiky`
  (5 kerucut), `kidcurly` (9 bola — radius 0.26/r 0.07 agar menonjol dari
  dome), `kidbuns` (dua sanggul kecil), `pigtails` (sudah ada).
- **Orang tua:** ayah = `sidepart`/`short` + `gray`; ibu = `lowbun`
  (sanggul rendah di tengkuk) ± `gray`.
- **Kakek-nenek (putih/abu default):** `grandpa` (belah samping, garis
  tinggi fringe 48), `balding` (ubun-ubun kulit kosong — hanya pita tipis
  th 40..52 di garis dahi + cincin samping/belakang), `grandma-bun`
  (sanggul rendah putih), `grandma-bob` (bob putih pendek), hijab putih
  (`color: '#f4f0e6'`, syar'i), `elder` (sudah ada).
- **Kostum siap pakai** (`engine/chars.js`): `ayah`, `ibu`, `ibuHijab`,
  `anakLaki`, `anakPerempuan`.
- **BUG BESAR yang diperbaiki:** drape hijab & rambut panjang
  (`long`/`bob`/`wavy`) dari belakang hanya dua flap sejak v1.11 —
  profil lathe-nya ditulis atas → bawah, padahal kontrak `lathe()`
  adalah bawah → atas (seperti `cyl`/torso), jadi face ter-winding ke
  dalam dan pusat belakang ter-cull. Perbaikan: balik urutan profil
  keempat drape jadi bawah → atas; dari belakang kini lembaran penuh,
  dari depan tidak berubah. Detail + bukti ukur + batasan:
  `FAMILY-HAIR-NOTES.md`. Demo: `example/family_demo/` (31 detik,
  4 beat: baris keluarga, baris hijab, baris anak, baris orang tua &
  lansia).

## Real hair 4D (v1.14)

Rambut seperti rambut asli + rambut bergerak. Pesanan Ade 28 Nov
2026: "bukan 2D atau 3D lagi tapi 4D" = helai halus + bergoyang;
rambut ayah/anak laki/kakek harus tegas laki-laki, tanpa hijab.

- **Helai (`engine/char3d.js`, `hair3D`):** dome padat diimbangi
  helai tipis mengikuti bola kepala — `flowStrands` (aliran),
  `fringeStrands` (poni, radius mengecil supaya menempel dahi),
  `sweepStrands` (sapuan sidepart/quiff/pompadour),
  `curlArcs` (keriting), `drapeStrands` (kunci rambut panjang =
  tabung), `fringeMasc` (garis rambut laki-laki: pelipis kotak).
  Palet 3 warna per gaya (gelap/dasar/terang) supaya tidak satu
  bongkahan. Variasi pakai hash deterministik `hrnd` (bukan
  `Math.random`, supaya tidak berkedip). Aturan v1.12 tetap: dahi
  atas tertutup di semua style.
- **Gerakan:** `char3DFromTimeline` meneruskan `hairT: f` dan
  `hairPhase`; `swayVec` menggoyang ujung helai dari hentakan langkah
  `sin(4π·phase)` + angin `sin(t·0.09)` + idle — halus, tanpa
  snapping. Angin diatur per look: `hair: {..., wind: 0.85}` atau
  `hat: {..., wind: 0.6}` (hijab). Drape panjang & hijab ikut
  berayun lewat `drapeLathe` hem shear (lathe-nya sendiri tidak
  diubah — perbaikan winding v1.13 utuh). Biaya ~100–130 face
  tambahan per karakter.
- **Laki-laki tegas:** sidepart/quiff/bowl/grandpa di-retune
  (dome lebih kecil, pelipis kotak, bola sapuan dipipihkan);
  balding wisps hanya di ring rambut; gaya baru `cepak` dan
  `flattop` (+ bristle) di hair picker `engine/chars.js`.
- Demo: `example/hair4d_demo/` (31 detik, 4 beat: close-up helai,
  jalan, angin, baris 5 laki-laki). Detail + bug + sisa cacat:
  `HAIR4D-NOTES.md`.

## Characters back to 2D, world stays 3D (v1.15)
- Ade's decision (28 Nov 2026): characters are 2D again; props, mountains,
  sea, land, rice fields, roads stay 3D. The 3D character code (char3d.js,
  4D hair v1.14) stays in the skill as an ALTERNATIVE path — never deleted,
  just no longer the default.
- Default path: `person()` / `person2d` in `fallback/kit.mjs` (engine/chars.js
  2D engine, 24 costumes, poses, faces, walk). `person3d()` still works.
- 2D on 3D ground: `personGround(f, tl, base, hFn, scale)` in kit.mjs —
  the card's feet land on the ground via the SAME height function the
  terrain mesh is built from (valleyH / beachH / a constant for flat ground
  or a terrace top); `Stage.sprite()` depth-sorts the card against the 3D
  meshes. Scale 1 = 2.25 m tall; `child` body auto-scales to 0.78.
  Sort-depth gotcha: a wide ground mesh sorts by its CENTROID, which can be
  nearer the camera than the walker — then the ground is drawn over the
  character's legs. Fix: pass `{ bias: -2.5 }` (or similar) to
  `Stage.sprite()` for walkers on such ground (see MIXED-2D3D-NOTES.md).
- 2D hair catalogue extended to the v1.12–v1.14 names (`CH_HAIR2D` in
  engine/chars.js): sidepart, quiff, pompadour, undercut, twoblock, comma,
  curtain, buzz, crop, wolfcut/wavy, topknot, bowl, kidspiky, kidcurly,
  kidbuns, lowbun, grandpa, balding, grandma-bun, grandma-bob, cepak,
  flattop. Forehead top always covered (v1.12 rule). The 3D strand system
  was NOT moved to 2D — 2D hair is dome + hairline + strand lines + sheen.
  Helper `chEllShape()` (moveTo before ellipse) — a bare `g.ellipse()` in
  a shared clip path joins the previous subpath with a straight line,
  which showed as a diagonal shadow band across the forehead (kidbuns).
  Balding is a thin crescent hugging the crown (outer edge = head's top
  arc); earlier band versions read as a white headband. Wavy side locks
  shortened (30 px) so they don't read as flags at the ears.
- Demo: `example/mixed2d3d_demo/` (31 detik, 4 beat: sawah, kelas, keluarga,
  pantai — karakter 2D di dunia 3D). Detail + bug + sisa cacat:
  `MIXED-2D3D-NOTES.md`.

## WASM mesh generation, opt-in experiment (v1.16)

- Ade's order (28 Nov 2026 08:55 WIB): try WASM in the renderer so
  rendering is faster. Profiling FIRST (see `WASM-NOTES.md`): geometry
  math is only ~3–4% of render time; the bottleneck is drawMesh +
  canvas calls (fill/stroke/gradient per face + `drawImage` + drawMesh's
  JS bookkeeping), NOT encode. So WASM can only help a little.
- What was ported: ONLY vertex generation, in AssemblyScript
  (`engine/wasm/meshgen.ts` → `meshgen.wasm`, 11.319 byte, + readable
  `meshgen.wat`; rebuild with `node engine/wasm/build.mjs` — the
  AssemblyScript compiler is a dev tool outside the skill folder, it is
  NOT shipped). Ported: `vhash`/`vnoise`/`fbm`, heights `valleyH`/
  `beachH`/`ridgeH`/`oceanH`, heightfields + primitives `lathe`/
  `sphere`/`cyl`/`torus`/`disc`/`box`/`frustum`/`wedge`, formula-for-
  formula in f64, same face order and winding as JS (v1.10.2).
  Colours stay in JS (colFn closures), transforms stay in JS.
- Wiring (`engine/mesh3d.js`, additive): each primitive delegates
  vertex generation to WASM only when enabled; face construction
  (`Mesh.add`) stays in JS, so face objects are identical either way.
  `box`/`frustum` only via WASM when no `o.tf`/`o.s`. `heightfield`
  only via WASM when the caller sets `o.wasmKind` — `engine/props3d.js`
  sets it for the four terrains (`ridge` + `wasmPeaks`, `valley`,
  `beach`, `ocean` + `wasmT`). Default: OFF — enable with
  `STICKMAN_WASM=1` (checked by `fallback/render_segments.mjs` and
  `tools/profile.mjs`); the wrapper (`engine/wasm/meshgen.mjs`) is
  never even imported unless the env var is set, and it falls back to
  JS if the .wasm fails to load.
- Verification: `tools/verify_wasm.mjs` — 15 checks, 11 primitives
  bit-identical (max|Δ| = 0), 4 heightfields ≤ 1,07e-12 m;
  `tools/compare_wasm_frames.mjs` — 7 frames WASM-on vs off
  pixel-identical (0 bytes differ). Full JS render after wiring:
  md5 identical to v1.15 (53502bbd…).
- Benchmark (same demo + command, `mixed2d3d_demo` 31 s, blur 2):
  JS 862 dtk, WASM 715 dtk (nominal −17,1%) — but the gap is NOT
  attributable to WASM: it appears in low-geometry beats too and the
  controlled micro-benchmark shows geometry genuinely 30–47% faster
  while end-to-end renderFrame stays inside noise. True WASM effect
  ≈ 2–4%, BELOW the 15% bar. **WASM does NOT become default** — it
  ships as an opt-in experiment. See `WASM-NOTES.md` §3 for the
  honest breakdown.
- Follow-up (not in v1.16): the real hotspot is drawMesh's JS math
  (string-key `keyOf`/`edgeKey` maps, smooth normals, sort) — a WASM
  drawMesh math-core port could plausibly save 15–25%; and a JS-side
  static-mesh cache (meshes are rebuilt every frame for no reason)
  is a zero-risk win (beat A saves ~43 ms/frame ≈ 6%).
- Demo: `example/mixed2d3d_demo/` re-rendered (31 detik, md5
  53502bbd… — byte-identical to v1.15); copy for Ade at
  `~/workspace/your_files/demo-3d-v1.16.mp4` (new filename).
  Actioncheck clean ("no snapping in any action timeline").

## Packaging rules (Ade, 28 Nov 2026 09:13 WIB) — from v1.16 on

- **Demo videos do NOT go in the package anymore.** All 10 `.mp4`
  demos (72 MB) are excluded at zip time with the precise `*.mp4`
  pattern only (never a directory pattern — v1.6 lesson: a too-broad
  pattern once dropped the audio stems in `audio/*/out/`). The mp4s
  stay in the work copy; the demo is still rendered and copied to
  `~/workspace/your_files/` under a NEW filename for Ade to watch.
- **PNG reference sheets stay, but lossless-optimized.** 23 files:
  10.290.984 → 10.080.568 byte (saved 210.416 byte, 2,0%), all
  pixel-identical (checked per file). Tool: `tools/optimize_pngs.py`
  (PIL `optimize=True`; optipng/oxipng not installed). One file
  (`soil-block.png`) kept its original — the "optimized" version was
  1,4% larger. (v1.18: now `soil-block.webp`, lossy-compressed —
  see `COMPRESSION-NOTES.md`.)
- v1.16 package: 10.773.582 byte, 156 files, 0 mp4 (v1.15 was
  88.895.708 byte, 149 files incl. 10 mp4).

## Static mesh cache (v1.17)

- `fallback/kit.mjs` — `thing3d()` now caches static prop meshes:
  same kind + options + position + scale → the same `Mesh` object is
  reused across frames (LRU, max 32 entries / 200.000 faces). Key is a
  sorted-JSON serialisation of the parameters; anything unkeyable
  (function, `undefined`, non-finite number, non-plain object) skips
  the cache and builds fresh. Animated props (`ocean`/`river` `t`,
  `butterfly` `flap`) change their options every frame, so their keys
  change too and they never hit the cache — correctness lives in the
  key, not in a special case. Returning the same object is safe because
  every `thing3d()` caller passes it straight to `Stage.mesh()` and
  `drawMesh` only reads the mesh; `prop3D()` itself is NOT cached
  (callers may `place()`/`merge()` its result in place). Disable with
  `STICKMAN_NO_MESH_CACHE=1`.
- Verification: `tools/verify_mesh_cache.mjs` — 23 checks, all pass:
  cached meshes bit-identical to fresh builds (exact `Object.is` on
  every vertex and face field) for all 21 demo calls; animated params
  never collide; unsafe options never cached; eviction bounds hold;
  frames f100/f300/f600/f800 cold vs warm byte-identical (0 bytes
  differ). Full demo md5 identical to v1.15/v1.16 (53502bbd…) — zero
  pixels changed. Actioncheck clean.
- Benchmark (honest): geometry per frame, steady-state —
  beat A 34–45 ms → 0,020 ms, beat B 0,59 ms → 0,014 ms,
  beat C 2,54 ms → 0,004 ms, beat D 4–8 ms → 0,007 ms
  (`tools/bench_mesh_cache.mjs`, 200 calls, warm cache). End-to-end
  `renderFrame`: only beat A shows a real, repeatable win
  (~6–7%, 563–571 ms → 528–531 ms/frame); beats B/C/D e2e differences
  are machine-load noise (beat B even measures slower with the cache
  on; beat C's −105 ms exceeds its ~2,5 ms mesh saving). Full 31 s
  demo render wall time this run: 8 mnt 22 dtk — NOT claimed as a
  cache win (identical-code runs measured 11 mnt 34 dtk and 14 mnt
  22 dtk). WASM stays opt-in; the cache is orthogonal to it.
  See `MESH-CACHE-NOTES.md` for the full breakdown.
- Demo: `example/mixed2d3d_demo/` re-rendered (31 detik, md5
  53502bbd… — byte-identical to v1.15/v1.16); copy for Ade at
  `~/workspace/your_files/demo-3d-v1.17.mp4` (new filename).
- v1.17 package: 10.784.419 byte, 159 files, 0 mp4 (v1.16: 10.773.582
  byte, 156 files). File diff vs v1.16: exactly +3 files
  (`MESH-CACHE-NOTES.md`, `tools/verify_mesh_cache.mjs`,
  `tools/bench_mesh_cache.mjs`), 0 removed; v1–v1.16 verified
  untouched (19/19 sha256); 5 old demos with recorded md5 unchanged;
  9 audio stems intact (sizes identical to v1.16).

## Facial expressions / Ekspresi wajah + stronger compression (v1.18)

- 12 mood siap pakai, nama Indonesia (`engine/chars.js` `CH_MOODS`):
  `netral`, `senang`, `bahagia`, `tertawa`, `marah`, `sedih`, `menangis`,
  `terkejut`, `takut`, `malu`, `lelah`, `berpikir`. Dua entri Inggris
  baru di `CH_FACES` untuk melengkapi: `scared` (= `takut`) dan `tired`
  (= `lelah`). Nama Inggris lama tetap diterima di semua jalur.
- Cara pakai (4 jalur, hasil sama; prioritas kalau bentrok: `o.face` >
  timeline face layer > `buildActor` opts.mood > `look.mood` /
  `spec.mood` > default `netral`):
  `buildActor(segs, { mood: 'marah' })` — mood tetap sepanjang timeline;
  `look.mood` / `o.mood` — `charFront({ g }, { look, mood: 'marah' })`
  atau `person(f, actorSpec(tl, f, { look: { ...CH_COSTUMES.ayah,
  mood: 'marah' }, seed: 1 }))`; timeline `{ layer: 'face', face:
  'terkejut', a: 60 }` — ganti ekspresi di tengah adegan (transisi
  halus 10 frame); `o.face` — angka mentah sekali pakai.
  `look.mood` mengisi kunci face pertama yang masih `'neutral'` — kalau
  timeline sudah punya face layer di frame 0, layer itu yang menang.
- Cerminan 3D: `engine/char3d.js` membaca `CH_MOODS`/`CH_FACES` yang
  sama (`o.mood` / `look.mood` / `o.face`) — 12/12 mood tercermin.
  Satu batas jujur: `wide` (mata membulat) tidak dipakai `face3D`
  (mata 3D memakai `eyeOpen`), jadi `takut`/`terkejut` di 3D terbaca
  lewat alis + mulut + keringat, bukan mata yang membulat.
- Demo: `example/mood_demo/` (930 frame, 31 detik) — close-up tiap
  mood 60 frame (petani, anak santai, ibu hijab, anak laki, ayah,
  pelajar putri, anak perempuan, dokter, pelajar, hijabers, kakek,
  guru — membuktikan mood bekerja dengan topi, hijab, kacamata, dan
  semua gaya rambut) + adegan dialog Rian & Sari (8 mood dalam satu
  adegan). Render: `node fallback/render_segments.mjs
  example/mood_demo/story.mjs out/mood_demo --blur 2`.
- Bug yang diperbaiki: `CH_FACES.cry` (dipakai `menangis`) dulu terbaca
  sebagai SENYUM — mulut terbuka yang lebar + dangkal selalu berbentuk
  "D" tersenyum. Sekarang mulut wail yang sempit + tinggi (`mouthW:
  0.65`, `mouthOpen: 0.85`, `mouthCurve: -0.1`). Demo `mixed2d3d_demo`
  tidak memakai `cry`, jadi md5-nya tetap sama. Detail + tabel mood:
  `EXPRESSIONS-NOTES.md`.
- Kompresi gambar (target total ~1–2 MB): 23 PNG referensi
  (~10,08 MB) → WebP lossy q80 (skala 50–100% per file, dipilih
  setelah dibaca satu per satu). TIDAK ADA file yang dibaca
  kode sebagai input yang diubah formatnya — semua PNG adalah referensi
  / contoh (dicek lewat grep per nama file); path yang berubah
  diperbarui di dokumen yang merujuknya. Generator sheet
  (`tools/char3dsheet.mjs`, `tools/prop3dsheet.mjs`,
  `tools/backviewsheet.mjs`) tetap menulis .png — setelah regenerasi,
  jalankan lagi `tools/compress_media.mjs` untuk kandidat kompresi.
  Tabel per file + total akhir: `COMPRESSION-NOTES.md`.
- Verifikasi v1.18: demo `mixed2d3d_demo` di-render ulang, md5 tetap
  53502bbd590a4e971184529bc8478f24 (sama seperti v1.15–v1.17); demo
  mood baru md5 02abf2ff7157a05755708e9e6362e320 (31 detik, 8.402.869
  byte); v1–v1.17 tidak tersentuh (20/20 paket lama utuh — 6 dengan
  sha256 tercatat cocok prefixnya, 14 lainnya ukuran + mtime tidak
  berubah; isi work copy vs paket v1.17: hanya 12 file yang memang
  diubah v1.18 + 6 mp3 + 23 PNG→WebP, 0 file dihapus); 0 mp4 di paket;
  file kamera ter-exclude; stem audio ada (terkompres). Actioncheck
  bersih ("no snapping in any action timeline", 14 timeline).
- v1.18 package: 1.771.945 byte, 197 file (v1.17: 10.784.419 byte,
  159 file — paket mengecil karena kompresi). File diff vs v1.17: +5
  file baru (`EXPRESSIONS-NOTES.md`, `COMPRESSION-NOTES.md`,
  `example/mood_demo/story.mjs`, `tools/compress_media.mjs`,
  `tools/moodsheet.mjs`) + 1 dir baru; 23 PNG → 23 WebP; 6 mp3 192k →
  96k; 12 file diubah (4 engine mood, 3 generator sheet header, 5
  dokumen); 0 dihapus. Demo untuk Ade:
  `~/workspace/your_files/demo-mood-v1.18.mp4` (nama baru).

- VS explainer (catatan v1.19, docs-only — masukan Ade dari review video
  EPS 35 "Introvert vs Extrovert", 28 Nov 2026): video perbandingan punya
  dua mode — mode split HANYA saat membandingkan (judul, kontras
  berdampingan, ambivert, penutup), mode fokus saat membahas satu pihak
  (layar penuh karakter itu saja, kamera DIAM, tidak di-split); kamera diam
  per beat, pindah lewat cut. Aturan layout: judul bersih antar-beat (tidak
  tumpang tindih); HUD/label/meter tidak boleh menutupi wajah; divider di
  belakang karakter; margin aman tepi; sisi non-aktif berisi hiasan idle;
  divider + lantai satu sistem geometri; redup mengikuti topik via satu
  state `activeSide` per beat. Komponen yang perlu dibuat (belum
  diimplementasi): meter/baterai, stamp, slider (tidak pernah setinggi
  wajah). Detail + 10 kekurangan EPS 35 dengan bukti frame:
  `VS-EXPLAINER-NOTES.md`. v1.19 docs-only: file baru itu + seksi ini;
  0 file lain diubah, 0 dihapus.

- Look-match + QA (v1.20, addition — diadopsi dari referensi
  `claude-animated-shorts`, hanya METODE + ANGKA; tidak ada frame,
  karakter, atau naskah mereka yang disalin): ukur dulu, baru perbaiki —
  angka, bukan kata sifat. Tools baru: `tools/measure_frames.py` (luma,
  saturasi, colourfulness, chroma lit, vignette, black/white point, hue,
  fraksi ink + estimasi lebar garis), `tools/frame_qa.py` (frame hitam/
  putih, frozen span ≥ 12 frame, frame POP — melengkapi `finish.sh`),
  `tools/sbs_sheet.py` (sheet side-by-side kita vs bar milik sendiri).
  Laporan terukur + loop look-match (sandbox per area → merge →
  verifikasi skor 0-10 per area) + daftar jebakan keterbacaan
  terkonsolidasi: `LOOK-MATCH-NOTES.md`. Baseline ronde 1: mood demo
  v1.18 vs EPS 35 vs target referensi — darks remuk (non-ink p5 0.145 vs
  0.23), hitam dingin (15,5,13 vs hangat 35,19,20), highlight over-saturasi
  (C* p90 ~68 vs 55), tanpa vignette; colourfulness + lit C* p50 sudah
  setara. QA mood demo: 0 hitam/putih, 0 pop, 5 frozen span di 5 dtk
  terakhir (dialog diam — tiap hold butuh creep/idle). Kamera DUA MODE
  (keputusan Ade): (A) story short — kamera SELALU bergerak (glide
  smootherstep 18-45f, hold creep, roll 3-5°, flip-shake 7f, reaksi 0-3f
  sebelum kata); (B) VS explainer — kamera DIAM, fokus penuh ke satu
  pihak, split hanya saat membandingkan, pindah lewat cut (mode fokus
  tidak dituntut creep oleh `frame_qa.py`). Tulis mode di tiap baris shot
  plan. Bukti: `~/workspace/your_files/sbs-lookmatch-v1.20.jpg`,
  `qa-mood-demo-v1.20.json`, `qa-sheet-mood-v1.20.jpg`. v1.20: 4 file
  baru + seksi ini; 0 file lain diubah, 0 dihapus.

- v2 (target look baru + kamera 3 mode + preset cahaya + pola cerita —
  keputusan Ade 28 Nov 20:28 WIB: pembaruan berikutnya adalah v2,
  bukan v1.21; dibangun 28 Nov 21:55 WIB saat Ade tidur. Ukuran paket
  v2: minimal 1 MB, maksimal 10 MB — diukur dengan jujur `ls -l` +
  `sha256sum`; v1.20 = 1.792.825 byte. Rencana lengkap: `V2-PLAN.md`):

  **Target look BARU (menggantikan target v1.20 yang salah):** target
  v1.20 (Y' p50 ~0,57, colourfulness ~83) diambil dari tabel klaster
  siang repo — TIDAK cocok dengan video referensi asli yang diukur
  (Ref-1 + jar, masing-masing 130 frame, selisih < 1%): Y' p50 ~0,39,
  non-ink Y' p5 ~0,16, Y' p99 ~0,94, colourfulness ~56, lit C* p50/p90
  ~26/~44, vignette ~0,71, black point hangat ~(23,10,18), ink ~1%.
  Patokan v2 adalah angka video asli ini. Look kita sebelumnya jauh
  lebih terang dan jenuh (Y' p50 0,73 vs 0,39; colourfulness 85 vs 56;
  ink 5,1% vs 1%; vignette 1,39 = tanpa vignette vs 0,71). Yang sudah
  cocok: hitam kita hangat, non-ink p5 0,145 vs 0,16 — dekat. CATATAN:
  kedua video yang diukur bernuansa malam; video siang diukur terpisah
  bila ada — jangan samakan target malam dan siang. Detail:
  `LOOK-V2-NOTES.md`. Cara mencapai target: turunkan
  terang keseluruhan (bukan cuma angkat gelap), turunkan saturasi
  terutama highlight (C* p90 ~68 → ~44), tambah vignette yang jelas,
  angkat + hangatkan black point, kurangi garis hitam (5,1% → ~1%).
  Ukur ulang dengan `tools/measure_frames.py` + `tools/frame_qa.py`
  sampai angkanya mendekati target; demo baru menunjukkan sebelum vs
  sesudah (bukan kumpulan demo lama). Termasuk tambah creep/idle di
  dialog akhir (perbaiki 5 frozen span di demo mood v1.18, dtk
  24,9–29,5) — pola yang terbukti: napas idle kartu naik-turun ~5 px
  via `dy` di `put2d` (bayangan tetap di tanah); creep kamera pelan
  saja TIDAK cukup (temuan agen starter, terverifikasi 8 span → 0).

  **Grade sentral (baru di v2, cara kerja look):** `fallback/r3d.mjs`
  punya `GRADE` + `grade(g, o)` (multiply → lighten floor black point
  hangat → saturation blend → vignette radial). `fallback/
  render_segments.mjs` menerapkan grade ini SEKALI per frame hasil
  komposit (setelah blur), jadi SEMUA story mendapat look v2 TANPA
  memanggil grade() sendiri — JANGAN panggil grade() di story (akan
  double-grade). Story boleh override lewat `export const GRADE =
  {...}` atau melewati grade dengan `export const GRADE = false`.
  Perubahan engine lain untuk look: `INK` '#171316' → '#2b2226'
  (garis tak lagi dihitung ink), lebar garis default 4 → 3 px
  (`r3d.mjs` + `mesh3d.js`), `shadeK` 0,68..1,08 → 0,68..1,00 (highlight
  tak lagi di-boost +8%), warna tekstur paling gelap diangkat
  (`paint.js`: planks + rotten, Y' ~0,05 → ~0,10–0,13). Hasil ukur demo look v2 ("Pulang di Bawah
  Bulan", 31 dtk, senja/malam): Y' p50 0,278 (target 0,39 — MASIH
  −0,11, lihat batasan jujur), colourfulness 35,4 (target 56 — MASIH
  −21), C* p90 42,8 (target ~44 ✓), vignette 0,745 (target ~0,71 ✓),
  non-ink p5 0,172 (target ~0,16 ✓), ink 0,015 (target ~0,01 ✓),
  black point video (18,5; 11,8; 19,8) vs (23,10,18); `frame_qa.py`
  PASS 0 frozen span / 0 POP / 0 hitam / 0 putih. Detail:
  `LOOK-V2-NOTES.md`.

  **Kamera TIGA mode (tulis modenya di tiap baris shot plan):**
  (A) story — kamera SELALU bergerak (glide smootherstep 18–45f,
  puncak ≤ 25 px/f @720, hold creep ~0,14 %/frame, roll 3–5°,
  flip-shake 7f, reaksi 0–3f sebelum kata, tidak ada hold statis
  ≥ 4 frame); (B) VS explainer — kamera DIAM per beat, fokus penuh
  ke satu pihak, split hanya saat membandingkan, pindah lewat cut
  (frame_qa.py TIDAK menuntut creep di Mode B — hold diam adalah
  kehendak); (C) explainer satu maskot — zoom saja in/out bergantian,
  tanpa geser (dari referensi Arifin; `camFlow`, punch-in otomatis
  saat mood kuat). Satu shot hanya punya satu mode; ganti mode hanya
  di batas beat/shot. Detail + contoh dari video Ade (dua biji, pos
  ronda, EPS 35) + cara QA per mode: `CAMERA-DECISION.md`.

  **Aturan tata letak (dari referensi Arifin):** pita teks y 1250–1420
  (wajah tidak boleh masuk); dagu karakter ≤ 1235 (ukur dari frame
  render — rumus Arifin `dagu = y − 0,57·s` tidak berlaku persis untuk
  karakter kita yang berkepala lebih besar); area aman Shorts x 100–980
  / y 220–1500; margin tepi 100 px (karakter tidak terpotong tepi);
  label/HUD/meter di atas kepala dengan jarak aman ≥ 60 px; slider
  TIDAK PERNAH setinggi wajah (di bawah karakter y 1150–1230 atau di
  atas kepala y 300–420); divider di belakang karakter; divider +
  lantai satu sistem geometri; judul bersih antar-beat (jeda ≥ 6 frame);
  `activeSide` mengatur redup ~0,45 per beat. Tiap cacat EPS 35
  dipetakan ke aturan yang memperbaikinya: `LAYOUT-ARIFIN-NOTES.md`.

  **Preset cahaya (nilai pasti) + proporsi karakter terukur:**
  preset siang (matahari samping kanan az 75°/el 48°, `lit`
  [1.54,1.47,1.35], `shade` [0.80,0.71,0.83], langit atas #4284d3,
  blob [0.62,0.58,0.58], kartu tidak melempar bayangan) dan senja
  (backlight az 15°/el 9°, `lit` [1.42,0.79,0.48], `shade` ungu-biru
  [0.176,0.206,0.72], langit atas #443876, horizon #ffd08a, kartu
  melempar bayangan panjang) — dari laporan lighting repo; preset
  grade siang/senja (kurva 7 knot, saturasi per zona, tint tiga arah,
  vignette k 0,10/0,16) — dari laporan grade repo. Preset indoor dan
  VS split adalah TURUNAN (belum tervalidasi render — kalibrasi 2
  ronde sebelum dipakai tayang). Proporsi karakter kita TERUKUR dari
  demo-mood-v1.18.mp4: anak (Rian & Sari) total ~2,6 kepala (kepala
  1 : badan 0,95 : kaki 0,68), wajah H/W 0,87, mata 0,40 lebar wajah
  (referensi: 0,26 — mata kita 54% terlalu jauh; mengubahnya adalah
  KEPUTUSAN desain, bukan koreksi diam-diam). Dewasa (3,5 HH, kaki
  1,4 HH) adalah pinjaman dari referensi — BELUM pernah diukur pada
  karakter kita. Detail + cara ukur + semua batasan:
  `LIGHT-PRESETS.md`.

  **Pola cerita Ricks (panduan ide/naskah, BUKAN naskah salinan):**
  hook tak masuk akal (0–3 dtk) → tokoh + situasi konkret → konflik →
  ketegangan menanjak → twist → penjelasan sederhana (1 analogi + 1
  angka wow terverifikasi) → akhir memuaskan yang terhubung ke hook;
  narasi orang kedua ("kamu"); kalimat pendek ≤ 15 kata; satu video =
  satu mekanisme; durasi 45–75 dtk. JANGAN salin satu pun kalimat
  naskah referensi; bedakan legenda vs fakta; jangan mengarang angka.
  Tiga kerangka (bukan naskah jadi) dari bank ide yang belum dipakai:
  kabel listrik kendur, es batu bening, isi Monas.
  Detail + pola judul + yang boleh/jangan: `RICKS-PATTERNS.md` +
  `REKOMENDASI-KONTEN-JUDUL.md` (dokumen kerja di luar paket).

  **Validasi jalur render web three.js (dari kit lengkap
  cartoon-audio-short):** engine web + render.mjs + Playwright/
  SwiftShader; target klaim kit 3–10 dtk/frame vs fallback 11–23 mnt
  untuk 31 dtk. HASIL VALIDASI (28 Nov 2026, VM ini): jalur web
  JALAN (WebGL 2.0 SwiftShader, frame benar/kualitas bagus) tapi
  **~37 dtk/frame — 4–12× lebih lambat dari klaim kit dan 12–70×
  lebih lambat dari fallback** (video 31 dtk ≈ 9,6 jam). Koreksi
  penting: klaim "3–10 dtk/frame" pun tidak lebih cepat dari fallback
  kalau dihitung total-vs-total (930 frame × 3,5 dtk ≈ 54 menit vs
  fallback 8–14 menit) — perbandingan rencana mencampur satuan.
  **JANGAN integrasikan jalur web untuk alasan kecepatan.** JANGAN
  salin karakternya (bean-head); yang dipakai jalurnya + angka
  look-nya saja. `tools/render.mjs` di skill kita belum punya
  `executablePath` (akan gagal di `chromium.launch` di VM ini) dan
  download Playwright Chromium resmi gagal (persetujuan kedaluwarsa —
  jangan diulang tanpa Ade minta). Detail: `WEB-RENDER-NOTES.md`.

  **Synth audio (dari kit lengkap):** `tools/audio_synth/` — dsp.py +
  instruments.py (pluck, musicbox, glock, pad, kick, shaker, hat) +
  sfx.py (whoosh, pop, chime, thud) + music.py (bed ceria C mayor
  120 BPM, loop-able) + mix_synth.py (voice + musik + SFX → −14 LUFS;
  musik & SFX −6 dB dari voice, SFX peak cap 0,70× voice, tanpa
  ducking) + make_examples.py + verify_audio.py + voice_standin.py
  (babble formant HANYA untuk tes level). Contoh di
  `tools/audio_synth/examples/`: bed_ceria_24s.mp3 (24 dtk),
  sfx_whoosh/pop/chime/thud, mix_test.mp3 — semua −14 LUFS ±1
  (terverifikasi ffmpeg loudnorm independen), total 443.790 byte.
  Batasan: synth sederhana (satu pola 4 bar diulang — cocok 15–30
  dtk); tanpa reverb (sengaja demi loop); mix test memakai voice
  stand-in, BUKAN narasi asli — harus dites ulang di bawah voice
  ElevenLabs sungguhan. Detail: `SYNTH-AUDIO-NOTES.md`.

  **Template starter short lengkap:** `example/starter_short/` —
  story.mjs (36 dtk, "Kok bisa pintu kulkas lengket habis
  ditutup!?", Dito + Ratna berhijab pasmina teal) + README-STARTER.md
  (cara pakai: salin folder → ganti 5 bagian bertanda "GANTI DI SINI"
  → render → QA; contoh penggantian lengkap ke topik "Es batu
  bening"; 7 perangkap yang ketemu saat membangun template).
  `frame_qa.py` PASS 0 frozen span / 0 POP / 0 hitam / 0 putih
  (1080 frame). Catatan: pil subtitle kadang menutupi kaki karakter
  (wajah/dagu aman) — diterima sebagai overlay, bukan cacat §7.

  **VS explainer (kode, dari v1.19):** `engine/vs.js` — `drawVsMeter`
  (baterai 0–100%, hijau ≥60 / kuning 30–59 / merah <30, label di
  bawah), `drawVsStamp` (pop-in back-ease ~9 frame + goyang lalu
  menetap), `drawVsSlider` (dua ujung + penanda tengah; kalau zona
  wajah terlanggar, slider otomatis didorong ke bawah), `VS_SAFE`
  (area aman Arifin); `fallback/kit.mjs` (append saja): `VS_SAFE`,
  `VS_DIM` (0,45), `VS_CAM` (focus/split), `vsSplit({active})`
  (sky/ground/divider/dim/idle), `vsFocus({side})`; perbaikan pose
  berpikir di `engine/chars.js` (1 baris: tangan (338,452) →
  (328,410), siku 147° → 119°, lengan tidak lagi menekuk seperti
  kait). Demo `example/vs_demo/` ("Pagi vs Malam", 30 dtk, Mode B):
  `frame_qa.py` 0 hitam / 0 putih / 0 POP; 6 frozen span DI DALAM
  beat = kehendak Mode B (bukan cacat). Detail: `VS-ITEM9-NOTES.md`.

  **Tugas 1 kamera (selesai di v2):** `references/camera-shots.md`
  lengkap (13 shot: establishing/aerial, push-in, medium, close-up,
  extreme close-up, over-the-shoulder, shot/reverse-shot, back-view,
  wide, frame-dalam-frame, slow push-in, POV, tracking — tiap shot:
  kapan dipakai, emosi, framing di skill ini, contoh dari video Ade,
  jebakan) + 3 mode kamera per shot + demo `example/camera_shots_demo/`
  ("Ronda Malam", 31 dtk, 9 shot, Mode A) + `CAMERA-NOTES.md`. Perubahan engine: `closeUp.dist`
  1,8 → 2,2 m di `engine/shots.js` (1 angka; framing lama adalah
  extreme close-up untuk kepala besar kita — hanya demo kamera yang
  memakai closeUp). `frame_qa.py` demo kamera: 0 hitam / 0 putih /
  0 POP, verdict CHECK dengan 6 frozen span DI BATAS SHOT (ekor ease
  smootherstep + `hold(8)` standar `shotKeys`, bukan freeze tengah
  shot — kamera bergerak di tiap shot; aturan Mode A di
  `camera-shots.md` §2 membedakan keduanya). `actioncheck.mjs` bersih (no snapping).

  **Batasan jujur v2 (baca sebelum percaya paket ini):**
  - Y' p50 demo look 0,278 vs target 0,39 dan colourfulness 35,4 vs
    56 — MASIH meleset setelah 2 ronde tuning (adegan jalan malam
    luar ruang secara struktural lebih gelap/kurang jenuh dari video
    referensi yang penuh dinding batu terang + api; menaikkan lebih
    jauh berarti malam terlihat seperti siang). 5 dari 7 metrik sudah
    dekat target. Jangan klaim look v2 sudah sama dengan referensi.
  - Preset indoor + VS split adalah turunan, belum tervalidasi render.
  - Angka penyesuaian ke target v2 (sunI ~1,7, hemiI ~0,65, vignette
    k ~0,16–0,20, kurva y(0) ~0,06) adalah perkiraan skala linear,
    bukan hasil fit — yang mengikat adalah hasil ukur
    `measure_frames.py` setelah render.
  - Laju zoom Mode C belum diukur dari video Arifin (0,14 %/frame
    adalah pinjaman dari laporan motion) — validasi di video Mode C
    pertama.
  - Lebar garis ink karakter kita belum diukur (perpendicular scan
    belum ada); jangan klaim outline sudah ~3 px.
  - Kecepatan kamera px/frame belum diukur pada render kita (phase
    correlation belum ada).
  - Tidak ada karakter dewasa full-body yang terukur — semua angka
    proporsi adalah anak-anak.
  - Preset cahaya repo memakai three.js + shader two-tone — angkanya
    tidak langsung berlaku untuk jalur fallback canvas 2D; harus
    diterjemahkan dan diukur ulang.
  - Jalur render web three.js JALAN tapi ~37 dtk/frame di VM ini —
    bukan pengganti fallback.
  - Demo kamera punya 6 frozen span di batas shot (ekor ease) —
    bukan freeze tengah shot; lihat `CAMERA-NOTES.md`.
  - Angka proporsi + cahaya di atas diukur pada demo mood v1.18 dan
    laporan repo; kalau render v2 mengubah gaya gambar, ukur ulang —
    jangan pakai angka lama untuk gambar baru.

- Verifikasi v2 (saat paket dirakit, 28 Nov 2026): `unzip -t` bersih
  (no errors); 247 entri (file + direktori), 0 mp4, 0 wav, 0
  `__pycache__`; semua paket lama v1–v1.20 (23 file) diverifikasi
  utuh dengan `sha256sum -c` — semua OK; file asli
  `stickman-world-unstoppable-short-v1.skill` tidak disentuh.
  Demo final (render ulang dari work copy hasil merge, grade sentral):
  look 31 dtk `frame_qa` PASS 0/0/0/0, Y' p50 0,278 / colourfulness
  35,4 (target 0,39 / 56 — MASIH meleset, lihat batasan di atas);
  VS 30 dtk 0/0/0 + 7 frozen di dalam beat (Mode B); kamera 31 dtk
  0/0/0 + 7 frozen di batas shot; starter 36 dtk PASS 0/0/0/0.
  Ukuran paket v2 + sha256 dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri).

# v2.1 — fix release (29 Nov 2026, pagi; perintah Ade 04:47 WIB)

- Demo kamera "Ronda Malam" kini FULL MALAM: semua 9 shot malam
  hari (dua shot warung yang dulu siang + back view yang dulu senja
  sudah diubah; `genreAt()` selalu 'horror', HUD malam disatukan,
  warna properti warung digelapkan manual). Demo baru
  `demo-camera-v2.1-final.mp4` (31 dtk); demo v2 tidak ditimpa.
  `frame_qa`: 0 hitam / 0 putih / 0 POP, 8 frozen span — 2 span
  baru di back view adalah artefak ambang MAD pada adegan gelap
  (MAD f615→f710 = 7,5 — adegan bergerak), bukan freeze; ambang QA
  per genre/kecerahan masih perlu dibuat adaptif.
  Lihat `CAMERA-NOTES.md`.
- Tuning look v2.1 TIDAK KONVERGEN — GRADE default TIDAK berubah
  (4 varian diuji pada stills; varian terbaik mendaratkan
  colourfulness 57,0 tapi Y' p50 hanya 0,323 dan merusak 3 metrik
  lolos). Temuan: saturasi bisa diperbaiki grade, kecerahan tidak
  — akar masalahnya adegan, bukan grade. Kuirk: `mul > 1`
  diam-diam tidak berpengaruh (`grey()` clamp ke 255).
  Lihat `LOOK-V2-NOTES.md`.
- Validasi baru (tools + angka): `tools/measure_ink.py`
  (perpendicular scan; median 4,4–7,9 px @1080 — target repo
  "~3 px" tidak dipenuhi siapa pun termasuk EPS35 ~5,2–6,0 px);
  `tools/measure_motion.py` (phase correlation; translasi demo
  kamera median 0,02 px/f @1080; zoom push-in +0,35–0,43 %/f;
  laju zoom Mode C dari template Arifin: adegan normal
  0,06–0,09 %/f, hook rata-rata 0,202 %/f); proporsi dewasa
  terukur (2,67–3,10 HH — build chibi yang sama dengan Dito;
  EPS35 v1.18 3,05–3,94 HH, jadi v2 MUNDUR soal proporsi dewasa
  — perlu keputusan Ade: chibi atau ~3,5 HH); preset indoor +
  VS split TERUKUR tapi BELUM SIAP TAYANG (indoor +0,15 terlalu
  terang, colourfulness 85–87; sisi Malam split 0,098 nyaris
  siluet). Lihat `LIGHT-PRESETS.md` §8 + `CAMERA-DECISION.md`
  §4.4.
- Batasan yang tetap: Y' p50 0,278 / colourfulness 35,4 (target
  0,39 / 56); jalur web ~37 dtk/frame (tidak diintegrasikan);
  keputusan Ade yang ditunggu: proporsi dewasa, target ink
  (3 px vs 5% lebar kepala — kontradiktif), perbaikan sisi Malam
  split (naikkan faktor redup 0,45 / tambah light hole).

- Verifikasi v2.1 (saat paket dirakit, 29 Nov 2026): `unzip -t`
  bersih (no errors); 249 entri (file + direktori), 0 mp4, 0 wav,
  0 `__pycache__`; semua paket lama v1–v2 (24 file) diverifikasi
  utuh dengan `sha256sum -c` — semua OK; file asli
  `stickman-world-unstoppable-short-v1.skill` tidak disentuh.
  Ukuran paket v2.1 + sha256 dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri).
# v2.2 — Borobudur + topi menempel + contact sheet (29 Nov 2026, pagi; perintah Ade 07:16, 07:18, 07:31 WIB)

- Prop CANDI BOROBUDUR baru (`thing3d('candi', {detail, moss, stone, scale, seed})`,
  `P.candi` di `engine/props3d.js`): 5 teras persegi (8,0 → 3,6 m) + 3 teras
  melingkar + 30 stupa lonceng kecil + stupa besar di puncak; batu andesit
  `#8a7f72`, lumut tipis opsional; tinggi ~7,0 m pada scale 1, berdiri dari
  y=0, tangga menghadap +Z. Dibangun dari primitif skill sendiri (bukan
  salinan model orang lain). Batasan: relief hanya lis bibir (tanpa panel
  ukiran); stupa 30 bukan 72 seperti aslinya; tanpa arca Buddha; hanya
  satu tangga; proporsi agak gemuk supaya terbaca di frame 9:16.
  Lihat `BOROBUDUR-NOTES.md`.
- Demo baru "Candi Borobudur" (`example/borobudur_demo/story.mjs`, 31 dtk,
  Mode A, EPS 202, Dito tanpa topi): jalan menuju candi → menengadah +
  menunjuk puncak → tracking kaki teras → menunjuk ring stupa → wide shot
  candi utuh. `frame_qa`: **PASS 0 hitam / 0 putih / 0 frozen / 0 POP**.
  Demo SIANG: Y' p50 0,643, colourfulness 72,6, ink 0,4%, C* p50/p90
  25,6/47,5, black point (23,7,17,6,17,4), vignette 1,127 — target v2
  adalah target MALAM (0,39/56), jadi angka siang dilaporkan apa adanya,
  tidak dikejar dengan menggelapkan siang. Demo baru
  `demo-borobudur-v2.2-final.mp4` (31 dtk). Batasan: celah langit tipis
  ~20 px di tepi kanan wide shot; Dito berjalan menyusuri kaki candi
  (tidak naik tangga harfiah); subtitle menutupi kaki Dito di shot E.
- ATURAN BARU (perintah Ade 07:18 WIB): **item yang dipakai harus kontak
  dengan kepala — cek dari depan DAN samping sebelum rilis.** Audit
  semua topi: 8 topi 3D diperbaiki (`cap`/polisi, `hardhat`, `beanie`,
  `crown`, `wizard`, `top`, `grad`, `headband`) + tombol `cap` 2D.
  Topi polisi yang dulu "mengambang" di demo kamera kini menempel
  (kubah ketat r 0,315, bias −0,04). Demo kamera di-render ulang
  (`demo-camera-v2.2-final.mp4`, 31 dtk; `frame_qa` 0 hitam/putih/POP,
  10 frozen span — total frame beku sama dengan v2.1, hanya terbelah
  di ambang MAD). Bintik hitam kecil ~5 px per kubah cap/hardhat
  (artefak painter) diputuskan STOP. Lihat `HAT-FIT-NOTES.md`.
- Contact sheet referensi visual (perintah Ade 07:31 WIB): **17 sheet
  WebP q80 @50% di `references/sheets-v2.2/` — 1,42 MiB, 337 sel**:
  5 model tubuh + 29 kostum (depan+belakang), 25 pose, 17 torso,
  37 gaya rambut + 3 hijab, 12 ekspresi (+5 wajah ekstra), 84/84 prop
  (termasuk candi 6 sudut), terrain, 13 shot kamera + 3 mode, 8 genre,
  komponen VS (meter/stamp/slider/split/focus), 6 preset cahaya, 17 topi
  (depan+samping 3D, depan 2D). Semua sheet dicek visual sendiri (label
  terbaca, 0 blank). Sheet 17-hats 248 KB (di atas target <150 KB —
  dipertahankan lengkap karena total paket tetap ~4,5 MB).
  Lihat `SHEETS-NOTES.md`.
  Plus 5 frame referensi tekstur Eps 40 (v2.2.7): sheet 18–22
  (dua karakter, rambut belakang, wajah dekat, rambut lancip,
  baju + celengan) — patokan tekstur karakter gaya clay lembut.
- BUG ENGINE diperbaiki (temuan agen sheet): warna hex 3-digit
  (`'#222'`) dulu jadi `[34,2,NaN]` di `fallback/r3d.mjs` `hex()` dan
  melempar `addColorStop` sehingga SELURUH frame gagal — kostum dokter
  + koki tidak bisa dirender 3D sama sekali, dasi polisi salah warna.
  Perbaikan 1 baris (expand 3-digit ke 6-digit); terverifikasi render
  dokter/koki/polisi tanpa expandHex.
- Batasan yang tetap: tuning look TIDAK KONVERGEN (v2.1); jalur web
  ~37 dtk/frame (tidak diintegrasikan); keputusan Ade yang ditunggu:
  proporsi dewasa (chibi vs ~3,5 HH), target ink (3 px vs 5% lebar
  kepala — kontradiktif), perbaikan sisi Malam split, kalibrasi indoor,
  ambang MAD adaptif untuk adegan gelap.

- Verifikasi v2.2 (saat paket dirakit, 29 Nov 2026): `unzip -t`
  bersih (no errors); 280 entri (file + direktori), 0 mp4, 0 wav,
  0 `__pycache__`; semua paket lama v1–v2.1 (25 file) diverifikasi
  utuh dengan `sha256sum -c` — semua OK; file asli
  `stickman-world-unstoppable-short-v1.skill` tidak disentuh.
  Ukuran paket v2.2 + sha256 dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri).

---

# Motion graphics — layar tidak boleh diam (v2.2.2)

No more static shots. Added 29 Nov 2026 after Ade's feedback on the Silva
Eps 36 video (made in Claude with v2.2.1): parts of it were narration-only
with a still camera and still characters — an empty picture that confuses
the viewer. Full grammar, measured evidence, and the fixed Silva scenes:
`MOTION-GRAPHICS-NOTES.md`. Nothing above was changed.

## Golden rule
- **The camera NEVER stays still for more than 3 seconds.** If the camera
  stops, another motion channel must be active (character, prop, or kinetic
  text).
- **Every shot has at least ONE active motion channel** — camera
  (glide/creep/push-in/pull-back/pan/track/dolly/orbit/handheld), character
  (breathing, blink, look, nod, idle, lip flap), prop (moving/falling/
  rolling, flicker, sway), or kinetic text. A shot with all four at zero =
  FAIL — fix it before the long render.
- **Narration-only beats MUST get motion graphics:** kinetic text synced to
  keywords, camera movement, background parallax, or a lighting change.
  The screen is never still just because the narrator is the one speaking.
- **A title card is not a substitute for motion.** A headline may appear,
  but it must never be the only thing changing in a shot.

## Motion floor (measured, not guessed)
- Measure with `tools/measure_motion.py` (translation) and `--zoom` (scale):
  per shot, median |shift| ≥ 0.5 px/f @1080 OR zoom ≥ 0.05 %/frame. One of
  the two is enough — a pure push-in/creep is a scale change, not a
  translation. Below both = static. Reference: Silva Eps 36 measured
  0.07 px/f (night street, 6–33 s) and 0.02 px/f (field, 58–82 s), 100%
  static frames — that is the failure this rule prevents.
- Smoothness: smootherstep at shot boundaries, an ease on every key,
  8-frame cross-blends between segments, `idleLife` so no pose hold is
  ever perfectly still, never move the camera in the same frame as a hard
  cut (`references/motion-smoothness.md`).

## Beat grammar (summary — full table in MOTION-GRAPHICS-NOTES.md §4)
- Hook: push-in to the face/object + character looks at the camera + one
  moving prop + big keyword text, word by word.
- Chronology: tracking/pan following the character + character walks/moves
  between points + moving time markers + timeline/date count-up synced to
  the spoken word.
- Explanation: slow creep + living idle (breathing, blinks, looks, hand
  gestures) + callout/spotlight + keyword + list reveal.
- Analogy: dolly/pan to the analogy prop + the prop itself moves (a crack
  spreading, a wall slowly collapsing) + compare + keyword.
- Closing: slow pull-back + character looks down/far away + light dims or
  softens + closing text word by word, then hold 1.5 s.

## Exceptions (unchanged rules)
- VS-explainer (v1.19): the camera STAYS STILL while discussing one side —
  still valid. But "still camera" ≠ "still picture": in those shots the
  character MUST move (living idle, gestures, lip flap, changing
  expression) and kinetic text keeps running.
- Mode C (Arifin): zoom-only camera is still motion.
- Dramatic pause (1–2 s of silence, e.g. after sad news): the camera may
  stop, but the character must move (head bowed, heavy breathing, tears)
  or the light must change. Silence ≠ frozen picture.

## Subtitle safe area (translations Ade adds while editing)
- The skill never generates subtitles (the "No subtitles" rule above still
  applies). Ade adds his own translation subtitles in editing, in the
  bottom third — so keep **y > 1250** free of faces, hands, key props and
  key text (text band y 1250–1420 + subtitle zone y 1420–1500;
  `LAYOUT-ARIFIN-NOTES.md` L1–L3). Character chin ≤ 1235.
- Every character must be WHOLE inside the safe area x 100–980, y 220–1500
  — never park a character at the frame edge until it is cut in half
  (Silva field scene: two characters cut at the right edge).

## Motion checklist (in addition to the earlier checklists)
1. Every shot in the shot plan has a filled "motion channel" column —
   empty = rejected.
2. No shot with the camera still > 3 s without another active motion
   channel.
3. Narration-only beats have kinetic text or camera movement.
4. `measure_motion.py` (translation + `--zoom`) shows motion in every shot.
5. Zone y > 1250 clear of faces/key text; all characters whole inside
   x 100–980.
6. `actioncheck` + `motioncheck` still run, no SNAP.

---

# Dialogue format — Two-Character Q&A (v2.2.3)

A second format, next to the narration-led short. Two characters talk
in ONE cosy location for ~30 seconds: an everyman ASKS a question with
a wrong premise, a calm wiser character corrects the premise, answers
in short sentences, and closes with ONE memorable sentence + ONE key
term. Source pattern: Facebook Reel "Febri Arifin reels" (29 Nov 2026,
"Kalau menurutmu, sholat itu lebih ke bikin kaya atau bikin tenang?",
~30 s, 7.4 rb likes, 493 shares). Full pattern, worked example, and
when NOT to use it: `DIALOGUE-TWO-CHARACTER-NOTES.md`. Nothing above
was changed.

## The two roles
- **The asker (everyman).** Embodies the viewer's confusion. Asks
  plainly, gloomy/disappointed at first, smiles once they get it.
  In the reference: the younger orange character. In Melek Ilmu this
  can be Dito (or the viewer character).
- **The answerer (wise friend).** Calm, never lecturing, answers in
  short sentences. In the reference: the older blue, grey-haired
  character. A conversation partner, not a lecturer.
- Both stay in the SAME location the whole video (reference: wooden
  coffee-shop table, warm hanging lamp, glasses + snack plates). No
  location changes, no new scenes.

## Strict structure (6 steps, ~30 s)
1. **Hook (0–3 s):** a question that FLIPS a common assumption +
   provocative on-screen text ("Sholat Bukan Penyebab Kaya, Tapi
   Ini Gunanya...").
2. **Wrong question:** the asker poses the question whose premise is
   wrong ("Bro, aku sholat terus tapi kok belum kaya-kaya ya?").
3. **Premise correction:** the answerer flips the premise before
   answering ("Sholat bukan penyebab kaya, Bos. Pertanyaan yang
   keliru."). Correction ALWAYS comes before the core answer.
4. **Core answer:** the real cause, as short as possible (wealth
   comes from earnest effort — serious work + serious study).
5. **Function/concept:** what the asked-about thing is actually FOR
   (prayer accompanies success with blessing; blessing makes life
   calm/peaceful).
6. **Summary:** ONE easy-to-remember sentence + ONE key term
   ("Jadi, usaha yang bikin sukses, sholat yang bikin damai ya,
   Bro?" — "Tepat, Bos. Itulah **falah**, kebahagiaan yang
   mendamaikan.").

## Language
- Everyday spoken Indonesian, friendly address ("Bro/Bos" in the
  reference — adapt to Melek Ilmu's voice, keep it casual).
- VERY short sentences. Fast alternating turns — one character, one
  short sentence, then switch. No explanation longer than 2 short
  sentences; if an answer needs more, the topic is not for this
  format.

## Visual (minimal, but alive)
- **Facial expressions change with the dialogue** — asker gloomy at
  the start → smiling at the end; answerer calm throughout. Without
  expression change this format feels like radio.
- **One simple support icon per idea**, shown briefly above the
  character as it is mentioned (book = study, hammer = work). Never
  stack icons.
- **Provocative on-screen text ONLY at the hook moment**, shown
  briefly — not subtitles throughout. The "No subtitles" rule still
  applies: no subtitle files; this is on-screen/diegetic text.
- **Motion graphics (v2.2.2) still apply:** the reference is almost
  static (two seated characters), so the skill MUST add motion —
  slow push-in/creep toward whoever is speaking, head turns, nods,
  living idle (breathing, blinks, lip flap), alternating focus
  between the two. No shot still > 3 s without another motion
  channel. Subtitle safe zone y > 1250 stays clear.
- One location = one dressing set (table, lamp, glasses). Do not
  build a new set per beat.

## Caption (part of the format, not an afterthought)
- Caption = discussion-prompt question + topic hashtags, e.g.
  "Kalau menurutmu, sholat itu lebih ke bikin kaya atau bikin
  tenang? #shorts #sholat #renungan".
- Evidence it works as forwarded content: the reference Reel was
  shared 493 times vs 55 comments — a share-heavy ratio, typical
  of reflective content people pass on. The question caption is
  the trigger.

## When to use / when NOT to use
- USE for: reflective/value topics (prayer, gratitude, patience,
  honesty); common misconceptions ("X causes Y, right?" — when it
  does not); "why" questions whose answer is one concept + one term;
  questions with a wrong premise that must be flipped first.
- DO NOT USE for: topics needing a LONG mechanism explanation
  (use Mode A / the 4-step structure: hook → mechanism + 1 analogy
  → wow number → twist); topics needing a visual DEMO (tricks,
  experiments — use VS-explainer or step demo); topics needing many
  examples/numbers (dialogue turns into a lecture); news chronology
  (use chronology grammar). If the script cannot fit ~30 s and the
  6 steps above, do not force it into this format.

## Dialogue checklist (in addition to the earlier checklists)
1. Hook = assumption-flipping question + provocative on-screen text.
2. Asker = the viewer's confusion; answerer = calm, not lecturing.
3. All 6 steps present, in order (premise correction ALWAYS before
   the core answer).
4. Closing = ONE sentence + ONE key term.
5. Short sentences, fast turns; no explanation > 2 sentences.
6. Facial expressions change with the dialogue (gloomy → smiling).
7. Support icons: max 1 per idea, shown briefly.
8. Camera moves (push-in/creep/alternating focus) — no static shot
   > 3 s.
9. Caption = discussion-prompt question + topic hashtags.
10. Total ~30 s, one idea, one conclusion.

# Object as protagonist — Benda sebagai tokoh utama (v2.2.4)

A third format, next to the narration-led short and the two-character
dialogue. Use it when the thing being explained IS the star: a temple,
a machine, a building, a mountain, a tool — anything the viewer came
to see, not a person. The human character (Dito) becomes the guide:
he points, touches, climbs, reacts — he does not carry the video.
The object carries it. Source pattern: the honest critique of Ade's
own Borobudur Eps 37 video (30 Nov 2026, 71 s, 3D render): the same
wide shot of the temple repeated ~12 times with only the text card
changing, the mechanism never shown, no scale, a tiny passive Dito.
Full critique, worked example, and the fixed per-beat version:
`OBJECT-PROTAGONIST-NOTES.md`. Nothing above was changed.

This is NOT about motion graphics. Motion graphics (v2.2.2) still
apply — the camera must never sit still — but the fix for an object
video is 3D staging + camera + treating the object as a character,
not more motion-graphic tricks.

## Give the object a body
- Every object has a "face", "hands", and a "belly". Name them before
  storyboarding: Borobudur's face = the great stupa on top; its hands
  = the terraces and stairways; its belly = the dirt hill hidden
  inside the stone skin. The camera visits each one the way it visits
  a character's face.
- The object must CHANGE across the video: it is whole, then opened,
  then taken apart, then rebuilt — or it is small, then huge, then
  seen from above. If the object looks identical in every shot, the
  video is a slideshow, not a film.
- One wide "establishing" shot is enough. The second wide shot of
  the same object from the same angle adds nothing — go closer, or
  go somewhere else.

## Strict structure (6 steps)
1. **Hook (0–3 s):** the object at its most impressive, full frame,
   one big question on screen ("Kok bisa candi ini dibongkar
   total?"). No card covering the object.
2. **Anatomy:** what the object is made of, shown in close-up, not
   told: thin stone skin, dirt hill inside, water channels
   underneath. One part per beat, camera on that part.
3. **The problem:** show the damage happening — rain seeping in,
   the temple tilting and sinking — as visible motion, not a card.
   (In the Eps 37 video this was only a card over the same wide
   shot.)
4. **The mechanism — SHOWN, never only told:** the core of the
   format. Stones lifted one by one, numbered, set aside, the hill
   repaired, stones put back in order. Animate the process; a
   cutaway diagram counts if it MOVES (blocks lifting off, numbers
   appearing). A static card saying "DIBONGKAR SATU PER SATU" does
   not count.
5. **Scale:** at least one shot that proves how big the object is —
   Dito standing next to ONE stone block, Dito on the stairs, or a
   comparison ("setinggi 10 lantai", "1,6 juta balok"). Without
   scale the viewer cannot feel the size.
6. **Wow number + close:** the biggest number as ONE big visual
   (the sea of blocks + "1.600.000"), then the object's secret —
   what saved it ("isi perutnya": the hill inside) — and a closing
   line that names the object again.

## Texture (the object must feel real)
- Close-ups must show the real material: andesite stone, carved
  reliefs, weathered edges. Flat grey plastic-looking stone kills
  the subject.
- Never clone one identical block 1.6 million times on screen:
  vary size, shade, angle, chips. Identical clones read as a flat
  pattern, not a real structure.
- The famous details must appear: Borobudur's reliefs, its 72
  perforated stupas with Buddha statues inside — not ~30 identical
  solid cones.

## Fill the empty space
- No shot with ~40% empty sky or empty grass. If the frame is
  empty, move the camera closer, or add context: jungle, hills,
  restoration scaffolding, workers, tools.
- The sunset shots (66–70 s in Eps 37) prove the point: warm light
  + the character centred and expressive made the same temple feel
  alive. Light is part of the staging: flat shadowless noon light
  makes 3D look pasted on.
- Text cards must ADD a picture, not repeat the narration — and
  never cover the object itself. A card that hides the temple is a
  card that deletes the star.

## The human character (guide, not star)
- Dito points at the part being explained, touches the stone,
  climbs the stairs, reacts big (jaw drop at the number, squint at
  the sun). Never a tiny figure standing still in a corner with the
  same pose.
- Dito's size IS the scale: keep him in the same frame as the
  object whenever size matters.

## Motion graphics still apply (v2.2.2)
- Camera never still > 3 s: orbit around the object, slow dolly-in
  to a stupa, crane up the terraces, top-down (mandala plan view),
  low-angle (the temple towering). Wide shot only for the hook and
  the close.
- Subtitle safe zone y > 1250 stays clear.

## When to use / when NOT to use
- USE for: videos about a place, building, machine, natural wonder,
  tool, or artwork — any topic where the viewer came to SEE the
  thing; topics whose mechanism is a physical process (taken apart,
  rebuilt, filled, drained); topics with a wow number that is a
  physical count or size.
- DO NOT USE for: topics about people, feelings, or ideas with no
  physical subject (use the dialogue format or the narration-led
  short); topics where the object cannot be shown well in 3D and
  would only ever be a card (a card-only video is a slideshow —
  pick another topic or find the visual first); news chronology
  (use chronology grammar). If the object cannot be staged as a
  character — face, hands, belly, mechanism, scale — do not force
  this format.

## Object-as-protagonist checklist (in addition to the earlier checklists)
1. The object has a named face, hands, and belly before storyboarding.
2. The object visibly CHANGES across the video (opened, taken apart,
   rebuilt, or re-seen).
3. The mechanism is SHOWN as motion (lifted, numbered, reassembled;
   moving cutaway) — not a card.
4. At least one scale shot (character next to one unit / on the
   stairs / a comparison).
5. Close-ups show real texture (stone, relief, wear) — no flat
   plastic, no identical clones.
6. No shot is ~40% empty sky or grass; camera closer or context added.
7. Dito interacts (points, touches, climbs, reacts) — never tiny and
   passive in a corner.
8. Text cards add a picture and never cover the object.
9. Shot variety: top-down, close-up, low-angle — wide shot only for
   hook and close.
10. Camera moves (orbit/dolly/crane) — no static shot > 3 s;
    subtitle safe zone y > 1250 clear.

# Animasi Rasa — Gerakan halus dan metafora visual (v2.2.5)

A fourth format, next to the narration-led short, the two-character
dialogue, and the object-as-protagonist video. Use it when the video
is about ONE feeling or ONE idea that must be FELT, not explained:
being overlooked, being listened to, the fear of answering wrong,
the weight of waiting. The viewer should leave with ONE sentence in
their head, not ten facts. Source pattern: two Instagram Reels by
Animasi Rasa Studio (@animarasa.id) — "Orang yang paling peka itu..."
(29 Nov 2026, ~45 s, 17,8 rb likes) and "Nggak semua orang butuh
solusi" (11 Nov 2026, 45,7 rb likes). Full dissection, worked
example, and honest limits: `ANIMASI-RASA-NOTES.md`. Nothing above
was changed.

This format is DELIBERATELY slow and flat. It is the opposite of
the motion-graphics rule that the camera must never sit still: here
the CAMERA may hold, but the SCENE never freezes. Micro-motion — a
gentle sway, a pulsing light, rising steam, a light dot drifting
along a line — runs in every second. If nothing in the frame moves,
the video is dead, not calm. Characters are Dito and friends in
FLAT 2D thin-line stickman form (big round head, dot eyes, small
smile) — not the 3D cartoon mascots of the main format. The world
is a dark night scene, not the bright 3D world. Never copy another
creator's character design; Dito stays Dito, only drawn thin and
flat for this format.

## The look (fixed grammar — do not improvise)
- Palette: dark night — deep navy/black background, city bokeh or
  stars, warm orange/yellow lamp light as the only accent. Gold is
  reserved for keywords (about #D4AF37); nothing else is gold.
- Characters: thin white lines, round head, dot eyes + small smile.
  Dito keeps his big round head; his green shirt may appear as a
  thin outline tint where the scene allows.
- Text: serif, white. Dialogue in italic serif. ONE gold keyword
  per scene — the one thing the viewer must remember.
- Chapter label: a small gold-framed label at top-center opens
  every scene (e.g. ORANG PEKA, BINGUNG, GANTIAN). One scene = one
  label = one idea.
- No watermark of another creator, no like/subscribe buttons
  printed in the frame.

## Structure A — multi-scene with voice-over (Reel 1)
1. **Hook paradox (0–3 s):** one sentence that contradicts itself
   ("Orang yang paling peka itu justru yang paling jarang
   ditanya."). Label: the topic word.
2. **Micro-evidence (2–3 scenes):** tiny concrete moments the
   viewer recognises from their own life — a chat reply that
   suddenly went short, remembering a small thing, preparing a
   birthday surprise. Never an abstract explanation.
3. **Origin:** why the character is like this — "dulu kamu tahu
   rasanya" (your own story was cut off, your presence ignored).
   One scene, one line.
4. **Reversal / irony:** the attention the character once wanted
   is now what they give to others — but when THEY are heavy,
   they have nowhere to tell it. This is the emotional turn; give
   it the longest hold.
5. **Closing question (last 3–5 s):** thank the viewer, then ask
   them directly ("Sekarang giliran kamu sendiri, gimana
   kabarnya?"). The question invites a comment reply. NEVER close
   with "follow" or "like and subscribe".

## Structure B — one scene, one metaphor, no voice-over (Reel 2)
- ONE scene held for the whole video. Two characters, one dialogue
  of at most two lines. No narration, no explanation, no closing
  text — soft instrumental music only.
- The idea is carried by ONE visual metaphor that MOVES slowly: a
  tangled scribble (a messy mind) → a dashed line → a light dot
  drifting along it → a gold spiral/target (the listener, the calm
  point). The metaphor IS the explanation.
- One gold keyword inside the dialogue (e.g. "Lanjut."). The
  caption of the post carries the one-sentence summary.
- This variant has no voice-over, so the Studio Naskah narration
  pipeline does not apply: render music-only, and let the on-screen
  text do the talking.

## Micro-motion (the whole technique)
- Every scene must have at least TWO micro-motions running at all
  times: gentle sway of the characters (±2°, slow), pulsing lamp
  light (~0.8 Hz), rising steam from cups, chat bubbles appearing
  one by one, a glowing head, a light dot drifting along its line.
- Motion is SLOW: nothing snaps, nothing jumps. A light dot takes
  several seconds to travel its line; steam loops continuously.
- A held scene with zero motion is a still image, not a video.
  Check every second: is something moving, however small?

## Speak to "kamu"
- Narration and text address the viewer directly in second person
  ("kamu"). The video is ABOUT the viewer, not about a third
  person. Every line should survive the test: "does this feel like
  it was said to me?"

## Micro-specific examples, never abstractions
- "Balasan chatnya yang tiba-tiba pendek" beats "temanmu sedang
  bermasalah". "Scroll daftar kontak dari atas sampai bawah"
  beats "tidak tahu harus cerita ke siapa". If the example could
  belong to anyone, it is too vague — make it one concrete object,
  one concrete action, one concrete name.

## The gold keyword rule
- Exactly ONE gold word or short phrase per scene. Everything else
  stays white. If two things are gold, neither is the keyword.
  The gold word is the sentence the viewer quotes in the comments.

## When this format FITS
- One feeling or one principle the viewer should carry away
  (empathy, listening, fear, patience, honesty).
- A topic with a strong visual metaphor (tangled thread, a heavy
  bag, a closed door, a long road).
- A short video that must work WITHOUT sound (text + metaphor
  carry it) — or with voice-over only (Structure A).

## When this format does NOT fit
- Topics that need facts, numbers, steps, or a mechanism (use the
  narration-led short, the two-character dialogue, or the
  object-as-protagonist format).
- News chronology — use the chronology grammar.
- Anything that needs many scenes to explain: this format is one
  idea, a few scenes at most, or one held scene.

## Checklist Animasi Rasa (in addition to the other checklists)
1. One idea only; the viewer leaves with one sentence.
2. Every scene opens with its gold-framed chapter label.
3. Exactly one gold keyword per scene; the rest white.
4. At least two micro-motions running in every second.
5. At least one micro-specific example (object + action + name).
6. Narration/text speaks to "kamu".
7. A reversal or irony before the close.
8. Close with a question inviting comments — never a follow CTA.
9. Serif text; dialogue in italic serif; dark night palette with
   warm lamp light; subtitle safe zone y > 1250 clear.
10. Characters are OUR Dito and friends, thin-line 2D — never
    another creator's character.

# Kamera, Visual & Gerakan gaya Eps 40 (v2.2.8, addition)

Video acuan: Eps 40 "Penabung vs Pembelanja" (59,7 dtk, 1080x1920, dibuat pakai agy 30 Nov 2026). Perintah Ade 1 Des 2026: "Pengambilan kameranya visualnya gerakannya samain". Pola di bawah ini dibaca shot demi shot dari video itu (frame tiap 4 dtk) — jadikan PATOKAN pengambilan kamera, visual, dan gerakan untuk semua video berikutnya.

## 4.2c Pola shot gaya Eps 40 (extends 4.2 and 4.2b)

Urutan ukuran shot mengikuti irama: wide → medium → close-up → split-screen → wide penutup (bookend, kembali ke framing pembuka).

- **Hook wide, dua karakter full body (t=0–4):** kamera wide, kedua karakter di belakang meja, ruangan penuh terlihat. Slow push-in halus mendekat sepanjang beat. Banner judul navy 2 baris + pill "EPS 40 · PSIKOLOGI UANG" di atas. Label nama karakter muncul di bawah tiap karakter.
- **Medium, dua karakter (t=8–12):** banner mitos ("MITOS LAMA: PELIT vs BOROS?"). Cut ke medium-close untuk reaksi: wajah kaget, stempel miring merah "BUKAN ITU!" menempel di atas kepala karakter utama.
- **Medium, dua karakter, gestur serentak (t=16):** kedua karakter angkat tinju bersamaan (wajah tegas), banner "OTAK KEDUANYA LAPAR HADIAH" + chip kecil "LAPAR HADIAH" dengan ikon hadiah.
- **Split-screen perbandingan (t=20):** layar terbagi dua vertikal — sisi kiri TERANG (Pembelanja, "PEMBELANJA: AMBIL SEKARANG", chip "SEKARANG", ikon permen + hadiah), sisi kanan GELAP/desaturasi (Penabung menunggu). Split-screen HANYA dipakai saat membandingkan dua pilihan secara langsung.
- **Medium dari belakang / punggung karakter (t=24):** sudut belakang untuk momen eksperimen/menunggu — punggung Penabung, meja + piring + 1 permen + celengan terlihat. Banner "EKSPERIMEN SATU PERMEN".
- **Medium depan, karakter berpikir (t=28):** Penabung tangan ke mulut (berpikir), napas + kedip; jejak kilau bergerak dari permen ke celengan. Banner "DISURUH TUNGGU 15 MENIT..." + chip "1 PERMEN" + chip jam "09:23 TUNGGU 15 MENIT".
- **Close-up lawan (t=32):** close-up Pembelanja makan permen sekarang — framing sengaja terpotong di tepi frame (crop dinamis, karakter tidak harus utuh). Banner "PEMBELANJA MAKAN SEKARANG".
- **Medium + cermin (t=36–48):** cermin tinggi sebagai alat cerita — bayangan di cermin berubah mengikuti beat: pudar/hantu (t=36–40, "MENUNGGU BUKAN SOAL KUAT-KUATAN", "SEBERAPA JELAS BAYANGANMU") → terang keemasan dan jelas (t=44–48, "DIRI BULAN DEPAN LEBIH NYATA", balon ucapan "Tunggu dulu."). Kamera TIDAK bergerak; yang berubah adalah keadaan bayangan di cermin.
- **Close-up prop angka (t=52):** kartu kalender memenuhi frame — "HARI INI 1 / MINGGU DEPAN 8 / BULAN DEPAN 30", garis putus-putus + permen bergerak sepanjang kartu. Karakter mengecil di bawah. Banner "JAJAN DIPINDAH KE MASA DEPAN" + label "BUKAN TIDAK SUKA JAJAN". Close-up prop dipakai untuk angka, bukan untuk narasi.
- **Wide penutup, bookend (t=56):** kembali ke framing pembuka — kedua karakter di belakang meja dengan celengan. Banner "KESIMPULAN BUKAN PELIT / BOROS" + label "BUKAN PELIT ATAU BOROS".

## 4.5e Gerakan kamera gaya Eps 40 (extends 4.5b and 4.5c)

- **Kamera diam (locked-off) di tiap beat; framing berubah lewat CUT atau slow push-in halus** — tidak ada pan cepat, tidak ada guncangan. Shot yang ditahan tetap bergerak: slow `zoomIn` halus (sesuai aturan 4.2b: setiap shot bergerak).
- **Jangan memakai move yang sama dua beat berturut-turut** (sesuai 4.2b); Eps 40 mengganti ukuran shot tiap beat: wide → medium → close-up → split-screen → medium → close-up → medium → close-up prop → wide.
- **Close-up hanya untuk tiga hal:** reaksi wajah, aksi lawan, dan angka/prop. Jangan close-up tanpa alasan cerita.
- **Split-screen hanya untuk perbandingan langsung** dua pilihan; satu sisi dibuat gelap/desaturasi supaya pihak yang menang perbandingan terbaca.
- **Sudut belakang (punggung karakter)** dipakai untuk momen menunggu/eksperimen — penonton melihat apa yang dilihat karakter.
- **Prop boleh bercerita sendiri:** cermin (bayangan pudar → terang), kartu kalender (angka 1 → 8 → 30), chip jam (09:23, 15 menit). Keadaan prop berubah mengikuti beat; kamera tidak perlu bergerak untuk menunjukkan perubahan itu.
- **Karakter selalu bergerak halus:** napas, kedip, geser berat badan, gestur (angkat tinju, tangan ke mulut, melambai). Tidak ada satu frame pun yang diam total — minimal napas + kedip berjalan.

## 4.6d Teks visual per beat — kamera + gerakan ditulis DI DALAM teks visual (extends 4.6b)

**JAWABAN untuk pertanyaan Ade (1 Des 2026): "Bisa dimasukan ke teks visual juga" — YA.** Arah kamera dan gerakan TIDAK ditulis terpisah di kolom lain; keduanya ditulis DI DALAM teks visual tiap beat, sehingga satu baris beat sudah lengkap: shot + gerakan kamera + gerakan karakter + teks visual. Satu beat = satu baris format ini:

`[Shot: <ukuran shot + framing> | Gerakan kamera: <diam / slow push-in / cut ke ...> | Gerakan karakter: <napas, kedip, gestur> | Teks visual: <banner + chip + stempel, muncul saat ...>]`

Aturan teks visualnya (tetap berlaku, dari 4.6b + aturan Ade):
- Banner navy 2 baris (putih + kuning), pill "EPS n · TOPIK" selalu di atas; geser lensa kamera ~190 px supaya aksi tetap di bawah panel (4.6b).
- Chip/label kecil (nama karakter, "1 PERMEN", chip jam, stempel miring "BUKAN ITU!") muncul TEPAT saat narasi menyebutkannya — tidak pernah mendahului narasi.
- Teks visual adalah label, bukan subtitle: singkat, maksimal 2 baris per banner.

**Contoh beat lengkap (Eps 40, t=28, "DISURUH TUNGGU 15 MENIT..."):**

`[Shot: medium depan, Penabung di tengah, meja + piring + 1 permen + celengan di bawah | Gerakan kamera: diam (locked-off), slow push-in halus ke arah permen di akhir beat | Gerakan karakter: Penabung tangan ke mulut (berpikir), napas + kedip; jejak kilau bergerak dari permen ke celengan | Teks visual: banner "DISURUH TUNGGU 15 MENIT..." + chip "1 PERMEN" + chip jam "09:23 TUNGGU 15 MENIT" — ketiganya muncul tepat saat narasi menyebutkannya]`

## Kamera Eps 40 checklist (in addition to the earlier checklists)
1. Pola shot mengikuti irama Eps 40: wide → medium → close-up → split-screen (hanya saat membandingkan) → wide penutup (bookend).
2. Setiap beat punya baris format lengkap: Shot | Gerakan kamera | Gerakan karakter | Teks visual — tidak ada beat yang kehilangan satu pun dari keempatnya.
3. Kamera diam per beat; framing berubah lewat cut atau slow push-in; tidak ada move yang sama dua beat berturut-turut.
4. Close-up hanya untuk reaksi wajah, aksi lawan, atau angka/prop.
5. Split-screen hanya untuk perbandingan langsung, satu sisi gelap/desaturasi.
6. Cermin/prop/kartu dipakai sebagai alat cerita (keadaannya berubah mengikuti beat).
7. Karakter bergerak halus di setiap beat (minimal napas + kedip); teks visual muncul tepat saat narasi menyebutkannya.

# Pola Ayat Suci gaya Al-Haqqah (v2.2.9, addition)

Video acuan: Reel @ayat_dan_hadits (terverifikasi), "Ayat & Hadits | Animasi Islami", QS Al-Haqqah ayat 25–33, 29 Nov 2026, ~55–60 dtk, 1080x1920, 21,8rb suka. Perintah Ade 1 Des 2026: tambahkan pola ini jadi v2.2.9. Pola di bawah ini dibaca adegan demi adegan dari video itu — jadikan PATOKAN untuk semua episode yang membawakan ayat suci / hadits.

Dipakai saat: episode membawakan teks suci (ayat Al-Qur'an atau hadits) ayat demi ayat. Satu ayat = satu adegan; satu adegan = satu metafora visual literal.

## 4.2d Satu ayat = satu metafora visual literal (extends 4.2)

- **Ayat 25 — catatan amal:** tokoh utama memegang buku catatan amal yang GELAP, sementara orang lain mengangkat buku HIJAU dengan gembira; kerumunan siluet + matahari oranye besar di latar. Kontras buku hijau vs buku gelap langsung terbaca.
- **Ayat 26 — timbangan amal:** timbangan emas besar — satu sisi berisi batu gelap, satu sisi bercahaya; tokoh utama berdiri di depannya.
- **Ayat 28 — harta tak berguna:** tokoh memudar seperti hantu, memegang mahkota, dikelilingi ikon rumah, kacamata, dan tumpukan uang; latar grafik garis merah yang jatuh.
- **Ayat 29 — kekuasaan hilang:** tokoh memegang mahkota emas di tangan, berdiri di tepi tanah retak di atas bara oranye; grafik merah jatuh di latar.
- **Ayat 30–32 — hukuman:** tokoh menutupi wajah sambil menangis di tepi jurang bercahaya oranye; lalu rantai abu-abu besar berbentuk V mengikat tubuhnya, latar merah gelap + siluet api.
- **Ayat 33 — penutup ayat:** adegan berubah ke kamar gelap — tokoh duduk di tempat tidur, berkeringat dan ketakutan; lampu + sajadah hijau di bawah.
- Aturan: tiap ayat divisualkan dengan SATU benda/simbol yang sudah dikenal penonton (timbangan, uang, mahkota, rantai) — penonton paham isi ayat tanpa penjelasan tambahan. Jangan menumpuk dua metafora dalam satu adegan.

## 4.5f Warna latar = penanda emosi (extends 4.5)

- **Oranye hangat + matahari oranye besar:** hari perhitungan (ayat pembuka). Tokoh utama menonjol, tokoh lain abu-abu/putih.
- **Merah gelap + bara oranye menyala:** adegan neraka/hukuman. Latar makin gelap dan makin merah seiring ayat makin keras.
- **Gelap dan tenang (kamar malam, lampu, bulan):** refleksi akhir — setelah ayat terakhir, suasana mendingin supaya penonton bisa merenung, bukan sekadar takut.
- Warna berubah mengikuti emosi ayat, bukan mengikuti waktu cerita.

## 4.6e Teks tiga lapis + hook kontras + penutup ajakan (extends 4.6)

- **Teks tiga lapis, konsisten di tiap adegan:** label pil kuning "QS. Al-Haqqah : 25" (dan seterusnya) + teks Arab besar putih/kuning + terjemahan Indonesia tebal + terjemahan Inggris miring kecil di bawahnya. Video bisa dipahami tanpa suara.
- **Hook kontras di 3 detik pertama:** buku hijau gembira vs buku gelap tertunduk di bawah matahari oranye — penonton langsung bertanya "apa yang terjadi pada orang ini?" tanpa penjelasan panjang.
- **Penutup mengubah takut jadi ajakan bertindak:** bukan sekadar menakut-nakuti — kartu akhir berisi "Hari ini catatan itu masih bisa kita ubah" + CTA komentar ("Tulis 'Aamiin' / tulis satu hal yang ingin kamu perbaiki") + kartu akun. Penonton didorong berkomentar dan membagikan video.
- **Audio:** tilawah qari laki-laki saja (tartil, pelan/khusyuk), TANPA musik latar; jeda hening pendek antar-ayat. Tiap ayat tampil ~4–6 detik.
- **Akurasi WAJIB (aturan Fakta):** nomor surah:ayat dan terjemahan harus TERVERIFIKASI sebelum masuk naskah — jangan mengarang atau mengubah redaksi ayat; yang belum terverifikasi jangan dipakai. Tokoh utama pria (aturan v2.2.6 tetap berlaku): berbaju ungu, posisi tengah/depan, lebih besar; tokoh lain lebih kecil dan di belakang.

## Pola Ayat Suci checklist (in addition to the earlier checklists)
1. Satu ayat = satu adegan = satu metafora visual literal (timbangan, uang, mahkota, rantai); tidak ada adegan dengan dua metafora.
2. Teks tiga lapis konsisten tiap adegan (label surah:ayat + Arab + Indonesia + Inggris).
3. Warna latar mengikuti emosi ayat: oranye hangat → merah menyala → gelap tenang.
4. Hook kontras di 3 detik pertama (buku hijau vs buku gelap).
5. Penutup ajakan bertindak, bukan sekadar menakut-nakuti (CTA komentar + kartu akun).
6. Audio tilawah saja, tanpa musik; jeda hening pendek antar-ayat.
7. Ayat + terjemahan terverifikasi sebelum masuk naskah.

# Penutup: pertanyaan ke penonton (v2.2.10, addition)

Perintah Ade 1 Des 2026 (saat Eps 42 "Anak Pertama vs Anak Bungsu"): akhiri episode dengan pertanyaan ke penonton sebagai kalimat terakhir. Pola ini sudah dipakai di Eps 39 ("36 kali 98, berapa?"), Eps 41 ("4 kali 9, berapa?"), dan Eps 42 ("Kamu anak pertama atau anak bungsu?") — jadikan ATURAN untuk semua episode berikutnya.

## Aturan penutup (extends Stage 3)

- **Kalimat terakhir naskah SELALU berupa pertanyaan ke penonton** — bukan pernyataan penutup. Pertanyaan itu mengajak penonton menjawab dari pengalaman mereka sendiri (bukan sekadar mengulang isi video).
- **Selalu diikuti ajakan tulis di kolom komentar:** "...? Tulis di kolom komentar!" atau "...? Tulis jawabanmu di kolom komentar!"
- **Pertanyaan harus nyambung dengan topik episode:**
  - Episode matematika → soal latihan ("36 kali 98, berapa?").
  - Episode perbandingan/sifat → pertanyaan pilihan ("Kamu anak pertama atau anak bungsu?").
  - Episode cerita/fakta → pertanyaan pengalaman ("Pernah ngalamin yang kayak gini?").
- **Nada:** penasaran dan ramah (tag `[curious]`), bukan menggurui. Pertanyaan terasa seperti ngobrol, bukan ujian.
- **Visual penutup:** teks pertanyaan besar di layar + karakter menunjuk ke arah bawah layar (ke kolom komentar) sambil tersenyum dan berkedip. Satu beat tersendiri di Movement (BEAT terakhir), kamera pull-back pelan.
- **Jangan pakai CTA follow/subscribe** — aturan judul tetap berlaku (tidak ada ajakan follow/subscribe). Ajakan yang diizinkan hanya: tulis jawaban/komentar.

## Penutup checklist (in addition to the earlier checklists)
1. Kalimat terakhir naskah adalah pertanyaan ke penonton (bukan pernyataan).
2. Diikuti ajakan "Tulis di kolom komentar!".
3. Pertanyaan nyambung dengan topik episode (soal / pilihan / pengalaman).
4. Beat terakhir di Movement menampilkan teks pertanyaan + karakter menunjuk ke bawah layar.
5. Tidak ada CTA follow/subscribe.

# Pola Kartun 3D — kisah nyata absurd (v2.2.10, addition)

Format baru, di samping format narasi, dialog dua karakter, dan benda sebagai tokoh utama. Referensi: video "Bikin Animasi 3d Pakai Claude Tanpa Aplikasi Edit" + gaya kartun-3d (SuksesBarengVincent, dikirim Ade 1 Des 2026). Ilmunya disuling dari gaya itu — bukan salinan berkas atau kodenya.

Dipakai saat: episode menceritakan SATU kejadian nyata yang absurd dari sejarah, sains, atau orang terkenal — dengan pelaku yang kocak (hewan, benda, orang terkenal) dan kejadian yang bisa digambar. Cocok untuk channel sejarah/fakta unik dan Shorts yang ingin beda dari yang lain.

## 4.2e Struktur cerita kartun 3D (extends 4.2)

Naskah 75–90 kata, energik (±2,8 kata/detik), 30–35 detik:

1. **Hook:** fakta absurd dalam 1 kalimat (contoh: "Australia pernah kalah perang lawan burung emu.").
2. **Setting:** tahun, tempat, siapa — 1 kalimat.
3. **Eskalasi:** 3 beat, makin besar — sebab-akibat fisik yang bisa digambar.
4. **Puncak / gagal:** usaha terakhir yang gagal secara lucu.
5. **Kalimat datar ganda:** "Untungnya… / Sayangnya…" (dua sisi yang ironis).
6. **Penutup twist:** satu kalimat yang membalik harapan penonton.
7. **Pertanyaan ke penonton (aturan v2.2.10 di atas):** akhiri dengan pertanyaan + "Tulis di kolom komentar!"

- Lelucon HARUS berasal dari fakta nyata yang terverifikasi — bukan dikarang. Fakta + tahun + tempat + sumber dicatat di naskah.
- Jangan mendeskripsikan apa yang sudah terlihat di layar. Tunggu oke dari user sebelum render.

## 4.5g Tampilan kartun 3D (extends 4.5)

- **Dunia:** 3D berwarna dengan garis tinta hitam di siluet dan lipatan; langit biru cerah (siang) atau oranye-ungu (golden); kabut warna horizon di kejauhan; warna jenuh sedang dengan shading dua nada.
- **Karakter:** kartun 2D datar (kepala bulat seperti kacang, garis tinta) yang hidup di dunia 3D — karakter sebagai kartu/sprite yang selalu menghadap kamera, dengan pose per frame dan ekspresi yang berubah sesuai beat. Kedipan lewat `blinkAt`.
- **Kamera:** potongan keras untuk lompatan besar; selain itu luncuran smootherstep 18–40 frame. Setiap shot diam tetap merayap (push-in 0,15–0,35 %/frame). Roll 3–5° untuk momen lucu. Guncangan berganti arah tiap frame dan meredam dalam 7 frame.
- **Depth of field:** close-up jarak fokus 12–16, medium 8–12, wide 0. Fokus ke mata karakter depan.
- **Teks:** hook 2 baris di atas; tag untuk angka/kata kunci (≥56 px); 25% bagian bawah layar kosong.
- **Audio:** musik latar (±0,2 volume) + SFX kartun (boing, squawk, rattle, thump, zap, flutter) pada momen benturan/kejutan.

## 4.6f Jebakan kartun 3D (extends 4.6)

- Properti < 2 m dari kamera berubah jadi gumpalan raksasa di tepi frame — cek setiap kali kamera dipindah.
- Semak atau objek terpotong tepi frame terbaca sebagai "bola hijau" — bikin utuh atau hapus.
- Shot diam ≥ 12 frame terbaca sebagai frame beku — selalu beri push-in.
- Bendera dan simbol harus sesuai zaman dan negara.
- Cerita harus punya pelaku yang kocak dan kejadian yang bisa digambar — kalau tidak bisa digambar, ganti topik.

## Pola Kartun 3D checklist (in addition to the earlier checklists)
1. Satu kejadian nyata yang absurd, fakta + tahun + tempat + sumber terverifikasi.
2. Naskah 75–90 kata: hook → setting → 3 beat eskalasi → puncak → "Untungnya/Sayangnya" → twist → pertanyaan penutup.
3. Karakter kartun 2D di dunia 3D berwarna, garis tinta hitam, DOF aktif.
4. Kamera: potongan keras untuk lompatan besar, luncuran smootherstep, push-in di shot diam, roll 3–5° untuk momen lucu.
5. Tidak ada prop < 2 m dari kamera; tidak ada objek terpotong tepi frame; tidak ada shot diam ≥ 12 frame.
6. Teks hook 2 baris di atas; tag angka/kata kunci ≥56 px; 25% bawah layar kosong.
7. Musik + SFX kartun pada momen yang tepat; pertanyaan penutup + ajakan komentar di akhir.

# Gerakan mengikuti teks audio (v2.2.11, addition)

Feedback Ade 1 Des 2026 (demo Kartun 3D Perang Emu): video "terlalu diam dan kosong" — karakter hanya berdiri, gerakan hanya napas/kedip otomatis, visual tidak mengikuti isi narasi. Aturan baru ini memperbaikinya.

## Aturan (extends 4.5 dan v2.2.2)

- **Gerakan karakter MENGIKUTI teks audio, bukan hanya idle otomatis.** Napas, kedip, dan idle tetap jalan sebagai dasar — tapi AKSI karakter ditentukan oleh apa yang sedang diucapkan narasi pada saat itu. Setiap kata kerja / aksi dalam narasi HARUS terlihat di layar pada saat kata itu diucapkan (reaksi visual 0–3 frame sebelum kata, sesuai aturan Rules).
- **Contoh (Perang Emu):**
  - Narasi "tentara MENEMBAK" → tentara MEMEGANG senapan dengan dua tangan, membidik, dan PELURU keluar (garis peluru + asap + suara tembakan + hentakan). Bukan berdiri diam memegang senapan.
  - Narasi "emu MENYERBU ladang" → emu BERLARI ke ladang, kaki menginjak tanaman, tanaman bengkok/patah/berserakan. Bukan emu berdiri diam di ladang.
  - Narasi "senapan MACET" → tentara mengetuk/menggoyang senapan, wajah panik, asap tipis keluar dari laras.
  - Narasi "emu LARI 50 km/jam" → emu berlari cepat dengan kaki bergantian + debu beterbangan + kamera tracking mengikuti.
- **Setiap beat di shot plan WAJIB punya kolom "aksi mengikuti teks":** tulis kata/frasa narasi + aksi karakter yang terlihat saat frasa itu diucapkan. Beat tanpa aksi yang mengikuti teks = DITOLAK, perbaiki sebelum render penuh.
- **Aksi harus terlihat, bukan tersirat:** kalau narasi bilang "menembak", penonton harus MELIHAT peluru/asap/hentakan — bukan hanya mendengar suara tembakan. Kalau narasi bilang "menginjak", penonton harus MELIHAT kaki menyentuh tanaman dan tanaman berubah.
- **Gerakan otomatis (napas, kedip, idle) tetap ada** sebagai lapisan dasar — tapi tidak pernah menjadi SATU-SATUNYA gerakan dalam satu shot. Minimal ada satu aksi yang mengikuti teks per shot.

## Gerakan-ikut-teks checklist (in addition to the earlier checklists)
1. Setiap beat punya kolom "aksi mengikuti teks" yang terisi — kosong = ditolak.
2. Setiap kata kerja/aksi dalam narasi terlihat di layar saat kata itu diucapkan (0–3 frame sebelumnya).
3. Aksi terlihat secara visual (peluru, asap, tanaman patah, debu) — bukan hanya suara.
4. Tidak ada shot yang gerakannya hanya napas/kedip/idle otomatis.
5. Aksi karakter berubah mengikuti beat narasi; tidak ada karakter yang diam dalam satu pose di dua beat berturut-turut.

# Kategori tanaman — padi, jagung, gandum, rumput (v2.2.11, addition)

Feedback Ade 1 Des 2026 (demo Kartun 3D Perang Emu): ladang di demo hanya lantai kosong — emu "menyerbu ladang" tapi tidak ada tanaman yang dirusak. Tambahkan kategori tanaman sebagai prop yang bisa diinjak/dirusak.

## Kategori tanaman (extends 4.3)

- **Jenis tanaman:** padi (batang hijau + bulir kuning), jagung (batang tinggi + tongkol), gandum (batang kuning keemasan + bulir), rumput (hamparan hijau pendek), semak (gumpalan hijau). Pilih sesuai cerita dan lokasi — ladang Australia pakai gandum; sawah pakai padi; kebun pakai jagung.
- **Tanaman sebagai prop yang BISA DIRUSAK:** tanaman bukan sekadar latar — ia bereaksi saat disentuh/diinjak/dilewati:
  - Diinjak emu/hewan → batang bengkok, patah, rebah ke arah lari; bulir/tongkol berserakan; debu naik.
  - Dilewati kendaraan → jejak roda/jejak kaki membelah hamparan (tanaman rebah membentuk jalur).
  - Dibakar/diledakkan → tanaman menghitam, asap naik, area gosong.
  - Ditiup angin → tanaman bergoyang searah angin (secondary motion).
- **Aturan visual:** tanaman ditanam berkelompok (baris/bedengan), bukan satu batang sendirian. Ketinggian tanaman proporsional dengan karakter (padi/jagung setinggi pinggang–dada karakter; gandum setinggi lutut). Tanaman yang rebah/patah TETAP terlihat sampai akhir adegan (jejak kerusakan tidak hilang begitu saja).
- **Contoh (Perang Emu):** ladang gandum keemasan — 20.000 emu menyerbu → gandum rebah dan patah membentuk jalur, bulir berserakan, debu beterbangan; kamera wide menunjukkan hamparan yang porak-poranda setelah serangan.

## Kategori tanaman checklist (in addition to the earlier checklists)
1. Tanaman dipilih sesuai cerita/lokasi (gandum untuk Australia, padi untuk sawah, jagung untuk kebun).
2. Tanaman ditanam berkelompok (baris/bedengan), ketinggian proporsional dengan karakter.
3. Tanaman bereaksi saat diinjak/dilewati (bengkok, patah, rebah, berserakan) — bukan latar diam.
4. Jejak kerusakan tetap terlihat sampai akhir adegan.
5. Tanaman ikut secondary motion (bergoyang saat angin, bergetar saat diinjak).

# Motion graphic di format Kartun 3D (v2.2.11, addition)

Feedback Ade 1 Des 2026 (demo Kartun 3D Perang Emu): skill SUDAH punya motion graphic (`engine/motiongfx.js`), tapi pola Kartun 3D v2.2.10 belum memakainya — hasilnya video terasa diam dan kosong. Aturan ini mewajibkan motion graphic di Kartun 3D.

## Aturan (extends 4.6f dan v2.2.2)

- **Setiap video Kartun 3D WAJIB memakai motion graphic** dari `engine/motiongfx.js` — bukan sekadar teks statis. Minimal 3 jenis motion graphic per video:
  - **Teks kinetik:** kata kunci muncul kata demi kata mengikuti narasi (mis. "20.000" muncul per digit, "KEBAL SEPERTI TANK" muncul dengan pop).
  - **Count-up / angka berjalan:** angka naik mengikuti narasi (mis. jumlah emu 0 → 20.000, jumlah peluru 0 → 10.000, kecepatan 0 → 50 km/jam).
  - **Callout / spotlight:** garis + lingkaran menyorot objek yang sedang dibahas (mis. lingkaran di senapan saat narasi bilang "senapan mesin", panah ke emu saat narasi bilang "emu").
- **Motion graphic mengikuti teks audio:** teks/angka/callout muncul TEPAT saat narasi menyebutkannya — tidak pernah mendahului narasi (sama seperti aturan teks visual 4.6d).
- **Layar tidak pernah kosong:** di setiap shot, minimal ada SATU elemen yang bergerak — kamera, karakter, prop, ATAU motion graphic. Shot yang semua elemennya diam = FAIL (aturan v2.2.2 tetap berlaku).
- **Contoh (Perang Emu):** hook — count-up "20.000 EMU" naik saat narasi menyebut jumlah; beat tembak — callout lingkaran di senapan + teks kinetik "10.000 PELURU"; beat lari — count-up kecepatan "0 → 50 km/jam" + garis gerak (speed lines) di belakang emu; twist — teks kinetik besar "KEBAL SEPERTI TANK" dengan pop + sting.

## Motion graphic Kartun 3D checklist (in addition to the earlier checklists)
1. Minimal 3 jenis motion graphic per video (teks kinetik + count-up + callout/spotlight).
2. Motion graphic muncul tepat saat narasi menyebutkannya.
3. Count-up dipakai untuk angka (jumlah, kecepatan, tahun).
4. Callout/spotlight menyorot objek yang sedang dibahas narasi.
5. Tidak ada shot yang semua elemennya diam (kamera/karakter/prop/motion graphic — minimal satu bergerak).

---

# Bagian baru v2.2.12 (addition — semua aturan lama di atas tetap berlaku, tidak ada yang diubah/dihapus)

Semua bagian di bawah ini DITAMBAHKAN di v2.2.12 dari: pelajaran motion graphic + kamera 2–3 Des 2026 (`kartun-3d-gaya.md`, 14 penanda bahan), prinsip visual/fitur Ade, pelajaran Eps 40 "Penabung vs Pembelanja", checklist 8 ronde mr miro, evaluasi Emu v4, dan bug Eps 42 v2. Aturan baru tidak menghapus aturan lama — bila aturan baru dan aturan lama tampak bertentangan (mis. kartu judul Eps 40 vs larangan judul di dalam video), yang berlaku untuk video baru adalah aturan v2.2.12 yang disebut eksplisit di bawah.

# Prinsip Ade yang mengikat semua video (v2.2.12, addition)

Prinsip-prinsip ini datang dari penilaian Ade atas demo 1–2 Des 2026 dan bersifat WAJIB, bukan saran.

- **Perlihatkan barangnya:** kalau menjelaskan sesuatu, HARUS memperlihatkan barangnya — menjelaskan kopi → tampilkan bubuk kopi atau gelas berisi kopi dengan kamera dari atas; teh juga sama (daun teh / gelas teh dari atas). Bukan cuma karakter atau teks yang membahasnya.
- **Tidak ada yang melayang:** karakter HARUS duduk DI kursi — jangan melayang di udara padahal kursinya ada. Rambut harus menempel di kepala, jangan melayang. Item yang dipakai harus menempel, tidak boleh mengambang. Pohon yang jadi fokus HARUS memperlihatkan akarnya — akar di dalam tanah, mulus, dan proses tumbuhnya terlihat.
- **Gerakan mengikuti video referensi Ade:** pergerakan di semua video HARUS mencontoh gerakan dari video referensi yang Ade simpan — bukan gerakan generik.
- **Benda terkenal harus mirip aslinya:** Menara Eiffel harus mirip Menara Eiffel, bukan rangka kayu generik. Benda apa pun yang terkenal digambar semirip mungkin dengan aslinya.
- **BENDA 3D, KARAKTER 2.5D:** benda sebagai tokoh digambar 3D; karakter tetap 2.5D hampir 3D seperti di video referensi Ade. Satu episode = satu gaya — jangan campur stickman dan 3D dalam satu video.
- **Konten agama WAJIB sesuai syariat Islam:** verifikasi ayat/terjemahan super ketat, tanpa penggambaran yang dilarang. Warna konten agama HANYA HITAM dan PUTIH — putih = siang, hitam = malam (siang dan malam, bukan cuma tambah putih). Palet malam biru gelap di bagian Palet di bawah HANYA untuk konten umum, bukan konten agama.
- **TANPA judul di dalam video sama sekali (Ade, 2 Des 2026 ~13:33 WIB):** tidak ada pill judul sama sekali di dalam video — bukan cuma "Eps"-nya yang dihapus, judulnya juga. Ini menggantikan aturan lama "pill tampil judul saja tanpa EPS n". Video yang sudah dirender sebelum aturan ini (Eps 39–43, demo Emu v2–v4) masih menampilkan pill judul sampai di-render ulang.
- **Audio tanpa "Eps sekian":** di audio JANGAN ada sebutan "Eps sekian" — judul dibacakan tanpa "| Eps N", narasi tidak pernah menyebut nomor episode.
- **Hook tiap video HARUS berbeda:** generator wajib memvariasikan hook tiap episode — jenis hooknya pun divariasikan, bukan cuma kalimatnya.
- **Penutup baku:** tiap episode ditutup dengan pertanyaan ke penonton + ajakan "Tulis di kolom komentar!". TANPA CTA follow/subscribe di video maupun di teks layar.
- **Thumbnail dari frame video asli:** thumbnail HARUS sesuai video — diambil dari frame video asli, bukan gambar hasil generate. Tanpa nama channel dan tanpa nomor episode.
- **Matematika mengikuti pola TikTok Eps 38 "Kuadrat 35" (video Ade sendiri):** hook pertanyaan + larangan "jangan ambil kalkulator dulu"; satu trik satu video dalam 3 langkah bernomor; dua contoh berpola identik; kode warna konsisten per peran angka (angka depan dilingkari, hasil kali dan angka tempelan warna tetap); kata kerja konkret yang divisualkan; jelaskan "kenapa" bukan cuma "bagaimana"; subtitle satu kata mengikuti narasi; konflik mini murid bingung vs guru; penutup berupa tantangan interaktif ke penonton.

## Prinsip Ade checklist (in addition to the earlier checklists)
1. Benda yang dijelaskan BENAR-BENAR terlihat di layar (bukan cuma dibicarakan).
2. Tidak ada karakter/item yang melayang — semua yang dipakai menempel (duduk DI kursi, rambut di kepala, akar pohon di tanah).
3. Benda terkenal digambar mirip aslinya (dicek terhadap referensi, bukan dari ingatan).
4. Tidak ada judul/pill judul di dalam video; tidak ada sebutan "Eps sekian" di audio.
5. Hook berbeda dari semua episode sebelumnya; penutup = pertanyaan + "Tulis di kolom komentar!".
6. Konten agama: syariat terverifikasi + hanya hitam-putih (putih = siang, hitam = malam).
7. Thumbnail dari frame video asli, tanpa nama channel dan tanpa nomor episode.

# Lip-sync — mulut mengikuti narasi (v2.2.12, addition)

Prinsip Ade 1 Des 18:44 WIB: mulut HARUS terbuka/tertutup sesuai saat berbicara. Sebelum v2.2.12 mulut hanya berganti lewat ekspresi per beat — itu BUKAN lip-sync dan dicatat sebagai cacat jujur Eps 42 v2.

## Aturan (pendekatan utama — amplitudo audio, RMS + smoothing)
- Hitung RMS (Root Mean Square) sampel audio per frame, bukan peak mentah — RMS lebih stabil: `Math.sqrt(sum(samples^2) / n)`.
- Tinggi bukaan mulut = RMS yang sudah dihaluskan dengan lerp: `bukaan = target * 0.25 + bukaanSebelumnya * 0.75` (smoothing factor ~0,2–0,3). Terlalu rendah (0,05) → mulut lambat; terlalu tinggi (0,8) → mulut bergetar.
- Noise gate: kalau amplitudo < 5% volume maks (threshold ~0,05), paksa mulut TERTUTUP (0) — menghilangkan getar dari noise latar & napas saat jeda.
- Parameter angka: `max_mouth_open` 100 unit (sesuai skala karakter); `min_amplitude_threshold` 0,05; `smoothing_factor` 0,25.

## Pendekatan lanjutan — 5 bentuk mulut (viseme sederhana)
- Jangan pakai standar 15–20 viseme Disney — cukup 5: (1) Tertutup — garis horizontal (M, B, P, diam); (2) Terbuka lebar — elips vertikal besar (A, O); (3) Terbuka sedang — elips horizontal lebar (E, I, konsonan lain); (4) Mencucu/kecil — lingkaran kecil (U, W); (5) Gigi/netral — sedikit terbuka + garis gigi (L, R, S).
- Pakai viseme hanya bila ada teks + stempel waktu per kata (mis. hasil speech-to-text). Kalau hanya ada audio mentah, cukup metode amplitudo.
- Konsonan bibir M/B/P: paksa bentuk TERTUTUP tepat saat bunyi itu dimulai — kalau tidak, karakter terlihat aneh (mulut terbuka saat mengucap "Bapak").

## Aturan praktis (30 fps)
- Satu bentuk mulut ditahan minimal 2–4 frame (66–100 ms); kurang dari itu mulut terlihat berkedip (flicker).
- Antisipasi: mulut bergerak 1 frame (33 ms) LEBIH AWAL sebelum suara terdengar terasa lebih alami daripada terlambat.
- Dialog 2+ karakter: HANYA karakter yang sedang berbicara yang mulutnya bergerak; karakter lain mulutnya tertutup/netral — mulut menunjukkan siapa yang sedang bicara.
- Bentuk mulut ekspresi (mis. O terkejut, senyum melengkung) harus KONSISTEN dengan bentuk mulut saat bicara — mulut tidak boleh loncat dari O terkejut ke bentuk kata tanpa transisi 1–2 frame.
- Cek visual: render 1 detik still/frame saat karakter mengucap vokal keras (A) dan saat jeda — pastikan mulut benar-benar terbuka lebar di vokal dan benar-benar tertutup di jeda.

## Lip-sync checklist (in addition to the earlier checklists)
1. Bukaan mulut dari RMS audio + smoothing 0,25, bukan dari tebakan per beat.
2. Noise gate 0,05 — mulut tertutup penuh saat jeda.
3. Bentuk mulut ditahan 2–4 frame; gerak 1 frame lebih awal dari suara.
4. M/B/P selalu tertutup tepat saat bunyi dimulai.
5. Dialog: hanya pembicara yang mulutnya bergerak.
6. Cek visual vokal keras (A) vs jeda sebelum render penuh.

# Teks visual / tipografi di video 9:16 (v2.2.12, addition)

Prinsip Ade: teks harus di dalam papan dan muncul hanya saat narasi menyebutnya.

## Aturan
- **Ukuran font (basis lebar 1080px):** teks utama/hook 90–120px (8–11% lebar layar); caption/subtitle 60–72px (5,5–7% lebar) — jangan pernah di bawah 54px; label kecil/credit 42–48px, maksimal 1 jenis saja per video. Maksimal 2–3 tingkat hierarki per video; 1 baris pendek lebih baik daripada 2 baris panjang; panjang baris maksimal ±38 karakter; tebal (bold 700–900), sans-serif.
- **Posisi & safe area (tinggi 1920px):** zona aman teks y = 300–1400px. Hindari 0–250px atas (status bar/notch) dan 1500–1920px bawah (caption, username, CTA aplikasi). Hindari 780–1080px kanan (tombol like/share/follow); margin kiri-kanan minimal 108px (10%). Kunci posisi teks di satu titik (mis. center-y 55%) agar tidak "lompat" antar shot.
- **Jumlah kata per layar:** maksimal 6 kata per blok; ideal 3–4 kata. Satu blok teks = satu layar; total maksimal 2 blok (judul + subjudul). Caption mengikuti kalimat audio, bukan paragraf: pecah tiap 3–5 kata. Kalau butuh >8 kata, itu narasi — pindahkan ke voice-over, bukan ke layar.
- **Timing muncul/hilang (sinkron narasi):** masuk 100–150 ms SEBELUM kata diucapkan; keluar 150–250 ms setelah kalimat selesai. Durasi tampil minimum 1,0 detik (3 kata) — di bawah itu mata tidak sempat baca; maksimum 2,5 detik per blok; teks statis >3 detik terasa mati. Highlight per kata (karaoke) sinkron audio; ganti blok tidak lebih cepat dari 2x per detik. Animasi masuk 120–200 ms (fade/slide 20px), tanpa bounce berlebihan.
- **Kontras & keterbacaan:** rasio kontras minimum 4,5:1, target 7:1. Putih #FFFFFF + outline hitam 3–4px, atau shadow 0 4px 16px rgba(0,0,0,0.6). Di atas footage ramai: scrim hitam 35–50% atau blur panel di belakang teks. Jangan letakkan teks di atas wajah, tangan, atau area detail tinggi.
- **Satu ide per blok teks:** satu blok = satu ide. Maksimal 1 headline + 1 subline; jangan pernah 3 blok sekaligus.
- **Kesalahan yang dilarang:** (1) terlalu banyak teks di layar; (2) teks terlalu kecil (<54px); (3) teks di 400px bawah tertutup UI aplikasi; (4) teks tanpa latar di atas footage ramai; (5) teks diam terlalu lama (>3 detik); (6) terlalu banyak font/warna; (7) posisi teks berpindah-pindah antar shot; (8) teks menutupi wajah; (9) kalimat panjang HURUF BESAR semua.
- **Tanpa CTA follow/subscribe di teks layar** — penutup di layar mengikuti pola baku Ade (pertanyaan ke penonton), bukan ajakan follow.

## Tipografi checklist (in addition to the earlier checklists)
1. Font terkecil di video ≥54px (basis 1080px).
2. Semua teks di zona aman y 300–1400, margin kiri-kanan ≥108px, posisi dikunci di satu titik.
3. Maks 6 kata per blok, 1 blok = 1 ide, maks 2 blok di layar.
4. Teks masuk 100–150 ms sebelum kata diucapkan, tampil 1,0–2,5 detik.
5. Kontras ≥4,5:1; teks tidak pernah menutupi wajah/tangan.
6. Teks muncul hanya saat narasi menyebutnya.

# Warna & palet di video 9:16 (v2.2.12, addition)

- **Maks 5 warna per palet** (3–4 warna dasar + 1 aksen). Lebih dari itu → penonton bingung. Pilih skema "Primary + Accent": 2–3 warna mewakili tema/brand, 1 warna aksen kontras tinggi.
- **Warna aksen = penanda hal penting.** Pakai HANYA untuk poin penting, tombol, atau highlight karakter. Aksen harus kontras ≥4,5:1 terhadap latar (standar WCAG). Contoh: siang #FF6F61 (merah coral), malam #FFD700 (kuning emas).
- **Kontras karakter vs latar ≥4,5:1.** Cara cepat: karakter gelap (#2C3E50) di atas latar terang (#ECF0F1), atau sebaliknya di malam hari. Kalau warna karakter dan latar mirip, tambah stroke tebal 3–5px pada karakter.
- **Siang vs malam = ganti palet, bukan cuma tambah putih/hitam** (sejalan dengan prinsip Ade: putih = siang, hitam = malam — tapi wujudnya palet yang beda, bukan sekadar terang-gelap):
  - **Palet siang:** latar #E0F7FA (biru muda), karakter #2C3E50 (biru tua), aksen #FF6F61, detail #FFFFFF, bayangan #B0BEC5.
  - **Palet malam:** latar #1B263B (biru gelap), karakter #F5F5F5 (putih pucat), aksen #FFD700, detail #FFFFFF, bayangan #37474F. Tambah glow lembut pada aksen malam (kesan lampu).
  - **Catatan Ade (konten agama):** untuk konten agama tetap aturan hitam-putih — putih = siang, hitam = malam. Palet malam biru gelap di atas untuk konten umum, bukan konten agama.
- **Konsistensi antar episode:** buat style guide (palet hex + RGB, stroke/fill karakter, aksen, aturan kontras) dan pakai palet yang sama tiap episode; logo/brand mark selalu warna tetap. Video pakai RGB/hex saja — CMYK tidak relevan untuk video, jangan dimasukkan ke style guide.
- **5 kesalahan warna umum:** 1. terlalu banyak warna (>5); 2. kontras rendah — teks/karakter tak terbaca; 3. aksen tidak konsisten — poin penting hilang; 4. latar siang terlalu gelap — konten terasa "gelap" dan sulit dipahami; 5. warna "pop" yang tidak terkait materi — mengalihkan perhatian.
- **Uji di HP target** sebelum render penuh — warna di layar komputer bisa beda dari layar HP penonton.

## Palet checklist (in addition to the earlier checklists)
1. Palet maks 5 warna, aksen hanya untuk hal penting.
2. Kontras karakter vs latar dan teks vs latar ≥4,5:1.
3. Siang dan malam memakai palet yang berbeda (bukan sekadar terang-gelap).
4. Palet sama dipakai konsisten antar episode (style guide).
5. Konten agama: hitam-putih saja.

# Pacing & ritme video 9:16 (v2.2.12, addition)

- **Durasi shot 1,5–3 detik, jangan biarkan visual diam >3 detik.** Ganti visual tiap kali narasi menyebut kata kunci baru atau tiap pergantian kalimat — jump cut, zoom in/out tipis, atau ganti stok rekaman. Rekonsiliasi dengan aturan lama (satu shot 4–6 detik): yang 4–6 detik itu satu segmen/ide; di dalamnya ada 2–3 pergantian visual 1,5–3 detik. Jadi: ide berganti tiap 4–6 detik, visual berganti tiap 1,5–3 detik.
- **Jeda mikro 0,2–0,4 detik** di sela kalimat — supaya narasi tidak terdengar seperti robot tapi tetap padat.
- **Jeda dramatis 0,8–1 detik** tepat setelah pertanyaan retoris atau sebelum poin inti terungkap — memberi waktu otak penonton mencerna info penting.
- **Ritme berubah tiga fase:** hook (0–5 detik) SANGAT CEPAT — kalimat pendek, potongan visual 0,5–1 detik; isi (6 detik–akhir) STABIL & MENGALIR — sedikit melambat dari hook supaya info terserap, beri ruang visual pendukung (grafik/teks) muncul; penutup (5 detik terakhir) PUNCHY — kecepatan bicara naik sedikit untuk pertanyaan penutup agar penonton tidak keburu scroll.
- **Zona bahaya detik 10–20:** wajib ganti elemen visual — kalau sebelumnya hanya karakter bicara, di detik ini munculkan B-roll/animasi teks besar. Variasi intonasi (pattern interrupt): ubah nada dari menjelaskan menjadi bertanya, atau selipkan fakta mengejutkan.
- **3 kesalahan pacing paling umum:** 1. Dead air — jeda sunyi >1 detik tanpa suara/musik (penonton merasa video rusak/selesai); 2. Talking head monoton — satu angle kamera yang sama >5 detik tanpa zoom/teks; 3. Intro terlalu lama — penonton kabur sebelum isi mulai.
- **Video 30 detik: 5–7 shot, masing-masing 4–6 detik. Video 60 detik: 10–12 shot, ~5 detik tiap shot.** Jangan ada long-take >8 detik — kalau ada, bagi jadi dua shot.

## Pacing checklist (in addition to the earlier checklists)
1. Visual berganti tiap 1,5–3 detik; tidak ada visual diam >3 detik.
2. Jeda mikro 0,2–0,4 detik antar kalimat; jeda dramatis 0,8–1 detik sebelum poin inti.
3. Hook 0–5 detik sangat cepat; penutup 5 detik terakhir punchy.
4. Detik 10–20 wajib ada pergantian elemen visual (B-roll/teks besar).
5. Tanpa dead air >1 detik; tanpa talking head monoton >5 detik; tanpa long-take >8 detik.

# Desain suara & suara karakter berbeda (v2.2.12, addition)

Prinsip Ade 1 Des 18:44 WIB: suara 2 karakter dialog harus BENAR-BENAR berbeda, bukan cuma beda pitch dari suara yang sama. Demo Dialog 1 Des membuktikan pitch 110 vs 88 dari suara yang sama TIDAK terdengar beda.

## Suara karakter benar-benar berbeda — bedakan 4 parameter sekaligus, bukan satu
- **Timbre (warna suara):** bedakan lewat EQ — karakter A lebih "berat" (bass +3 dB di ~60 Hz, treble −2 dB), karakter B lebih "terang" (bass −3 dB, treble +2 dB di ~8 kHz). Beda timbre lebih penting daripada beda pitch.
- **Nada dasar:** beda minimal ~30–40 Hz antar karakter (mis. A ~220 Hz, B ~180 Hz) — idealnya beda register/oktaf, bukan geser tipis.
- **Tempo bicara:** beda nyata — karakter cepat ~170 kata/menit (energik), karakter pelan ~130 kata/menit (tenang). Selisih ~30–40 kata/menit baru terasa. (Tempo bicara diukur kata/menit, bukan BPM — BPM itu tempo musik.)
- **Jeda & artikulasi:** karakter A jeda antar kata ~0,15 dtk, artikulasi tajam; karakter B jeda ~0,25 dtk, artikulasi halus. Gaya bicara (cepat-tegas vs pelan-lembut) adalah penanda karakter yang paling mudah dikenali penonton.
- Praktik di Studio Naskah: tiap pembicara punya suara ElevenLabs/Oyen SENDIRI yang benar-benar berbeda (bukan satu suara di-pitch-shift) — pilih suara dengan timbre + tempo + nada dasar yang berbeda, lalu simpan profil suara itu bersama naskah.

## Level volume relatif (narasi = referensi 0 dB)
- Narasi: paling depan, peak sekitar −6 dBFS.
- Musik latar: 18–20 dB DI BAWAH narasi (~10% amplitudo) — cukup terdengar, tidak pernah menutupi kata. (Aturan lama "musik/SFX di 50% level suara narasi" tetap berlaku sebagai batas atas kasar; patokan 18–20 dB di bawah narasi adalah penajaman v2.2.12 untuk musik latar.)
- SFX: ~6 dB di bawah narasi (~50% amplitudo), tapi SINGKAT (0,1–0,2 detik) sehingga tidak menutupi kalimat.
- Cek akhir di speaker HP dengan volume 50%: kalau satu kata narasi hilang, musiknya terlalu keras.

## SFX wajib & timing (video 30 detik)
- **Whoosh** 0,15 dtk di tiap transisi shot (detik 0, 10, 20, 30) — menandai pergantian adegan.
- **Klik/pop kecil** 0,1 dtk tepat saat aksi di layar (mis. tombol ditekan, benda jatuh).
- **Pop** 0,2 dtk tepat saat kata penekanan diucapkan (mis. "WOW!") — SFX jatuh DI kata itu, bukan sebelum/sesudahnya.
- **Ding** 0,15 dtk di akhir (detik 30) — menutup video.
- Seperti lip-sync: SFX yang muncul 1 frame (33 ms) lebih awal dari aksi terasa lebih alami daripada terlambat.

## Hening — sunyi yang disengaja
- Jeda sunyi 0,5–1,0 detik antar kalimat penting atau sebelum efek akhir — memberi otak penonton waktu mencerna, dan membuat kata berikutnya terasa lebih besar.
- Maksimal sunyi total ~1 detik (sejalan dengan aturan pacing: dead air >1 detik terasa video rusak). Jeda dramatis 0,8–1 detik dari pelajaran pacing boleh memakai musik SANGAT pelan di belakangnya, bukan sunyi total.
- Pakai hening untuk menekankan "wow" atau momen "tiba-tiba" — kontras sunyi → suara keras lebih kuat daripada musik terus-menerus.

## Desain suara checklist (in addition to the earlier checklists)
1. Tiap karakter dialog punya profil suara sendiri: timbre + nada dasar (beda ≥30–40 Hz) + tempo (beda ~30–40 kata/menit) + jeda/artikulasi — bukan satu suara di-pitch-shift.
2. Musik 18–20 dB di bawah narasi; SFX ~6 dB di bawah narasi dan singkat (0,1–0,2 dtk).
3. SFX (whoosh/klik/pop/ding) jatuh tepat di transisi/aksi/kata penekanan, 1 frame lebih awal bila ragu.
4. Hening disengaja 0,5–1,0 detik sebelum momen penting; total sunyi maks ~1 detik.
5. Cek akhir di speaker HP volume 50% — tidak ada kata narasi yang hilang.

# Motion graphic 4 jenis di video 9:16 (v2.2.12, addition)

Melengkapi aturan v2.2.11 (minimal 3 jenis motion graphic di Kartun 3D) — di v2.2.12 keempat jenis ini WAJIB dipakai sesuai momennya di SEMUA format, bukan hanya Kartun 3D.

- **Teks kinetik** — saat menyampaikan info kunci/definisi/poin penting; 2–4 detik per kalimat; muncul tepat saat narasi menyebutkannya, animasi masuk/keluar halus.
- **Count-up angka** — saat menampilkan data/statistik/proses bertahap; 3–5 detik; dimulai saat narasi menyebut angkanya, berhenti saat angka selesai. Count-up 3–5 detik pas di dalam satu shot 4–6 detik.
- **Callout/spotlight** — menyoroti bagian penting pada visual (diagram, lokasi, objek); 2–3 detik per sorotan; muncul saat narasi mengarahkan perhatian ke elemen itu.
- **Ikon animasi** — ilustrasi konsep abstrak/langkah proses; 1–3 detik per ikon; muncul sebelum/bersamaan narasi menjelaskan ikon itu.

## Timing yang enak dilihat
- Animasi masuk/keluar 0,5–1 detik; jeda antar elemen 0,5 detik (jangan terburu-buru).
- Rasio: 1 elemen motion graphic per 5–10 detik narasi — motion graphic adalah satu lapisan, bukan satu-satunya pergantian visual (pacing: visual tetap ganti tiap 1,5–3 detik).
- **Motion graphic membuktikan angka, bukan hiasan** (pelajaran Eps 40): timer benar-benar menghitung mundur, kalender benar-benar bergerak 1 → 8 → 30, stempel muncul tepat saat narasi membantah. Motion graphic dekoratif tanpa fungsi = FAIL.

## 5 kesalahan umum
1. Overcrowding — terlalu banyak elemen sekaligus, ruang terasa penuh.
2. Durasi tidak sinkron — animasi terlalu cepat/lambat dari narasi, penonton bingung.
3. Font tidak terbaca — font kecil/rumit di layar kecil (sejalan dengan aturan tipografi: font min 54px).
4. Animasi berlebihan — efek yang tidak perlu mengalihkan fokus dari konten.
5. Lupa format vertikal — elemen terpotong di batas layar atas/bawah.

## Motion graphic 4 jenis checklist (in addition to the earlier checklists)
1. Tiap beat punya motion graphic yang sinkron dengan kata narasi (teks kinetik / count-up / callout / ikon).
2. 1 elemen per 5–10 detik narasi; animasi masuk/keluar 0,5–1 detik; jeda antar elemen 0,5 detik.
3. Motion graphic membuktikan angka/fakta (count-up, timer, kalender bergerak) — bukan hiasan.
4. Tanpa overcrowding dan tanpa animasi berlebihan; elemen tidak terpotong batas layar.

# Pola Eps 40 "Penabung vs Pembelanja" — benchmark Ade (v2.2.12, addition)

Eps 40 (59,8 dtk, 1080×1920, 30 fps) adalah benchmark video Ade — dianalisis 2 Des 2026 dari file video aslinya. Kualitasnya datang dari aset yang dipakai ulang, bukan dari menggambar ulang tiap frame.

## Yang ditiru
- **Struktur cerita — visual baru tiap 2–4 detik:** hook (0–4 dtk) → twist → mitos → reveal → perbandingan → eksperimen → payoff → twist 2 → insight → aplikasi → kesimpulan. Aturan: tidak ada satu pun ide yang hanya diceritakan lewat suara. Setiap beat punya gambarnya sendiri.
- **Pustaka karakter & scene yang dipakai ulang (rig/template), bukan membangun tiap shot dari nol:** karakter 2D flat yang konsisten (penabung selalu hijau + celengan babi pink; pembelanja selalu oranye + tas permen). Wajah hidup: mata tertutup saat senang, pipi merona, mulut berubah bentuk. Penonton tahu siapa yang bicara tanpa label. Scene template (ruang tamu yang sama dipakai ulang dengan variasi).
- **Latar 3 lapis, tidak pernah kosong:** meja di depan, karakter di tengah, sofa + jendela + lampu di belakang. (Lihat juga bagian Kedalaman & lapisan latar di bawah.)
- **Kode warna disiplin:** hijau = penabung, oranye = pembelanja, navy = judul, kuning = kata kunci. Split abu-abu vs warna = sekarang vs masa depan.
- **Sistem teks yang tempatnya tetap:** chip kecil (SEKARANG, BESAR NANTI, TUNGGU DEMI HADIAH, LANGSUNG MAKAN) + karaoke SATU KATA di tengah bawah, sinkron kata per kata, kuning dengan outline merah. Teks tidak pernah menabrak wajah. **Rekonsiliasi v2.2.12:** lapisan "kartu judul navy 2 baris di atas" dari Eps 40 TIDAK dipakai lagi — judul dihilangkan SEKALIAN dari dalam video (aturan Ade 2 Des 2026). Yang dipertahankan: chip + karaoke satu kata sinkron.
- **Motion graphic membuktikan angka, bukan hiasan:** timer benar-benar menghitung mundur, kalender benar-benar bergerak 1 → 8 → 30, stempel muncul tepat saat narasi membantah.
- **Prinsip "tunjukkan barangnya" penuh:** permen SELALU terlihat — di piring, di tas, di celengan.
- **Split perbandingan: abu-abu vs warna / fokus penuh,** bukan dua scene setengah-setengah yang kosong. Kamera DIAM saat split-screen; fokus penuh satu sisi saat membahasnya, split-screen hanya saat membandingkan.

## Gap jujur vs video Oyen (yang ditutup v2.2.12)
1. Gaya: Oyen render 3D blok, karakter kaku, wajah datar → wajah hidup + ekspresi (bagian Ekspresi di bawah).
2. Latar: Oyen sepi (dinding/lantai kosong) → latar wajib 3 lapis.
3. Teks: Oyen sering menabrak atau terpotong → sistem teks tempat tetap + zona aman.
4. Motion graphic: Oyen dekoratif → motion graphic membuktikan angka.
5. Pacing: shot Oyen diam terlalu lama → visual baru tiap 2–4 detik.
6. Split: Oyen v1 lantai kosong, karakter kecil → split abu-abu vs warna, fokus penuh.

## Alat untuk mendekati kualitas ini (dicek + diverifikasi 2 Des 2026)
- **Synfig Studio 1.5.1 + synfig CLI 1.5.1 — DIINSTAL dari repo resmi Ubuntu (universe), open source, gratis. TERVERIFIKASI JALAN:** `synfig --version` → 1.5.1; tes render file .sif (lingkaran kuning 540×960) selesai 0,35 detik, warna benar. File .sif = XML, jadi bisa dibuat dari kode dan dirender frame lewat CLI — cocok dengan cara kerja skill ini. Punya tulang (bones) + tweening + layer — alur kerja rig + template yang sama seperti video benchmark. **Jalur utama.**
- **Blender Grease Pencil (Blender 4.0.2, sudah terpasang)** — scripting TERBUKTI (objek + stroke dibuat via bpy, render Workbench 2,4 detik/frame, geometri benar). Catatan jujur: warna material belum tampil benar di render headless (Workbench: garis hitam tipis; EEVEE/Cycles headless: frame hitam — EGL tidak terinisialisasi di VM ini). Masih perlu dipelajari setting rendernya. Opsi cadangan — menyatu dengan skill Blender yang sudah ada.
- **Alat lain yang dicek 2 Des 2026 (setelah `apt-get update` penuh): TIDAK ADA yang bisa dipasang lewat apt di komputer ini** — Krita, Pencil2D, TupiTube, Enve, Glaxnimate, Inkscape, GIMP semuanya tanpa kandidat. OpenToonz tidak punya binary Linux resmi; AppImage Morevna-nya versi lama (1.4.0, 2020) dan tetap butuh GUI. Alat berbayar (Spine, Toon Boom, Moho) tidak dipakai — Ade maunya gratis. Alat web (Rive, Wick Editor) tidak terpasang lokal dan tidak bisa digerakkan headless.
- Catatan jujur: alat tidak membuat video bagus dengan sendirinya. Yang membuat Eps 40 bagus adalah pustaka karakter/scene yang dipakai ulang + disiplin teks + pacing. Alat di atas hanya memberi cara untuk membangun pustaka itu.

## Pola Eps 40 checklist (in addition to the earlier checklists)
1. Tiap beat (2–4 dtk) punya gambarnya sendiri — tidak ada ide yang hanya diceritakan suara.
2. Karakter & scene dari pustaka reuse (rig/template), konsisten antar shot.
3. Latar 3 lapis (depan/tengah/belakang), tidak pernah kosong.
4. Kode warna disiplin per peran; teks chip + karaoke satu kata sinkron, tempat tetap.
5. Motion graphic membuktikan angka/fakta, bukan hiasan.
6. Split perbandingan: abu-abu vs warna, fokus penuh, kamera diam.

# Sudut kamera di video 9:16 (v2.2.12, addition)

Sudut mengubah makna/emosi shot yang sama. Tiap shot punya sudut yang disengaja.

- **Eye-level (sejajar mata):** netral, jujur, koneksi setara. Pakai untuk sapaan pembuka, penjelasan langsung, dan penutup — karakter "bicara" ke penonton. Ini sudut default.
- **Low angle (dari bawah, melihat ke atas):** subjek terlihat kuat, besar, berwibawa. Pakai untuk menampilkan hal megah/menakjubkan (matahari, angka raksasa, tokoh penting).
- **High angle (dari atas, melihat ke bawah):** subjek terlihat kecil, bingung, butuh bantuan. Pakai untuk karakter yang sedang bingung/salah, atau untuk MENUNJUKKAN BENDA dari atas — sejalan dengan prinsip Ade: menjelaskan kopi → tampilkan bubuk/gelas kopi dari atas.
- **Bird's-eye (tegak lurus dari atas):** perspektif peta/gambaran luas, objektif. Pakai untuk denah, tata surya, posisi partikel, peta lokasi.
- **Worm's-eye (dari tanah tegak lurus ke atas):** sangat dramatis, skala masif/tak terhingga. Pakai untuk gedung tinggi, pohon raksasa, sesuatu yang membuat karakter takjub.
- **Dutch angle (kamera dimiringkan):** ketegangan, disorientasi, ada yang salah/aneh. Pakai untuk karakter salah jawab, eksperimen gagal, momen bingung/lucu. Roll 3–5° untuk momen lucu adalah Dutch angle versi ringan.
- **Over-the-shoulder (dari belakang bahu karakter):** kedalaman + rasa terlibat dalam percakapan. Pakai untuk guru menjelaskan papan tulis dari sudut pandang murid, atau karakter melihat sesuatu (teleskop, buku).

## Derajat kemiringan
- Low/high angle wajar: 15–30 derajat — efek psikologis terasa tanpa mendistorsi bentuk karakter berlebihan.
- Ekstrem (>45 derajat atau vertikal penuh) mengganggu bila dipakai lama di video edukasi: penonton pusing, fokus pindah dari materi.
- Dutch angle ringan 3–5° untuk momen lucu; makin miring makin terasa "ada yang salah" — jangan dipakai untuk penjelasan normal.

## Sudut kamera di format vertikal 9:16
- Worm's-eye dan bird's-eye justru DIDUKUNG layar vertikal — sumbu tinggi/kedalaman menonjol di 9:16.
- Hindari Dutch angle ekstrem di vertikal: layar sudah sempit, kemiringan besar menyisakan ruang kosong (dead space) di sudut layar dan memotong bagian penting karakter.
- Low angle di vertikal rawan memotong headroom — kepala karakter terpotong tepi atas (melanggar aturan headroom ~30%).

## Aturan pakai
- "Ganti sudut" artinya ganti ANTAR shot — di dalam satu shot kamera boleh diam (hold), apalagi saat perbandingan split-screen atau menjelaskan konsep kompleks.
- Ganti sudut tiap shot mendukung aturan pacing (visual berganti tiap 1,5–3 detik) dan mencegah talking head monoton >5 detik.
- Sudut dan ekspresi harus searah: low angle memperkuat marah/percaya diri, high angle memperkuat sedih/bingung — jangan low angle untuk karakter sedih.
- Untuk stickman 2D datar, efek sudut disimulasikan lewat gambar, bukan kamera sungguhan. Catatan 3D: low angle terlalu rendah pada stickman di dunia 3D bisa membuat kaki menutupi wajah sendiri (distorsi perspektif).

## 5 kesalahan umum
1. Low angle terlalu rendah: distorsi perspektif membuat kaki menutupi wajah sendiri (dunia 3D).
2. Eye-level tidak konsisten: tinggi kamera berganti-ganti tanpa alasan, penonton merasa tidak stabil.
3. Mengabaikan headroom: low angle vertikal memotong kepala di tepi atas layar.
4. Terlalu banyak Dutch angle: video edukasi terasa seperti horor/aksi, bukan informatif.
5. Sudut statis terlalu lama: satu sudut yang sama selama 30 detik membuat video vertikal membosankan dan cepat di-swipe.

## Sudut kamera checklist (in addition to the earlier checklists)
1. Tiap shot punya sudut yang disengaja (eye-level default untuk sapaan/penutup).
2. Low/high angle 15–30°; Dutch ringan 3–5° hanya untuk momen lucu/bingung.
3. High/bird's-eye dipakai untuk menunjukkan benda dari atas (prinsip Ade).
4. Ganti sudut antar shot; kamera diam di dalam shot perbandingan/konsep kompleks.
5. Headroom terjaga — kepala tidak terpotong tepi atas.

# Pergerakan kamera di video 9:16 (v2.2.12, addition)

Bukan dari arah mana kamera melihat, tapi BAGAIMANA kamera bergerak selama shot berjalan.

## 8 gerakan kamera — kapan pakai, berapa lama
- **Push-in (mendekat):** menekankan objek/penjelasan penting — "inilah intinya". Durasi 2–4 detik. Cocok di momen "Kenapa?" dan sebelum poin inti.
- **Pull-out (menjauh):** menunjukkan konteks luas setelah detail. Durasi 2–4 detik. Cocok di akhir segmen atau sebelum transisi ke topik baru.
- **Pan (geser kiri-kanan):** mengikuti gerakan horizontal atau membuka pemandangan lebar (langit, deretan partikel). Durasi 3–6 detik.
- **Tilt (dongak/tunduk, geser atas-bawah):** menunjukkan hal vertikal — langit di atas, akar di bawah tanah. Durasi 3–6 detik.
- **Tracking (mengikuti subjek bergerak):** kamera mengikuti karakter/benda yang berjalan/bergerak. Durasi 4–8 detik (satu segmen penuh).
- **Dolly (maju-mundur di lantai):** bergerak mendekat/menjauh sambil menjaga sudut pandang — beda dengan push-in: dolly mengubah perspektif (latar bergerak), push-in hanya memperbesar. Durasi 4–8 detik.
- **Crane (naik-turun tinggi):** perpindahan vertikal besar, dramatis — dari tanah ke langit atau sebaliknya. Durasi 4–8 detik, pakai hemat (1× per video cukup).
- **Handheld (goyang halus):** nuansa spontan/nyata, close-up aksi cepat. Durasi 2–5 detik, goyangan SANGAT halus — bukan gempa. Di dunia stickman/HTML, goyangan harus sangat halus atau dihindari; prinsip Ade: gerakan mulus, tidak ada yang bergoyang liar.

## Kecepatan gerakan (ukuran untuk kamera virtual, bukan meter)
- Push-in/pull-out: zoom 1,00 → 1,10–1,15 selama 2–4 detik (≈ 3–7% per detik) — lebih dari itu terasa menyerbu layar.
- Pan/tilt: geser ±10–20% lebar frame selama 3–6 detik — subjek tetap di dalam zona aman (margin 10–15%).
- Tracking/dolly/crane: kecepatan konstan selama segmen, tanpa percepatan mendadak.
- Semua gerakan pakai ease-in-out: mulai pelan, tengah stabil, berhenti pelan — jangan mulai/berhenti mendadak (terasa "jerky"). Kamera virtual di-keyframe, tidak butuh tripod/gimbal/dolly sungguhan; yang setara adalah ease-in-out pada keyframe.

## Kapan kamera HARUS diam (hold)
- Saat kalimat penting diucapkan ("Langit biru karena…") — 3–5 detik diam supaya penonton fokus ke kata, bukan ke gerakan.
- Saat menampilkan grafik/animasi/motion graphic — 4–6 detik; gerakan kamera + animasi bergerak bersamaan = penonton tidak tahu harus melihat yang mana.
- Saat perbandingan split-screen — kamera diam total.
- Saat menjelaskan konsep kompleks — diam lebih baik daripada gerakan yang membingungkan.
- Saat penutup: pertanyaan ke penonton + "Tulis di kolom komentar!" — kamera diam, karakter eye-level.

## 5 kesalahan umum
1. Gerakan terlalu cepat — mata penonton tidak sempat mengikuti; zoom >15% dalam 2 detik terasa menyerbu.
2. Gerakan tidak sinkron dengan narasi — kamera bergerak saat narasi diam, atau diam saat narasi menyebut hal baru (melanggar "gerakan mengikuti teks audio").
3. Terlalu banyak gerakan dalam satu segmen — push-in + pan + tilt sekaligus dalam 4 detik = berantakan; SATU gerakan per segmen.
4. Subjek keluar dari zona aman — pan/tilt terlalu jauh sampai karakter/teks terpotong tepi layar.
5. Gerakan tanpa easing — mulai/berhenti mendadak (linear) terasa kasar seperti robot; selalu ease-in-out.

## Aturan sinkronisasi
- Gerakan dimulai TEPAT saat narasi menyebut hal yang dituju (prinsip "gerakan mengikuti teks audio", skill v2.2.11) — push-in mulai saat kata "Kenapa?" diucapkan, tilt mulai saat narasi menyebut "langit".
- Motion graphic dan gerakan kamera jangan bersamaan di momen yang sama — kamera diam saat motion graphic tampil.
- Ganti sudut ANTAR shot + satu gerakan PER shot = tiap shot punya identitas sendiri: sudut + gerakan yang disengaja.

## Pergerakan kamera checklist (in addition to the earlier checklists)
1. Satu gerakan kamera per segmen (push-in/pull-out 2–4 dtk, pan/tilt 3–6 dtk, tracking/dolly/crane satu segmen penuh).
2. Zoom maks 1,15× dengan ease-in-out; tanpa gerakan mendadak.
3. Kamera DIAM saat kalimat penting, grafik/animasi, split-screen, konsep kompleks, dan penutup.
4. Gerakan mulai tepat saat narasi menyebut hal yang dituju.
5. Subjek tidak pernah keluar dari zona aman selama gerakan.

# Transisi antar shot di video 9:16 (v2.2.12, addition)

Bukan shot-nya, bukan gerakan di dalam shot, tapi CARA pindah dari satu shot ke shot berikutnya.

## 7 jenis transisi — kapan pakai
- **Cut (potong langsung):** default. Alur cepat, aksi berulang, dialog penting, atau saat transisi tidak boleh menarik perhatian. Paling natural, tidak mengganggu ritme.
- **Dissolve / fade:** perubahan suasana, waktu, atau lokasi yang lembut — "beberapa saat kemudian", pindah rumah → luar. Kesan lembut, cocok untuk narasi.
- **Wipe:** perbandingan atau pergeseran tema ("sebelum–sesudah") — satu gambar menyapu gambar lain. Pakai hemat; mudah terasa seperti efek PowerPoint.
- **Match cut:** kontinuitas visual lewat bentuk/warna yang sama di dua shot (matahari bulat → kelereng biru bulat). Halus dan kreatif — transisi "pintar" yang penonton rasakan tanpa sadar.
- **Whip pan:** menyambung aksi cepat — kamera menyapu cepat ke arah gerakan lalu mendarat di shot berikutnya. Menambah energi; butuh motion blur yang cocok di kedua sisi.
- **Zoom transition:** menyorot detail atau memperbesar fokus (mendekat ke satu titik lalu "masuk" ke shot berikutnya). Dramatis — maks 1× per video.
- **Morph:** satu objek berubah menjadi objek lain (tetes air → bola dunia). Efek berat, butuh render ekstra — hanya bila kedua bentuk memang berhubungan.

## Durasi ideal tiap transisi (@30 fps)
- Cut: 0 detik (0 frame) — instan.
- Match cut: 0,2 detik (6 frame).
- Whip pan: 0,25 detik (7–8 frame).
- Dissolve/fade: 0,3–0,5 detik (9–15 frame) — 0,3 detik untuk pindah lokasi cepat, 0,5 detik untuk lompatan waktu/suasana.
- Zoom transition: 0,35 detik (10–11 frame).
- Wipe: 0,4 detik (12 frame).
- Morph: 0,5 detik (15 frame).
- Fade out penutup: 0,3 detik.

## Aturan: kapan HARUS cut polos, kapan boleh beranimasi
- HARUS cut polos: (1) dialog/kalimat penting sedang berjalan — transisi beranimasi mencuri perhatian dari kata; (2) alur cepat / ritme hook 0–5 detik — cut menjaga kecepatan; (3) masuk/keluar split-screen perbandingan — kamera dan transisi diam total; (4) transisi tidak membawa makna apa-apa — kalau hanya "biar keren", pakai cut.
- BOLEH beranimasi: (1) ada perubahan waktu/ruang yang perlu dirasakan penonton (dissolve); (2) ada kesamaan bentuk yang bisa disambung (match cut); (3) ada energi/gerakan cepat yang perlu dilanjutkan (whip pan); (4) satu momen istimewa per video yang pantas ditonjolkan (zoom atau morph — pilih SATU, bukan dua-duanya).
- Aturan jumlah: maks 2–3 transisi beranimasi per video 30 detik (1 per ±10 detik); sisanya cut. Durasi transisi ikut terhitung dalam total 30 detik. Zoom/morph maks 1× per video, tidak pernah berurutan; morph hanya bila bentuknya memang berhubungan.

## 5 kesalahan umum
1. Transisi terlalu lama — dissolve 1 detik di video 30 detik terasa seperti video melambat; transisi harus lebih pendek dari shot yang disambungnya.
2. Terlalu banyak animasi — 5 transisi beranimasi dalam 30 detik mengalihkan perhatian dari cerita.
3. Audio tidak sinkron — suara shot baru masuk sebelum/sesudah gambarnya; transisi visual dan pergantian suara harus di frame yang sama.
4. Transisi tidak konsisten — dissolve di satu tempat, wipe di tempat lain, tanpa pola; penonton merasa videonya "tidak teratur".
5. Memakai transisi sebagai penambal — cut yang lemah (dua shot tidak nyambung) ditutup dengan dissolve/wipe; yang benar: perbaiki urutan shot-nya, bukan efeknya.

## Rekonsiliasi dengan aturan lain
- Transisi terjadi ANTAR segmen (4–6 dtk), bukan di dalam segmen — di dalam segmen, visual tetap berganti tiap 1,5–3 dtk (pacing); transisi bukan pengganti pergantian visual.
- Transisi beranimasi bukan gerakan kamera: whip pan adalah transisi (pindah shot), sedangkan pan adalah gerakan di dalam shot — jangan pakai keduanya di momen yang sama.
- Match cut dan motion graphic sama-sama "menunjukkan" — tapi jangan bersamaan: kamera diam saat motion graphic tampil, match cut terjadi di batas shot, bukan di tengah animasi.
- Teks visual masuk 100–150 ms sebelum kata diucapkan — transisi visual dan masuknya teks harus di frame yang sama dengan pergantian suara, kalau tidak terasa "tidak sinkron".
- Dissolve untuk pindah lokasi = perpindahan suasana, sejalan dengan aturan warna: siang vs malam = ganti palet, dan dissolve adalah cara paling halus untuk "mengantar" pergantian palet itu.

## Transisi checklist (in addition to the earlier checklists)
1. Cut adalah transisi default.
2. Transisi beranimasi maks 2–3 per video 30 detik (dissolve 0,3–0,5 dtk, match cut 0,2 dtk, whip pan 0,25 dtk).
3. Zoom/morph maks 1× per video, tidak pernah berurutan; morph hanya bila bentuk berhubungan.
4. HARUS cut saat dialog penting, ritme hook, dan split-screen.
5. Audio dan gambar berganti di frame yang sama.

# Ukuran shot di video 9:16 (v2.2.12, addition)

## Daftar ukuran shot — dari paling dekat ke paling jauh, dan kapan dipakai
- **Extreme close-up (sangat dekat):** hanya mata atau satu detail kecil benda — hook yang menekankan emosi, atau menunjukkan detail tersulit (mis. partikel udara).
- **Close-up (dekat):** kepala sampai leher — ekspresi wajah, karakter berbicara serius, momen emosional, penutup (tatap kamera + pertanyaan).
- **Medium close-up (setengah badan atas):** kepala sampai dada — penjelasan konsep utama; paling nyaman dilihat di layar HP. Ini ukuran DEFAULT penjelasan.
- **Medium shot (setengah badan):** kepala sampai pinggang — karakter memakai gerakan tangan / bahasa tubuh untuk menjelaskan.
- **Wide shot (seluruh tubuh):** kepala sampai kaki + sedikit lingkungan — interaksi karakter dengan alat peraga atau lingkungan.
- **Extreme wide shot (sangat lebar):** lingkungan mendominasi, karakter kecil — memperkenalkan lokasi / konteks besar, transisi suasana. HANYA untuk konteks/lokasi, bukan penutup.

## Aturan framing khusus 9:16
- Headroom: jangan potong dahi di close-up; tapi jangan biarkan ruang kosong berlebih di atas kepala — karakter terasa "tenggelam". Patokan: headroom ~30% untuk medium/wide shot; close-up jauh lebih rapat, kepala dekat tepi atas tapi dahi tidak terpotong.
- Posisi karakter: selalu di tengah horizontal — layar vertikal sempit, tidak ada ruang untuk komposisi pinggir.
- Zona aman UI: jangan taruh teks/wajah di sisi kanan (area ikon like/comment) dan 20% bawah frame (area caption/username). Untuk teks, patokan yang lebih ketat berlaku: zona aman teks y 300–1400 dari 1920 px (bawah 520 px ≈ 27% tidak boleh ada teks penting).
- Jangan memotong frame tepat di sendi — pergelangan tangan, siku, lutut; potongan di sendi membuat karakter terlihat aneh. Potong di tengah paha atau tengah lengan atas. Ini berlaku juga untuk stickman 2D datar: potongan di lutut/siku membuat kaki/tangan terlihat putus.

## Durasi & frekuensi ganti ukuran
- Durasi per shot 2–4 detik per tampilan visual; video 30 detik idealnya 7–10 kali ganti shot agar tetap dinamis.
- Satu ukuran shot = satu segmen/ide; ganti ukuran saat ganti ide, bukan asal ganti.
- Hook shot 1 = close-up/medium close-up karakter bertanya (bukan wide) — screenshot pertama = momen terkuat, 1 hook terbaca dalam 1 screenshot.
- Penutup = close-up/medium close-up karakter menatap kamera + pertanyaan (kontak mata); extreme wide shot untuk konteks/lokasi, bukan penutup.

## 5 kesalahan umum
1. Kepala terpotong di close-up.
2. Wide shot terlalu lama — ekspresi karakter tak terlihat di layar HP kecil.
3. Wajah/teks penting ditaruh di area bawah yang tertutup subtitle/UI.
4. Memotong frame tepat di sendi (pergelangan, siku, lutut).
5. Satu ukuran shot saja dari awal sampai akhir — monoton.

## Rekonsiliasi dengan aturan lain
- Ganti ukuran shot ANTAR segmen; gerakan kamera dan transisi juga terjadi antar segmen — ketiganya jangan bersamaan di satu batas: pilih SATU perubahan dominan per batas segmen.
- Extreme close-up partikel = momen motion graphic: kamera diam saat motion graphic tampil; satu elemen per 5–10 detik narasi.
- Medium close-up sebagai ukuran "default" penjelasan — sejalan dengan aturan teks visual: teks masuk di zona aman yang sama (y 300–1400), wajah tidak tertutup teks.

## Ukuran shot checklist (in addition to the earlier checklists)
1. Medium close-up = ukuran default penjelasan.
2. Hook shot 1 = close-up/medium close-up karakter bertanya (bukan wide).
3. Extreme wide shot hanya untuk konteks/lokasi, bukan penutup.
4. Penutup = close-up/medium close-up tatap kamera + pertanyaan.
5. Ganti ukuran tiap ganti ide (7 shot per 30 detik); jangan potong dahi dan jangan potong di sendi.
6. Wajah/teks penting jauh dari sisi kanan dan 20% bawah frame.

# Komposisi vertikal 9:16 (v2.2.12, addition)

- Karakter di ⅔ ATAS layar (rule of thirds vertikal); objek penting/teks di ⅔ bawah.
- Headroom: sisakan ~30% ruang kosong di atas kepala karakter, jangan sampai kepala menempel tepi atas.
- Safe area: 10–15% paling atas dan paling bawah JANGAN diisi elemen penting — di situlah UI aplikasi (judul, tombol like, caption) menutupi layar. Selaras dengan aturan lama: 25% bawah layar kosong.
- Cek dengan grid 3×3 di canvas sebelum render.
- Kesalahan framing paling umum: karakter terlalu dekat tepi, headroom terpotong, UI menutupi elemen penting.
- Shot diam tetap merayap (push-in pelan) — shot diam yang terlalu lama terbaca sebagai frame beku. Selalu beri push-in.
- Properti terlalu dekat kamera berubah jadi gumpalan raksasa di tepi frame — cek setiap kali kamera dipindah. Semak atau objek terpotong tepi frame terbaca sebagai "bola hijau" — bikin utuh atau hapus.
- Bendera dan simbol harus sesuai zaman dan negara.

## Komposisi vertikal checklist (in addition to the earlier checklists)
1. Karakter di ⅔ atas layar; headroom ~30%.
2. Safe area 10–15% atas/bawah kosong dari elemen penting; 25% bawah layar kosong.
3. Grid 3×3 dicek sebelum render.
4. Shot diam tetap merayap (push-in pelan); properti tidak jadi gumpalan di tepi frame.

# Kedalaman & lapisan latar di video 9:16 (v2.2.12, addition)

## Fungsi tiap lapisan
- **Background (BG):** konteks dunia — langit, gedung jauh, horizon. Memberi tahu penonton "ini di mana".
- **Midground (MG):** tempat aksi utama — karakter, objek yang dijelaskan, teks visual. Fokus utama mata penonton.
- **Foreground (FG):** elemen depan — awan tipis, dahan, rumput, partikel debu, pagar. Menambah dimensi, membingkai shot, mengarahkan pandangan ke MG.

## Patokan posisi vertikal (dari atas frame 1920 px, patokan kasar — lapisan HARUS tumpang tindih)
- **Background:** 0–640 px (atas sampai tengah frame).
- **Midground:** 480–1100 px (pusat frame sampai bawah tengah) — karakter tetap di ⅔ atas frame (aturan komposisi di atas).
- **Foreground:** 960–1920 px (bawah frame) — tapi FG juga bisa dari tepi atas (mis. dahan menjuntai), bukan cuma bawah.

## Cara menciptakan kedalaman
- **Overlap:** BG tertutup sebagian oleh MG, MG oleh FG — tanpa overlap, lapisan terasa ditempel, bukan satu dunia.
- **Skala:** objek di depan lebih besar, di belakang lebih kecil (perspektif) — pohon jauh kecil, rumput depan besar.
- **Blur:** BG dan FG sedikit blur, MG tajam — mata otomatis fokus ke yang tajam. Di animasi 2D datar/stickman, blur sungguhan jarang dipakai; yang dipakai adalah opacity rendah + warna pudar/desaturasi untuk BG, dan FG semi-transparan. Efeknya sama (hierarki ketajaman), caranya beda.
- **Warna:** BG lebih redup & dingin (atmospheric perspective), FG lebih kontras — atau sebaliknya, FG gelap/siluet membingkai. Di animasi 2D datar/stickman, siluet gelap sering lebih aman daripada FG cerah yang berebut perhatian dengan karakter.
- **Parallax:** saat kamera bergerak, lapisan bergerak dengan kecepatan berbeda — FG paling cepat, BG paling lambat; di HTML/stickman = tiap lapisan di-translate dengan faktor berbeda dalam satu gerakan kamera.

## Maksimal elemen per lapisan (batas atas, bukan target)
- **Background:** 2–3 elemen (langit, awan, gedung jauh).
- **Midground:** 3–4 elemen (karakter utama, objek interaksi, teks pendukung).
- **Foreground:** 2–3 elemen (partikel, garis bantu, ikon).
- **Total per shot maks ~6 elemen** — jumlah yang lebih besar terlalu ramai untuk 30 detik; satu ide per shot tetap berlaku.

## 5 kesalahan umum + 2 tambahan
1. Semua elemen di tengah → flat tanpa kedalaman.
2. Foreground terlalu besar atau menghalangi isi penting.
3. Tidak ada perbedaan skala/warna antar lapisan.
4. Parallax tidak sinkron → terlihat "goyang" atau tidak natural.
5. Terlalu banyak teks di midground → sulit dibaca dalam 30 detik.
6. FG menutupi teks/wajah — elemen depan tidak boleh masuk zona teks (y 300–1400) atau zona aman UI bawah 20%.
7. Semua lapisan sama tajam & sama terang — tanpa hierarki, mata tidak tahu harus melihat ke mana.

## Rekonsiliasi dengan aturan lain
- Karakter di ⅔ atas frame = MG di y ~0–1280; FG bawah (960–1920) tidak boleh naik menutupi karakter — FG bawah harus tipis/transparan dan berhenti di atas zona teks.
- Zona aman teks y 300–1400: teks visual dan motion graphic teks hidup di MG, bukan FG; FG di bawah y 1400 hanya dekorasi sangat redup, dan 20% bawah frame (y >1536) hampir kosong karena UI.
- Parallax = gerakan kamera: SATU gerakan per segmen; di dalam satu gerakan itu tiap lapisan bergerak dengan kecepatan berbeda (FG cepat, BG lambat); kamera HARUS diam saat motion graphic/teks penting tampil — parallax dan motion graphic jangan bersamaan.
- Wide shot / extreme wide shot paling butuh lapisan: EWS tanpa FG terasa datar dan jauh — FG (pagar, rumput, dahan di tepi) yang memberi skala dan membuat penonton merasa "berada di dalam" frame.
- Prinsip Ade "tunjukkan benda dari atas" (high angle / bird's-eye) = shot dari atas memperlihatkan lapisan sekaligus: FG (tangan/benda dekat kamera) + MG (benda yang dijelaskan) + BG (meja/lantai).
- Evaluasi Ade atas Emu v4 (2 Des ~13:31 WIB): "di kejauhan jangan ladang kuning lagi — gunung besar; pohon terlalu sedikit" = BG (gunung besar di horizon) + MG (barisan pohon yang lebih banyak) + FG (pagar/rumput di depan) — framework 3 lapisan ini jadi checklist latar untuk demo/patch berikutnya.

## Kedalaman & lapisan checklist (in addition to the earlier checklists)
1. Tiap shot punya 3 lapisan (BG konteks, MG aksi+teks, FG bingkai tipis).
2. Total maks ~6 elemen per shot.
3. FG tidak boleh menutupi teks/wajah dan tidak masuk 20% bawah.
4. BG redup/pudar (opacity + desaturasi di 2D datar), MG tajam, FG siluet/transparan.
5. Parallax hanya saat kamera bergerak, 1 gerakan per segmen.
6. EWS wajib punya FG pemberi skala.
7. Checklist latar demo: BG gunung/horizon, MG barisan pohon, FG pagar/rumput.

# Pencahayaan & bayangan di video 9:16 (v2.2.12, addition)

## Arah cahaya & efeknya
- Depan (key light): karakter terlihat jelas, ideal untuk monolog/penjelasan — arah default video edukasi.
- Samping: menambah dimensi dan kontras, baik untuk aksi atau visualisasi benda.
- Belakang (back/rim light): garis tepi terang di kontur karakter, memisahkan karakter dari latar — bukan "karakter terang dari belakang", tapi tepi yang menyala.
- Atas: matahari siang terik — bayangan pendek tepat di bawah karakter; di video edukasi ini cahaya siang yang natural, bukan efek dramatis (asosiasi "sinister" itu milik film horor).
- Tiga titik dasar (key + fill + rim): key dari depan/samping sebagai sumber utama, fill lembut dari sisi berlawanan untuk melunakkan bayangan keras, rim dari belakang untuk pemisah latar. Di animasi 2D datar/stickman, "fill" cukup berupa bayangan yang dibuat lebih tipis/terang, bukan lampu kedua yang digambar.

## Jenis bayangan
- Keras: sumber cahaya kecil/jauh (matahari siang terik) — tepi tajam, cocok untuk aksi dan visualisasi yang jelas.
- Lembut: sumber cahaya besar/menyebar (langit mendung, awan) — tepi kabur, cocok untuk suasana santai.
- Di animasi 2D datar/stickman, bayangan bukan ray-tracing: bentuk elips atau bentuk mengikuti benda, hitam dengan opacity 20–40%, tepi lembut untuk bayangan lembut, tepi tegas untuk bayangan keras.

## Bayangan kontak — penanda "menempel" (WAJIB)
- Elips gelap tepat di bawah kaki/benda yang menyentuh tanah atau kursi. Ini penanda visual bahwa benda BENAR-BENAR menyentuh permukaan — tanpa bayangan kontak, karakter terlihat melayang. Ini penerapan langsung prinsip Ade: karakter HARUS duduk DI kursi (jangan melayang), rambut menempel di kepala, pohon menunjukkan akar di tanah. Bayangan kontak adalah bukti visual "menempel" itu.
- Setiap benda/karakter yang menyentuh tanah/kursi WAJIB punya bayangan kontak (elips gelap opacity 20–40% tepat di bawah titik sentuh).

## Bayangan sebagai penanda waktu (panjang & warna cahaya)

| Waktu | Warna cahaya | Bayangan |
|---|---|---|
| Pagi | Kuning hangat | Panjang, ke arah berlawanan dari matahari (matahari di timur → bayangan ke barat) |
| Siang | Putih terang | Pendek, tepat di bawah benda |
| Sore | Oranye/jingga | Panjang, ke arah berlawanan dari matahari (matahari di barat → bayangan ke timur) |
| Malam | Biru gelap (cahaya bulan) | Panjang dan lembut, dari arah bulan — bukan "tidak ada bayangan" |

- Aturan keras: arah bayangan HARUS konsisten dalam satu adegan — semua bayangan jatuh ke sisi yang sama. Satu bayangan yang arahnya berlawanan langsung terlihat salah, sama seperti satu pin peta yang salah tempat.
- Panjang bayangan = jam: makin rendah matahari, makin panjang bayangan. Penonton membaca waktu dari panjang bayangan bahkan tanpa jam di layar.
- Video penjelasan 30 detik harus tinggal di SATU waktu (siang) supaya penonton tidak bingung; pindah waktu hanya bila ada alasan konsep — mis. sore = BUKTI hamburan (jalan cahaya lebih panjang → biru habis terhambur → tersisa merah/oranye), malam = penutup.
- Malam tetap ada sumber cahaya (bulan, lampu): bayangannya panjang dan lembut, warnanya biru gelap. "Tidak ada bayangan" hanya bila tidak ada sumber cahaya sama sekali, dan itu membuat frame mati.

## Bayangan sebagai penanda kedalaman
- Bayangan jatuh di tanah = benda menempel di tanah (jangkar ke lantai adegan).
- Bayangan jatuh di dinding/latar belakang = ada jarak antara benda dan latar; makin jauh benda dari permukaan tempat bayangan jatuh, makin besar dan makin lembut bayangannya.
- Bayangan di MG vs BG: bayangan karakter jatuh di tanah MG; bayangan pohon jauh jatuh di BG — dua bayangan ini yang membuat penonton merasakan jarak antar lapisan.

## 5 kesalahan umum pencahayaan/bayangan
1. Bayangan tidak konsisten — arah bayangan beda-beda dalam satu adegan.
2. Cahaya terlalu terang/gelap — karakter atau teks tidak terbaca.
3. Bayangan keras/lembut tidak sesuai waktu — bayangan keras tajam di adegan malam, atau tanpa bayangan di siang terik.
4. Karakter/benda tanpa bayangan kontak — terlihat "mengambang" (melanggar prinsip Ade).
5. Warna cahaya tidak sesuai waktu — contoh: cahaya kuning hangat di adegan yang katanya malam, atau langit biru terang di sore hari.

## Rekonsiliasi dengan aturan lain
- Palet siang vs malam: siang = latar terang + cahaya putih, malam = latar gelap + cahaya biru/bulan — pencahayaan dan palet harus berubah bersamaan; ganti cahaya tanpa ganti palet terasa salah, begitu pula sebaliknya. Konten agama tetap aturan Ade: hitam-putih saja (putih = siang, hitam = malam).
- Prinsip Ade "tunjukkan bendanya": benda yang dijelaskan harus kena cahaya key yang jelas — benda penting tidak boleh jatuh di bayangan sendiri atau tertutup bayangan benda lain.
- High angle / bird's-eye dari atas memperlihatkan bayangan dengan jelas (bayangan terlihat utuh di tanah) — sudut dari atas adalah sudut terbaik untuk menunjukkan panjang bayangan sebagai penanda waktu.
- Bayangan tidak boleh menutupi teks visual atau wajah karakter; bayangan panjang sore hari harus diarahkan menjauhi zona teks (y 300–1400).

## Pencahayaan & bayangan checklist (in addition to the earlier checklists)
1. Setiap benda/karakter yang menyentuh tanah/kursi punya bayangan kontak (elips gelap opacity 20–40%).
2. Arah bayangan konsisten dalam satu adegan.
3. Panjang bayangan menandai waktu (pendek = siang, panjang = pagi/sore); malam tetap ada bayangan lembut dari bulan.
4. Cahaya key menerangi benda yang sedang dijelaskan; cahaya dan palet berubah bersamaan.
5. Bayangan tidak menutupi teks atau wajah.
6. Satu waktu per video, kecuali pindah waktu itu sendiri buktinya (sore/malam).

# Efek atmosfer & partikel di video 9:16 (v2.2.12, addition)

Bukan cahaya atau bayangannya, tapi UDARA di antara kamera dan subjek — debu, sinar, kabut, hujan — yang memberi tahu penonton "ini suasananya apa" tanpa satu kata pun.

## 6 jenis efek atmosfer/partikel — kapan pakai, apa maknanya
- **Debu (dust):** kesan kuno, panas, atau realistis — partikel kecil melayang pelan di udara; cocok untuk adegan luar ruangan siang terik, gudang tua, atau tempat bersejarah.
- **God rays (sinar matahari menembus):** harapan, suci, pagi hari — berkas cahaya lembut dari satu arah; cocok untuk momen "aha!", penemuan, atau pembuka yang hangat.
- **Kabut (fog):** misteri, dingin, atau isolasi — lapisan tipis yang melembutkan latar; cocok untuk suasana pagi berkabut, tempat asing, atau sebelum rahasia terungkap.
- **Hujan:** sedih, melankolis, atau dramatis — garis-garis jatuh dengan arah konsisten; cocok untuk adegan gagal/sedih atau badai sebagai metafora masalah.
- **Salju:** damai, tenang, atau sunyi — serpihan jatuh pelan, gerak acak lembut; cocok untuk malam yang tenang atau suasana hening.
- **Embers (percikan api):** semangat, bahaya, atau magis — titik terang naik ke atas; cocok untuk adegan panas, semangat membara, atau keajaiban.

## Patokan kuantitatif (supaya tidak terlihat "murahan")
- **Jumlah partikel:** maksimal 20–40 objek di layar sekaligus (untuk partikel yang digambar kode di 2D datar). Lebih dari itu layar terasa penuh dan detail hilang.
- **Opacity:** sangat tipis, 10–30% — jangan pernah menutupi subjek utama; god rays boleh sedikit lebih kuat (sampai ~40%) asal berupa gradasi lembut, bukan garis keras.
- **Kecepatan:** gerakan lambat (drift) lebih elegan; kecepatan tinggi hanya untuk aksi/badai. Partikel jatuh (hujan/salju) punya arah yang konsisten — hujan miring ke satu arah, bukan acak ke segala arah. Beri sedikit variasi acak (drift, goyangan halus) — partikel yang bergerak lurus sempurna terlihat seperti robot.
- **Durasi:** looping selama scene berlangsung supaya atmosfer konsisten; efek masuk/keluar bertahap (fade 0,5–1 detik), jangan muncul mendadak.

## Kapan efek HARUS dimatikan/dikurangi
- Ada teks penting yang harus dibaca — partikel di atas teks membuat teks kotor dan susah dibaca.
- Menjelaskan grafik/data kompleks — penonton butuh fokus penuh, atmosfer jadi gangguan.
- Wajah karakter sedang menunjukkan emosi mikro yang halus — efek di depan wajah mencuri perhatian dari ekspresi.
- Prinsip umum: efek adalah bumbu, bukan menu utama — kalau penonton sadar ada efeknya, efeknya terlalu kuat.

## 5 kesalahan umum
1. Partikel lebih terang dari wajah/subjek — mata penonton tertarik ke partikel, bukan ke karakter.
2. God rays melawan arah cahaya — sinar muncul dari arah yang salah (tidak sesuai posisi matahari/lampu di shot itu).
3. Efek diletakkan DI ATAS teks — teks jadi kotor; efek selalu di bawah lapisan teks.
4. Gerak kaku — partikel bergerak lurus sempurna seperti robot; beri sedikit variasi acak (drift, goyangan halus).
5. Terlalu ramai — layar penuh partikel sampai detail visual hilang (melanggar patokan 20–40).

## Rekonsiliasi dengan aturan lain
- Lapisan latar: efek atmosfer duduk di antara BG dan MG — kabut/haze adalah lapisan BG, debu/partikel melayang di MG; efek TIDAK PERNAH di atas teks visual (zona aman teks y 300–1400) dan tidak menutupi wajah karakter (karakter di ⅔ atas).
- Pencahayaan & bayangan: god rays harus datang dari arah sumber cahaya yang sama dengan bayangan di shot itu — sinar dari kiri + bayangan ke kanan = konsisten; sinar dan bayangan yang arahnya berlawanan langsung terasa salah. Arah hujan/salju juga konsisten dengan arah angin yang sama di seluruh adegan.
- Palet siang/malam: efek ikut ganti palet saat waktu berubah — kabut siang biru muda, kabut malam biru gelap; haze senja oranye hanya muncul di shot senja, bukan di shot siang.
- Motion graphic: efek atmosfer dan motion graphic jangan bersamaan di momen yang sama — kamera diam saat motion graphic tampil; efek atmosfer cukup "hadir" pelan di latar, bukan tampil sebagai elemen yang dihitung.
- Pacing: efek atmosfer yang statis/looping TIDAK menggantikan pergantian visual tiap 1,5–3 detik — ia lapisan suasana, bukan pergantian visual.

## Atmosfer & partikel checklist (in addition to the earlier checklists)
1. Efek atmosfer adalah lapisan suasana, bukan elemen utama.
2. Maks 20–40 partikel, opacity 10–30% (god rays sampai ~40% sebagai gradasi lembut).
3. Gerak drift lambat + sedikit variasi acak; arah hujan/salju konsisten.
4. God rays searah dengan sumber cahaya dan bayangan.
5. Efek selalu di bawah teks dan tidak menutupi wajah.
6. Matikan/kurangi saat teks penting, grafik kompleks, atau emosi mikro wajah.
7. Masuk/keluar bertahap 0,5–1 detik.

# Ekspresi wajah & bahasa tubuh karakter di video 9:16 (v2.2.12, addition)

## 7 ekspresi wajah dasar yang paling berguna di video edukasi (baca dalam 1 frame)

| Ekspresi | Mata | Alis | Mulut | Dipakai saat |
|---|---|---|---|---|
| Penasaran | besar, fokus ke satu titik | naik sebelah / dua-duanya naik | sedikit terbuka | hook & pertanyaan pembuka — ekspresi WAJIB shot 1 |
| Senang | membulat, kelopak naik | naik | melengkung ke atas, pipi merona | berhasil, jawaban ketemu, penutup |
| Bingung | kecil / menyipit sebelah | miring (satu naik satu turun) | miring / garis pendek miring | belum paham, sebelum penjelasan |
| Terkejut | sangat besar | naik tinggi | terbuka lebar (bentuk O) | fakta mengejutkan, angka besar |
| Sedih | kecil, kelopak turun | turun ke tengah (bentuk ∩ terbalik) | melengkung ke bawah | gagal, kehilangan, empati |
| Marah | sempit | miring ke dalam (bentuk V) | garis lurus / mengatup | salah kaprah yang harus diluruskan, antagonis |
| Takut | sangat besar, pupil kecil | naik + mendekat | terbuka kecil | bahaya, skala masif, ancaman |

**Prinsip:** satu ekspresi = satu emosi. Ekspresi harus terbaca dari SILUET wajah — penonton paham dalam 0,5 detik tanpa membaca teks. Alis adalah pembawa emosi utama: di stickman, ubah alis dulu, baru mata dan mulut. Pipi merona HANYA untuk senang/malu — jangan dipakai di ekspresi lain.

## 6 pose/gerakan bahasa tubuh (makna harus dibaca dari jauh)

| Pose | Makna | Dipakai saat |
|---|---|---|
| Tangan menunjuk ke objek | "Lihat ini!" — mengarahkan mata penonton | menunjukkan benda yang dijelaskan (prinsip Ade: tunjukkan barangnya) |
| Tangan di dagu + kepala condong | berpikir / menimbang | sebelum jawaban, saat merumuskan |
| Tangan di pinggul + dada tegak | percaya diri / berani | menyampaikan jawaban, kesimpulan |
| Bahu naik + tangan menciut | takut / kaget / bingung | skala masif, fakta mengejutkan |
| Bahu turun + kepala menunduk | sedih / lega (tergantung ekspresi wajah) | gagal, atau lega setelah tegang |
| Tangan terbuka ke samping | "Nah, ini dia!" / mempersilakan | transisi ke penjelasan, menyambut fakta |

**Aturan tubuh:** pose harus kontras dengan pose sebelumnya — dua pose mirip berturut-turut terasa diam. Tangan TIDAK PERNAH menutupi wajah. Pose menghadap ke arah yang dibicarakan (menunjuk ke kanan = objek di kanan). Karakter yang diam total > 3 detik terasa mati — beri gerak kecil (napas, anggukan, goyangan) walau ekspresi ditahan. Wajah dan tubuh harus searah — mulut senang tapi bahu menciut = bertentangan; tubuh yang dibaca penonton duluan, jadi yang menang adalah tubuh. Tangan di dada = tulus / terharu / kaget (hati), BUKAN kesal — kesal ditunjukkan tangan bersilang atau tangan di pinggul + alis V. Tangan bersilang = defensif/menolak, jangan dipakai saat karakter sedang penasaran/bertanya.

## Timing ekspresi
- **Ditahan 1,5–3 detik** (satu pergantian visual) — jangan kurang dari 1 detik (penonton belum sempat membaca) dan jangan lebih dari 3 detik (terasa beku).
- **Ganti ekspresi tepat di kata kunci narasi, 1 frame LEBIH AWAL dari suara** (sama seperti aturan lip-sync) — ekspresi datang dulu, kata menyusul.
- **Jangan ganti ekspresi di tengah kata** — ganti di jeda antar kalimat atau tepat di kata kunci.
- **Transisi ekspresi 100–200 ms** (cepat, bukan morph lambat) — kecuali perubahan emosi besar (senang → sedih) boleh 300 ms.
- **Ekspresi puncak (terkejut/senang) ditahan sedikit lebih lama** (2–3 detik) supaya penonton ikut merasakan; ekspresi peralihan (bingung) cukup 1,5 detik.

## Aturan khusus stickman 2D datar vs karakter 3D
- **Stickman:** wajah minimalis — titik mata + garis mulut + garis alis. Ekspresi DIBESARKAN: alis miring ekstrem, mulut melengkung lebar, mata membesar 1,5× ukuran normal untuk terkejut. Tanpa alis, ekspresi stickman hampir tidak terbaca — alis WAJIB ada di setiap ekspresi kecuali netral. Pipi merona = dua titik/lingkaran kecil merah muda.
- **Karakter 3D:** ekspresi lebih halus dan detail — kelopak mata, kerut dahi, pipi naik. Gerakan kepala ikut ekspresi (mendongak saat penasaran, menunduk saat sedih). Tapi JANGAN terlalu halus sampai tidak terbaca di layar HP kecil — perbesar 20–30% dari ekspresi realistis.
- **Satu episode = satu gaya.** Jangan campur stickman dan 3D dalam satu video — penonton bingung siapa tokohnya.

## 5 kesalahan umum
1. Ekspresi berubah terlalu cepat (< 1 detik) — penonton tidak sempat membaca emosi.
2. Wajah dan tubuh bertentangan — mulut senang tapi bahu menciut; tubuh yang dibaca penonton duluan, jadi yang menang adalah tubuh.
3. Wajah statis sepanjang video — satu ekspresi dari awal sampai akhir; tiap kalimat baru = cek apakah ekspresi masih cocok.
4. Ekspresi tidak sinkron dengan kata kunci narasi — karakter tersenyum saat narasi bilang "bahaya".
5. Terlalu banyak ekspresi dalam satu shot — satu shot = satu ekspresi; ganti ekspresi = ganti shot (atau minimal ganti pose).

## Rekonsiliasi dengan aturan lain
- Lip-sync: bentuk mulut ekspresi terkejut (O lebar) dan senang (melengkung) harus KONSISTEN dengan bentuk mulut saat bicara — mulut tidak boleh loncat dari O terkejut ke bentuk kata tanpa transisi 1–2 frame; ekspresi ganti 1 frame lebih awal dari suara, sama seperti gerakan mulut.
- Pacing: ekspresi ditahan 1,5–3 detik = sama dengan satu pergantian visual; ganti ekspresi = pergantian visual, jadi shot 4–6 detik berisi 2–3 ekspresi yang mengalir mengikuti kalimat.
- Teks visual: ekspresi wajah TIDAK BOLEH tertutup teks — wajah di ⅔ atas, teks di zona aman y 300–1400; saat ekspresi puncak (terkejut), teks dimatikan sebentar supaya wajah yang bicara.
- Lapisan latar: wajah karakter di MG, ekspresi tidak boleh tertutup elemen FG; saat karakter menunjukkan emosi mikro (bingung halus), matikan efek atmosfer di depan wajah.
- Sudut kamera: ekspresi paling terbaca di eye-level dan close-up; low angle memperkuat marah/percaya diri, high angle memperkuat sedih/bingung — sudut dan ekspresi harus searah, jangan low angle untuk karakter sedih.
- Suara karakter: nada suara mengikuti ekspresi — penasaran = nada naik di akhir kalimat, marah = tempo cepat + tegas, sedih = tempo lambat; suara dan wajah yang bertentangan langsung terasa palsu.
- Prinsip Ade: pose "tangan menunjuk" adalah jembatan antara ekspresi dan prinsip ini: wajah penasaran + tangan menunjuk ke langit = penonton langsung tahu apa yang ditanyakan.

## Ekspresi & bahasa tubuh checklist (in addition to the earlier checklists)
1. 7 ekspresi dasar dengan ciri mata-alis-mulut; alis pembawa emosi utama di stickman (wajib ada kecuali netral).
2. Satu shot = satu ekspresi, ditahan 1,5–3 detik, ganti 1 frame sebelum kata kunci; transisi 100–200 ms.
3. Wajah dan tubuh searah (tidak bertentangan); tangan tidak menutupi wajah.
4. Satu episode satu gaya (jangan campur stickman dan 3D).
5. Ekspresi puncak ditahan 2–3 detik; saat ekspresi puncak, teks dimatikan.
6. Pose kontras dengan pose sebelumnya; pose menghadap ke arah yang dibicarakan.

# Checklist 8 ronde mr miro — penilaian demo/video (v2.2.12, addition)

Sumber: video YouTube mr miro "Gemini 4 Neon vs Claude Opus: Same Viral Cartoon Test" (https://youtu.be/bwqPhd_SCE8), dikirim Ade 2 Des 2026 ~22:01 WIB. Tes: skill kartun 3D Blender yang sama, prompt sama persis, suara sama, NOL feedback; masing-masing bikin Short 14 detik dengan 3 karakter baru dari nol (baker gugup, customer curiga, inspector tegas + timbangan). Hasil: Gemini 5 – Claude 4. Kedelapan ronde ini dipakai sebagai checklist penilaian SETIAP demo/video Oyen sebelum dikirim ke Ade.

| Ronde | Pemenang | Yang dinilai (pelajaran) |
|---|---|---|
| 1. Detik pertama | Claude | Buka langsung aksi + angka 11, 12, 13 → pertanyaan "why thirteen?" — hook terbaca dalam 1 detik pertama |
| 2. Karakter | Gemini | 3 bentuk beda, terbaca di layar kecil; Claude mirip-mirip, topi baker seperti pancake — karakter harus beda satu sama lain dan terbaca di HP kecil |
| 3. Ekspresi | SERI | Claude besar/berlebihan (gigi mengatup, mata melotot, keringat), Gemini halus (senyum perlahan khawatir, 1 tetes keringat) — ekspresi boleh besar di stickman tapi jangan berlebihan sampai karikatur |
| 4. Cahaya | Gemini | Hangat sore hari, roti bercahaya; Claude berkabut/abu — cahaya hangat + subjek bercahaya menang atas suasana abu |
| 5. Kamera | Gemini | Roti blur di depan lensa, baker tajam di belakang (trik film); Claude lewat jendela (membingungkan) + lengan jadi bar hitam — framing harus jelas, jangan ada elemen yang jadi bar hitam membingungkan |
| 6. Gerakan | TANPA POIN | Claude lebih dinamis, Gemini lebih tenang; gerakan bagian TERLEMAH keduanya tanpa feedback — di sinilah ronde catatan paling berpengaruh |
| 7. Cerita tanpa suara | Claude | Jelas tanpa suara (angka ke 13, timbangan naik = terlalu ringan); timbangan Gemini terlalu kecil — cerita harus paham TANPA suara; objek penentu cerita harus cukup besar di layar |
| 8. Penutup | SERI | Customer pergi gigit roti ke-13, baker lega — penutup = aksi yang menyelesaikan cerita + emosi lega |

**"ONE NOTE" (4 kata) — pelajaran terbesar video itu:** baker Gemini berubah total — topi koki asli, tangan benar-benar melambai, paddle roti panas, wajah benar-benar panik. Pesan: perbedaan nyata datang dari kreator yang duduk + bekerja bersama AI; bayangkan 10 ronde revisi. Catatan: Gemini di video jalan di Antigravity — agy Ade kuotanya habis sampai ~7 Des, jadi bukan aksi sekarang.

## Checklist 8 ronde (in addition to the earlier checklists — nilai tiap demo/video 1–8 sebelum kirim)
1. Detik pertama: aksi + hook terbaca dalam 1 detik pertama?
2. Karakter: tiap karakter beda bentuk dan terbaca di layar HP kecil?
3. Ekspresi: terbaca dalam 1 frame, tidak berlebihan sampai karikatur?
4. Cahaya: hangat, subjek bercahaya, tidak berkabut/abu?
5. Kamera: framing jelas, tidak ada elemen yang jadi bar hitam membingungkan?
6. Gerakan: ada gerakan yang mengikuti narasi, bukan cuma idle?
7. Cerita tanpa suara: cerita paham tanpa suara; objek penentu cukup besar di layar?
8. Penutup: ada aksi penutup yang menyelesaikan cerita + emosi lega/pertanyaan ke penonton?

# Perbaikan bug Eps 42 v2 (v2.2.12, addition)

Cacat jujur Eps 42 v2 (2 Des 2026 ~17:30 WIB, 64,93 dtk) yang TIDAK BOLEH terulang. Penyebabnya di engine skill — aturan di bawah ini mengikat semua video berikutnya.

- **Sepatu melompat tertinggal ~50 px di bawah celana (~15 frame, f1115):** saat kakak lompat, sepatu tertinggal ~50 px di bawah celana selama ~15 frame. Penyebab: engine leg3D — kaki/sepatu tidak terikat ke kaki selama lompat. ATURAN: kaki + sepatu + celana HARUS terikat sebagai satu rantai (attach) selama gerakan apa pun, termasuk lompat. Cek khusus: render frame lompat dan ukur jarak sepatu–celana di tiap frame lompat; jarak >5 px = FAIL, perbaiki sebelum render penuh. Aturan yang sama berlaku untuk semua item yang dipakai: topi/rambut menempel di kepala, sepatu menempel di kaki — tidak ada yang tertinggal di belakang gerakan.
- **Wajah ibu tertutup ~40–50% di B8:** di shot B8 wajah ibu masih ~40–50% tertutup kepala ayah di kedua sisi split. ATURAN: wajah tiap karakter harus terlihat ≥90% di setiap shot — tidak boleh tertutup kepala/badan karakter lain. Di split-screen, atur posisi tiap sisi supaya wajah tidak bertumpuk: geser karakter ke tengah sisinya masing-masing, atau kecilkan skala karakter yang menutupi. Cek khusus: ukur area wajah yang terlihat di tiap shot split sebelum render penuh; wajah tertutup >10% = FAIL.
- **Panah arc kanan kontras rendah di dinding peach:** panah/garis gerak (motion lines, arc) harus kontras ≥4,5:1 terhadap latar di belakangnya — cek kontras panah terhadap warna dinding di shot itu, bukan terhadap warna dinding secara umum.
- **Tangan ibu kadang mendarat di kepala adik:** tangan/anggota badan satu karakter tidak boleh mendarat di atas kepala karakter lain kecuali memang adegan itu (mis. mengelus kepala). Cek posisi tangan di akhir tiap gerakan.
- **Shot grup sepertiga atas dinding kosong + lantai bawah ~30% kosong:** shot grup wajib isi frame — sepertiga atas jangan dinding kosong, lantai bawah jangan kosong ~30%. Isi dengan latar 3 lapis (BG/MG/FG) atau rapatkan komposisi.
- **"BUKAN"/"KAMU" kuning di atas gambar emas:** teks kuning di atas latar emas nyaris tidak kontras — cek kontras teks terhadap latar DI SHOT ITU (bukan terhadap palet umum); kalau kontras <4,5:1, ganti warna teks atau tambah outline/scrim.
- **Mulut via ekspresi per-beat bukan lip-sync per-kata:** sudah ditutup oleh bagian Lip-sync di atas — mulai v2.2.12 mulut mengikuti RMS audio + viseme, bukan pergantian ekspresi per beat.
- **Musik sintetis; semburat kehijauan samar di sudut atas:** dicatat sebagai cacat yang tersisa — musik latar tetap sintetis (cek level 18–20 dB di bawah narasi), dan cek sudut frame dari semburat warna yang tidak disengaja sebelum render penuh.

## Perbaikan bug Eps 42 v2 checklist (in addition to the earlier checklists)
1. Semua item yang dipakai terikat (attach) selama gerakan — cek frame lompat: jarak sepatu–celana ≤5 px.
2. Wajah tiap karakter terlihat ≥90% di tiap shot, termasuk kedua sisi split.
3. Panah/garis gerak kontras ≥4,5:1 terhadap latar di shot itu.
4. Tangan tidak mendarat di kepala karakter lain (kecuali adegan mengelus).
5. Shot grup: tidak ada sepertiga atas kosong dan lantai bawah kosong ~30%.
6. Kontras teks dicek terhadap latar DI SHOT ITU, bukan terhadap palet umum.
7. Mulut memakai lip-sync (RMS + viseme), bukan ekspresi per beat.

# Checklist akhir v2.2.12 (in addition to the earlier checklists)

Jalankan checklist ini untuk SETIAP video baru sebelum render penuh — gabungan semua bagian v2.2.12 dalam satu daftar:

1. Prinsip Ade: barangnya terlihat; tidak ada yang melayang; benda terkenal mirip aslinya; tanpa judul di dalam video; tanpa "Eps sekian" di audio; hook berbeda; penutup pertanyaan + "Tulis di kolom komentar!".
2. Lip-sync: RMS + smoothing 0,25, noise gate 0,05, M/B/P tertutup, hanya pembicara yang mulutnya bergerak.
3. Tipografi: font ≥54px, zona aman y 300–1400, maks 6 kata/blok, masuk 100–150 ms sebelum kata.
4. Palet: maks 5 warna, kontras ≥4,5:1, siang/malam palet berbeda (konten agama hitam-putih).
5. Pacing: visual ganti 1,5–3 dtk; jeda mikro 0,2–0,4 dtk; jeda dramatis 0,8–1 dtk; zona 10–20 dtk ganti elemen visual.
6. Desain suara: tiap karakter profil suara sendiri (4 parameter); musik 18–20 dB di bawah narasi; SFX sinkron.
7. Motion graphic: 1 elemen per 5–10 dtk narasi; membuktikan angka; tanpa overcrowding.
8. Pola Eps 40: beat visual tiap 2–4 dtk; latar 3 lapis; teks chip + karaoke tempat tetap; aset reuse.
9. Kamera: sudut disengaja tiap shot; 1 gerakan per segmen; kamera diam saat momen penting; zoom maks 1,15× ease-in-out.
10. Transisi: cut default; maks 2–3 beranimasi per 30 dtk; audio+gambar ganti di frame sama.
11. Ukuran shot: medium close-up default; hook = close-up karakter bertanya; jangan potong dahi/sendi.
12. Kedalaman: 3 lapisan (BG/MG/FG), maks ~6 elemen; FG tidak menutupi teks/wajah; checklist latar Emu v4 (gunung besar, barisan pohon, pagar/rumput).
13. Pencahayaan: bayangan kontak wajib; arah konsisten; panjang = waktu; malam tetap ada bayangan.
14. Atmosfer: maks 20–40 partikel, opacity 10–30%, di bawah teks, tidak menutupi wajah.
15. Ekspresi: 1 shot = 1 ekspresi, ditahan 1,5–3 dtk, ganti 1 frame sebelum kata kunci; wajah+tubuh searah.
16. Checklist 8 ronde mr miro: 8 ronde dinilai 1–8 sebelum video dikirim ke Ade.
17. Bug Eps 42: sepatu menempel saat lompat (≤5 px); wajah terlihat ≥90% di split; kontras teks dicek per shot.

---

*Akhir penambahan v2.2.12. Semua aturan v2.2.11 dan sebelumnya tetap berlaku apa adanya.*

---

# Bagian baru v2.2.13 (addition — semua aturan lama di atas tetap berlaku, tidak ada yang diubah/dihapus)

Semua bagian di bawah ini DITAMBAHKAN di v2.2.13 dari evaluasi 3 Des 2026: catatan Ade atas video Eps 45 (split-screen VS), koreksi aturan hitam-putih konten agama, aturan thumbnail Eps 44/45, pelajaran demo Emu v6 (tank) + Emu v7 (senapan Lewis), analisis TikTok Eps 40 "Penabung vs Pembelanja", dan demo dialog beda suara v1/v2. Aturan baru tidak menghapus aturan lama — bila aturan baru dan aturan lama tampak bertentangan, yang berlaku untuk video baru adalah aturan v2.2.13 yang disebut eksplisit di bawah.

# Aturan gelap-terang split-screen VS — fokus mengikuti narasi, bukan menang/kalah (v2.2.13, addition)

- **Aturan:** di format split-screen VS, sisi yang DIJELASKAN narasi harus DITERANGI; sisi lain diredupkan. Fokus mengikuti narasi, bukan status menang/kalah.
- **Bukti Eps 45 (3 Des 2026):** Movement VS 8 beat meredupkan sisi HAFAL ISI secara permanen karena sisi itu "kalah" — padahal di detik ~9–13 ("SOALNYA BEDA SEMUA!" — panik ujian sisi HAFAL ISI) dan ~30–40 ("SATU JAWABAN, SATU SOAL" / "ANGKA DIGANTI" / "BENTUK SOAL DIUBAH" / "HAFALAN TIDAK BERLAKU") narasi sedang menjelaskan sisi kiri, tapi sisi kiri tetap redup. Itu salah — Ade menegurnya langsung.
- **Larangan:** "sisi yang kalah" TIDAK PERNAH menjadi kriteria meredupkan. Satu-satunya kriteria: sisi mana yang sedang dijelaskan narasi saat itu.
- **Cara:** satu state `activeSide` per beat mengikuti topik narasi (lanjutan aturan lama v1.19/v2 — di sini ditegaskan untuk format VS Movement); saat fokus berpindah, sisi yang baru dijelaskan diterangi dan sisi lain diredupkan; perpindahan 1 frame lebih awal dari kata narasi, seperti lip-sync.
- **Saat membandingkan** (bukan menjelaskan satu sisi), kedua sisi terang kembali.
- Ini berlaku juga untuk sisi redup di split-screen umum (lihat bagian siang/malam di bawah): sisi yang diredupkan BERGANTIAN mengikuti sisi yang sedang dibahas narasi.

## Aturan gelap-terang VS checklist (in addition to the earlier checklists)
1. Di tiap beat VS, sisi yang dijelaskan narasi terang; sisi lain redup.
2. Tidak ada beat yang meredupkan satu sisi hanya karena sisi itu "kalah".
3. Saat momen membandingkan, kedua sisi terang.

# Sinkronisasi teks visual dengan dialog — "Sesuaikan Movement dengan audio" (v2.2.13, addition)

Aturan timing teks sudah ada di bagian Tipografi di atas (masuk 100–150 ms sebelum kata diucapkan, tampil 1,0–2,5 dtk, karaoke sinkron). Bagian ini menambah PROSEDUR-nya: tiap teks harus dirapatkan ke kata narasi yang SEBENARNYA, bukan ke perkiraan durasi.

- **Ukur durasi audio ASLI dengan ffprobe — JANGAN pakai estimasi aplikasi.** Estimasi durasi aplikasi tidak bisa diandalkan: Eps 45, estSeconds 90 dtk vs durasi asli 99,39 dtk (selisih 9 dtk — semua teks bergeser).
- **Jalankan langkah "Sesuaikan Movement dengan audio"** (syncmovementtoaudio) di Studio Naskah — browser mengukur durasi audio yang sebenarnya, lalu Movement diselaraskan ke audio itu.
- **Verifikasi:** tonton video dan cek tiap teks muncul tepat saat narasi mengucapkannya. Teks yang muncul lebih awal atau lebih lambat dari kata yang diucapkannya = FAIL, perbaiki Movement-nya.
- **Bukti Eps 45 (3 Des 2026):** teks visual di Movement VS belum rapat dengan dialog — Ade meminta dirapatkan ("penyesuaian teks visual dengan dialog diperketat").

## Sinkronisasi teks–audio checklist (in addition to the earlier checklists)
1. Durasi audio diukur dengan ffprobe, bukan estimasi aplikasi.
2. "Sesuaikan Movement dengan audio" dijalankan sebelum render penuh.
3. Tiap teks dicek muncul tepat saat narasi mengucapkan kata itu.

# Koreksi: "hitam-putih" konten agama = pencahayaan siang/malam BERWARNA PENUH (v2.2.13, addition)

- **Koreksi Ade 3 Des 2026 ~16:48 WIB — ini MENGGANTIKAN tafsir lama.** "Putih" BUKAN putih harfiah/grayscale; "hitam" BUKAN hitam harfiah. Putih = scene SIANG hari (pagi/sore, pencahayaan terang); hitam = scene MALAM hari (pencahayaan gelap). Video TETAP BERWARNA PENUH.
- **Kesalahan yang pernah terjadi (jangan diulang):** demo dialog v1 dibuat grayscale murni (hue=s=0) karena salah tafsir aturan lama "hanya hitam-putih" — SALAH. Demo dialog v2 memperbaikinya: berwarna penuh.
- **Resep siang (dari Eps 40):** dinding krem/peach, jendela langit biru + awan putih, cahaya merata/datar, bayangan sangat lembut, warna jenuh. Kontras putih-hitam Ade boleh hidup di BAJU tokoh (Dito baju putih, Budi baju hitam), bukan di warna video.
- **Resep malam:** langit biru gelap + bulan/bintang + lampu yang jelas sebagai penanda malam EKSPLISIT — jangan cuma meredupkan atau mendesaturasi karakter; penonton harus membaca pergantian waktu, bukan karakter yang "mati".
- **Sisi redup di split-screen:** desaturasi ke abu-abu gelap + buang warna hangat + sisakan SATU aksen hangat (koin emas/lampu) + garis pemisah vertikal tegas; sisi yang diredupkan bergantian mengikuti sisi yang sedang dibahas narasi (lihat bagian gelap-terang VS di atas).
- **Bukti ukur:** demo dialog v2 (3 Des 2026) berwarna penuh — saturasi rata-rata terukur ~50/255 di frame final (grayscale akan ~0).
- **Catatan:** kalimat lama di bagian Prinsip Ade / Palet di atas yang menulis "hanya hitam-putih (putih = siang, hitam = malam)" tetap ada sebagai catatan sejarah dan TIDAK dihapus (aturan skill: hanya ditambah). Tafsir yang berlaku untuk video baru adalah bagian v2.2.13 ini: pencahayaan siang/malam berwarna penuh, bukan grayscale.

## Siang/malam berwarna checklist (in addition to the earlier checklists)
1. Tidak ada video yang dibuat grayscale — siang/malam selalu berwarna penuh.
2. Siang: dinding krem/peach, jendela langit biru, cahaya merata, bayangan lembut.
3. Malam: penanda eksplisit (langit biru gelap, bulan/bintang, lampu jelas).

# Thumbnail — dari frame video asli, keres, tanpa watermark (v2.2.13, addition)

Melengkapi aturan lama (frame video asli, tanpa nama channel, tanpa nomor episode):

- **Tanpa WATERMARK:** teks "Melek Ilmu" di bawah frame video HARUS dipotong. Eps 44: crop pertama 100 px masih menyisakan serpihan huruf — diulang 130 px sampai strip bawah bersih. Selalu periksa strip bawah yang DIPERBESAR sebelum thumbnail dikirim.
- **Buat KERES:** pilih momen paling mencolok (perayaan, angka besar, ekspresi kontras). Thumbnail harus kuat BAHKAN TANPA membaca teksnya — X merah + ekspresi kontras saja sudah cukup membawa.
- **Karakter tidak diubah.**
- **Cara memilih frame:** bandingkan kandidat; TOLAK frame yang karakternya terpotong tepi, animasinya belum selesai, papannya kosong/lemah, atau teksnya belum lengkap. PILIH yang punya celah penasaran (curiosity gap) + ekspresi kontras dua karakter + satu benda simbolis.
- **Bukti:** Eps 44 v2 = frame t=51 dtk "Bukan 14!" ("6+8=14" dicoret X merah, penggaris mata tertutup vs kuning senyum percaya diri); Eps 45 = frame t=95 dtk (pertanyaan penutup "HAFAL ISI atau PAHAM CARA?", "12×5=60" vs "LANGKAH → HASIL", kedua karakter full-body). Saturasi +15% / kontras +8%.

## Thumbnail checklist (in addition to the earlier checklists)
1. Frame video asli (bukan gambar generate); tanpa nama channel, tanpa nomor episode, tanpa watermark (strip bawah dicek diperbesar, bersih).
2. Momen paling mencolok — keres walau tanpa membaca teks.
3. Karakter tidak diubah; saturasi/kontras naik tipis (+15%/+8%).

# Benda & senjata 3D — modelkan dengan bagian aslinya, bukan kotak polos (v2.2.13, addition)

- **Prinsip Ade (evaluasi Emu v6 = 92%, 3 Des 2026 17:04 WIB):** barang yang memang bentuknya segi empat/persegi BOLEH tetap kotak — TAPI pistol/senapan HARUS sesuai bentuk aslinya.
- **Tank (Emu v6 — dari 4 `S.box` lepas yang GAGAL, terbaca tumpukan segiempat hijau):** SATU `Mesh` utuh — rantai 3 batang bertingkat (ujung naik = ujung rantai membulat); lambung bawah + frustum (armor MIRING ke dalam ke atas = glacis) + fender + lampu depan + kotak perkakas; kubah frustum miring + atap + palka bundar (silinder) + periskop + antena + mantel; laras panjang (`Mesh.limb`, silinder antar 2 titik) + rem moncong; 5 roda bundar (`S.fn` + `v.to2` + `v.px`, pola `grainDots`) dengan hub + titik tengah.
- **Senapan (Emu v7 — senapan mesin Lewis di tripod; dari `S.box` lepas warna gelap yang GAGAL, terbaca "meja hitam"):** SATU `Mesh` utuh — receiver TABUNG bundar (`Mesh.limb`, bukan kotak — pemecah utama kesan "meja"); selubung laras silinder tebal + 3 cincin; laras tipis (`Mesh.limb`) + rem moncong; **magasin PIRINGAN bundar di atas receiver** (silinder vertikal `Mesh.cyl` r 0,17 + hub — ciri khas Lewis, pemecah siluet dari atas); **popor KAYU cokelat** 2 anak tangga + pelat pantat (warna kayu memecah hitam); grip pistol miring (`Mesh.limb`); pelindung pemicu bentuk U (3 `limb` tipis) + pemicu; bidikan belakang kecil + tiang depan di ujung laras; tripod 3 kaki SILINDER (`Mesh.limb`) + tapak, bukan kotak.
- **Aturan teknik:** satu `Mesh` utuh per benda (bukan `S.box` lepas) supaya urutan gambar antar bagiannya benar; permukaan miring pakai `Mesh.frustum`; roda bundar pakai lingkaran 2D atau silinder (jangan kotak); laras pakai `Mesh.limb`; `S.fn` butuh `v` dan `g` diteruskan ke fungsi pembangunnya. Satu `Mesh` = satu item `Stage`, jadi tidak ada masalah urutan antar bagian.
- **Titik antarmuka efek tidak boleh bergeser:** titik moncong yang dikembalikan `gun()` harus SAMA PERSIS seperti sebelumnya supaya kilat moncong + garis peluru tetap di tempatnya (Emu v7: `[gx + (0,45+barrel)*fx, 0,63, z]`); laras pendek 0,35 dipertahankan supaya dua senapan terpisah jelas.
- **Ceknya:** perbesar (crop 2x) area benda di tiap momen pentingnya — siluet miring, roda bundar, magasin piringan, popor kayu, dan grip harus terbaca; kalau dari dekat masih kotak-kotak, belum selesai. Banding byte frame non-benda vs render ulang segar harus identik (Emu v7: 14/14 frame non-senapan identik — hanya 4 frame senapan yang boleh beda).

## Benda & senjata 3D checklist (in addition to the earlier checklists)
1. Benda/kendaraan/senjata dimodelkan dari bagian-bagian aslinya, satu `Mesh` utuh — bukan kotak polos bertumpuk.
2. Kotak polos hanya untuk barang yang memang segi empat (peti/kotak/meja).
3. Titik antarmuka efek (moncong) dikembalikan dengan nilai yang sama persis.
4. Crop 2x area benda di tiap momen penting: bagian aslinya harus terbaca.

# Momen terkuat split-screen Eps 40 — analisis TikTok 3 Des 2026 (v2.2.13, addition)

Melengkapi bagian Pola Eps 40 di atas (analisis 2 Des dari file video) dengan bukti dari video TikTok Ade (@diks_cardboard.ai, "Melek ilmu", 3.144 pengikut, 50,9K suka; video Eps 40: 20 suka, 0 komentar saat dicek).

- **Momen terkuat — split-screen detik ~35–37 "PENABUNG: TUNDA UNTUK LEBIH BESAR":** kiri Pembelanja didesaturasi abu-abu gelap, makan permen, label "SEKARANG"; kanan Penabung berwarna penuh, hijau mint terang, tersenyum, memegang celengan babi pink, kotak hadiah dengan koin emas berjatuhan di atas. Resep momen terkuat: dua karakter + satu teks hook + satu benda simbolis per sisi + warna komplementer (Penabung hijau, Pembelanja oranye).
- **Runner-up:** hook detik 5–9 "TERNYATA CUMA SOAL 15 MENIT!?".
- **Cover:** sunburst kuning-oranye "EKSPERIMEN 1 PERMEN — 1 PERMEN ATAU 2?".
- **Resep pencahayaan siang (Eps 40):** dinding krem/peach, jendela langit biru, cahaya merata, bayangan lembut sangat pendek, warna jenuh; komposisi simetris, outline hitam tebal, karakter chibi. (Catatan: judul besar di kotak biru tua berbingkai kuning di sepertiga atas video Eps 40 TIDAK ditiru lagi — judul dihilangkan dari dalam video; yang ditiru adalah komposisi + pencahayaannya, bukan kartu judulnya.)
- **Sisi gelap = satu sisi split** didesaturasi abu-abu gelap + satu aksen hangat tersisa (koin emas) + garis pemisah vertikal tegas — bukan adegan malam harfiah.

## Momen terkuat Eps 40 checklist (in addition to the earlier checklists)
1. Momen terkuat split punya: dua karakter + satu teks hook + satu benda simbolis per sisi + warna komplementer.
2. Pencahayaan siang: krem/peach + jendela biru + cahaya merata + bayangan lembut.
3. Sisi gelap: desaturasi abu-abu + satu aksen hangat + garis pemisah tegas.

# Dialog 2+ suara — bukti ukur demo dialog v1/v2 (v2.2.13, addition)

Melengkapi bagian Desain suara di atas (4 parameter: timbre, nada dasar, tempo, jeda/artikulasi) dengan bukti ukur 3 Des 2026.

- **Koreksi ukur:** klaim awal "selisih F0 74 Hz" SALAH (estimator naif, tanpa koreksi oktaf). Ukur ulang pada kalimat yang sama di 4 suara pria: Dito (m21) median 133,3 Hz / centroid 1038 Hz; Budi (m22) median 118,5 Hz / centroid 797 Hz. Selisih nyata: median F0 ~15 Hz, rerata ~19 Hz, p75 ~42 Hz — perbedaannya terutama TIMBRE (selisih centroid 241 Hz, Dito ~30% lebih terang), bukan pitch. Pelajaran: jangan klaim beda suara dari satu angka F0 tanpa koreksi oktaf; timbre yang diukur (centroid) adalah penanda yang lebih jujur.
- **Pasangan suara yang dipakai (demo dialog, topik sholat, 8 giliran):** Dito (penanya, muda) = Masterful Hull `avocado_v2:vg_id_m21`; Budi (penjawab, tua, peci + kumis) = Brave Cloud `avocado_v2:vg_id_m22` — dua model TTS BERBEDA, bukan pitch-shift; pasangan paling kontras yang tersedia. Penilaian akhir tetap telinga Ade.
- **Lip-sync:** dari envelope RMS per frame audio ASLI — mulut hanya bergerak saat pemilik suara bicara (terverifikasi di demo dialog v2); karakter lain mulutnya tertutup/netral. Tanpa pill judul, tanpa "Eps" di video/audio; karakter duduk DI kursi; benda 3D; sesuai syariat.
- **Catatan jujur demo dialog v2:** dialog ini tidak menyebut sholat malam, jadi aturan pencahayaan malam (penanda eksplisit bulan/bintang/lampu) BELUM didemonstrasikan visual — dicatat untuk video berikutnya.

## Dialog beda suara checklist (in addition to the earlier checklists)
1. Dua model TTS berbeda per karakter (bukan satu suara di-pitch-shift); klaim beda suara diukur dari timbre (centroid), bukan satu angka F0.
2. Lip-sync dari envelope RMS audio asli per frame — hanya pembicara yang mulutnya bergerak.
3. Penilaian akhir suara tetap telinga Ade.

# Checklist akhir v2.2.13 (in addition to the earlier checklists)

Jalankan checklist ini untuk SETIAP video baru sebelum render penuh — gabungan semua bagian v2.2.13 dalam satu daftar:

1. VS: sisi yang dijelaskan diterangi, sisi lain diredupkan; "sisi yang kalah" tidak pernah jadi kriteria redup.
2. Teks visual: durasi audio diukur ffprobe, "Sesuaikan Movement dengan audio" dijalankan, tiap teks dicek muncul tepat saat narasi mengucapkannya.
3. Siang/malam: pencahayaan terang/gelap BERWARNA PENUH — tidak ada grayscale; malam punya penanda eksplisit (langit biru gelap, bulan/bintang, lampu jelas).
4. Thumbnail: frame video asli, keres, tanpa nama channel/nomor episode/watermark (strip bawah diperbesar dicek bersih), karakter tidak diubah.
5. Benda/senjata 3D: dimodelkan dari bagian aslinya (satu Mesh utuh); kotak polos hanya untuk barang yang memang segi empat; titik moncong/efek tidak bergeser.
6. Momen terkuat split: dua karakter + satu teks hook + satu benda simbolis per sisi + warna komplementer.
7. Dialog: dua model TTS berbeda (bukan pitch-shift); lip-sync RMS per frame, hanya pembicara yang mulutnya bergerak.

---

*Akhir penambahan v2.2.13. Semua aturan v2.2.12 dan sebelumnya tetap berlaku apa adanya.*

---

# Bagian baru v2.2.14 (addition — semua aturan lama di atas tetap berlaku, tidak ada yang diubah/dihapus)

Bagian ini DITAMBAHKAN di v2.2.14 dari perintah Ade 4 Des 2026: rambut Dito di
demo narasi motivasi agama v1 terlihat berantakan/kusut, dan adegan sajadah
tidak memakai kopeah + sarung. Detail lengkap + definisi konkret:
`KERAPIAN-KARAKTER-NOTES.md`.

# Kerapian karakter — semua karakter rapih, yang tidak rapih DIHAPUS (v2.2.14, addition)

- **Aturan TEGAS (penegasan Ade 4 Des 2026 ~10:31 WIB):** segala elemen
  karakter yang tidak rapih (rambut acak-acakan, pakaian kusut, tampilan
  berantakan) TIDAK DIPAKAI — DIHAPUS dari video. Bukan dibiarkan, bukan
  "diperbaiki nanti". Elemen yang gagal cek kerapian tidak masuk frame final.
- **Berlaku untuk SEMUA usia, dari anak kecil sampai orang tua — tanpa
  kecuali.** Tidak ada pengecualian "karakter ini memang berantakan". Kalau
  naskah butuh tokoh lelah/miskin/sibuk, tunjukkan lewat ekspresi, situasi,
  atau properti — bukan lewat rambut acak-acakan atau baju kusut.
- **Rambut rapih =** tersisir satu arah yang jelas; poni tertata menutup dahi
  atas (lihat `HAIR-NOTES.md` — `fringe()`); tidak ada helai liar yang mencuat
  acak-acakan keluar dari siluet rambut (dicek crop 2x area kepala); belahan
  rambut jelas; tidak ada celah kulit kosong antara rambut dan alis; poni
  tidak menutupi mata. Berlaku semua gaya rambut dan semua karakter.
- **Perempuan berhijab:** hijab rapih menutup sempurna, tanpa satu pun helai
  rambut keluar; lipatan tertata. **Perempuan tidak berhijab:** rambut
  tertata rapih seperti lelaki; rambut panjang diikat/dikepang rapi, tidak
  tergerai acak-acakan.
- **Pakaian rapih dan sopan:** tidak kusut, tidak robek, tidak bernoda; kerah
  dan lipatan tertata; ukuran pas; aksesori menempel, tidak melayang.
- **Adegan sholat:** karakter lelaki di atas sajadah (berdoa/sujud) memakai
  KOPEAH (peci) + SARUNG — bukan baju biasa saja (lihat `HAT-FIT-NOTES.md` —
  peci menutup dahi tanpa celah kulit kosong). Aturan rambut rapih tetap
  berlaku di adegan tanpa kopeah.
- **Bukti perintah:** demo narasi motivasi agama v1 (4 Des 2026) — rambut Dito
  berantakan + adegan sajadah tanpa kopeah/sarung; keduanya diperbaiki di demo
  narasi v2 + skill ini.

## Kerapian karakter checklist (in addition to the earlier checklists)
1. Rambut semua karakter tersisir, poni tertata, tanpa helai liar — dicek crop 2x area kepala di tiap momen penting.
2. Hijab (bila dipakai) menutup sempurna tanpa helai keluar; rambut panjang tidak berhijab diikat/dikepang rapi.
3. Pakaian rapih, sopan, tidak kusut/robek; aksesori menempel, tidak melayang.
4. Adegan sholat: lelaki di atas sajadah memakai kopeah + sarung.
5. Elemen yang gagal cek kerapian DIHAPUS/diganti — tidak ada yang lolos ke video final; berlaku semua usia tanpa kecuali.

# Checklist akhir v2.2.14 (in addition to the earlier checklists)

Jalankan checklist ini untuk SETIAP video baru sebelum render penuh — gabungan
bagian v2.2.14 dalam satu daftar:

1. Kerapian: rambut semua karakter tersisir + poni tertata + tanpa helai liar (crop 2x kepala); hijab menutup sempurna; pakaian rapih sopan; kopeah + sarung saat sholat; elemen gagal cek DIHAPUS — berlaku semua usia tanpa kecuali.

---

*Akhir penambahan v2.2.14. Semua aturan v2.2.13 dan sebelumnya tetap berlaku apa adanya.*

---

# Bagian baru v2.2.15 (addition — semua aturan lama di atas tetap berlaku, tidak ada yang diubah/dihapus)

Bagian ini DITAMBAHKAN di v2.2.15 dari perintah Ade 4 Des 2026 ~13:22 WIB:
gambar lembar gaya rambut di skill DIGANTI dengan gambar baru dari Ade —
"Berbagai Macam Gaya Rambut Rapi". Detail lengkap:
`KERAPIAN-KARAKTER-NOTES.md` (§7).

# Lembar gaya rambut Ade — target visual resmi (v2.2.15, addition)

- **Target visual rambut resmi sekarang:** `references/sheets-v2.2/06-hair.webp`
  — lembar "Berbagai Macam Gaya Rambut Rapi" dari Ade (4 Des 2026): **12 gaya
  laki-laki** (Rambut Pendek Rapi, Belah Samping, Crew Cut, Spike, Undercut, Quiff, French Crop, Two Block, Curtain Hair, Sisir Belakang, Messy Rapi, Buzz Cut) + **12 gaya perempuan** (Rambut Lurus Poni, Rambut Lurus Tanpa Poni, Bob Poni, Bob Tanpa Poni, Rambut Bergelombang, Layer Panjang, Kuncir Kuda, Kuncir Dua, Sanggul Atas, Sanggul Bawah, Half Up, Kepang).
  Lembar lama (37 gaya render engine + 3 hijab) DIGANTI — file sumber asli
  gambar Ade disimpan di `references/sheets-v2.2/06-hair-sumber-ade.jpg`.
- **JUJUR SOAL ENGINE — lembar ini TARGET, bukan bukti engine bisa:** gaya
  yang SUDAH terverifikasi rapih di engine char3d tetap hanya `cepak` /
  `buzz` / `bowl` (anak) / `peci` untuk lelaki, dan hijab (`pasmina` /
  `syari` / `bergo`) / ponytail / sanggul / bob untuk perempuan. **Jangan
  klaim engine bisa membuat ke-24 gaya di lembar ini.**
- **Quiff TETAP DILARANG sebagai output engine** — sudah diuji render dan
  terbukti kusut by design (helai menjuntai ke dahi + celah kulit), walau
  gambarnya ada di lembar Ade. Lembar = target bentuknya, bukan izin pakai
  gaya engine yang sudah terbukti kusut.
- **Belah Samping juga hati-hati:** gaya `sidepart` di engine TETAP dilarang
  (terbukti kusut); yang di lembar adalah target bentuk rapihnya — wajib uji
  render dulu sebelum dipakai.
- **Kepang/braid TIDAK ADA di engine char3d** — belum bisa dirender; opsi
  "diikat" yang ada baru ponytail / sanggul rendah / sanggul atas.
- **Gaya lain di lembar yang BELUM diuji render** (Curtain Hair, Two Block,
  Undercut, Spike, French Crop, Sisir Belakang, Crew Cut, Messy Rapi,
  Rambut Bergelombang, Layer Panjang, Half Up, Rambut Lurus, varian Bob)
  **WAJIB diuji render dulu** (still close-up frontal + profil, cek §6
  `KERAPIAN-KARAKTER-NOTES.md`) sebelum dipakai di video — kalau hasil
  rendernya kusut, gaya itu TIDAK dipakai walau ada di lembar.
- Aturan kerapian v2.2.14 tetap berlaku penuh: yang tidak rapih DIHAPUS.

## Checklist akhir v2.2.15 (in addition to the earlier checklists)

1. Gaya rambut karakter dipilih dari lembar "Berbagai Macam Gaya Rambut Rapi" (`06-hair.webp`) — bukan dari ingatan.
2. Gaya yang dipakai SUDAH terverifikasi engine (cepak/buzz/bowl/peci; hijab/ponytail/sanggul/bob) ATAU sudah lulus uji render still — gaya yang belum diuji TIDAK masuk video.
3. Quiff dan `sidepart` tidak dipakai (terbukti kusut); kepang tidak dirender (tidak ada di engine) sampai engine mendukungnya.

*Akhir penambahan v2.2.15. Semua aturan v2.2.14 dan sebelumnya tetap berlaku apa adanya.*
