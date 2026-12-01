# -*- coding: utf-8 -*-
"""Membangun draf Laporan TA 6 bab dari dokumen lama + konten baru."""
import copy
import os
import re

import docx
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt

from _c3 import BLOCKS3
from _c4 import BLOCKS4

SRC = r"C:\Users\MyBook Hype AMD\Downloads\Laporan TA fayed.docx"
OUT = r"C:\Users\MyBook Hype AMD\Downloads\porto web aing\_draft_raw.docx"
IMGDIR = r"C:\Users\MyBook Hype AMD\Downloads\porto web aing\_imgs"
os.makedirs(IMGDIR, exist_ok=True)

src = docx.Document(SRC)
ps = src.paragraphs

# ---------------------------------------------------------------- gambar lama
IMG_MAP = {"logo": "rId8", "pie": "rId11", "flowchart": "rId12",
           "lr": "rId13", "ne": "rId14", "md": "rId15"}
IMG_FILES = {}
for key, rid in IMG_MAP.items():
    part = src.part.related_parts[rid]
    ext = os.path.splitext(part.partname)[1]
    path = os.path.join(IMGDIR, key + ext)
    with open(path, "wb") as f:
        f.write(part.blob)
    IMG_FILES[key] = path

# ---------------------------------------------------------------- tabel data
T3_1 = [
    ["Berkas Data Kasus", "Label"],
    ["Perkara Partai Politik", "Perdata"],
    ["Perkara Merek", "Perdata"],
    ["Perkara Kepailitan", "Perdata"],
    ["Perkara Hak Cipta", "Perdata"],
    ["Perkara Arbitrase", "Perdata"],
    ["Perkara ITE", "Pidana"],
    ["Perkara Korupsi", "Pidana"],
    ["Perkara KDRT", "Pidana"],
    ["Perkara Pembunuhan", "Pidana"],
    ["Perkara Pertambangan", "Pidana"],
]

T3_2 = [["Skenario", "Max Depth", "Learning Rate", "N Estimator"]]
for i, (md, lr, ne) in enumerate([
    (1, 0.01, 150), (3, 0.01, 150), (5, 0.01, 150), (7, 0.01, 150), (9, 0.01, 150),
    (3, 0.001, 150), (3, 0.01, 150), (3, 0.1, 150), (3, 0.2, 150),
    (3, 0.01, 50), (3, 0.01, 150), (3, 0.01, 200), (3, 0.01, 250),
    (3, 0.01, 300), (3, 0.01, 350),
], start=1):
    T3_2.append([str(i), str(md), ("0,001" if lr == 0.001 else ("0,01" if lr == 0.01 else
                                   ("0,1" if lr == 0.1 else "0,2"))), str(ne)])

T2_1 = [
    ["Penelitian", "Data dan Kategori", "Metode", "Hasil"],
    ["Wicaksono et al. (2023)",
     "255 putusan PHI dan 255 putusan non-PHI",
     "TF-IDF dengan SVM, XGBoost, dan Bi-LSTM",
     "Bi-LSTM mencapai akurasi 100%; XGBoost berada pada peringkat kedua setelah optimasi parameter"],
    ["Aditya et al. (2024)",
     "500 putusan pengadilan perdata Mahkamah Agung Republik Indonesia",
     "Legal-BERT dan IndoLegal-BERT",
     "IndoLegal-BERT memperoleh skor lebih baik daripada Legal-BERT"],
    ["Nasution dan Suprapto (2025)",
     "21.630 putusan Mahkamah Agung Republik Indonesia",
     "Word2Vec dan FastText dengan Random Forest",
     "Akurasi 63%–81% pada klasifikasi kategori pidana"],
    ["Drakokhrust et al. (2025)",
     "Putusan perkara perdata, pidana, dan tata usaha negara",
     "TF-IDF dengan regresi logistik",
     "Akurasi 96% pada klasifikasi tiga kategori perkara"],
    ["Penelitian ini (2026)",
     "400 putusan perdata dan 400 putusan pidana",
     "TF-IDF dengan XGBoost dan optimasi hyperparameter",
     "Akurasi dan F1-Score 98,75% pada konfigurasi optimal"],
]

