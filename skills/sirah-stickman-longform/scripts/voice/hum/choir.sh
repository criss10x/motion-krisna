# bash choir.sh in.wav out.wav : humming -> paduan suara vokal (oktaf bawah + detune + gema ruang), tanpa alat musik
sr=$(ffprobe -v error -show_entries stream=sample_rate -of csv=p=0 "$1")
ffmpeg -loglevel error -y -i "$1" -filter_complex "[0]asplit=3[a][b][c];\
[b]asetrate=$sr*0.5,aresample=$sr,atempo=2.0,volume=0.4[oct];\
[c]asetrate=$sr*1.0059,aresample=$sr,atempo=0.99414,adelay=35,volume=0.55[det];\
[a][oct][det]amix=inputs=3:normalize=0,aecho=0.8:0.6:70|140|260|420:0.35|0.28|0.2|0.12,highpass=f=90,lowpass=f=6500,afade=t=in:d=0.8,loudnorm=I=-18.6:TP=-1.5" -ar 48000 -ac 1 "$2"
