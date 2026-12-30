---
name: asset-management
description: "Ordnung und Rechteverwaltung für Produktions-Assets: Ordnerstruktur, Dateinamen, Versionierung, Lizenznachweise (Schriften, Bilder, Sounds, Musik, KI-Generierungen), Wiederverwendungsbibliothek (SFX, Figuren, Hintergründe), Speicherplatz und Archivierung/Backup. Verwenden beim Anlegen eines Projekts, beim Einbinden fremder oder generierter Dateien und vor der Übergabe (asset management, license tracking, file organization)."
---

# Asset Management

## Wann aktivieren
- Neues Projekt/neue Episode anlegen.
- Fremde, heruntergeladene oder KI-generierte Dateien einbinden.
- Übergabe/Archivierung, Speicherknappheit.

## Struktur
```
<kanal>/
  brand/            brand.json, logo, fonts/ (mit LICENSE)
  characters/       <figur>.json/.svg, model-sheets
  library/sfx/      wiederverwendbare Sounds + sfx.csv (Datei, Quelle, Lizenz, Datum)
  epXX/
    script.md  storyboard.md  timeline.json
    audio/  (vo_*.mp3, sfx/, mix.wav, timing.json)
    assets/ (bilder, ai/ mit prompt.json)
    out/    (stumm.mp4, final.mp4, cover.png, post.md)
  LICENSES.md
```

## Regeln
- Dateinamen: klein, ohne Leerzeichen, mit Episoden-/Versionsnummer (`ep03_final_v2.mp4`).
- **Lizenznachweis Pflicht** für jedes fremde Asset: Quelle-URL, Lizenz (CC0, CC-BY + Namensnennungstext, eigene Erstellung, ElevenLabs-Generierung unter Nutzerabo), Datum.
- KI-Assets: Prompt, Modell/Dienst, Seed, Datum, Kosten speichern.
- Keine urheberrechtlich geschützten Inhalte ohne Lizenz (keine Charts-Musik, keine fremden Figuren/Logos).
- Originale nie überschreiben; neue Version anlegen.
- Große Zwischendateien (PNG-Sequenzen) nach erfolgreichem Render löschen, Endprodukte behalten.
- In kurzlebigen Umgebungen (Cloud-Container): Endprodukte zippen und an den Nutzer übergeben bzw. extern sichern.

## Workflow
1. Projektstruktur anlegen (oben).
2. Beim Einbinden: Lizenz prüfen → Eintrag in LICENSES.md/sfx.csv.
3. Vor Übergabe: `du -sh`, verwaiste Dateien entfernen, Paket zippen, Prüfsumme notieren.

## Häufige Fehler
- "Habe ich irgendwo gefunden" – Herkunft unbekannt → nicht verwenden.
- Mehrere `final.mp4` ohne Version.
- Speicher voll durch Frame-Sequenzen.

## Abschlussprüfung
- [ ] Jedes fremde/generierte Asset hat einen Lizenzeintrag.
- [ ] Endprodukte eindeutig benannt und gesichert.

## Zusammenspiel
Querschnitt für alle Produktions-Skills; Pflichtschritt im `creative-production-orchestrator`.
