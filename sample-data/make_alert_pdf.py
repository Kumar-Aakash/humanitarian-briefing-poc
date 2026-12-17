"""Generate the fictional sample crisis alert PDF for the Evidence Desk demo.

Usage: python make_alert_pdf.py <out.pdf> [en|fr]
"""
import sys
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (CondPageBreak, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle)

OUT = sys.argv[1]
LANG = sys.argv[2] if len(sys.argv) > 2 else 'en'
from alert_text import TEXT  # noqa: E402
T = TEXT[LANG]

INK = colors.HexColor('#111827')
MUTED = colors.HexColor('#6b7280')
LINE = colors.HexColor('#d1d5db')
SOFT = colors.HexColor('#f3f4f6')
TEAL = colors.HexColor('#0f766e')
AMBER_BG = colors.HexColor('#fef3c7')
AMBER = colors.HexColor('#92400e')

body = ParagraphStyle('body', fontName='Times-Roman', fontSize=11, leading=16, textColor=INK, spaceAfter=8)
small = ParagraphStyle('small', fontName='Helvetica', fontSize=8.5, leading=11, textColor=MUTED)
label = ParagraphStyle('label', fontName='Helvetica', fontSize=8.5, leading=11, textColor=MUTED)
value = ParagraphStyle('value', fontName='Helvetica-Bold', fontSize=9.5, leading=12, textColor=INK)
h1 = ParagraphStyle('h1', fontName='Times-Bold', fontSize=22, leading=27, textColor=INK, spaceAfter=4)
sub = ParagraphStyle('sub', fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=TEAL)
h2 = ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=12, leading=15, textColor=INK, spaceBefore=12, spaceAfter=6)
bullet = ParagraphStyle('bullet', parent=body, leftIndent=12, bulletIndent=0, spaceAfter=3)
cell = ParagraphStyle('cell', fontName='Helvetica', fontSize=9.5, leading=12, textColor=INK)
cellb = ParagraphStyle('cellb', parent=cell, fontName='Helvetica-Bold')
banner = ParagraphStyle('banner', fontName='Helvetica-Bold', fontSize=8.5, leading=11, textColor=AMBER, alignment=TA_LEFT)


def page_decor(c, doc):
    c.saveState()
    w, h = A4
    # watermark
    c.setFont('Helvetica-Bold', 60)
    c.setFillColor(colors.Color(0, 0, 0, alpha=0.04))
    c.translate(w / 2, h / 2)
    c.rotate(30)
    c.drawCentredString(0, 0, T['watermark'])
    c.restoreState()
    c.saveState()
    c.setFont('Helvetica', 7.5)
    c.setFillColor(MUTED)
    c.drawString(18 * mm, 12 * mm, T['footer'])
    c.drawRightString(w - 18 * mm, 12 * mm, f"{T['page']} {doc.page}")
    c.setStrokeColor(TEAL)
    c.setLineWidth(3)
    c.line(18 * mm, h - 14 * mm, 40 * mm, h - 14 * mm)
    c.restoreState()


def meta_table(rows):
    data = []
    for i in range(0, len(rows), 2):
        pair = rows[i:i + 2]
        line = []
        for k, v in pair:
            line += [Paragraph(k, label), Paragraph(v, value)]
        while len(line) < 4:
            line.append('')
        data.append(line)
    t = Table(data, colWidths=[30 * mm, 55 * mm, 30 * mm, 59 * mm])
    t.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
    ]))
    return t


def regional_table():
    head = T['table_head']
    rows = T['table_rows']
    data = [[Paragraph(h, cellb) for h in head]]
    for r in rows:
        st = cellb if r is rows[-1] else cell
        data.append([Paragraph(x, st) for x in r])
    t = Table(data, colWidths=[38 * mm, 34 * mm, 36 * mm, 32 * mm, 34 * mm], repeatRows=1)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), SOFT),
        ('BACKGROUND', (0, -1), (-1, -1), SOFT),
        ('LINEABOVE', (0, -1), (-1, -1), 0.8, INK),
        ('BOX', (0, 0), (-1, -1), 0.5, LINE),
        ('INNERGRID', (0, 0), (-1, -2), 0.3, LINE),
        ('ALIGN', (1, 1), (-1, -1), 'RIGHT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    # right-align numeric paragraphs
    for row in data[1:]:
        for p in row[1:]:
            p.style = ParagraphStyle('r', parent=p.style, alignment=2)
    return t


def callout(text):
    t = Table([[Paragraph(text, banner)]], colWidths=[174 * mm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), AMBER_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor('#fcd34d')),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ]))
    return t


def region_block(head, items):
    return [KeepTogether([Paragraph(head, body)] + [Paragraph(t, bullet, bulletText='•') for t in items]), Spacer(1, 6)]


story = [
    Paragraph(T['kicker'], sub),
    Spacer(1, 6),
    Paragraph(T['title'], h1),
    Spacer(1, 4),
    callout(T['banner']),
    Spacer(1, 10),
    meta_table(T['meta']),
    Paragraph(T['s1'], h2),
    *[Paragraph(x, body) for x in T['s1_body']],
    Paragraph(T['s2'], h2),
    Paragraph(T['s2_body'], body),
    KeepTogether([
        Paragraph(T['table_caption'], small),
        Spacer(1, 4),
        regional_table(),
    ]),
    Spacer(1, 6),
    CondPageBreak(70 * mm),
    Paragraph(T['s3'], h2),
    *[x for head_, items in T['regions'] for x in region_block(head_, items)],
    Paragraph(T['s4'], h2),
    Paragraph(T['s4_body'], body),
    Paragraph(T['s5'], h2),
    Paragraph(T['s5_body'], body),
    Paragraph(T['s6'], h2),
    Paragraph(T['s6_body'], body),
    Spacer(1, 14),
    Paragraph(T['closing'], small),
]

doc = SimpleDocTemplate(
    OUT, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=22 * mm, bottomMargin=20 * mm,
    title=T['pdf_title'],
    author=T['pdf_author'],
    subject=T['pdf_subject'],
    lang='fr-FR' if LANG == 'fr' else 'en-GB',
)
doc.build(story, onFirstPage=page_decor, onLaterPages=page_decor)
print('wrote', OUT)
