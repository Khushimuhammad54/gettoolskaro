import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF Forms</div>\n<h1 class=\"page\">Fill PDF Forms Online — Free &amp; Private</h1>\n<p class=\"lede\">Fill PDF forms online without printing or scanning — complete the fields in your PDF right in your browser, then download the filled form.</p>\n<p><b>Quick answer:</b> Fill PDF Forms Online — Free PDF Form Filler — Fill PDF forms online free: complete fillable AcroForm fields in your browser, or create a simple filled form document. No sign-up, no uploads, fully private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/sign-pdf/\">Sign PDF</a> and the <a href=\"/tools/edit-pdf/\">Edit PDF</a> — and our guide <a href=\"/blog/how-to-fill-pdf-forms/\">How to Fill PDF Forms Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"pf-file\">Choose a PDF form</label>\n<input type=\"file\" id=\"pf-file\" accept=\"application/pdf,.pdf\">\n<div id=\"pf-fields\" style=\"margin-top:10px\">Choose a document to see its fillable fields here.</div>\n<div id=\"pf-builtin\" style=\"display:none;margin-top:10px\">\n<p><b>This PDF has no fillable fields.</b> Fill in the details below and we will create a new filled form PDF for you.</p>\n<label for=\"pf-name\">Full name</label>\n<input type=\"text\" id=\"pf-name\" placeholder=\"Your full name\">\n<label for=\"pf-date\">Date</label>\n<input type=\"date\" id=\"pf-date\">\n<label for=\"pf-sign\">Signature (type your name)</label>\n<input type=\"text\" id=\"pf-sign\" placeholder=\"Type your name as a signature\">\n</div>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Fill &amp; Download PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Fill PDF Forms Online</h2>\n<p>Choose your document form and GetToolKaro reads its fillable fields — text boxes, tick boxes and drop-downs — and shows them as a simple form. Type your answers, press Fill &amp; Download PDF, and the completed form downloads instantly. If your document has no fillable fields at all, you can still fill in a small built-in form (name, date and signature) and download a new filled PDF. Everything happens on your own device — your form and your answers are never uploaded to a server.</p>\n</section>\n<section class=\"block\">\n<h2>PDF Forms — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>What if my PDF has no fillable fields?</h3><p>Some documents are just printed pages with no interactive fields. In that case this tool shows a small built-in form — name, date and signature — and creates a new filled form PDF from your answers.</p></div>\n<div class=\"faq\"><h3>Is my form data uploaded anywhere?</h3><p>No. The form is filled entirely inside your browser on your own device. Your answers never leave your phone or computer.</p></div>\n<div class=\"faq\"><h3>Can I sign the form?</h3><p>You can type your name as a signature in the built-in form. For a handwritten signature drawn on the page, use our Sign PDF tool instead.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/blog/how-to-fill-pdf-forms/\">How to Fill PDF Forms Online</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
      let pdfBytes = null;
      let doc = null;
      let fieldRefs = [];
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      $('pf-date').valueAsDate = new Date();
      $('pf-file').addEventListener('change', async () => {
        await libsReady.catch(() => {});
        const f = $('pf-file').files[0];
        if (!f) return;
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Reading your PDF…');
        fieldRefs = [];
        $('pf-builtin').style.display = 'none';
        try {
          pdfBytes = await f.arrayBuffer();
          doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          const form = doc.getForm();
          const fields = form.getFields();
          const box = $('pf-fields');
          if (!fields.length) {
            box.innerHTML = 'This PDF has no fillable fields — use the built-in form below instead.';
            $('pf-builtin').style.display = '';
            say('Loaded <b>' + esc(f.name) + '</b> — it has no fillable fields, so fill in the built-in form below.');
            return;
          }
          let html = '<p><b>' + fields.length + ' fillable field' + (fields.length > 1 ? 's' : '') + ' found.</b> Fill them in, then press Fill &amp; Download PDF.</p>';
          fields.forEach((fld, i) => {
            const name = fld.getName() || ('Field ' + (i + 1));
            const type = fld.constructor.name;
            html += '<label for="pf-f' + i + '">' + esc(name) + '</label>';
            if (type === 'PDFCheckBox') {
              html += '<input type="checkbox" id="pf-f' + i + '"' + (fld.isChecked() ? ' checked' : '') + '>';
            } else if (type === 'PDFDropdown' || type === 'PDFRadioGroup') {
              const opts = fld.getOptions();
              const curRaw = fld.getSelected();
              const cur = Array.isArray(curRaw) ? curRaw : (curRaw ? [curRaw] : []);
              html += '<select id="pf-f' + i + '">' + opts.map((o) => '<option value="' + esc(o) + '"' + (cur && cur[0] === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
            } else if (type === 'PDFTextField') {
              html += '<input type="text" id="pf-f' + i + '" value="' + esc(fld.getText() || '') + '">';
            } else {
              html += '<input type="text" id="pf-f' + i + '" value="" disabled>';
            }
          });
          box.innerHTML = html;
          fieldRefs = fields.map((fld, i) => ({ fld, el: $('pf-f' + i) }));
          say('Loaded <b>' + esc(f.name) + '</b> — ' + fields.length + ' fillable field' + (fields.length > 1 ? 's' : '') + ' found.');
        } catch (e) {
          pdfBytes = null; doc = null; fieldRefs = [];
          say('Could not read this PDF — it may be password-protected or damaged.');
        }
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes || !doc) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Filling your form…');
        try {
          if (fieldRefs.length) {
            const form = doc.getForm();
            fieldRefs.forEach(({ fld, el }) => {
              if (!el) return;
              const type = fld.constructor.name;
              if (type === 'PDFTextField') { fld.setText(el.value); }
              else if (type === 'PDFCheckBox') { if (el.checked) fld.check(); else fld.uncheck(); }
              else if (type === 'PDFDropdown' || type === 'PDFRadioGroup') { if (el.value) fld.select(el.value); }
            });
            form.updateFieldAppearances();
            const bytes = await doc.save();
            offerDownload(bytes, 'filled-form.pdf', 'Done! Your form is filled.');
          } else {
            const name = $('pf-name').value || '';
            const date = $('pf-date').value || '';
            const sign = $('pf-sign').value || '';
            const nd = await window.PDFLib.PDFDocument.create();
            const font = await nd.embedFont(window.PDFLib.StandardFonts.Helvetica);
            const bold = await nd.embedFont(window.PDFLib.StandardFonts.HelveticaBold);
            const page = nd.addPage([595.28, 841.89]);
            page.drawText('Filled Form', { x: 50, y: 780, size: 22, font: bold });
            page.drawText('Full name:', { x: 50, y: 730, size: 13, font: bold });
            page.drawText(name || '—', { x: 50, y: 705, size: 13, font });
            page.drawText('Date:', { x: 50, y: 665, size: 13, font: bold });
            page.drawText(date || '—', { x: 50, y: 640, size: 13, font });
            page.drawText('Signature:', { x: 50, y: 600, size: 13, font: bold });
            page.drawText(sign || '—', { x: 50, y: 575, size: 16, font });
            page.drawLine({ start: { x: 50, y: 565 }, end: { x: 300, y: 565 }, thickness: 1 });
            const bytes = await nd.save();
            offerDownload(bytes, 'filled-form.pdf', 'Done! Your filled form PDF is ready.');
          }
        } catch (e) {
          say('Sorry — filling the form failed. The file may be password-protected or damaged.');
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
        <title>Fill PDF Forms Online — Free PDF Form Filler | GetToolKaro</title>
        <meta name="description" content={"Fill PDF forms online free: complete fillable AcroForm fields in your browser, or create a simple filled form PDF. No sign-up, no uploads, fully private."} />
        <meta name="keywords" content={"pdf forms, fill pdf form online, pdf form filler, fillable pdf, fill pdf online free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-forms/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Fill PDF Forms Online — Free PDF Form Filler"} />
        <meta property="og:description" content={"Fill PDF forms online free: complete fillable AcroForm fields in your browser, or create a simple filled form PDF. No sign-up, no uploads — filled privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-forms/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Fill PDF Forms Online — Free PDF Form Filler — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Fill PDF Forms Online — Free PDF Form Filler"} />
        <meta name="twitter:description" content={"Fill PDF forms online free: complete fillable AcroForm fields in your browser, or create a simple filled form PDF. No sign-up, no uploads — filled privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF Forms\", \"url\": \"https://gettoolskaro.com/tools/pdf-forms/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Fill PDF forms online free: complete fillable AcroForm fields in your browser, or create a simple filled form PDF. No sign-up, no uploads — filled privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What if my PDF has no fillable fields?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Some PDFs are just printed pages with no interactive fields. In that case this tool shows a small built-in form — name, date and signature — and creates a new filled form PDF from your answers.\"}}, {\"@type\": \"Question\", \"name\": \"Is my form data uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The form is filled entirely inside your browser on your own device. Your answers never leave your phone or computer.\"}}, {\"@type\": \"Question\", \"name\": \"Can I sign the form?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You can type your name as a signature in the built-in form. For a handwritten signature drawn on the page, use our Sign PDF tool instead.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PDF Forms\",\"item\":\"https://gettoolskaro.com/tools/pdf-forms/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
