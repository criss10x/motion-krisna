#!/bin/bash
# Lembar grid berlabel koordinat (ruang 1920x1080) untuk mencari titik efek (Nur, Dust, FireGlow, dll.) di banyak gambar sekaligus.
# 4 gambar per lembar (2x2), garis tiap 120 px, label x/y kuning. Baca koordinat: x,y lembar di kuadran x2 (kurangi 960/540 untuk kuadran kanan/bawah).
#   bash grid_sheet.sh <folder-keluaran> public/img/seg04/06-jejak-bermain.jpg public/img/seg04/07-sandal-dipeluk.jpg ...
set -e
O=$1; shift; mkdir -p "$O"
F=/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf
i=0
for p in "$@"; do
  n=$(printf %02d $i); lab=""
  for x in 240 480 720 960 1200 1440 1680; do lab="$lab,drawtext=fontfile=$F:text=$x:x=$((x/2+2)):y=2:fontsize=13:fontcolor=yellow:box=1:boxcolor=black@0.6"; done
  for y in 240 480 720 960; do lab="$lab,drawtext=fontfile=$F:text=$y:x=2:y=$((y/2+2)):fontsize=13:fontcolor=yellow:box=1:boxcolor=black@0.6"; done
  name=$(basename "$(dirname "$p")")/$(basename "$p" .jpg)
  ffmpeg -nostdin -v error -y -i "$p" -vf "scale=960:540,drawgrid=w=60:h=60:t=1:c=yellow@0.45$lab,drawtext=fontfile=$F:text='$name':x=330:y=518:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.7" "$O/g$n.jpg"
  i=$((i+1))
done
s=0
for ((a=0; a<i; a+=4)); do
  args=""; c=0
  for j in 0 1 2 3; do f=$(printf "%s/g%02d.jpg" "$O" $((a+j))); if [ -f "$f" ]; then args="$args -i $f"; c=$((c+1)); fi; done
  while [ $c -lt 4 ]; do args="$args -f lavfi -i color=black:s=960x540:d=1"; c=$((c+1)); done
  ffmpeg -nostdin -v error -y $args -filter_complex "xstack=inputs=4:layout=0_0|960_0|0_540|960_540" -frames:v 1 -q:v 3 "$O/sheet$s.jpg"
  echo "$O/sheet$s.jpg"; s=$((s+1))
done
