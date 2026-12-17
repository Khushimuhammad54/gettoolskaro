import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › OCR PDF</div>\n<h1 class=\"page\">OCR PDF — Make Scanned PDFs Searchable</h1>\n<p class=\"lede\">OCR PDF files in your browser — read the text out of scanned pages and rebuild the PDF with a searchable text layer you can copy and find.</p>\n<p><b>Quick answer:</b> OCR PDF Online — Make Scanned PDF Searchable — OCR PDF online free: turn a scanned document into a searchable document with a hidden text layer. Runs in your browser — no uploads, no sign-up. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/image-to-text/\">Image to Text (OCR)</a> or the <a href=\"/tools/pdf-to-word/\">PDF to Word</a>, and read our guide <a href=\"/blog/how-to-ocr-pdf/\">How to OCR PDF Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"oc-file\">Choose a scanned PDF file</label>\n<input type=\"file\" id=\"oc-file\" accept=\"application/pdf,.pdf\">\n<label for=\"oc-lang\">Language printed in the PDF</label>\n<select id=\"oc-lang\">\n<option value=\"eng\" selected>English</option>\n<option value=\"urd\">Urdu</option>\n<option value=\"eng+urd\">English + Urdu</option>\n</select>\n<p style=\"margin-top:8px\">Up to 5 pages are OCRed at a time. The OCR engine loads only when you press the button — the first use downloads the language pack (a few MB).</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">OCR &amp; Download Searchable PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n<label for=\"oc-text\" style=\"margin-top:14px\">Extracted text</label>\n<textarea id=\"oc-text\" rows=\"8\" placeholder=\"The text read from your PDF will appear here…\"></textarea>\n</div>\n<section class=\"block\">\n<h2>How to OCR PDF Online</h2>\n<p>Choose your scanned PDF and the language printed in it, then press OCR &amp; Download Searchable PDF. A real OCR (optical character recognition) engine runs inside your browser, reads the words off each page. And rebuilds the document with an invisible text layer over the page images — so you can search, select and copy the text. The searchable PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n</section>\n<section class=\"block\">\n<h2>OCR PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>What is a searchable PDF?</h3><p>A searchable PDF looks exactly like the original scan. But it has a hidden layer of recognised text underneath each page image. That makes the text findable with Ctrl+F and copyable, just like a normal document.</p></div>\n<div class=\"faq\"><h3>How many pages can I OCR?</h3><p>Up to 5 pages at a time, to keep the work fast on phones and slower computers. For a longer document, split it first with our Split PDF tool and OCR each part.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library. Your document itself is never sent anywhere. Password-protected documents cannot be OCRed.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/scan-to-pdf/\">Scan to PDF</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/blog/how-to-ocr-pdf/\">How to OCR a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"},{"src":"https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"}];
const TESSERACT_SRC = "https://cdn.jsdelivr.net/npm/tesseract.js@5.0.5/dist/tesseract.min.js";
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
      let fileName = 'document.pdf';
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      $('oc-file').addEventListener('change', async () => {
        await libsReady.catch(() => {});
        const f = $('oc-file').files[0];
        if (!f) return;
        fileName = f.name;
        try {
          pdfBytes = await f.arrayBuffer();
          say('Loaded <b>' + esc(f.name) + '</b> — press OCR &amp; Download Searchable PDF.');
        } catch (e) {
          pdfBytes = null;
          say('Could not read this file.');
        }
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib || !window.pdfjsLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        const lang = $('oc-lang').value;
        if (!window.Tesseract) {
          say('Loading the OCR engine… (first use downloads the language pack — a few MB)');
          try {
            await loadOne(TESSERACT_SRC);
          } catch (e) {
            say('Could not load the OCR engine — check your internet connection and try again.');
            return;
          }
        }
        if (!window.Tesseract) { say('Could not load the OCR engine — check your internet connection and try again.'); return; }
        say('Reading your PDF…');
        try {
          const pdf = await window.pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
          const total = pdf.numPages;
          const n = Math.min(total, 5);
          const outDoc = await window.PDFLib.PDFDocument.create();
          const helv = await outDoc.embedFont(window.PDFLib.StandardFonts.Helvetica);
          let allText = '';
          for (let i = 1; i <= n; i++) {
            say('Reading page ' + i + ' of ' + n + '… <b>0%</b>');
            const page = await pdf.getPage(i);
            const vp1 = page.getViewport({ scale: 1 });
            const scale = Math.min(2, 1200 / vp1.width);
            const vp = page.getViewport({ scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.floor(vp.width);
            canvas.height = Math.floor(vp.height);
            await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
            const res = await window.Tesseract.recognize(canvas, lang, {
              logger: (m) => {
                if (m.status === 'recognizing text') {
                  say('Reading page ' + i + ' of ' + n + '… <b>' + Math.round(m.progress * 100) + '%</b>');
                }
              }
            });
            const text = (res.data.text || '').trim();
            if (text) allText += (allText ? '\n\n' : '') + text;
            const jpg = await outDoc.embedJpg(canvas.toDataURL('image/jpeg', 0.85));
            const newPage = outDoc.addPage([vp1.width, vp1.height]);
            newPage.drawImage(jpg, { x: 0, y: 0, width: vp1.width, height: vp1.height });
            const words = res.data.words || [];
            words.forEach((w) => {
              if (!w.text || !w.bbox) return;
              const h = (w.bbox.y1 - w.bbox.y0) / scale;
              if (h <= 0) return;
              const size = Math.max(4, Math.min(72, h));
              newPage.drawText(w.text, {
                x: w.bbox.x0 / scale,
                y: vp1.height - w.bbox.y1 / scale,
                size,
                font: helv,
                color: window.PDFLib.rgb(0, 0, 0),
                opacity: 0
              });
            });
          }
          $('oc-text').value = allText || 'No text could be read from these pages. Try a sharper scan with clear printed text.';
          const bytes = await outDoc.save();
          const base = fileName.replace(/\.pdf$/i, '');
          offerDownload(bytes, base + '-searchable.pdf', 'Done! ' + n + ' page' + (n > 1 ? 's' : '') + (total > 5 ? ' of ' + total : '') + ' OCRed into a searchable PDF.' + (allText ? '' : ' No text was found on these pages.'));
        } catch (e) {
          say('Sorry — the OCR failed. Check your internet connection (the language pack downloads on first use) and try again.');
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
        <title>OCR PDF Online — Make Scanned PDF Searchable | GetToolKaro</title>
        <meta name="description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta name="keywords" content={"ocr pdf, ocr pdf online, make pdf searchable, scanned pdf to searchable pdf, pdf ocr free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/ocr-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"OCR PDF Online — Make Scanned PDF Searchable"} />
        <meta property="og:description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/ocr-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"OCR PDF Online — Make Scanned PDF Searchable — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"OCR PDF Online — Make Scanned PDF Searchable"} />
        <meta name="twitter:description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"OCR PDF\", \"url\": \"https://gettoolskaro.com/tools/ocr-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is a searchable PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A searchable PDF looks exactly like the original scan, but it has a hidden layer of recognised text underneath each page image. That makes the text findable with Ctrl+F and copyable, just like a normal document.\"}}, {\"@type\": \"Question\", \"name\": \"How many pages can I OCR?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Up to 5 pages at a time, to keep the work fast on phones and slower computers. For a longer document, split it first with our Split PDF tool and OCR each part.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library — your PDF itself is never sent anywhere. Password-protected PDFs cannot be OCRed.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"OCR PDF\",\"item\":\"https://gettoolskaro.com/tools/ocr-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
