# ねこの1DK (Neko no 1DK)

Cozy single-player idle game: place furniture in a top-down pixel-art room, fill the food bowl, cats visit over real time (also while away, up to 8 h, limited by food), leave dried sardines (にぼし = currency) to tap and collect, fill the cat book.

## Files
- `index.html`, `style.css`, `main.js` — plain Canvas 2D (logical 512x341 = room.png), DOM HUD.
- `assets/room.png` (+ `room_morning.png`, `room_evening.png`, `room_night.png`) room backgrounds by time of day; `assets/sprites/` 15 furniture (`f_*`), 14 cats (`cat_<id>_{sit,sleep,walk,icon}`), 4 bowls (`empty`, `kibble`, `tuna`, `sashimi`), icons.
- `assets/key-art.png` — the picked key art (title background, reference for every new image). `thumbnail.png` lobby.
- `audio/` bgm + SFX (meow1/2, purr, coin, place, click, food, jingle).
- Save: `palcade.gameservice.save` key `room` (v:2, auto-migrates from v:1: 6 -> 11 floor slots + `timeMode`). Score = total cat visits.
- Data tables at the top of main.js: SLOTS (11 floor spots + `HUMAN_BED` bonus spot), FURN (15 items), CATS (14 cats with autonomous behaviours & time preferences).
- `window.__neko` is a small debug hook (step / fish / away / time) for preview tests.

## Art direction
- Style line: 16-bit retro SNES-era pixel art, top-down 3/4 view, bright vivid palette, strong dark outlines, warm sunny afternoon.
- Palette: #26305a navy UI, #f6ead0 cream panels, #ffd166 gold, #8a5a2b wood, #5b8a3c green, #f27a9a pink.
- Camera: fixed top-down 3/4 room view (JRPG style).
- Type: "DotGothic16" (Google Fonts) for everything.
- Sound: cozy chiptune lo-fi 92 BPM; soft, cute SFX.
- New sprites: generate_image with `assets/key-art.png` (asset f13cd331-3675-46fc-9902-a4c79dbeda0a) as reference, transparent sheet, then downscale so cats are ~32 px tall (sit) in logical pixels with alpha thresholded.
