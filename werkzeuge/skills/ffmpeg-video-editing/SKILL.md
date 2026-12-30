---
name: ffmpeg-video-editing
description: "Videoschnitt und -bearbeitung mit FFmpeg auf der Kommandozeile: schneiden, zusammenfügen, skalieren/croppen auf 9:16 oder 16:9, Überblendungen (xfade), Overlays, Untertitel einbrennen, Audio mischen/normalisieren (loudnorm, alimiter), Tempo, Standbilder, Kontaktbögen und Format-Konvertierung. Verwenden für jede Bearbeitung vorhandener Video-/Audiodateien (ffmpeg, cut, concat, crop, overlay, mix, loudnorm)."
---

# FFmpeg Video Editing

## Wann aktivieren
- Vorhandene Dateien bearbeiten, zusammenfügen, konvertieren, mischen, messen.

## Rezepte
```bash
# Schneiden (framegenau, neu kodieren)
ffmpeg -ss 3.2 -to 9.8 -i in.mp4 -c:v libx264 -crf 18 -c:a aac out.mp4
# Zusammenfügen gleicher Codecs
printf "file 'a.mp4'\nfile 'b.mp4'\n" > l.txt && ffmpeg -f concat -safe 0 -i l.txt -c copy out.mp4
# 16:9 → 9:16 mit unscharfem Hintergrund
ffmpeg -i in.mp4 -filter_complex "[0]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=20[bg];[0]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:a copy out.mp4
# Überblendung
ffmpeg -i a.mp4 -i b.mp4 -filter_complex "xfade=transition=slideleft:duration=0.4:offset=4.6" out.mp4
# Untertitel einbrennen (ASS für Stil)
ffmpeg -i in.mp4 -vf "ass=subs.ass" -c:a copy out.mp4
# Audio an Zeitpunkt legen und mischen (ohne Normalisierung der Summe)
ffmpeg -i vo.wav -i pop.mp3 -filter_complex "[1]adelay=1500|1500,volume=0.6[s];[0][s]amix=inputs=2:normalize=0" mix.wav
# Lautheit −14 LUFS, Peak begrenzen (level=false verhindert Auto-Makeup-Gain!)
ffmpeg -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false" -ar 48000 mix_norm.wav
# Messen
ffmpeg -i out.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12
# Kontaktbogen (1 Bild pro 2 s, 4 Spalten)
ffmpeg -i out.mp4 -vf "fps=0.5,scale=270:-1,tile=4x4" -frames:v 1 sheet.jpg
```

## Workflow
1. Eingänge prüfen (`ffprobe`): fps, Auflösung, Abtastrate, Dauer.
2. Bei gemischten Quellen zuerst auf gemeinsames Format bringen (fps, Auflösung, 48 kHz).
3. Filtergraph schrittweise aufbauen, Zwischenergebnisse kurz testen (`-t 5`).
4. Finale Kodierung einmal am Ende (Generationsverlust vermeiden).
5. Ergebnis messen.

## Bekannte Stolperfallen (erprobt)
- `aloop` kann in komplexen Graphen blockieren → stattdessen `-stream_loop N` am Eingang.
- `alimiter` ohne `level=false` hebt die Lautstärke automatisch an → Ziel-LUFS verfehlt.
- `xstack` kann bei manchen Builds abstürzen → `hstack`/`vstack` mit geraden Größen.
- `amix` normalisiert standardmäßig (leiser) → `normalize=0`.
- `-c copy` beim Schneiden springt auf Keyframes → ungenau.
- Hängende Prozesse nur gezielt per PID beenden.

## Abschlussprüfung
- [ ] ffprobe-Werte korrekt, Dauer wie erwartet.
- [ ] Lautheit gemessen (−14 LUFS ±1, TP ≤ −1 dBTP für Social).
- [ ] Keine Asynchronität (Stichprobe an 3 Stellen).

## Zusammenspiel
Werkzeug für `video-rendering`, `voiceover-sync`, `sound-effects-design`, `color-grading`, `video-quality-control`, `batch-production`.
