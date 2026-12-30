---
name: reference-video-analysis
description: "Referenzvideos analysieren, um Stil, Tempo, Struktur und Techniken zu verstehen – ohne zu kopieren: Szenenerkennung (FFmpeg scdet), Schnittfrequenz, Kontaktbögen, Farbpalette, Textanteil, Hook-Aufbau, Audio-Lautheit und Transkript (Speech-to-Text). Verwenden, wenn der Nutzer ein Beispielvideo/einen Link zeigt, 'so ähnlich wie' sagt oder erfolgreiche Videos untersucht werden sollen (reference analysis, video breakdown, pacing analysis)."
---

# Reference Video Analysis

## Wann aktivieren
- Nutzer liefert Beispielvideo oder Link ("mach es wie dieses").
- Analyse erfolgreicher Formate in einer Nische.

## Rechtliches
- Analyse ist erlaubt; **Nachbau von geschützten Inhalten/Figuren/Musik ist es nicht**. Ergebnis: Prinzipien und eigene Umsetzung, nicht Kopie.
- Download nur, wenn technisch erlaubt und für Analyse; nicht weiterverbreiten.

## Workflow
1. **Metadaten**: `ffprobe` (Dauer, fps, Auflösung).
2. **Schnitte**: `ffmpeg -i ref.mp4 -vf "scdet=threshold=10" -f null - 2>&1 | grep scd` → Zeitpunkte, durchschnittliche Einstellungslänge.
3. **Kontaktbogen** pro Sekunde in den ersten 5 s und alle 2 s danach.
4. **Farbe**: dominante Farben pro Szene (Pillow `quantize(5)`).
5. **Audio**: Lautheit (ebur128), Musik ja/nein, SFX-Dichte; Transkript per Speech-to-Text (ElevenLabs Scribe – zählt zum Nutzerkontingent, vorher Länge nennen) oder lokal, falls verfügbar.
6. **Struktur**: Hook (0–3 s), Aufbau, Höhepunkt, CTA; Textanteil pro Frame; Untertitelstil.
7. **Bericht**: Tabelle "Beobachtung → Prinzip → unsere eigene Umsetzung".

## Best Practices
- Mehrere Referenzen vergleichen, nicht eine kopieren.
- Messbare Werte (Schnitte/min, Wörter/s, LUFS) statt Bauchgefühl.

## Häufige Fehler
- Zu nah am Original (gleiche Figuren, Texte, Musik).
- Erfolgszahlen behaupten, die nicht vorliegen.

## Abschlussprüfung
- [ ] Messwerte dokumentiert (Schnittfrequenz, Länge, Lautheit).
- [ ] Eigene Umsetzungsideen klar vom Original abgegrenzt.

## Zusammenspiel
**reference-video-analysis** → `storyboard-creator`, `cinematic-direction`, `retention-optimization`; Spezialwerkzeug: `reverse-any-video` (HyperFrames) nur für eigene/lizenzierte Videos.
