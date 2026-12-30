---
name: 3d-animation
description: "3D-Animation für Videos mit Three.js (WebGL, offline gerendert per Frame), optional Blender (falls installiert): Low-Poly- und Toon-Szenen, Produkt-/Objektshots, 3D-Text, Kamerafahrten, Licht und Materialien. Verwenden, wenn eine Szene räumliche Tiefe, 3D-Figuren, Objekte, Kamerafahrten oder einen 3D-Look braucht (3d animation, three.js, blender, low poly, toon shading)."
---

# 3D-Animation

## Wann aktivieren
- 3D-Szenen, Objekte, Räume, 3D-Typografie, Isometrie, Toon-Look.
- Kamerafahrten durch einen Raum, Orbit um ein Objekt.

## Umgebungsrealität prüfen
- Three.js läuft im Headless-Chromium (Software-Rendering SwiftShader) – **langsam** (~2–4 fps bei 1080×1920). Zeit einplanen oder Auflösung/Effekte reduzieren.
- Blender: `which blender` prüfen. Fehlt es, **nicht** vortäuschen; Three.js verwenden oder Installation vorschlagen (Nutzerzustimmung, keine Admin-Rechte ohne Zustimmung).

## Workflow (Three.js)
1. Szene skizzieren: Kamera, Hauptobjekt, 3 Lichtquellen (Key, Fill, Rim) + Ambient/Hemisphere.
2. Geometrie: Low-Poly mit `flatShading` oder Toon (`MeshToonMaterial` + Gradient-Map). Keine externen Modelle ohne Lizenz (CC0, z. B. Poly Haven).
3. `renderer = new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:true})`, `outputColorSpace = SRGBColorSpace`, `toneMapping = ACESFilmicToneMapping`.
4. Zeitsteuerung: `window.renderAt = t => { update(t); renderer.render(scene,cam); }` – keine Uhr, keine Physik ohne festen Zeitschritt.
5. Kamera: Kurven (`CatmullRomCurve3`), Easing auf Parameter u(t), FOV 35–50 für filmischen Look.
6. Schatten: `PCFSoftShadowMap`, Shadow-Map 1024–2048; Kontaktschatten per Fake-Plane mit radialem Verlauf (billig).
7. Probeframes (Licht! zu dunkel ist der häufigste Fehler) → Vollrender in Teilen parallel (`render_part.js` mit Startzeit) → FFmpeg concat.

## Best Practices
- Belichtung: Mittelwert der Luminanz im Probeframe 0.35–0.6; Hauptobjekt klar vom Hintergrund getrennt (Rim-Light).
- Nebel (`scene.fog`) für Tiefe, aber Hauptmotiv nicht vernebeln.
- Text als Overlay in HTML (scharf) statt 3D-Text, außer 3D-Text ist das Motiv.
- Partikel als `Points` mit Seed.

## Häufige Fehler
- Szene zu dunkel / Objekt verdeckt (z. B. Tür-Panel vor Schlüsselloch) → Probeframes aus Endkamera prüfen.
- Z-Fighting bei überlappenden Flächen → Abstand ≥ 0.001×Szenengröße.
- Falscher Farbraum → ausgewaschene Farben.
- Zu hohe Polygonzahl → Render bricht ab/dauert Stunden.

## Abschlussprüfung
- [ ] Probeframes am Anfang/Mitte/Ende jeder Einstellung hell genug, Motiv sichtbar.
- [ ] Keine flackernden Schatten/Z-Fighting.
- [ ] Renderzeit geschätzt und dem Nutzer transparent genannt.

## Zusammenspiel
`cinematic-direction` (Kamera), `color-grading`, `character-consistency` → **3d-animation** → `video-rendering`, `batch-production`. Referenz-Skills: `threejs-*`.
