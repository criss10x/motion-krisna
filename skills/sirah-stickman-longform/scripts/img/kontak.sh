#!/bin/bash
# Contact sheet 3 kolom dari semua gambar di folder: bash kontak.sh seg03
cd "$1" || exit 1
L=$(ls *.png *.jpg 2>/dev/null | grep -v kontak | sort); n=0; args=""; filt=""
for f in $L; do args="$args -i $f"; filt="$filt[$n]scale=640:360,setsar=1,drawtext=text='$((n+1))':x=8:y=8:fontsize=30:fontcolor=yellow:box=1:boxcolor=black[v$n];"; n=$((n+1)); done
pad=$(( (3 - n % 3) % 3 )); ins=""
for i in $(seq 0 $((n-1))); do ins="$ins[v$i]"; done
for i in $(seq 1 $pad); do filt="$filt color=black:s=640x360:d=1[p$i];"; ins="$ins[p$i]"; done
ffmpeg -v error -y $args -filter_complex "${filt}${ins}xstack=inputs=$((n+pad)):layout=$(/usr/bin/python3 -I -c "
n=$((n+pad));print('|'.join(f'{(i%3)*640}_{(i//3)*360}' for i in range(n)))")" -frames:v 1 -q:v 3 kontak.jpg && echo "kontak.jpg ($n gambar)"
