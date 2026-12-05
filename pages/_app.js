import Script from 'next/script';
import { useRouter } from 'next/router';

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
  '<a class="sb-item" href="/#cat-pdf"><span class="sb-ic"><i data-lucide="file-text"></i></span>PDF Tools<span class="cnt">28</span></a>',
  '<a class="sb-item" href="/#cat-files"><span class="sb-ic"><i data-lucide="folder"></i></span>File Tools<span class="cnt">2</span></a>',
  '<a class="sb-item" href="/#cat-safety"><span class="sb-ic"><i data-lucide="shield-check"></i></span>Safety & Downloads<span class="cnt">3</span></a>',
  '<a class="sb-item" href="/#cat-youtube"><span class="sb-ic"><i data-lucide="youtube"></i></span>YouTube & Social<span class="cnt">4</span></a>',
  '<a class="sb-item" href="/#cat-seo"><span class="sb-ic"><i data-lucide="globe"></i></span>SEO & Web Tools<span class="cnt">5</span></a>',
  '<a class="sb-item" href="/#cat-jobs"><span class="sb-ic"><i data-lucide="briefcase"></i></span>Jobs & Career<span class="cnt">3</span></a>',
  '<div class="sb-head">Site</div>',
  '<a class="sb-item" href="/blog/"><span class="sb-ic"><i data-lucide="newspaper"></i></span>Blog</a>',
  '<a class="sb-item" href="/about/"><span class="sb-ic"><i data-lucide="info"></i></span>About</a>',
  '<a class="sb-item" href="/contact/"><span class="sb-ic"><i data-lucide="mail"></i></span>Contact</a>',
  '<div class="sb-priv"><div class="sb-priv-t">Your Privacy Matters</div>All tools run in your browser — no files are uploaded.</div>',
  '<a class="sb-cta" href="/dashboard/">All 82 Tools →</a>',
  '</aside>'
].join('\n');

