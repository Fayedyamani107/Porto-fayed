import docx
d = docx.Document(r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx")
ps = d.paragraphs
ranges = {"front": (0, 155), "bab1": (155, 218), "bab2": (218, 304), "bab5": (387, 443), "bab6": (443, len(ps))}
for k, (a, b) in ranges.items():
    out = []
    for i in range(a, min(b, len(ps))):
        p = ps[i]
        t = p.text.strip()
        if t:
            out.append(f"[{i}] ({p.style.name}) {t}")
    open(f"_{k}.txt", "w", encoding="utf-8").write("\n\n".join(out))
    print(k, len("\n\n".join(out)))
