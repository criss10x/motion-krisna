# Siapkan pustaka SFX proyek (sekali per proyek). Dari projects/<topik>/: bash film/sfx_prepare.sh
# Sumber: pustaka CC0/CC BY di /root/referensi/stickman-video-director (repo kaomei) + ringkikan kuda dari Wikimedia Commons.
# Hasil: film/sfx/n-*.wav (latar = loudnorm -18,6 LUFS setara narasi; efek pendek = puncak -1 dBFS) + CREDITS.md
set -e
L=/root/referensi/stickman-video-director/assets/b-audio-library/audio
S=film/sfx; O=film/sfx-orig; D=film/sfx-dl; mkdir -p $S $O $D
cp $L/horse-trotting/Trot.ogg $O/trot.ogg; cp $L/antum-fire/fire-1.wav $O/fire.wav; cp $L/isaiah-birds/birds-isaiah658_0.ogg $O/birds.ogg
cp $L/kresiek-amb-outside/amb_outdoor1_loop.ogg $O/outdoor.ogg; cp $L/starninjas-crowd/crowd_shouting_0.ogg $O/crowd.ogg
cp $L/kenney-rpg/chop.ogg $L/kenney-rpg/drawKnife1.ogg $O/; mv $O/drawKnife1.ogg $O/draw.ogg
for i in 0 1 2 3 4; do cp $L/kenney-impact/impactMining_00$i.ogg $O/mining$i.ogg; done
cp $L/kenney-impact/impactMetal_heavy_000.ogg $O/metal-heavy.ogg; cp $L/kenney-impact/impactWood_heavy_000.ogg $O/wood-heavy.ogg; cp $L/kenney-impact/impactPunch_heavy_000.ogg $O/punch.ogg
cp $L/kenney-rpg/cloth1.ogg $L/kenney-rpg/cloth3.ogg $L/kenney-rpg/metalPot1.ogg $L/kenney-rpg/metalPot2.ogg $O/; mv $O/metalPot1.ogg $O/pot1.ogg; mv $O/metalPot2.ogg $O/pot2.ogg
for i in 0 1 2 3; do cp $L/kenney-rpg/footstep0$i.ogg $O/; done
for c in 1 2 3; do cp $L/kenney-rpg/creak$c.ogg $O/; done
for g in ground grass muffled clicky; do cp $L/horse-gallop/$g.mp3 $O/gallop-$g.mp3; done
UA="sirah-stickman-sfx/1.0"; W=https://upload.wikimedia.org/wikipedia/commons
curl -s -A "$UA" -o $D/w1.ogg $W/d/db/Wiehern.ogg
for x in "a/a4:s001" "0/0c:s003" "7/7a:s004"; do curl -s -A "$UA" -o $D/m-${x#*:}.oga "$W/${x%%:*}/Mares-Prefer-the-Voices-of-Highly-Fertile-Stallions-pone.0118468.${x#*:}.oga"; done
curl -s -A "$UA" -o $D/b-s2.oga $W/c/c6/Segregation-of-information-about-emotional-arousal-and-valence-in-horse-whinnies-srep09989-s2.oga
curl -s -A "$UA" -o $D/b-s3.oga $W/7/7d/Segregation-of-information-about-emotional-arousal-and-valence-in-horse-whinnies-srep09989-s3.oga
cut(){ ffmpeg -loglevel error -y -ss $2 -to $3 -i "$D/$1" -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" -ar 44100 "$O/$4.wav"; }
cut w1.ogg 0 3 whinny1; cut m-s001.oga 0 3 whinny2; cut m-s003.oga 0 4.1 whinny3; cut m-s004.oga 0 3.4 whinny4
cut b-s2.oga 0 1.95 whinny5; cut b-s2.oga 3.85 8.76 whinny6; cut b-s3.oga 0 3.3 whinny7; cut b-s3.oga 5.25 7.05 whinny8; cut b-s3.oga 12.0 16.15 whinny9; cut b-s3.oga 18.1 20.42 whinny10
cd $O
for f in trot.ogg crowd.ogg fire.wav outdoor.ogg birds.ogg whinny*.wav; do ffmpeg -loglevel error -y -i $f -af loudnorm=I=-18.6:TP=-1.0:LRA=20 -ar 48000 -ac 1 ../sfx/n-${f%.*}.wav; done
for f in gallop-*.mp3 mining*.ogg metal-heavy.ogg wood-heavy.ogg punch.ogg draw.ogg cloth*.ogg pot*.ogg footstep0*.ogg chop.ogg creak*.ogg; do
  pk=$(ffmpeg -i $f -af volumedetect -f null - 2>&1 | grep -oE 'max_volume: [-0-9.]+' | awk '{print $2}')
  ffmpeg -loglevel error -y -i $f -af volume=$(awk "BEGIN{print -1.0-($pk)}")dB -ar 48000 -ac 1 ../sfx/n-${f%.*}.wav
done
cd - >/dev/null
for f in $S/n-whinny1.wav $S/n-whinny6.wav; do ffmpeg -i $f -af volumedetect -f null - 2>&1 | grep -q "mean_volume: -[1-3][0-9]" || { echo "PERINGATAN: $f sunyi/aneh"; }; done
echo "$(ls $S/n-*.wav | wc -l) file SFX siap di $S (kredit: lihat CREDITS.md skill, wajib cantumkan yang CC BY di deskripsi)"
