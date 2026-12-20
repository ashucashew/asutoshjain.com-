"""Read the three homepage entries from the publication's public RSS feed."""
import json
import sys
from email.utils import parsedate_to_datetime
from urllib.request import urlopen
from xml.etree import ElementTree

publication = 'https://ashujain17.substack.com'
with urlopen(publication + '/feed', timeout=20) as response:
    items = ElementTree.parse(response).findall('./channel/item')

cards = []
for item in items:
    url = item.findtext('link', '')
    title = item.findtext('title', '').strip()
    if not url.startswith(publication + '/p/') or not title:
        continue
    print(title, url, file=sys.stderr)
    image = item.find('enclosure')
    cards.append(dict(url=url, title=title, subtitle=item.findtext('description',''),
                      date=parsedate_to_datetime(item.findtext('pubDate')).date().isoformat(),
                      cover=image.get('url','') if image is not None else ''))

def match(*terms):
    matches = [c for c in cards if any(t in (c['title']+' '+c['url']).lower() for t in terms)]
    if len(matches) != 1:
        raise ValueError(f'Expected one post for {terms}')
    return matches[0]

latest = match('/will-we-need-to-blow-up-data-centers')
if not latest['cover'].startswith('https://'):
    raise ValueError('Missing latest cover')
print(json.dumps([latest, match('recursive self-improvement', 'superintelligence'),
                  match('data center opposition','data-center-opposition')]))
