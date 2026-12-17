import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to PDF/A</div>\n<h1 class=\"page\">Convert PDF to PDFA — Archival Format</h1>\n<p class=\"lede\">Convert PDF to PDFA for long-term archiving — your file is re-saved with embedded metadata (title, author and creation date) so it stays readable for years.</p>\n<p><b>Quick answer:</b> Convert PDF to PDFA Online — Archival PDF — Convert PDF to PDFA free online: re-save your document with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/pdf-merger/\">Merge PDF</a> and <a href=\"/tools/compress-pdf/\">Compress PDF</a> help with the rest — see our guide <a href=\"/blog/how-to-convert-pdf-to-pdfa/\">Convert PDF to PDF/A Online Free</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"pa-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pa-file\" accept=\"application/pdf,.pdf\">\n<label for=\"pa-title\">Document title (saved in the metadata)</label>\n<input type=\"text\" id=\"pa-title\" value=\"My Document\">\n<label for=\"pa-author\">Author (saved in the metadata)</label>\n<input type=\"text\" id=\"pa-author\" value=\"GetToolKaro\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF/A</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert PDF to PDFA</h2>\n<p>Choose your document, check the title and author that will be stored with it, then press Convert to PDF/A. GetToolKaro re-saves the file as PDF/A (also written PDFA) with an embedded XMP metadata packet — Dublin Core title and creator, plus document information — so archives and libraries can catalogue it properly. The pages themselves are unchanged. Everything happens on your own device — your file is never uploaded to a server.</p>\n<p><b>Please note:</b> this produces an archival-ready PDF with embedded metadata. It is not a certified PDF/A conformance level — full PDF/A certification also requires embedded fonts and a colour profile, which this free browser tool does not add.</p>\n</section>\n<section class=\"block\">\n<h2>Convert PDF to PDFA — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>Is this a certified PDF/A file?</h3><p>No. This tool re-saves your document with embedded XMP metadata (title, author, creation date) for long-term archiving. Certified PDF/A conformance also needs embedded fonts and a colour profile, which this browser tool does not add.</p></div>\n<div class=\"faq\"><h3>What changes in my PDF?</h3><p>Only the metadata: the title, author, creator and dates are stored in the file. And an XMP metadata packet is embedded. The pages, text and images are unchanged.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected documents cannot be converted.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/compress-pdf/\">Compress PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-convert-pdf-to-pdfa/\">How to Convert PDF to PDF/A</a></div>\n</section>\n</div>";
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
      let fileName = 'document.pdf';
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const escXml = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      $('pa-file').addEventListener('change', async () => {
        await libsReady.catch(() => {});
        const f = $('pa-file').files[0];
        if (!f) return;
        fileName = f.name;
        try {
          pdfBytes = await f.arrayBuffer();
          say('Loaded <b>' + esc(f.name) + '</b> — press Convert to PDF/A.');
        } catch (e) {
          pdfBytes = null;
          say('Could not read this file.');
        }
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        const title = $('pa-title').value || 'My Document';
        const author = $('pa-author').value || 'GetToolKaro';
        say('Converting to archival PDF…');
        try {
          const doc = await window.PDFLib.PDFDocument.load(pdfBytes.slice(0));
          const now = new Date();
          doc.setTitle(title);
          doc.setAuthor(author);
          doc.setCreator('GetToolKaro');
          doc.setProducer('GetToolKaro PDF to PDF/A');
          doc.setCreationDate(now);
          doc.setModificationDate(now);
          const xmp = '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>\n' +
            '<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="GetToolKaro">\n' +
            '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n' +
            '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmp="http://ns.adobe.com/xap/1.0/">\n' +
            '<dc:title><rdf:Alt><rdf:li xml:lang="x-default">' + escXml(title) + '</rdf:li></rdf:Alt></dc:title>\n' +
            '<dc:creator><rdf:Seq><rdf:li>' + escXml(author) + '</rdf:li></rdf:Seq></dc:creator>\n' +
            '<xmp:CreatorTool>GetToolKaro</xmp:CreatorTool>\n' +
            '<xmp:CreateDate>' + now.toISOString() + '</xmp:CreateDate>\n' +
            '</rdf:Description>\n</rdf:RDF>\n</x:xmpmeta>\n<?xpacket end="w"?>';
          const stream = doc.context.flateStream(xmp, {
            Type: window.PDFLib.PDFName.of('Metadata'),
            Subtype: window.PDFLib.PDFName.of('XML')
          });
          doc.catalog.set(window.PDFLib.PDFName.of('Metadata'), doc.context.register(stream));
          const bytes = await doc.save();
          const base = fileName.replace(/\.pdf$/i, '');
          offerDownload(bytes, base + '-pdfa.pdf', 'Done! Your PDF was re-saved with embedded archival metadata.');
        } catch (e) {
          say('Sorry — the conversion failed. The file may be password-protected or damaged.');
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
        <title>Convert PDF to PDFA Online — Archival PDF | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to PDFA free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta name="keywords" content={"convert pdf to pdfa, pdf to pdf/a, pdf/a converter, archival pdf, pdfa online free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-pdfa/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to PDFA Online — Archival PDF"} />
        <meta property="og:description" content={"Convert PDF to PDFA free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-pdfa/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to PDFA Online — Archival PDF — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to PDFA Online — Archival PDF"} />
        <meta name="twitter:description" content={"Convert PDF to PDFA free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF to PDF/A\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-pdfa/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert PDF to PDF/A free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is this a certified PDF/A file?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. This tool re-saves your PDF with embedded XMP metadata (title, author, creation date) for long-term archiving. Certified PDF/A conformance also needs embedded fonts and a colour profile, which this browser tool does not add.\"}}, {\"@type\": \"Question\", \"name\": \"What changes in my PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only the metadata: the title, author, creator and dates are stored in the file, and an XMP metadata packet is embedded. The pages, text and images are unchanged.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected PDFs cannot be converted.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PDF to PDF/A\",\"item\":\"https://gettoolskaro.com/tools/pdf-to-pdfa/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
