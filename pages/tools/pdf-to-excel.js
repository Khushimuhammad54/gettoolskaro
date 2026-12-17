import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to Excel</div>\n<h1 class=\"page\">Convert PDF to Excel — Free Online</h1>\n<p class=\"lede\">Convert PDF to Excel free online: turn the text in your PDF into a real Excel spreadsheet (.xlsx) — one row per line, split into columns — ready to open and sort.</p>\n<p><b>Quick answer:</b> Convert PDF to Excel Free Online — Convert PDF to Excel free online: turn document tables and text into a real .xlsx spreadsheet, one row per line. No sign-up, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a> or the <a href=\"/tools/pdf-to-powerpoint/\">PDF to PowerPoint</a>, and read our guide <a href=\"/blog/how-to-convert-pdf-to-excel/\">Convert PDF to Excel Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"pe-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pe-file\" accept=\"application/pdf,.pdf\">\n<p>Tip: works best on documents with tables or tab-separated text.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to Excel (.xlsx)</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert PDF to Excel</h2>\n<p>Choose a document and press Convert to Excel. GetToolKaro reads the file on your own device and pulls the text out line by line. Each line becomes one spreadsheet row, split into columns where the line uses tabs or commas. And the result is saved as a real .xlsx file you can open in Excel or Google Sheets. Nothing is uploaded. The result follows the text order of the document. So complex tables may need a little tidying after. Password-protected documents cannot be converted, and scanned documents have no text to extract.</p>\n</section>\n<section class=\"block\">\n<h2>Convert PDF to Excel — FAQs</h2>\n<div class=\"faq\"><h3>How do I convert PDF to Excel?</h3><p>Choose a document and press Convert to Excel. Each line of text becomes a spreadsheet row, split into columns on tabs or commas, and downloads as a .xlsx file.</p></div>\n<div class=\"faq\"><h3>Will my tables come out perfectly?</h3><p>Tables with clear rows usually come out well, but complex layouts may need tidying in Excel afterwards — the tool follows the document's text order.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion happens entirely in your browser. Your file never leaves your device.</p></div>\n<div class=\"faq\"><h3>Is the PDF to Excel converter free with no sign-up?</h3><p>Yes — this PDF to Excel converter is free with no sign-up. Turn PDF tables into a real .xlsx spreadsheet in your browser; nothing is uploaded.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/pdf-to-powerpoint/\">PDF to PowerPoint</a><a href=\"/tools/excel-to-pdf/\">Excel to PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/blog/how-to-convert-pdf-to-excel/\">How to Convert PDF to Excel (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"}, {"src": "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"}];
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
        var out = $('tk-out'); var f = $('pe-file').files[0];
        if (!f) { out.innerHTML = 'Please choose a PDF file first.'; showOut(out); return; }
        out.innerHTML = 'Reading your PDF\u2026'; showOut(out);
        try {
          var pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
          var rows = [];
          for (var i = 1; i <= pdf.numPages; i++) {
            var page = await pdf.getPage(i); var tc = await page.getTextContent();
            var cur = '';
            var push = function () { var line = cur.trim(); cur = ''; if (!line) return; var cells; if (line.indexOf('\t') >= 0) cells = line.split('\t'); else if ((line.match(/,/g) || []).length >= 2) cells = line.split(','); else cells = [line]; rows.push(cells.map(function (c) { return c.trim(); })); };
            tc.items.forEach(function (it) { cur += it.str; if (it.hasEOL) push(); });
            push();
          }
          if (!rows.length) { out.innerHTML = '<b>No selectable text found.</b> This PDF may be scanned images rather than text.'; return; }
          var ws = window.XLSX.utils.aoa_to_sheet(rows);
          var wb = window.XLSX.utils.book_new(); window.XLSX.utils.book_append_sheet(wb, ws, 'PDF Data');
          var arr = window.XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
          var blob = new Blob([arr], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
          out.innerHTML = '<b>Done!</b> Extracted ' + rows.length + ' row(s) into a spreadsheet.';
          dlLink(out, blob, f.name.replace(/\.pdf$/i, '') + '.xlsx', '\u2b07 Download Excel (.xlsx)');
          showOut(out);
        } catch (e) { out.innerHTML = 'Sorry \u2014 this PDF could not be read. It may be password-protected.'; }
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
        <title>Convert PDF to Excel Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to Excel free online: turn PDF tables and text into a real .xlsx spreadsheet, one row per line. No sign-up, no uploads."} />
        <meta name="keywords" content={"convert pdf to excel, pdf to excel, pdf to xlsx, pdf to spreadsheet"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-excel/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to Excel Free Online | GetToolKaro"} />
        <meta property="og:description" content={"Convert PDF to Excel free online: turn PDF tables and text into a real .xlsx spreadsheet, one row per line. No sign-up, no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-excel/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to Excel Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to Excel Free Online | GetToolKaro"} />
        <meta name="twitter:description" content={"Convert PDF to Excel free online: turn PDF tables and text into a real .xlsx spreadsheet, one row per line. No sign-up, no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF to Excel\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-excel/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert PDF to Excel free online: turn PDF tables and text into a real .xlsx spreadsheet, one row per line. No sign-up, no uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do I convert PDF to Excel?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Choose a PDF and press Convert to Excel. Each line of text becomes a spreadsheet row, split into columns on tabs or commas, and downloads as a .xlsx file.\"}},{\"@type\":\"Question\",\"name\":\"Will my tables come out perfectly?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Tables with clear rows usually come out well, but complex layouts may need tidying in Excel afterwards — the tool follows the PDF's text order.\"}},{\"@type\":\"Question\",\"name\":\"Is my PDF uploaded anywhere?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The conversion happens entirely in your browser. Your file never leaves your device.\"}},{\"@type\":\"Question\",\"name\":\"Is the PDF to Excel converter free with no sign-up?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this PDF to Excel converter is free with no sign-up. Turn PDF tables into a real .xlsx spreadsheet in your browser; nothing is uploaded.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"PDF to Excel\", \"item\": \"https://gettoolskaro.com/tools/pdf-to-excel/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
