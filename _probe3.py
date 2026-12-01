import docx, re
from docx.oxml.ns import qn
from lxml import etree

d = docx.Document(r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx")

def clean(el, n=1200):
    x = etree.tostring(el, pretty_print=True).decode()
    x = re.sub(r' xmlns:[a-zA-Z0-9]+="[^"]*"', '', x)
    return x[:n]

print("===== COVER PARAGRAPHS 0..19 =====")
for i in range(0, 20):
    p = d.paragraphs[i]
    print(f"--- [{i}] style={p.style.name} align={p.paragraph_format.alignment} text={p.text!r}")
    for r in p.runs:
        print("    run:", repr(r.text), "bold", r.bold, "size", r.font.size.pt if r.font.size else None, "font", r.font.name)

print("===== INLINE SHAPES =====")
for sh in d.inline_shapes:
    rId = sh._inline.graphic.graphicData.pic.blipFill.blip.embed
    print("shape", rId, "cx", round(sh.width.cm, 2), "cy", round(sh.height.cm, 2))

print("===== DRAWINGS CONTEXT =====")
ps = d.paragraphs
for i, p in enumerate(ps):
    if p._p.findall(".//" + qn("w:drawing")):
        nxt = ""
        for j in range(i + 1, min(i + 6, len(ps))):
            if ps[j].text.strip():
                nxt = ps[j].text.strip()[:70]
                break
        print("drawing at", i, "| prev:", ps[i-1].text.strip()[:50], "| next text:", nxt)

print("===== COVER XML (first para) =====")
print(clean(d.paragraphs[0]._p, 1500))
