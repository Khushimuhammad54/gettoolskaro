import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Compress PDF</div>\n<h1 class=\"page\">Compress PDF Online — Smaller File, Same Quality</h1>\n<p class=\"lede\">Compress PDF online and shrink a large PDF to a smaller file in seconds — free, with no sign-up and no uploads. Your document never leaves your browser.</p>\n<p><b>Quick answer:</b> Compress PDF — Reduce PDF File Size Free — Compress PDF online free — shrink your document file size in seconds, right in your browser. No sign-up, no uploads, your files stay private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/pdf-merger/\">Merge PDF</a> and the <a href=\"/tools/organize-pdf/\">Organize PDF</a> — and our guide <a href=\"/blog/how-to-compress-pdf/\">How to Compress PDF Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"cmp-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"cmp-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Compress PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Compress PDF Online</h2>\n<p>Choose a document and press Compress PDF. GetToolKaro re-saves the file in your browser with optimised object streams and strips the document metadata, then shows you the original and new file sizes so you can see exactly what was saved. Nothing is uploaded to any server, so private documents stay private. A PDF that is already well optimised may shrink very little — the tool tells you the before and after sizes. Password-protected documents cannot be processed.</p>\n</section>\n<section class=\"block\">\n<h2>Compress PDF Online — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I compress a PDF online?</h3><p>Choose a document and press Compress PDF. GetToolKaro re-saves it in your browser with optimised object streams and stripped metadata, then shows the original and new sizes with a download link for the smaller file.</p></div>\n<div class=\"faq\"><h3>Will compressing reduce my PDF quality?</h3><p>No — this tool re-saves the file without changing the text or images, so quality stays the same. Already-optimised documents may shrink very little, and the tool shows you the before and after sizes so you can judge the result.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The compression happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Watch the Video Tutorial</h2><p>Watch how to compress a PDF free online on the GetToolKaro YouTube channel. <a href=\"https://www.youtube.com/watch?v=0HSl3n5sO9g\" target=\"_blank\" rel=\"noopener\">Watch on YouTube \u2192</a></p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/remove-pages/\">Remove Pages from PDF</a><a href=\"/blog/how-to-compress-pdf/\">How to Compress a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
      const f = $('cmp-file').files[0];
      if (!f) { noFile(); return; }
      if (!needLib()) return;
      outEl.innerHTML = 'Compressing your PDF…'; show(outEl);
      const src = await loadPdf(f);
      if (!src) return;
      try {
        src.setTitle(''); src.setAuthor(''); src.setSubject(''); src.setKeywords([]); src.setProducer(''); src.setCreator('');
        const bytes = await src.save({ useObjectStreams: true });
        const before = f.size, after = bytes.length;
        const saved = before - after;
        const pct = before > 0 ? Math.max(0, Math.round(saved / before * 100)) : 0;
        const base = f.name.replace(/\.pdf$/i, '');
        const note = after >= before ? ' This PDF was already well optimised, so the re-saved file is about the same size — quality is unchanged.' : '';
        outEl.innerHTML = '<b>Done!</b> Original: <b>' + fmtSize(before) + '</b> → Compressed: <b>' + fmtSize(after) + '</b> (' + pct + '% smaller).' + note + '<br><br>' + dlLink(new Blob([bytes], { type: 'application/pdf' }), base + '-compressed.pdf', 'Download compressed PDF');
        show(outEl);
      } catch (e) { outEl.innerHTML = 'Sorry — the compression failed. The file may be too large for your device memory.'; show(outEl); }
    });
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Compress PDF — Reduce PDF File Size Free | GetToolKaro</title>
        <meta name="description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"compress pdf online, reduce pdf size, compress pdf free, shrink pdf file size, pdf compressor"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/compress-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Compress PDF — Reduce PDF File Size Free"} />
        <meta property="og:description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/compress-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Compress PDF — Reduce PDF File Size Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Compress PDF — Reduce PDF File Size Free"} />
        <meta name="twitter:description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Compress PDF", "url": "https://gettoolskaro.com/tools/compress-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I compress a PDF online?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Compress PDF. GetToolKaro re-saves it in your browser with optimised object streams and stripped metadata, then shows the original and new sizes with a download link for the smaller file."}}, {"@type": "Question", "name": "Will compressing reduce my PDF quality?", "acceptedAnswer": {"@type": "Answer", "text": "No — this tool re-saves the file without changing the text or images, so quality stays the same. Already-optimised PDFs may shrink very little, and the tool shows you the before and after sizes so you can judge the result."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The compression happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Compress PDF", "item": "https://gettoolskaro.com/tools/compress-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/compress-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"VideoObject\", \"name\": \"Compress PDF Free Online\", \"description\": \"Watch how to compress a PDF free online on the GetToolKaro YouTube channel.\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/0HSl3n5sO9g/hqdefault.jpg\", \"uploadDate\": \"2026-12-16\", \"embedUrl\": \"https://www.youtube.com/embed/0HSl3n5sO9g\", \"contentUrl\": \"https://www.youtube.com/watch?v=0HSl3n5sO9g\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
