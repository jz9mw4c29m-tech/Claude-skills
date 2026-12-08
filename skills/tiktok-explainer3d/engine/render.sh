#!/bin/sh
# usage: render.sh <dir> <out.mp4>
cd "$1" && python3 ${KIT:?ustaw KIT=ścieżka do claude-animation-skills}/skills/low-poly/build.py spec.lowpoly.json > build.log 2>&1 && ffmpeg -y -loglevel error -i raw.mp4 -i vo.mp3 -map 0:v -map 1:a -c:v libx264 -crf 19 -pix_fmt yuv420p -af "apad,loudnorm=I=-14:TP=-1.5" -c:a aac -b:a 192k -shortest -movflags +faststart "$2" && echo MUXED >> build.log
