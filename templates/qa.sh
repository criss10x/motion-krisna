# Contact sheet cepat. Salin ke projects/<topik>/, jalankan dari mana saja: bash projects/<topik>/qa.sh <nama-sheet> <detik...>
# Hasil: shots/<nama-sheet>.jpg (7 kolom) + still per detik di shots/<nama-sheet>/. Nama sheet BARU tiap putaran (still lama tidak terhapus).
P=$(cd "$(dirname "$0")" && pwd); cd "$P/film-remotion"; D=../shots/$1; shift; mkdir -p $D
ID=$(grep -oP 'id="\K[^"]+' src/Root.tsx | head -1)
[ -f public/narasi.wav ] || cp ../voice/narasi.wav public/narasi.wav
echo n | npx remotion bundle --out-dir=build 2>&1 | grep -i error
n=0; for s in "$@"; do n=$((n+1)); npx remotion still build $ID $D/$(printf %02d $n).jpg --frame=$(/usr/bin/python3 -I -c "print(int($s*30))") --gl=swangle --scale=0.3 --log=error & [ $((n%4)) = 0 ] && wait; done; wait
ffmpeg -nostdin -v error -y -pattern_type glob -i "$D/*.jpg" -vf "tile=7x$(((n+6)/7))" -frames:v 1 $D.jpg && echo "$P/shots/$(basename $D).jpg"
