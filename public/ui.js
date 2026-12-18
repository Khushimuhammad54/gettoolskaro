/* GetToolKaro UI controller: accessible calculator dialog, header search,
   mobile drawer, tool-grid progressive disclosure, embed mode. */
(function () {
  'use strict';
  var ROOT = document.documentElement;
  var CALCS = ['age-calculator', 'bmi-calculator', 'percentage-calculator', 'loan-calculator', 'profit-calculator', 'days-calculator', 'step-counter', 'building-estimator', 'house-budget', 'expenditure-calculator', 'root-calculator', 'log-calculator', 'audiobook-speed-calculator', 'health-checker', 'currency-converter', 'usd-to-pkr', 'gbp-to-pkr', 'unit-converter', 'weather-converter'];
  var TOOLS = [{"t":"Audiobook Speed Calculator","u":"/tools/audiobook-speed-calculator/","c":"calc","d":"Real listening time at any playback speed — and the time you save."},{"t":"Log Calculator","u":"/tools/log-calculator/","c":"calc","d":"Logarithms in base 10, e, 2 or any custom base."},{"t":"Root Calculator","u":"/tools/root-calculator/","c":"calc","d":"Square roots, cube roots and any nth root, with a built-in check."},{"t":"Age Calculator","u":"/tools/age-calculator/","c":"calc","d":"Find your exact age in years, months and days — plus total days and weeks you have lived."},{"t":"BMI Calculator","u":"/tools/bmi-calculator/","c":"calc","d":"Calculate your Body Mass Index and see whether your weight is in the healthy range for your height."},{"t":"Percentage Calculator","u":"/tools/percentage-calculator/","c":"calc","d":"Work out percentages, percentage of a number and percentage increase or decrease in seconds."},{"t":"Loan EMI Calculator","u":"/tools/loan-calculator/","c":"calc","d":"Calculate your monthly loan EMI, total payment and total interest before you borrow."},{"t":"Days Calculator","u":"/tools/days-calculator/","c":"calc","d":"Count the number of days between two dates — for deadlines, projects, visas and events."},{"t":"Health Checker","u":"/tools/health-checker/","c":"calc","d":"BMI, calories, water, heart-rate zones and body fat."},{"t":"Step Counter","u":"/tools/step-counter/","c":"calc","d":"Count steps live, or convert steps to km and calories."},{"t":"Building Structure Estimator","u":"/tools/building-estimator/","c":"calc","d":"Estimate house construction cost — grey structure or complete — from plot size and floors."},{"t":"House Budget Maker","u":"/tools/house-budget/","c":"calc","d":"Plan your monthly household budget and see your balance and savings."},{"t":"Expenditure Calculator","u":"/tools/expenditure-calculator/","c":"calc","d":"Add up daily expenses item by item, with totals by category."},{"t":"Profit Calculator","u":"/tools/profit-calculator/","c":"calc","d":"Profit, margin, markup and break-even from your cost and selling prices."},{"t":"Online Notepad","u":"/tools/online-notepad/","c":"text","d":"A browser notepad that saves automatically, with word count."},{"t":"Text to Bytes Converter","u":"/tools/text-to-bytes/","c":"text","d":"See the exact UTF-8 bytes of any text — decimal and hex."},{"t":"JSON ↔ CSV Converter","u":"/tools/json-csv-converter/","c":"text","d":"JSON arrays to CSV spreadsheets, and CSV back to JSON."},{"t":"URL Encoder / Decoder","u":"/tools/url-encoder/","c":"text","d":"Percent-encode URLs safely, or decode them back to readable text."},{"t":"Morse Code Translator","u":"/tools/morse-code/","c":"text","d":"Translate text to morse code and morse back to text."},{"t":"Line Break Remover","u":"/tools/line-break-remover/","c":"text","d":"Remove line breaks and extra spaces from pasted text."},{"t":"Bionic Reading Converter","u":"/tools/bionic-reading/","c":"text","d":"Bold word beginnings that guide your eyes for faster reading."},{"t":"Text to Handwriting","u":"/tools/text-to-handwriting/","c":"text","d":"Turn typed text into a handwritten page and download it as an image."},{"t":"Unit Converter","u":"/tools/unit-converter/","c":"text","d":"Convert length, weight, area and temperature — metres to feet, kilograms to pounds, Celsius to Fahrenheit and more."},{"t":"Weather Converter","u":"/tools/weather-converter/","c":"text","d":"Temperature, wind, pressure and rainfall units."},{"t":"Word Counter","u":"/tools/word-counter/","c":"text","d":"Count words, characters, sentences and reading time. See your top keywords and density for SEO writing."},{"t":"Case Converter","u":"/tools/case-converter/","c":"text","d":"Convert text to UPPERCASE, lowercase, Title Case or Sentence case with one click."},{"t":"Password Generator","u":"/tools/password-generator/","c":"text","d":"Create strong, random passwords with letters, numbers and symbols. Generated on your device only."},{"t":"Currency Converter","u":"/tools/currency-converter/","c":"text","d":"Live exchange rates for 160+ world currencies — USD, PKR, EUR and more."},{"t":"USD to PKR","u":"/tools/usd-to-pkr/","c":"text","d":"Live dollar to Pakistani rupees rate — convert instantly."},{"t":"GBP to PKR","u":"/tools/gbp-to-pkr/","c":"text","d":"Live pound to Pakistani rupees rate — convert instantly."},{"t":"Worldwide Dictionary","u":"/tools/worldwide-dictionary/","c":"text","d":"English meanings, pronunciation audio, examples and synonyms."},{"t":"Worldwide Translator","u":"/tools/worldwide-translator/","c":"text","d":"Translate text between 50+ languages instantly."},{"t":"Image Color Picker","u":"/tools/image-color-picker/","c":"image","d":"Click any point in an image to get its HEX and RGB colour."},{"t":"Invert Image Colors","u":"/tools/invert-image-colors/","c":"image","d":"Turn any photo into its colour negative with one click."},{"t":"Lighten / Darken Image","u":"/tools/lighten-darken-image/","c":"image","d":"Fix photo brightness with one slider — lighten or darken."},{"t":"Image Compressor","u":"/tools/image-compressor/","c":"image","d":"Compress JPG and PNG images to a smaller file size without uploading them anywhere. Private and free."},{"t":"Image Resizer","u":"/tools/image-resizer/","c":"image","d":"Resize any image to exact pixel dimensions for websites, forms and social media."},{"t":"Image Converter","u":"/tools/image-converter/","c":"image","d":"Convert images between JPG, PNG and WebP formats instantly in your browser."},{"t":"PNG to JPG","u":"/tools/png-to-jpg/","c":"image","d":"Convert PNG images to smaller JPG files instantly."},{"t":"JPG to PNG","u":"/tools/jpg-to-png/","c":"image","d":"Turn JPG photos into sharp, lossless PNG images."},{"t":"Image to JPG","u":"/tools/image-to-jpg/","c":"image","d":"Convert any image — PNG, WebP and more — to JPG."},{"t":"Video Thumbnail Grabber","u":"/tools/video-thumbnail/","c":"image","d":"Capture any video frame as a JPG image."},{"t":"Merge PDF","u":"/tools/pdf-merger/","c":"pdf","d":"Combine two or more PDFs into a single document."},{"t":"Split PDF","u":"/tools/pdf-splitter/","c":"pdf","d":"Extract a page range, or split into single pages."},{"t":"Compress PDF","u":"/tools/compress-pdf/","c":"pdf","d":"Shrink your PDF file size in seconds, right in your browser."},{"t":"PDF to Word","u":"/tools/pdf-to-word/","c":"pdf","d":"Extract a PDF's text into an editable Word file."},{"t":"PDF to JPG","u":"/tools/pdf-to-jpg/","c":"pdf","d":"Turn every PDF page into a sharp JPG image in seconds."},{"t":"PDF to PNG","u":"/tools/pdf-to-png/","c":"pdf","d":"Turn every PDF page into a sharp PNG image."},{"t":"PDF to TXT","u":"/tools/pdf-to-txt/","c":"pdf","d":"Extract the text from any PDF as a plain .txt file."},{"t":"Rotate PDF","u":"/tools/rotate-pdf/","c":"pdf","d":"Turn PDF pages 90, 180 or 270 degrees in seconds."},{"t":"Add Page Numbers","u":"/tools/page-numbers/","c":"pdf","d":"Stamp Page N of M on every page, top or bottom."},{"t":"Watermark PDF","u":"/tools/watermark-pdf/","c":"pdf","d":"Stamp your text on every PDF page, with the opacity you choose."},{"t":"Organize PDF","u":"/tools/organize-pdf/","c":"pdf","d":"Reorder, delete and add pages to your PDF in seconds."},{"t":"Remove Pages","u":"/tools/remove-pages/","c":"pdf","d":"Delete the pages you do not need from any PDF."},{"t":"Crop PDF","u":"/tools/crop-pdf/","c":"pdf","d":"Trim the margins of every PDF page by the amount you choose."},{"t":"PDF to Markdown","u":"/tools/pdf-to-markdown/","c":"pdf","d":"Extract clean Markdown from any text PDF, headings in order."},{"t":"Sign PDF","u":"/tools/sign-pdf/","c":"pdf","d":"Type or draw your signature and place it on your PDF."},{"t":"Compare PDF","u":"/tools/compare-pdf/","c":"pdf","d":"See which lines differ between two PDF files."},{"t":"HTML to PDF","u":"/tools/html-to-pdf/","c":"pdf","d":"Paste your HTML code and download it as a PDF."},{"t":"PDF to PowerPoint","u":"/tools/pdf-to-powerpoint/","c":"pdf","d":"Every PDF page becomes a slide in a real .pptx file."},{"t":"PDF to Excel","u":"/tools/pdf-to-excel/","c":"pdf","d":"Turn PDF tables and text into a real .xlsx spreadsheet."},{"t":"Excel to PDF","u":"/tools/excel-to-pdf/","c":"pdf","d":"Turn your spreadsheet's first sheet into a clean PDF."},{"t":"Word to PDF","u":"/tools/word-to-pdf/","c":"pdf","d":"Turn a .docx document into a PDF in seconds."},{"t":"Edit PDF","u":"/tools/edit-pdf/","c":"pdf","d":"Add your own text to any PDF page and download it."},{"t":"PDF Forms","u":"/tools/pdf-forms/","c":"pdf","d":"Complete fillable PDF form fields in your browser."},{"t":"Redact PDF","u":"/tools/redact-pdf/","c":"pdf","d":"Black out names, numbers and sensitive text on any page."},{"t":"Scan to PDF","u":"/tools/scan-to-pdf/","c":"pdf","d":"Turn phone photos or camera scans into one PDF."},{"t":"PDF metadata editor","u":"/tools/pdf-to-pdfa/","c":"pdf","d":"Save title and author metadata without PDF/A certification."},{"t":"OCR PDF","u":"/tools/ocr-pdf/","c":"pdf","d":"Turn a scanned PDF into a searchable PDF with a text layer."},{"t":"Image to PDF","u":"/tools/image-to-pdf/","c":"pdf","d":"Combine images into one PDF, a page per picture."},{"t":"JPG to PDF","u":"/tools/jpg-to-pdf/","c":"pdf","d":"Turn JPG photos into one PDF file in seconds, free."},{"t":"Text to PDF","u":"/tools/text-to-pdf/","c":"pdf","d":"Type or paste text and download it as a PDF."},{"t":"Image to Text (OCR)","u":"/tools/image-to-text/","c":"pdf","d":"Read the words out of a photo or screenshot — English and Urdu."},{"t":"Unzip Files Online","u":"/tools/unzip-files/","c":"file","d":"Open ZIP archives in your browser and download the files inside."},{"t":"Files to ZIP","u":"/tools/files-to-zip/","c":"file","d":"Pack many files into one ZIP archive for easy sharing."},{"t":"Scam Checker","u":"/tools/scam-checker/","c":"safety","d":"Check a suspicious website link or app for red flags."},{"t":"Image Downloader","u":"/tools/image-downloader/","c":"safety","d":"Save an image to your device from its link."},{"t":"Video Audio Extractor","u":"/tools/video-audio-extractor/","c":"safety","d":"Pull the full audio track out of any video."},{"t":"YouTube Thumbnail Downloader","u":"/tools/youtube-thumbnail/","c":"social","d":"Download any video thumbnail in HD, SD and HQ from its link."},{"t":"YouTube Tag Generator","u":"/tools/youtube-tag-generator/","c":"social","d":"Generate SEO tags for your video from its topic, with a 500-character check."},{"t":"YouTube Description Generator","u":"/tools/youtube-description-generator/","c":"social","d":"Build a professional description with chapters, links and hashtags."},{"t":"Hashtag Generator","u":"/tools/hashtag-generator/","c":"social","d":"Ready-to-copy hashtags for TikTok, Instagram, Facebook and X."},{"t":"Whois & Domain Age Checker","u":"/tools/whois-lookup/","c":"seo","d":"Registrar, registration date, expiry and exact age of any domain."},{"t":"DNS Lookup","u":"/tools/dns-lookup/","c":"seo","d":"Check A, MX, TXT, NS and all DNS records for any domain."},{"t":"Meta Tag Generator","u":"/tools/meta-tag-generator/","c":"seo","d":"Create SEO and social meta tags for any web page, copy-ready."},{"t":"Robots.txt Generator","u":"/tools/robots-generator/","c":"seo","d":"Create a robots.txt that controls search-engine crawling."},{"t":"Link Shortener","u":"/tools/link-shortener/","c":"seo","d":"Turn long URLs into short, shareable links in one click."},{"t":"Job Finder","u":"/tools/job-finder/","c":"jobs","d":"Search live job listings from real employers and apply in one click."},{"t":"Auto Job Apply Assistant","u":"/tools/auto-job-apply/","c":"jobs","d":"Build a tailored cover letter and application email for any job in one click — plus an application tracker."},{"t":"CV Builder","u":"/tools/cv-builder/","c":"jobs","d":"Create a professional CV with live preview, 3 templates and a print-ready PDF."},{"t":"Discount Calculator","u":"/tools/discount-calculator/","c":"calc","d":"Calculate a sale price and savings from a percentage discount."},{"t":"QR Code Generator","u":"/tools/qr-code-generator/","c":"seo","d":"Create a downloadable QR code from text or a URL on your device."},{"t":"Compress Image to 100KB","u":"/tools/compress-image-to-100kb/","c":"image","d":"Compress an image to a JPEG of at most 100,000 bytes."},{"t":"HEIC to JPG","u":"/tools/heic-to-jpg/","c":"image","d":"Convert a HEIC image using your browser’s available image decoder."},{"t":"WebP to JPG","u":"/tools/webp-to-jpg/","c":"image","d":"Convert a WebP image to JPEG on your device."}];
  var CAT_LABELS = { calc: 'Calculators', text: 'Converters & Text', image: 'Image Tools', pdf: 'PDF Tools', file: 'File Tools', safety: 'Safety & Downloads', social: 'YouTube & Social', seo: 'SEO & Web Tools', jobs: 'Jobs & Career' };
  var params = new URLSearchParams(location.search);
  var IS_EMBED = params.get('embed') === '1';
  var m = location.pathname.match(/^\/tools\/([^\/]+)\/?$/);
  var SLUG = m ? m[1] : '';

  if (IS_EMBED) { ROOT.classList.add('tk-embed'); }
  document.body.classList.add('tk-js');

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ============================================================
     Calculator dialog — reusable, accessible, iframe-backed.
     The embedded route hides the site chrome and renders only the
     calculator toolbox, so all existing tool logic runs unchanged.
     ============================================================ */
  var dlg, dlgTitle, dlgDesc, dlgFrame, dlgBody, dlgFull, dlgSkel, dlgErr, lastTrigger, loadTimer, currentUrl, ready = false;

  function ensureDialog() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'tk-dialog';
    dlg.setAttribute('aria-labelledby', 'tk-dialog-title');
    dlg.setAttribute('aria-describedby', 'tk-dialog-desc');

    var head = document.createElement('div');
    head.className = 'tk-dialog-head';
    var mark = document.createElement('div');
    mark.className = 'tk-dialog-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = '∑';
    var heading = document.createElement('div');
    heading.className = 'tk-dialog-heading';
    dlgTitle = document.createElement('h2');
    dlgTitle.className = 'tk-dialog-title';
    dlgTitle.id = 'tk-dialog-title';
    dlgTitle.textContent = 'Calculator';
    dlgDesc = document.createElement('p');
    dlgDesc.className = 'tk-dialog-sub';
    dlgDesc.id = 'tk-dialog-desc';
    dlgDesc.textContent = 'Private, instant calculation on your device';
    heading.appendChild(dlgTitle);
    heading.appendChild(dlgDesc);
    dlgFull = document.createElement('a');
    dlgFull.className = 'tk-dialog-full';
    dlgFull.textContent = 'Full page';
    dlgFull.setAttribute('data-tk-no-dialog', '1');
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'tk-dialog-close';
    close.setAttribute('aria-label', 'Close calculator');
    close.innerHTML = '&times;';
    close.addEventListener('click', closeDialog);
    head.appendChild(mark);
    head.appendChild(heading);
    head.appendChild(dlgFull);
    head.appendChild(close);

    dlgBody = document.createElement('div');
    dlgBody.className = 'tk-dialog-body';

    dlgSkel = document.createElement('div');
    dlgSkel.className = 'tk-dialog-skeleton';
    dlgSkel.setAttribute('role', 'status');
    dlgSkel.setAttribute('aria-live', 'polite');
    dlgSkel.innerHTML = '<span class="sr-only">Loading calculator&hellip;</span>' +
      '<div class="sk-label"></div><div class="sk-row"></div><div class="sk-label"></div><div class="sk-row"></div><div class="sk-row"></div>';

    dlgErr = document.createElement('div');
    dlgErr.className = 'tk-dialog-error';
    dlgErr.hidden = true;
    dlgErr.setAttribute('role', 'alert');
    dlgErr.innerHTML = '<p>This calculator could not load inside the panel. Check your connection and try again.</p>' +
      '<button type="button" class="btn" data-tk-retry>Try again</button> ' +
      '<a class="btn ghost" data-tk-full href="#">Open full page</a>';
    dlgErr.querySelector('[data-tk-retry]').addEventListener('click', function () {
      if (currentUrl) openInDialog(currentUrl, dlgTitle.textContent, lastTrigger);
    });

    dlgFrame = document.createElement('iframe');
    dlgFrame.className = 'tk-dialog-frame';
    dlgFrame.title = 'Calculator';
    dlgFrame.setAttribute('allow', 'clipboard-read; clipboard-write');
    dlgFrame.hidden = true;
    dlgFrame.addEventListener('load', function () {
      if (!currentUrl) return;
      clearTimeout(loadTimer);
      showFrame();
    });
    dlgFrame.addEventListener('error', showError);

    dlgBody.appendChild(dlgSkel);
    dlgBody.appendChild(dlgErr);
    dlgBody.appendChild(dlgFrame);
    dlg.appendChild(head);
    dlg.appendChild(dlgBody);
    document.body.appendChild(dlg);

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeDialog();
    });
    dlg.addEventListener('close', function () {
      document.body.classList.remove('tk-dialog-open');
      currentUrl = null;
      ready = false;
      clearTimeout(loadTimer);
      dlgFrame.src = 'about:blank';
      dlgFrame.hidden = true;
      dlgFrame.classList.remove('is-ready');
      dlgSkel.hidden = false;
      dlgErr.hidden = true;
      dlgBody.classList.remove('is-frame');
      if (lastTrigger && document.contains(lastTrigger)) {
        try { lastTrigger.focus(); } catch (_) {}
      }
      lastTrigger = null;
    });
  }

  function showFrame() {
    ready = true;
    dlgSkel.hidden = true;
    dlgErr.hidden = true;
    dlgFrame.hidden = false;
    dlgFrame.classList.add('is-ready');
    dlgBody.classList.add('is-frame');
  }
  function showError() {
    if (ready) return;
    clearTimeout(loadTimer);
    dlgSkel.hidden = true;
    dlgFrame.hidden = true;
    dlgErr.hidden = false;
    dlgBody.classList.remove('is-frame');
  }
  function closeDialog() {
    if (dlg && dlg.open) { try { dlg.close(); } catch (_) {} }
  }
  function toEmbedUrl(path) {
    try {
      var u = new URL(path, location.origin);
      u.searchParams.set('embed', '1');
      return u.pathname + u.search + u.hash;
    } catch (_) { return path; }
  }
  function openInDialog(url, label, trigger) {
    ensureDialog();
    currentUrl = url;
    ready = false;
    lastTrigger = trigger || document.activeElement;
    dlgTitle.textContent = label || 'Calculator';
    dlgFull.href = url;
    dlgErr.querySelector('[data-tk-full]').href = url;
    dlgSkel.hidden = false;
    dlgErr.hidden = true;
    dlgFrame.hidden = true;
    dlgFrame.classList.remove('is-ready');
    dlgFrame.src = 'about:blank';
    dlgBody.classList.remove('is-frame');
    dlgFrame.title = (label || 'Calculator') + ' — interactive calculator';
    if (!dlg.open) {
      document.body.classList.add('tk-dialog-open');
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
      var closeBtn = dlg.querySelector('.tk-dialog-close');
      if (closeBtn) closeBtn.focus();
    }
    setTimeout(function () {
      if (!currentUrl) return;
      dlgFrame.src = toEmbedUrl(url);
      loadTimer = setTimeout(function () {
        if (dlg.open && !ready) showError();
      }, 12000);
    }, 0);
    var live = document.getElementById('tk-live');
    if (live) live.textContent = (label || 'Calculator') + ' opened in a dialog. Press Escape to close.';
  }

  document.addEventListener('click', function (e) {
    if (IS_EMBED || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.hasAttribute('data-tk-no-dialog') || a.hasAttribute('download')) return;
    if (a.target && a.target !== '_self') return;
    var url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;
    var match = url.pathname.match(/^\/tools\/([^\/]+)\/?$/);
    if (!match || CALCS.indexOf(match[1]) === -1) return;
    if (url.pathname === location.pathname) return;
    e.preventDefault();
    var card = a.closest('.tool-card,.card');
    var h3 = card && card.querySelector('h3');
    var label = (h3 && h3.textContent.trim()) || a.textContent.trim() || 'Calculator';
    openInDialog(url.pathname + url.search + url.hash, label, a);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dlg && dlg.open) {
      e.preventDefault();
      closeDialog();
    }
  });

  // Direct links open the working tool inline. Directory links retain quick-view dialogs.
  if (!IS_EMBED) {
    document.querySelectorAll('article.post img').forEach(function (image) {
      function removeBrokenImage() { image.hidden = true; }
      image.addEventListener('error', removeBrokenImage, { once: true });
      if (image.complete && !image.naturalWidth && image.loading !== 'lazy') removeBrokenImage();
    });
    var tool = TOOLS.find(function (item) { return item.u === location.pathname; });
    var panel = document.querySelector('.page-main .wrap > .toolbox');
    if (tool && panel) {
      var parent = panel.parentElement;
      parent.classList.add('tk-has-toolbox');
      parent.dataset.cat = tool.c;
      var heading = parent.querySelector('h1.page');
      if (heading && heading.textContent.indexOf(' — ') > 0) {
        heading.textContent = heading.textContent.split(' — ')[0];
      }
      var intro = parent.querySelector('.lede');
      if (intro) intro.after(panel);
      parent.querySelectorAll('.toolbox .result:not([aria-live])').forEach(function (result) {
        result.setAttribute('aria-live', 'polite');
      });
    }
  }

  /* ============================================================
     Header search: accessible combobox with keyboard support
     ============================================================ */
  var q = document.getElementById('tk-q');
  var results = document.getElementById('tk-search-results');
  if (q && results) {
    var activeIndex = -1;
    var currentItems = [];
    var renderResults = function () {
      var term = (q.value || '').trim().toLowerCase();
      activeIndex = -1;
      q.removeAttribute('aria-activedescendant');
      if (!term) {
        results.hidden = true;
        results.innerHTML = '';
        q.setAttribute('aria-expanded', 'false');
        currentItems = [];
        return;
      }
      var words = term.split(/\s+/).filter(Boolean);
      var scored = [];
      TOOLS.forEach(function (t) {
        var hay = (t.t + ' ' + (CAT_LABELS[t.c] || '') + ' ' + t.d).toLowerCase();
        var title = t.t.toLowerCase();
        var score = 0;
        if (title.indexOf(term) === 0) score = 100;
        else if (title.indexOf(term) !== -1) score = 70;
        else if (words.every(function (w) { return hay.indexOf(w) !== -1; })) score = 45;
        else if (words.some(function (w) { return title.indexOf(w) !== -1; })) score = 20;
        if (score) scored.push({ t: t, s: score });
      });
      scored.sort(function (a, b) { return b.s - a.s; });
      currentItems = scored.slice(0, 8).map(function (x) { return x.t; });
      if (!currentItems.length) {
        results.innerHTML = '<div class="tk-hnone" role="status">No tools match &ldquo;' + escapeHtml(q.value.trim()) + '&rdquo;. Try &ldquo;pdf&rdquo;, &ldquo;age&rdquo; or &ldquo;image&rdquo;.</div>';
      } else {
        results.innerHTML = currentItems.map(function (t, i) {
          return '<a role="option" id="tk-opt-' + i + '" aria-selected="false" href="' + t.u + '"><span class="tk-hr-cat">' + escapeHtml(CAT_LABELS[t.c] || 'Tool') + '</span>' + escapeHtml(t.t) + '<span>' + escapeHtml(t.d) + '</span></a>';
        }).join('') + '<a class="tk-hall" href="/dashboard/?q=' + encodeURIComponent(q.value.trim()) + '">See all results in dashboard &rarr;</a>';
      }
      results.hidden = false;
      q.setAttribute('aria-expanded', 'true');
    };
    var setActive = function (i) {
      var links = results.querySelectorAll('a[role="option"]');
      if (!links.length) return;
      activeIndex = (i + links.length) % links.length;
      links.forEach(function (l, idx) {
        l.setAttribute('aria-selected', idx === activeIndex ? 'true' : 'false');
        if (idx === activeIndex) {
          q.setAttribute('aria-activedescendant', l.id);
          l.scrollIntoView({ block: 'nearest' });
        }
      });
    };
    q.addEventListener('input', renderResults);
    q.addEventListener('focus', function () { if (q.value.trim()) renderResults(); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (results.hidden) renderResults(); setActive(activeIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === 'Enter' && activeIndex >= 0) {
        var sel = results.querySelectorAll('a[role="option"]')[activeIndex];
        if (sel) { e.preventDefault(); sel.click(); }
      } else if (e.key === 'Escape') {
        results.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant');
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.tk-hsearch')) {
        results.hidden = true;
        q.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ============================================================
     Mobile navigation drawer: focus, Escape, backdrop, close btn
     ============================================================ */
  (function () {
    var burger = document.getElementById('tk-burger');
    var nav = document.getElementById('tk-main-nav');
    if (!burger || !nav) return;
    var backdrop = document.querySelector('.tk-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'tk-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
    }
    var mobile = window.matchMedia('(max-width: 760px)');
    function closeNav(refocus) {
      document.body.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
      nav.querySelectorAll('details[open]').forEach(function (item) { item.open = false; });
      if (refocus) burger.focus();
    }
    burger.addEventListener('click', function () {
      document.body.classList.add('nav-open');
      burger.setAttribute('aria-expanded', 'true');
      nav.querySelector('.tk-drawer-close').focus();
    });
    mobile.addEventListener('change', function () { closeNav(false); });
    backdrop.addEventListener('click', function () { closeNav(true); });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('.tk-drawer-close')) closeNav(true);
      if (event.target.closest('a')) closeNav(false);
    });
    document.addEventListener('keydown', function (event) {
      var open = document.body.classList.contains('nav-open');
      var dropdown = nav.querySelector('details[open]');
      if (event.key === 'Escape') {
        if (dropdown) {
          dropdown.open = false;
          dropdown.querySelector('summary').focus();
        } else if (open) closeNav(true);
      }
      if (open && event.key === 'Tab') {
        var first = nav.querySelector('.tk-drawer-close');
        var last = nav.lastElementChild;
        if ((event.shiftKey && document.activeElement === first) ||
            (!event.shiftKey && document.activeElement === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
    });
    nav.querySelector('.nav-drop').addEventListener('focusout', function (event) {
      if (!mobile.matches && event.relatedTarget && !this.contains(event.relatedTarget)) this.open = false;
    });
    nav.addEventListener('focusout', function (event) {
      if (!mobile.matches && event.relatedTarget && !nav.contains(event.relatedTarget)) closeNav(false);
    });
    document.querySelectorAll('header.site details.nav-drop').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) {
          document.querySelectorAll('header.site details.nav-drop[open]').forEach(function (o) { if (o !== d) o.open = false; });
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('header.site details.nav-drop')) {
        document.querySelectorAll('header.site details.nav-drop[open]').forEach(function (d) { d.open = false; });
      }
    });
  })();

  var guideSearch = document.getElementById('guide-search');
  if (guideSearch) {
    var guides = Array.from(document.querySelectorAll('.tk-blogcard'));
    function filterGuides() {
      var terms = guideSearch.value.toLowerCase().trim().split(/\s+/);
      var count = 0;
      guides.forEach(function (guide) {
        var text = guide.textContent.toLowerCase();
        guide.hidden = !terms.every(function (word) { return text.includes(word); });
        if (!guide.hidden) count++;
      });
      document.getElementById('guide-count').textContent = count
        ? count + (count === 1 ? ' guide' : ' guides')
        : 'No guides found. Try a shorter search or clear the search field.';
    }
    guideSearch.addEventListener('input', filterGuides);
    filterGuides();
  }

  // One source of truth for category, search and progressive disclosure.
  (function () {
    var grid = document.getElementById('tk-grid');
    var query = document.getElementById('tool-query');
    if (!grid || !query) return;
    var filters = document.getElementById('tk-filters');
    var tabs = Array.from(filters.querySelectorAll('[data-filter]'));
    var slugs = { calculators:'calc', converters:'text', images:'image', pdf:'pdf', files:'file', safety:'safety', youtube:'social', seo:'seo', jobs:'jobs' };
    var category = slugs[location.hash.slice(5)] || 'all';
    var directory = location.pathname === '/tools/';
    var expanded = directory;
    var empty = document.getElementById('tool-empty');
    var cards = Array.from(grid.querySelectorAll('.card')).map(function (card) {
      var cat = CAT_LABELS[card.dataset.cat];
      var label = document.createElement('span');
      label.className = 'tool-type';
      label.textContent = cat;
      card.querySelector('.ic').after(label);
      return { card: card, terms: card.innerText.toLowerCase() };
    });
    var select = document.createElement('select');
    select.className = 'directory-select';
    select.setAttribute('aria-label', 'Tool category');
    tabs.forEach(function (tab) {
      select.add(new Option(tab.textContent, tab.dataset.filter));
      tab.addEventListener('click', function () { choose(tab.dataset.filter); });
    });
    filters.before(select);
    var more = document.createElement('button');
    more.className = 'tk-showmore';
    more.type = 'button';
    more.setAttribute('aria-controls', 'tk-grid');
    grid.after(more);
    function choose(value) {
      category = value;
      expanded = directory;
      render();
    }
    function render() {
      var words = query.value.trim().toLowerCase().split(/\s+/);
      var limited = !words[0] && category === 'all' && !directory;
      var total = 0;
      var shown = 0;
      select.value = category;
      tabs.forEach(function (tab) {
        var active = tab.dataset.filter === category;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (item) {
        var match = (category === 'all' || item.card.dataset.cat === category)
          && words.every(function (word) { return item.terms.includes(word); });
        if (match) total++;
        var visible = match && (!limited || expanded || total <= 12);
        item.card.hidden = !visible;
        if (visible) shown++;
      });
      document.getElementById('directory-title').textContent = words[0] ? 'Search results'
        : limited && !expanded ? 'Featured tools' : CAT_LABELS[category] || 'All tools';
      document.getElementById('tool-count').textContent = (shown < total ? shown + ' of ' : '') + total + (total === 1 ? ' tool' : ' tools');
      empty.hidden = total !== 0;
      more.hidden = !limited || total <= 12;
      more.setAttribute('aria-expanded', String(expanded));
      more.textContent = expanded ? 'Show fewer tools' : 'Show all ' + total + ' tools';
    }
    query.addEventListener('input', render);
    select.addEventListener('change', function () { choose(select.value); });
    empty.querySelector('button').addEventListener('click', function () {
      query.value = '';
      choose('all');
      query.focus();
    });
    more.addEventListener('click', function () {
      expanded = !expanded;
      render();
      cards[expanded ? 12 : 0].card.focus();
    });
    render();
  })();

  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    if (!a.rel || a.rel.indexOf('noopener') === -1) a.rel = 'noopener noreferrer';
  });
})();
