#!/bin/bash
# TTS semua segmen berurutan, jeda acak antar segmen
cd "$(dirname "$0")/.."
for s in 01 02 03 04 05 06 07 08 09 10 11 12; do
  [ -f voice/seg$s/take1.wav ] && continue
  /usr/bin/python3 -I voice/gen_seg.py $s 1
  w=$((25 + RANDOM % 50)); echo "  jeda $w s"; sleep $w
done
echo SELESAI_TTS
