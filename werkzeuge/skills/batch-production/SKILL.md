---
name: batch-production
description: "Viele Videos effizient in Serie produzieren: Content-Kalender in Daten (CSV/JSON), Vorlagen, parallele Renders, Warteschlange, Kosten- und Kontingentplanung (z. B. ElevenLabs-Zeichen), Stichproben-QC und Variation, damit Serienfolgen nicht identisch wirken. Verwenden, wenn mehrere Folgen/Varianten auf einmal entstehen sollen (batch, bulk videos, series production, content calendar)."
---

# Batch Production

## Wann aktivieren
- Mehrere Folgen auf einmal (z. B. 7 Videos für eine Woche).
- Varianten (A/B-Hooks, Sprachen, Formate 9:16 + 16:9).

## Workflow
1. **Kalender** als `batch.csv`: id, format, thema, hook, status, kosten_geschaetzt.
2. **Inhalte prüfen** vor Produktion (Fakten, Längen, Wiederholungen zwischen Folgen) → `fact-checking`.
3. **Kosten planen**: Summe TTS-Zeichen/Credits aller Folgen vs. verbleibendes Kontingent; Nutzer bei bezahlten Diensten vorher informieren.
4. **Pipeline** aus `automated-production` je Zeile ausführen; Renders parallel bis `nproc` (3D: weniger, RAM beachten).
5. **Variation** erzwingen: rotierende Paletten-Akzente, Hintergründe, Kamerafolgen, Hook-Typen; Regel: zwei aufeinanderfolgende Folgen teilen nicht denselben Hook-Typ.
6. **QC**: jede Folge automatisch (ffprobe, LUFS, Dauer), mind. jede Folge per Kontaktbogen sichten; Fehlerfolgen neu, nicht "durchwinken".
7. Status in CSV aktualisieren; Ergebnis-Paket je Folge.

## Best Practices
- Erst 1 Folge komplett abnehmen, dann Rest.
- Fehler isolieren: eine kaputte Folge stoppt nicht die ganze Serie, wird aber markiert.
- Logs mit Zeiten → realistische Planung für nächste Batches.

## Häufige Fehler
- Gleicher Fehler in 20 Videos, weil keine Probe-Folge.
- Kontingent mitten im Batch aufgebraucht.
- Identische Folgen → Plattform wertet als repetitiv.

## Abschlussprüfung
- [ ] Alle Zeilen Status "fertig" oder begründet "fehlgeschlagen".
- [ ] Kostenbericht (verbraucht/verbleibend).
- [ ] Variationsregel eingehalten.

## Zusammenspiel
`automated-production` + `video-rendering` + `video-quality-control`; geplant über `creative-production-orchestrator`.
