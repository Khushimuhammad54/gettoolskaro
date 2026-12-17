import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Sign PDF</div>\n<h1 class=\"page\">Sign PDF Online — Add Your Signature Free</h1>\n<p class=\"lede\">Sign PDF online free: type your name or draw your signature with your mouse or finger. And GetToolKaro places it on the last page of your PDF — ready to download and share.</p>\n<p><b>Quick answer:</b> Sign PDF Online Free — Add Signature — Sign PDF online free: type your name or draw your signature and place it on the last page of your document. No sign-up, files never leave your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>Pair it with the free <a href=\"/tools/pdf-forms/\">PDF Forms</a> or the <a href=\"/tools/edit-pdf/\">Edit PDF</a>. For the full method, read our guide <a href=\"/blog/how-to-sign-pdf-online/\">How to Sign PDF Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"sg-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"sg-file\" accept=\"application/pdf,.pdf\">\n<label for=\"sg-name\">Your signature (typed)</label>\n<input type=\"text\" id=\"sg-name\" value=\"Signed\">\n<label>Or draw your signature</label>\n<canvas id=\"sg-canvas\" width=\"400\" height=\"150\" style=\"border:1px solid #ccc;background:#fff;width:100%;max-width:400px\"></canvas>\n<button class=\"btn alt\" id=\"sg-clear\" type=\"button\">Clear drawing</button>\n<p>Your signature is placed on the last page of the document. A drawing takes priority over the typed name.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Sign PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Sign PDF Online</h2>\n<p>Choose a document, type your name or draw on the canvas (or both — a drawing takes priority), then press Sign PDF. GetToolKaro opens the document on your own device and stamps your signature on the last page, near the bottom, then downloads the signed copy. Your original file is untouched and nothing is uploaded. It works on ordinary documents; password-protected documents cannot be signed.</p>\n</section>\n<section class=\"block\">\n<h2>Sign PDF Online — FAQs</h2>\n<div class=\"faq\"><h3>How do I sign a PDF online?</h3><p>Choose a document, type your name or draw your signature, then press Sign PDF. The signature is placed on the last page and the signed PDF downloads.</p></div>\n<div class=\"faq\"><h3>Where is the signature placed?</h3><p>On the last page of the document, near the bottom — the usual place for a signature. A drawn signature is used if you drew one, otherwise your typed name is written in bold.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. Signing happens entirely in your browser. Your document never leaves your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-forms/\">PDF Forms</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/tools/redact-pdf/\">Redact PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-sign-pdf-online/\">How to Sign PDF Online (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
      var cv = $('sg-canvas'); var ctx = cv.getContext('2d'); var drawing = false; var drawn = false;
      function pos(e) { var r = cv.getBoundingClientRect(); var t = (e.touches && e.touches[0]) ? e.touches[0] : e; return { x: (t.clientX - r.left) * (cv.width / r.width), y: (t.clientY - r.top) * (cv.height / r.height) }; }
      cv.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); e.preventDefault(); });
      cv.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); ctx.lineTo(p.x, p.y); ctx.strokeStyle = '#111111'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke(); drawn = true; e.preventDefault(); });
      window.addEventListener('pointerup', function () { drawing = false; });
      $('sg-clear').onclick = function () { ctx.clearRect(0, 0, cv.width, cv.height); drawn = false; };
      $('tk-process').onclick = async function () {
        var out = $('tk-out'); var f = $('sg-file').files[0];
        if (!f) { out.innerHTML = 'Please choose a PDF file first.'; showOut(out); return; }
        out.innerHTML = 'Signing your PDF\u2026'; showOut(out);
        try {
          var src = await window.PDFLib.PDFDocument.load(await f.arrayBuffer());
          var pages = src.getPages(); var page = pages[pages.length - 1];
          if (drawn) {
            var dataUrl = cv.toDataURL('image/png');
            var bin = atob(dataUrl.split(',')[1]); var bytes = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            var img = await src.embedPng(bytes);
            var w = 200; var h = img.height * (w / img.width); if (h > 60) { h = 60; w = img.width * (h / img.height); }
            page.drawImage(img, { x: 50, y: 50, width: w, height: h });
          } else {
            var name = ($('sg-name').value || 'Signed').trim() || 'Signed';
            var font = await src.embedFont(window.PDFLib.StandardFonts.HelveticaBold);
            page.drawText(name, { x: 50, y: 70, size: 26, font: font, color: window.PDFLib.rgb(0.1, 0.1, 0.1) });
            page.drawLine({ start: { x: 50, y: 62 }, end: { x: 50 + Math.min(260, font.widthOfTextAtSize(name, 26)), y: 62 }, thickness: 1, color: window.PDFLib.rgb(0.1, 0.1, 0.1) });
          }
          var saved = await src.save();
          var blob = new Blob([saved], { type: 'application/pdf' });
          out.innerHTML = '<b>Done!</b> Your signature was placed on the last page of the PDF.';
          dlLink(out, blob, f.name.replace(/\.pdf$/i, '') + '-signed.pdf', '\u2b07 Download signed PDF');
          showOut(out);
        } catch (e) { out.innerHTML = 'Sorry \u2014 this PDF could not be signed. It may be password-protected.'; }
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
        <title>Sign PDF Online Free — Add Signature | GetToolKaro</title>
        <meta name="description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta name="keywords" content={"sign pdf online, sign pdf free, add signature to pdf, electronic signature pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/sign-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Sign PDF Online Free — Add Signature | GetToolKaro"} />
        <meta property="og:description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/sign-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Sign PDF Online Free — Add Signature — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Sign PDF Online Free — Add Signature | GetToolKaro"} />
        <meta name="twitter:description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Sign PDF\", \"url\": \"https://gettoolskaro.com/tools/sign-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I sign a PDF online?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a PDF, type your name or draw your signature, then press Sign PDF. The signature is placed on the last page and the signed PDF downloads.\"}}, {\"@type\": \"Question\", \"name\": \"Where is the signature placed?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On the last page of the PDF, near the bottom — the usual place for a signature. A drawn signature is used if you drew one, otherwise your typed name is written in bold.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Signing happens entirely in your browser. Your document never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Sign PDF\", \"item\": \"https://gettoolskaro.com/tools/sign-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
