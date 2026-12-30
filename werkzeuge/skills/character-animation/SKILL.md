---
name: character-animation
description: "Figuren glaubwürdig spielen lassen: Acting, Posen, Gesten, Mimik, Blinzeln, Atmen, Gehzyklen, Reaktionen und Lippensynchronität zu Voiceover – in SVG/Canvas, Lottie, Remotion oder Three.js. Verwenden, wenn eine Figur sprechen, reagieren, gehen, zeigen oder Emotionen zeigen soll (character animation, lip sync, acting, walk cycle, expressions)."
---

# Character Animation

## Wann aktivieren
- Figur spricht (Lippensync) oder reagiert auf Inhalte.
- Gestik/Mimik soll Aussagen unterstützen.
- Geh-, Lauf-, Spring- oder Tanzbewegungen.

## Workflow
1. **Acting-Plan** pro Satz: Emotion, Hauptgeste, Blickrichtung, Höhepunktwort (aus Skript/Wort-Timestamps).
2. **Key Poses** setzen (Extreme), dann **Breakdowns**, dann Zwischenbewegung über Easing.
3. **Antizipation** vor großen Gesten (kleine Gegenbewegung 0.1–0.2 s).
4. **Overlap/Follow-through**: Antennen, Ohren, Haare, Schal schwingen nach (gedämpfte Feder: `x'' = -k(x-target) - d x'`, fester Zeitschritt).
5. **Lippensync**:
   - Einfach: Mund offen ∝ RMS-Lautstärke des Voiceovers pro Frame (aus WAV vorab berechnet, geglättet 40–60 ms).
   - Besser: Visemes aus Wort-Timestamps (ElevenLabs `with-timestamps` Zeichen-Timing): A/E/I offen, O/U rund, M/B/P geschlossen, F/V Zähne.
   - Mund schließt in Pausen > 120 ms.
6. **Blinzeln** 2–5 s Abstand, 0.12–0.18 s Dauer, deterministische Liste; Doppelblinzeln selten.
7. **Blick**: Augen führen, Kopf folgt 2–4 Frames später.
8. **Idle** nie leer: Atmen, Gewicht verlagern.

## Best Practices
- Gesten auf das betonte Wort legen, Start 2–4 Frames *vor* dem Wort.
- Max. eine große Geste pro Satz.
- Gehzyklus: Kontakt–Down–Passing–Up; 12–16 Frames pro Schritt bei 30 fps (Cartoon).
- Emotionen über Augenbrauen + Mundwinkel + Körperhaltung, nicht nur Mund.

## Beispiel: Lautstärke → Mundöffnung
```python
# Python: RMS je Frame aus WAV (30 fps) → mouth.json
import wave, numpy as np, json
w=wave.open('vo.wav'); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
hop=sr//30; rms=[float(np.sqrt(np.mean(a[i:i+hop]**2))) for i in range(0,len(a),hop)]
m=max(rms) or 1; json.dump([round(min(1,(r/m)**0.6),3) for r in rms],open('mouth.json','w'))
```

## Häufige Fehler
- Mund bewegt sich gleichmäßig "Klappe auf/zu" unabhängig von Sprache.
- Augen starr → wirkt tot.
- Alle Gesten gleich lang/gleich stark.
- Federn ohne festen Zeitschritt → unterschiedliche Renders.

## Abschlussprüfung
- [ ] Mund geschlossen in Pausen, offen bei Silben (Stichprobe 5 Stellen).
- [ ] Blinzeln vorhanden, nicht periodisch-mechanisch.
- [ ] Jede Geste hat Antizipation und Ausklang.
- [ ] Emotion passt zum gesprochenen Inhalt.

## Zusammenspiel
`character-consistency` → **character-animation** ← `voiceover-sync` (Timing); Umsetzung in `2d-animation`/`3d-animation`; Kontrolle `video-quality-control`.
