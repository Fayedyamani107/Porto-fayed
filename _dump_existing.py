import docx
fn = r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx"
d = docx.Document(fn)
out = []
for i, p in enumerate(d.paragraphs):
    t = p.text.strip()
    if t:
        out.append(f"[{i}] ({p.style.name}) {t}")
out.append(f"TABLES: {len(d.tables)}")
for ti, tb in enumerate(d.tables):
    out.append(f"--- TABLE {ti} ({len(tb.rows)}x{len(tb.columns)}) ---")
    for r in tb.rows:
        out.append(" | ".join(c.text.strip().replace("\n", " / ") for c in r.cells))
open("_laporan_existing.txt", "w", encoding="utf-8").write("\n".join(out))
print("ok", len(out))
