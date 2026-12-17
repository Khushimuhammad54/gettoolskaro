import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Word to PDF</div>\n<h1 class=\"page\">Convert Word to PDF — Free Online</h1>\n<p class=\"lede\">Convert Word to PDF free online: upload a Word document (.docx) and download it as a PDF in seconds — no sign-up, and your file never leaves your browser.</p>\n<p><b>Quick answer:</b> Convert Word to PDF Free Online — Convert Word to PDF free online: turn a .docx document into a document in seconds. Text-only conversion — layout and images are not kept. No uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> and the <a href=\"/tools/excel-to-pdf/\">Excel to PDF</a> — and our guide <a href=\"/blog/how-to-convert-word-to-pdf/\">Convert Word to PDF Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"wp-file\">Choose a Word (.docx) file</label>\n<input type=\"file\" id=\"wp-file\" accept=\".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document\">\n<p>Text-only conversion: the words are kept, but layout, fonts, tables and images are not preserved.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert Word to PDF</h2>\n<p>Choose a Word (.docx) file and press Convert to PDF. GetToolKaro reads the document on your own device, pulls out its text. And writes it into a new PDF with word wrapping, one paragraph after another, flowing onto extra pages as needed. The PDF downloads instantly. Nothing is uploaded. This is a text-only conversion: the words are kept. But page layout, fonts, colours, tables and images are not preserved — for an exact-looking copy, use Word's own Save as PDF.</p>\n</section>\n<section class=\"block\">\n<h2>Convert Word to PDF — FAQs</h2>\n<div class=\"faq\"><h3>How do I convert Word to PDF?</h3><p>Choose a .docx file and press Convert to PDF. The document's text is written into a document that downloads instantly.</p></div>\n<div class=\"faq\"><h3>Is the layout preserved?</h3><p>No — this is a text-only conversion. The words are kept in order, but layout, fonts, tables and images are not carried over.</p></div>\n<div class=\"faq\"><h3>Is my document uploaded anywhere?</h3><p>No. The conversion runs entirely in your browser. Your file never leaves your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/excel-to-pdf/\">Excel to PDF</a><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-convert-word-to-pdf/\">How to Convert Word to PDF (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js"}, {"src": "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
      $('tk-process').onclick = async function () {
        var out = $('tk-out'); var f = $('wp-file').files[0];
        if (!f) { out.innerHTML = 'Please choose a Word (.docx) file first.'; showOut(out); return; }
        out.innerHTML = 'Reading your document\u2026'; showOut(out);
        try {
          var res = await window.mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() });
          var text = (res.value || '').trim();
          if (!text) { out.innerHTML = '<b>No text found.</b> This document looks empty, or it may not be a .docx file.'; return; }
          var doc = await window.PDFLib.PDFDocument.create();
          var font = await doc.embedFont(window.PDFLib.StandardFonts.Helvetica);
          var W = 595.28, H = 841.89, M = 40, FS = 11, LH = 16, maxW = W - 2 * M;
          function wrapPara(para) { var words = para.split(/\s+/).filter(Boolean); var lines = []; var line = ''; words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (font.widthOfTextAtSize(t, FS) > maxW && line) { lines.push(line); line = w; } else line = t; }); if (line) lines.push(line); return lines; }
          var page = doc.addPage([W, H]); var y = H - M;
          text.split(/\n/).forEach(function (para) {
            var lines = wrapPara(para);
            if (!lines.length) { y -= LH; return; }
            lines.forEach(function (ln) { if (y < M + LH) { page = doc.addPage([W, H]); y = H - M; } page.drawText(ln, { x: M, y: y, size: FS, font: font, color: window.PDFLib.rgb(0, 0, 0) }); y -= LH; });
            y -= 6;
          });
          var bytes = await doc.save();
          var blob = new Blob([bytes], { type: 'application/pdf' });
          out.innerHTML = '<b>Done!</b> Converted your Word document to PDF (text only \u2014 layout and images are not preserved).';
          dlLink(out, blob, f.name.replace(/\.docx$/i, '') + '.pdf', '\u2b07 Download PDF');
          showOut(out);
        } catch (e) { out.innerHTML = 'Sorry \u2014 this file could not be read. Please try a .docx file.'; }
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
        <title>Convert Word to PDF Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert Word to PDF free online: turn a .docx document into a PDF in seconds. Text-only conversion — layout and images are not kept. No uploads."} />
        <meta name="keywords" content={"convert word to pdf, word to pdf, docx to pdf, doc to pdf online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/word-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert Word to PDF Free Online | GetToolKaro"} />
        <meta property="og:description" content={"Convert Word to PDF free online: turn a .docx document into a PDF in seconds. Text-only conversion — layout and images are not kept. No uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/word-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert Word to PDF Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert Word to PDF Free Online | GetToolKaro"} />
        <meta name="twitter:description" content={"Convert Word to PDF free online: turn a .docx document into a PDF in seconds. Text-only conversion — layout and images are not kept. No uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Word to PDF\", \"url\": \"https://gettoolskaro.com/tools/word-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert Word to PDF free online: turn a .docx document into a PDF in seconds. Text-only conversion — layout and images are not kept. No uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert Word to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a .docx file and press Convert to PDF. The document's text is written into a PDF that downloads instantly.\"}}, {\"@type\": \"Question\", \"name\": \"Is the layout preserved?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this is a text-only conversion. The words are kept in order, but layout, fonts, tables and images are not carried over.\"}}, {\"@type\": \"Question\", \"name\": \"Is my document uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser. Your file never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Word to PDF\", \"item\": \"https://gettoolskaro.com/tools/word-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
