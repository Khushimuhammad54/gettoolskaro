import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Remove Pages</div>\n<h1 class=\"page\">How to Remove Pages from a PDF Free</h1>\n<p class=\"lede\">Remove pages from PDF files in seconds — delete blank, wrong or unwanted pages and download a clean PDF. Free, with no sign-up and no uploads.</p>\n<p><b>Quick answer:</b> Remove Pages from PDF Online Free — How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/organize-pdf/\">Organize PDF</a> or the <a href=\"/tools/pdf-splitter/\">Split PDF</a>, and read our guide <a href=\"/blog/how-to-remove-pages-from-pdf/\">How to Remove Pages From PDF</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"rp-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rp-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rp-pages\">Pages to remove (for example 1, or 2, 4-6)</label>\n<input type=\"text\" id=\"rp-pages\" value=\"1\">\n<div id=\"rp-list\"></div>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Remove Pages</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Remove Pages from PDF Files</h2>\n<p>Choose a document, then type the pages to remove — a single page like 3, several like 2, 5, 8, or a range like 4-7 — or tick pages in the list that appears. Press Remove Pages and download the cleaned PDF. At least one page must remain in the document. Nothing is uploaded to any server, so private documents stay private. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<section class=\"block\">\n<h2>How to Remove Lines from a PDF Free</h2>\n<p>Want to remove lines from a PDF, not whole pages? This tool deletes full pages. For a line of text on a page, cover it with the <a href=\"/tools/redact-pdf/\">redact PDF tool</a>. It blacks out names, numbers and text lines. To add new text over a page, use <a href=\"/tools/edit-pdf/\">edit PDF online</a>.</p>\n<p>If the whole page is wrong, delete that page here. Then download the clean file in seconds.</p>\n</section>\n<h2>Remove Pages from PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I remove pages from a PDF?</h3><p>Choose a document, type the page numbers to remove — for example 2, or 3-5 — or tick pages in the list that appears, then press Remove Pages.</p></div>\n<div class=\"faq\"><h3>Can I remove several pages at once?</h3><p>Yes — list them separated by commas, like 2, 5, 8, or use a range like 4-7. You can also combine the text box with the tick boxes.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The removal happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/crop-pdf/\">Crop PDF</a><a href=\"/blog/how-to-remove-pages-from-pdf/\">How to Remove Pages from a PDF</a></div>\n</section>\n</div>";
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
    let rpTotal = 0;
    let rpDoc = null;
    const rpList = $('rp-list');
    $('rp-file').addEventListener('change', async () => {
      const f = $('rp-file').files[0];
      if (!f) return;
      if (!needLib()) return;
      const doc = await loadPdf(f);
      if (!doc) return;
      rpDoc = doc; rpTotal = doc.getPageCount();
      rpList.innerHTML = '<p style="margin:0.5rem 0 0.25rem"><b>Tick pages to remove:</b></p>' + Array.from({ length: rpTotal }, (_, i) => '<label style="display:inline-block;margin:0.2rem 0.75rem 0.2rem 0;font-weight:400"><input type="checkbox" class="rp-check" value="' + (i + 1) + '" style="width:auto"> Page ' + (i + 1) + '</label>').join('');
      outEl.innerHTML = 'Loaded <b>' + esc(f.name) + '</b> — ' + rpTotal + ' pages. The pages box already has “1” filled in, or tick pages below, then press Remove Pages.'; show(outEl);
    });
    $('tk-process').addEventListener('click', async () => {
      const f = $('rp-file').files[0];
      if (!f || !rpDoc) { noFile(); return; }
      if (!needLib()) return;
      const remove = new Set();
      const raw = ($('rp-pages').value || '').split(',');
      raw.forEach((tok) => {
        const t = tok.trim();
        if (!t) return;
        const m = t.match(/^(\d+)\s*-\s*(\d+)$/);
        if (m) { const a = parseInt(m[1], 10), b = parseInt(m[2], 10); for (let n = Math.min(a, b); n <= Math.max(a, b); n++) remove.add(n); }
        else { const n = parseInt(t, 10); if (!isNaN(n)) remove.add(n); }
      });
      document.querySelectorAll('.rp-check:checked').forEach((c) => remove.add(parseInt(c.value, 10)));
      const valid = [...remove].filter((n) => n >= 1 && n <= rpTotal).sort((a, b) => a - b);
      if (!valid.length) { outEl.innerHTML = 'Select pages to remove — type page numbers (for example “1” or “2, 4-6”) or tick pages in the list above.'; show(outEl); return; }
      if (valid.length >= rpTotal) { outEl.innerHTML = 'You cannot remove every page — leave at least one page in the PDF.'; show(outEl); return; }
      outEl.innerHTML = 'Removing ' + valid.length + ' page(s)…'; show(outEl);
      try {
        const out = await PDFLib.PDFDocument.create();
        const keep = [];
        for (let i = 0; i < rpTotal; i++) if (!remove.has(i + 1)) keep.push(i);
        const copied = await out.copyPages(rpDoc, keep);
        copied.forEach((p) => out.addPage(p));
        const bytes = await out.save();
        const base = f.name.replace(/\.pdf$/i, '');
        outEl.innerHTML = '<b>Done!</b> Removed page(s) <b>' + valid.join(', ') + '</b> — ' + keep.length + ' page(s) left.<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-pages-removed.pdf', 'Download PDF without those pages');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the PDF could not be built. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>How to Remove Pages from PDF Free | GetToolKaro</title>
        <meta name="description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta name="keywords" content={"remove pages from pdf, delete pdf pages, remove pdf pages online, delete pages from pdf free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/remove-pages/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Remove Pages from PDF Online Free"} />
        <meta property="og:description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/remove-pages/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Remove Pages from PDF Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Remove Pages from PDF Online Free"} />
        <meta name="twitter:description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Remove Pages", "url": "https://gettoolskaro.com/tools/remove-pages/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I remove pages from a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, type the page numbers to remove — for example 2, or 3-5 — or tick pages in the list that appears, then press Remove Pages."}}, {"@type": "Question", "name": "Can I remove several pages at once?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — list them separated by commas, like 2, 5, 8, or use a range like 4-7. You can also combine the text box with the tick boxes."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The removal happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Remove Pages", "item": "https://gettoolskaro.com/tools/remove-pages/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/remove-pages/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
