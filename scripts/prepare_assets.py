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
    'DTSTART:20261216T020000Z', 'DTEND:20261216T060000Z',
    'SUMMARY:Tasyakuran Aqiqah Andi Adrian Alkahfi Muskar',
    'LOCATION:Royal Spring\\, Jl. Tun Abdul Razak\\, Cluster Crystal Spring Blok D6 No. 26',
    'DESCRIPTION:Tasyakuran aqiqah Adrian. Rabu 16 Desember 2026\\, 10.00–14.00 WITA.\\nOrang tua: Andi Muh. Rifqi Muskar & Nurul Latifah Nurdin.\\nLokasi: https://maps.app.goo.gl/cdbvAT9gGqdKjvuR6\\nKontak: Rifqy Muskar +6285159863880.',
    'URL:https://rifqymuskar.github.io/adrian/', 'GEO:-5.186331;119.481104',
    'STATUS:CONFIRMED', 'TRANSP:OPAQUE', 'END:VEVENT', 'END:VCALENDAR',
]
(assets / 'aqiqah-adrian.ics').write_bytes(('\r\n'.join(fold(line) for line in calendar) + '\r\n').encode('utf-8'))

teddy = ET.parse(assets / 'teddy.svg').getroot()
ET.register_namespace('', 'http://www.w3.org/2000/svg')
art = ''.join(ET.tostring(child, encoding='unicode') for child in teddy if not child.tag.endswith('title'))
share = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#e7eff5"/><rect x="22" y="22" width="1156" height="586" rx="16" fill="none" stroke="#c9d9e5"/>
<g transform="translate(40 77) scale(1.18)">{art}</g>
<g text-anchor="middle" fill="#294761">
<text x="836" y="156" font-family="Arial" font-size="13" letter-spacing="3">UNDANGAN TASYAKURAN AQIQAH</text>
<text x="836" y="253" font-family="Georgia" font-size="63">Andi Adrian</text>
<text x="836" y="318" font-family="Georgia" font-size="48">Alkahfi Muskar</text>
<path d="M786 359h100" stroke="#a5becf"/>
<text x="836" y="407" font-family="Georgia" font-size="26">Rabu, 16 Desember 2026</text>
<text x="836" y="447" font-family="Arial" font-size="18" fill="#60798d">10.00–14.00 WITA · Royal Spring</text>
<text x="836" y="523" font-family="Arial" font-size="11" letter-spacing="2" fill="#60798d">DENGAN CINTA, KELUARGA ADRIAN</text>
</g></svg>'''
(assets / 'share.svg').write_text(share, encoding='utf-8')
try:
    import pymupdf
    with pymupdf.open(assets / 'share.svg') as doc:
        with pymupdf.open(stream=doc.convert_to_pdf(), filetype='pdf') as rendered:
            rendered[0].get_pixmap().save(assets / 'share.png')
    print('Calendar, social SVG and PNG generated.')
except ImportError:
    print('Calendar and social SVG generated; existing share.png retained. PNG export requires PyMuPDF.')
