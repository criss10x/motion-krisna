"""Slot jadwal Repliz akun ID, semua halaman (hanya membaca). repliz.py jadwal cuma halaman 1.
  /usr/bin/python3 -I tools/slots.py [hari=10] [jam=11,18,20]   -> tabel WIB per hari: isi slot / KOSONG
Sejak 5 Des 2026 video ID baru hanya 2 slot/hari: 11:00 + 20:00 WIB (04:00 dihentikan; jadwal 04:00 lama tetap tampil). 18:00 = Shorts longform (YouTube)."""
import datetime as dt, os, runpy, sys
call = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "repliz.py"))["call"]
days = int(sys.argv[1]) if len(sys.argv) > 1 else 10
jam = [int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else "11,18,20").split(",")]
WIB = dt.timezone(dt.timedelta(hours=7)); now = dt.datetime.now(WIB)
rows, p = {}, 1
while True:
    r = call("GET", f"/schedule?page={p}&limit=100"); r = r[1] if isinstance(r, tuple) else r
    for x in r["docs"]:
        if x.get("scheduleAt") and x["account"]["username"] != "@muslim.levelingup":
            w = dt.datetime.fromisoformat(x["scheduleAt"].replace("Z", "+00:00")).astimezone(WIB)
            if w >= now - dt.timedelta(hours=1):
                rows.setdefault(w.replace(second=0, microsecond=0), []).append((x["account"]["type"], (x.get("title") or x.get("description") or "")[:40].replace("\n", " ")))
    if not r["hasNextPage"]: break
    p += 1
H = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
for d in range(days):
    day = (now + dt.timedelta(days=d)).replace(minute=0, second=0, microsecond=0)
    print(f"{H[day.weekday()]} {day:%d %b}")
    slots = {day.replace(hour=j): None for j in jam}
    for w in sorted(set(slots) | {k for k in rows if k.date() == day.date()}):
        if w < now and w not in rows: continue
        v = rows.get(w)
        print(f"   {w:%H:%M}", "KOSONG" if not v else f"{'+'.join(sorted({a for a, _ in v}))}: {next((t for a, t in v if a == 'youtube'), v[0][1])}")