const HEADER = [
  '<header class="site"><div class="wrap">',
  '<button id="tk-burger" aria-label="Open menu">☰</button>',
  '<a class="logo" href="/"><img class="logo-img" src="/logo.webp" alt="ToolKaro logo">Tool<span>Karo</span></a>',
  '<nav class="main">',
  '<a href="/">Home</a>' +
  '<a href="/tools/pdf-merger/">Merge PDF</a><a href="/tools/pdf-splitter/">Split PDF</a>' +
  '<a href="/tools/compress-pdf/">Compress PDF</a><a href="/tools/pdf-to-word/">PDF to Word</a>' +
  '<details class="nav-drop"><summary>Convert</summary><div class="nav-menu"><div class="nav-col"><b>Convert to PDF</b><a href="/tools/word-to-pdf/">Word to PDF</a><a href="/tools/excel-to-pdf/">Excel to PDF</a><a href="/tools/image-to-pdf/">JPG to PDF</a><a href="/tools/html-to-pdf/">HTML to PDF</a></div><div class="nav-col"><b>Convert from PDF</b><a href="/tools/pdf-to-word/">PDF to Word</a><a href="/tools/pdf-to-jpg/">PDF to JPG</a><a href="/tools/pdf-to-excel/">PDF to Excel</a><a href="/tools/pdf-to-powerpoint/">PDF to PowerPoint</a></div></div></details>' +
  '<details class="nav-drop"><summary>All Tools</summary><div class="nav-menu nav-menu-wide"><div class="nav-col"><b>Calculators</b><a href="/tools/age-calculator/">Age Calculator</a><a href="/tools/bmi-calculator/">BMI Calculator</a><a href="/tools/percentage-calculator/">Percentage Calculator</a><a href="/tools/loan-calculator/">Loan EMI Calculator</a><a href="/tools/days-calculator/">Days Calculator</a><a href="/tools/health-checker/">Health Checker</a><a href="/tools/step-counter/">Step Counter</a><a href="/tools/building-estimator/">Building Structure Estimator</a><a href="/tools/house-budget/">House Budget Maker</a><a href="/tools/expenditure-calculator/">Expenditure Calculator</a><a href="/tools/profit-calculator/">Profit Calculator</a><a href="/tools/root-calculator/">Root Calculator</a><a href="/tools/log-calculator/">Log Calculator</a><a href="/tools/audiobook-speed-calculator/">Audiobook Speed Calculator</a></div><div class="nav-col"><b>Converters & Text</b><a href="/tools/unit-converter/">Unit Converter</a><a href="/tools/weather-converter/">Weather Converter</a><a href="/tools/word-counter/">Word Counter</a><a href="/tools/case-converter/">Case Converter</a><a href="/tools/password-generator/">Password Generator</a><a href="/tools/currency-converter/">Currency Converter</a><a href="/tools/worldwide-dictionary/">Worldwide Dictionary</a><a href="/tools/worldwide-translator/">Worldwide Translator</a><a href="/tools/text-to-handwriting/">Text to Handwriting</a><a href="/tools/bionic-reading/">Bionic Reading Converter</a><a href="/tools/line-break-remover/">Line Break Remover</a><a href="/tools/morse-code/">Morse Code Translator</a><a href="/tools/url-encoder/">URL Encoder / Decoder</a><a href="/tools/json-csv-converter/">JSON ↔ CSV Converter</a><a href="/tools/text-to-bytes/">Text to Bytes Converter</a><a href="/tools/online-notepad/">Online Notepad</a></div><div class="nav-col"><b>Image Tools</b><a href="/tools/image-compressor/">Image Compressor</a><a href="/tools/image-resizer/">Image Resizer</a><a href="/tools/image-converter/">Image Converter</a><a href="/tools/video-thumbnail/">Video Thumbnail Grabber</a><a href="/tools/lighten-darken-image/">Lighten / Darken Image</a><a href="/tools/invert-image-colors/">Invert Image Colors</a><a href="/tools/image-color-picker/">Image Color Picker</a></div><div class="nav-col"><b>PDF Tools</b><a href="/tools/pdf-merger/">Merge PDF</a><a href="/tools/pdf-splitter/">Split PDF</a><a href="/tools/compress-pdf/">Compress PDF</a><a href="/tools/pdf-to-word/">PDF to Word</a><a href="/tools/pdf-to-jpg/">PDF to JPG</a><a href="/tools/rotate-pdf/">Rotate PDF</a><a href="/tools/page-numbers/">Add Page Numbers</a><a href="/tools/watermark-pdf/">Watermark PDF</a><a href="/tools/organize-pdf/">Organize PDF</a><a href="/tools/remove-pages/">Remove Pages</a><a href="/tools/crop-pdf/">Crop PDF</a><a href="/tools/pdf-to-markdown/">PDF to Markdown</a><a href="/tools/sign-pdf/">Sign PDF</a><a href="/tools/compare-pdf/">Compare PDF</a><a href="/tools/html-to-pdf/">HTML to PDF</a><a href="/tools/pdf-to-powerpoint/">PDF to PowerPoint</a><a href="/tools/pdf-to-excel/">PDF to Excel</a><a href="/tools/excel-to-pdf/">Excel to PDF</a><a href="/tools/word-to-pdf/">Word to PDF</a><a href="/tools/edit-pdf/">Edit PDF</a><a href="/tools/pdf-forms/">PDF Forms</a><a href="/tools/redact-pdf/">Redact PDF</a><a href="/tools/scan-to-pdf/">Scan to PDF</a><a href="/tools/pdf-to-pdfa/">PDF to PDF/A</a><a href="/tools/ocr-pdf/">OCR PDF</a><a href="/tools/image-to-pdf/">Image to PDF</a><a href="/tools/text-to-pdf/">Text to PDF</a><a href="/tools/image-to-text/">Image to Text (OCR)</a></div><div class="nav-col"><b>File Tools</b><a href="/tools/files-to-zip/">Files to ZIP</a><a href="/tools/unzip-files/">Unzip Files Online</a></div><div class="nav-col"><b>Safety & Downloads</b><a href="/tools/scam-checker/">Scam Checker</a><a href="/tools/image-downloader/">Image Downloader</a><a href="/tools/video-audio-extractor/">Video Audio Extractor</a></div><div class="nav-col"><b>YouTube & Social</b><a href="/tools/youtube-thumbnail/">YouTube Thumbnail Downloader</a><a href="/tools/youtube-tag-generator/">YouTube Tag Generator</a><a href="/tools/youtube-description-generator/">YouTube Description Generator</a><a href="/tools/hashtag-generator/">Hashtag Generator</a></div><div class="nav-col"><b>SEO & Web Tools</b><a href="/tools/meta-tag-generator/">Meta Tag Generator</a><a href="/tools/robots-generator/">Robots.txt Generator</a><a href="/tools/dns-lookup/">DNS Lookup</a><a href="/tools/whois-lookup/">Whois & Domain Age Checker</a><a href="/tools/link-shortener/">Link Shortener</a></div><div class="nav-col"><b>Jobs & Career</b><a href="/tools/job-finder/">Job Finder</a><a href="/tools/auto-job-apply/">Auto Job Apply Assistant</a><a href="/tools/cv-builder/">CV Builder</a></div></div></details>' +
  '<a href="/blog/">Blog</a><a href="/about/">About</a><a href="/contact/">Contact</a>',
  '</nav>',
  '<div class="tk-hsearch"><input type="text" id="tk-hq" placeholder="Search tools..." autocomplete="off" aria-label="Search tools"><div class="tk-hresults" id="tk-hresults"></div></div>',
  '<div id="tk-lang"><span aria-hidden="true" style="font-size:15px">🌐</span><div id="google_translate_element"></div></div>',
  '<button id="tk-theme" type="button" aria-label="Toggle dark mode">🌙</button><a class="top-cta" href="/dashboard/">Browse Tools</a>',
  '</div></header>',
  '<div class="tk-backdrop"></div>'
].join('\n');

