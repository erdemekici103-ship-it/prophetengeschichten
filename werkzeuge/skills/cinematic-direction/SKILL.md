---
name: cinematic-direction
description: "Filmische Regie für animierte und gerenderte Videos: Einstellungsgrößen, Kamerabewegung (Dolly, Pan, Push-in, Orbit, Whip), Bildkomposition, Schnittrhythmus, Match-Cuts, Übergänge, Licht und Stimmung. Verwenden, wenn ein Video filmischer, dynamischer oder professioneller wirken soll, für Kameraplanung im Storyboard und für Übergänge zwischen Szenen (cinematic, camera movement, shot list, transitions, editing rhythm)."
---

# Cinematic Direction

## Wann aktivieren
- Shotliste/Kameraplan für ein Storyboard.
- Video wirkt flach, statisch oder "wie PowerPoint".
- Übergänge und Schnittrhythmus festlegen.

## Vokabular
- **Einstellungen**: Totale (Ort), Halbtotale (Figur+Umfeld), Nah (Brust), Groß (Gesicht), Detail (Objekt).
- **Bewegung**: Push-in (Spannung/Bedeutung), Pull-out (Kontext/Reveal), Pan/Tilt (Verbindung), Truck/Dolly (Begleiten), Orbit (Produkt/Held), Whip-Pan (schneller Szenenwechsel), Handheld-Shake (Chaos, sparsam), Zoom-Punch (Betonung, 1.0→1.12 in 4 Frames).
- **Winkel**: Untersicht = mächtig, Aufsicht = klein/verletzlich, Augenhöhe = neutral.
- **Übergänge**: Hard Cut (Standard), Match-Cut (Form/Bewegung gleich), Whip, Zoom-through, Mask/Wipe entlang Bewegungsrichtung, Morph. Crossfade nur für Zeitsprung/Traum.

## Workflow
1. Pro Szene: Zweck → Einstellung → Bewegung → Übergang zur nächsten (Tabelle).
2. **Rhythmus** für Kurzvideo: Bildwechsel oder deutliche Bewegungsänderung alle 1,5–3 s; Hook-Phase (0–3 s) schneller.
3. **Kontinuität**: Bewegungsrichtung über Schnitte beibehalten (180°-Regel), Blickachsen passen.
4. **Komposition**: Drittel-Regel, Hauptmotiv im oberen-mittleren Drittel (TikTok-UI unten/rechts), Führungslinien, negativer Raum für Text.
5. **Licht/Stimmung**: Key-Richtung konstant; Farbtemperatur für Stimmung (warm = nah/freundlich, kühl = Distanz/Spannung) → `color-grading`.
6. Kamera immer mit Easing (Ein-/Ausschwingen), Mikrobewegung (langsamer Drift 1–3 %) auch in "statischen" Einstellungen.

## Best Practices
- Bewegung motivieren: Kamera folgt einer Handlung oder enthüllt etwas.
- Nie zwei gleiche Einstellungen hintereinander ohne Grund (Jump Cut nur bewusst).
- Übergänge auf Beat/Wortbetonung legen (siehe `voiceover-sync`).

## Häufige Fehler
- Dauer-Zoom auf allem (Ken-Burns-Diashow).
- Übergangseffekte als Selbstzweck (Sternwipes).
- Kamera ruckelt, weil linear ohne Easing.

## Abschlussprüfung
- [ ] Shotliste mit Zweck pro Einstellung vorhanden.
- [ ] Keine Einstellung > 4 s ohne Bewegung/Veränderung (Kurzvideo).
- [ ] Übergänge motiviert und auf Timing gelegt.

## Zusammenspiel
`visual-storytelling` → **cinematic-direction** → `storyboard-creator`, `2d-animation`, `3d-animation`, `motion-graphics`, `color-grading`.
