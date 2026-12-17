import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Redact PDF</div>\n<h1 class=\"page\">Redact PDF — Black Out Sensitive Text</h1>\n<p class=\"lede\">Redact PDF files in your browser — drag a box over anything sensitive, or type a word to black out everywhere, then download the redacted PDF.</p>\n<p><b>Quick answer:</b> Redact PDF Online — Black Out Text Free — Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/pdf-merger/\">Merge PDF</a> and <a href=\"/tools/pdf-splitter/\">Split PDF</a> help with the rest — see our guide <a href=\"/blog/how-to-redact-pdf/\">How to Redact a PDF Online Free</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"rd-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rd-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rd-page\">Page to preview and mark</label>\n<input type=\"number\" id=\"rd-page\" value=\"1\" min=\"1\">\n<canvas id=\"rd-canvas\" style=\"display:none;max-width:100%;border:1px solid #ddd;border-radius:8px;margin-top:10px;cursor:crosshair;touch-action:none\"></canvas>\n<p id=\"rd-hint\" style=\"display:none;margin-top:8px\">Click and drag on the page to mark an area to black out. Marked areas are shown below.</p>\n<p id=\"rd-count\" style=\"margin-top:8px\">No areas marked yet.</p>\n<label for=\"rd-words\">Or redact these words on every page (comma separated)</label>\n<input type=\"text\" id=\"rd-words\" placeholder=\"e.g. confidential, salary\">\n<button class=\"btn alt\" id=\"rd-clear\" type=\"button\">Clear marked areas</button>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Redact &amp; Download PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Redact PDF Online</h2>\n<p>Choose your document and a page appears as a preview. Drag a box over anything sensitive — a name, an address, a bank number — or type words to black out on every page, then press Redact &amp; Download PDF. GetToolKaro covers each marked area with a solid black box and the redacted PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n<p><b>Please note:</b> redaction here draws opaque black boxes over the content, so it is hidden from view. The underlying text layer of the document is covered, not deleted — for legally certified redaction, use a dedicated desktop redaction tool.</p>\n</section>\n<section class=\"block\">\n<h2>How to Remove Lines from a PDF Free</h2>\n<p>Want to remove lines from a PDF free online? Open your file in this tool. Drag a black box over each line you want to hide. Or type a word, and every line with that word is covered. Then download the clean PDF in seconds.</p>\n<p>This covers a name, a number, or a full text line. It does not delete whole pages. To delete a full page, use the <a href=\"/tools/remove-pages/\">remove pages from PDF tool</a>. Please note: the line is hidden under a black box. The text layer below is covered, not deleted.</p>\n</section>\n<section class=\"block\">\n<h2>Redact PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I remove lines from a PDF free?</h3><p>Open the PDF in this tool and drag a black box over each line. Or type a word to cover every line with that word. Then download the file. It is free, with no sign-up and no uploads.</p></div>\n<div class=\"faq\"><h3>Does redaction permanently remove the text?</h3><p>No — this tool covers the marked areas with solid black boxes. So the content is hidden from view. But the underlying text layer is not deleted. It is right for sharing a document safely, not for certified legal redaction.</p></div>\n<div class=\"faq\"><h3>Can I redact more than one page?</h3><p>Yes. Boxes you draw apply to the page shown in the preview — change the page number to mark other pages. Words you type are blacked out on every page of the document.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The redaction happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected documents cannot be redacted.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/blog/how-to-redact-pdf/\">How to Redact a PDF</a></div>\n</section>\n</div>";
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
      let currentPage = 1;
      let renderScale = 1;
      let pageH = 0;
      let rects = [];
      let off = null;
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      const updateCount = () => {
        $('rd-count').textContent = rects.length
          ? rects.length + ' area' + (rects.length > 1 ? 's' : '') + ' marked for redaction.'
          : 'No areas marked yet.';
      };
      const redraw = (drag) => {
        const canvas = $('rd-canvas');
        const ctx = canvas.getContext('2d');
        if (off) ctx.drawImage(off, 0, 0);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
        rects.filter((r) => r.page === currentPage).forEach((r) => {
          ctx.fillStyle = 'rgba(0,0,0,0.85)';
          ctx.fillRect(r.cx, r.cy, r.cw, r.ch);
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2;
          ctx.strokeRect(r.cx, r.cy, r.cw, r.ch);
        });
        if (drag) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(drag.cx, drag.cy, drag.cw, drag.ch);
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2;
          ctx.strokeRect(drag.cx, drag.cy, drag.cw, drag.ch);
        }
      };
      const renderPage = async (n) => {
        if (!pdfBytes || !window.pdfjsLib) return;
        try {
          const pdf = await window.pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
          currentPage = Math.max(1, Math.min(n, pdf.numPages));
          const page = await pdf.getPage(currentPage);
          const vp1 = page.getViewport({ scale: 1 });
          renderScale = Math.min(1.5, 520 / vp1.width);
          pageH = vp1.height;
          const vp = page.getViewport({ scale: renderScale });
          const canvas = $('rd-canvas');
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          canvas.style.display = 'block';
          $('rd-hint').style.display = '';
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
          off = document.createElement('canvas');
          off.width = canvas.width;
          off.height = canvas.height;
          off.getContext('2d').drawImage(canvas, 0, 0);
          redraw(null);
        } catch (e) { /* preview is a bonus; redaction itself uses pdf-lib */ }
      };
      $('rd-file').addEventListener('change', async () => {
        await libsReady.catch(() => {});
        const f = $('rd-file').files[0];
        if (!f) return;
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Reading your PDF…');
        rects = [];
        updateCount();
        try {
          pdfBytes = await f.arrayBuffer();
          const doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          pageCount = doc.getPageCount();
          $('rd-page').max = pageCount;
          $('rd-page').value = 1;
          say('Loaded <b>' + esc(f.name) + '</b> — ' + pageCount + ' page' + (pageCount > 1 ? 's' : '') + '. Drag a box over anything sensitive, or type words to redact.');
          renderPage(1);
        } catch (e) {
          pdfBytes = null;
          say('Could not read this PDF — it may be password-protected or damaged.');
        }
      });
      $('rd-page').addEventListener('change', () => {
        const n = parseInt($('rd-page').value, 10) || 1;
        renderPage(n);
      });
      $('rd-clear').addEventListener('click', () => {
        rects = [];
        updateCount();
        redraw(null);
      });
      const canvas = $('rd-canvas');
      let dragStart = null;
      let dragCur = null;
      const pos = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      };
      canvas.addEventListener('pointerdown', (e) => {
        if (!pdfBytes) return;
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        dragStart = pos(e);
        dragCur = null;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragStart) return;
        const p = pos(e);
        dragCur = {
          cx: Math.min(dragStart.x, p.x), cy: Math.min(dragStart.y, p.y),
          cw: Math.abs(p.x - dragStart.x), ch: Math.abs(p.y - dragStart.y)
        };
        redraw(dragCur);
      });
      canvas.addEventListener('pointerup', (e) => {
        if (!dragStart) return;
        const p = pos(e);
        const cx = Math.min(dragStart.x, p.x);
        const cy = Math.min(dragStart.y, p.y);
        const cw = Math.abs(p.x - dragStart.x);
        const ch = Math.abs(p.y - dragStart.y);
        dragStart = null;
        dragCur = null;
        if (cw > 3 && ch > 3) {
          rects.push({
            page: currentPage, cx, cy, cw, ch,
            x: cx / renderScale,
            y: pageH - (cy + ch) / renderScale,
            w: cw / renderScale, h: ch / renderScale
          });
          updateCount();
        }
        redraw(null);
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        const words = $('rd-words').value.split(',').map((w) => w.trim()).filter(Boolean);
        say('Redacting…');
        try {
          let all = rects.slice();
          if (words.length && window.pdfjsLib) {
            const pdf = await window.pdfjsLib.getDocument({ data: pdfBytes.slice(0) }).promise;
            for (let p = 1; p <= pdf.numPages; p++) {
              const page = await pdf.getPage(p);
              const tc = await page.getTextContent();
              tc.items.forEach((item) => {
                if (!item.str) return;
                const lower = item.str.toLowerCase();
                if (!words.some((w) => lower.includes(w.toLowerCase()))) return;
                // item.transform is in PDF user space (y up from the bottom):
                // [a,b,c,d,e,f] -> e = x from left, f = baseline y from bottom.
                const t = item.transform;
                all.push({
                  page: p,
                  x: t[4] - 1,
                  y: t[5] - 2,
                  w: item.width + 2,
                  h: item.height + 3
                });
              });
            }
          }
          if (!all.length) {
            const url = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }));
            say('Mark an area on the preview first (click and drag on the page) or type words to redact. No redaction was applied — <a href="' + url + '" download="original.pdf">download your original PDF unchanged</a>.');
            return;
          }
          const doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          all.forEach((r) => {
            if (r.page < 1 || r.page > doc.getPageCount()) return;
            doc.getPage(r.page - 1).drawRectangle({
              x: r.x, y: r.y, width: r.w, height: r.h,
              color: window.PDFLib.rgb(0, 0, 0)
            });
          });
          const bytes = await doc.save();
          offerDownload(bytes, 'redacted.pdf', 'Done! ' + all.length + ' area' + (all.length > 1 ? 's' : '') + ' blacked out.');
        } catch (e) {
          say('Sorry — the redaction failed. The file may be password-protected or damaged.');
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
        <title>Redact PDF Online — Black Out Text Free | GetToolKaro</title>
        <meta name="description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta name="keywords" content={"redact pdf, black out pdf text, pdf redaction online, hide text in pdf, redact pdf free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/redact-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Redact PDF Online — Black Out Text Free"} />
        <meta property="og:description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/redact-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Redact PDF Online — Black Out Text Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Redact PDF Online — Black Out Text Free"} />
        <meta name="twitter:description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Redact PDF\", \"url\": \"https://gettoolskaro.com/tools/redact-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I remove lines from a PDF free?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Open the PDF in this tool and drag a black box over each line, or type a word to cover every line with that word, then download the file. It is free, with no sign-up and no uploads.\"}}, {\"@type\": \"Question\", \"name\": \"Does redaction permanently remove the text?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this tool covers the marked areas with solid black boxes, so the content is hidden from view, but the underlying text layer is not deleted. It is right for sharing a document safely, not for certified legal redaction.\"}}, {\"@type\": \"Question\", \"name\": \"Can I redact more than one page?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Boxes you draw apply to the page shown in the preview — change the page number to mark other pages. Words you type are blacked out on every page of the document.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The redaction happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected PDFs cannot be redacted.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Redact PDF\",\"item\":\"https://gettoolskaro.com/tools/redact-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
