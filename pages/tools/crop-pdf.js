import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Crop PDF</div>\n<h1 class=\"page\">Crop PDF Online — Trim Margins on Every Page</h1>\n<p class=\"lede\">Crop PDF online and trim the margins off every page — or just the edges you choose — in seconds. Free, with no sign-up and no uploads.</p>\n<p><b>Quick answer:</b> Crop PDF Online Free — Trim PDF Margins — Crop PDF online free — trim the margins of every page by the amount you choose. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>Pair it with the free <a href=\"/tools/rotate-pdf/\">Rotate PDF</a> or the <a href=\"/tools/page-numbers/\">Add Page Numbers</a>. For the full method, read our guide <a href=\"/blog/how-to-crop-pdf/\">How to Crop PDF Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"cr-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"cr-file\" accept=\"application/pdf,.pdf\">\n<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:0 1rem\">\n<div><label for=\"cr-top\">Top margin (points)</label>\n<input type=\"number\" id=\"cr-top\" value=\"36\" min=\"0\" max=\"500\"></div>\n<div><label for=\"cr-right\">Right margin (points)</label>\n<input type=\"number\" id=\"cr-right\" value=\"36\" min=\"0\" max=\"500\"></div>\n<div><label for=\"cr-bottom\">Bottom margin (points)</label>\n<input type=\"number\" id=\"cr-bottom\" value=\"36\" min=\"0\" max=\"500\"></div>\n<div><label for=\"cr-left\">Left margin (points)</label>\n<input type=\"number\" id=\"cr-left\" value=\"36\" min=\"0\" max=\"500\"></div>\n</div>\n<p style=\"color:#64748b;font-size:0.9rem;margin:0.5rem 0 0\">72 points = 1 inch, so 36 points trims half an inch. The same margins apply to all pages.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Crop PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Crop PDF Online</h2>\n<p>Choose a document, set how many points to trim from the top, right, bottom and left edges (72 points is one inch, so 36 points trims half an inch), and press Crop PDF. Every page is cropped by the same margins. Nothing is uploaded to any server, so private documents stay private. Cropping hides the trimmed edges — it does not delete the content underneath, so the file size barely changes. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Crop PDF Online — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I crop a PDF online?</h3><p>Choose a document, set the margins to trim from each edge in points, and press Crop PDF. Every page is cropped by the same margins and the cropped PDF downloads.</p></div>\n<div class=\"faq\"><h3>What units are the margins in?</h3><p>Points — 72 points equal one inch, so 36 points trims half an inch from that edge. Leave an edge at 0 to keep it unchanged.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The cropping happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/rotate-pdf/\">Rotate PDF</a><a href=\"/tools/page-numbers/\">Add Page Numbers</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-crop-pdf/\">How to Crop a PDF</a></div>\n</section>\n<section class=\"block\"><h2>Step-by-Step Guide</h2><p>New to cropping? Read <a href=\"/blog/how-to-crop-pdf/\">how to crop PDF online free</a> for margins, borders and page choices explained, or the <a href=\"/blog/pdf-tools-guide-urdu/\">PDF tools guide in Urdu</a>.</p></section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    const loadScript = (src) => new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.appendChild(s);
      added.push(s);
    });
    SCRIPTS.forEach((item) => { if (item.src) loadScript(item.src); });
    const $ = (id) => document.getElementById(id);
    const show = (el) => { if (el) el.classList.add('show'); };
    const fmtSize = (b) => b > 1048576 ? (b / 1048576).toFixed(2) + ' MB' : (b / 1024).toFixed(1) + ' KB';
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const dlLink = (blob, name, label) => {
      const url = URL.createObjectURL(blob);
      return '<a href="' + url + '" download="' + name + '">' + label + '</a>';
    };
    const outEl = $('tk-out');
    const needLib = () => {
      if (!window.PDFLib) { outEl.innerHTML = 'The PDF engine is still loading — please wait a few seconds and try again.'; show(outEl); return false; }
      return true;
    };
    const noFile = () => { outEl.innerHTML = 'Please choose a PDF file first.'; show(outEl); };
    const loadPdf = async (file) => {
      try { return await PDFLib.PDFDocument.load(await file.arrayBuffer()); }
      catch (e) { outEl.innerHTML = 'Could not read <b>' + esc(file.name) + '</b> — it may be password-protected or damaged.'; show(outEl); return null; }
    };
    $('tk-process').addEventListener('click', async () => {
      const f = $('cr-file').files[0];
      if (!f) { noFile(); return; }
      if (!needLib()) return;
      const top = parseFloat($('cr-top').value) || 0;
      const right = parseFloat($('cr-right').value) || 0;
      const bottom = parseFloat($('cr-bottom').value) || 0;
      const left = parseFloat($('cr-left').value) || 0;
      outEl.innerHTML = 'Cropping your PDF…'; show(outEl);
      const src = await loadPdf(f);
      if (!src) return;
      try {
        let bad = false;
        src.getPages().forEach((page) => {
          const box = page.getCropBox();
          const w = box.width - left - right;
          const h = box.height - top - bottom;
          if (w <= 0 || h <= 0) { bad = true; return; }
          const x = box.x + left, y = box.y + bottom;
          page.setCropBox(x, y, w, h);
          page.setMediaBox(x, y, w, h);
        });
        if (bad) { outEl.innerHTML = 'Those margins are too large — they would leave a page with no width or height. Try smaller values.'; show(outEl); return; }
        const bytes = await src.save();
        const base = f.name.replace(/\.pdf$/i, '');
        outEl.innerHTML = '<b>Done!</b> Trimmed <b>' + top + 'pt</b> top, <b>' + right + 'pt</b> right, <b>' + bottom + 'pt</b> bottom and <b>' + left + 'pt</b> left from all <b>' + src.getPageCount() + '</b> pages.<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-cropped.pdf', 'Download cropped PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the crop failed. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Crop PDF Online Free — Trim PDF Margins | GetToolKaro</title>
        <meta name="description" content={"Crop PDF online free — trim the margins of every page by the amount you choose. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"crop pdf online, crop pdf pages, trim pdf margins, pdf cropper, cut pdf edges"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/crop-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Crop PDF Online Free — Trim PDF Margins"} />
        <meta property="og:description" content={"Crop PDF online free — trim the margins of every page by the amount you choose. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/crop-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Crop PDF Online Free — Trim PDF Margins — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Crop PDF Online Free — Trim PDF Margins"} />
        <meta name="twitter:description" content={"Crop PDF online free — trim the margins of every page by the amount you choose. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Crop PDF", "url": "https://gettoolskaro.com/tools/crop-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Crop PDF online free — trim the margins of every page by the amount you choose. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I crop a PDF online?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, set the margins to trim from each edge in points, and press Crop PDF. Every page is cropped by the same margins and the cropped PDF downloads."}}, {"@type": "Question", "name": "What units are the margins in?", "acceptedAnswer": {"@type": "Answer", "text": "Points — 72 points equal one inch, so 36 points trims half an inch from that edge. Leave an edge at 0 to keep it unchanged."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The cropping happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Crop PDF", "item": "https://gettoolskaro.com/tools/crop-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/crop-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
