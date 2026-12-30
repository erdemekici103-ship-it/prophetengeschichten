---
name: higgsfield-integration
description: "Einbindung von Higgsfield (kommerzieller KI-Dienst für Bild- und Videogenerierung, Kamerabewegungen, Effekte) in eine Produktion – nur mit Konto, Zustimmung und offizieller Dokumentation des Nutzers. Verwenden, wenn der Nutzer Higgsfield erwähnt oder KI-generierte Videoclips/Kamerafahrten aus Bildern wünscht und Higgsfield nutzen will (higgsfield, ai video generation, image to video)."
---

# Higgsfield Integration

## Grundsätze (verbindlich)
- Higgsfield ist ein **kostenpflichtiger** Dienst (Credits/Abo). **Kein Aufruf ohne ausdrückliche Zustimmung des Nutzers** zu Kosten und Umfang.
- **Keine Endpunkte, Parameter oder Modellnamen erfinden.** Nur verwenden, was in der aktuellen offiziellen Higgsfield-Dokumentation steht oder der Nutzer bereitstellt. Ist nichts verifizierbar: das transparent sagen.
- API-Schlüssel nur über sicheren Mechanismus (Umgebungsvariable/Credential-Store der Umgebung), nie im Chat, Code oder Repo.
- Erzeugte Inhalte kennzeichnen (KI-generiert) und Nutzungsbedingungen von Higgsfield beachten (kommerzielle Nutzung, Rechte an Eingabebildern).

## Wann aktivieren
- Nutzer will realistisch wirkende/filmische KI-Clips (Bild → Video, Kamerabewegungs-Presets).
- Ergänzung zu selbst animierten Szenen (z. B. B-Roll).

## Workflow
1. **Bedarf prüfen**: Kann das Ziel kostenlos lokal erreicht werden (2D/3D/Motion Graphics)? Wenn ja, das zuerst vorschlagen.
2. **Zugang klären**: Hat der Nutzer ein Konto/API-Zugang? Weg der Nutzung: Web-Oberfläche (Nutzer erzeugt selbst, wir liefern Prompts + Referenzbilder) oder API (nur mit offizieller Doku).
3. **Kostenschätzung** vor jedem Lauf: Anzahl Clips × Credits laut offizieller Preisliste; Nutzer bestätigen lassen.
4. **Prompt-Paket** vorbereiten: Referenzbild (aus `character-consistency`), Bewegungsbeschreibung, Kamerabewegung, Dauer, Seitenverhältnis 9:16, Stil-Suffix.
5. Ergebnisse herunterladen, in `assets/ai/` mit Metadaten (Prompt, Datum, Kosten, Quelle) speichern (`asset-management`).
6. **Prüfen**: Figurenkonsistenz, Artefakte (Hände, Gesichter, Text), Flackern; unbrauchbare Clips nicht schönreden.
7. Einbau über `ffmpeg-video-editing`, Farbangleich `color-grading`.

## Häufige Fehler
- Erfundene API-Aufrufe → schlagen fehl oder richten Kosten an.
- Viele Generierungen "auf Verdacht" → Credits verbraucht.
- KI-Clips mit realen Personen/Marken ohne Rechte.

## Abschlussprüfung
- [ ] Zustimmung zu Kosten dokumentiert.
- [ ] Alle verwendeten Endpunkte/Funktionen stammen aus offizieller Quelle.
- [ ] Metadaten je Clip gespeichert, KI-Kennzeichnung vorgesehen.

## Zusammenspiel
`image-generation` (Startbilder), `character-consistency` → **higgsfield-integration** → `ffmpeg-video-editing`, `color-grading`, `video-quality-control`.
