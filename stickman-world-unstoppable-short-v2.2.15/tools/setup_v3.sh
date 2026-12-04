#!/usr/bin/env bash
# V3 setup:  bash tools/setup_v3.sh <project_dir>
# Runs the unchanged v2 setup.sh, then adds the V3 modules to web/ and rebuilds toon.js so the cast renderer includes
# birds, illustrations and the new characters (T.birdFront, T.drawThing, T.drawText, T.charFront, T.robotFront).
set -e
KIT="$(cd "$(dirname "$0")/.." && pwd)"; P="${1:?project dir}"
bash "$KIT/tools/setup.sh" "$P"
cp "$KIT"/engine/camera.js "$KIT"/engine/bird.js "$KIT"/engine/illustrate.js "$KIT"/engine/chars.js "$KIT"/engine/anim.js "$KIT"/engine/actor.js "$KIT"/engine/hud.js "$KIT"/engine/motiongfx.js "$KIT"/engine/actions.js "$P/web/"
cp "$KIT"/tools/camcheck.mjs "$KIT"/tools/birdsheet.mjs "$KIT"/tools/illsheet.mjs "$KIT"/tools/motioncheck.mjs "$KIT"/tools/mgsheet.mjs "$KIT"/tools/actioncheck.mjs "$KIT"/tools/audio_engine.py "$KIT"/tools/envelope.py "$P/" 2>/dev/null || true
cat "$P/web/toonbase.js" "$P/web/roman.js" "$P/web/stickman.js" "$P/web/bird.js" "$P/web/illustrate.js" "$P/web/chars.js" > "$P/web/toon.js"
echo "v3.1 ready: $P"
echo "  rebuild cast after edits: cat web/toonbase.js web/roman.js web/stickman.js web/bird.js web/illustrate.js web/chars.js > web/toon.js"
echo "  audits: node camcheck.mjs web/story.js | node motioncheck.mjs web/story.js     sheets: node illsheet.mjs / birdsheet.mjs"
echo "  audio : python3 audio_engine.py --voice voice.mp3 --cues work/cues.json --moods work/moods.json --episode N --slug name"
echo "  no GPU/browser? see references/fallback-renderer.md (node fallback/render_segments.mjs)"
