#!/bin/bash
# Render film penuh + versi HP + preview 480p + thumbnail (jalankan dari root proyek, di tmux)
set -e
cd film-remotion
echo n | npx remotion bundle --out-dir=build --log=error
npx remotion still build ThumbA ../publishing/thumb-a.jpg --gl=swangle --log=error
npx remotion still build ThumbB ../publishing/thumb-b.jpg --gl=swangle --log=error
npx remotion render build Full ../nabi-08-boikot_16x9_v1.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac --concurrency=6 --log=error
cd ..
ffmpeg -v error -y -i nabi-08-boikot_16x9_v1.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart nabi-08-boikot_16x9_v1-hp.mp4
ffmpeg -v error -y -i nabi-08-boikot_16x9_v1.mp4 -vf scale=854:480 -c:v libx264 -b:v 250k -maxrate 350k -bufsize 700k -c:a aac -b:a 64k -ac 1 -movflags +faststart nabi-08-boikot_preview-480p.mp4
ffmpeg -vn -i nabi-08-boikot_16x9_v1.mp4 -af ebur128 -f null - 2>&1 | grep -A3 "Integrated loudness" | head -3
ls -la *.mp4
echo SELESAI_RENDER
