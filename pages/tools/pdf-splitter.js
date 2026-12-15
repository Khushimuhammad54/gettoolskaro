import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Split PDF</div>\n<h1 class=\"page\">Split PDF — Extract the Pages You Need</h1>\n<p class=\"lede\">Pull a page range out of a big PDF, or split a document into one file per page — handy for forms, chapters and single-page sharing. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-split-pdf/\">how to Split a PDF Into Separate Pages</a>.</p>\n<p><b>Quick answer:</b> Split PDF — Extract Pages or Split into Pages — Split PDF files free online: extract a page range into a new document, or split a document into one file per page. No sign-up, no uploads. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/pdf-merger/\">Merge PDF</a> and <a href=\"/tools/pdf-to-word/\">PDF to Word</a> help with the rest — see our guide <a href=\"/blog/how-to-split-pdf/\">How to Split a PDF Into Separate Pages</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"ps-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"ps-file\" accept=\"application/pdf,.pdf\">\n<label for=\"ps-mode\">What do you want?</label>\n<select id=\"ps-mode\">\n<option value=\"range\">Extract a page range into one PDF</option>\n<option value=\"singles\">Split into single pages (downloads a ZIP)</option>\n</select>\n<div id=\"ps-range\">\n<label for=\"ps-from\">From page</label>\n<input type=\"number\" id=\"ps-from\" min=\"1\" value=\"1\">\n<label for=\"ps-to\">To page</label>\n<input type=\"number\" id=\"ps-to\" min=\"1\" value=\"1\">\n</div>\n<button class=\"btn\" id=\"ps-btn\" type=\"button\">Split PDF</button>\n<div class=\"result\" id=\"ps-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How the Split PDF Works</h2>\n<p>Choose your document and a mode. In range mode, GetToolKaro copies just the pages you ask for into a brand-new PDF. In single-pages mode, every page becomes its own small PDF, packed into one ZIP download. Everything runs on your own device — the document is never uploaded.</p>\n</section>\n<section class=\"block\">\n<h2>How to Separate Pages in PDF</h2>\n<p>Add your PDF above. Pick a page range to extract, or split the whole file into one PDF per page. Download the new files in seconds.</p>\n<p>People separate PDF pages to send one chapter, share one form, or print only what they need. It is free, private and needs no sign-up.</p>\n<h2>Split PDF FAQs</h2>\n<div class=\"faq\"><h3>How do I extract only some pages from a PDF?</h3><p>Choose the document, keep the mode on Extract a page range, type the first and last page numbers, and press Split PDF. A new PDF with just those pages downloads instantly.</p></div>\n<div class=\"faq\"><h3>What does Split into single pages do?</h3><p>It creates one small PDF for every page of your document and packs them into a single ZIP file for easy download.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. Splitting happens entirely in your browser on your own device. Password-protected documents cannot be split.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/files-to-zip/\">Files to ZIP</a><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/remove-pages/\">Remove Pages</a><a href=\"/tools/organize-pdf/\">Organize PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"}];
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
        <title>Split PDF Free — Separate PDF Pages | GetToolKaro</title>
        <meta name="description" content={"Split PDF free online: separate PDF pages into one file per page, or extract a page range. No sign-up, no uploads, runs in your browser."} />
        <meta name="keywords" content={"split pdf, extract pdf pages, separate pdf pages, pdf splitter online free, split pdf into pages"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-splitter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Split PDF Free — Separate PDF Pages"} />
        <meta property="og:description" content={"Split PDF files free online: extract a page range into a new PDF, or split a PDF into one file per page. No sign-up, no uploads — done privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-splitter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Split PDF — Extract Pages or Split into Pages — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Split PDF — Extract Pages or Split into Pages"} />
        <meta name="twitter:description" content={"Split PDF files free online: extract a page range into a new PDF, or split a PDF into one file per page. No sign-up, no uploads — done privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PDF Splitter\", \"url\": \"https://gettoolskaro.com/tools/pdf-splitter/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Split PDF files free online: extract a page range into a new PDF, or split a PDF into one file per page. No sign-up, no uploads — done privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I extract only some pages from a PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose the PDF, keep the mode on Extract a page range, type the first and last page numbers, and press Split PDF. A new PDF with just those pages downloads instantly.\"}}, {\"@type\": \"Question\", \"name\": \"What does Split into single pages do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It creates one small PDF for every page of your document and packs them into a single ZIP file for easy download.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Splitting happens entirely in your browser on your own device. Password-protected PDFs cannot be split.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Split PDF\",\"item\":\"https://gettoolskaro.com/tools/pdf-splitter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
