---
name: brand-identity
description: "Markenidentität für Kanäle, Serien und Produkte: Name, Positionierung, Tonalität, Logo, Farbpalette, Typografie, Maskottchen, wiederkehrende Formate, Intro/Outro-Bausteine und ein Brand-Kit (JSON + Markdown) für alle Produktionen. Verwenden beim Aufbau eines neuen Kanals/Formats, bei Profilbild/Banner/Wasserzeichen oder wenn Videos einheitlich wirken sollen (brand identity, brand kit, style guide, channel branding)."
---

# Brand Identity

## Wann aktivieren
- Neuer Kanal, neue Serie, neues Format.
- Videos/Thumbnails wirken uneinheitlich.
- Profilbild, Logo, Wasserzeichen, Intro/Outro.

## Brand-Kit (im Projekt: `brand/brand.json` + `brand/brand.md`)
```json
{ "name":"…", "claim":"…", "tone":["freundlich","neugierig","kurz"],
  "colors":{"primary":"#…","secondary":"#…","accent":"#…","bg":"#…","text":"#…"},
  "fonts":{"display":"…","body":"…"}, "radius":24, "stroke":6,
  "mascot":"characters/<name>.json", "voice":{"voice_id":"…","model":"eleven_v3"},
  "formats":[{"id":"wdyl","name":"Würdest du lieber","color":"…"}] }
```

## Workflow
1. **Positionierung**: Zielgruppe, Versprechen (was bekommt der Zuschauer?), Abgrenzung.
2. **Name**: kurz, aussprechbar, als Handle verfügbar (Verfügbarkeit nur prüfen, wenn Zugriff besteht – sonst Nutzer prüfen lassen), keine geschützten Marken nachahmen.
3. **Palette**: 1 Primär, 1 Sekundär, 1 Akzent, Hintergrund, Text; Kontrast prüfen; pro Format eine Kennfarbe.
4. **Typografie**: frei lizenzierte Schriften (Google Fonts/OFL), Display + Lesetext.
5. **Logo/Profilbild**: funktioniert in 100×100 px rund; Maskottchen-Gesicht oder Monogramm.
6. **Wiedererkennung**: gleiche Intro-Geste (≤ 1 s), gleicher Endbildschirm, gleiche Untertitel-Optik, Sound-Signatur.
7. Brand-Kit dokumentieren und **jede Produktion daraus speisen**.

## Best Practices
- Weniger ist mehr: 3 Farben dominieren.
- Format-Farben helfen Zuschauern, Serien zu unterscheiden.
- Lizenzfreiheit dokumentieren (Schriften, Icons, Sounds).

## Häufige Fehler
- Ähnlichkeit zu bekannten Marken/Figuren (rechtliches Risiko).
- Profilbild mit Text, der klein unlesbar wird.
- Jede Folge neue Farben/Schriften.

## Abschlussprüfung
- [ ] brand.json vorhanden und von Szenen genutzt.
- [ ] Profilbild bei 100 px erkennbar.
- [ ] Alle Assets lizenzrechtlich geklärt.

## Zusammenspiel
**brand-identity** → `character-consistency`, `color-grading`, `thumbnail-design`, `animated-subtitles`, `tiktok-production`, `youtube-production`.
