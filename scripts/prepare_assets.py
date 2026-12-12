"""Regenerate the calendar and social SVG. PNG export uses optional PyMuPDF."""
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
assets = ROOT / 'assets'

# RFC 5545: CRLF lines, fold by UTF-8 octets, UTC times for reliable imports.
def fold(line):
    pieces, current = [], ''
    for char in line:
        if len((current + char).encode('utf-8')) > 75:
            pieces.append(current)
            current = ' '
        current += char
    return '\r\n'.join(pieces + [current])

calendar = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Keluarga Adrian//Undangan Aqiqah//ID',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    'UID:aqiqah-adrian-20261216@rifqymuskar.github.io', 'DTSTAMP:20261212T000000Z',
    'SEQUENCE:1', 'DTSTART:20261216T030000Z', 'DTEND:20261216T060000Z',
    'SUMMARY:Tasyakuran Aqiqah Andi Adrian Alkahfi Muskar',
    'LOCATION:Royal Spring\\, Jl. Tun Abdul Razak\\, Cluster Crystal Spring Blok D6 No. 26',
    'DESCRIPTION:Tasyakuran aqiqah Adrian. Rabu 16 Desember 2026\\, 11.00–14.00 WITA.\\nOrang tua: Andi Muh. Rifqi Muskar & Nurul Latifah Nurdin.\\nLokasi: https://maps.app.goo.gl/cdbvAT9gGqdKjvuR6\\nKontak: Rifqy Muskar +6285159863880.',
    'URL:https://rifqymuskar.github.io/adrian/', 'GEO:-5.186331;119.481104',
    'STATUS:CONFIRMED', 'TRANSP:OPAQUE', 'END:VEVENT', 'END:VCALENDAR',
]
(assets / 'aqiqah-adrian.ics').write_bytes(('\r\n'.join(fold(line) for line in calendar) + '\r\n').encode('utf-8'))

teddy = ET.parse(assets / 'teddy.svg').getroot()
ET.register_namespace('', 'http://www.w3.org/2000/svg')
art = ''.join(ET.tostring(child, encoding='unicode') for child in teddy if not child.tag.endswith('title'))
share = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#e5eef6"/>
<rect x="20" y="20" width="1160" height="590" rx="26" fill="none" stroke="#bccfdf"/>
<rect x="260" y="45" width="680" height="540" rx="34" fill="#f8fafc"/>
<g transform="translate(-42 190) scale(.72)">{art}</g>
<g transform="translate(925 190) scale(.72)">{art}</g>
<g text-anchor="middle" fill="#294761">
<text x="600" y="105" font-family="Arial" font-size="18" letter-spacing="4" fill="#527c9e">UNDANGAN TASYAKURAN</text>
<text x="600" y="178" font-family="Georgia" font-size="68" letter-spacing="4">AQIQAH</text>
<path d="M545 207h110" stroke="#b18d6c" stroke-width="2"/>
<text x="600" y="281" font-family="Georgia" font-size="60">Andi Adrian</text>
<text x="600" y="347" font-family="Georgia" font-size="58">Alkahfi Muskar</text>
<rect x="333" y="389" width="534" height="68" rx="34" fill="#527c9e"/>
<text x="600" y="434" font-family="Arial" font-size="32" font-weight="bold" fill="#ffffff">16 Desember 2026</text>
<text x="600" y="501" font-family="Arial" font-size="22" fill="#52708a">Rabu · 11.00–14.00 WITA</text>
<text x="600" y="542" font-family="Georgia" font-size="25">Royal Spring</text>
</g></svg>'''
# Set alignment on each text element for consistent SVG-to-PNG export.
share_tree = ET.fromstring(share)
for element in share_tree.iter('{http://www.w3.org/2000/svg}text'):
    element.set('text-anchor', 'middle')
share = ET.tostring(share_tree, encoding='unicode')
(assets / 'share.svg').write_text(share, encoding='utf-8')
try:
    import pymupdf
    with pymupdf.open(assets / 'share.svg') as doc:
        with pymupdf.open(stream=doc.convert_to_pdf(), filetype='pdf') as rendered:
            rendered[0].get_pixmap().save(assets / 'share.png')
    # A new image URL lets crawlers distinguish this design from the first preview.
    (assets / 'aqiqah-adrian-16-desember-2026-v2.png').write_bytes((assets / 'share.png').read_bytes())
    print('Calendar, social SVG and PNG generated.')
except ImportError:
    print('Calendar and social SVG generated; existing share.png retained. PNG export requires PyMuPDF.')
