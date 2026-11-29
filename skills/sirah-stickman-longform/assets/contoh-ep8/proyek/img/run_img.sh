#!/bin/bash
# Semua segmen berurutan, jeda acak antar-gambar (gen_nb) + antar-segmen; contact sheet tiap segmen.
cd "$(dirname "$0")"
for s in 01 02 03 04 05 06 07 08 09 10 11 12; do
  echo "=== seg$s $(date +%H:%M)"
  /usr/bin/python3 -I gen_nb.py prompts/seg$s.py seg$s
  bash kontak.sh seg$s
  w=$((60 + RANDOM % 90)); echo "  jeda segmen $w s"; sleep $w
done
/usr/bin/python3 -I gen_nb.py prompts/thumb.py thumb; bash kontak.sh thumb
echo SELESAI_GAMBAR