T4_1 = [
    ["Aspek", "Sistem Terdahulu", "Sistem Baru"],
    ["Cara penentuan kategori",
     "Pembacaan dan penafsiran manual, dengan bantuan aturan kata kunci sederhana",
     "Klasifikasi otomatis berbasis pola kosakata hasil pembelajaran"],
    ["Kecepatan pengelompokan",
     "Meningkat sebanding dengan jumlah dokumen dan jumlah pemeriksa",
     "Tetap untuk setiap dokumen dan dapat dijalankan pada seluruh koleksi"],
    ["Konsistensi hasil",
     "Bergantung pada penafsiran masing-masing pemeriksa",
     "Mengikuti standar penilaian yang sama untuk seluruh dokumen"],
    ["Penyesuaian parameter",
     "Tidak tersedia",
     "Hyperparameter diuji melalui lima belas skenario isolasi variabel"],
    ["Kebutuhan sumber daya",
     "Tenaga pemeriksa dan waktu penelaahan",
     "Komputasi ringan dengan Max Depth 3, Learning Rate 0,01, dan N Estimator 150"],
    ["Bentuk keluaran",
     "Kategori pada arsip yang dicatat secara manual",
     "Label kategori beserta metrik akurasi dan F1-Score"],
    ["Ketertelusuran keputusan",
     "Umumnya tidak terekam",
     "Dapat ditelusuri melalui fitur dominan yang memengaruhi keputusan"],
]

T4_2 = [
    ["Kode", "Kebutuhan", "Deskripsi"],
    ["KF-01", "Memuat dataset",
     "Membaca dokumen putusan dari direktori perdata dan pidana beserta labelnya"],
    ["KF-02", "Menampilkan sebaran label",
     "Menghitung dan menampilkan jumlah dokumen pada setiap label untuk memeriksa keseimbangan data"],
    ["KF-03", "Pra-pemrosesan teks",
     "Menjalankan case folding, tokenizing, stopword removal, dan stemming secara berurutan"],
    ["KF-04", "Ekstraksi fitur",
     "Mengubah teks yang telah bersih menjadi matriks bobot TF-IDF"],
    ["KF-05", "Pembagian data",
     "Membagi data menjadi data latih dan data uji dengan skema stratified 80:20"],
    ["KF-06", "Pelatihan model",
     "Melatih model XGBoost dengan konfigurasi Max Depth, Learning Rate, dan N Estimator yang ditentukan"],
    ["KF-07", "Evaluasi model",
     "Menghitung akurasi dan F1-Score model pada data uji"],
    ["KF-08", "Pengujian hyperparameter",
     "Menjalankan kelima belas skenario pengujian secara berurutan"],
    ["KF-09", "Penyimpanan hasil",
     "Menyimpan konfigurasi, nilai kinerja, dan berkas model yang telah dilatih"],
    ["KF-10", "Penyajian ringkasan",
     "Menampilkan ringkasan hasil pengujian dalam bentuk tabel dan grafik"],
]

T4_3 = [
    ["Kode", "Aspek", "Deskripsi"],
    ["KNF-01", "Kinerja",
     "Menghasilkan akurasi dan F1-Score yang seimbang pada data uji"],
    ["KNF-02", "Efisiensi",
     "Memilih konfigurasi dengan beban komputasi terkecil di antara konfigurasi yang berkinerja maksimum"],
    ["KNF-03", "Konsistensi",
     "Menerapkan prosedur yang sama pada seluruh dokumen dan seluruh skenario pengujian"],
    ["KNF-04", "Keterulangan",
     "Menghasilkan angka yang sama apabila dijalankan ulang pada data dan konfigurasi yang sama"],
    ["KNF-05", "Interpretabilitas",
     "Menampilkan fitur dominan yang memengaruhi keputusan model"],
    ["KNF-06", "Keterpeliharaan",
     "Tersusun modular menurut tahapan sehingga dapat diubah sebagian tanpa menulis ulang keseluruhan program"],
    ["KNF-07", "Portabilitas",
     "Dapat dijalankan pada lingkungan Python tanpa memerlukan perangkat keras khusus"],
]

