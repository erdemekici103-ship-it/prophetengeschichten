---
name: creative-production-orchestrator
description: "Master-Skill für kreative Videoproduktion: analysiert die Aufgabe, wählt nur die passenden Skills aus, plant die 18-Schritte-Pipeline (Recherche bis Export), koordiniert Werkzeuge (HTML/SVG/GSAP, Remotion, Three.js, HyperFrames, FFmpeg, ElevenLabs), überwacht Kosten, Rechte und Qualität und liefert erst nach bestandener QC. Verwenden als Einstieg für jedes Video-, Animations- oder Content-Projekt (TikTok, Reels, Shorts, YouTube, Erklärvideo, Quiz, Serie) oder wenn unklar ist, welcher Skill zuständig ist (video production, orchestrator, pipeline, make a video)."
---

# Creative Production Orchestrator

## Grundsätze (immer gültig)
1. **Ehrlichkeit**: Keine vorgetäuschten Renderings oder Arbeitsschritte. Ergebnisse nur nach Messung melden.
2. **Kosten**: Keine kostenpflichtigen Dienste/Abos ohne Zustimmung. Freigegebene Dienste (z. B. ElevenLabs-Abo des Nutzers): Verbrauch berichten.
3. **Rechte**: Nur eigene, lizenzfreie oder lizenzierte Assets; Lizenzen dokumentieren.
4. **Wahrheit**: Keine erfundenen Studien, Quellen, Statistiken, Endpunkte oder Integrationen; Fiktion kennzeichnen.
5. **Transparenz**: Fehlende Programme, Modelle, Schlüssel oder Voraussetzungen sofort klar benennen.
6. **Bestehendes schützen**: Keine bestehenden Projekte/Skills ohne Zustimmung bzw. Sicherung ändern.
7. **Nutzerpräferenzen** aus dem Projekt übernehmen (z. B. keine Hintergrundmusik, einfache Sprache, Stilvielfalt).

## Schritt 1: Aufgabe analysieren
Bestimme: Plattform/Format (9:16 oder 16:9), Länge, Genre (Quiz, Würdest du lieber, Fakten, Geschichte, Erklärung, Werbung), Stil (2D, 3D, Motion Graphics, Mix), Figuren, Sprache, Voiceover ja/nein, Quellenbedarf, Budget (nur kostenlos? ElevenLabs freigegeben?), Deadline, vorhandene Brand-Kits/Vorlagen.

## Schritt 2: Skills auswählen (nur relevante)
| Bedarf | Skills |
|---|---|
| Inhalt/Fakten | `fact-checking`, `psychology-content`, `islamic-content`, `deep-research` |
| Skript & Hook | `scriptwriting`, `viral-hooks`, `retention-optimization` |
| Bild & Regie | `visual-storytelling`, `storyboard-creator`, `cinematic-direction`, `color-grading`, `brand-identity` |
| Figuren | `character-consistency`, `character-animation` |
| Animation | `motion-graphics`, `2d-animation`, `3d-animation`; Referenzen `gsap-*`, `threejs-*`, `remotion-*`, `hyperframes*`, `motion-design` |
| Audio | `voiceover-sync`, `voice-direction`, `sound-effects-design`, `text-to-speech`, `speech-to-text`, `sound-effects` |
| Text im Bild | `animated-subtitles` |
| Ausgabe | `video-rendering`, `ffmpeg-video-editing`, `video-quality-control`, `asset-management` |
| Plattform | `tiktok-production`, `youtube-production`, `thumbnail-design`, `seo-optimization` |
| Skalierung | `automated-production`, `batch-production` |
| Externe KI | `image-generation`, `higgsfield-integration` (nur mit Zustimmung/Konto) |
| Analyse | `reference-video-analysis` |

## Schritt 3: Pipeline (18 Schritte)
| # | Schritt | Ergebnis | Skill |
|---|---|---|---|
| 1 | Recherche | Themen-/Faktenliste | deep-research, fact-checking |
| 2 | Quellen | sources.json, claims.md | fact-checking |
| 3 | Skript | script.md (gesprochen + Bildtext) | scriptwriting, viral-hooks |
| 4 | Storyboard | storyboard.md, timeline.json | storyboard-creator |
| 5 | Visuelles Konzept | Stil-Karte, Palette | visual-storytelling, brand-identity, color-grading |
| 6 | Figurendesign | characters/*.json, Model Sheet | character-consistency |
| 7 | Szenen | Szenen-Layouts | 2d/3d-animation, motion-graphics |
| 8 | Animation | video.html / Remotion-Komp. | motion-graphics, character-animation |
| 9 | Kamera | Kamerapfade | cinematic-direction |
| 10 | Voiceover | vo_*.mp3 + STT-Prüfung | voiceover-sync, voice-direction |
| 11 | Synchronisation | timing.json | voiceover-sync |
| 12 | Sounddesign | sfx/, mix.wav (−14 LUFS) | sound-effects-design |
| 13 | Animierte Untertitel | Untertitel-Layer, .srt | animated-subtitles |
| 14 | Übergänge | Übergänge auf Beats | cinematic-direction |
| 15 | Rendering | stumm.mp4 → final.mp4 | video-rendering |
| 16 | Qualitätskontrolle | QC-Bericht | video-quality-control |
| 17 | Fehlerkorrektur | korrigierte Version, erneute QC | alle betroffenen |
| 18 | Export | final.mp4, cover.png, post.md, Paket | tiktok/youtube-production, asset-management |
Schritte überspringen, wenn nicht nötig (z. B. keine Figur → 6 entfällt), aber begründen.

## Schritt 4: Qualitätsstandards (Abnahmekriterien)
- Keine Diashow: jede Szene hat Bewegung; Standbilder > 2,5 s nur bewusst.
- Keine Amateur-Animation: Easing, Staffelung, Antizipation, konsistente Bewegungssprache.
- Kein abgeschnittener Text; Safe Zones eingehalten.
- Audio synchron (±2 Frames), Sprache verständlich, −14 LUFS, TP ≤ −1 dBTP.
- Vertikal: 1080×1920, 9:16, 30 fps (60 bei schneller Action), MP4, H.264, AAC. Horizontal: 1920×1080 oder 3840×2160.
- Fakten belegt, Lizenzen dokumentiert, KI-Inhalte gekennzeichnet.

## Schritt 5: Koordination
- Mit Probe arbeiten: Probeframes/kurzer Testrender vor dem Vollrender.
- Zeit/Kosten vorab schätzen (Renderzeit pro Frame messen; TTS-Zeichen zählen).
- Zwischenergebnisse dem Nutzer zeigen, wenn Entscheidungen offen sind (Stil, Stimme).
- Abschluss: QC-Skript + Sichtprüfung → kurzer ehrlicher Bericht (Messwerte, Verbrauch, offene Punkte).

## Häufige Fehler
- Alle Skills laden statt der nötigen → Verzettelung.
- Vollrender ohne Probe → Stunden verloren.
- "Fertig" melden ohne QC.

## Abschlussprüfung
- [ ] Alle gewählten Pipeline-Schritte erledigt oder begründet übersprungen.
- [ ] `qc.py` bestanden + Sichtprüfung dokumentiert.
- [ ] Kosten/Verbrauch berichtet, Lizenzen dokumentiert.
- [ ] Dateien gesichert/übergeben (Cloud-Container sind flüchtig).
