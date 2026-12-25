#!/bin/bash
# Web copies of the app's trailer: bash scripts/import_trailer.sh  (reads ../go-mo-tich-duc/trailer/out, writes public/assets/video)
set -e
cd "$(dirname "$0")/.."
src=../go-mo-tich-duc/trailer/out; out=public/assets/video; mkdir -p "$out"
for lang in vi en; do
  for size in 16x9:1280:720 9x16:720:1280; do
    IFS=: read -r name w h <<< "$size"
    ffmpeg -v error -y -i "$src/gomo-$lang-$name.mp4" -vf "scale=${w}:${h}:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 25 \
      -profile:v high -c:a aac -b:a 128k -movflags +faststart "$out/trailer-$lang-$name.mp4"
    ffmpeg -v error -y -ss 4 -i "$src/gomo-$lang-$name.mp4" -frames:v 1 -vf "scale=${w}:${h}:flags=lanczos" -q:v 4 "$out/trailer-$lang-$name.jpg"
  done
done
ls -l "$out" | awk '{print $5, $9}'