T4_4 = [
    ["No.", "Perangkat Lunak", "Fungsi"],
    ["1.", "Python 3", "Bahasa pemrograman yang dipakai untuk menyusun seluruh pipeline pengolahan"],
    ["2.", "Lingkungan notebook", "Menjalankan setiap tahapan secara bertahap dan menampilkan keluarannya"],
    ["3.", "XGBoost", "Algoritme klasifikasi berbasis gradient boosting"],
    ["4.", "scikit-learn", "Pembagian data, penghitungan metrik, dan alat bantu evaluasi"],
    ["5.", "NLTK", "Penyediaan daftar kata umum untuk stopword removal"],
    ["6.", "Sastrawi", "Stemming bahasa Indonesia untuk mengembalikan kata ke bentuk dasar"],
    ["7.", "pandas dan NumPy", "Pembacaan data, pengelolaan tabel, dan operasi matriks"],
    ["8.", "Matplotlib", "Visualisasi hasil pengujian dalam bentuk grafik"],
]

T4_5 = [
    ["No.", "Komponen", "Spesifikasi Minimum"],
    ["1.", "Prosesor", "4 inti dengan kecepatan 2,0 GHz"],
    ["2.", "Memori (RAM)", "8 GB, disarankan 16 GB"],
    ["3.", "Penyimpanan", "Ruang kosong 10 GB"],
    ["4.", "Layar", "Resolusi 1366 × 768"],
]

TABLES = {"t2_1": T2_1, "t3_1": T3_1, "t3_2": T3_2, "t4_1": T4_1,
          "t4_2": T4_2, "t4_3": T4_3, "t4_4": T4_4, "t4_5": T4_5}

# tabel ringkasan hasil (diambil apa adanya dari dokumen lama)
t5 = src.tables[7]
T5 = [[c.text.strip().replace("\n", " ") for c in r.cells] for r in t5.rows]
TABLES["t5_1"] = T5

COLW = {
    "t2_1": [3.0, 3.3, 3.6, 4.1],
    "t3_1": [8.4, 5.6],
    "t3_2": [3.5, 3.5, 3.5, 3.5],
    "t4_1": [3.6, 4.6, 5.8],
    "t4_2": [1.7, 4.0, 8.3],
    "t4_3": [1.9, 3.4, 8.7],
    "t4_4": [1.3, 4.0, 8.7],
    "t4_5": [1.3, 4.0, 8.7],
    "t5_1": [1.6, 1.6, 1.6, 1.6, 3.4, 3.2],
}

# ---------------------------------------------------------------- ekstraksi
def extract(a, b):
    out = []
    for p in ps[a:b]:
        t = p.text.strip()
        if not t:
            continue
        bold = bool(p.runs) and all(r.bold for r in p.runs if r.text.strip())
        st = p.style.name if p.style is not None else ""
        if st.startswith("Heading"):
            out.append(("h2", t))
            continue
        kind = "lead" if bold else "para"
        if st == "IsiList":
            kind = "li"
        out.append((kind, t))
    return out


bab1 = extract(156, 217)
bab2 = extract(219, 304)
bab5 = extract(389, 442)
bab6 = extract(444, 460)
pustaka = extract(462, len(ps))

# ---------------------------------------------------------------- revisi teks
REPL = {
    "3. Bab III Metode Penelitian, menjelaskan paradigma penelitian serta metode yang digunakan, "
    "mulai dari pengumpulan dataset, pra-pemrosesan teks, ekstraksi fitur, pemodelan XGBoost, "
    "sampai dengan prosedur evaluasi.":
    "3. Bab III Tahapan Pelaksanaan, menjelaskan langkah-langkah pelaksanaan penelitian mulai dari "
    "pengumpulan dataset, pra-pemrosesan teks, ekstraksi fitur, pembagian data, pelatihan model, "
    "evaluasi, sampai dengan analisis hasil, serta metode pengujian yang dipakai untuk menilai "
    "setiap konfigurasi hyperparameter.",

    "4. Bab IV Perencanaan, memaparkan langkah-langkah penelitian dalam bentuk bagan alur beserta "
    "penjelasannya dan rancangan pengujian berupa skenario eksperimen hyperparameter.":
    "4. Bab IV Perancangan, memaparkan analisis sistem terdahulu, spesifikasi kebutuhan sistem baru, "
    "serta rancangan sistem yang mencakup arsitektur, alur pengolahan data, antarmuka program, dan "
    "keluaran yang dihasilkan.",
}

def fix(text):
    return REPL.get(text, text)

