import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Merge PDF</div>\n<h1 class=\"page\">Merge PDF</h1>\n<p class=\"lede\">Combine two or more PDFs into a single document.</p>\n<div class=\"toolbox\">\n<label for=\"pm-file\">Choose two or more PDF files</label>\n<input type=\"file\" id=\"pm-file\" accept=\"application/pdf,.pdf\" multiple>\n<button class=\"btn\" id=\"pm-btn\" type=\"button\">Merge PDFs</button>\n<div class=\"result\" id=\"pm-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How the Merge PDF Works</summary>\n<p>Select your documents (hold Ctrl, or tap to pick several), then press Merge documents. GetToolKaro reads each document on your own device and joins the pages in the order the files were selected — the first file's pages come first. The combined PDF downloads instantly. Nothing is uploaded to any server, so private documents stay private.</p>\n<p><a href=\"/blog/how-to-merge-pdf-files/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I merge PDF files?</h3><p>Choose two or more documents, then press Merge documents. The files are joined in the order you selected them, and the combined PDF downloads instantly.</p></div>\n<div class=\"faq\"><h3>Are my PDF files uploaded to a server?</h3><p>No. The merging happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n<div class=\"faq\"><h3>Is there a limit on file size or number of files?</h3><p>There is no GetToolKaro limit. Very large files depend on your device's memory — if a merge fails, try fewer or smaller files. Password-protected documents cannot be merged.</p></div>\n<div class=\"faq\"><h3>Is this PDF merger free?</h3><p>Yes — this PDF merger is completely free with no sign-up. Merge as many documents as you like, right in your browser.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/files-to-zip/\">Files to ZIP</a><a href=\"/tools/compress-pdf/\">Compress PDF</a><a href=\"/tools/organize-pdf/\">Organize PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    for (const item of SCRIPTS) {
      const s = document.createElement('script');
      if (item.src) { s.src = item.src; s.async = false; }
      else { s.textContent = item.code; }
      document.body.appendChild(s);
      added.push(s);
    }
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Merge PDF — Combine PDF Files into One | GetToolKaro</title>
        <meta name="description" content={"Merge PDF files free online: combine two or more PDFs into a single document, in the order you choose. No sign-up, no uploads."} />
        <meta name="keywords" content={"merge pdf, combine pdf, join pdf files, pdf merger online free, merge pdf files into one"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-merger/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Merge PDF — Combine PDF Files into One"} />
        <meta property="og:description" content={"Merge PDF files free online: combine two or more PDFs into a single document, in the order you choose. No sign-up, no uploads — merged privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-merger/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Merge PDF — Combine PDF Files into One — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Merge PDF — Combine PDF Files into One"} />
        <meta name="twitter:description" content={"Merge PDF files free online: combine two or more PDFs into a single document, in the order you choose. No sign-up, no uploads — merged privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF Merger\", \"url\": \"https://gettoolskaro.com/tools/pdf-merger/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Merge PDF files free online: combine two or more PDFs into a single document, in the order you choose. No sign-up, no uploads — merged privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do I merge PDF files?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Choose two or more PDF files, then press Merge PDFs. The files are joined in the order you selected them, and the combined PDF downloads instantly.\"}},{\"@type\":\"Question\",\"name\":\"Are my PDF files uploaded to a server?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The merging happens entirely inside your browser on your own device. Your documents never leave your phone or computer.\"}},{\"@type\":\"Question\",\"name\":\"Is there a limit on file size or number of files?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"There is no GetToolKaro limit. Very large files depend on your device's memory — if a merge fails, try fewer or smaller files. Password-protected PDFs cannot be merged.\"}},{\"@type\":\"Question\",\"name\":\"Is this PDF merger free?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this PDF merger is completely free with no sign-up. Merge as many PDF files as you like, right in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Merge PDF\",\"item\":\"https://gettoolskaro.com/tools/pdf-merger/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
