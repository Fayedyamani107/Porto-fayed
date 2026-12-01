import pymupdf, os, sys

base = r"C:\Users\MyBook Hype AMD\Downloads\Punya marco"
files = ["Bab I.pdf", "Daftar Isi.pdf", "Daftar Gambar.pdf", "Daftar Tabel.pdf",
         "Daftar Lampiran.pdf", "Pendahuluan.pdf", "Abstract.pdf", "Abstrak.pdf"]
out = []
for f in files:
    p = os.path.join(base, f)
    if not os.path.exists(p):
        out.append("MISSING " + f)
        continue
    d = pymupdf.open(p)
    out.append("===== " + f + " pages " + str(d.page_count))
    for i in range(min(4, d.page_count)):
        out.append("---PAGE " + str(i + 1))
        out.append(d[i].get_text())
open("_marco_sample.txt", "w", encoding="utf-8").write("\n".join(out))
print("ok")
