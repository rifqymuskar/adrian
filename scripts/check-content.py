"""Validate publishable content, local references and calendar; no network calls."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET
import re

root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text(encoding='utf-8')

class CheckHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.tags = [], [], []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append(tag)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        for attr in ('href', 'src'):
            if attr in attrs:
                self.links.append(attrs[attr])

page = CheckHTML()
page.feed(html)
assert len(page.ids) == len(set(page.ids)), 'Duplicate HTML IDs'
for link in page.links:
    if link.startswith('#'):
        assert link[1:] in page.ids, f'Missing anchor: {link}'
    elif not urlsplit(link).scheme:
        assert (root / unquote(urlsplit(link).path)).is_file(), f'Missing file: {link}'
assert not set(page.tags).intersection({'audio', 'form', 'textarea', 'input'}), 'Unexpected music/RSVP form'
for required in ['Andi Adrian', 'Alkahfi Muskar', 'Andi Muh. Rifqi Muskar', 'Nurul Latifah Nurdin',
                 '26 November 2026', '16 Desember 2026', '10.00–14.00', '789 097 9348', '6285159863880',
                 '-5.186331', '119.481104']:
    assert required in html, f'Missing final content: {required}'
assert '11.00' not in html
for asset in (root / 'assets').glob('*.svg'):
    ET.parse(asset)
calendar = (root / 'assets/aqiqah-adrian.ics').read_bytes()
assert b'DTSTART:20261216T020000Z' in calendar
assert b'DTEND:20261216T060000Z' in calendar
assert all(len(line) <= 75 for line in calendar.split(b'\r\n'))
assert not re.search(rb'(?<!\r)\n', calendar)
assert (root / 'assets/share.png').read_bytes().startswith(b'\x89PNG\r\n\x1a\n')
print('Passed: final content, unique IDs, local assets, anchor targets, SVG XML, calendar UTC/CRLF/folding, social PNG.')
