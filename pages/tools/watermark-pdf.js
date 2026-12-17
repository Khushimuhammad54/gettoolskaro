import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Watermark PDF</div>\n<h1 class=\"page\">Add Watermark to PDF — Stamp Text on Every Page</h1>\n<p class=\"lede\">Add watermark to PDF files in seconds — stamp your name, brand or “Confidential” across every page, with the opacity you choose. Free, with no uploads.</p>\n<p><b>Quick answer:</b> Add Watermark to PDF Online Free — Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/page-numbers/\">Add Page Numbers</a> and the <a href=\"/tools/sign-pdf/\">Sign PDF</a> — and our guide <a href=\"/blog/how-to-add-watermark-to-pdf/\">How to Add Watermark to PDF Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"wm-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"wm-file\" accept=\"application/pdf,.pdf\">\n<label for=\"wm-text\">Watermark text</label>\n<input type=\"text\" id=\"wm-text\" value=\"GetToolKaro\">\n<label for=\"wm-opacity\">Opacity</label>\n<select id=\"wm-opacity\"><option value=\"0.2\">Light (20%)</option><option value=\"0.3\" selected>Medium (30%)</option><option value=\"0.5\">Strong (50%)</option></select>\n<label for=\"wm-pos\">Position</label>\n<select id=\"wm-pos\"><option value=\"center\" selected>Centre of the page</option><option value=\"diagonal\">Diagonal across the page</option><option value=\"top-left\">Top left</option><option value=\"top-right\">Top right</option><option value=\"bottom-left\">Bottom left</option><option value=\"bottom-right\">Bottom right</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Watermark</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Add Watermark to PDF Files</h2>\n<p>Choose a document, type your watermark text (your name, brand or “Confidential”), pick the opacity and position, and press Add Watermark. The text is stamped on every page in a large grey font. Nothing is uploaded to any server, so private documents stay private. A watermark makes a document easy to identify, but it does not stop a determined person removing it. It is a visible mark, not encryption. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Add Watermark to PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I add a watermark to a PDF?</h3><p>Choose a document, type your watermark text, pick the opacity and position, and press Add Watermark. The text is stamped on every page and the watermarked PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I change the watermark opacity?</h3><p>Yes — choose Light (20%), Medium (30%) or Strong (50%). A lighter watermark stays readable over text; a stronger one stands out more.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The watermarking happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/page-numbers/\">Add Page Numbers</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-add-watermark-to-pdf/\">How to Add a Watermark to a PDF</a></div>\n</section>\n</div>";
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
      const f = $('wm-file').files[0];
      if (!f) { noFile(); return; }
      if (!needLib()) return;
      const text = ($('wm-text').value || 'GetToolKaro').trim() || 'GetToolKaro';
      const opacity = parseFloat($('wm-opacity').value) || 0.3;
      const pos = $('wm-pos').value;
      outEl.innerHTML = 'Adding your watermark…'; show(outEl);
      const src = await loadPdf(f);
      if (!src) return;
      try {
        const font = await src.embedFont(PDFLib.StandardFonts.HelveticaBold);
        src.getPages().forEach((page) => {
          const dims = page.getSize();
          let size = 48;
          let w = font.widthOfTextAtSize(text, size);
          const maxW = dims.width * 0.8;
          if (w > maxW) { size = size * maxW / w; w = font.widthOfTextAtSize(text, size); }
          let x = (dims.width - w) / 2, y = (dims.height - size) / 2, rotate = PDFLib.degrees(0);
          if (pos === 'top-left') { x = 36; y = dims.height - 80; }
          if (pos === 'top-right') { x = dims.width - w - 36; y = dims.height - 80; }
          if (pos === 'bottom-left') { x = 36; y = 40; }
          if (pos === 'bottom-right') { x = dims.width - w - 36; y = 40; }
          if (pos === 'diagonal') { rotate = PDFLib.degrees(-45); }
          page.drawText(text, { x: x, y: y, size: size, font: font, color: PDFLib.rgb(0.55, 0.55, 0.55), opacity: opacity, rotate: rotate });
        });
        const bytes = await src.save();
        const base = f.name.replace(/\.pdf$/i, '');
        outEl.innerHTML = '<b>Done!</b> Watermark “' + esc(text) + '” added to all <b>' + src.getPageCount() + '</b> pages.<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-watermarked.pdf', 'Download watermarked PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the watermark could not be added. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Add Watermark to PDF Online Free | GetToolKaro</title>
        <meta name="description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta name="keywords" content={"add watermark to pdf, watermark pdf online, stamp pdf, pdf watermark free, confidential watermark pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/watermark-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Add Watermark to PDF Online Free"} />
        <meta property="og:description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/watermark-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Add Watermark to PDF Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Add Watermark to PDF Online Free"} />
        <meta name="twitter:description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Watermark PDF", "url": "https://gettoolskaro.com/tools/watermark-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I add a watermark to a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, type your watermark text, pick the opacity and position, and press Add Watermark. The text is stamped on every page and the watermarked PDF downloads."}}, {"@type": "Question", "name": "Can I change the watermark opacity?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — choose Light (20%), Medium (30%) or Strong (50%). A lighter watermark stays readable over text; a stronger one stands out more."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The watermarking happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Watermark PDF", "item": "https://gettoolskaro.com/tools/watermark-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/watermark-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
