---
name: character-consistency
description: "Figuren über alle Szenen, Videos und Plattformen hinweg identisch halten: Model Sheets, Charakter-Bibel, feste Proportionen, Farbwerte, Kleidung, Mimik-Set, Stimme und Persönlichkeit; auch für KI-Bildgenerierung (Referenzbilder, fester Stil-Suffix, Seeds). Verwenden bei Maskottchen, Serienfiguren, wiederkehrenden Charakteren oder wenn eine Figur 'jedes Mal anders aussieht' (character consistency, model sheet, character bible, mascot)."
---

# Character Consistency

## Wann aktivieren
- Eine Figur erscheint in mehr als einer Szene oder einem Video (z. B. Kanal-Maskottchen).
- Neue Figur wird entworfen, die wiederkehren soll.
- KI-Bilder/Videos sollen dieselbe Figur zeigen.

## Charakter-Bibel (Datei `characters/<name>.md` + `<name>.json` im Projekt)
- **Identität**: Name, Rolle, Persönlichkeit (3 Adjektive), Sprechweise, Catchphrase.
- **Proportionen**: Kopf-zu-Körper-Verhältnis (z. B. 1:1,2 Chibi), Augenabstand, Größe relativ zu anderen Figuren.
- **Farben**: exakte Hex-Werte (Haut/Fell, Haupt-, Akzent-, Kontur-, Schattenfarbe).
- **Formsprache**: rund = freundlich, eckig = stabil/streng, spitz = gefährlich.
- **Fixe Merkmale** (unverwechselbar): z. B. Antenne, Narbe, Schal – mind. 2.
- **Mimik-Set**: neutral, freude, staunen, denken, traurig, verschmitzt (als Code-Parameter oder Bilder).
- **Stimme**: ElevenLabs Voice-ID, Modell, Settings (stability, style), Tags.
- **Do/Don't**: was die Figur nie tut/trägt.

## Workflow
1. Figur als **parametrischer Code** (SVG-Funktion `drawKiko({expr, pose, scale})`) oder als Referenz-Sheet (Front/¾/Seite/Rückseite) anlegen.
2. Model Sheet rendern (PNG) und im Projekt speichern – Quelle der Wahrheit.
3. Jede neue Szene: Figur aus derselben Quelle erzeugen, **nie neu zeichnen**.
4. Bei KI-Generierung: Referenzbild(er) mitgeben, fixen Stil-Suffix verwenden, Seed notieren, Ergebnis gegen Sheet prüfen (Farben per Pipette, Merkmale abhaken).
5. Vergleichs-Kontaktbogen: neue Szene neben Model Sheet.

## Best Practices
- Eine Datei/Funktion = eine Figur; Varianten über Parameter, nicht Kopien.
- Farbwerte zentral (`palette.json`), nie hart codiert in Szenen.
- Silhouetten-Test: Figur schwarz gefüllt muss erkennbar bleiben.
- Bei Vielfalt (unterschiedliche Figuren): klare Unterscheidung über Silhouette + Farbe, nicht nur Kleidung.

## Häufige Fehler
- Farben driften (leicht anderes Blau) → Hex aus palette.json.
- Proportionen wechseln je Szene durch freie Skalierung nur einer Achse.
- KI-Bilder ohne Referenz → andere Figur jedes Mal.
- Stimme wechselt Modell/Settings zwischen Folgen.

## Abschlussprüfung
- [ ] Figur stammt aus der zentralen Quelle.
- [ ] Hex-Werte stichprobenartig gemessen = Bibel.
- [ ] Alle fixen Merkmale sichtbar.
- [ ] Stimme-ID und Settings identisch zur Bibel.

## Zusammenspiel
`brand-identity` (Palette) → **character-consistency** → `character-animation`, `2d-animation`, `3d-animation`, `image-generation`, `voice-direction`; geprüft durch `video-quality-control`.
