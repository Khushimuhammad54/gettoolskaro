import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Edit PDF</div>\n<h1 class=\"page\">Edit PDF</h1>\n<p class=\"lede\">Add your own text to any PDF page and download it.</p>\n<div class=\"toolbox\">\n<label for=\"ep-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"ep-file\" accept=\"application/pdf,.pdf\">\n<canvas id=\"ep-canvas\" style=\"display:none;max-width:100%;border:1px solid #ddd;border-radius:8px;margin-top:10px\"></canvas>\n<label for=\"ep-text\">Text to add</label>\n<input type=\"text\" id=\"ep-text\" value=\"Edited with GetToolsKaro\">\n<label for=\"ep-page\">Page number</label>\n<input type=\"number\" id=\"ep-page\" value=\"1\" min=\"1\">\n<label for=\"ep-pos\">Position on the page</label>\n<select id=\"ep-pos\">\n<option value=\"tl\" selected>Top left</option>\n<option value=\"tr\">Top right</option>\n<option value=\"bl\">Bottom left</option>\n<option value=\"br\">Bottom right</option>\n<option value=\"c\">Centre</option>\n</select>\n<label for=\"ep-size\">Font size</label>\n<input type=\"number\" id=\"ep-size\" value=\"18\" min=\"8\" max=\"72\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Text &amp; Download PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Edit PDF Online</summary>\n<p>Choose your document and the first page appears as a preview. Type the text you want to add, pick the page number, the position and the font size, then press Add Text &amp; Download PDF. GetToolsKaro stamps your text onto the chosen page and the edited PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n</details>\n<details class=\"guide-panel\"><summary>Edit PDF Online — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>Can I change text that is already in the PDF?</h3><p>This tool adds new text on top of a document page. It cannot rewrite or delete text that is already printed in the document. For that, use the original document or a full desktop PDF editor.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The editing happens entirely inside your browser on your own device. Your document never leaves your phone or computer.</p></div>\n<div class=\"faq\"><h3>Which PDFs can I edit?</h3><p>Any normal PDF works, including scanned pages — your text is stamped on top of the page. Password-protected documents cannot be edited.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/watermark-pdf/\">Watermark PDF</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-edit-pdf-online/\">How to Edit a PDF Online</a></div>\n</section>\n<h2>Why Use This Edit PDF Online Free</h2><p>This edit pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"},{"src":"/vendor/pdf.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Edit PDF Online Free — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/edit-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Edit PDF Online — Add Text to Any PDF Free"} />
        <meta property="og:description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/edit-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=edit-pdf"} />
        <meta property="og:image:alt" content={"Edit PDF Online — Add Text to Any PDF Free — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Edit PDF Online — Add Text to Any PDF Free"} />
        <meta name="twitter:description" content={"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=edit-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-22\", \"name\": \"Edit PDF Online\", \"url\": \"https://gettoolskaro.com/tools/edit-pdf/\", \"description\": \"Edit PDF online free: add your own text to any PDF page, choose the position and size, and download the edited PDF. No sign-up, no uploads — edited privately in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can I change text that is already in the PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"This tool adds new text on top of a PDF page; it cannot rewrite or delete text that is already printed in the document. For that, use the original document or a full desktop PDF editor.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The editing happens entirely inside your browser on your own device. Your document never leaves your phone or computer.\"}}, {\"@type\": \"Question\", \"name\": \"Which PDFs can I edit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Any normal PDF works, including scanned pages — your text is stamped on top of the page. Password-protected PDFs cannot be edited.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Edit PDF\",\"item\":\"https://gettoolskaro.com/tools/edit-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
