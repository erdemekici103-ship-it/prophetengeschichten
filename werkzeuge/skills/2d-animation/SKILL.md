---
name: 2d-animation
description: "2D-Animation für Kurzvideos: Vektor-Figuren und Szenen in SVG/Canvas, Cut-out-Animation (Rig aus Einzelteilen), Flat-Design, Cartoon, Papier-/Collage-Look, animierte Hintergründe und Kamerafahrten im 2D-Raum. Verwenden für Cartoon-Videos, Maskottchen-Szenen, Erklärfilme im Flat-Stil, 2D-Kamera (Pan/Zoom/Parallax) und wenn schnell produzierbare, abwechslungsreiche Animationen gebraucht werden (2d animation, cartoon, cut-out, svg animation)."
---

# 2D-Animation

## Wann aktivieren
- Figuren/Maskottchen sollen sich bewegen (gehen, winken, reden, reagieren).
- Szenen im Cartoon-, Flat-, Collage- oder Papier-Stil.
- Schnelle Produktion mit hoher Variation (Stilwechsel pro Video).

## Technik-Auswahl
- **SVG + JS (Standard)**: Figuren als Gruppen (`<g id="armL">`) mit `transform-origin` an Gelenken; Zeitsteuerung über `renderAt(t)`.
- **Canvas 2D**: viele Partikel, prozedurale Hintergründe, Pinsel-/Papiertexturen.
- **Lottie**: fertige oder selbst erstellte Animationen; per Frame seeken.
- **Remotion**: wenn Serie/Datenbindung/Props-gesteuert.
- Stilvielfalt: Flat (klare Flächen), Line-Art (Stroke-Draw), Collage (Foto-Ausschnitte mit Papierkanten – nur lizenzierte Bilder), Papier (Textur + leichtes Boiling), Pixel-Art (Nearest-Neighbor skalieren), Kreide/Tafel.

## Workflow
1. Stil wählen und **Stil-Karte** festhalten (Palette, Linienstärke, Schattenart, Textur) – `brand-identity`, `character-consistency`.
2. Figur als **Rig** bauen: Körper, Kopf, Augen (Blinzeln), Mund (3–6 Mundformen für Lippensync), Arme/Beine je 2 Segmente.
3. **Posen-Bibliothek**: idle, sprechen, zeigen, staunen, lachen, denken (je eine Funktion `pose(name, w)`).
4. **Bewegungsprinzipien** anwenden: Squash & Stretch, Antizipation, Follow-through, Overlap, Arcs, Slow-in/Slow-out, sekundäre Aktion.
5. **Kamera** in 2D: Weltgruppe skalieren/verschieben; Parallax mit 3–5 Ebenen (Faktor 0.2/0.5/1/1.3).
6. **Idle-Leben**: Atmen (scaleY 1±0.015, 3 s), Blinzeln alle 2–5 s (deterministische Liste), leichtes Schwanken.
7. Mundformen aus Wort-/Phonem-Timing setzen (siehe `voiceover-sync`).
8. Testframes → Vollrender.

## Best Practices
- Konstante Lichtrichtung; Schatten als halbtransparente Fläche, nicht Blur-Orgie.
- Konturen gleichmäßig (z. B. 6 px bei 1080 Breite), bei Zoom `vector-effect: non-scaling-stroke` bewusst ein/aus.
- Pseudo-Zufall mit Seed (z. B. mulberry32) – identisches Ergebnis bei jedem Render.
- "Boiling" (Linienzittern) mit 8–12 fps Schrittwechsel, nicht jede Frame.

## Beispiel: Gelenk-Rotation mit Overlap
```js
function armWave(t){ const a=Math.sin(t*6)*25; 
  armU.setAttribute('transform',`rotate(${a} 0 0)`);
  armL.setAttribute('transform',`rotate(${Math.sin(t*6-0.6)*35} 0 60)`); }
```

## Häufige Fehler
- Puppen-Look: alle Teile bewegen sich synchron → Phasenversatz einbauen.
- Falscher Drehpunkt (Arm dreht um Mitte statt Schulter).
- Figur steht still während Voiceover → mind. Idle + Mund + Gesten.
- Stilmix innerhalb einer Szene (Flat-Figur auf Fotohintergrund ohne Bearbeitung).

## Abschlussprüfung
- [ ] Mind. 3 Bewegungsprinzipien sichtbar umgesetzt.
- [ ] Gelenke drehen um die richtigen Punkte, keine Lücken an Gelenken.
- [ ] Blinzeln/Atmen vorhanden, Mund passt zur Stimme.
- [ ] Stil konsistent mit Stil-Karte.

## Zusammenspiel
`character-consistency`, `character-animation`, `visual-storytelling`, `cinematic-direction` → **2d-animation** → `motion-graphics` (Overlays) → `video-rendering`.
