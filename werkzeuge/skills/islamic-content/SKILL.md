---
name: islamic-content
description: "Islamische Inhalte respektvoll und quellentreu erstellen: Koranverse mit Sure:Vers-Angabe aus verlässlichen Quellen (z. B. api.quran.com / api.alquran.cloud), Übersetzungen mit Angabe des Übersetzers, Hadithe nur mit Sammlung, Nummer und Authentizitätsgrad, Gestaltungsregeln (keine Darstellung von Propheten, respektvolle Bildsprache, Rezitation nur lizenziert) und Hinweise zu Meinungsverschiedenheiten der Gelehrten. Verwenden für Islam-Wissen, Koran-Zitate, Ramadan-, Hadith- oder Prophetengeschichten-Inhalte (islamic content, quran, hadith)."
---

# Islamic Content

## Wann aktivieren
- Videos zu Koran, Hadith, Prophetengeschichten, islamischer Geschichte, Feiertagen, Ethik.

## Quellenregeln (verbindlich)
- **Koran**: Arabischer Text und Übersetzung aus verlässlicher Quelle abrufen (z. B. `api.quran.com` oder `api.alquran.cloud`), immer Sure:Vers angeben und Übersetzer nennen (z. B. Bubenheim/Elyas für Deutsch). Übersetzung ≠ Koran selbst – als "Bedeutungsübersetzung" bezeichnen.
- **Hadith**: nur mit Sammlung (z. B. Sahih al-Buchari, Sahih Muslim), Nummer und Grad (sahih/hasan/da'if). Keine schwachen/erfundenen Hadithe als authentisch darstellen. Ohne verifizierbare Angabe → nicht verwenden.
- **Fiqh/Rechtsfragen**: Meinungsverschiedenheiten der Rechtsschulen erwähnen, keine Fatwas erteilen; auf Gelehrte verweisen.
- **Keine Erfindungen**: keine erdachten Zitate, Wunder, Zahlen ("wissenschaftliche Wunder" nur mit seriöser Quelle und vorsichtig).

## Gestaltung
- **Keine bildliche Darstellung** von Propheten, ihren Familien und Gefährten (weit verbreiteter Konsens); stattdessen Landschaften, Kalligrafie, Ornamentik, Licht, Text.
- Koranverse respektvoll: ruhige Typografie, keine Witz-Effekte, keine Sounds über Rezitation, nicht als Hintergrund für Unterhaltung.
- Rezitation (Audio) nur mit klarer Lizenz/Erlaubnis; KI-generierte Koranrezitation vermeiden (viele lehnen sie ab, Fehlerrisiko bei Tajwid).
- Arabische Schrift: korrekt von rechts nach links, Ligaturen (Schrift mit voller Unterstützung, z. B. Amiri/Noto Naskh Arabic, OFL); niemals Buchstaben einzeln rendern.
- Sensibel bei Musik: viele Zuschauer bevorzugen keine Musik → Naschid ohne Instrumente oder nur Ambience.

## Workflow
1. Thema → benötigte Verse/Hadithe auflisten.
2. Texte über Quelle abrufen, Referenzen speichern (`sources.json`).
3. Skript in einfacher, respektvoller Sprache; Fachbegriffe kurz erklären.
4. Visuals nach Gestaltungsregeln; arabischen Text gegen Quelle Buchstabe für Buchstabe prüfen.
5. Quellenliste in Beschreibung.

## Abschlussprüfung
- [ ] Jeder Vers mit Sure:Vers + Übersetzer, jeder Hadith mit Sammlung/Nummer/Grad.
- [ ] Arabischer Text korrekt dargestellt (Screenshot-Prüfung).
- [ ] Keine Prophetendarstellung, keine unpassenden Effekte.

## Zusammenspiel
`fact-checking` ↔ **islamic-content** → `scriptwriting`, `visual-storytelling`, `animated-subtitles`.
