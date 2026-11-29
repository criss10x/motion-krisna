#!/bin/bash
# Render film penuh + HP + preview + 3 Shorts (segmen terpilih). Jalankan dari root proyek, di tmux.
set -e
bash render.sh
cd film-remotion
mkdir -p ../shorts
for n in 6 10 11; do
  npx remotion render build Short$n ../shorts/nabi-08-boikot-short${n}_9x16.mp4 --gl=swangle --codec=h264 --crf=20 --audio-codec=aac --concurrency=6 --log=error
  echo "short $n selesai"
done
echo SELESAI_SEMUA
