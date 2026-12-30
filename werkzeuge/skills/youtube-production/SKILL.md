---
name: youtube-production
description: "Produktion horizontaler YouTube-Videos (16:9, 1080p/4K) und Shorts-Ableitungen: Struktur für längere Videos, Intro-Hook, Kapitel, Retention-Kurve, B-Roll/Animation, Endcard, Thumbnail, Titel, Beschreibung, Kapitelmarken und Untertiteldatei (SRT/VTT). Verwenden für Erklärvideos, Dokus, Listen-Videos, Kompilationen und wenn aus einem Langvideo Shorts geschnitten werden sollen (youtube video, long form, chapters, end screen)."
---

# YouTube Production

## Wann aktivieren
- 16:9-Videos ab ca. 3 Minuten, Kompilationen, Dokus, Erklärvideos.
- Ableitung von Shorts aus Langvideos oder umgekehrt.

## Vorgaben
- 1920×1080 (oder 3840×2160), 24/25/30/60 fps konstant, H.264 (CRF 18) oder bei 4K hohe Bitrate, AAC 48 kHz, −14 LUFS (YouTube normalisiert auf ca. −14).
- Endscreen-Bereich: letzte 5–20 s, freie Flächen für Endscreen-Elemente einplanen.
- Untertitel als SRT/VTT zusätzlich hochladen (Barrierefreiheit, Suche).

## Workflow
1. **Titel + Thumbnail-Idee zuerst** (Versprechen), dann Skript, das es einlöst (`thumbnail-design`, `seo-optimization`).
2. **Intro (0–30 s)**: Versprechen bestätigen, Spannung aufbauen, kein langes Logo-Intro.
3. **Kapitelstruktur**: 3–7 Kapitel; jedes mit Mini-Hook am Anfang und Übergangsfrage am Ende.
4. **Visual-Varianz**: alle 5–10 s neues visuelles Ereignis (Schnitt, Grafik, Zoom, Animation).
5. **Produktion** wie Kurzvideo, aber mit ruhigerem Rhythmus und Grafik-Bausteinen (Kapitelkarten, Lower Thirds).
6. **Kapitelmarken** in Beschreibung (`00:00 Intro`, erster Eintrag muss 00:00 sein, mind. 3 Kapitel, je ≥ 10 s).
7. **Shorts-Ableitung**: stärkste 20–50 s, neu als 9:16 aufbauen (nicht nur croppen – Layout neu, `tiktok-production`).
8. QC, Export, Upload-Paket (`video.mp4`, `thumbnail.jpg` 1280×720 < 2 MB, `beschreibung.md`, `untertitel.srt`).

## Best Practices
- Retention-Dips vermeiden: keine langen Erklärblöcke ohne Bildwechsel.
- Quellen in Beschreibung bei Fakten (`fact-checking`).
- Musik nur lizenziert (eigene, CC0 oder YouTube Audio Library mit Bedingungen beachten).

## Häufige Fehler
- Titel/Thumbnail versprechen etwas, das Video nicht liefert → Absprung.
- Variable Framerate → Sync-Probleme.
- Keine Kapitel bei langen Videos.

## Abschlussprüfung
- [ ] Technische Werte per ffprobe geprüft.
- [ ] Kapitel, SRT, Thumbnail, Beschreibung vorhanden.
- [ ] Alle Fakten belegt, Quellen notiert.

## Zusammenspiel
`creative-production-orchestrator` → **youtube-production** ↔ `tiktok-production` (Ableitungen), `seo-optimization`, `thumbnail-design`, `retention-optimization`.
