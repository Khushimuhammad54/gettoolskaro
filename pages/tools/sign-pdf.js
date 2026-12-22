import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Sign PDF</div>\n<h1 class=\"page\">Sign PDF</h1>\n<p class=\"lede\">Type or draw your signature and place it on your PDF.</p>\n<div class=\"toolbox\">\n<label for=\"sg-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"sg-file\" accept=\"application/pdf,.pdf\">\n<label for=\"sg-name\">Your signature (typed)</label>\n<input type=\"text\" id=\"sg-name\" value=\"Signed\">\n<label>Or draw your signature</label>\n<canvas id=\"sg-canvas\" width=\"400\" height=\"150\" style=\"border:1px solid #ccc;background:#fff;width:100%;max-width:400px\"></canvas>\n<button class=\"btn alt\" id=\"sg-clear\" type=\"button\">Clear drawing</button>\n<p>Your signature is placed on the last page of the document. A drawing takes priority over the typed name.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Sign PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Sign PDF Online</summary>\n<p>Choose a document, type your name or draw on the canvas (or both — a drawing takes priority), then press Sign PDF. GetToolsKaro opens the document on your own device and stamps your signature on the last page, near the bottom, then downloads the signed copy. Your original file is untouched and nothing is uploaded. It works on ordinary documents; password-protected documents cannot be signed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I sign a PDF online?</h3><p>Choose a document, type your name or draw your signature, then press Sign PDF. The signature is placed on the last page and the signed PDF downloads.</p></div>\n<div class=\"faq\"><h3>Where is the signature placed?</h3><p>On the last page of the document, near the bottom — the usual place for a signature. A drawn signature is used if you drew one, otherwise your typed name is written in bold.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. Signing happens entirely in your browser. Your document never leaves your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-forms/\">PDF Forms</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/tools/redact-pdf/\">Redact PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-sign-pdf-online/\">How to Sign PDF Online (Guide)</a></div>\n</section>\n<h2>Why Use This Sign PDF Online Free</h2><p>This sign pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Sign PDF Online Free — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/sign-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Sign PDF Online Free — Add Signature | GetToolsKaro"} />
        <meta property="og:description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/sign-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=sign-pdf"} />
        <meta property="og:image:alt" content={"Sign PDF Online Free — Add Signature — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Sign PDF Online Free — Add Signature | GetToolsKaro"} />
        <meta name="twitter:description" content={"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=sign-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-22\", \"name\": \"Sign PDF\", \"url\": \"https://gettoolskaro.com/tools/sign-pdf/\", \"description\": \"Sign PDF online free: type your name or draw your signature and place it on the last page of your PDF. No sign-up, files never leave your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I sign a PDF online?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a PDF, type your name or draw your signature, then press Sign PDF. The signature is placed on the last page and the signed PDF downloads.\"}}, {\"@type\": \"Question\", \"name\": \"Where is the signature placed?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On the last page of the PDF, near the bottom — the usual place for a signature. A drawn signature is used if you drew one, otherwise your typed name is written in bold.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Signing happens entirely in your browser. Your document never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Sign PDF\", \"item\": \"https://gettoolskaro.com/tools/sign-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
