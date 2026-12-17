import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to PNG</div>\n<h1 class=\"page\">Convert PDF to PNG — Every Page as an Image</h1>\n<p class=\"lede\">Convert PDF to PNG and turn every page of your PDF into a PNG image — free, online, with no sign-up and no uploads. Your document never leaves your browser.</p>\n<p><b>Quick answer:</b> Convert PDF to PNG Online Free — Convert PDF to PNG free online — turn every document page into a sharp PNG image in seconds. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a> or the <a href=\"/tools/jpg-to-pdf/\">JPG to PDF</a>, and read our guide <a href=\"/blog/how-to-convert-pdf-to-png/\">How to Convert PDF to PNG Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"pp-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pp-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert PDF to PNG</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert PDF to PNG</h2>\n<p>Choose a document and press Convert PDF to PNG. Each page is rendered in your browser at about twice normal resolution and offered as a PNG download, one link per page. Nothing is uploaded to any server, so private documents stay private. Scanned pages convert just as well as text pages, because every page is rendered as an image. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Convert PDF to PNG — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert PDF to PNG?</h3><p>Choose a document and press Convert PDF to PNG. Every page is rendered in your browser and a download link appears for each page as a PNG image.</p></div>\n<div class=\"faq\"><h3>What quality are the PNG images?</h3><p>Each page is rendered at about twice normal resolution, so text and photos stay sharp enough to share, print or use in a presentation.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>PDF to PNG: Crisp Text and Transparent Backgrounds</h2><p>Choose PNG when sharpness matters more than size: screenshots of tables, certificates, diagrams, logos and pages with small fonts. PNG is lossless, so every letter edge stays exactly as it was in the PDF.</p><p>Files will be bigger than JPG \u2014 a detailed page can reach several megabytes. That is fine for a website hero image or a print insert, but heavy for email. Sharing photos of pages with family? <a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a> gives much smaller files. Rule of thumb: text and graphics, PNG; photos and sharing, JPG.</p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a><a href=\"/tools/jpg-to-pdf/\">JPG to PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/blog/how-to-convert-pdf-to-png/\">How to Convert PDF to PNG</a></div>\n</section>\n</div>";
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
      const f = $('pp-file').files[0];
      if (!f) { noFile(); return; }
      if (!window.pdfjsLib) { outEl.innerHTML = 'The PDF reader is still loading — please wait a few seconds and try again.'; show(outEl); return; }
      outEl.innerHTML = 'Reading your PDF…'; show(outEl);
      try {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
        const base = f.name.replace(/\.pdf$/i, '');
        let html = '<b>Done!</b> Your PDF has <b>' + pdf.numPages + '</b> page(s). Download each page as a PNG:<br><br>';
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width; canvas.height = viewport.height;
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
          const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
          html += dlLink(blob, base + '-page-' + n + '.png', 'Download page ' + n + ' (PNG)') + '<br>';
          outEl.innerHTML = html; show(outEl);
        }
        outEl.innerHTML = html + '<br>Tip: scanned or image-only pages convert just like text pages.';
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
        <title>Convert PDF to PNG Online Free | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to PNG free online — turn every PDF page into a sharp PNG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"convert pdf to png, pdf to png converter, pdf to image, convert pdf pages to png, pdf to png online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-png/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to PNG Online Free"} />
        <meta property="og:description" content={"Convert PDF to PNG free online — turn every PDF page into a sharp PNG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-png/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to PNG Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to PNG Online Free"} />
        <meta name="twitter:description" content={"Convert PDF to PNG free online — turn every PDF page into a sharp PNG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "PDF to PNG", "url": "https://gettoolskaro.com/tools/pdf-to-png/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert PDF to PNG free online — turn every PDF page into a sharp PNG image in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert PDF to PNG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Convert PDF to PNG. Every page is rendered in your browser and a download link appears for each page as a PNG image."}}, {"@type": "Question", "name": "What quality are the PNG images?", "acceptedAnswer": {"@type": "Answer", "text": "Each page is rendered at about twice normal resolution as a lossless PNG, so text and photos stay sharp enough to share, print or use in a presentation."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "PDF to PNG", "item": "https://gettoolskaro.com/tools/pdf-to-png/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-png/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
