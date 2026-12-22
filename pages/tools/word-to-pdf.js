import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Word to PDF</div>\n<h1 class=\"page\">Word to PDF</h1>\n<p class=\"lede\">Turn a .docx document into a PDF in seconds.</p>\n<div class=\"toolbox\">\n<label for=\"wp-file\">Choose a Word (.docx) file</label>\n<input type=\"file\" id=\"wp-file\" accept=\".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document\">\n<p>Text-only conversion: the words are kept, but layout, fonts, tables and images are not preserved.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert Word to PDF</summary>\n<p>Choose a Word (.docx) file and press Convert to PDF. GetToolsKaro reads the document on your own device, pulls out its text, and writes it into a new PDF with word wrapping, one paragraph after another, flowing onto extra pages as needed. The PDF downloads instantly. Nothing is uploaded. This is a text-only conversion: the words are kept. But page layout, fonts, colours, tables and images are not preserved — for an exact-looking copy, use Word's own Save as PDF.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I convert Word to PDF?</h3><p>Choose a .docx file and press Convert to PDF. The document's text is written into a document that downloads instantly.</p></div>\n<div class=\"faq\"><h3>Is the layout preserved?</h3><p>No — this is a text-only conversion. The words are kept in order, but layout, fonts, tables and images are not carried over.</p></div>\n<div class=\"faq\"><h3>Is my document uploaded anywhere?</h3><p>No. The conversion runs entirely in your browser. Your file never leaves your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/excel-to-pdf/\">Excel to PDF</a><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-convert-word-to-pdf/\">How to Convert Word to PDF (Guide)</a></div>\n</section>\n<h2>Why Use This Convert Word to PDF Online Free</h2><p>This convert word to pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js"}, {"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Convert Word to PDF Free Online — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Word to PDF converter free online: turn a .docx document into a PDF in seconds, text-only, with no uploads and no sign-up needed at all."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/word-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert Word to PDF Free Online | GetToolsKaro"} />
        <meta property="og:description" content={"Word to PDF converter free online: turn a .docx document into a PDF in seconds, text-only, with no uploads and no sign-up needed at all."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/word-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=word-to-pdf"} />
        <meta property="og:image:alt" content={"Convert Word to PDF Free Online — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert Word to PDF Free Online | GetToolsKaro"} />
        <meta name="twitter:description" content={"Word to PDF converter free online: turn a .docx document into a PDF in seconds, text-only, with no uploads and no sign-up needed at all."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=word-to-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-22\", \"name\": \"Word to PDF\", \"url\": \"https://gettoolskaro.com/tools/word-to-pdf/\", \"description\": \"Word to PDF converter free online: turn a .docx document into a PDF in seconds, text-only, with no uploads and no sign-up needed at all.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert Word to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a .docx file and press Convert to PDF. The document's text is written into a PDF that downloads instantly.\"}}, {\"@type\": \"Question\", \"name\": \"Is the layout preserved?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this is a text-only conversion. The words are kept in order, but layout, fonts, tables and images are not carried over.\"}}, {\"@type\": \"Question\", \"name\": \"Is my document uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser. Your file never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Word to PDF\", \"item\": \"https://gettoolskaro.com/tools/word-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
