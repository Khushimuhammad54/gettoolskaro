import Script from 'next/script';

const SIDEBAR = [
  '<aside class="sidebar">',
  '<a class="sb-brand" href="/"><img class="logo-img" src="/logo.webp" alt="ToolKaro logo"><span class="sb-brand-t"><b>Tool<span>Karo</span></b><small>Everything you need. One place.</small></span></a>',
  '<form class="sb-search" action="/dashboard/" method="get"><i data-lucide="search"></i><input name="q" type="search" placeholder="Search tools..." aria-label="Search tools"></form>' +
  '<a class="sb-item active" href="/"><span class="sb-ic"><i data-lucide="house"></i></span>All Tools</a>',
  '<a class="sb-item" href="/dashboard/"><span class="sb-ic"><i data-lucide="layout-dashboard"></i></span>Dashboard & Favourites</a>',
  '<div class="sb-head">Categories</div>',
  '<a class="sb-item" href="/#cat-calculators"><span class="sb-ic"><i data-lucide="calculator"></i></span>Calculators<span class="cnt">14</span></a>',
  '<a class="sb-item" href="/#cat-converters"><span class="sb-ic"><i data-lucide="languages"></i></span>Converters & Text<span class="cnt">16</span></a>',
  '<a class="sb-item" href="/#cat-images"><span class="sb-ic"><i data-lucide="image"></i></span>Image Tools<span class="cnt">7</span></a>',
  '<a class="sb-item" href="/#cat-files"><span class="sb-ic"><i data-lucide="folder"></i></span>File Tools<span class="cnt">8</span></a>',
  '<a class="sb-item" href="/#cat-safety"><span class="sb-ic"><i data-lucide="shield-check"></i></span>Safety & Downloads<span class="cnt">3</span></a>',
  '<a class="sb-item" href="/#cat-youtube"><span class="sb-ic"><i data-lucide="youtube"></i></span>YouTube & Social<span class="cnt">4</span></a>',
  '<a class="sb-item" href="/#cat-seo"><span class="sb-ic"><i data-lucide="globe"></i></span>SEO & Web Tools<span class="cnt">5</span></a>',
  '<a class="sb-item" href="/#cat-jobs"><span class="sb-ic"><i data-lucide="briefcase"></i></span>Jobs & Career<span class="cnt">3</span></a>',
  '<div class="sb-head">Site</div>',
  '<a class="sb-item" href="/blog/"><span class="sb-ic"><i data-lucide="newspaper"></i></span>Blog</a>',
  '<a class="sb-item" href="/about/"><span class="sb-ic"><i data-lucide="info"></i></span>About</a>',
  '<a class="sb-item" href="/contact/"><span class="sb-ic"><i data-lucide="mail"></i></span>Contact</a>',
  '<div class="sb-priv"><div class="sb-priv-t">Your Privacy Matters</div>All tools run in your browser — no files are uploaded.</div>',
  '<a class="sb-cta" href="/dashboard/">All 60 Tools →</a>',
  '</aside>'
].join('\n');

const HEADER = [
  '<header class="site"><div class="wrap">',
  '<button id="tk-burger" aria-label="Open menu">☰</button>',
  '<a class="logo" href="/"><img class="logo-img" src="/logo.webp" alt="ToolKaro logo">Tool<span>Karo</span></a>',
  '<nav class="main">',
  '<a href="/">Home</a><a href="/blog/">Blog</a><a href="/about/">About</a><a href="/contact/">Contact</a>',
  '</nav>',
  '<div class="tk-hsearch"><input type="text" id="tk-hq" placeholder="Search tools..." autocomplete="off" aria-label="Search tools"><div class="tk-hresults" id="tk-hresults"></div></div>',
  '<button id="tk-theme" type="button" aria-label="Toggle dark mode">🌙</button><a class="top-cta" href="/dashboard/">Browse Tools</a>',
  '</div></header>',
  '<div class="tk-backdrop"></div>'
].join('\n');

const FOOTER = [
  '<footer class="site"><div class="wrap foot-bar">',
  '<div class="foot-brand"><img class="logo-img" src="/logo.webp" alt="ToolKaro logo"><span><b>ToolKaro</b> — Free online tools for everyone.</span></div>',
  '<nav class="foot-links"><a href="/privacy-policy/">Privacy Policy</a><span class="sep">|</span><a href="/contact/">Contact Us</a><span class="sep">|</span><a href="/sitemap.xml">Sitemap</a></nav>',
  '<div class="foot-social"><a href="https://www.facebook.com/profile.php?id=100064107288217" target="_blank" rel="noopener" aria-label="ToolKaro on Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.7-1.6h1.5V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.8V14h2.7v8h3z"/></svg></a><a href="https://www.linkedin.com/in/khushi-muhammad-9ba932452/" target="_blank" rel="noopener" aria-label="ToolKaro on LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24V8.16zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34V8.16z"/></svg></a><a href="https://github.com/Khushimuhammad54" target="_blank" rel="noopener" aria-label="ToolKaro on GitHub"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 1.93.58.5 1.17 1.17 2.36 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58A12 12 0 0 0 12 .3z"/></svg></a></div>',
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