def replace_in(blocks, old, new):
    for i, (k, t) in enumerate(blocks):
        if old in t:
            blocks[i] = (k, t.replace(old, new))

# 1.6 penutup: sesuaikan penyebutan bab
for blk in (bab1,):
    replace_in(blk, "cara penelitian dijalankan diuraikan pada Bab III, rancangan pengujian "
                    "ditetapkan pada Bab IV",
                    "tahapan pelaksanaan penelitian diuraikan pada Bab III, perancangan sistem "
                    "beserta rancangan pengujiannya dipaparkan pada Bab IV")
    replace_in(blk, "pembaca yang ingin menilai ketepatan cara penelitian dapat langsung menuju "
                    "Bab III dan Bab IV",
                    "pembaca yang ingin menilai ketepatan pelaksanaan dan perancangan penelitian "
                    "dapat langsung menuju Bab III dan Bab IV")

# ---------------------------------------------------------------- blok Bab II
bab2 = [(k, fix(t)) for k, t in bab2]
sisip = [
    ("para", "Perbandingan antara penelitian terdahulu dan penelitian ini dapat dilihat pada "
             "Tabel 2.1. Tabel tersebut merangkum data yang dipakai, metode yang diterapkan, dan "
             "hasil yang dicapai oleh setiap kajian, sehingga posisi penelitian ini dapat dibaca "
             "secara langsung tanpa harus menelusuri uraian setiap studi satu per satu."),
    ("cap_t", "Perbandingan penelitian terdahulu dengan penelitian ini", "t2_1"),
    ("para", "Tabel 2.1 menunjukkan bahwa keempat kajian terdahulu menempuh jalur yang berbeda, "
             "mulai dari model bahasa berbasis transformer, representasi vektor kata, sampai fitur "
             "frekuensi kata dengan pengklasifikasi klasik atau ensemble. Perbedaan jalur tersebut "
             "membawa konsekuensi pada kebutuhan sumber daya dan pada tingkat kinerja yang dicapai. "
             "Kajian yang memakai model bahasa besar memperoleh pemahaman konteks yang lebih dalam, "
             "tetapi menuntut pelatihan awal yang berat, sedangkan kajian yang memakai fitur "
             "frekuensi kata memperoleh kinerja tinggi dengan biaya komputasi yang jauh lebih kecil."),
    ("para", "Perbedaan yang paling menonjol antara penelitian ini dan keempat kajian tersebut "
             "terletak pada kedalaman pengujian konfigurasi. Kajian terdahulu umumnya "
             "membandingkan antaralgoritme atau memilih representasi fitur, sedangkan penelitian "
             "ini menggunakan satu kombinasi yang telah terbukti kuat, yaitu TF-IDF dan XGBoost, "
             "lalu mengujinya secara mendalam untuk menemukan titik optimal dan titik saturasinya. "
             "Dengan fokus tersebut, kontribusi penelitian ini tidak bersaing dengan kajian "
             "terdahulu, melainkan melengkapi mereka dengan pemahaman yang lebih rinci mengenai "
             "perilaku XGBoost pada domain dokumen hukum berbahasa Indonesia."),
]
idx = next(i for i, (k, t) in enumerate(bab2)
           if t.startswith("Perbedaan mendasar penelitian ini"))
bab2[idx + 1:idx + 1] = sisip

# ---------------------------------------------------------------- blok Bab V
bab5 = [(k, t) for k, t in bab5]
cap_keys = ["lr", "ne", "md"]
ci = 0
out5 = []
for k, t in bab5:
    if re.match(r"^Gambar 5\.\d+\s+[A-Z]", t):
        out5.append(("img", cap_keys[ci], None))
        out5.append(("cap_g", t.split(" ", 2)[2], 5))
        ci += 1
    elif t.startswith("Tabel 5.1 Ringkasan"):
        out5.append(("cap_t", t.split(" ", 2)[2], "t5_1"))
    else:
        out5.append((k, t))
bab5 = out5

# ---------------------------------------------------------------- blok Bab VI
bab6 = [(k, fix(t)) for k, t in bab6]
# urutkan ulang: paragraf penjelasan saran diletakkan setelah daftar saran
saran_after = [b for b in bab6 if b[1].startswith(("Ketiga rekomendasi tersebut", "Saran terakhir ini",
                                                   "Urutan ketiga saran tersebut"))]
