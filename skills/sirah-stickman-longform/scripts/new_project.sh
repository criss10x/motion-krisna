# Siapkan proyek longform Sirah Stickman baru. Dari root repo: bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> [jumlah_segmen=8]
set -e
T=$1; N=${2:-8}; [ -z "$T" ] && { echo "pakai: new_project.sh <topik> [jumlah_segmen]"; exit 1; }
R=$(cd "$(dirname "$0")/../../.." && pwd); K=$R/skills/sirah-stickman-longform; P=$R/projects/$T
[ -e "$P" ] && { echo "$P sudah ada"; exit 1; }
mkdir -p $P/{sumber,img/style,img/prompts,voice/hum,film,publishing,shorts,shots}
cp -r $R/templates/remotion $P/film-remotion
rm -f $P/film-remotion/src/Video.tsx
cp $K/scripts/film-remotion/src/*.tsx $P/film-remotion/src/
cp $K/scripts/film-remotion/qa.sh $P/film-remotion/
mkdir -p $P/film-remotion/public/{img,cues,audio}
cp $R/templates/logo.png $P/film-remotion/public/logo.png
cp $K/scripts/img/*.py $K/scripts/img/kontak.sh $P/img/; cp $K/scripts/img/prompts/*.py $P/img/prompts/
cp $K/assets/gaya-h-referensi.jpg $P/img/style/gaya-h.jpg
cp $K/scripts/sumber/transkrip_audio.py $P/sumber/
cp $K/scripts/voice/gen_seg.py $K/scripts/voice/cues_seg.py $P/voice/
cp $K/scripts/voice/hum/* $P/voice/hum/
for i in $(seq -f "%02g" 1 $N); do mkdir -p $P/voice/seg$i; cp $R/templates/tighten.py $P/voice/seg$i/; touch $P/voice/seg$i/script.txt; done
cp $K/scripts/film/make_seg.py $K/scripts/film/ratio.py $K/scripts/film/sfx_prepare.sh $K/scripts/film/CREDITS.md $P/film/
cp $K/scripts/publishing/* $P/publishing/
[ -f $P/film-remotion/public/grain.png ] || /usr/bin/python3 -I -c "
import numpy as np, zlib, struct
a=(np.random.default_rng(3).normal(128,40,(256,256)).clip(0,255)).astype(np.uint8)
raw=b''.join(b'\x00'+r.tobytes() for r in a)
def ch(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
open('$P/film-remotion/public/grain.png','wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',256,256,8,0,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b''))"
echo "Proyek siap: $P"
echo "Berikutnya: cd $P/film-remotion && npm i && npx remotion browser ensure ; lalu bash film/sfx_prepare.sh dari $P"
