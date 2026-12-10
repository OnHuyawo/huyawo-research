#!/usr/bin/env python3
"""Generate static article search metadata and a sitemap; no dependencies."""
import argparse
from datetime import date
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

BEGIN = '<!-- article-search:start -->'
END = '<!-- article-search:end -->'
SM = 'http://www.sitemaps.org/schemas/sitemap/0.9'
XHTML = 'http://www.w3.org/1999/xhtml'
ROBOTS_META = 'index,follow,max-image-preview:large'


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def https(url):
    parts = urlsplit(url)
    require(parts.scheme == 'https' and parts.hostname and not parts.username
            and not parts.password, f'Expected a public HTTPS URL: {url!r}')
    return url


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.lang = None
        self.h1 = []
        self.heading = None
        self.images = []
        self.links = set()
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html':
            self.lang = a.get('lang')
        if tag == 'h1':
            self.heading = []
        if tag == 'img':
            self.images.append(a)
        if tag == 'a' and a.get('href'):
            self.links.add(a['href'])

    def handle_data(self, data):
        if self.heading is not None:
            self.heading.append(data)

    def handle_endtag(self, tag):
        if tag == 'h1' and self.heading is not None:
            self.h1.append(' '.join(''.join(self.heading).split()))
            self.heading = None


def read_iso(value):
    parsed = date.fromisoformat(value)
    require(value == parsed.isoformat(), f'Use a YYYY-MM-DD editorial date: {value!r}')
    return parsed


def make_head(site, publisher, entry, lang, page, links):
    q = lambda s: escape(s, quote=True)
    title = page.h1[0]
    description = entry['descriptions'][lang]
    require(description.strip() == description and bool(description) and '\n' not in description,
            'Provide a localized, single-line snippet')
    url = links[lang]
    cover = entry['image']
    image_url = site + cover['path']
    matching = [i for i in page.images if i.get('src') in (cover['path'], image_url)]
    require(len(matching) == 1 and matching[0].get('alt', '').strip(),
            'The published cover must have localized alt text')
    alt = ' '.join(matching[0]['alt'].split())
    require(all(str(cover[k]) == matching[0].get(k) for k in ('width', 'height')),
            'Cover dimensions differ between article and registry')
    refs = entry.get('citations', [])
    require(len(refs) == len(set(refs)) and all(https(ref) in page.links for ref in refs),
            'Citations must be direct links already present in the article')
    person = entry['author']
    require(person['name'].strip(), 'Author name is required')
    data = {
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        '@id': url + '#article', 'url': url,
        'mainEntityOfPage': {'@type': 'WebPage', '@id': url},
        'headline': title, 'description': description, 'inLanguage': lang,
        'datePublished': entry['published'],
        'author': {'@type': 'Person', 'name': person['name'], 'url': https(person['url'])},
        'publisher': {'@type': 'Organization', 'name': publisher, 'url': site + '/'},
        'image': {'@type': 'ImageObject', 'url': image_url, 'caption': alt,
                  'width': cover['width'], 'height': cover['height']},
    }
    if refs:
        data['citation'] = refs
    if entry.get('modified'):
        data['dateModified'] = entry['modified']
    lines = [BEGIN, f'<title>{q(title)} | {q(publisher)}</title>']
    for key, val in {
        'robots': ROBOTS_META, 'description': description, 'author': person['name'],
        'twitter:card': 'summary_large_image', 'twitter:title': title,
        'twitter:description': description, 'twitter:image': image_url,
        'twitter:image:alt': alt,
    }.items():
        lines.append(f'<meta name="{key}" content="{q(val)}">')
    for key, val in {
        'og:type': 'article', 'og:title': title, 'og:description': description,
        'og:url': url, 'og:site_name': publisher, 'og:image': image_url,
        'og:image:alt': alt, 'og:image:width': str(cover['width']),
        'og:image:height': str(cover['height']), 'article:published_time': entry['published'],
        **({'article:modified_time': entry['modified']} if entry.get('modified') else {}),
    }.items():
        lines.append(f'<meta property="{key}" content="{q(val)}">')
    lines.append(f'<link rel="canonical" href="{q(url)}">')
    for code, href in links.items():
        lines.append(f'<link rel="alternate" hreflang="{q(code)}" href="{q(href)}">')
    # Escape tag-open characters so content cannot terminate the script element.
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    lines.extend((f'<script type="application/ld+json">{payload}</script>', END))
    return '\n'.join(lines)