bab6 = [b for b in bab6 if b not in saran_after]
pos = max(i for i, b in enumerate(bab6) if b[0] == "li") + 1
bab6[pos:pos] = saran_after

# ---------------------------------------------------------------- util XML
def set_cell_margins(table, top=60, bottom=60, left=100, right=100):
    tblPr = table._tbl.tblPr
    mar = OxmlElement("w:tblCellMar")
    for tag, val in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        el = OxmlElement(f"w:{tag}")
        el.set(qn("w:w"), str(val))
        el.set(qn("w:type"), "dxa")
        mar.append(el)
    tblPr.append(mar)


def set_borders(table, sz="4"):
    tblPr = table._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), sz)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), "000000")
        borders.append(el)
    tblPr.append(borders)


def add_field(paragraph, instr, placeholder="", bold=False, size=None):
    r1 = paragraph.add_run()
    fc = OxmlElement("w:fldChar")
    fc.set(qn("w:fldCharType"), "begin")
    r1._r.append(fc)

    r2 = paragraph.add_run()
    it = OxmlElement("w:instrText")
    it.set(qn("xml:space"), "preserve")
    it.text = instr
    r2._r.append(it)

    r3 = paragraph.add_run()
    fc2 = OxmlElement("w:fldChar")
    fc2.set(qn("w:fldCharType"), "separate")
    r3._r.append(fc2)

    r4 = paragraph.add_run(placeholder)
    r4.bold = bold
    if size:
        r4.font.size = Pt(size)

    r5 = paragraph.add_run()
    fc3 = OxmlElement("w:fldChar")
    fc3.set(qn("w:fldCharType"), "end")
    r5._r.append(fc3)


def pg_num_type(section, fmt=None, start=None):
    sectPr = section._sectPr
    el = sectPr.find(qn("w:pgNumType"))
    if el is None:
        el = OxmlElement("w:pgNumType")
        sectPr.append(el)
    if fmt:
        el.set(qn("w:fmt"), fmt)
    if start is not None:
        el.set(qn("w:start"), str(start))
    else:
        if el.get(qn("w:start")) is not None:
            del el.attrib[qn("w:start")]


# ---------------------------------------------------------------- dokumen baru
doc = docx.Document(SRC)
body = doc.element.body
sectPr_body = body.find(qn("w:sectPr"))
children = list(body)
# indeks anak tubuh yang memuat sectPr (batas halaman lama)
bounds = []
for i, ch in enumerate(children):
    if ch.tag == qn("w:p"):
        pPr = ch.find(qn("w:pPr"))
        if pPr is not None and pPr.find(qn("w:sectPr")) is not None:
            bounds.append(i)
blocks = []
start = 0
for b in bounds:
    blocks.append(children[start:b])
    start = b + 1
blocks.append(children[start:])

# blok: 0 sampul, 1..6 halaman awal, 7 daftar isi, 8 daftar gambar, 9 daftar tabel,
# 10..15 bab I..VI, 16 sisa
cover_els = [copy.deepcopy(e) for e in blocks[0]]
front_els = [[copy.deepcopy(e) for e in blocks[i]] for i in range(1, 7)]

# kosongkan tubuh dokumen
for ch in list(body):
    if ch is not sectPr_body:
        body.remove(ch)

# ---- sampul
for e in cover_els:
    body.insert(body.index(sectPr_body), e)

# ganti tahun pada sampul
for e in cover_els:
    for t in e.iter(qn("w:t")):
        if t.text and t.text.strip() == "2025":
            t.text = "2026"

# ---- bagian halaman awal (i, ii, ...)
sec = doc.add_section(WD_SECTION.NEW_PAGE)

# halaman judul: salinan sampul dengan keterangan pengajuan
judul_els = [copy.deepcopy(e) for e in cover_els]
for e in judul_els:
    for t in e.iter(qn("w:t")):
        if t.text and "Disusun oleh:" in t.text:
            t.text = ("Diajukan untuk memenuhi salah satu syarat memperoleh Gelar Sarjana dalam "
                      "Bidang Informatika pada Fakultas Teknologi dan Desain, Universitas "
                      "Pembangunan Jaya")
for e in judul_els:
    body.insert(body.index(sectPr_body), e)


