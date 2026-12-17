import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to TXT</div>\n<h1 class=\"page\">Convert PDF to TXT — Extract Text from PDF</h1>\n<p class=\"lede\">Convert PDF to TXT and extract the text from any PDF into a plain text file — free, online, with no sign-up and no uploads. Your document never leaves your browser.</p>\n<p><b>Quick answer:</b> Convert PDF to TXT Online Free — Convert PDF to TXT free online — extract the text from any document into a plain text file. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>Pair it with the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> or the <a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a>. For the full method, read our guide <a href=\"/blog/how-to-convert-pdf-to-txt/\">How to Convert PDF to TXT Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"pt-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pt-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Extract Text</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert PDF to TXT</h2>\n<p>Choose a document and press Extract Text. The text of every page is read in your browser and shown on the page, ready to copy or download as a .txt file. Nothing is uploaded to any server. Scanned, image-only documents contain no text to extract — for those, use OCR first. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Convert PDF to TXT — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert PDF to TXT?</h3><p>Choose a document and press Extract Text. The text of every page is read in your browser and shown on the page, with a download link for a .txt file.</p></div>\n<div class=\"faq\"><h3>Will the extracted text keep the layout?</h3><p>No. TXT is plain text, so fonts, columns and images are not kept — only the words, in reading order. For formatted documents, use the document to Word converter instead.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/blog/how-to-convert-pdf-to-txt/\">How to Convert PDF to TXT</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    const loadScript = (src) => new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.appendChild(s);
      added.push(s);
    });
    SCRIPTS.forEach((item) => { if (item.src) loadScript(item.src); });
    const $ = (id) => document.getElementById(id);
    const show = (el) => { if (el) el.classList.add('show'); };
    const fmtSize = (b) => b > 1048576 ? (b / 1048576).toFixed(2) + ' MB' : (b / 1024).toFixed(1) + ' KB';
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const dlLink = (blob, name, label) => {
      const url = URL.createObjectURL(blob);
      return '<a href="' + url + '" download="' + name + '">' + label + '</a>';
    };
    const outEl = $('tk-out');
    const needLib = () => {
      if (!window.PDFLib) { outEl.innerHTML = 'The PDF engine is still loading — please wait a few seconds and try again.'; show(outEl); return false; }
      return true;
    };
    const noFile = () => { outEl.innerHTML = 'Please choose a PDF file first.'; show(outEl); };
    const loadPdf = async (file) => {
      try { return await PDFLib.PDFDocument.load(await file.arrayBuffer()); }
      catch (e) { outEl.innerHTML = 'Could not read <b>' + esc(file.name) + '</b> — it may be password-protected or damaged.'; show(outEl); return null; }
    };
    $('tk-process').addEventListener('click', async () => {
      const f = $('pt-file').files[0];
      if (!f) { noFile(); return; }
      if (!window.pdfjsLib) { outEl.innerHTML = 'The PDF reader is still loading — please wait a few seconds and try again.'; show(outEl); return; }
      outEl.innerHTML = 'Reading your PDF…'; show(outEl);
      try {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
        const base = f.name.replace(/\.pdf$/i, '');
        let text = '';
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          const tc = await page.getTextContent();
          const pageText = tc.items.map((it) => it.str).join(' ');
          text += (n > 1 ? '\n\n--- Page ' + n + ' ---\n\n' : '') + pageText;
        }
        if (!text.trim()) { outEl.innerHTML = 'No text was found in this PDF. It may be a scanned, image-only PDF — try the <a href="/tools/pdf-to-word/">PDF to Word converter</a> or the OCR tool instead.'; show(outEl); return; }
        const blob = new Blob([text], { type: 'text/plain' });
        outEl.innerHTML = '<b>Done!</b> Extracted text from <b>' + pdf.numPages + '</b> page(s) — ' + text.length.toLocaleString() + ' characters.<br><br>' + dlLink(blob, base + '.txt', 'Download as .txt file') + '<br><br><textarea readonly rows="12" style="width:100%">' + esc(text) + '</textarea>';
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — this PDF could not be read. It may be password-protected or damaged.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Convert PDF to TXT Online Free | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"convert pdf to txt, pdf to txt, pdf to text, extract text from pdf, pdf to txt online, pdf to text converter"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-txt/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to TXT Online Free"} />
        <meta property="og:description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-txt/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to TXT Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to TXT Online Free"} />
        <meta name="twitter:description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "PDF to TXT", "url": "https://gettoolskaro.com/tools/pdf-to-txt/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert PDF to TXT?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Extract Text. The text of every page is read in your browser and shown on the page, with a download link for a .txt file."}}, {"@type": "Question", "name": "Will the extracted text keep the layout?", "acceptedAnswer": {"@type": "Answer", "text": "No. TXT is plain text, so fonts, columns and images are not kept — only the words, in reading order. For formatted documents, use the PDF to Word converter instead."}}, {"@type": "Question", "name": "Why did my PDF produce no text?", "acceptedAnswer": {"@type": "Answer", "text": "Some PDFs are scanned images with no text layer. This tool can only extract text that exists in the file; for scanned pages, use the OCR PDF tool first."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "PDF to TXT", "item": "https://gettoolskaro.com/tools/pdf-to-txt/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-txt/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
