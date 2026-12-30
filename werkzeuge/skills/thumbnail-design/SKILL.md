---
name: thumbnail-design
description: "Thumbnails und Cover für YouTube (1280×720) und TikTok/Reels/Shorts (1080×1920 Cover) gestalten: eine klare Idee, Gesicht/Figur mit Emotion, max. 3–4 Wörter, starker Kontrast, Lesbarkeit in Miniaturgröße, Serienkonsistenz und A/B-Varianten – erzeugt mit HTML/Canvas/SVG, Pillow oder ImageMagick. Verwenden für Video-Cover, Vorschaubilder und Titelbilder (thumbnail, cover image, video preview)."
---

# Thumbnail Design

## Wann aktivieren
- Jedes Video bekommt ein Cover/Thumbnail.
- Klickrate niedrig oder Serie soll einheitlich wirken.

## Vorgaben
- YouTube: 1280×720, JPG/PNG, < 2 MB. Unten rechts Zeitstempel-Overlay freihalten.
- TikTok-Cover: 1080×1920; Profilraster zeigt ca. 3:4-Ausschnitt mittig → Titel im Bereich y 500–1400 platzieren.

## Workflow
1. **Eine Idee** (Versprechen des Titels in Bild übersetzen; nicht Titel wiederholen, ergänzen).
2. Komposition: Hauptmotiv (Figur mit klarer Emotion) ⅓, Text ⅓, Kontext ⅓; max. 3 Elemente.
3. Text: 2–4 Wörter, extrafett, Kontur/Schatten; Größe so, dass bei 160 px Breite lesbar.
4. Farbe: Komplementärkontrast zum Hintergrund, Serienfarbe aus Brand-Kit.
5. **Miniaturtest**: auf 160×90 (bzw. 120×213) verkleinern und prüfen.
6. 2–3 Varianten erzeugen (verschiedene Idee, nicht nur Farbe).
7. Ehrlichkeit: Thumbnail zeigt, was im Video vorkommt.

## Beispiel (Pillow-Miniaturtest)
```python
from PIL import Image; im=Image.open('cover.png'); im.resize((120,213)).resize((360,640),Image.NEAREST).save('mini_test.png')
```

## Häufige Fehler
- Zu viel Text, zu kleine Schrift.
- Wichtiges im TikTok-Rasterausschnitt abgeschnitten.
- Irreführende Motive.

## Abschlussprüfung
- [ ] Miniaturtest bestanden (Text lesbar, Motiv erkennbar).
- [ ] Größe/Format korrekt, Datei < 2 MB (YouTube).
- [ ] Konsistent mit Serienstil.

## Zusammenspiel
`viral-hooks`, `brand-identity`, `character-consistency` → **thumbnail-design**; Statisches Design: `canvas-design`.