def append_els(els, page_break=True):
    first_p = None
    for e in els:
        body.insert(body.index(sectPr_body), e)
        if first_p is None and e.tag == qn("w:p"):
            first_p = e
    if page_break and first_p is not None:
        pPr = first_p.find(qn("w:pPr"))
        if pPr is None:
            pPr = OxmlElement("w:pPr")
            first_p.insert(0, pPr)
        pbb = OxmlElement("w:pageBreakBefore")
        pPr.insert(0, pbb)


for i, els in enumerate(front_els):
    append_els(els, page_break=True)


def add_p(text="", style="Normal", **kw):
    p = doc.add_paragraph(text, style=style)
    return p


def add_heading1(num=None, title=""):
    p = doc.add_paragraph(style="Heading 1")
    if num:
        r = p.add_run(num)
        r.add_break()
        r2 = p.add_run(title)
        return p
    p.add_run(title)
    return p


def new_page_heading(title):
    p = add_heading1(None, title)
    p.paragraph_format.page_break_before = True
    return p


# ---- daftar isi
h = new_page_heading("DAFTAR ISI")
p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(12)
add_field(p, ' TOC \\o "1-3" \\h \\z \\u ',
          "Daftar isi akan dibentuk otomatis oleh Microsoft Word.")

# ---- daftar gambar
new_page_heading("DAFTAR GAMBAR")
p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(12)
add_field(p, ' TOC \\h \\z \\c "Gambar" ',
          "Daftar gambar akan dibentuk otomatis oleh Microsoft Word.")

# ---- daftar tabel
new_page_heading("DAFTAR TABEL")
p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(12)
add_field(p, ' TOC \\h \\z \\c "Tabel" ',
          "Daftar tabel akan dibentuk otomatis oleh Microsoft Word.")

# ---- daftar lampiran (placeholder)
new_page_heading("DAFTAR LAMPIRAN")
for i in range(1, 6):
    p = doc.add_paragraph(style="toc 1")
    p.paragraph_format.tab_stops.add_tab_stop(Cm(14.0), 2, 1)  # placeholder, diisi manual
    p.add_run(f"Lampiran {i}")
    p.add_run("\t")
    p.add_run("……………………………………………………………………………")

# ---------------------------------------------------------------- bab utama
sec_main = doc.add_section(WD_SECTION.NEW_PAGE)


def add_img(key, caption_after=True):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    p.paragraph_format.line_spacing = 1.0
    width = {"pie": 8.4, "flowchart": 3.6, "lr": 10.0, "ne": 10.0, "md": 10.0}[key]
    p.add_run().add_picture(IMG_FILES[key], width=Cm(width))


def add_caption_g(text, chapter):
    p = doc.add_paragraph(style="GambarCaption")
    p.add_run(f"Gambar {chapter}.")
    add_field(p, " SEQ Gambar \\r 1 \\* ARABIC " if not CAP_STATE.get("Gambar")
              else " SEQ Gambar \\* ARABIC ", "1")
    p.add_run(" " + text)
    CAP_STATE["Gambar"] = True
    return p


def add_caption_t(text, chapter):
    p = doc.add_paragraph(style="TabelCaption")
    p.paragraph_format.keep_with_next = True
    p.add_run(f"Tabel {chapter}.")
    add_field(p, " SEQ Tabel \\r 1 \\* ARABIC " if not CAP_STATE.get("Tabel")
              else " SEQ Tabel \\* ARABIC ", "1")
    p.add_run(" " + text)
    CAP_STATE["Tabel"] = True
    return p


CAP_STATE = {}


def add_table(key):
    data = TABLES[key]
    cols = len(data[0])
    widths = COLW[key]
    t = doc.add_table(rows=len(data), cols=cols)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    set_borders(t)
    set_cell_margins(t)
    tblPr = t._tbl.tblPr
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)
    # header ulang
    trPr = t.rows[0]._tr.get_or_add_trPr()
    th = OxmlElement("w:tblHeader")
    trPr.append(th)
    for ri, row in enumerate(data):
        for ci, val in enumerate(row):
            cell = t.cell(ri, ci)
            cell.width = Cm(widths[ci])
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.0
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER if (ri == 0 or ci == 0 and key in ("t3_2", "t4_4", "t4_5", "t5_1")) else WD_ALIGN_PARAGRAPH.LEFT
            r = p.add_run(str(val))
            r.font.size = Pt(11)
            r.font.name = "Times New Roman"
            r.bold = (ri == 0)
            if ri > 0:
                cell.vertical_alignment = 1
    return t


