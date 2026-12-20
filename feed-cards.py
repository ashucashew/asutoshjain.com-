"""Read the three homepage entries from the publication's public archive."""
import json
import sys
from urllib.request import urlopen

publication = 'https://ashujain17.substack.com'
from urllib.request import Request

request = Request(publication + '/api/v1/archive?sort=new&limit=12',
                  headers={'User-Agent': 'AsutoshJain.com/1.0 (+https://asutoshjain.com/)', 'Accept': 'application/json'})
with urlopen(request, timeout=20) as response:
    items = json.load(response)

cards = []
for item in items:
    url = item.get('canonical_url', '')
    title = item.get('title', '').strip()
    if not url.startswith(publication + '/p/') or not title:
        continue
    print(title, url, file=sys.stderr)
    cards.append(dict(url=url, title=title, subtitle=item.get('subtitle') or '',
                      date=item['post_date'][:10], cover=item.get('cover_image') or ''))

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
