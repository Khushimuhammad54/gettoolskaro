import Script from 'next/script';

const SIDEBAR = [
  '<aside class="sidebar">',
  '<a class="sb-item active" href="/"><span class="sb-ic">🏠</span>All Tools</a>',
  '<a class="sb-item" href="/dashboard/"><span class="sb-ic">⭐</span>Dashboard & Favourites</a>',
  '<div class="sb-head">Categories</div>',
  '<a class="sb-item" href="/#cat-calculators"><span class="sb-ic">🧮</span>Calculators<span class="cnt">14</span></a>',
  '<a class="sb-item" href="/#cat-converters"><span class="sb-ic">🔤</span>Converters & Text<span class="cnt">16</span></a>',
  '<a class="sb-item" href="/#cat-images"><span class="sb-ic">🖼️</span>Image Tools<span class="cnt">7</span></a>',
  '<a class="sb-item" href="/#cat-files"><span class="sb-ic">📁</span>File Tools<span class="cnt">8</span></a>',
  '<a class="sb-item" href="/#cat-safety"><span class="sb-ic">🛡️</span>Safety & Downloads<span class="cnt">3</span></a>',
  '<a class="sb-item" href="/#cat-youtube"><span class="sb-ic">▶️</span>YouTube & Social<span class="cnt">4</span></a>',
  '<a class="sb-item" href="/#cat-seo"><span class="sb-ic">🔍</span>SEO & Web Tools<span class="cnt">5</span></a>',
  '<a class="sb-item" href="/#cat-jobs"><span class="sb-ic">💼</span>Jobs & Career<span class="cnt">3</span></a>',
  '<div class="sb-head">Site</div>',
  '<a class="sb-item" href="/blog/"><span class="sb-ic">📰</span>Blog</a>',
  '<a class="sb-item" href="/about/"><span class="sb-ic">ℹ️</span>About</a>',
  '<a class="sb-item" href="/contact/"><span class="sb-ic">✉️</span>Contact</a>',
  '<div class="sb-priv"><div class="sb-priv-t">🛡️ Your Privacy Matters</div>All tools run in your browser — no files are uploaded.</div>',
  '</aside>'
].join('\n');

const HEADER = [
  '<header class="site"><div class="wrap">',
  '<button id="tk-burger" aria-label="Open menu">☰</button>',
  '<a class="logo" href="/"><img class="logo-img" src="/logo.png" alt="ToolKaro logo">Tool<span>Karo</span></a>',
  '<nav class="main">',
  '<a href="/">Home</a><a href="/blog/">Blog</a><a href="/about/">About</a><a href="/contact/">Contact</a>',
  '</nav>',
  '<a class="top-cta" href="/dashboard/">All Tools</a>',
  '</div></header>',
  '<div class="tk-backdrop"></div>'
].join('\n');

const FOOTER = [
  '<footer class="site"><div class="wrap foot-bar">',
  '<div class="foot-brand"><img class="logo-img" src="/logo.png" alt="ToolKaro logo"><span><b>ToolKaro</b> — Free online tools for everyone.</span></div>',
  '<nav class="foot-links"><a href="/privacy-policy/">Privacy Policy</a><span class="sep">|</span><a href="/contact/">Contact Us</a><span class="sep">|</span><a href="/sitemap.xml">Sitemap</a></nav>',
  '<div class="foot-fine">© 2026 ToolKaro — All tools run privately in your browser.</div>',
  '</div></footer>'
].join('\n');

export default function App({ Component, pageProps }) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: HEADER }} />
      <div className="shell">
        <div className="sb-wrap" dangerouslySetInnerHTML={{ __html: SIDEBAR }} />
        <div className="page-main">
          <Component {...pageProps} />
        </div>
      </div>
      <div dangerouslySetInnerHTML={{ __html: FOOTER }} />
      <Script src="/tools.js" strategy="afterInteractive" />
    </>
  );
}
