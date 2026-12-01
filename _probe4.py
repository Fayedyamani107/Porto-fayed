import docx
d = docx.Document(r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx")
ps = d.paragraphs
for i in list(range(155, 218)) + list(range(218, 304)) + list(range(387, 461)):
    p = ps[i]
    b = [r.text for r in p.runs if r.bold]
    it = [r.text for r in p.runs if r.italic]
    if b or it:
        print(i, p.style.name, "| BOLD:", b[:3], "| ITALIC:", it[:3], "|", p.text[:70])
