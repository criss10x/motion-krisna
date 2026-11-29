#!/bin/bash
# Kirim 9 Shorts Ep 1 ke YouTube saja, 1 per hari 18:00 WIB (10–18 Des 2026). Tiap Short dikirim setelah render-nya selesai.
cd /root/motion-krisna
for n in 1 2 3 4 5 6 7 8 9; do
  until grep -q "short $n selesai" projects/nabi-01-yatim/render2.log; do sleep 20; done
  d=$(printf "2026-12-%02dT18:00+07:00" $((9+n)))
  echo "== Short $n -> $d"
  /usr/bin/python3 -I tools/repliz.py video projects/nabi-01-yatim/shorts/s$n --kecuali tiktok,instagram,facebook --jam $d --kirim 2>&1 | grep -E "OK|HTTP|Error|error|Judul|Video"
  sleep $((20 + RANDOM % 25))
done
echo SELESAI_KIRIM_SHORTS