def add_placeholder(num, caption):
    t = doc.add_table(rows=1, cols=1)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    cell = t.cell(0, 0)
    cell.width = Cm(14.0)
    tblPr = t._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "dashed")
        el.set(qn("w:sz"), "6")
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), "808080")
        borders.append(el)
    tblPr.append(borders)
    tr = t.rows[0]
    tr.height = Cm(7.0)
    trPr = tr._tr.get_or_add_trPr()
    trh = OxmlElement("w:trHeight")
    trh.set(qn("w:val"), str(int(7.0 * 567)))
    trh.set(qn("w:hRule"), "exact")
    trPr.append(trh)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.line_spacing = 1.0
    r = p.add_run(f"[ Tempat Gambar {num} — sisipkan tangkapan layar program di sini ]")
    r.italic = True
    r.font.size = Pt(10)
    r.font.color.rgb = docx.shared.RGBColor(0x80, 0x80, 0x80)
    add_caption_g(caption, num.split(".")[0])


def render(blocks):
    for b in blocks:
        kind = b[0]
        if kind == "h1":
            p = add_heading1(b[1], b[2])
            p.paragraph_format.page_break_before = True
        elif kind == "h2":
            add_heading1(b[1]) if False else doc.add_paragraph(b[1], style="Heading 2")
        elif kind == "p":
            p = doc.add_paragraph(b[1], style="Isi")
        elif kind == "para":
            doc.add_paragraph(b[1], style="Isi")
        elif kind == "li":
            doc.add_paragraph(b[1], style="IsiList")
        elif kind == "lead":
            p = doc.add_paragraph(style="Isi")
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.page_break_before = False
            r = p.add_run(b[1])
            r.bold = True
        elif kind == "bl":
            p = doc.add_paragraph(style="Isi")
            p.paragraph_format.first_line_indent = Cm(0)
            p.paragraph_format.space_before = Pt(6)
            r = p.add_run(b[1])
            r.bold = True
        elif kind == "cap_g":
            if len(b) > 2 and b[2]:
                add_caption_g(b[1], b[2])
            else:
                add_caption_g(b[1], CUR_CH[0])
        elif kind == "cap_t":
            add_caption_t(b[1], CUR_CH[0])
            if len(b) > 2:
                add_table(b[2])
                p = doc.add_paragraph()
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.line_spacing = 1.0
        elif kind == "table":
            add_table(b[1])
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.0
        elif kind == "img":
            add_img(b[1])
            if len(b) > 2 and b[2]:
                add_caption_g(b[2], CUR_CH[0])
        elif kind == "ph":
            add_placeholder(b[1], b[2])
        elif kind == "pb":
            doc.add_page_break()


CUR_CH = [3]

# Bab I
p = add_heading1("BAB I", "PENDAHULUAN")
add_table  # noqa
CUR_CH[0] = 1
CAP_STATE.clear()
for k, t in bab1:
    if k == "h2":
        doc.add_paragraph(t, style="Heading 2")
    elif k == "lead":
        pp = doc.add_paragraph(style="Isi")
        pp.paragraph_format.first_line_indent = Cm(0)
        pp.paragraph_format.space_before = Pt(6)
        pp.add_run(fix(t)).bold = True
    else:
        doc.add_paragraph(fix(t), style="Isi")

# Bab II
p = add_heading1("BAB II", "TINJAUAN PUSTAKA")
p.paragraph_format.page_break_before = True
CUR_CH[0] = 2
CAP_STATE.clear()
for b in bab2:
    if b[0] == "h2":
        doc.add_paragraph(b[1], style="Heading 2")
    elif b[0] == "lead":
        pp = doc.add_paragraph(style="Isi")
        pp.paragraph_format.first_line_indent = Cm(0)
        pp.paragraph_format.space_before = Pt(6)
        pp.add_run(b[1]).bold = True
    elif b[0] == "cap_t":
        add_caption_t(b[1], 2)
        add_table(b[2])
        pp = doc.add_paragraph()
        pp.paragraph_format.space_before = Pt(0)
        pp.paragraph_format.space_after = Pt(0)
        pp.paragraph_format.line_spacing = 1.0
    else:
        doc.add_paragraph(b[1], style="Isi")

