import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF metadata editor</div>\n<h1 class=\"page\">PDF metadata editor</h1>\n<p class=\"lede\">Save a title and author as XMP metadata. This does not convert or validate PDF/A files.</p>\n<div class=\"toolbox\">\n<label for=\"pa-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pa-file\" accept=\"application/pdf,.pdf\">\n<label for=\"pa-title\">Document title (saved in the metadata)</label>\n<input type=\"text\" id=\"pa-title\" value=\"My Document\">\n<label for=\"pa-author\">Author (saved in the metadata)</label>\n<input type=\"text\" id=\"pa-author\" value=\"GetToolsKaro\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Save metadata</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Edit PDF metadata</summary>\n<p>Choose your document, check the title and author that will be stored with it, then press Save metadata. GetToolsKaro adds XMP metadata packet — Dublin Core title and creator, plus document information — so archives and libraries can catalogue it properly. The pages themselves are unchanged. Everything happens on your own device — your file is never uploaded to a server.</p>\n<p><b>Please note:</b> this produces an archival-ready PDF with embedded metadata. It is not a certified PDF/A conformance level — full PDF/A certification also requires embedded fonts and a colour profile, which this free browser tool does not add.</p>\n</details>\n<details class=\"guide-panel\"><summary>Edit PDF metadata — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>Is this a certified PDF/A file?</h3><p>No. This tool re-saves your document with embedded XMP metadata (title, author, creation date) for long-term archiving. Certified PDF/A conformance also needs embedded fonts and a colour profile, which this browser tool does not add.</p></div>\n<div class=\"faq\"><h3>What changes in my PDF?</h3><p>Only the metadata: the title, author, creator and dates are stored in the file, and an XMP metadata packet is embedded. The pages, text and images are unchanged.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected documents cannot be converted.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/compress-pdf/\">Compress PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-convert-pdf-to-pdfa/\">Guide to PDF/A</a></div>\n</section>\n<h2>Why Use This Edit PDF metadata Online Free</h2><p>This edit pdf metadata works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Edit PDF metadata Free Online — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Edit PDF metadata free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-pdfa/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Edit PDF metadata Online — Archival PDF"} />
        <meta property="og:description" content={"Edit PDF metadata free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-pdfa/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=pdf-to-pdfa"} />
        <meta property="og:image:alt" content={"Edit PDF metadata Online — Archival PDF — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Edit PDF metadata Online — Archival PDF"} />
        <meta name="twitter:description" content={"Edit PDF metadata free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=pdf-to-pdfa"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-22\", \"name\": \"PDF metadata editor\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-pdfa/\", \"description\": \"Edit PDF metadata free online: re-save your PDF with embedded XMP metadata for long-term archiving. No sign-up, no uploads — private in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is this a certified PDF/A file?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. This tool re-saves your PDF with embedded XMP metadata (title, author, creation date) for long-term archiving. Certified PDF/A conformance also needs embedded fonts and a colour profile, which this browser tool does not add.\"}}, {\"@type\": \"Question\", \"name\": \"What changes in my PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only the metadata: the title, author, creator and dates are stored in the file, and an XMP metadata packet is embedded. The pages, text and images are unchanged.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected PDFs cannot be converted.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"PDF metadata editor\",\"item\":\"https://gettoolskaro.com/tools/pdf-to-pdfa/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
