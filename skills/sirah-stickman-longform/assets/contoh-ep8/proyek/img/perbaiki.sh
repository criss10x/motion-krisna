#!/bin/bash
# Perbaikan Ep8 (lihat perbaiki-8.md): 2 gambar dibuat ulang + 10 edit tertarget, lalu tukar hasil -t ke nama asli (aslinya ke pre-edit/).
cd "$(dirname "$0")"
mkdir -p pre-edit/seg01 pre-edit/seg08
[ -f seg01/05-tiga-tahun.png ] && mv seg01/05-tiga-tahun.png pre-edit/seg01/
[ -f seg08/07-ujian.jpg ] && mv seg08/07-ujian.jpg pre-edit/seg08/
/usr/bin/python3 -I gen_nb.py prompts/fix1-seg01.py seg01
sleep $((50 + RANDOM % 60))
/usr/bin/python3 -I gen_nb.py prompts/fix1-seg08.py seg08
sleep $((50 + RANDOM % 60))
/usr/bin/python3 -I edit_nb.py edits-1.json
for f in $(/usr/bin/python3 -I -c "import json;print(' '.join(json.load(open('edits-1.json'))))"); do
  base=${f%.*}; t=$(ls ${base}-t.* 2>/dev/null | head -1)
  [ -n "$t" ] || { echo "TIDAK ADA HASIL: $f"; continue; }
  d=pre-edit/$(dirname $f); mkdir -p $d; mv $f $d/
  mv $t ${base}.${t##*.}
  echo "tukar: $f <- $t"
done
for s in seg01 seg02 seg03 seg04 seg05 seg06 seg07 seg08 seg09 seg11; do bash kontak.sh $s >/dev/null 2>&1; done
echo SELESAI_PERBAIKI
