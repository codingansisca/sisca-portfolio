#!/usr/bin/env bash
# Converts every source video in Videos/ into a web-friendly MP4 (H.264, max 540x960, faststart)
# in assets/videos/ and a WebP cover in assets/posters/. Files already converted are skipped,
# so just drop new videos into Videos/ and run:  bash scripts/convert-videos.sh
# The output name is the source name in lowercase with dashes: "Krea AI.mov" -> krea-ai.mp4 / krea-ai.webp
# Needs ffmpeg on PATH.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/Videos"
OUT="$ROOT/assets/videos"
POS="$ROOT/assets/posters"
mkdir -p "$OUT" "$POS"
for f in "$SRC"/*.{mp4,MP4,mov,MOV,m4v,webm}; do
  [ -f "$f" ] || continue
  name=$(basename "$f")
  slug=$(echo "${name%.*}" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]\+/-/g; s/^-//; s/-$//')
  if [ ! -s "$OUT/$slug.mp4" ]; then
    ffmpeg -nostdin -v error -y -i "$f" \
      -vf "scale='min(540,iw)':-2:flags=lanczos,fps=30" \
      -c:v libx264 -preset slow -crf 27 -profile:v high -pix_fmt yuv420p \
      -c:a aac -b:a 96k -ac 2 -movflags +faststart "$OUT/$slug.mp4" || echo "FAILED video: $name"
  fi
  if [ ! -s "$POS/$slug.webp" ]; then
    # Cover = the frame at 1.2 s. To pick another moment, delete the .webp and change -ss.
    ffmpeg -nostdin -v error -y -ss 1.2 -i "$OUT/$slug.mp4" -frames:v 1 -vf "scale=540:-2" \
      -c:v libwebp -quality 72 "$POS/$slug.webp" || echo "FAILED cover: $name"
  fi
  echo "ok  $slug"
done
