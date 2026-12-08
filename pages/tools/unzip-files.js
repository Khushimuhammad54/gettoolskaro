import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Unzip Files Online</div>\n<h1 class=\"page\">Unzip Files — Extract ZIP Archives in Browser</h1>\n<p class=\"lede\">Open a ZIP archive right in your browser: see every file inside it and download the ones you need — no software to install, nothing uploaded. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-unzip-files-online/\">how to Unzip Files Online on Phone & PC</a>.</p>\n<div class=\"toolbox\">\n<label for=\"uz-file\">Choose a ZIP file</label>\n<input type=\"file\" id=\"uz-file\" accept=\".zip,application/zip\">\n<div class=\"result\" id=\"uz-out\"><div id=\"uz-list\"></div></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Unzip Files Online</h2>\n<ol>\n<li>Choose a .zip file from your device.</li>\n<li>The tool lists every file inside it, with sizes.</li>\n<li>Download any file individually — folders inside the ZIP are shown in the names.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>ZIP files bundle many files into one download, but phones and shared computers often have no unzip software. This extractor opens the archive locally in your browser using the JSZip library — your files are never uploaded, which also makes it safe for private documents.</p>\n</section>\n<section class=\"block\">\n<h2>Unzip Files FAQs</h2>\n<div class=\"faq\"><h3>Is it safe to unzip private files here?</h3><p>Yes — the archive is opened on your own device; nothing is sent to a server. The file list and downloads all happen in your browser.</p></div>\n<div class=\"faq\"><h3>Which formats are supported?</h3><p>ZIP archives (.zip). Other formats like RAR and 7z need dedicated software and are not supported in the browser.</p></div>\n<div class=\"faq\"><h3>Is there a size limit?</h3><p>Only your device's memory. Most everyday ZIP files — documents, photos, small projects — work fine.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/files-to-zip/\">Files to ZIP</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a>\n</div></section>\n</div>";
const SCRIPTS = [];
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
        <title>Unzip Files — Extract ZIP Archives in Browser | ToolKaro</title>
        <meta name="description" content={"Free online unzip tool. Open a ZIP file in your browser, see everything inside, and download the files you need. Nothing is uploaded to any server."} />
        <meta name="keywords" content={"unzip files online, extract zip, open zip file, zip extractor online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/unzip-files/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Unzip Files Online — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free online unzip tool. Open a ZIP file in your browser, see everything inside, and download the files you need. Nothing is uploaded to any server."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/unzip-files/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Unzip Files Online — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free online unzip tool. Open a ZIP file in your browser, see everything inside, and download the files you need. Nothing is uploaded to any server."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Unzip Files Online\",\"url\":\"https://gettoolskaro.com/tools/unzip-files/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Is it safe to unzip private files here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 the archive is opened on your own device; nothing is sent to a server. The file list and downloads all happen in your browser.\"}}, {\"@type\": \"Question\", \"name\": \"Which formats are supported?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"ZIP archives (.zip). Other formats like RAR and 7z need dedicated software and are not supported in the browser.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a size limit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only your device's memory. Most everyday ZIP files \\u2014 documents, photos, small projects \\u2014 work fine.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Unzip Files Online\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Choose a .zip file from your device.\"}, {\"@type\": \"HowToStep\", \"text\": \"The tool lists every file inside it, with sizes.\"}, {\"@type\": \"HowToStep\", \"text\": \"Download any file individually — folders inside the ZIP are shown in the names.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Unzip Files Online\",\"item\":\"https://gettoolskaro.com/tools/unzip-files/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
