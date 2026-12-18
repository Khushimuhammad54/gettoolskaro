from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from collections import Counter
import json, xml.etree.ElementTree as ET

root = Path('out').resolve()
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]; self.ids=set(); self.canonical=[]; self.description=0
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag=='link' and a.get('rel')=='canonical': self.canonical.append(a.get('href'))
        if tag=='meta' and a.get('name')=='description': self.description+=1

pages={}; broken=[]; metadata=[]; references=0
for f in root.rglob('*.html'):
    p=Page(); p.feed(f.read_text(errors='replace')); pages[f]=p
    if f.name=='index.html' and ('tools' in f.parts or f.parent==root):
        if len(p.canonical)!=1 or not p.description: metadata.append(str(f.relative_to(root)))
for f,p in pages.items():
    for link in p.links:
        u=urlsplit(link)
        if u.netloc and u.netloc not in ('gettoolskaro.com','www.gettoolskaro.com'): continue
        if u.scheme and u.scheme not in ('http','https'): continue
        if not u.path: continue
        references+=1
        target=(root / unquote(u.path).lstrip('/')).resolve()
        if not target.is_relative_to(root): broken.append([str(f.relative_to(root)),link]); continue
        if target.is_dir(): target=target/'index.html'
        if not target.exists() and (target/'index.html').exists(): target=target/'index.html'
        if not target.exists(): broken.append([str(f.relative_to(root)),link])
try:
    xml=ET.parse('public/sitemap.xml')
    urls=[x.text for x in xml.iter() if x.tag.endswith('}loc')]
    duplicates=[u for u,n in Counter(urls).items() if n>1]
except Exception as e:
    urls=[];duplicates=[str(e)]
result={'pages':len(pages),'internalLinks':references,'broken':broken,'metadataIssues':metadata,'sitemapUrls':len(urls),'sitemapDuplicates':duplicates}
Path('qa/static-results.json').write_text(json.dumps(result,indent=2))
print(json.dumps({k:len(v) if isinstance(v,list) else v for k,v in result.items()}))
