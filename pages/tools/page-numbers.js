import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Add Page Numbers</div>\n<h1 class=\"page\">Add Page Numbers to PDF — Number Every Page</h1>\n<p class=\"lede\">Add page numbers to PDF files in seconds — stamp “Page 1 of 10” style numbers on every page, exactly where you want them. Free, with no uploads.</p>\n<p><b>Quick answer:</b> Add Page Numbers to PDF Online Free — Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/watermark-pdf/\">Watermark PDF</a> and <a href=\"/tools/pdf-merger/\">Merge PDF</a> help with the rest — see our guide <a href=\"/blog/how-to-add-page-numbers-to-pdf/\">How to Add Page Numbers to PDF</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"pn-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pn-file\" accept=\"application/pdf,.pdf\">\n<label for=\"pn-pos\">Where should the page numbers appear?</label>\n<select id=\"pn-pos\"><option value=\"bottom-center\" selected>Bottom centre</option><option value=\"bottom-right\">Bottom right</option><option value=\"bottom-left\">Bottom left</option><option value=\"top-center\">Top centre</option><option value=\"top-right\">Top right</option><option value=\"top-left\">Top left</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Page Numbers</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Add Page Numbers to PDF Files</h2>\n<p>Choose a document, pick where the numbers go — top or bottom, left, centre or right — and press Add Page Numbers. Every page is stamped “Page N of M”, so readers always know where they are. The numbers are drawn in a small grey font that stays clear of your content. Nothing is uploaded to any server, so private documents stay private. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Add Page Numbers to PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I add page numbers to a PDF?</h3><p>Choose a document, pick the position for the numbers, and press Add Page Numbers. Every page is stamped “Page N of M” and the numbered PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I choose where the numbers appear?</h3><p>Yes — top or bottom, and left, centre or right. Bottom centre is the usual choice for reports and e-books.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The numbering happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/watermark-pdf/\">Watermark PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/blog/how-to-add-page-numbers-to-pdf/\">How to Add Page Numbers to a PDF</a></div>\n</section>\n</div>";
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
      const f = $('pn-file').files[0];
      if (!f) { noFile(); return; }
      if (!needLib()) return;
      const pos = $('pn-pos').value;
      outEl.innerHTML = 'Adding page numbers…'; show(outEl);
      const src = await loadPdf(f);
      if (!src) return;
      try {
        const font = await src.embedFont(PDFLib.StandardFonts.Helvetica);
        const total = src.getPageCount();
        src.getPages().forEach((page, i) => {
          const text = 'Page ' + (i + 1) + ' of ' + total;
          const size = 11;
          const w = font.widthOfTextAtSize(text, size);
          const dims = page.getSize();
          let x = (dims.width - w) / 2, y = 30;
          if (pos.indexOf('top') === 0) y = dims.height - 30;
          if (pos.indexOf('right') !== -1) x = dims.width - w - 36;
          if (pos.indexOf('left') !== -1) x = 36;
          page.drawText(text, { x: x, y: y, size: size, font: font, color: PDFLib.rgb(0.35, 0.35, 0.35) });
        });
        const bytes = await src.save();
        const base = f.name.replace(/\.pdf$/i, '');
        outEl.innerHTML = '<b>Done!</b> Page numbers added to all <b>' + total + '</b> pages (“Page 1 of ' + total + '” style).<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-numbered.pdf', 'Download numbered PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the page numbers could not be added. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Add Page Numbers to PDF Online Free | GetToolKaro</title>
        <meta name="description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"add page numbers to pdf, number pdf pages, pdf page numbering, insert page numbers pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/page-numbers/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Add Page Numbers to PDF Online Free"} />
        <meta property="og:description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/page-numbers/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Add Page Numbers to PDF Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Add Page Numbers to PDF Online Free"} />
        <meta name="twitter:description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Add Page Numbers", "url": "https://gettoolskaro.com/tools/page-numbers/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I add page numbers to a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, pick the position for the numbers, and press Add Page Numbers. Every page is stamped “Page N of M” and the numbered PDF downloads."}}, {"@type": "Question", "name": "Can I choose where the numbers appear?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — top or bottom, and left, centre or right. Bottom centre is the usual choice for reports and e-books."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The numbering happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Add Page Numbers", "item": "https://gettoolskaro.com/tools/page-numbers/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/page-numbers/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
