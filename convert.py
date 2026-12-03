#!/usr/bin/env python3
"""Convert ToolKaro static HTML site -> Next.js (pages router, static export).
Preserves every tool exactly: body markup is carried over verbatim (internal
links rewritten to clean URLs) and each page's original scripts are re-run
in order on mount. Shared header/footer live in _app Layout."""
import pathlib, re, json, shutil

SRC = pathlib.Path.home() / "workspace" / "tools-website"
DST = pathlib.Path.home() / "workspace" / "toolkaro-next"
PAGES = DST / "pages"
PUBLIC = DST / "public"
BASE = "https://teal-puffpuff-d8ef0b.netlify.app"

# ---------- helpers ----------
def clean_url(url):
    """Rewrite an internal .html URL to its clean-URL form."""
    if url.startswith(BASE):
        path = url[len(BASE):]
        path = re.sub(r"index\.html$", "", path)
        path = re.sub(r"\.html$", "/", path)
        return BASE + path
    return url

def rewrite_links(html, section):
    """Rewrite internal href/src in body markup. section: '', 'tools', 'blog'."""
    def resolve(target):
        # returns clean absolute path for an internal target like ../tools/x.html, x.html, index.html
        t = target
        while t.startswith("../"):
            t = t[3:]
        if t.startswith("./"):
            t = t[2:]
        if "/" not in t:  # bare file in same dir
            if t == "index.html":
                return "/" + (section + "/" if section else "")
            name = t[:-5] if t.endswith(".html") else t
            return "/" + (section + "/" if section else "") + name + "/"
        # has a path prefix (tools/..., blog/..., or plain page at root)
        if t.endswith("index.html"):
            return "/" + t[: -len("index.html")]
        if t.endswith(".html"):
            return "/" + t[:-5] + "/"
        return "/" + t
    def sub_attr(m):
        attr, q, val = m.group(1), m.group(2), m.group(3)
        if val.startswith(("http://", "https://", "mailto:", "#", "data:", "javascript:")):
            if val.startswith(BASE):
                return '%s=%s%s%s' % (attr, q, clean_url(val), q)
            return m.group(0)
        if val.endswith(".html") or ".html#" in val:
            frag = ""
            if "#" in val:
                val, frag = val.split("#", 1)
                frag = "#" + frag
            return '%s=%s%s%s%s' % (attr, q, resolve(val), frag, q)
        if val in ("logo.png", "../logo.png"):
            return '%s=%s/logo.png%s' % (attr, q, q)
        return m.group(0)
    return re.sub(r'(href|src)=(["\'])(.*?)\2', sub_attr, html)

def extract(page_html):
    head = re.search(r"<head>(.*?)</head>", page_html, re.S).group(1)
    body_m = re.search(r"<body([^>]*)>(.*?)</body>", page_html, re.S)
    body_attrs, body = body_m.group(1), body_m.group(2)
    cls = ""
    m = re.search(r'class="([^"]*)"', body_attrs)
    if m:
        cls = m.group(1)
    title = re.search(r"<title>(.*?)</title>", head, re.S).group(1).strip()
    metas = {}
    for name in ["description", "keywords", "robots"]:
        mm = re.search(r'<meta name="%s" content="([^"]*)"' % name, head)
        if mm:
            metas[name] = mm.group(1)
    canon = re.search(r'<link rel="canonical" href="([^"]*)"', head)
    ogs = re.findall(r'<meta property="(og:[^"]*)" content="([^"]*)"', head)
    jsonlds = re.findall(r'<script type="application/ld\+json">(.*?)</script>', head, re.S)
    styles = re.findall(r"<style[^>]*>(.*?)</style>", head, re.S)
    # body: split header / main / footer
    hdr = re.search(r"(<header class=\"site\">.*?</header>)", body, re.S)
    ftr = re.search(r"(<footer class=\"site\">.*?</footer>)", body, re.S)
    main = body
    if hdr:
        main = main.replace(hdr.group(1), "", 1)
    if ftr:
        main = main.replace(ftr.group(1), "", 1)
    # scripts in main, in order
    scripts = []
    def grab(m):
        tag = m.group(0)
        opening = re.match(r"<script([^>]*)>", tag).group(1)
        src = re.search(r'src="([^"]*)"', opening)
        if src:
            if src.group(1).endswith("tools.js"):
                return ""
            scripts.append({"src": src.group(1)})
            return ""
        inner = re.search(r"<script[^>]*>(.*?)</script>", tag, re.S)
        code = inner.group(1) if inner else ""
        if "tools.js" in code:
            return ""
        if code.strip():
            scripts.append({"code": code})
        return ""
    main = re.sub(r"<script[^>]*>.*?</script>|<script[^>]*/>", grab, main, flags=re.S)
    return {
        "title": title, "metas": metas,
        "canonical": clean_url(canon.group(1)) if canon else "",
        "ogs": [(k, clean_url(v)) for k, v in ogs],
        "jsonlds": [clean_url(j) for j in jsonlds],
        "header": hdr.group(1) if hdr else "",
        "footer": ftr.group(1) if ftr else "",
        "main": main.strip(), "scripts": scripts, "body_class": cls, "styles": styles,
    }