# Bab III
p = add_heading1("BAB III", "TAHAPAN PELAKSANAAN")
p.paragraph_format.page_break_before = True
CUR_CH[0] = 3
CAP_STATE.clear()
for b in BLOCKS3:
    if b[0] == "h1":
        continue
    render([b])

# Bab IV
CAP_STATE.clear()
CUR_CH[0] = 4
for i, b in enumerate(BLOCKS4):
    if b[0] == "h1":
        pp = add_heading1(b[1], b[2])
        pp.paragraph_format.page_break_before = True
    else:
        render([b])

# Bab V
p = add_heading1("BAB V", "HASIL DAN PEMBAHASAN")
p.paragraph_format.page_break_before = True
CUR_CH[0] = 5
CAP_STATE.clear()
for b in bab5:
    if b[0] == "h2":
        doc.add_paragraph(b[1], style="Heading 2")
    elif b[0] == "lead":
        pp = doc.add_paragraph(style="Isi")
        pp.paragraph_format.first_line_indent = Cm(0)
        pp.paragraph_format.space_before = Pt(6)
        pp.add_run(b[1]).bold = True
    elif b[0] == "img":
        add_img(b[1])
    elif b[0] == "cap_g":
        add_caption_g(b[1], 5)
    elif b[0] == "cap_t":
        add_caption_t(b[1], 5)
        add_table(b[2])
        pp = doc.add_paragraph()
        pp.paragraph_format.space_before = Pt(0)
        pp.paragraph_format.space_after = Pt(0)
        pp.paragraph_format.line_spacing = 1.0
    else:
        doc.add_paragraph(b[1], style="Isi")

# Bab VI
p = add_heading1("BAB VI", "PENUTUP")
p.paragraph_format.page_break_before = True
CUR_CH[0] = 6
CAP_STATE.clear()
for k, t in bab6:
    if k == "h2":
        doc.add_paragraph(t, style="Heading 2")
        continue
    style = "IsiList" if k == "li" else "Isi"
    doc.add_paragraph(t, style=style)

# Daftar Pustaka
p = add_heading1(None, "DAFTAR PUSTAKA")
p.paragraph_format.page_break_before = True
for k, t in pustaka:
    doc.add_paragraph(t, style="Pustaka")

# Lampiran (isi manual)
p = add_heading1(None, "LAMPIRAN")
p.paragraph_format.page_break_before = True
pp = doc.add_paragraph(style="Isi")
pp.paragraph_format.first_line_indent = Cm(0)
r = pp.add_run("[Lampiran diisi manual]")
r.italic = True

# ---------------------------------------------------------------- nomor halaman
sections = doc.sections
for i, s in enumerate(sections):
    s.page_width = Cm(21.0)
    s.page_height = Cm(29.7)
    s.left_margin = Cm(4.0)
    s.right_margin = Cm(3.0)
    s.top_margin = Cm(3.0)
    s.bottom_margin = Cm(3.0)
    s.different_first_page_header_footer = False

# 0 sampul: tanpa nomor
s0 = sections[0]
s0.footer.is_linked_to_previous = False
for p in s0.footer.paragraphs:
    p.text = ""
pg_num_type(s0, None, None)
s0._sectPr.find(qn("w:pgNumType")) is not None and s0._sectPr.remove(s0._sectPr.find(qn("w:pgNumType")))

# 1 halaman awal: romawi kecil mulai ii
s1 = sections[1]
s1.footer.is_linked_to_previous = False
fp = s1.footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
for r in list(fp.runs):
    r.text = ""
add_field(fp, " PAGE ", "ii", size=11)
pg_num_type(s1, "lowerRoman", 2)

# 2 bab utama: arab mulai 1
s2 = sections[2]
s2.footer.is_linked_to_previous = True
pg_num_type(s2, "decimal", 1)

# ---------------------------------------------------------------- simpan
# perbarui field saat dibuka
settings = doc.settings.element
uf = OxmlElement("w:updateFields")
uf.set(qn("w:val"), "true")
settings.append(uf)

doc.save(OUT)
print("saved", OUT)
