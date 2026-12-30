---
name: tiktok-production
description: "Komplette Produktion vertikaler Kurzvideos für TikTok, Instagram Reels und YouTube Shorts: Formatentwicklung, Hook in den ersten 1–2 Sekunden, Safe Zones, Untertitel, Tempo, Loop, Länge, Cover, Caption, Hashtags und Upload-Paket. Verwenden für jedes 9:16-Kurzvideo, Serienformate (Quiz, Würdest du lieber, Fakten, Geschichten) und Kanalplanung (tiktok, reels, shorts, vertical video)."
---

# TikTok Production

## Wann aktivieren
- Jedes vertikale Kurzvideo (TikTok, Reels, Shorts).
- Neue Serie/Format für einen Kanal.

## Technische Vorgaben
- 1080×1920, 30 fps (60 bei schneller Action), H.264 + AAC, −14 LUFS.
- **Safe Zones** (bei 1080×1920): oben 0–220 px (Suchleiste/Tabs), unten 1540–1920 px (Caption, Musik, Buttons), rechts 900–1080 px ab y≈700 (Like/Kommentar/Share-Spalte). Wichtiges zentral zwischen y 260 und 1500, x 60–900.
- Länge: Format bestimmt sie; 15–35 s für schnelle Formate, 45–70 s für Quiz/Serien mit mehreren Runden. Nicht strecken.

## Workflow
1. **Format-Karte**: Wiederkehrende Struktur (z. B. Intro-Frage → 5 Runden → Reveal → CTA-Frage), Kennfarbe, Maskottchen-Rolle.
2. **Hook** (0–1,5 s): Bewegung + direkte Frage/Spannung; kein Logo-Intro (→ `viral-hooks`).
3. **Retention-Struktur**: offene Schleifen, Countdown, Punktestand, Mid-Video-Twist (→ `retention-optimization`).
4. **Produktion**: Storyboard → Voiceover → Animation → Untertitel (→ `animated-subtitles`) → SFX (→ `sound-effects-design`). Musik nur, wenn Nutzer es wünscht (ggf. später in der App).
5. **Loop**: Ende so gestalten, dass es nahtlos zum Anfang passt oder zum Kommentieren auffordert.
6. **Paket**: `final.mp4`, `cover.png` (1080×1920, Titel im mittleren Bereich), `post.md` (Caption ≤ 150 Zeichen Kern, 3–5 relevante Hashtags, Kommentar-Frage, Hinweis bei KI-Inhalten: TikTok-Label "KI-generiert" setzen, wenn realistisch wirkende KI-Inhalte enthalten sind).
7. QC → Übergabe.

## Best Practices
- Interaktion einbauen: "Schreib A oder B in die Kommentare", Pause-Momente ("Stopp das Video, wenn …").
- Serien nummerieren (Teil 1, #01) → Profilbesuche.
- Text groß, kurz, in Safe Zone; Untertitel immer (viele schauen ohne Ton).
- Keine erfundenen Fakten/Statistiken; Quizantworten vorher prüfen (`fact-checking`).

## Häufige Fehler
- Wichtiger Text unter der Caption/hinter den Buttons.
- Langsamer Einstieg (Begrüßung, Logo).
- Lizenzierte Musik eingebrannt, die TikTok stummschaltet.

## Abschlussprüfung
- [ ] Safe Zones eingehalten (Overlay-Check mit Raster).
- [ ] Hook in ≤ 1,5 s sichtbar und hörbar.
- [ ] Untertitel korrekt und synchron.
- [ ] Paket (Video, Cover, Text) vollständig.

## Zusammenspiel
Orchestriert von `creative-production-orchestrator`; nutzt `viral-hooks`, `retention-optimization`, `animated-subtitles`, `thumbnail-design`, `seo-optimization`, `video-quality-control`.