def js_str(s):
    return json.dumps(s, ensure_ascii=False)

def gen_page(data, section, out_path):
    main = rewrite_links(data["main"], section)
    head_bits = ["<title>%s</title>" % data["title"]]
    for k, v in data["metas"].items():
        head_bits.append('<meta name="%s" content=%s />' % (k, "{" + js_str(v) + "}"))
    if data["canonical"]:
        head_bits.append('<link rel="canonical" href=%s />' % ("{" + js_str(data["canonical"]) + "}"))
    for k, v in data["ogs"]:
        head_bits.append('<meta property="%s" content=%s />' % (k, "{" + js_str(v) + "}"))
    for j in data["jsonlds"]:
        head_bits.append('<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: %s }} />' % js_str(j.strip()))
    for st in data.get("styles", []):
        head_bits.append('<style dangerouslySetInnerHTML={{ __html: %s }} />' % js_str(st.strip()))
    code = """import Head from 'next/head';
import { useEffect } from 'react';

const BODY = %s;
const SCRIPTS = %s;
const BODY_CLASS = %s;

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    for (const item of SCRIPTS) {
      const s = document.createElement('script');
      if (item.src) { s.src = item.src; s.async = false; }
      else { s.textContent = item.code; }
      document.body.appendChild(s);
      added.push(s);
    }
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        %s
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
""" % (js_str(main), json.dumps(data["scripts"], ensure_ascii=False), js_str(data["body_class"]), "\n        ".join(head_bits))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(code, encoding="utf-8")

# ---------- collect pages ----------
jobs = []  # (src_file, section, out_file)
for f in sorted(SRC.glob("*.html")):
    jobs.append((f, "", PAGES / (f.stem + ".js") if f.stem != "index" else PAGES / "index.js"))
for f in sorted((SRC / "tools").glob("*.html")):
    jobs.append((f, "tools", PAGES / "tools" / (f.stem + ".js")))
for f in sorted((SRC / "blog").glob("*.html")):
    jobs.append((f, "blog", PAGES / "blog" / (f.stem + ".js") if f.stem != "index" else PAGES / "blog" / "index.js"))

header_html = footer_html = ""
for src_file, section, out_file in jobs:
    data = extract(src_file.read_text(encoding="utf-8"))
    if src_file.name == "index.html" and section == "":
        header_html = rewrite_links(data["header"], "")
        footer_html = rewrite_links(data["footer"], "")
    gen_page(data, section, out_file)
    print("page:", out_file.relative_to(PAGES), "| scripts:", len(data["scripts"]))

# ---------- _app / _document ----------
(PAGES / "_app.js").write_text("""import Script from 'next/script';

const HEADER = %s;
const FOOTER = %s;

export default function App({ Component, pageProps }) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: HEADER }} />
      <Component {...pageProps} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER }} />
      <Script src="/tools.js" strategy="afterInteractive" />
    </>
  );
}
""" % (js_str(header_html), js_str(footer_html)), encoding="utf-8")

(PAGES / "_document.js").write_text("""import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="stylesheet" href="/style.css" />
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-HYYRKF9ZKZ" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-HYYRKF9ZKZ');" }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
""", encoding="utf-8")
print("_app/_document written")

# ---------- public assets ----------
for name in ["style.css", "logo.png", "manifest.webmanifest", "sw.js", "robots.txt"]:
    shutil.copy2(SRC / name, PUBLIC / name)
shutil.copytree(SRC / "icons", PUBLIC / "icons", dirs_exist_ok=True)

# tools.js patched for clean URLs
tj = (SRC / "tools.js").read_text(encoding="utf-8")
tj = tj.replace("location.pathname.match(/\\/tools\\/([a-z0-9-]+)\\.html/)",
                "location.pathname.match(/\\/tools\\/([a-z0-9-]+)/)")
tj = tj.replace(".html'", "/'").replace('.html"', '/"')
tj = tj.replace("blog/index/", "blog/")
tj = tj.replace("Browse All 56 Tools", "Browse All 60 Tools")
(PUBLIC / "tools.js").write_text(tj, encoding="utf-8")
print("tools.js patched:", tj.count(".html"), "remaining .html refs")

# sitemap with clean URLs
sm = (SRC / "sitemap.xml").read_text(encoding="utf-8")
sm = re.sub(r"index\.html</loc>", "</loc>", sm)
sm = re.sub(r"\.html</loc>", "</loc>", sm)
(PUBLIC / "sitemap.xml").write_text(sm, encoding="utf-8")
print("sitemap urls:", sm.count("<loc>"))

# redirects from old .html URLs
(PUBLIC / "_redirects").write_text(
    "/tools/*.html /tools/:splat/ 301\n"
    "/blog/*.html /blog/:splat/ 301\n"
    "/*.html /:splat/ 301\n", encoding="utf-8")
print("DONE")
