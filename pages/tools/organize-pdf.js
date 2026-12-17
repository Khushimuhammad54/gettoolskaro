import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Organize PDF</div>\n<h1 class=\"page\">Organize PDF — Reorder, Delete and Add Pages</h1>\n<p class=\"lede\">Organize PDF online — reorder, delete and add pages the way you want, then download one tidy PDF. Free, with no sign-up and no uploads.</p>\n<p><b>Quick answer:</b> Organize PDF Online — Reorder and Sort Pages — Organize PDF free online — reorder, delete and add pages to your document in seconds. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>Pair it with the free <a href=\"/tools/remove-pages/\">Remove Pages</a> or the <a href=\"/tools/rotate-pdf/\">Rotate PDF</a>. For the full method, read our guide <a href=\"/blog/how-to-organize-pdf-pages/\">How to Organize PDF Pages Online</a>.</p>\n<div class=\"toolbox\">\n<label for=\"og-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"og-file\" accept=\"application/pdf,.pdf\">\n<div id=\"og-list\"></div>\n<label for=\"og-add\">Add pages from another PDF (optional)</label>\n<input type=\"file\" id=\"og-add\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Organize PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Organize PDF Pages</h2>\n<p>Choose a document and its pages appear as a list. Use Up, Down and Delete to arrange them, and the second file picker to add pages from another PDF, then press Organize PDF to download the result in your new order. Nothing is uploaded to any server, so private documents stay private. Very large documents depend on your device memory. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Organize PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I organize PDF pages?</h3><p>Choose a document and its pages appear as a list. Move pages up or down, delete the ones you do not need, then press Organize PDF to download the pages in your new order.</p></div>\n<div class=\"faq\"><h3>Can I add pages from another PDF?</h3><p>Yes — use the second file picker to add pages from another PDF. Its pages are added to the end of the list. And you can move them anywhere before downloading.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The organizing happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/remove-pages/\">Remove Pages from PDF</a><a href=\"/tools/rotate-pdf/\">Rotate PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-organize-pdf-pages/\">How to Organize PDF Pages</a></div>\n</section>\n</div>";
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
    let ogSources = [];
    let ogOrder = [];
    const ogList = $('og-list');
    const renderOg = () => {
      if (!ogOrder.length) { ogList.innerHTML = '<p style="color:#64748b">No PDF loaded yet — choose a PDF file above and its pages will appear here.</p>'; return; }
      ogList.innerHTML = ogOrder.map((it, i) => {
        const src = ogSources[it.s];
        return '<div style="display:flex;align-items:center;gap:0.5rem;padding:0.4rem 0;border-top:1px solid #e2e8f0"><b style="min-width:4.5rem">Page ' + (it.p + 1) + '</b><span style="flex:1;color:#475569">' + esc(src.name) + '</span>' +
          '<button type="button" class="btn ghost" data-act="up" data-i="' + i + '" style="padding:0.25rem 0.6rem;margin:0;font-size:0.85rem">Up</button>' +
          '<button type="button" class="btn ghost" data-act="down" data-i="' + i + '" style="padding:0.25rem 0.6rem;margin:0;font-size:0.85rem">Down</button>' +
          '<button type="button" class="btn ghost" data-act="del" data-i="' + i + '" style="padding:0.25rem 0.6rem;margin:0;font-size:0.85rem">Delete</button></div>';
      }).join('');
    };
    ogList.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const i = parseInt(b.getAttribute('data-i'), 10);
      const act = b.getAttribute('data-act');
      if (act === 'up' && i > 0) { const t = ogOrder[i - 1]; ogOrder[i - 1] = ogOrder[i]; ogOrder[i] = t; }
      if (act === 'down' && i < ogOrder.length - 1) { const t = ogOrder[i + 1]; ogOrder[i + 1] = ogOrder[i]; ogOrder[i] = t; }
      if (act === 'del') { ogOrder.splice(i, 1); }
      renderOg();
    });
    renderOg();
    $('og-file').addEventListener('change', async () => {
      const f = $('og-file').files[0];
      if (!f) return;
      if (!needLib()) return;
      const doc = await loadPdf(f);
      if (!doc) return;
      ogSources = [{ doc: doc, name: f.name }];
      ogOrder = doc.getPageIndices().map((p) => ({ s: 0, p: p }));
      renderOg();
      outEl.innerHTML = 'Loaded <b>' + esc(f.name) + '</b> — ' + doc.getPageCount() + ' pages. Reorder or delete pages above, or add pages from another PDF, then press Organize PDF.'; show(outEl);
    });
    $('og-add').addEventListener('change', async () => {
      const f = $('og-add').files[0];
      if (!f) return;
      if (!needLib()) return;
      const doc = await loadPdf(f);
      if (!doc) return;
      const s = ogSources.length;
      ogSources.push({ doc: doc, name: f.name });
      doc.getPageIndices().forEach((p) => ogOrder.push({ s: s, p: p }));
      renderOg();
      outEl.innerHTML = 'Added <b>' + doc.getPageCount() + '</b> pages from <b>' + esc(f.name) + '</b>. Press Organize PDF when the order looks right.'; show(outEl);
    });
    $('tk-process').addEventListener('click', async () => {
      if (!ogOrder.length) { noFile(); return; }
      if (!needLib()) return;
      outEl.innerHTML = 'Building your organized PDF…'; show(outEl);
      try {
        const out = await PDFLib.PDFDocument.create();
        for (const it of ogOrder) {
          const pages = await out.copyPages(ogSources[it.s].doc, [it.p]);
          out.addPage(pages[0]);
        }
        const bytes = await out.save();
        outEl.innerHTML = '<b>Done!</b> Your organized PDF has <b>' + ogOrder.length + '</b> pages in the order you set.<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), 'organized.pdf', 'Download organized PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the PDF could not be built. The files may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Organize PDF Online — Reorder and Sort Pages | GetToolKaro</title>
        <meta name="description" content={"Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"organize pdf, reorder pdf pages, sort pdf pages, rearrange pdf, organize pdf pages online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/organize-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Organize PDF Online — Reorder and Sort Pages"} />
        <meta property="og:description" content={"Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/organize-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Organize PDF Online — Reorder and Sort Pages — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Organize PDF Online — Reorder and Sort Pages"} />
        <meta name="twitter:description" content={"Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Organize PDF", "url": "https://gettoolskaro.com/tools/organize-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I organize PDF pages?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and its pages appear as a list. Move pages up or down, delete the ones you do not need, then press Organize PDF to download the pages in your new order."}}, {"@type": "Question", "name": "Can I add pages from another PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — use the second file picker to add pages from another PDF. Its pages are added to the end of the list, and you can move them anywhere before downloading."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The organizing happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Organize PDF", "item": "https://gettoolskaro.com/tools/organize-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/organize-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
