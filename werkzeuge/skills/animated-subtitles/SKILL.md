---
name: animated-subtitles
description: "Animierte, wortgenaue Untertitel für Kurzvideos: Wort-für-Wort-Hervorhebung (Karaoke), Pop-in, Schlüsselwort-Betonung, Emojis, Positionierung in der Safe Zone, Zeilenumbruch, Lesbarkeit; Umsetzung in HTML/Canvas, Remotion (@remotion/captions) oder ASS/FFmpeg; zusätzlich SRT/VTT-Export. Verwenden für jedes Video mit Sprache (captions, subtitles, karaoke text, word highlight)."
---

# Animated Subtitles

## Wann aktivieren
- Jedes Video mit Sprache (viele schauen ohne Ton).
- Untertitel wirken statisch, schlecht lesbar oder asynchron.

## Workflow
1. **Wort-Timestamps** holen (aus TTS-Alignment oder Speech-to-Text) → `words.json`; Text gegen Skript korrigieren (Rechtschreibung!).
2. **Gruppieren** in Häppchen: 1–4 Wörter bzw. ≤ 18 Zeichen pro Zeile, max. 2 Zeilen; nie über Satzgrenzen; Häppchen bleibt ≥ 0,5 s sichtbar.
3. **Stil** aus Brand-Kit: fette Display-Schrift 64–90 px, weiße Füllung, 8–12 px dunkle Kontur oder Box mit 70–85 % Deckkraft; aktives Wort in Akzentfarbe und/oder scale 1.08.
4. **Animation**: Häppchen Pop-in (0.12 s, back.out), aktives Wort hebt sich exakt bei Wortstart; Aus ohne Effekt oder 0.08 s Fade.
5. **Position**: zentriert, y ≈ 1150–1400 bei 1080×1920 (über der Caption-Zone, unter dem Hauptmotiv); nicht über Gesichtern/wichtigen Grafiken – je Szene prüfen.
6. **Betonung**: Schlüsselwörter (Zahlen, Namen, Gegensätze) farblich/größer, max. 1 pro Häppchen; Emojis sparsam (Farbe beim Zeichnen auf Canvas: `fillStyle` deckend setzen, sonst blass).
7. **Export**: zusätzlich `untertitel.srt` für YouTube/Barrierefreiheit.

## Best Practices
- Text wortgetreu zum Gesprochenen (kein Umformulieren).
- Lesbarkeit vor Effekt; keine Dauerbewegung (Wackeln) des Textes.
- Bei Quiz/Overlays: Untertitel ausblenden, wenn Frage-Text groß im Bild steht (doppelte Info vermeiden) – oder bewusst verkleinern.

## Häufige Fehler
- Text abgeschnitten am Rand → Breite messen (`measureText`) und umbrechen.
- Wort-Highlight 100–200 ms zu spät (Netzwerk-/Rundungsfehler) → gegen Audio prüfen.
- Untertitel kollidieren mit TikTok-UI.

## Abschlussprüfung
- [ ] Kein Untertitel überschreitet x 60–1020 px.
- [ ] Stichprobe 5 Wörter: Highlight ±2 Frames.
- [ ] Rechtschreibung geprüft; SRT erzeugt.

## Zusammenspiel
`voiceover-sync` → **animated-subtitles** → `video-rendering`; Remotion-Variante: `remotion-captions`; Stil: `brand-identity`.
