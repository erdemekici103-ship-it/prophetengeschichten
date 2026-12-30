---
name: motion-graphics
description: "Professionelle Motion Graphics für Kurzvideos und Erklärvideos: kinetische Typografie, animierte Formen, Icons, Diagramme, Zähler, Übergänge und Layout-Animationen mit HTML/CSS/SVG + GSAP, Remotion, Lottie oder Motion Canvas. Verwenden, wenn ein Video animierte Grafiken, Text-Animationen, Infografiken, Titelkarten, Lower Thirds oder 'kein Diashow-Look' braucht (motion design, kinetic typography, animated infographic)."
---

# Motion Graphics

Ziel: Grafik, die sich *bewegt, weil sie etwas erzählt* – nicht eine Folienreihe mit Fade-Übergängen.

## Wann aktivieren
- Titel, Hooks, Zahlen, Listen, Vergleiche, Prozesse sollen animiert werden.
- Ein Video wirkt "wie eine Diashow" und braucht mehr Bewegung.
- Lower Thirds, Kapitelkarten, Logo-Stings, animierte Icons, Fortschrittsbalken, Timer.

## Werkzeugwahl
| Aufgabe | Erste Wahl | Alternative |
|---|---|---|
| Vertikales Kurzvideo, schnell, ohne Build | HTML/CSS/SVG + `window.renderAt(t)` + Playwright→FFmpeg | HyperFrames |
| Komplexe, datengetriebene Serie | Remotion (React/TS, `useCurrentFrame`, `interpolate`, `spring`) | Motion Canvas |
| Zeitleisten mit vielen Elementen | GSAP Timeline (paused, `tl.seek(t)` je Frame) | Remotion `Sequence` |
| Wiederverwendbare Icon-Animation | Lottie (JSON, `lottie-web` `goToAndStop(frame,true)`) | SVG + GSAP |
Immer **deterministisch** rendern: Zeit kommt vom Renderer (Frame/Sekunde), nie von `Date.now()`, `requestAnimationFrame` oder CSS-Animationen ohne Seek.

## Workflow
1. **Beat-Liste** aus Skript/Voiceover: jede Aussage = ein visueller Beat mit Start/Ende (aus Wort-Timestamps, siehe `voiceover-sync`).
2. **Layout-Raster** festlegen: 1080×1920, Safe Area oben 220 px, unten 380 px (TikTok-UI), seitlich 60 px.
3. **Hierarchie**: pro Beat genau *ein* Hauptelement, max. 2 Nebenelemente.
4. **Bewegungsvokabular** definieren (3–5 Moves): z. B. Pop-in (scale 0.6→1.08→1, 0.35 s, back.out), Slide-up (y+80→0, 0.4 s, power3.out), Mask-Reveal, Counter, Draw-on (SVG `stroke-dashoffset`).
5. **Staffelung** (stagger 0.04–0.08 s) für Listen/Buchstaben.
6. **Kontinuität**: Elemente verwandeln sich ineinander (Morph, Match-Cut, Kamera-Pan über eine große Fläche) statt hart zu verschwinden.
7. **Sekundärbewegung**: leichtes Schweben (sin, 2–4 px), Parallax-Hintergrund, Partikel – nie alles still.
8. Stichproben-Frames rendern (Anfang/Mitte/Ende jedes Beats), prüfen, dann Vollrender.

## Best Practices
- Easing: Rein = `power2.in`, Raus = `power3.out`/`expo.out`, Betonung = `back.out(1.7)`. Kein `linear` außer bei Laufbändern/Rotation.
- Timing: Ein- 0.25–0.5 s, Halten ≥ Lesedauer (≈ 0.3 s pro Wort + 0.5 s), Aus 0.2–0.3 s.
- Text: min. 56 px für Fließtext, 90–160 px für Hooks; max. 2 Schriften; Kontur oder Schatten auf bewegtem Hintergrund.
- Farben aus `brand-identity`; max. 1 Akzentfarbe pro Beat.
- Motion Blur simulieren bei schnellen Moves (kurzer Schweif/Skew), nie Ruckeln durch zu große Sprünge zwischen Frames.

## Beispiel (GSAP, deterministisch)
```js
const tl = gsap.timeline({paused:true});
tl.from('#hook span',{y:120,opacity:0,stagger:0.05,duration:0.45,ease:'power3.out'},0.1)
  .to('#hook',{scale:1.06,duration:0.2,yoyo:true,repeat:1,ease:'sine.inOut'},1.2);
window.renderAt = t => tl.seek(t,false);
window.__ready = true;
```

## Häufige Fehler
- Alles erscheint gleichzeitig → Staffelung fehlt.
- Text in TikTok-UI-Zonen abgeschnitten → Safe Area prüfen.
- CSS-Transitions im Renderer → laufen in Echtzeit, nicht pro Frame → ruckelnde/leere Frames.
- Webfonts nicht geladen beim ersten Frame → `document.fonts.ready` vor `__ready` abwarten.
- Zu viele Effekte gleichzeitig → visuelles Rauschen.

## Abschlussprüfung
- [ ] Jeder Beat hat Ein-, Halte- und Ausbewegung.
- [ ] Kein Frame ist völlig statisch länger als 1,5 s.
- [ ] Kein Text abgeschnitten, alles in der Safe Area.
- [ ] Animation passt zu Wort-Timestamps (±2 Frames).
- [ ] Kontaktbogen (z. B. 12 Frames) gesichtet.

## Zusammenspiel
`storyboard-creator` (Beats) → **motion-graphics** → `animated-subtitles`, `voiceover-sync` → `video-rendering` → `video-quality-control`. Offizielle Referenzen: `gsap-*`, `remotion-*`, `motion-design` (LottieFiles), `hyperframes`.
