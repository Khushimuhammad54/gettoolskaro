import Head from 'next/head';
import { useRouter } from 'next/router';

const NAV_GROUPS = [
  { title: 'PDF Tools', links: [
    ['Merge PDF', '/tools/pdf-merger/'], ['Split PDF', '/tools/pdf-splitter/'],
    ['Compress PDF', '/tools/compress-pdf/'], ['PDF to Word', '/tools/pdf-to-word/'],
    ['PDF to JPG', '/tools/pdf-to-jpg/'], ['JPG to PDF', '/tools/jpg-to-pdf/'],
    ['Word to PDF', '/tools/word-to-pdf/'], ['Excel to PDF', '/tools/excel-to-pdf/'], ['HTML to PDF', '/tools/html-to-pdf/'],
    ['PDF to PNG', '/tools/pdf-to-png/'], ['PDF to TXT', '/tools/pdf-to-txt/'],
    ['PDF to Excel', '/tools/pdf-to-excel/'], ['PDF to PowerPoint', '/tools/pdf-to-powerpoint/'],
    ['Image to PDF', '/tools/image-to-pdf/'], ['Text to PDF', '/tools/text-to-pdf/'], ['PDF to Markdown', '/tools/pdf-to-markdown/'], ['PDF Metadata Editor', '/tools/pdf-metadata-editor/'], ['Edit PDF', '/tools/edit-pdf/'], ['Sign PDF', '/tools/sign-pdf/'], ['Redact PDF', '/tools/redact-pdf/'], ['Organize PDF', '/tools/organize-pdf/'], ['Rotate PDF', '/tools/rotate-pdf/'], ['Crop PDF', '/tools/crop-pdf/'], ['Remove Pages', '/tools/remove-pages/'], ['Page Numbers', '/tools/page-numbers/'], ['Watermark PDF', '/tools/watermark-pdf/'], ['Compare PDF', '/tools/compare-pdf/'], ['OCR PDF', '/tools/ocr-pdf/'], ['Scan to PDF', '/tools/scan-to-pdf/'], ['PDF Forms', '/tools/pdf-forms/'], 
    ['All PDF tools', '/tools/pdf-tools/'],
  ]},
  { title: 'Calculators', links: [
    ['Age Calculator', '/tools/age-calculator/'], ['BMI Calculator', '/tools/bmi-calculator/'],
    ['Percentage Calculator', '/tools/percentage-calculator/'], ['Loan EMI Calculator', '/tools/loan-calculator/'], ['EMI Calculator', '/tools/emi-calculator/'], ['GPA Calculator', '/tools/gpa-calculator/'], ['Attendance Calculator', '/tools/attendance-calculator/'], ['Calorie Calculator', '/tools/calorie-calculator/'],
    ['Days Calculator', '/tools/days-calculator/'], ['Profit Calculator', '/tools/profit-calculator/'],
    ['Health Checker', '/tools/health-checker/'], ['All calculators', '/tools/calculators/'],
  ]},
  { title: 'Converters & Text', links: [
    ['Unit Converter', '/tools/unit-converter/'], ['Currency Converter', '/tools/currency-converter/'],
    ['USD to PKR', '/tools/usd-to-pkr/'], ['SAR to PKR', '/tools/sar-to-pkr/'], ['AED to PKR', '/tools/aed-to-pkr/'], ['Word Counter', '/tools/word-counter/'],
    ['Case Converter', '/tools/case-converter/'], ['Password Generator', '/tools/password-generator/'],
    ['Worldwide Translator', '/tools/worldwide-translator/'], ['All converters', '/tools/converters/'],
  ]},
  { title: 'Image Tools', links: [
    ['Image Compressor', '/tools/image-compressor/'], ['Image Resizer', '/tools/image-resizer/'],
    ['Image Converter', '/tools/image-converter/'], ['PNG to JPG', '/tools/png-to-jpg/'],
    ['JPG to PNG', '/tools/jpg-to-png/'], ['Image to PDF', '/tools/image-to-pdf/'],
    ['Compress Image to 100KB', '/tools/image-compressor/?size=100'], ['Passport Size Photo', '/tools/passport-size-photo/'], ['CNIC Photo Resizer', '/tools/cnic-photo-resizer/'], ['Exam Form Photo Resizer', '/tools/exam-form-photo-signature-resizer/'], ['Image Tools', '/tools/image-tools/'],
  ]},
  { title: 'More', links: [
    ['All 114 tools', '/tools/'], ['Tools Dashboard', '/dashboard/'], ['Chrome Extension', '/chrome-extension/'],
    ['YouTube & Social', '/tools/youtube-social/'], ['SEO & Web Tools', '/tools/seo-web-tools/'],
    ['Jobs & Career', '/tools/jobs-career/'], ['Safety & Downloads', '/tools/safety-downloads/'], ['File Tools', '/tools/file-tools/'],
  ]},
];

