---
name: storyboard-creator
description: "Storyboards und Shotlisten für Kurz- und Langvideos erstellen: Szenen mit Zeitcode, Bildbeschreibung, Kamera, Bewegung, Text-Overlay, Voiceover-Zeile, Sound und Übergang – als Markdown/JSON-Timeline plus optional gerenderte Vorschau-Frames (Animatic). Verwenden vor jeder Videoproduktion, nach dem Skript und vor der Animation (storyboard, shot list, animatic, scene breakdown)."
---

# Storyboard Creator

## Wann aktivieren
- Skript ist fertig, Umsetzung beginnt.
- Kunde/Nutzer soll Ablauf vor dem Rendern freigeben.

## Ausgabeformat
1. `storyboard.md` – lesbar für Menschen (Tabelle).
2. `timeline.json` – maschinenlesbar, steuert die Animation:
```json
{"fps":30,"size":[1080,1920],"scenes":[
 {"id":"s1","start":0.0,"end":2.8,"purpose":"Hook","visual":"Kiko springt ins Bild, Frage poppt auf",
  "camera":"Push-in 1.0→1.08","text":"Würdest du lieber …?","vo":"intro.mp3","sfx":["whoosh@0.1","pop@0.6"],
  "transition_out":"whip-left"}]}
```

## Workflow
1. Skript in **Beats** teilen (1 Aussage = 1 Beat).
2. Zeiten aus echter Voiceover-Dauer bzw. Wort-Timestamps setzen (vorher Schätzung: 2,5 Wörter/s Deutsch).
3. Je Beat: visuelle Idee (`visual-storytelling`), Einstellung/Kamera (`cinematic-direction`), Overlay-Text (max. 6 Wörter), Sound-Akzente.
4. Hook-Prüfung: Die ersten 1–2 s zeigen Bewegung + Frage/Konflikt (`viral-hooks`).
5. **Animatic**: Schlüsselbild pro Szene rendern (Screenshot bei Szenenmitte) und als Kontaktbogen zeigen (ImageMagick `montage` oder FFmpeg `tile`).
6. Freigabe einholen, wenn Nutzer Mitsprache wünscht; sonst dokumentieren und weiter.

## Best Practices
- Kurzvideo: Szenenwechsel/Bewegungswechsel alle 1,5–3 s.
- Für jede Szene das *Warum* notieren – Szenen ohne Zweck streichen.
- Varianz einplanen (Einstellungsgrößen, Farben, Tempo).
- Endkarte/Loop-Punkt planen (letzter Frame leitet in ersten über → höhere Wiedergabe).

## Häufige Fehler
- Zeiten geraten statt aus Audio gemessen → Sync-Probleme.
- Zu viel Text pro Szene.
- Kein Plan für Übergänge.

## Abschlussprüfung
- [ ] Jede Sekunde des Videos ist durch eine Szene abgedeckt (keine Lücken/Überlappungen).
- [ ] Jede Szene hat Zweck, Visual, Kamera, Übergang.
- [ ] Animatic-Kontaktbogen erzeugt.

## Zusammenspiel
`scriptwriting` → `visual-storytelling` → **storyboard-creator** → `motion-graphics`/`2d-animation`/`3d-animation`, `voiceover-sync`, `sound-effects-design`.
