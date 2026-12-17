import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Edit PDF</div>\n<h1 class=\"page\">Edit PDF Online — Add Text to PDFs Free</h1>\n<p class=\"lede\">Edit PDF online right in your browser — stamp your own text onto any page of a PDF, pick where it goes, and download the updated file in seconds.</p>\n<p><b>Quick answer:</b> Edit PDF Online — Add Text to Any PDF Free — Edit PDF online free: add your own text to any document page, choose the position and size, and download the edited document. No sign-up, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/watermark-pdf/\">Watermark PDF</a> and <a href=\"/tools/sign-pdf/\">Sign PDF</a> help with the rest — see our guide <a href=\"/blog/how-to-edit-pdf-online/\">How to Edit a PDF Online Free</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"ep-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"ep-file\" accept=\"application/pdf,.pdf\">\n<canvas id=\"ep-canvas\" style=\"display:none;max-width:100%;border:1px solid #ddd;border-radius:8px;margin-top:10px\"></canvas>\n<label for=\"ep-text\">Text to add</label>\n<input type=\"text\" id=\"ep-text\" value=\"Edited with GetToolKaro\">\n<label for=\"ep-page\">Page number</label>\n<input type=\"number\" id=\"ep-page\" value=\"1\" min=\"1\">\n<label for=\"ep-pos\">Position on the page</label>\n<select id=\"ep-pos\">\n<option value=\"tl\" selected>Top left</option>\n<option value=\"tr\">Top right</option>\n<option value=\"bl\">Bottom left</option>\n<option value=\"br\">Bottom right</option>\n<option value=\"c\">Centre</option>\n</select>\n<label for=\"ep-size\">Font size</label>\n<input type=\"number\" id=\"ep-size\" value=\"18\" min=\"8\" max=\"72\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Text &amp; Download PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Edit PDF Online</h2>\n<p>Choose your document and the first page appears as a preview. Type the text you want to add, pick the page number, the position and the font size, then press Add Text &amp; Download PDF. GetToolKaro stamps your text onto the chosen page and the edited PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n</section>\n<section class=\"block\">\n<h2>Edit PDF Online — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>Can I change text that is already in the PDF?</h3><p>This tool adds new text on top of a document page. It cannot rewrite or delete text that is already printed in the document. For that, use the original document or a full desktop PDF editor.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The editing happens entirely inside your browser on your own device. Your document never leaves your phone or computer.</p></div>\n<div class=\"faq\"><h3>Which PDFs can I edit?</h3><p>Any normal PDF works, including scanned pages — your text is stamped on top of the page. Password-protected documents cannot be edited.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/watermark-pdf/\">Watermark PDF</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-edit-pdf-online/\">How to Edit a PDF Online</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"},{"src":"https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    let cancelled = false;
    const loadOne = (src) => new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.body.appendChild(s);
      added.push(s);
    });
    const libsReady = Promise.all(SCRIPTS.map((i) => loadOne(i.src)));
    libsReady.catch(() => {
      const o = document.getElementById('tk-out');
      if (o) { o.innerHTML = 'Could not load the PDF tools — check your internet connection and refresh the page.'; o.classList.add('show'); }
    });
    wire(libsReady);
    function wire(libsReady) {
      const $ = (id) => document.getElementById(id);
      const out = $('tk-out');
      const btn = $('tk-process');
      if (!btn || btn.dataset.wired) return;
      btn.dataset.wired = '1';
      if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
      }
      let pdfBytes = null;
      let pageCount = 0;
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      const renderPreview = async (n) => {
        if (!pdfBytes || !window.pdfjsLib) return;
        try {
          const pdf = await window.pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
          const page = await pdf.getPage(Math.max(1, Math.min(n, pdf.numPages)));
          const vp1 = page.getViewport({ scale: 1 });
          const scale = Math.min(1.5, 520 / vp1.width);
          const vp = page.getViewport({ scale });
          const canvas = $('ep-canvas');
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          canvas.style.display = 'block';
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
        } catch (e) { /* preview is a bonus; the edit itself uses pdf-lib */ }
      };
      $('ep-file').addEventListener('change', async () => {
        await libsReady.catch(() => {});
        const f = $('ep-file').files[0];
        if (!f) return;
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Reading your PDF…');
        try {
          pdfBytes = await f.arrayBuffer();
          const doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          pageCount = doc.getPageCount();
          $('ep-page').max = pageCount;
          say('Loaded <b>' + f.name + '</b> — ' + pageCount + ' page' + (pageCount > 1 ? 's' : '') + '. Previewing page 1 below.');
          renderPreview(1);
        } catch (e) {
          pdfBytes = null;
          say('Could not read this PDF — it may be password-protected or damaged.');
        }
      });
      $('ep-page').addEventListener('change', () => {
        const n = parseInt($('ep-page').value, 10) || 1;
        renderPreview(n);
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        const text = $('ep-text').value;
        if (!text) { say('Type the text you want to add first.'); return; }
        let pageNum = parseInt($('ep-page').value, 10) || 1;
        pageNum = Math.max(1, Math.min(pageNum, pageCount || 1));
        const size = Math.max(8, Math.min(72, parseInt($('ep-size').value, 10) || 18));
        const pos = $('ep-pos').value;
        say('Adding your text…');
        try {
          const doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          const font = await doc.embedFont(window.PDFLib.StandardFonts.Helvetica);
          const page = doc.getPage(pageNum - 1);
          const { width, height } = page.getSize();
          const tw = font.widthOfTextAtSize(text, size);
          let x = 50;
          let y = height - 50 - size;
          if (pos === 'tr') { x = width - 50 - tw; }
          else if (pos === 'bl') { y = 50; }
          else if (pos === 'br') { x = width - 50 - tw; y = 50; }
          else if (pos === 'c') { x = (width - tw) / 2; y = height / 2; }
          page.drawText(text, { x, y, size, font, color: window.PDFLib.rgb(0, 0, 0) });
          const bytes = await doc.save();
          offerDownload(bytes, 'edited.pdf', 'Done! Your text was added to page ' + pageNum + '.');
        } catch (e) {
          say('Sorry — the edit failed. The file may be password-protected or damaged.');
        }
      });
    }
    return () => {
      cancelled = true;
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach((s) => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Edit PDF Online — Add Text to Any PDF Free | GetToolKaro</title>
        <meta name="description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads."} />
        <meta name="keywords" content={"edit pdf online, edit pdf free, add text to pdf, pdf editor online free, write on pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/edit-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Edit PDF Online — Add Text to Any PDF Free"} />
        <meta property="og:description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/edit-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Edit PDF Online — Add Text to Any PDF Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Edit PDF Online — Add Text to Any PDF Free"} />
        <meta name="twitter:description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Edit PDF Online\", \"url\": \"https://gettoolskaro.com/tools/edit-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can I change text that is already in the PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"This tool adds new text on top of a PDF page; it cannot rewrite or delete text that is already printed in the document. For that, use the original document or a full desktop PDF editor.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The editing happens entirely inside your browser on your own device. Your document never leaves your phone or computer.\"}}, {\"@type\": \"Question\", \"name\": \"Which PDFs can I edit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Any normal PDF works, including scanned pages — your text is stamped on top of the page. Password-protected PDFs cannot be edited.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Edit PDF\",\"item\":\"https://gettoolskaro.com/tools/edit-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
