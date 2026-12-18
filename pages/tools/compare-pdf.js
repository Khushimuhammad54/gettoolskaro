import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Compare PDF</div>\n<h1 class=\"page\">Compare PDF</h1>\n<p class=\"lede\">See which lines differ between two PDF files.</p>\n<div class=\"toolbox\">\n<label for=\"cp-a\">PDF 1 — first file</label>\n<input type=\"file\" id=\"cp-a\" accept=\"application/pdf,.pdf\">\n<label for=\"cp-b\">PDF 2 — second file</label>\n<input type=\"file\" id=\"cp-b\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Compare PDFs</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Compare PDF Files</summary>\n<p>Choose two documents — PDF 1 and PDF 2 — then press Compare documents. GetToolKaro reads both documents on your own device, pulls out their text page by page, and lines up the two texts line by line. The summary shows how many lines match, how many appear only in the first PDF and how many only in the second, with the differing lines listed and a full difference report you can download. Nothing is uploaded. It compares selectable text only; scanned documents and password-protected documents cannot be compared.</p>\n</details>\n<details class=\"guide-panel\"><summary>When to Compare PDF Files</summary>\n<p>Compare PDF files when a contract, report or price list changes. You will see lines that were added, removed or edited. That saves you from reading both files side by side.</p>\n<p>It is free and private. Both files stay in your browser, with no sign-up.</p>\n<h2>Compare PDF Files — FAQs</h2>\n<div class=\"faq\"><h3>How do I compare two PDF files?</h3><p>Choose both documents and press Compare documents. You get a line-by-line summary of what matches and what is only in one file, plus a downloadable report.</p></div>\n<div class=\"faq\"><h3>What does the comparison check?</h3><p>The selectable text of each PDF, line by line. Formatting, images and layout are not compared — only the words.</p></div>\n<div class=\"faq\"><h3>Are my PDFs uploaded anywhere?</h3><p>No. Both files are read and compared entirely in your browser. Nothing leaves your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/redact-pdf/\">Redact PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-compare-pdf-files/\">How to Compare PDF Files (Guide)</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Compare PDF Files Free Online | GetToolKaro</title>
        <meta name="description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta name="keywords" content={"compare pdf files, compare pdf, pdf diff, compare two pdf files online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/compare-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Compare PDF Files Online Free | GetToolKaro"} />
        <meta property="og:description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/compare-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Compare PDF Files Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Compare PDF Files Online Free | GetToolKaro"} />
        <meta name="twitter:description" content={"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Compare PDF\", \"url\": \"https://gettoolskaro.com/tools/compare-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Compare PDF files free online: see lines only in the first PDF, only in the second, and what changed. No sign-up, files stay in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I compare two PDF files?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose both PDFs and press Compare PDFs. You get a line-by-line summary of what matches and what is only in one file, plus a downloadable report.\"}}, {\"@type\": \"Question\", \"name\": \"What does the comparison check?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The selectable text of each PDF, line by line. Formatting, images and layout are not compared — only the words.\"}}, {\"@type\": \"Question\", \"name\": \"Are my PDFs uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Both files are read and compared entirely in your browser. Nothing leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Compare PDF\", \"item\": \"https://gettoolskaro.com/tools/compare-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
