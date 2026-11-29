#!/bin/bash
# Render ulang setelah cahaya Nur ditambahkan + 9 Shorts (jalankan dari root proyek, di tmux)
set -e
bash render.sh
cd film-remotion
mkdir -p ../shorts
for n in 1 2 3 4 5 6 7 8 9; do
  npx remotion render build Short$n ../shorts/nabi-01-yatim-short${n}_9x16.mp4 --gl=swangle --codec=h264 --crf=20 --audio-codec=aac --concurrency=6 --log=error
  echo "short $n selesai"
done
echo SELESAI_SEMUA