def prepare(root):
    cfg = json.loads((root / 'article-search.json').read_text(encoding='utf-8'))
    site = cfg['site']
    https(site)
    require(urlsplit(site).path == '' and not urlsplit(site).query
            and not urlsplit(site).fragment, 'Site origin must not include a path or parameters')
    publisher = cfg['publisher']
    ET.register_namespace('', SM)
    ET.register_namespace('xhtml', XHTML)
    sitemap = ET.Element(f'{{{SM}}}urlset')
    ET.SubElement(ET.SubElement(sitemap, f'{{{SM}}}url'), f'{{{SM}}}loc').text = site + '/'
    outputs = {}
    known = set()
    for slug, entry in sorted(cfg['articles'].items()):
        require(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug), f'Invalid English URL slug: {slug}')
        dates = [read_iso(entry['published'])]
        if entry.get('modified'):
            dates.append(read_iso(entry['modified']))
            require(dates[1] >= dates[0], 'Modification date precedes publication')
        locales = sorted(entry['descriptions'])
        require(entry['default'] in locales and all(re.fullmatch(r'[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*', l)
                and l != 'x-default' for l in locales), f'Invalid locale set: {slug}')
        cover = entry['image']
        require(re.fullmatch(r'/assets/[A-Za-z0-9_./-]+', cover['path'])
                and '..' not in cover['path'].split('/')
                and (root / cover['path'].lstrip('/')).is_file()
                and all(type(cover[k]) is int and cover[k] > 0 for k in ('width', 'height')),
                'Invalid local article cover')
        links = {l: f'{site}/posts/{slug}/{l}/' for l in locales}
        links['x-default'] = links[entry['default']]
        for lang in locales:
            path = root / 'posts' / slug / lang / 'index.html'
            html = path.read_text(encoding='utf-8')
            require(html.count('<head>') == html.count('</head>') == 1, f'Missing unique head: {path}')
            pre, rest = html.split('<head>', 1)
            head, body = rest.split('</head>', 1)
            pattern = re.escape(BEGIN) + r'.*?' + re.escape(END)
            require(head.count(BEGIN) == head.count(END) == 1 and re.search(pattern, head, re.S),
                    f'Missing unique managed metadata block: {path}')
            unmanaged = re.sub(pattern, '', head, flags=re.S)
            require(not re.search(r'<title\b|<meta\b[^>]*(?:og:|twitter:|["\'](?:robots|description|author)["\'])|'
                                  r'<link\b[^>]*(?:hreflang|["\']canonical["\'])|'
                                  r'<script\b[^>]*application/ld\+json', unmanaged, re.I),
                    f'Duplicate unmanaged search metadata: {path}')
            page = Page(html)
            require(page.lang == lang and len(page.h1) == 1 and page.h1[0],
                    f'HTML language or visible heading does not match {lang}: {path}')
            fragment = make_head(site, publisher, entry, lang, page, links)
            outputs[path] = pre + '<head>' + re.sub(pattern, lambda _: fragment, head, flags=re.S) + '</head>' + body
            known.add(path)
            node = ET.SubElement(sitemap, f'{{{SM}}}url')
            ET.SubElement(node, f'{{{SM}}}loc').text = links[lang]
            ET.SubElement(node, f'{{{SM}}}lastmod').text = dates[-1].isoformat()
            for code, href in links.items():
                ET.SubElement(node, f'{{{XHTML}}}link', rel='alternate', hreflang=code, href=href)
    for path in (root / 'posts').glob('*/*/index.html'):
        if path not in known:
            html_head = path.read_text(encoding='utf-8').split('</head>', 1)[0]
            require(re.search(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*\bnoindex\b', html_head, re.I),
                    f'Unregistered article page without noindex: {path}')
    ET.indent(sitemap, '  ')
    outputs[root / 'sitemap.xml'] = ET.tostring(sitemap, encoding='unicode', xml_declaration=True) + '\n'
    return outputs


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument('--check', action='store_true', help='verify all committed generated files')
    args = parser.parse_args()
    try:
        files = prepare(args.root)
        stale = [p for p, expected in files.items() if not p.exists() or p.read_bytes() != expected.encode('utf-8')]
        if args.check:
            require(not stale, 'Regenerate article search files: ' + ', '.join(str(p) for p in stale))
        else:
            for path in stale:
                path.write_bytes(files[path].encode('utf-8'))
        print(f'{len(files) - 1} localized article pages and sitemap validated; {len(stale)} changes.')
    except (OSError, ValueError, KeyError, TypeError) as error:
        parser.exit(1, f'{error}\n')


if __name__ == '__main__':
    main()
