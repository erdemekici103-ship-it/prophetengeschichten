---
name: sound-effects-design
description: "Sound-Design mit Soundeffekten für Videos: SFX-Plan (Whoosh, Pop, Klick, Tick, Ding, Impact, Riser, Ambience), Platzierung auf Bild-Ereignisse, Pegel unter Sprache, eigene SFX-Bibliothek, Erzeugung per ElevenLabs Sound Generation oder lokale Synthese (FFmpeg/Python) und Lizenznachweis. Verwenden, wenn ein Video Soundeffekte, akustische Akzente oder Atmosphäre braucht. Ergänzt den offiziellen Skill 'sound-effects' (API-Details) um Platzierung und Mischung (sfx, sound design, audio accents)."
---

# Sound Effects Design

Name bewusst `sound-effects-design`, um den offiziellen ElevenLabs-Skill `sound-effects` nicht zu überschreiben.

## Wann aktivieren
- Animationen brauchen hörbare Akzente (Pop-ins, Übergänge, Reveals, Timer).
- Video wirkt "leer" ohne Musik (Musik fügt der Nutzer ggf. selbst in der App hinzu).

## Quellen (Reihenfolge)
1. **Eigene Bibliothek** (`library/sfx/`) – wiederverwenden spart Kosten und schafft Wiedererkennung.
2. **Lokale Synthese** kostenlos: z. B. Klick/Tick per FFmpeg `aevalsrc`, Sinus-Ding mit Abklingen, Rausch-Whoosh mit Filter-Sweep.
3. **ElevenLabs Sound Generation** (`/v1/sound-generation`, verbraucht Kontingent) für komplexe Klänge; Prompt präzise ("short cartoon pop, dry, no reverb, 0.3 seconds").
4. CC0-Quellen nur mit Lizenznachweis.

## Workflow
1. **SFX-Plan** aus Storyboard: Ereignis → Klangtyp → Zeit (Frame) → Pegel.
2. Prinzipien: Whoosh *vor* dem Übergang beginnen (Peak am Schnitt), Pop auf erstes sichtbares Frame, Ding auf Reveal, Tick pro Sekunde im Countdown, Impact auf Betonung.
3. **Dichte**: max. ~1 Akzent pro 0,5 s; nicht jedes Element vertonen.
4. **Pegel**: SFX 8–14 dB unter Sprache in Überlappungen; Ducking nicht nötig, wenn Pegel stimmt.
5. Einheitliche Klangfamilie (gleicher "Charakter": cartoonig vs. realistisch).
6. Mix (`adelay`, `amix normalize=0`) → Lautheit −14 LUFS gesamt.

## Beispiel lokale Synthese
```bash
# Tick (5 ms Klick mit schneller Hüllkurve)
ffmpeg -f lavfi -i "aevalsrc='sin(2*PI*2000*t)*exp(-t*400)':d=0.08:s=48000" tick.wav
# Ding (Glocke, 2 Teiltöne)
ffmpeg -f lavfi -i "aevalsrc='(sin(2*PI*1320*t)+0.5*sin(2*PI*2640*t))*exp(-t*4)*0.5':d=1.2:s=48000" ding.wav
```

## Häufige Fehler
- SFX überdecken Sprache.
- Zu viele verschiedene Klänge → unruhig.
- Generierte SFX mit Stille am Anfang → versetzt (vorher `silenceremove=start_periods=1:start_threshold=-50dB`).

## Abschlussprüfung
- [ ] Jeder SFX liegt ±1 Frame auf seinem Ereignis.
- [ ] Sprache überall verständlich.
- [ ] Herkunft/Lizenz jedes SFX dokumentiert.

## Zusammenspiel
`storyboard-creator` → **sound-effects-design** ← `voiceover-sync`; API: `sound-effects`; Mischung: `ffmpeg-video-editing`, `sound-design`.
