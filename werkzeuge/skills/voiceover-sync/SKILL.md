---
name: voiceover-sync
description: "Voiceover erzeugen und exakt mit Bild synchronisieren: ElevenLabs TTS (eleven_v3 mit Audio-Tags für Ausdruck, multilingual_v2 für Stabilität), Zeichen-/Wort-Timestamps (with-timestamps), Prüfung per Speech-to-Text, Pausen, Timing-Datei für Animation, Lippensync-Daten und Lautheit. Verwenden für jede Vertonung und wenn Bild, Untertitel oder Mundbewegung zur Stimme passen müssen (voiceover, tts, audio sync, word timestamps, elevenlabs)."
---

# Voiceover Sync

## Kosten & Rechte
- ElevenLabs verbraucht Zeichen aus dem Nutzerkontingent. Vor großen Mengen Zeichenzahl nennen; Verbrauch nach der Produktion berichten (`GET /v1/user/subscription` → character_count/character_limit).
- Nur Stimmen nutzen, die in der Bibliothek des Nutzers sind oder die der Nutzer freigegeben hat. Keine Stimmen realer Personen ohne deren Zustimmung klonen.

## Workflow
1. **Skript sprechbar machen**: Zahlen ausschreiben wo nötig, Abkürzungen auflösen, Sätze ≤ 15 Wörter, Satzzeichen für Pausen.
2. **Modellwahl**: `eleven_v3` für Ausdruck (Tags wie `[excited]`, `[whispers]`, `[curious]`, `[surprised]`, `[laughs]` – sparsam, 1 pro Satz); `eleven_multilingual_v2` für sehr stabile, lange Texte. Monotonie-Feedback → v3 + Tags + style höher, stability niedriger.
3. **In Abschnitte erzeugen** (je Szene eine Datei) → einzelne Korrekturen billiger.
4. **Timestamps**: `POST /v1/text-to-speech/{voice_id}/with-timestamps` liefert Audio (base64) + `alignment` (Zeichen mit Start/Ende) → in Wörter gruppieren → `timing.json`.
5. **Verifizieren**: Speech-to-Text (`/v1/speech-to-text`, `model_id=scribe_v1`) gegen Skript vergleichen – falsche Aussprache, verschluckte Wörter, Tag-Text, der laut vorgelesen wurde, erkennen und neu erzeugen.
6. **Timeline bauen**: Szenen-Start = Audio-Start; Bild-Akzente 2–4 Frames vor betontem Wort; Pausen zwischen Abschnitten 150–400 ms (Kurzvideo knapp).
7. **Mix**: Abschnitte per `adelay` platzieren, `amix normalize=0`, dann loudnorm −14 LUFS + `alimiter … level=false`.
8. **Sync-Test**: 3 Stellen im fertigen Video prüfen (Bild-Ereignis vs. Wort-Zeit, Toleranz ±2 Frames).

## Beispiel (Python, Wörter aus Zeichen-Alignment)
```python
def words(al):
    out=[];w='';s=None
    for ch,st,en in zip(al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']):
        if ch.isspace():
            if w: out.append({'w':w,'s':s,'e':pe}); w=''
        else:
            if not w: s=st
            w+=ch; pe=en
    if w: out.append({'w':w,'s':s,'e':pe})
    return out
```

## Häufige Fehler
- Timing geschätzt statt gemessen.
- Audio-Tags in multilingual_v2 → werden mitgesprochen.
- Zu viele Tags → überdreht/unnatürlich.
- Unterschiedliche Lautstärke zwischen Abschnitten → pro Abschnitt normalisieren vor dem Mix.

## Abschlussprüfung
- [ ] STT-Transkript stimmt mit Skript überein (Abweichungen begründet).
- [ ] timing.json vorhanden, Animation nutzt sie.
- [ ] −14 LUFS ±1, TP ≤ −1 dBTP gemessen.
- [ ] Zeichenverbrauch berichtet.

## Zusammenspiel
`scriptwriting`, `voice-direction` → **voiceover-sync** → `animated-subtitles`, `character-animation`, `motion-graphics`, `sound-effects-design`. API-Details: `text-to-speech`, `speech-to-text`.
