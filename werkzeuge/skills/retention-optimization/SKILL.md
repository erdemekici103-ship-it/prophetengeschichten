---
name: retention-optimization
description: "Zuschauerbindung über die ganze Videolänge maximieren: offene Schleifen, Mustertrennung (Pattern Interrupts), Tempo-Kurve, Mini-Payoffs, Countdown/Punktestand, Mid-Roll-Twist, Loop-Ende, Kommentar-Trigger, und Analyse von Retention-Kurven (Absprungstellen finden und beheben). Verwenden beim Skript/Storyboard und bei der Auswertung veröffentlichter Videos (retention, watch time, pacing, audience retention)."
---

# Retention Optimization

## Wann aktivieren
- Skript/Storyboard steht → Bindungs-Check.
- Analytics zeigen Absprünge an bestimmten Stellen.

## Werkzeuge
- **Offene Schleife**: Frage am Anfang, Antwort am Ende ("Die letzte Frage ist die schwerste").
- **Fortschritt sichtbar**: "Frage 3/5", Punktestand, Fortschrittsbalken.
- **Pattern Interrupt** alle 3–6 s: Kameraänderung, Farbwechsel, Sound-Akzent, Figurenreaktion.
- **Mini-Payoffs**: kleine Belohnungen (Reveal je Runde) statt alles am Ende.
- **Eskalation**: Schwierigkeit/Absurdität steigt.
- **Interaktion**: "Entscheide in 3 Sekunden", "Schreib deine Antwort".
- **Loop-Ende**: letzter Satz führt in den Anfang ("… und deshalb fragen wir:" → Start).
- **Keine Füllzeit**: jede Sekunde trägt Info, Emotion oder Spannung.

## Workflow
1. Skript mit Zeitachse durchgehen; jede Stelle > 4 s ohne neues Ereignis markieren.
2. Für jede Markierung Interrupt oder Kürzung wählen.
3. Spannungskurve skizzieren (Hook hoch, kleiner Dip, steigend, Höhepunkt kurz vor Ende).
4. Nach Veröffentlichung (wenn Nutzer Daten liefert): Absprungpunkte mit Storyboard abgleichen → Ursache (zu langsam, unklar, Versprechen eingelöst?) → Regel für nächste Folge.

## Regeln
- Keine falschen Versprechen ("am Ende passiert X", wenn nicht).
- Nur echte Analytics-Daten interpretieren; nichts erfinden.

## Häufige Fehler
- Höhepunkt zu früh → Rest wird übersprungen.
- Lange Outros/CTAs.
- Gleichförmiges Tempo.

## Abschlussprüfung
- [ ] Keine Lücke > 4 s ohne visuelles/akustisches Ereignis (Kurzvideo).
- [ ] Offene Schleife wird eingelöst.
- [ ] Ende ≤ 3 s nach letztem Payoff.

## Zusammenspiel
`viral-hooks` → **retention-optimization** → `storyboard-creator`, `cinematic-direction`; Psychologie: `psychology-content`.
