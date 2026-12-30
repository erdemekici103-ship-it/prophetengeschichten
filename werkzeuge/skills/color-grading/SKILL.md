---
name: color-grading
description: "Farbgestaltung und Farbkorrektur für Videos und Animationen: Paletten, Stimmungs-Looks, Kontrast, Sättigung, LUTs, FFmpeg-Filter (eq, curves, colorbalance, lut3d), Konsistenz über Szenen und Lesbarkeit (WCAG-Kontrast). Verwenden, wenn ein Video einen einheitlichen Look braucht, Footage zu flach/dunkel ist, Szenen farblich nicht zusammenpassen oder eine Stimmung erzeugt werden soll (color grading, color correction, LUT, look)."
---

# Color Grading

## Wann aktivieren
- Look/Stimmung definieren (warm, kühl, Neon, Pastell, Retro, Noir).
- Szenen aus verschiedenen Quellen sollen zusammenpassen.
- Footage/Render zu dunkel, flach, übersättigt.

## Workflow
1. **Korrektur vor Look**: Weißabgleich, Belichtung, Kontrast neutral bringen.
2. **Look** definieren: Ziel-Palette (5 Farben), Schatten-/Lichter-Tönung (z. B. Teal/Orange), Sättigungsniveau.
3. In Animation: Look direkt im Design umsetzen (Palette, Licht, Vignette als Overlay) – günstiger als Nachbearbeitung.
4. Bei Footage/Render in FFmpeg:
   - Belichtung/Kontrast: `eq=brightness=0.03:contrast=1.08:saturation=1.1`
   - Kurven: `curves=preset=increase_contrast` oder eigene `curves=r='0/0 0.5/0.55 1/1'`
   - Farbbalance: `colorbalance=rs=0.05:bs=-0.05:rh=-0.03:bh=0.04`
   - LUT: `lut3d=look.cube` (nur eigene/lizenzierte LUTs)
   - Vignette: `vignette=PI/5`
5. **Messen**: Waveform/Vectorscope-Stichproben (`ffmpeg -vf "waveform,scale=..."` oder Pillow-Histogramm); Schwarz nicht abgesoffen, Weiß nicht ausgebrannt.
6. Kontrast für Text: Verhältnis ≥ 4.5:1 (Hauptinhalte ≥ 7:1 auf Mobilgeräten empfehlenswert).

## Best Practices
- Hauttöne natürlich halten (Vectorscope-Hautlinie).
- Eine Akzentfarbe für "Wichtig" reservieren.
- Szenen-Matching: Mittelwert Luminanz/Farbe pro Szene angleichen.
- Für Social: leicht höhere Sättigung/Kontrast als Kino, aber keine Clipping-Farben (gesättigtes Rot/Magenta kodiert schlecht in H.264 bei 4:2:0 → Kanten weich).

## Häufige Fehler
- Look auf Text-Overlays mit angewendet → Markenfarben verfälscht (Overlays nach dem Grade compositen).
- Zu dunkle Videos (Handy-Helligkeit niedrig!).
- Banding in Verläufen → leichtes Rauschen/Dither hinzufügen (`noise=alls=2:allf=t`).

## Abschlussprüfung
- [ ] Kein Clipping in Lichtern/Schatten über große Flächen.
- [ ] Szenen farblich konsistent (Kontaktbogen).
- [ ] Text-Kontrast ≥ 4.5:1.
- [ ] Kein sichtbares Banding.

## Zusammenspiel
`brand-identity` → **color-grading** ← `cinematic-direction`; angewendet in `ffmpeg-video-editing`/`video-rendering`; geprüft in `video-quality-control`.
