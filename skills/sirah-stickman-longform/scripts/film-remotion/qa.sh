# QA still per adegan (awal/tengah/akhir) + contact sheet: bash qa.sh 02
set -e
n=$1; id=Seg$n; out=../shots/seg$n; mkdir -p $out
fr=$(/usr/bin/python3 -I -c "
import json;c=json.load(open('public/cues/seg$n.json'))
fr=[]
for s in c['scenes']:
  fr+= [int((s['start']+0.6)*30), int(((s['start']+s['end'])/2)*30), int((s['end']-0.3)*30)]
print(' '.join(map(str,fr)))")
i=0; list=""
for f in $fr; do i=$((i+1)); p=$(printf "%s/q%02d.jpg" $out $i); npx remotion still build $id $p --frame=$f --gl=swangle --scale=0.333 --log=error >/dev/null; list="$list -i $p"; done
cols=3; n_in=$i; layout=""
for ((j=0;j<n_in;j++)); do x=$(( (j%cols)*640 )); y=$(( (j/cols)*360 )); layout="$layout${layout:+|}${x}_${y}"; done
ffmpeg -loglevel error -y $list -filter_complex "$(for ((j=0;j<n_in;j++)); do printf "[%d:v]scale=640:360[v%d];" $j $j; done)$(for ((j=0;j<n_in;j++)); do printf "[v%d]" $j; done)xstack=inputs=$n_in:layout=$layout:fill=black" -q:v 4 $out/kontak.jpg
echo "$out/kontak.jpg ($n_in frame)"
