import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Excel to PDF</div>\n<h1 class=\"page\">Convert Excel to PDF — Free Online</h1>\n<p class=\"lede\">Convert Excel to PDF free online: upload an Excel file (.xlsx or .xls) and download the first sheet as a clean, printable PDF — no sign-up, no uploads.</p>\n<p><b>Quick answer:</b> Convert Excel to PDF Free Online — Convert Excel to PDF free online: turn your spreadsheet&#x27;s first sheet into a clean document. No sign-up, no uploads — converted in your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/pdf-to-excel/\">PDF to Excel</a> or the <a href=\"/tools/word-to-pdf/\">Word to PDF</a>, and read our guide <a href=\"/blog/how-to-convert-excel-to-pdf/\">Convert Excel to PDF Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"ep-file\">Choose an Excel file (.xlsx or .xls)</label>\n<input type=\"file\" id=\"ep-file\" accept=\".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel\">\n<p>Only the first sheet is converted.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert Excel to PDF</h2>\n<p>Choose an Excel file and press Convert to PDF. GetToolKaro reads the spreadsheet on your own device and draws the first sheet as a table in a document — the first row as a heading row, then one row per spreadsheet row, flowing onto extra pages when the sheet is long. The PDF downloads instantly. Nothing is uploaded. Only the first sheet is converted, and formulas are shown as their calculated values. Charts and images are not carried over.</p>\n</section>\n<section class=\"block\">\n<h2>Convert Excel to PDF — FAQs</h2>\n<div class=\"faq\"><h3>How do I convert Excel to PDF?</h3><p>Choose an .xlsx or .xls file and press Convert to PDF. The first sheet is drawn as a table in a document that downloads instantly.</p></div>\n<div class=\"faq\"><h3>Which sheet is converted?</h3><p>Only the first sheet of the workbook. If you need another sheet, move it to the front in Excel first and try again.</p></div>\n<div class=\"faq\"><h3>Is my file uploaded anywhere?</h3><p>No. The conversion runs entirely in your browser. Your spreadsheet never leaves your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-excel/\">PDF to Excel</a><a href=\"/tools/word-to-pdf/\">Word to PDF</a><a href=\"/tools/pdf-to-powerpoint/\">PDF to PowerPoint</a><a href=\"/tools/files-to-zip/\">Files to ZIP</a><a href=\"/blog/how-to-convert-excel-to-pdf/\">How to Convert Excel to PDF (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"}, {"src": "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
        var out = $('tk-out'); var f = $('ep-file').files[0];
        if (!f) { out.innerHTML = 'Please choose an Excel file first.'; showOut(out); return; }
        out.innerHTML = 'Reading your spreadsheet\u2026'; showOut(out);
        try {
          var wb = window.XLSX.read(await f.arrayBuffer(), { type: 'array' });
          var ws = wb.Sheets[wb.SheetNames[0]];
          var rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true });
          rows = rows.filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
          if (!rows.length) { out.innerHTML = '<b>No data found.</b> The first sheet of this workbook looks empty.'; return; }
          var doc = await window.PDFLib.PDFDocument.create();
          var font = await doc.embedFont(window.PDFLib.StandardFonts.Helvetica);
          var bold = await doc.embedFont(window.PDFLib.StandardFonts.HelveticaBold);
          var W = 595.28, H = 841.89, M = 36, FS = 9, LH = 13;
          function wrap(text, fnt, maxW) { var words = String(text).split(/\s+/).filter(Boolean); var lines = []; var line = ''; words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (fnt.widthOfTextAtSize(t, FS) > maxW && line) { lines.push(line); line = w; } else line = t; }); if (line) lines.push(line); return lines.length ? lines : ['']; }
          var page = doc.addPage([W, H]); var y = H - M;
          page.drawText('Sheet: ' + wb.SheetNames[0], { x: M, y: y, size: 12, font: bold, color: window.PDFLib.rgb(0, 0, 0) }); y -= 20;
          rows.forEach(function (row, ri) {
            var text = row.map(function (c) { return String(c); }).join(' | ');
            var fnt = ri === 0 ? bold : font;
            var lines = wrap(text, fnt, W - 2 * M);
            lines.forEach(function (ln) {
              if (y < M + LH) { page = doc.addPage([W, H]); y = H - M; }
              page.drawText(ln, { x: M, y: y, size: FS, font: fnt, color: window.PDFLib.rgb(0, 0, 0) }); y -= LH;
            });
            if (ri === 0) { page.drawLine({ start: { x: M, y: y + 3 }, end: { x: W - M, y: y + 3 }, thickness: 1, color: window.PDFLib.rgb(0, 0, 0) }); }
          });
          var bytes = await doc.save();
          var blob = new Blob([bytes], { type: 'application/pdf' });
          out.innerHTML = '<b>Done!</b> Converted the first sheet (' + esc(wb.SheetNames[0]) + ', ' + rows.length + ' row(s)) to PDF.';
          dlLink(out, blob, f.name.replace(/\.(xlsx|xls)$/i, '') + '.pdf', '\u2b07 Download PDF');
          showOut(out);
        } catch (e) { out.innerHTML = 'Sorry \u2014 this Excel file could not be read. Please try an .xlsx or .xls file.'; }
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
        <title>Convert Excel to PDF Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta name="keywords" content={"convert excel to pdf, excel to pdf, xlsx to pdf, spreadsheet to pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/excel-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert Excel to PDF Free Online | GetToolKaro"} />
        <meta property="og:description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/excel-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert Excel to PDF Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert Excel to PDF Free Online | GetToolKaro"} />
        <meta name="twitter:description" content={"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Excel to PDF\", \"url\": \"https://gettoolskaro.com/tools/excel-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert Excel to PDF free online: turn your spreadsheet's first sheet into a clean PDF. No sign-up, no uploads — converted in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert Excel to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose an .xlsx or .xls file and press Convert to PDF. The first sheet is drawn as a table in a PDF that downloads instantly.\"}}, {\"@type\": \"Question\", \"name\": \"Which sheet is converted?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only the first sheet of the workbook. If you need another sheet, move it to the front in Excel first and try again.\"}}, {\"@type\": \"Question\", \"name\": \"Is my file uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser. Your spreadsheet never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Excel to PDF\", \"item\": \"https://gettoolskaro.com/tools/excel-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
