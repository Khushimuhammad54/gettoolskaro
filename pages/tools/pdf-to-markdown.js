import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to Markdown</div>\n<h1 class=\"page\">Convert PDF to Markdown — Free Online</h1>\n<p class=\"lede\">Convert PDF to markdown free online: turn any text-based PDF into clean Markdown (.md) — one heading per page, paragraphs in order — ready for GitHub, Notion or your docs.</p>\n<p><b>Quick answer:</b> Convert PDF to Markdown Free Online — Convert PDF to Markdown free online. Extract clean Markdown from any text document, headings and paragraphs in order. No sign-up, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>Pair it with the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> or the <a href=\"/tools/pdf-to-excel/\">PDF to Excel</a>. For the full method, read our guide <a href=\"/blog/how-to-convert-pdf-to-markdown/\">How to Convert PDF to Markdown</a>.</p>\n<div class=\"toolbox\">\n<label for=\"pmd-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pmd-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to Markdown (.md)</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert PDF to Markdown</h2>\n<p>Choose a document and press Convert to Markdown. GetToolKaro reads the file on your own device, pulls the text out page by page with a document reader. And rebuilds it as Markdown: the first line of each page becomes a heading and the rest becomes paragraphs, in the original order. The .md file downloads instantly. Nothing is uploaded to any server, so private documents stay private. It works on text-based documents; scanned documents are images and contain no text to convert.</p>\n</section>\n<section class=\"block\">\n<h2>Convert PDF to Markdown — FAQs</h2>\n<div class=\"faq\"><h3>How do I convert PDF to Markdown?</h3><p>Choose a document and press Convert to Markdown. The text is extracted page by page and saved as a .md file with a heading for each page.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion runs entirely in your browser on your own device. Your file never leaves your phone or computer.</p></div>\n<div class=\"faq\"><h3>Why is my Markdown empty?</h3><p>Scanned documents are pictures of pages, not text. This tool extracts selectable text only — a scanned PDF needs OCR first. Password-protected documents cannot be processed.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-excel/\">PDF to Excel</a><a href=\"/tools/pdf-to-powerpoint/\">PDF to PowerPoint</a><a href=\"/tools/image-to-text/\">Image to Text</a><a href=\"/blog/how-to-convert-pdf-to-markdown/\">How to Convert PDF to Markdown (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    let cancelled = false;
    const added = [];
    const $ = function (id) { return document.getElementById(id); };
    function showOut(el) { if (el) el.classList.add('show'); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function dlLink(out, blob, name, label) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.textContent = label; a.className = 'btn alt'; a.style.display = 'inline-block'; a.style.marginTop = '10px'; out.appendChild(document.createElement('br')); out.appendChild(a); return a; }
    function loadOne(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.async = false; s.onload = res; s.onerror = function () { rej(new Error('Failed to load ' + src)); }; document.body.appendChild(s); added.push(s); }); }
    function wire() {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
      $('tk-process').onclick = async function () {
        var out = $('tk-out'); var f = $('pmd-file').files[0];
        if (!f) { out.innerHTML = 'Please choose a PDF file first.'; showOut(out); return; }
        out.innerHTML = 'Reading your PDF\u2026'; showOut(out);
        try {
          var pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
          var md = [];
          for (var i = 1; i <= pdf.numPages; i++) {
            var page = await pdf.getPage(i);
            var tc = await page.getTextContent();
            var lines = []; var cur = '';
            tc.items.forEach(function (it) { cur += it.str; if (it.hasEOL) { lines.push(cur); cur = ''; } });
            if (cur) lines.push(cur);
            lines = lines.map(function (l) { return l.trim(); }).filter(Boolean);
            if (!lines.length) continue;
            md.push('# ' + lines[0]);
            lines.slice(1).forEach(function (l) { md.push(''); md.push(l); });
            md.push('');
          }
          var text = md.join('\n').trim();
          if (!text) { out.innerHTML = '<b>No selectable text found.</b> This PDF may be scanned images rather than text \u2014 scanned PDFs need OCR, which this tool does not do.'; return; }
          var blob = new Blob([text], { type: 'text/markdown' });
          out.innerHTML = '<b>Done!</b> Converted ' + pdf.numPages + ' page(s) to Markdown.';
          dlLink(out, blob, f.name.replace(/\.pdf$/i, '') + '.md', '\u2b07 Download Markdown (.md)');
          showOut(out);
        } catch (e) { out.innerHTML = 'Sorry \u2014 this PDF could not be read. It may be password-protected or use an unusual structure.'; }
      };
    }

    (async function () {
      try { for (const it of SCRIPTS) { await loadOne(it.src); } if (cancelled) return; wire(); }
      catch (e) { var o = $('tk-out'); if (o) { o.innerHTML = 'Could not load the tool engine. Please check your connection and refresh the page.'; showOut(o); } }
    })();
    return () => {
      cancelled = true;
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(function (s) { s.remove(); });
    };
  }, []);
  return (
    <>
      <Head>
        <title>Convert PDF to Markdown Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to Markdown free online. Extract clean Markdown from any text PDF, headings and paragraphs in order. No sign-up, no uploads."} />
        <meta name="keywords" content={"convert pdf to markdown, pdf to md, pdf to markdown converter, pdf to markdown free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-markdown/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to Markdown Free Online | GetToolKaro"} />
        <meta property="og:description" content={"Convert PDF to Markdown free online. Extract clean Markdown from any text PDF, headings and paragraphs in order. No sign-up, no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-markdown/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to Markdown Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to Markdown Free Online | GetToolKaro"} />
        <meta name="twitter:description" content={"Convert PDF to Markdown free online. Extract clean Markdown from any text PDF, headings and paragraphs in order. No sign-up, no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF to Markdown\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-markdown/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert PDF to Markdown free online. Extract clean Markdown from any text PDF, headings and paragraphs in order. No sign-up, no uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert PDF to Markdown?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a PDF file and press Convert to Markdown. The text is extracted page by page and saved as a .md file with a heading for each page.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser on your own device. Your file never leaves your phone or computer.\"}}, {\"@type\": \"Question\", \"name\": \"Why is my Markdown empty?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Scanned PDFs are pictures of pages, not text. This tool extracts selectable text only — a scanned PDF needs OCR first. Password-protected PDFs cannot be processed.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"PDF to Markdown\", \"item\": \"https://gettoolskaro.com/tools/pdf-to-markdown/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
