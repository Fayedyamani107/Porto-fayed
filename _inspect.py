import docx, zipfile, os
for fn in [r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx",
           r"C:\Users\MyBook Hype AMD\Downloads\Jurnal_Fayed_Yamani_ICUSME2026.docx"]:
    print("=====", os.path.basename(fn))
    d = docx.Document(fn)
    sec = d.sections[0]
    print("page", sec.page_width.cm, sec.page_height.cm, "margins", sec.left_margin.cm, sec.right_margin.cm, sec.top_margin.cm, sec.bottom_margin.cm)
    print("header dist", sec.header_distance.cm, "footer", sec.footer_distance.cm)
    for s in d.styles:
        try:
            if s.type == 1 and s.name in ("Normal","Isi","IsiList","Heading 1","Heading 2","Pustaka","GambarCaption","TabelCaption"):
                f = s.font
                print("STYLE", s.name, f.name, f.size.pt if f.size else None, f.bold,
                      "align", s.paragraph_format.alignment,
                      "ls", s.paragraph_format.line_spacing,
                      "first", s.paragraph_format.first_line_indent.cm if s.paragraph_format.first_line_indent else None,
                      "before", s.paragraph_format.space_before.pt if s.paragraph_format.space_before else None,
                      "after", s.paragraph_format.space_after.pt if s.paragraph_format.space_after else None)
        except Exception as e:
            pass
    with zipfile.ZipFile(fn) as z:
        media = [n for n in z.namelist() if n.startswith("word/media")]
        print("media:", [(m, z.getinfo(m).file_size) for m in media])
