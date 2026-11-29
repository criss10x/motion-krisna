# Hapus file "pending" (unggahan video panjang yang terputus) dari storage Repliz agar unggahan ulang tidak ditolak 402.
# Dipanggil kirim.sh dari root repo. Nama proyek = nama folder dua tingkat di atas file ini.
import os, runpy
T = os.path.basename(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
call = runpy.run_path("tools/repliz.py")["call"]
c, s = call("GET", "/storage/file?page=1&limit=100")
files = s if isinstance(s, list) else (s.get("docs") or s.get("data"))
for f in files:
    if f["status"] == "pending" and f["filename"].startswith(f"{T}_16x9"):
        print("hapus pending", f["id"], call("DELETE", f"/storage/file/{f['id']}")[0])
