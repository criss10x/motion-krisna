# Siapkan proyek longform Sirah Stickman baru. Dari root repo:
#   bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> [jumlah_segmen=8]
#   bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> --contoh ep8     # duplikat Ep8 "Tiga Tahun Pemboikotan" (12 segmen, terisi penuh)
# Mode --contoh menyalin assets/contoh-ep8/proyek/ (naskah, script TTS, STYLE/VOCAB, OPENERS, prompt gambar + edit adab,
# Seg01-12.tsx, make_seg.py, metadata, caption Shorts, kirim.sh) lalu mengganti nama proyek. Tinggal jalankan pipeline (lihat SKILL.md).
set -e
T=$1; [ -z "$T" ] && { echo "pakai: new_project.sh <topik> [jumlah_segmen | --contoh ep8]"; exit 1; }
CONTOH=""; N=8
if [ "$2" = "--contoh" ]; then CONTOH=${3:-ep8}; N=12; elif [ -n "$2" ]; then N=$2; fi
R=$(cd "$(dirname "$0")/../../.." && pwd); K=$R/skills/sirah-stickman-longform; P=$R/projects/$T
[ -e "$P" ] && { echo "$P sudah ada"; exit 1; }
[ -n "$CONTOH" ] && [ ! -d "$K/assets/contoh-$CONTOH/proyek" ] && { echo "contoh tidak ada: $K/assets/contoh-$CONTOH/proyek"; exit 1; }
mkdir -p $P/{sumber,img/style,img/prompts,img/pre-edit,voice/hum,film/sfx,publishing,shorts,shots}
cp -r $R/templates/remotion $P/film-remotion
rm -f $P/film-remotion/src/Video.tsx
cp $K/scripts/film-remotion/src/*.tsx $P/film-remotion/src/
cp $K/scripts/film-remotion/qa.sh $P/film-remotion/
mkdir -p $P/film-remotion/public/{img,cues,audio}
cp $R/templates/logo.png $P/film-remotion/public/logo.png
cp $K/scripts/img/*.py $K/scripts/img/*.sh $P/img/; cp $K/scripts/img/prompts/*.py $P/img/prompts/
cp $K/assets/gaya-h-referensi.jpg $P/img/style/gaya-h.jpg
cp $K/scripts/sumber/transkrip_audio.py $P/sumber/
cp $K/scripts/voice/gen_seg.py $K/scripts/voice/cues_seg.py $K/scripts/voice/run_tts.sh $P/voice/
cp $K/scripts/voice/hum/* $P/voice/hum/
for i in $(seq -f "%02g" 1 $N); do mkdir -p $P/voice/seg$i; cp $R/templates/tighten.py $P/voice/seg$i/; touch $P/voice/seg$i/script.txt; done
cp $K/scripts/film/make_seg.py $K/scripts/film/ratio.py $K/scripts/film/sfx_prepare.sh $K/scripts/film/CREDITS.md $P/film/
cp $K/scripts/publishing/* $P/publishing/
cp $K/scripts/render.sh $K/scripts/render2.sh $P/
# humming 3 momen + audio end screen (siap pakai; bisa dibuat ulang dengan voice/hum/gen_hum.py + choir.sh)
for h in judul doa penutup; do ffmpeg -nostdin -v error -y -i $K/scripts/film/sfx/hum-$h.ogg -ar 48000 -ac 2 $P/film/sfx/hum-$h.wav; done
ffmpeg -nostdin -v error -y -i $K/scripts/film-remotion/public/audio/end.ogg -ar 48000 -ac 2 $P/film-remotion/public/audio/end.wav
# Segments.tsx untuk N segmen (+ kerangka SegNN.tsx dari Seg01 bila belum ada)
{
  echo '// Daftar segmen film (urut). Dibuat new_project.sh; tambah satu baris + satu import per segmen baru.'
  echo 'import React from "react";'
  for i in $(seq -f "%02g" 1 $N); do echo "import { Seg$i } from \"./Seg$i\";"; done
  for i in $(seq -f "%02g" 1 $N); do echo "import c$i from \"../public/cues/seg$i.json\";"; done
  echo ''
  echo 'export const SEGMENTS: { id: string; C: React.FC; dur: number }[] = ['
  for i in $(seq -f "%02g" 1 $N); do echo "  { id: \"Seg$i\", C: Seg$i, dur: c$i.duration },"; done
  echo '];'
} > $P/film-remotion/src/Segments.tsx
for i in $(seq -f "%02g" 2 $N); do
  [ -f $P/film-remotion/src/Seg$i.tsx ] || sed -e "s/seg01/seg$i/g" -e "s/Seg01/Seg$i/g" -e "s/num={1} title=\"[^\"]*\"/num={$((10#$i))} title=\"JUDUL BAB\"/" $P/film-remotion/src/Seg01.tsx > $P/film-remotion/src/Seg$i.tsx
done
# mode contoh: timpa dengan isi episode contoh lalu ganti nama proyek
if [ -n "$CONTOH" ]; then
  cp -r $K/assets/contoh-$CONTOH/proyek/. $P/
fi
grep -rlI "__TOPIK__\|nabi-08-boikot" $P --exclude-dir=node_modules --exclude-dir=film-remotion/node_modules 2>/dev/null | while read f; do sed -i -e "s/__TOPIK__/$T/g" -e "s/nabi-08-boikot/$T/g" "$f"; done
chmod +x $P/*.sh $P/img/*.sh $P/voice/run_tts.sh $P/publishing/kirim.sh 2>/dev/null || true
[ -f $P/film-remotion/public/grain.png ] || /usr/bin/python3 -I -c "
import numpy as np, zlib, struct
a=(np.random.default_rng(3).normal(128,40,(256,256)).clip(0,255)).astype(np.uint8)
raw=b''.join(b'\x00'+r.tobytes() for r in a)
def ch(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
open('$P/film-remotion/public/grain.png','wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',256,256,8,0,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b''))"
echo "Proyek siap: $P (${N} segmen${CONTOH:+, isi contoh $CONTOH})"
echo "Berikutnya: cd $P/film-remotion && npm i && npx remotion browser ensure ; lalu dari $P: bash film/sfx_prepare.sh"
