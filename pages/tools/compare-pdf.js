import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Compare PDF</div>\n<h1 class=\"page\">Compare PDF Files — Find the Differences</h1>\n<p class=\"lede\">Compare PDF files free online: upload two PDFs and see exactly which lines are only in the first, only in the second, or in both — plus a downloadable difference report.</p>\n<p><b>Quick answer:</b> Compare PDF Files Online Free — Compare PDF files free online: see which lines appear only in the first document, only in the second, and what changed. No sign-up, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> or the <a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a>, and read our guide <a href=\"/blog/how-to-compare-pdf-files/\">How to Compare PDF Files Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"cp-a\">PDF 1 — first file</label>\n<input type=\"file\" id=\"cp-a\" accept=\"application/pdf,.pdf\">\n<label for=\"cp-b\">PDF 2 — second file</label>\n<input type=\"file\" id=\"cp-b\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Compare PDFs</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Compare PDF Files</h2>\n<p>Choose two documents — PDF 1 and PDF 2 — then press Compare documents. GetToolKaro reads both documents on your own device, pulls out their text page by page, and lines up the two texts line by line. The summary shows how many lines match, how many appear only in the first PDF and how many only in the second, with the differing lines listed and a full difference report you can download. Nothing is uploaded. It compares selectable text only; scanned documents and password-protected documents cannot be compared.</p>\n</section>\n<section class=\"block\">\n<h2>When to Compare PDF Files</h2>\n<p>Compare PDF files when a contract, report or price list changes. You will see lines that were added, removed or edited. That saves you from reading both files side by side.</p>\n<p>It is free and private. Both files stay in your browser, with no sign-up.</p>\n<h2>Compare PDF Files — FAQs</h2>\n<div class=\"faq\"><h3>How do I compare two PDF files?</h3><p>Choose both documents and press Compare documents. You get a line-by-line summary of what matches and what is only in one file, plus a downloadable report.</p></div>\n<div class=\"faq\"><h3>What does the comparison check?</h3><p>The selectable text of each PDF, line by line. Formatting, images and layout are not compared — only the words.</p></div>\n<div class=\"faq\"><h3>Are my PDFs uploaded anywhere?</h3><p>No. Both files are read and compared entirely in your browser. Nothing leaves your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/redact-pdf/\">Redact PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-compare-pdf-files/\">How to Compare PDF Files (Guide)</a></div>\n</section>\n</div>";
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
      async function extract(buf) {
        var pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
        var lines = [];
        for (var i = 1; i <= pdf.numPages; i++) {
          var page = await pdf.getPage(i); var tc = await page.getTextContent();
          var cur = '';
          tc.items.forEach(function (it) { cur += it.str; if (it.hasEOL) { lines.push(cur.trim()); cur = ''; } });
          if (cur.trim()) lines.push(cur.trim());
        }
        return lines.filter(Boolean);
      }
      $('tk-process').onclick = async function () {
        var out = $('tk-out'); var fa = $('cp-a').files[0]; var fb = $('cp-b').files[0];
        if (!fa || !fb) { out.innerHTML = 'Please choose both PDF files first.'; showOut(out); return; }
        out.innerHTML = 'Comparing your PDFs\u2026'; showOut(out);
        try {
          var a = await extract(await fa.arrayBuffer()); var b = await extract(await fb.arrayBuffer());
          var setB = new Set(b); var setA = new Set(a);
          var onlyA = Array.from(new Set(a.filter(function (l) { return !setB.has(l); })));
          var onlyB = Array.from(new Set(b.filter(function (l) { return !setA.has(l); })));
          var common = Array.from(new Set(a.filter(function (l) { return setB.has(l); }))).length;
          var html = '<b>Comparison done.</b><br>Lines in both PDFs: <b>' + common + '</b><br>Lines only in PDF 1 (' + esc(fa.name) + '): <b>' + onlyA.length + '</b><br>Lines only in PDF 2 (' + esc(fb.name) + '): <b>' + onlyB.length + '</b>';
          if (onlyA.length) html += '<br><br><b>Only in PDF 1:</b><br>' + onlyA.slice(0, 50).map(esc).join('<br>');
          if (onlyB.length) html += '<br><br><b>Only in PDF 2:</b><br>' + onlyB.slice(0, 50).map(esc).join('<br>');
          if (onlyA.length > 50 || onlyB.length > 50) html += '<br><i>Showing the first 50 differing lines each \u2014 the full report is in the download.</i>';
          out.innerHTML = html; showOut(out);
          var report = ['# PDF comparison report', '', 'PDF 1: ' + fa.name + ' (' + a.length + ' lines)', 'PDF 2: ' + fb.name + ' (' + b.length + ' lines)', 'Lines in both: ' + common, 'Lines only in PDF 1: ' + onlyA.length, 'Lines only in PDF 2: ' + onlyB.length, '', '## Only in PDF 1', ''].concat(onlyA).concat(['', '## Only in PDF 2', '']).concat(onlyB).join('\n');
          dlLink(out, new Blob([report], { type: 'text/markdown' }), 'pdf-comparison-report.md', '\u2b07 Download difference report (.md)');
        } catch (e) { out.innerHTML = 'Sorry \u2014 one of the PDFs could not be read. It may be password-protected or scanned (images, no text).'; }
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
        <title>Compare PDF Files Free Online | GetToolKaro</title>
        <meta name="description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta name="keywords" content={"compare pdf files, compare pdf, pdf diff, compare two pdf files online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/compare-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Compare PDF Files Online Free | GetToolKaro"} />
        <meta property="og:description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/compare-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Compare PDF Files Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Compare PDF Files Online Free | GetToolKaro"} />
        <meta name="twitter:description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Compare PDF\", \"url\": \"https://gettoolskaro.com/tools/compare-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I compare two PDF files?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose both PDFs and press Compare PDFs. You get a line-by-line summary of what matches and what is only in one file, plus a downloadable report.\"}}, {\"@type\": \"Question\", \"name\": \"What does the comparison check?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The selectable text of each PDF, line by line. Formatting, images and layout are not compared — only the words.\"}}, {\"@type\": \"Question\", \"name\": \"Are my PDFs uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Both files are read and compared entirely in your browser. Nothing leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Compare PDF\", \"item\": \"https://gettoolskaro.com/tools/compare-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