const JSX_LINK = (label, href, pathname) => {
  const active = pathname === href || (href !== '/' && href !== '/tools/' && pathname.startsWith(href));
  return <a key={href + label} href={href} aria-current={pathname === href ? 'page' : undefined} className={active ? 'active' : undefined}>{label}</a>;
};

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const pathname = router.pathname === '/' ? '/' : router.pathname.replace(/\/$/, '') + '/';
  const isToolPage = pathname.startsWith('/tools/');
  return (
    <>
      <Head><meta name="viewport" content="width=device-width, initial-scale=1" /></Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site" id="tk-header">
        <div className="wrap">
          <a className="logo" href="/">
            <img className="logo-img" src="/logo.png?v=20261224" alt="GetToolsKaro logo" width="36" height="36" />
            <span className="logo-text">Get<span>ToolsKaro</span></span>
          </a>
          <button id="tk-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="tk-main-nav">☰</button>
          <form className="tk-hsearch" role="search" action="/dashboard/" method="get" autoComplete="off">
            <label className="sr-only" htmlFor="tk-q">Search tools</label>
            <input id="tk-q" name="q" type="search" placeholder="Search 114 tools…" aria-label="Search tools" aria-expanded="false" aria-controls="tk-search-results" role="combobox" aria-autocomplete="list" />
            <div className="tk-hresults" id="tk-search-results" role="listbox" aria-label="Search results" hidden></div>
          </form>
          <a className="top-cta" href="/tools/">All tools</a>
          <label className="tk-lang-wrap">
            <span className="sr-only">Select language</span>
            <select id="tk-lang" className="tk-lang notranslate" aria-label="Select language" defaultValue="en">
              <option value="en">🌐 English</option>
              <option value="af">Afrikaans</option>
              <option value="sq">Shqip</option>
              <option value="am">አማርኛ</option>
              <option value="ar">العربية</option>
              <option value="hy">Հայերեն</option>
              <option value="as">অসমীয়া</option>
              <option value="ay">Aymara</option>
              <option value="az">Azərbaycan</option>
              <option value="bm">Bamanankan</option>
              <option value="eu">Euskara</option>
              <option value="be">Беларуская</option>
              <option value="bn">বাংলা</option>
              <option value="bho">भोजपुरी</option>
              <option value="bs">Bosanski</option>
              <option value="bg">Български</option>
              <option value="ca">Català</option>
              <option value="ceb">Cebuano</option>
              <option value="ny">Chichewa</option>
              <option value="zh-CN">中文 (简体)</option>
              <option value="zh-TW">中文 (繁體)</option>
              <option value="co">Corsu</option>
              <option value="hr">Hrvatski</option>
              <option value="cs">Čeština</option>
              <option value="da">Dansk</option>
              <option value="dv">ދިވެހި</option>
              <option value="doi">डोगरी</option>
              <option value="nl">Nederlands</option>
              <option value="eo">Esperanto</option>
              <option value="et">Eesti</option>
              <option value="ee">Eʋegbe</option>
              <option value="tl">Filipino</option>
              <option value="fi">Suomi</option>
              <option value="fr">Français</option>
              <option value="fy">Frysk</option>
              <option value="gl">Galego</option>
              <option value="ka">ქართული</option>
              <option value="de">Deutsch</option>
              <option value="el">Ελληνικά</option>
              <option value="gn">Guarani</option>
              <option value="gu">ગુજરાતી</option>
              <option value="ht">Kreyòl Ayisyen</option>
              <option value="ha">Hausa</option>
              <option value="haw">ʻŌlelo Hawaiʻi</option>
              <option value="iw">עברית</option>
              <option value="hi">हिन्दी</option>
              <option value="hmn">Hmong</option>
              <option value="hu">Magyar</option>
              <option value="is">Íslenska</option>
              <option value="ig">Igbo</option>
              <option value="ilo">Ilocano</option>
              <option value="id">Indonesia</option>
              <option value="ga">Gaeilge</option>
              <option value="it">Italiano</option>
              <option value="ja">日本語</option>
              <option value="jw">Basa Jawa</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="kk">Қазақша</option>
              <option value="km">ខ្មែរ</option>
              <option value="rw">Kinyarwanda</option>
              <option value="gom">कोंकणी</option>
              <option value="ko">한국어</option>
              <option value="kri">Krio</option>
              <option value="ku">Kurdî</option>
              <option value="ckb">کوردیی ناوەندی</option>
              <option value="ky">Кыргызча</option>
              <option value="lo">ລາວ</option>
              <option value="la">Latina</option>
              <option value="lv">Latviešu</option>
              <option value="ln">Lingála</option>
              <option value="lt">Lietuvių</option>
              <option value="lg">Luganda</option>
              <option value="lb">Lëtzebuergesch</option>
              <option value="mk">Македонски</option>
              <option value="mai">मैथिली</option>
              <option value="mg">Malagasy</option>
              <option value="ms">Bahasa Melayu</option>
              <option value="ml">മലയാളം</option>
              <option value="mt">Malti</option>
              <option value="mi">Māori</option>
              <option value="mr">मराठी</option>
              <option value="mni-Mtei">ꯃꯤꯇꯩꯂꯣꯟ</option>
              <option value="lus">Mizo</option>
              <option value="mn">Монгол</option>
              <option value="my">မြန်မာ</option>
              <option value="ne">नेपाली</option>
              <option value="no">Norsk</option>
              <option value="or">ଓଡ଼ିଆ</option>
              <option value="om">Afaan Oromoo</option>
              <option value="ps">پښتو</option>
              <option value="fa">فارسی</option>
              <option value="pl">Polski</option>
              <option value="pt">Português</option>
              <option value="pa">ਪੰਜਾਬੀ</option>
              <option value="qu">Quechua</option>
              <option value="ro">Română</option>
              <option value="ru">Русский</option>
              <option value="sm">Gagana Sāmoa</option>
              <option value="sa">संस्कृत</option>
              <option value="gd">Gàidhlig</option>
              <option value="nso">Sesotho sa Leboa</option>
              <option value="sr">Српски</option>
              <option value="st">Sesotho</option>
              <option value="sn">Shona</option>
              <option value="sd">سنڌي</option>
              <option value="si">සිංහල</option>
              <option value="sk">Slovenčina</option>
              <option value="sl">Slovenščina</option>
              <option value="so">Soomaali</option>
              <option value="es">Español</option>
              <option value="su">Basa Sunda</option>
              <option value="sw">Kiswahili</option>
              <option value="sv">Svenska</option>
              <option value="tg">Тоҷикӣ</option>
              <option value="ta">தமிழ்</option>
              <option value="tt">Татарча</option>
              <option value="te">తెలుగు</option>
              <option value="th">ไทย</option>
              <option value="ti">ትግርኛ</option>
              <option value="ts">Xitsonga</option>
              <option value="tr">Türkçe</option>
              <option value="tk">Türkmen</option>
              <option value="ak">Twi</option>
              <option value="uk">Українська</option>
              <option value="ur">اردو</option>
              <option value="ug">ئۇيغۇرچە</option>
              <option value="uz">Oʻzbek</option>
              <option value="vi">Tiếng Việt</option>
              <option value="cy">Cymraeg</option>
              <option value="xh">isiXhosa</option>
              <option value="yi">ייִדיש</option>
              <option value="yo">Yorùbá</option>
              <option value="zu">isiZulu</option>
            </select>
          </label>
          <div id="google_translate_element" className="tk-gt-hidden" aria-hidden="true"></div>
          <nav className="main" id="tk-main-nav" aria-label="Main menu">
            <div className="tk-drawer-head">
              <span>Menu</span>
              <button type="button" className="tk-drawer-close" aria-label="Close menu">✕</button>
            </div>
            {JSX_LINK('Home', '/', pathname)}
            <details className="nav-drop nav-drop-wide" data-current={isToolPage || undefined}>
              <summary>Tools</summary>
              <div className="nav-menu nav-menu-wide">
                {NAV_GROUPS.map((group) => (
                  <div className="nav-col" key={group.title}>
                    <b>{group.title}</b>
                    {group.links.map(([label, href]) => JSX_LINK(label, href, pathname))}
                  </div>
                ))}
              </div>
            </details>
            {JSX_LINK('My tools', '/dashboard/', pathname)}
            {JSX_LINK('Blog', '/blog/', pathname)}
            {JSX_LINK('About', '/about/', pathname)}
            {JSX_LINK('Contact', '/contact/', pathname)}
          </nav>
        </div>
      </header>

      <div className="shell">
        <main className="page-main" id="main-content">
          <Component {...pageProps} />
        </main>
      </div>

      <footer className="site">
        <div className="wrap foot-intro">
          <div className="foot-brand">
            <a className="foot-logo" href="/"><img className="logo-img" src="/logo.png?v=20261224" alt="GetToolsKaro logo" width="44" height="44" loading="lazy" /><span>GetToolsKaro</span></a>
            <p>Free online tools for everyday tasks.</p>
          </div>
          <a className="foot-explore" href="/tools/">Explore all tools <span aria-hidden="true">→</span></a>
        </div>
        <nav className="wrap foot-cols" aria-label="Tool categories and resources">
          <div className="foot-col">
            <p className="foot-h">PDF tools</p>
            <ul>
              <li>{JSX_LINK('Merge PDF', '/tools/pdf-merger/', pathname)}</li>
              <li>{JSX_LINK('Compress PDF', '/tools/compress-pdf/', pathname)}</li>
              <li>{JSX_LINK('All PDF tools', '/tools/pdf-tools/', pathname)}</li>
            </ul>
          </div>
          <div className="foot-col">
            <p className="foot-h">Calculators</p>
            <ul>
              <li>{JSX_LINK('Age Calculator', '/tools/age-calculator/', pathname)}</li>
              <li>{JSX_LINK('BMI Calculator', '/tools/bmi-calculator/', pathname)}</li>
              <li>{JSX_LINK('All calculators', '/tools/calculators/', pathname)}</li>
            </ul>
          </div>
          <div className="foot-col">
            <p className="foot-h">Convert files</p>
            <ul>
              <li>{JSX_LINK('Image Converter', '/tools/image-converter/', pathname)}</li>
              <li>{JSX_LINK('Word to PDF', '/tools/word-to-pdf/', pathname)}</li>
              <li>{JSX_LINK('All converters', '/tools/converters/', pathname)}</li>
            </ul>
          </div>
          <div className="foot-col">
            <p className="foot-h">GetToolsKaro</p>
            <ul>
              <li>{JSX_LINK('Blog', '/blog/', pathname)}</li>
              <li>{JSX_LINK('About', '/about/', pathname)}</li>
              <li>{JSX_LINK('My tools', '/dashboard/', pathname)}</li>
              <li>{JSX_LINK('Newsletter', '/newsletter/', pathname)}</li>
            </ul>
          </div>
        </nav>
        <div className="wrap analytics-choice">
          <label><input type="checkbox" id="analytics-opt-in" /> Allow optional Google Analytics cookies</label>
          <span role="status" id="analytics-status" />
        </div>
        <div className="wrap foot-bar">
          <nav className="foot-links" aria-label="Legal and support"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms/">Terms</a><a href="/disclaimer/">Disclaimer</a><a href="/contact/">Contact Us</a><a href="/sitemap.xml">Sitemap</a></nav>
          <div className="foot-social"><a href="https://www.facebook.com/khushi.m.10888938/" target="_blank" rel="noopener" aria-label="GetToolsKaro on Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.7-1.6h1.5V4.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.7H7.8V14h2.7v8h3z"/></svg></a><a href="https://www.linkedin.com/in/khushi-muhammad-9ba932452" target="_blank" rel="noopener" aria-label="GetToolsKaro on LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.16h4.52V23H.24V8.16zM8.34 8.16h4.33v2.03h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.52v-7.23c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81V23H8.34V8.16z"/></svg></a><a href="https://github.com/Khushimuhammad54" target="_blank" rel="noopener" aria-label="GetToolsKaro on GitHub"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 1.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a></div>
          <div className="foot-fine">© 2026 GetToolsKaro</div>
        </div>
      </footer>

      <div id="tk-live" className="sr-only" role="status" aria-live="polite" aria-atomic="true" />
      <div className="tk-backdrop" aria-hidden="true" />

      {isToolPage && <script src="/tools.js?v=20261224" defer />}
      <script src="/language.js?v=20261225" defer />
      <script dangerouslySetInnerHTML={{ __html: "(function(){var done=false;function load(){if(done)return;done=true;['/site.js?v=20261238','/ui.js?v=20261242'].forEach(function(src){var s=document.createElement('script');s.src=src;s.async=false;document.body.appendChild(s);});}['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){window.addEventListener(ev,load,{once:true,passive:true});});window.addEventListener('load',function(){setTimeout(load,3500);});})();" }} />
    </>
  );
}
