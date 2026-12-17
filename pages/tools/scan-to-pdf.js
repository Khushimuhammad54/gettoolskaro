import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Scan to PDF</div>\n<h1 class=\"page\">Scan to PDF — Photos &amp; Camera to PDF</h1>\n<p class=\"lede\">Scan to PDF with your phone or computer — snap pages with your camera or pick photos, and GetToolKaro turns each image into a page of one tidy PDF.</p>\n<p><b>Quick answer:</b> Scan to PDF — Turn Photos into PDF Free — Scan to PDF free online: turn phone photos or camera scans into one document, one page per image. No app, no sign-up — your images never leave your device. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/image-to-pdf/\">Image to PDF</a> and the <a href=\"/tools/ocr-pdf/\">OCR PDF</a> — and our guide <a href=\"/blog/how-to-scan-to-pdf/\">How to Scan to PDF Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"sp-file\">Choose photos (one per page)</label>\n<input type=\"file\" id=\"sp-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\" multiple>\n<label for=\"sp-camera\">Or take a photo with your camera</label>\n<input type=\"file\" id=\"sp-camera\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\" capture=\"environment\">\n<button class=\"btn alt\" id=\"sp-add\" type=\"button\">Add another page</button>\n<div id=\"sp-list\" style=\"margin-top:10px\">No pages yet — add photos or take a scan.</div>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Create PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Scan to PDF</h2>\n<p>Pick photos from your device, or tap the camera field on your phone to snap a page. Each image becomes one page of the document, in the order you added them — use Add another page to keep going. Press Create PDF and the finished document downloads instantly, with every image fitted neatly onto an A4 page. No app to install, no account, and your images never leave your device.</p>\n</section>\n<section class=\"block\">\n<h2>Scan to PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>Do I need to install an app to scan to PDF?</h3><p>No. This tool works in your phone or computer browser — pick photos or use your camera. And the document is built on the spot.</p></div>\n<div class=\"faq\"><h3>Which images can I turn into a PDF?</h3><p>JPG, PNG, WebP and most other formats your browser can display. Each image becomes one full page, scaled to fit an A4 page while keeping its shape.</p></div>\n<div class=\"faq\"><h3>Are my scans uploaded anywhere?</h3><p>No. The PDF is assembled entirely in your browser on your own device. Your photos never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/ocr-pdf/\">OCR PDF</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/blog/how-to-scan-to-pdf/\">How to Scan to PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    let cancelled = false;
    const loadOne = (src) => new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.body.appendChild(s);
      added.push(s);
    });
    const libsReady = Promise.all(SCRIPTS.map((i) => loadOne(i.src)));
    libsReady.catch(() => {
      const o = document.getElementById('tk-out');
      if (o) { o.innerHTML = 'Could not load the PDF tools — check your internet connection and refresh the page.'; o.classList.add('show'); }
    });
    wire(libsReady);
    function wire(libsReady) {
      const $ = (id) => document.getElementById(id);
      const out = $('tk-out');
      const btn = $('tk-process');
      if (!btn || btn.dataset.wired) return;
      btn.dataset.wired = '1';
      let pages = [];
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      const refreshList = () => {
        const box = $('sp-list');
        if (!pages.length) {
          box.innerHTML = 'No pages yet — add photos or take a scan.';
          return;
        }
        box.innerHTML = '<b>' + pages.length + ' page' + (pages.length > 1 ? 's' : '') + ' ready:</b><ol style="margin:6px 0 0 18px">' +
          pages.map((f, i) => '<li>' + esc(f.name) + ' <a href="#" data-i="' + i + '">remove</a></li>').join('') + '</ol>';
        box.querySelectorAll('a[data-i]').forEach((a) => {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            pages.splice(parseInt(a.dataset.i, 10), 1);
            refreshList();
          });
        });
      };
      const addFiles = (list) => {
        const imgs = [...list].filter((f) => f.type && f.type.indexOf('image/') === 0);
        if (!imgs.length) return;
        pages = pages.concat(imgs);
        refreshList();
      };
      $('sp-file').addEventListener('change', () => {
        addFiles($('sp-file').files);
        $('sp-file').value = '';
      });
      $('sp-camera').addEventListener('change', () => {
        addFiles($('sp-camera').files);
        $('sp-camera').value = '';
      });
      $('sp-add').addEventListener('click', () => { $('sp-file').click(); });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pages.length) { say('Add at least one photo or camera scan first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Building your PDF from ' + pages.length + ' image' + (pages.length > 1 ? 's' : '') + '…');
        try {
          const doc = await window.PDFLib.PDFDocument.create();
          for (const file of pages) {
            const dataUrl = await new Promise((resolve, reject) => {
              const url = URL.createObjectURL(file);
              const img = new Image();
              img.onload = () => {
                const c = document.createElement('canvas');
                c.width = img.naturalWidth;
                c.height = img.naturalHeight;
                c.getContext('2d').drawImage(img, 0, 0);
                URL.revokeObjectURL(url);
                resolve(c.toDataURL('image/jpeg', 0.92));
              };
              img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
              img.src = url;
            });
            const jpg = await doc.embedJpg(dataUrl);
            const page = doc.addPage([595.28, 841.89]);
            const m = 36;
            const availW = page.getWidth() - m * 2;
            const availH = page.getHeight() - m * 2;
            const scale = Math.min(availW / jpg.width, availH / jpg.height);
            const w = jpg.width * scale;
            const h = jpg.height * scale;
            page.drawImage(jpg, {
              x: (page.getWidth() - w) / 2,
              y: (page.getHeight() - h) / 2,
              width: w, height: h
            });
          }
          const bytes = await doc.save();
          offerDownload(bytes, 'scanned.pdf', 'Done! ' + pages.length + ' image' + (pages.length > 1 ? 's' : '') + ' combined into one PDF.');
        } catch (e) {
          say('Sorry — the PDF could not be built. Try fewer or smaller images.');
        }
      });
    }
    return () => {
      cancelled = true;
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach((s) => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Scan to PDF — Turn Photos into PDF Free | GetToolKaro</title>
        <meta name="description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta name="keywords" content={"scan to pdf, photo to pdf, camera to pdf, scan document to pdf, scan to pdf online free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/scan-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Scan to PDF — Turn Photos into PDF Free"} />
        <meta property="og:description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/scan-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Scan to PDF — Turn Photos into PDF Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Scan to PDF — Turn Photos into PDF Free"} />
        <meta name="twitter:description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Scan to PDF\", \"url\": \"https://gettoolskaro.com/tools/scan-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Do I need to install an app to scan to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. This tool works in your phone or computer browser — pick photos or use your camera, and the PDF is built on the spot.\"}}, {\"@type\": \"Question\", \"name\": \"Which images can I turn into a PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"JPG, PNG, WebP and most other formats your browser can display. Each image becomes one full page, scaled to fit an A4 page while keeping its shape.\"}}, {\"@type\": \"Question\", \"name\": \"Are my scans uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The PDF is assembled entirely in your browser on your own device. Your photos never leave your phone or computer.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Scan to PDF\",\"item\":\"https://gettoolskaro.com/tools/scan-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
