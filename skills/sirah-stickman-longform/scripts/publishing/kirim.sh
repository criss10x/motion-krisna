#!/bin/bash
# Kirim ke Repliz SETELAH user bilang "jadwalkan": video panjang (YouTube ID) + 3 Shorts YouTube saja.
# Isi JAM dan SHORTS dulu (cek antrean semua halaman GET /schedule; video panjang = 18:30 WIB terdekat yang kosong,
# Shorts = 18:00 WIB, 1 per hari, setelah Shorts episode sebelumnya). Simulasi dulu tanpa --kirim, lalu jalankan skrip ini di tmux:
#   tmux new-session -d -s kirim "bash projects/<topik>/publishing/kirim.sh 2>&1 | tee projects/<topik>/publishing/jadwal.log"
# Coba ulang otomatis untuk gangguan sementara (402 storage, 5xx, timeout); berhenti kalau galat lain.
T=__TOPIK__
JAM=2026-12-01T18:30+07:00
SHORTS="6:2026-12-20 10:2026-12-21 11:2026-12-22"
cd "$(dirname "$0")/../../.."
P=projects/$T/publishing
kirim() {  # $1 = label, sisanya = perintah
  local lab=$1; shift
  for i in $(seq 1 12); do
    "$@" > $P/kirim-last.log 2>&1
    if grep -q '^OK ' $P/kirim-last.log; then echo "== $lab"; grep '^OK ' $P/kirim-last.log; return 0; fi
    if grep -qE 'HTTP 402|HTTP 5[0-9][0-9]|timed out|URLError|Connection' $P/kirim-last.log; then
      echo "$(TZ=Asia/Jakarta date '+%d %b %H:%M WIB') $lab gangguan sementara, coba lagi 5 menit"; tail -1 $P/kirim-last.log
      sleep 60; /usr/bin/python3 -I $P/bersih-pending.py; sleep 240; continue
    fi
    echo "$(date) GAGAL $lab:"; cat $P/kirim-last.log; exit 1
  done
  echo "GAGAL $lab: 12 kali percobaan"; exit 1
}
kirim "Video panjang" /usr/bin/python3 -I tools/repliz.py youtube $P --jam $JAM --kirim
for s in $SHORTS; do
  n=${s%%:*}; d=${s##*:}
  sleep $((30 + RANDOM % 40))
  kirim "Short $n -> ${d}T18:00+07:00" /usr/bin/python3 -I tools/repliz.py video projects/$T/shorts/s$n --kecuali tiktok,instagram,facebook --jam ${d}T18:00+07:00 --kirim
done
echo SELESAI_KIRIM
