---
name: video-quality-control
description: "Qualitätskontrolle vor jeder Auslieferung: automatische technische Prüfung (enthaltenes Skript qc.py: Auflösung, fps, Codecs, Lautheit −14 LUFS, True Peak, Schwarzbilder, Standbilder, Kontaktbogen) plus visuelle und inhaltliche Checkliste (abgeschnittener Text, Safe Zones, Sync, Rechtschreibung, Fakten, Lizenzen, Diashow-Effekt). Verwenden nach jedem Render und bevor ein Video als fertig gemeldet wird (quality control, QC, final check, review)."
---

# Video Quality Control

Ein Video gilt erst als fertig, wenn diese Prüfung **tatsächlich durchgeführt** und das Ergebnis ehrlich berichtet wurde.

## 1. Automatisch
```bash
python3 ~/.claude/skills/video-quality-control/scripts/qc.py out/final.mp4 --format vertical --audio ja
```
Prüft: 1080×1920 bzw. 1920×1080/4K, H.264, yuv420p, Standard-fps, AAC, −14 LUFS ±1, True Peak ≤ −1 dBTP, Schwarzbilder ≥ 0,5 s, Standbilder ≥ 2,5 s (Warnung), erzeugt Kontaktbogen. Exit 0 = technisch bestanden. (Für Videos ohne Ton: `--audio nein`.)

## 2. Visuell (Kontaktbogen + gezielte Frames ansehen)
- [ ] Kein Text abgeschnitten oder außerhalb der Safe Zone (TikTok: oben 220 px, unten 380 px, rechte Buttonspalte).
- [ ] Keine Überlappungen von Text/Figuren, die nicht gewollt sind.
- [ ] Keine leeren/fehlerhaften Frames (fehlende Fonts, kaputte Bilder, Platzhalter).
- [ ] Bewegung in jeder Szene (kein Diashow-Effekt), flüssig ohne Sprünge.
- [ ] Figuren konsistent (Farben, Merkmale).
- [ ] Farben/Kontrast lesbar, nicht zu dunkel.

## 3. Audio/Sync
- [ ] Stichproben an 3 Stellen: Bild-Ereignis vs. Wort (±2 Frames).
- [ ] Untertitel = gesprochener Text, Highlight synchron.
- [ ] Sprache verständlich, SFX nicht zu laut, keine Klicks/Verzerrung.
- [ ] Kein Audio, das nicht eigen/lizenziert ist.

## 4. Inhalt
- [ ] Rechtschreibung aller Einblendungen.
- [ ] Fakten geprüft (`fact-checking`), keine erfundenen Zahlen.
- [ ] Fiktion als Fiktion gekennzeichnet; KI-Kennzeichnung wo nötig.
- [ ] Hook vorhanden, Ende sauber (Loop/CTA).

## 5. Bericht
Kurz und ehrlich: Messwerte, was bestanden ist, was nicht, was korrigiert wurde. Bei Fehlern → beheben → erneut prüfen (Schleife), nie "fast fertig" als fertig melden.

## Häufige Fehler
- QC nur im Kopf statt mit Messung.
- Nur ersten/letzten Frame angesehen.
- Ergebnis beschönigen.

## Zusammenspiel
Letzter Schritt nach `video-rendering`; Pflicht im `creative-production-orchestrator`; Prinzip wie `verification-before-completion`.
