import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Files to ZIP</div>\n<h1 class=\"page\">Files to ZIP</h1>\n<p class=\"lede\">Pack many files into one ZIP archive for easy sharing.</p>\n<div class=\"toolbox\">\n<label for=\"fz-file\">Choose the files to pack</label>\n<input type=\"file\" id=\"fz-file\" multiple>\n<div id=\"fz-list\" style=\"margin:8px 0\"></div>\n<button class=\"btn\" id=\"fz-btn\" type=\"button\">Create ZIP</button>\n<div class=\"result\" id=\"fz-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How the Files to ZIP Works</summary>\n<p>Select as many files as you like — documents, images, anything. GetToolKaro builds a standard ZIP archive right inside your browser and downloads it as one file. The archive opens with the built-in unzip tools on Windows, Mac, Android and iPhone. Nothing is uploaded to a server.</p>\n<p><a href=\"/blog/how-to-zip-files-online/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I make a ZIP file?</h3><p>Choose the files you want to pack, then press Create ZIP. One ZIP archive containing all of them downloads instantly, ready to email, upload or share.</p></div>\n<div class=\"faq\"><h3>Will the ZIP be smaller than the original files?</h3><p>This tool packs files into one archive without shrinking them. So the ZIP is about the same total size. Its job is convenience — one file instead of many. Files like JPG photos, MP4 videos and PDFs are already compressed. So no tool can shrink them much anyway.</p></div>\n<div class=\"faq\"><h3>Are my files uploaded anywhere?</h3><p>No. The ZIP is built inside your browser on your own device. Your files never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/image-compressor/\">Image Compressor</a></div>\n</section>\n</div>";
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
        <title>Files to ZIP — Pack Files into One ZIP | GetToolKaro</title>
        <meta name="description" content={"Pack files into a ZIP free online: select documents, photos and more and download them as one ZIP archive. No sign-up, no uploads."} />
        <meta name="keywords" content={"files to zip, create zip file online, zip files free, make zip archive, compress files into zip"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/files-to-zip/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Files to ZIP — Pack Files into One ZIP"} />
        <meta property="og:description" content={"Pack files into a ZIP free online: select documents, photos and more and download them as one ZIP archive. No sign-up, no uploads — zipped privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/files-to-zip/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Files to ZIP — Pack Files into One ZIP — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Files to ZIP — Pack Files into One ZIP"} />
        <meta name="twitter:description" content={"Pack files into a ZIP free online: select documents, photos and more and download them as one ZIP archive. No sign-up, no uploads — zipped privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Files to ZIP\", \"url\": \"https://gettoolskaro.com/tools/files-to-zip/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Pack files into a ZIP free online: select documents, photos and more and download them as one ZIP archive. No sign-up, no uploads — zipped privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I make a ZIP file?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose the files you want to pack, then press Create ZIP. One ZIP archive containing all of them downloads instantly, ready to email, upload or share.\"}}, {\"@type\": \"Question\", \"name\": \"Will the ZIP be smaller than the original files?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"This tool packs files into one archive without shrinking them, so the ZIP is about the same total size. Its job is convenience — one file instead of many. Files like JPG photos, MP4 videos and PDFs are already compressed, so no tool can shrink them much anyway.\"}}, {\"@type\": \"Question\", \"name\": \"Are my files uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The ZIP is built inside your browser on your own device. Your files never leave your phone or computer.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Files to ZIP\",\"item\":\"https://gettoolskaro.com/tools/files-to-zip/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
