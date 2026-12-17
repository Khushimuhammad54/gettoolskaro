import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › HTML to PDF</div>\n<h1 class=\"page\">HTML to PDF Converter — Free Online</h1>\n<p class=\"lede\">Use this HTML to PDF converter free online: paste your HTML code below and download it as a PDF — no sign-up, no website URL needed, and your code never leaves your browser.</p>\n<p><b>Quick answer:</b> HTML to PDF Converter Free Online — HTML to PDF converter free online: paste your HTML code and download it as a document. No sign-up, no uploads — your code never leaves your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/text-to-pdf/\">Text to PDF</a> and <a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a> help with the rest — see our guide <a href=\"/blog/how-to-convert-html-to-pdf/\">HTML to PDF Converter Free Online</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"ht-input\">Paste your HTML code</label>\n<textarea id=\"ht-input\" rows=\"10\"><p><b>Hello from GetToolKaro</b></p>\n<p>This is a sample page. Replace this HTML with your own code, then press Convert to PDF.</p>\n<p>Your HTML is rendered in your browser and saved as a document.</p></textarea>\n<p>Tip: this tool converts HTML you paste in. It cannot fetch a website from a URL.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to HTML to PDF Converter</h2>\n<p>Paste your HTML code into the box (a sample is already filled in — replace it with your own) and press Convert to PDF. GetToolKaro renders your HTML in a hidden area of the page, takes a picture of it. And saves it as a multi-page PDF that downloads instantly. Your code is never uploaded. This tool converts HTML you paste in — it cannot open a website address (URL) and turn that page into a document.</p>\n</section>\n<section class=\"block\">\n<h2>HTML to PDF Converter — FAQs</h2>\n<div class=\"faq\"><h3>How do I convert HTML to PDF?</h3><p>Paste your HTML code into the box and press Convert to PDF. The code is rendered in your browser and saved as a multi-page PDF.</p></div>\n<div class=\"faq\"><h3>Can I convert a website URL to PDF?</h3><p>No — this tool converts HTML code you paste in. It cannot fetch a web page from a URL, because that needs a server.</p></div>\n<div class=\"faq\"><h3>Is my HTML uploaded anywhere?</h3><p>No. Rendering and conversion happen entirely in your browser. Your code never leaves your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/word-to-pdf/\">Word to PDF</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/blog/how-to-convert-html-to-pdf/\">How to Convert HTML to PDF (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"}, {"src": "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"}];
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
        var out = $('tk-out'); var html = $('ht-input').value.trim();
        if (!html) { out.innerHTML = 'Please paste some HTML code first.'; showOut(out); return; }
        out.innerHTML = 'Rendering your HTML\u2026'; showOut(out);
        var holder = document.createElement('div');
        holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:794px;background:#ffffff;padding:24px;';
        holder.innerHTML = html;
        document.body.appendChild(holder);
        try {
          var canvas = await window.html2canvas(holder, { scale: 2, backgroundColor: '#ffffff' });
          holder.remove();
          var imgData = canvas.toDataURL('image/png');
          var pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
          var imgW = 210; var imgH = canvas.height * imgW / canvas.width;
          pdf.addImage(imgData, 'PNG', 0, 0, imgW, imgH);
          var left = imgH - 297; var pos = 0;
          while (left > 0) { pos -= 297; pdf.addPage(); pdf.addImage(imgData, 'PNG', 0, pos, imgW, imgH); left -= 297; }
          var blob = pdf.output('blob');
          out.innerHTML = '<b>Done!</b> Your HTML was rendered as a PDF.';
          dlLink(out, blob, 'html-to-pdf.pdf', '\u2b07 Download PDF');
          showOut(out);
        } catch (e) { holder.remove(); out.innerHTML = 'Sorry \u2014 that HTML could not be rendered as a PDF. Please check the code and try again.'; }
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
        <title>HTML to PDF Converter Free Online | GetToolKaro</title>
        <meta name="description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta name="keywords" content={"html to pdf converter, html to pdf, convert html to pdf online, html code to pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/html-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"HTML to PDF Converter Free Online | GetToolKaro"} />
        <meta property="og:description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/html-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"HTML to PDF Converter Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"HTML to PDF Converter Free Online | GetToolKaro"} />
        <meta name="twitter:description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"HTML to PDF\", \"url\": \"https://gettoolskaro.com/tools/html-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert HTML to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Paste your HTML code into the box and press Convert to PDF. The code is rendered in your browser and saved as a multi-page PDF.\"}}, {\"@type\": \"Question\", \"name\": \"Can I convert a website URL to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this tool converts HTML code you paste in. It cannot fetch a web page from a URL, because that needs a server.\"}}, {\"@type\": \"Question\", \"name\": \"Is my HTML uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Rendering and conversion happen entirely in your browser. Your code never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"HTML to PDF\", \"item\": \"https://gettoolskaro.com/tools/html-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
