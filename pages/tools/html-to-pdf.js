import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › HTML to PDF</div>\n<h1 class=\"page\">HTML to PDF</h1>\n<p class=\"lede\">Paste your HTML code and download it as a PDF.</p>\n<div class=\"toolbox\">\n<label for=\"ht-input\">Paste your HTML code</label>\n<textarea id=\"ht-input\" rows=\"10\"><p><b>Hello from GetToolsKaro</b></p>\n<p>This is a sample page. Replace this HTML with your own code, then press Convert to PDF.</p>\n<p>Your HTML is rendered in your browser and saved as a document.</p></textarea>\n<p>Tip: this tool converts HTML you paste in. It cannot fetch a website from a URL.</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert to PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to HTML to PDF Converter</summary>\n<p>Paste your HTML code into the box (a sample is already filled in — replace it with your own) and press Convert to PDF. GetToolsKaro renders your HTML in a hidden area of the page, takes a picture of it, and saves it as a multi-page PDF that downloads instantly. Your code is never uploaded. This tool converts HTML you paste in — it cannot open a website address (URL) and turn that page into a document.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How do I convert HTML to PDF?</h3><p>Paste your HTML code into the box and press Convert to PDF. The code is rendered in your browser and saved as a multi-page PDF.</p></div>\n<div class=\"faq\"><h3>Can I convert a website URL to PDF?</h3><p>No — this tool converts HTML code you paste in. It cannot fetch a web page from a URL, because that needs a server.</p></div>\n<div class=\"faq\"><h3>Is my HTML uploaded anywhere?</h3><p>No. Rendering and conversion happen entirely in your browser. Your code never leaves your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/word-to-pdf/\">Word to PDF</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/blog/how-to-convert-html-to-pdf/\">How to Convert HTML to PDF (Guide)</a></div>\n</section>\n<h2>Why Use This HTML to PDF Converter Online Free</h2><p>This html to pdf converter works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 114 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}, {"src": "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"}, {"src": "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>HTML to PDF Converter Free — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/html-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"HTML to PDF Converter Free Online | GetToolsKaro"} />
        <meta property="og:description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/html-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=html-to-pdf"} />
        <meta property="og:image:alt" content={"HTML to PDF Converter Free Online — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"HTML to PDF Converter Free Online | GetToolsKaro"} />
        <meta name="twitter:description" content={"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=html-to-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2027-01-01\", \"name\": \"HTML to PDF\", \"url\": \"https://gettoolskaro.com/tools/html-to-pdf/\", \"description\": \"HTML to PDF converter free online: paste your HTML code and download it as a PDF. No sign-up, no uploads — your code never leaves your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I convert HTML to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Paste your HTML code into the box and press Convert to PDF. The code is rendered in your browser and saved as a multi-page PDF.\"}}, {\"@type\": \"Question\", \"name\": \"Can I convert a website URL to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No — this tool converts HTML code you paste in. It cannot fetch a web page from a URL, because that needs a server.\"}}, {\"@type\": \"Question\", \"name\": \"Is my HTML uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Rendering and conversion happen entirely in your browser. Your code never leaves your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Tools Dashboard\", \"item\": \"https://gettoolskaro.com/dashboard/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"HTML to PDF\", \"item\": \"https://gettoolskaro.com/tools/html-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
