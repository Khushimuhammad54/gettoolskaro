import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Organize PDF</div>\n<h1 class=\"page\">Organize PDF</h1>\n<p class=\"lede\">Reorder, delete and add pages to your PDF in seconds.</p>\n<div class=\"toolbox\">\n<label for=\"og-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"og-file\" accept=\"application/pdf,.pdf\">\n<div id=\"og-list\"></div>\n<label for=\"og-add\">Add pages from another PDF (optional)</label>\n<input type=\"file\" id=\"og-add\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Organize PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Organize PDF Pages</summary>\n<p>Choose a document and its pages appear as a list. Use Up, Down and Delete to arrange them, and the second file picker to add pages from another PDF, then press Organize PDF to download the result in your new order. Nothing is uploaded to any server, so private documents stay private. Very large documents depend on your device memory. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Organize PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I organize PDF pages?</h3><p>Choose a document and its pages appear as a list. Move pages up or down, delete the ones you do not need, then press Organize PDF to download the pages in your new order.</p></div>\n<div class=\"faq\"><h3>Can I add pages from another PDF?</h3><p>Yes — use the second file picker to add pages from another PDF. Its pages are added to the end of the list, and you can move them anywhere before downloading.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The organizing happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/remove-pages/\">Remove Pages from PDF</a><a href=\"/tools/rotate-pdf/\">Rotate PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-organize-pdf-pages/\">How to Organize PDF Pages</a></div>\n</section>\n<h2>Why Use This Organize PDF Online Free</h2><p>This organize pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 114 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Organize PDF Free Online — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Organize PDF free online — reorder and arrange PDF pages in the right order in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/organize-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Organize PDF Online — Reorder and Sort Pages"} />
        <meta property="og:description" content={"Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/organize-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=organize-pdf"} />
        <meta property="og:image:alt" content={"Organize PDF Online — Reorder and Sort Pages — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Organize PDF Online — Reorder and Sort Pages"} />
        <meta name="twitter:description" content={"Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=organize-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebPage", "dateModified": "2027-01-02", "name": "Organize PDF", "url": "https://gettoolskaro.com/tools/organize-pdf/", "description": "Organize PDF free online — reorder, delete and add pages to your PDF in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I organize PDF pages?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and its pages appear as a list. Move pages up or down, delete the ones you do not need, then press Organize PDF to download the pages in your new order."}}, {"@type": "Question", "name": "Can I add pages from another PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — use the second file picker to add pages from another PDF. Its pages are added to the end of the list, and you can move them anywhere before downloading."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The organizing happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Organize PDF", "item": "https://gettoolskaro.com/tools/organize-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/organize-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolsKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
