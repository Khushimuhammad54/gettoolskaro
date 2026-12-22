import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Rotate PDF</div>\n<h1 class=\"page\">Rotate PDF</h1>\n<p class=\"lede\">Turn PDF pages 90, 180 or 270 degrees in seconds.</p>\n<div class=\"toolbox\">\n<label for=\"rt-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rt-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rt-angle\">Rotation angle</label>\n<select id=\"rt-angle\"><option value=\"90\" selected>90° clockwise (quarter turn)</option><option value=\"180\">180° (upside down)</option><option value=\"270\">270° clockwise (three-quarter turn)</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Rotate PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Rotate PDF Online Free</summary>\n<p>Choose a document, pick 90°, 180° or 270°, and press Rotate PDF. Every page turns by the chosen angle — clockwise — and the rotated PDF downloads. Nothing is uploaded to any server, so private documents stay private. This tool rotates all pages by the same angle; to rotate pages differently, split the document first, rotate the parts, then merge them back. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Rotate PDF Online Free — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I rotate a PDF online?</h3><p>Choose a document, pick the angle — 90°, 180° or 270° — and press Rotate PDF. Every page turns clockwise by that angle and the rotated PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I rotate only some pages?</h3><p>This tool rotates every page by the same angle. To rotate pages differently, split the document first, rotate each part, then merge the parts back into one PDF.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The rotation happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/crop-pdf/\">Crop PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/blog/how-to-rotate-pdf/\">How to Rotate a PDF</a></div>\n</section>\n<h2>Why Use This Rotate PDF Online Free</h2><p>This rotate pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Rotate PDF Free Online — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/rotate-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Rotate PDF Online Free — Turn PDF Pages"} />
        <meta property="og:description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/rotate-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=rotate-pdf"} />
        <meta property="og:image:alt" content={"Rotate PDF Online Free — Turn PDF Pages — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Rotate PDF Online Free — Turn PDF Pages"} />
        <meta name="twitter:description" content={"Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=rotate-pdf"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebPage", "dateModified": "2026-12-22", "name": "Rotate PDF", "url": "https://gettoolskaro.com/tools/rotate-pdf/", "description": "Rotate PDF online free — turn all pages of your PDF 90, 180 or 270 degrees in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I rotate a PDF online?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, pick the angle — 90°, 180° or 270° — and press Rotate PDF. Every page turns clockwise by that angle and the rotated PDF downloads."}}, {"@type": "Question", "name": "Can I rotate only some pages?", "acceptedAnswer": {"@type": "Answer", "text": "This tool rotates every page by the same angle. To rotate pages differently, split the PDF first, rotate each part, then merge the parts back into one PDF."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The rotation happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Rotate PDF", "item": "https://gettoolskaro.com/tools/rotate-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/rotate-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolsKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
