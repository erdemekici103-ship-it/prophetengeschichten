#!/bin/bash
# render.sh PORT Name_Folge3   (im Folgen-Ordner ausführen, Webserver muss im Propheten-Ordner laufen)
set -e
W=$(cd "$(dirname "$0")" && pwd); P=$1; N=$2; EP=$(basename "$PWD"); mkdir -p r
D=$(python3 -c "import json,math;print(math.ceil(json.load(open('timeline.json'))['end']/3*10)/10)")
for i in 0 1 2; do s=$(python3 -c "print(round($i*$D,2))")
  NODE_PATH=$(npm root -g) node "$W/skills/video-rendering/scripts/render_html.js" http://localhost:$P/$EP/video.html r/p$i.mp4 $D 30 $s 1080 1920 > r/log$i.txt 2>&1 &
done; wait
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\n" > r/parts.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i r/parts.txt -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $N.mp4
python3 "$W/skills/video-quality-control/scripts/qc.py" $N.mp4 2>&1 | tail -5
