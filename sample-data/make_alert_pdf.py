"""Generate the fictional sample crisis alert PDF for the Evidence Desk demo."""
import sys
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (CondPageBreak, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle)

OUT = sys.argv[1]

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
    c.drawCentredString(0, 0, 'SAMPLE DOCUMENT')
    c.restoreState()
    c.saveState()
    c.setFont('Helvetica', 7.5)
    c.setFillColor(MUTED)
    c.drawString(18 * mm, 12 * mm, 'DEMO-ALERT-PHL-1215 · Fictional crisis alert created for demonstration purposes only')
    c.drawRightString(w - 18 * mm, 12 * mm, f'Page {doc.page}')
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
    head = ['Region', 'Affected population', 'Displaced population', 'Damaged houses', 'Evacuation centres']
    rows = [
        ['Eastern Visayas', '420,000', '65,000', '16,000', '150'],
        ['Bicol', '280,000', '40,000', '10,500', '110'],
        ['Central Luzon', '150,000', '20,000', '6,000', '60'],
        ['Total', '850,000', '125,000', '32,500', '320'],
    ]
    data = [[Paragraph(h, cellb) for h in head]]
    for r in rows:
        st = cellb if r[0] == 'Total' else cell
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
    Paragraph('CRISIS ALERT · MEMBER AGENCY SUBMISSION', sub),
    Spacer(1, 6),
    Paragraph('Philippines Severe Typhoon Emergency — Crisis Alert', h1),
    Spacer(1, 4),
    callout('ILLUSTRATIVE SAMPLE: This is a fictional humanitarian crisis scenario created exclusively for '
            'demonstration purposes. The crisis, statistics and submitting agency are not real.'),
    Spacer(1, 10),
    meta_table([
        ('Alert reference', 'DEMO-ALERT-PHL-1215'),
        ('Alert date', '15 December 2026'),
        ('Submitted by', 'Visayas Community Response Network (fictional member agency)'),
        ('Country', 'Philippines (PH)'),
        ('Crisis type', 'Tropical Cyclone'),
        ('Secondary hazards', 'Flooding and Landslides'),
        ('Crisis severity', 'High'),
        ('Affected regions', 'Eastern Visayas, Bicol and Central Luzon'),
        ('Estimated affected', '850,000 people'),
        ('Estimated displaced', '125,000 people'),
        ('Damaged houses', '32,500'),
        ('Active evacuation centres', '320'),
    ]),

    Paragraph('1. Situation overview', h2),
    Paragraph('A severe tropical cyclone has impacted multiple regions of the Philippines, bringing destructive '
              'winds, intense rainfall, widespread flooding and landslides.', body),
    Paragraph('Eastern Visayas, Bicol and Central Luzon have experienced significant damage to residential '
              'buildings, public infrastructure, agricultural land and essential services.', body),

    Paragraph('2. Scale of the crisis', h2),
    Paragraph('Preliminary illustrative assessments indicate that approximately 850,000 people have been '
              'affected, with an estimated 125,000 displaced from their homes. Approximately 32,500 houses have '
              'sustained damage, while 320 evacuation centres are providing temporary accommodation and emergency '
              'assistance.', body),
    KeepTogether([
        Paragraph('Table 1 · Regional impact (illustrative sample data)', small),
        Spacer(1, 4),
        regional_table(),
    ]),
    Spacer(1, 6),

    CondPageBreak(70 * mm),
    Paragraph('3. Regional situation', h2),
    *region_block('<b>Eastern Visayas.</b> Most severely affected region in the sample scenario.', [
        'Extensive residential and infrastructure damage.',
        'Coastal flooding and strong winds.',
        'Significant population displacement.',
        'Disrupted access to safe drinking water.',
        'Priority needs: emergency shelter, clean water, food and healthcare.',
    ]),
    *region_block('<b>Bicol.</b>', [
        'Widespread flooding and landslides.',
        'Agricultural damage and livelihood disruption.',
        'Several communities remain difficult to access.',
        'Incomplete healthcare facility damage assessments.',
        'Priority needs: food, healthcare, shelter and sanitation.',
    ]),
    *region_block('<b>Central Luzon.</b>', [
        'Flooding in low-lying communities.',
        'Damage to agricultural land and residential properties.',
        'Temporary displacement and disruption of essential services.',
        'Priority needs: food assistance, clean water and livelihood support.',
    ]),

    Paragraph('4. Humanitarian needs', h2),
    Paragraph('Affected communities face urgent humanitarian needs, including emergency shelter, food assistance, '
              'safe drinking water, sanitation and essential healthcare services.', body),

    Paragraph('5. Humanitarian access', h2),
    Paragraph('Flooded roads, damaged bridges and disrupted communication networks are limiting humanitarian access '
              'to several remote communities.', body),

    Paragraph('6. Information gaps', h2),
    Paragraph('Further assessments are required to establish the full extent of infrastructure damage, healthcare '
              'disruption and humanitarian needs in inaccessible areas.', body),
    Spacer(1, 14),
    Paragraph('This document is fictional sample data prepared for a proof-of-concept demonstration. It does not '
              'describe a real event and is not an official document of any organisation.', small),
]

doc = SimpleDocTemplate(
    OUT, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=22 * mm, bottomMargin=20 * mm,
    title='Philippines Severe Typhoon Emergency — Crisis Alert (Sample)',
    author='Visayas Community Response Network (fictional)',
    subject='Fictional crisis alert for demonstration purposes',
)
doc.build(story, onFirstPage=page_decor, onLaterPages=page_decor)
print('wrote', OUT)
