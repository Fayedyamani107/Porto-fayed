import pymupdf, os, sys
base = r"C:\Users\MyBook Hype AMD\Downloads\Punya marco"
files = ["Bab II.pdf", "Bab III.pdf", "Bab IV.pdf", "Bab V.pdf", "Bab VI.pdf", "Daftar Pustaka.pdf"]
out = []
for f in files:
    p = os.path.join(base, f)
    d = pymupdf.open(p)
    out.append("===== " + f + " pages " + str(d.page_count))
    for i in range(d.page_count):
        out.append("---PAGE " + str(i + 1))
        out.append(d[i].get_text())
open("_marco_chapters.txt", "w", encoding="utf-8").write("\n".join(out))

# fonts of Bab I
d = pymupdf.open(os.path.join(base, "Bab I.pdf"))
fonts = {}
for page in d:
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                key = (s["font"], round(s["size"], 1))
                fonts[key] = fonts.get(key, 0) + len(s["text"])
print("FONTS Bab I:", sorted(fonts.items(), key=lambda x: -x[1])[:10])
print("PAGE RECT:", d[0].rect)
# text alignment / margins
print("blocks page1:", [(round(b['bbox'][0],1), round(b['bbox'][1],1)) for b in d[0].get_text('blocks')][:5])
