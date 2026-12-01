# SFX -> mix -> loudnorm -> bundle -> render -> versi HP. Salin ke projects/<topik>/, jalankan di tmux:
#   tmux new-session -d -s rNN 'bash /root/motion-krisna/projects/<topik>/render.sh 1 > /root/motion-krisna/projects/<topik>/render.log 2>&1; echo SELESAI $? >> /root/motion-krisna/projects/<topik>/render.log'
set -e
P=$(cd "$(dirname "$0")" && pwd); cd "$P"; N=$(basename "$P")_9x16_v${1:-1}
/usr/bin/python3 -I film/make_timeline.py; /usr/bin/python3 -I ../../tools/mix.py --project .
ffmpeg -nostdin -v error -y -i film/audio-nomusic.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 film-remotion/public/narasi.wav
cd film-remotion; ID=$(grep -oP 'id="\K[^"]+' src/Root.tsx | head -1); npx tsc --noEmit || echo "ada error tsc (cek file proyek ini)"
echo n | npx remotion bundle --out-dir=build >/dev/null 2>&1
npx remotion render build $ID ../$N.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac --log=error
cd ..; ffmpeg -nostdin -v error -y -i $N.mp4 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart $N-hp.mp4
ffmpeg -nostdin -i $N.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
