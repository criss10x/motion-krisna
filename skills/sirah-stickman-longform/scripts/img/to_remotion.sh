#!/bin/bash
# PNG/JPG -> JPG 2560 untuk Remotion (lewati *-t.*, kontak.jpg, dan yang sudah baru). Pakai dari root proyek: bash img/to_remotion.sh seg03 [seg04 ...]
# JPG = hasil model cadangan (gemini-3.1-flash-lite-image).
for s in "$@"; do
  mkdir -p film-remotion/public/img/$s
  for f in img/$s/*.png img/$s/*.jpg; do
    [ -f "$f" ] || continue
    b=$(basename "$f"); b=${b%.*}; case "$b" in *-t|kontak) continue;; esac
    o=film-remotion/public/img/$s/$b.jpg
    [ -f "$o" ] && [ "$o" -nt "$f" ] && continue
    ffmpeg -nostdin -v error -y -i "$f" -vf scale=2560:-2 -q:v 3 "$o"
  done
done
echo "to_remotion: $*"
