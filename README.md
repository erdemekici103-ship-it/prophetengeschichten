# Prophetengeschichten

Kurzvideos für TikTok (1080×1920, 60–70 s) über die Propheten im Islam: „Die Reise von …“.

## Stand

| Prophet | Ordner | Fertige Folgen | Nächste Folge |
|---|---|---|---|
| Adam | `adam/` | 1, 2 | 3 „Auf der Erde“ |
| Nuh | `nuh/` | 1, 2, 3 (Ende) | – |
| Ibrahim | `ibrahim/` | 1, 2, 3 | 4 „Das Haus“ |
| Yusuf | `yusuf/` | 1, 2, 3 | 4 „Die zwei Träume“ |
| Musa | `musa/` | 1, 2 | 3 „Die Flucht“ |
| Sulaiman | `sulaiman/` | 1, 2 | 3 „Der Prachtbau“ |
| Yunus | `yunus/` | 1, 2, 3 (Ende) | – |
| Isa | `isa/` | 1, 2 | 3 „Der Plan“ |
| Muhammad ﷺ | `muhammad/` | 1, 2 | 3 „Die Ersten“ |

## Was liegt in einem Folgen-Ordner?

- `post.md`: Beschreibung für TikTok und Hinweise zur Prüfung
- `skript.md`: gesprochener Text mit Quellen
- `cover.png`: Titelbild
- `video.html`: die Animation
- `sections.json`: Texte für die Stimme
- `audio/`: Sprachaufnahmen (ElevenLabs) mit Zeitmarken
- `timeline.json`: Zeitplan für Bild und Untertitel
- `tts.py`, `build.py`, `fix_sync.py`: Stimme erzeugen, Ton mischen, Untertitel angleichen

Weitere Ordner: `kanal/` (Profilbilder, Stimmproben, Kiko-Quiz), `werkzeuge/` (Render-Skripte und eigene Skills), `andere-projekte/` (ältere Projekte).

## Regeln

- Propheten, ihre Familien, Gefährten und Engel werden nie gezeigt. Iblis erscheint nur als Flamme. Bei Muhammad ﷺ sind gar keine Menschen im Bild.
- Koranzitate immer mit Sure und Vers, wörtlich nach Bubenheim/Elyas. Auslassungen mit „…“.
- Hadithe nur mit Quelle, Umschreibungen als „sinngemäß“ gekennzeichnet.
- Keine KI-Rezitation und keine Hintergrundmusik.
- Ab Folge 3 beginnt jede Folge mit einem kurzen Rückblick („Letztes Mal …“).
- Jede Folge vor dem Posten von einer kundigen Person (z. B. Imam) prüfen lassen.

## Video neu rendern

Fertige Videos (`.mp4`) und gemischter Ton (`.wav`) sind nicht im Repository. So entstehen sie neu (Beispiel Nuh, Folge 3; braucht Python, Node.js, Playwright und FFmpeg):

```bash
cd nuh && python3 -m http.server 8770 &   # Webserver im Propheten-Ordner
cd nuh/folge3
cp timeline.json /tmp/timeline.json       # build.py überschreibt die angeglichenen Untertitel
python3 build.py 1.24                     # mischt audio/mix.wav, Zahl = Sprechtempo
cp /tmp/timeline.json timeline.json
../../werkzeuge/render.sh 8770 Nuh_Folge3
```

Für das Rendern werden keine ElevenLabs-Zeichen verbraucht. Nur `tts.py` erzeugt neue Stimmen und braucht einen eigenen API-Schlüssel, der nicht im Repository liegt.

Sprechtempo je Folge (aus den Zeitmarken zurückgerechnet, auf etwa 0,02 genau):

| | Folge 1 | Folge 2 | Folge 3 |
|---|---|---|---|
| Adam | 1.18 | 1.21 | |
| Nuh | 1.07 | 1.15 | 1.24 |
| Ibrahim | 1.18 | 1.12 | 1.17 |
| Yusuf | 1.08 | 1.18 | 1.23 |
| Musa | 1.07 | 1.20 | |
| Sulaiman | 1.23 | 1.22 | |
| Yunus | 1.15 | 1.12 | 1.20 |
| Isa | 1.18 | 1.12 | |
| Muhammad ﷺ | 1.15 | 1.22 | |

Yusuf Folge 3 wurde nach dem Mischen um 1,6 dB lauter gemacht.
