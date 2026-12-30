---
name: video-rendering
description: "Videos zuverlässig und deterministisch rendern und exportieren: HTML/SVG/Canvas/Three.js per Playwright→FFmpeg (enthaltenes Skript render_html.js), Remotion-Render, paralleles Rendern in Teilen, Audio-Muxing, Export-Presets (9:16 1080×1920 30/60 fps, 16:9 1920×1080/4K, H.264/AAC, faststart) und Prüfung mit ffprobe. Verwenden immer, wenn ein Video tatsächlich als Datei erzeugt oder exportiert wird (render, export, encode, mp4)."
---

# Video Rendering

## Wann aktivieren
- Eine Animation/Komposition soll als MP4 entstehen.
- Export-Einstellungen, Renderzeit, parallele Teil-Renders, Muxing mit Audio.

## Standards
| Ziel | Auflösung | fps | Video | Audio |
|---|---|---|---|---|
| TikTok/Reels/Shorts | 1080×1920 (9:16) | 30 (60 bei schneller Bewegung) | H.264 High, CRF 18–20, yuv420p, `+faststart` | AAC 48 kHz, 192 kbps, −14 LUFS, True Peak ≤ −1 dBTP |
| YouTube | 1920×1080 oder 3840×2160 | 24/25/30/60 | H.264 CRF 18 (4K: CRF 20 oder hohe Bitrate) | AAC 48 kHz 320 kbps |

## Workflow A: HTML-Pipeline (Standard, kostenlos)
1. Seite stellt `window.renderAt(t)` (Zeit in Sekunden, darf async sein) und `window.__ready=true` bereit. Alle Animationen hängen nur von `t` ab.
2. Lokalen Server starten: `python3 -m http.server 8080` im Projektordner (Fonts/Bilder per relativer URL).
3. Probeframes: einzelne Zeitpunkte screenshotten und ansehen.
4. Rendern: `node ~/.claude/skills/video-rendering/scripts/render_html.js http://localhost:8080/video.html out/stumm.mp4 60 30`
5. Parallel (lange/3D-Videos): Teile mit Startzeit rendern (`... 15 30 0`, `... 15 30 15`, …), dann `ffmpeg -f concat -safe 0 -i liste.txt -c copy stumm.mp4`. Teilgrenzen auf ganze Frames legen.
6. Audio muxen: `ffmpeg -i stumm.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart final.mp4`

## Workflow B: Remotion
- Siehe offizielle Skills `remotion-render`, `remotion-best-practices`. `npx remotion render <Comp> out.mp4 --codec h264 --crf 18`. Lizenz beachten (`remotion-license`: für Einzelpersonen/kleine Firmen frei, sonst Firmenlizenz).

## Workflow C: HyperFrames
- Siehe `hyperframes`, `hyperframes-cli`.

## Prüfung nach jedem Render (Pflicht)
```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels -show_entries format=duration -of compact out.mp4
ffmpeg -i out.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12   # Lautheit
```
Erwartete Werte mit Soll vergleichen; Ergebnis **nur so berichten, wie es gemessen wurde**.

## Best Practices
- Renderzeit messen (erste 150 Frames) und hochrechnen; dem Nutzer ehrlich nennen.
- Zwischenstände (stumm.mp4, mix.wav) behalten, um bei Korrekturen nur Teile neu zu rendern.
- JPEG-Qualität 92 im Pipe reicht für CRF 18; für Grafik mit feinen Verläufen PNG nutzen (langsamer).

## Häufige Fehler
- `__ready` zu früh (Fonts/Bilder noch nicht geladen) → erste Frames falsch.
- Uhrzeitbasierte Animationen → Ruckeln/Sprünge.
- Ungerade Auflösungen → x264-Fehler bei yuv420p.
- Audio länger als Video ohne `-shortest`.
- Ergebnis als "fertig" melden ohne ffprobe-Prüfung.

## Abschlussprüfung
- [ ] ffprobe: Auflösung, fps, Codec, pix_fmt, Dauer korrekt.
- [ ] Audio vorhanden (falls vorgesehen), Lautheit gemessen.
- [ ] Keine Seitenfehler im Render-Log.
- [ ] Kontaktbogen geprüft (`video-quality-control`).

## Zusammenspiel
`motion-graphics`/`2d-animation`/`3d-animation` → **video-rendering** → `video-quality-control` → Export/`asset-management`. Massenhaft: `batch-production`.
