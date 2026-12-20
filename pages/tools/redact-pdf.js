import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Redact PDF</div>\n<h1 class=\"page\">Redact PDF</h1>\n<p class=\"lede\">Black out names, numbers and sensitive text on any page.</p>\n<div class=\"toolbox\">\n<label for=\"rd-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rd-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rd-page\">Page to preview and mark</label>\n<input type=\"number\" id=\"rd-page\" value=\"1\" min=\"1\">\n<canvas id=\"rd-canvas\" style=\"display:none;max-width:100%;border:1px solid #ddd;border-radius:8px;margin-top:10px;cursor:crosshair;touch-action:none\"></canvas>\n<p id=\"rd-hint\" style=\"display:none;margin-top:8px\">Click and drag on the page to mark an area to black out. Marked areas are shown below.</p>\n<p id=\"rd-count\" style=\"margin-top:8px\">No areas marked yet.</p>\n<label for=\"rd-words\">Or redact these words on every page (comma separated)</label>\n<input type=\"text\" id=\"rd-words\" placeholder=\"e.g. confidential, salary\">\n<button class=\"btn alt\" id=\"rd-clear\" type=\"button\">Clear marked areas</button>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Redact &amp; Download PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Redact PDF Online</summary>\n<p>Choose your document and a page appears as a preview. Drag a box over anything sensitive — a name, an address, a bank number — or type words to black out on every page, then press Redact &amp; Download PDF. GetToolsKaro covers each marked area with a solid black box and the redacted PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n<p><b>Please note:</b> the download contains flattened page images. Search may miss words split across lines or embedded in scans. Review every page before sharing.</p>\n</details>\n<details class=\"guide-panel\"><summary>Redact PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>Does redaction permanently remove the text?</h3><p>The download contains page images with the marks applied. The original text layer is removed from every page. Check each mark before sharing.</p></div>\n<div class=\"faq\"><h3>Can I redact more than one page?</h3><p>Yes. Boxes you draw apply to the page shown in the preview — change the page number to mark other pages. Words you type are blacked out on every page of the document.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The redaction happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected documents cannot be redacted.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/blog/how-to-redact-pdf/\">How to Redact a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"},{"src":"/vendor/pdf.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Redact PDF Online — Black Out Text Free | GetToolsKaro</title>
        <meta name="description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/redact-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Redact PDF Online — Black Out Text Free"} />
        <meta property="og:description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/redact-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=redact-pdf"} />
        <meta property="og:image:alt" content={"Redact PDF Online — Black Out Text Free — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Redact PDF Online — Black Out Text Free"} />
        <meta name="twitter:description" content={"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=redact-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-19\", \"name\": \"Redact PDF\", \"url\": \"https://gettoolskaro.com/tools/redact-pdf/\", \"description\": \"Redact PDF online free: black out names, numbers and sensitive text on any page. Draw boxes or redact by word — private, in your browser, no uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Does redaction permanently remove the text?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this tool covers the marked areas with solid black boxes, so the content is hidden from view, but the underlying text layer is not deleted. It is right for sharing a document safely, not for certified legal redaction.\"}}, {\"@type\": \"Question\", \"name\": \"Can I redact more than one page?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Boxes you draw apply to the page shown in the preview — change the page number to mark other pages. Words you type are blacked out on every page of the document.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The redaction happens entirely inside your browser on your own device. Your document never leaves your phone or computer. Password-protected PDFs cannot be redacted.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Redact PDF\",\"item\":\"https://gettoolskaro.com/tools/redact-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
