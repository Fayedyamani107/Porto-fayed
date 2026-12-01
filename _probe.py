import docx, re
from lxml import etree

d = docx.Document(r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx")

def s(el):
    x = etree.tostring(el, pretty_print=True).decode()
    x = re.sub(r' xmlns:[a-zA-Z0-9]+="[^"]*"', '', x)
    return x

print("=== CAPTION 323 ===")
print(s(d.paragraphs[323]._p)[:1800])
print("=== CAPTION 324 (table) ===")
print(s(d.paragraphs[324]._p)[:1200])
print("=== TABLE2 ===")
print(s(d.tables[2]._tbl)[:2200])
print("=== para 155 heading ===")
print(s(d.paragraphs[155]._p)[:900])
print("=== para 156 heading2 ===")
print(s(d.paragraphs[156]._p)[:700])
