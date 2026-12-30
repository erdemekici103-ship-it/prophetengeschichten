---
name: automated-production
description: "Videoproduktion automatisieren: datengetriebene Vorlagen (JSON/CSV → Szenen), Skripte für Voiceover-Erzeugung, Timing, Rendern, Mischen und Export als reproduzierbare Pipeline (Node/Python/Shell, Makefile), mit Kostenkontrolle für bezahlte APIs und Logs. Verwenden, wenn Serienformate wiederholt produziert werden, ein Workflow 'auf Knopfdruck' laufen soll oder viele ähnliche Videos entstehen (automation, pipeline, template video, programmatic video)."
---

# Automated Production

## Wann aktivieren
- Ein Format wird regelmäßig produziert (z. B. täglich Quiz).
- Inhalte liegen als Daten vor (Fragen, Fakten, Listen).
- Manuelle Schritte sollen reproduzierbar werden.

## Architektur (Projektordner)
```
format/
  template/video.html     # liest episode.json, stellt renderAt(t) bereit
  episodes/ep07.json      # Inhalte (Texte, Antworten, Farben)
  pipeline/
    01_validate.py        # Schema + Fakten-Flags prüfen
    02_voice.py           # TTS (bezahlt → Kostenvoranschlag + Freigabe)
    03_timing.py          # Wort-Timestamps → timeline.json
    04_sfx.py             # SFX aus Bibliothek wählen/platzieren
    05_render.sh          # render_html.js + Mix + Mux
    06_qc.py              # ffprobe, Lautheit, Kontaktbogen
  out/ep07/…              # Ergebnisse + log.txt
```

## Workflow
1. Manuell **ein** perfektes Video bauen; dann erst verallgemeinern.
2. Variable Teile in `episode.json` auslagern; Schema definieren (Pflichtfelder, Max-Längen für Text).
3. Jeder Schritt idempotent: Ausgabe vorhanden und Eingabe unverändert (Hash) → überspringen (Caching spart TTS-Kosten).
4. **Kostenwächter**: vor bezahlten Aufrufen Zeichenzahl/Credits berechnen, mit Kontingent vergleichen, bei Überschreitung abbrechen. Kein bezahlter Dienst ohne Zustimmung des Nutzers.
5. Fehler laut: Pipeline stoppt mit klarer Meldung; nie still weiterrendern.
6. Log mit Zeiten, Kosten, Messwerten (Dauer, LUFS) je Episode.
7. QC automatisch + Stichprobe durch Ansehen.

## Best Practices
- Geheimnisse (API-Schlüssel) nur aus Umgebungsvariablen/sicherem Speicher, nie im Code/JSON.
- Versionierte Vorlagen (template v1, v2) – alte Folgen bleiben reproduzierbar.
- Parallelisierung nur bis CPU-Kerne (`nproc`).

## Häufige Fehler
- Automatisieren bevor das Format funktioniert.
- TTS jedes Mal neu erzeugen → unnötige Kosten.
- Kein Längen-Check → Text läuft aus dem Bild.

## Abschlussprüfung
- [ ] Zweimal hintereinander ausgeführt → identisches Ergebnis, zweiter Lauf ohne neue API-Kosten.
- [ ] Schema-Validierung fängt zu lange Texte ab.
- [ ] Log enthält Kosten und Messwerte.

## Zusammenspiel
**automated-production** steuert `voiceover-sync`, `video-rendering`, `batch-production`, `asset-management`, `video-quality-control`.
