# Fallback renderer (no GPU / no browser): `fallback/`

When Playwright/Chromium or the vendored three.js are not available (headless server, offline sandbox), render with the 2D perspective engine: Node + `@napi-rs/canvas` + ffmpeg. It keeps the look (toon shading, ink outlines, billboard characters with contact shadows, camera paths from `camera.js`, HUD, painted props) and renders about 15-20 frames per second on one CPU core.
- `fallback/r3d.mjs`: projected polygons, boxes, billboards, near-plane clipping, camera roll, lens shift (`cam.shift`), darkness and glow overlays.
- `fallback/kit.mjs`: stage sorting, cached cards (`thing`, `text`, `person`), pop overlays, particles, room shell, themes.
- `fallback/render_segments.mjs <story.mjs> <outdir> [--blur 3] [--only id] [--wm "text"]`: renders each shot to its own H.264 segment (resumable), then concatenates `silent.mp4`. `--wm` sets the per-video watermark text; omit it for none.
- A story module exports `TOTAL`, `SHOTS = [{id,a,b}]`, `renderFrame(g, f)` and optionally `ACTORS` (for motioncheck) and `HUD`. See `example/v31_demo/story.mjs` (6 s demo with new characters, wardrobe, smooth poses, painted props, HUD).
- Long renders: run in the background with `setsid nohup node ... > log 2>&1 < /dev/null &` and poll the log; a plain `&` dies when the tool call ends.
- Finish: concatenated video + `mix_raw.wav` -> `ffmpeg -af loudnorm=I=-14:TP=-1.5:LRA=7`, mux with AAC 192k, QA with `freezedetect`/`blackdetect`.
Setup: `npm i @napi-rs/canvas` (or symlink an existing node_modules next to the project).
