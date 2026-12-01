import docx, re
d = docx.Document(r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx")
pat = re.compile(r"(Gambar|Tabel|Bab|sub-bab|Sub-bab)\s*[0-9IVX]+")
for i, p in enumerate(d.paragraphs):
    for m in pat.finditer(p.text):
        s = max(0, m.start()-60)
        print(i, "|", p.style.name, "|", p.text[s:m.end()+60].replace("\n", " "))
print("---- first person / pronouns ----")
pat2 = re.compile(r"\b(saya|kami|penulis|kita|aku)\b", re.I)
for i, p in enumerate(d.paragraphs):
    if pat2.search(p.text):
        print(i, p.style.name, "|", p.text[:160])
print("---- tables ----")
for ti, t in enumerate(d.tables):
    print(ti, len(t.rows), "x", len(t.columns), "|", " / ".join(c.text.strip()[:20] for c in t.rows[0].cells))