const FOOTER = [
  '<footer class="site"><div class="wrap foot-cols"><div class="foot-col"><h4>PDF Tools</h4><ul><li><a href="/tools/pdf-merger/">Merge PDF</a></li><li><a href="/tools/pdf-splitter/">Split PDF</a></li><li><a href="/tools/compress-pdf/">Compress PDF</a></li><li><a href="/tools/pdf-to-word/">PDF to Word</a></li><li><a href="/tools/pdf-to-jpg/">PDF to JPG</a></li><li><a href="/tools/rotate-pdf/">Rotate PDF</a></li><li><a href="/tools/organize-pdf/">Organize PDF</a></li><li><a href="/tools/ocr-pdf/">OCR PDF</a></li></ul></div><div class="foot-col"><h4>Popular Tools</h4><ul><li><a href="/tools/age-calculator/">Age Calculator</a></li><li><a href="/tools/bmi-calculator/">BMI Calculator</a></li><li><a href="/tools/word-counter/">Word Counter</a></li><li><a href="/tools/image-compressor/">Image Compressor</a></li><li><a href="/tools/password-generator/">Password Generator</a></li><li><a href="/tools/cv-builder/">CV Builder</a></li><li><a href="/tools/currency-converter/">Currency Converter</a></li><li><a href="/tools/unit-converter/">Unit Converter</a></li></ul></div><div class="foot-col"><h4>Convert</h4><ul><li><a href="/tools/word-to-pdf/">Word to PDF</a></li><li><a href="/tools/excel-to-pdf/">Excel to PDF</a></li><li><a href="/tools/pdf-to-excel/">PDF to Excel</a></li><li><a href="/tools/pdf-to-powerpoint/">PDF to PowerPoint</a></li><li><a href="/tools/image-to-pdf/">Image to PDF</a></li><li><a href="/tools/html-to-pdf/">HTML to PDF</a></li></ul></div><div class="foot-col"><h4>Site</h4><ul><li><a href="/blog/">Blog</a></li><li><a href="/about/">About</a></li><li><a href="/contact/">Contact Us</a></li><li><a href="/privacy-policy/">Privacy Policy</a></li><li><a href="/dashboard/">Tools Dashboard</a></li><li><a href="/tools/">All Tools</a></li><li><a href="/sitemap.xml">Sitemap</a></li></ul></div></div><div class="wrap foot-bar">',
  '<div class="foot-brand"><img class="logo-img" src="/logo.webp" alt="ToolKaro logo"><span><b>ToolKaro</b> — Free online tools for everyone.</span></div>',
  '<nav class="foot-links"><a href="/privacy-policy/">Privacy Policy</a><span class="sep">|</span><a href="/contact/">Contact Us</a><span class="sep">|</span><a href="/sitemap.xml">Sitemap</a></nav>',
  '<div class="foot-social"><a href="https://www.facebook.com/profile.php?id=100064107288217" target="_blank" rel="noopener" aria-label="ToolKaro on Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.7-1.6h1.5V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.8V14h2.7v8h3z"/></svg></a><a href="https://www.linkedin.com/in/khushi-muhammad-9ba932452/" target="_blank" rel="noopener" aria-label="ToolKaro on LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24V8.16zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34V8.16z"/></svg></a><a href="https://github.com/Khushimuhammad54" target="_blank" rel="noopener" aria-label="ToolKaro on GitHub"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 1.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a></div>',
  '<div class="foot-fine">© 2026 ToolKaro — All tools run privately in your browser.</div>',
  '</div></footer>'
].join('\n');

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isToolPage = router.pathname.startsWith('/tools/');
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: HEADER }} />
      <div className="shell">
        <div className="sb-wrap" dangerouslySetInnerHTML={{ __html: SIDEBAR }} />
        <main className="page-main">
          <Component {...pageProps} />
        </main>
      </div>
      <div dangerouslySetInnerHTML={{ __html: FOOTER }} />
      <Script src="/site.js" strategy="afterInteractive" />
      {isToolPage && <Script src="/tools.js" strategy="afterInteractive" />}
    </>
  );
}
