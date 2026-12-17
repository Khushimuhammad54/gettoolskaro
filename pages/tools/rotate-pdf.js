import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Rotate PDF</div>\n<h1 class=\"page\">Rotate PDF Online Free — Turn Pages in Seconds</h1>\n<p class=\"lede\">Rotate PDF online free and turn sideways or upside-down pages the right way up in seconds — no sign-up, no uploads. Your document never leaves your browser.</p>\n<p><b>Quick answer:</b> Rotate PDF Online Free — Turn PDF Pages — Rotate PDF online free — turn all pages of your document 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/organize-pdf/\">Organize PDF</a> and <a href=\"/tools/crop-pdf/\">Crop PDF</a> help with the rest — see our guide <a href=\"/blog/how-to-rotate-pdf/\">How to Rotate PDF Online Free</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"rt-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rt-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rt-angle\">Rotation angle</label>\n<select id=\"rt-angle\"><option value=\"90\" selected>90° clockwise (quarter turn)</option><option value=\"180\">180° (upside down)</option><option value=\"270\">270° clockwise (three-quarter turn)</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Rotate PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Rotate PDF Online Free</h2>\n<p>Choose a document, pick 90°, 180° or 270°, and press Rotate PDF. Every page turns by the chosen angle — clockwise — and the rotated PDF downloads. Nothing is uploaded to any server, so private documents stay private. This tool rotates all pages by the same angle; to rotate pages differently, split the document first, rotate the parts, then merge them back. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Rotate PDF Online Free — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I rotate a PDF online?</h3><p>Choose a document, pick the angle — 90°, 180° or 270° — and press Rotate PDF. Every page turns clockwise by that angle and the rotated PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I rotate only some pages?</h3><p>This tool rotates every page by the same angle. To rotate pages differently, split the document first, rotate each part, then merge the parts back into one PDF.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The rotation happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/crop-pdf/\">Crop PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-rotate-pdf/\">How to Rotate a PDF</a></div>\n</section>\n</div>";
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
      const f = $('rt-file').files[0];
      if (!f) { noFile(); return; }
      if (!needLib()) return;
      const angle = parseInt($('rt-angle').value, 10) || 90;
      outEl.innerHTML = 'Rotating your PDF…'; show(outEl);
      const src = await loadPdf(f);
      if (!src) return;
      try {
        src.getPages().forEach((p) => {
          const cur = p.getRotation().angle;
          p.setRotation(PDFLib.degrees((cur + angle) % 360));
        });
        const bytes = await src.save();
        const base = f.name.replace(/\.pdf$/i, '');
        outEl.innerHTML = '<b>Done!</b> All <b>' + src.getPageCount() + '</b> pages rotated by <b>' + angle + '°</b> clockwise.<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-rotated.pdf', 'Download rotated PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the rotation failed. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Rotate PDF Online Free — Turn PDF Pages | GetToolKaro</title>
        <meta name="description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"rotate pdf online free, rotate pdf pages, turn pdf sideways, rotate pdf 90 degrees, flip pdf pages"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/rotate-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Rotate PDF Online Free — Turn PDF Pages"} />
        <meta property="og:description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/rotate-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Rotate PDF Online Free — Turn PDF Pages — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Rotate PDF Online Free — Turn PDF Pages"} />
        <meta name="twitter:description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Rotate PDF", "url": "https://gettoolskaro.com/tools/rotate-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I rotate a PDF online?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, pick the angle — 90°, 180° or 270° — and press Rotate PDF. Every page turns clockwise by that angle and the rotated PDF downloads."}}, {"@type": "Question", "name": "Can I rotate only some pages?", "acceptedAnswer": {"@type": "Answer", "text": "This tool rotates every page by the same angle. To rotate pages differently, split the PDF first, rotate each part, then merge the parts back into one PDF."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The rotation happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Rotate PDF", "item": "https://gettoolskaro.com/tools/rotate-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/rotate-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
