import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Add Page Numbers</div>\n<h1 class=\"page\">Add Page Numbers</h1>\n<p class=\"lede\">Stamp Page N of M on every page, top or bottom.</p>\n<div class=\"toolbox\">\n<label for=\"pn-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pn-file\" accept=\"application/pdf,.pdf\">\n<label for=\"pn-pos\">Where should the page numbers appear?</label>\n<select id=\"pn-pos\"><option value=\"bottom-center\" selected>Bottom centre</option><option value=\"bottom-right\">Bottom right</option><option value=\"bottom-left\">Bottom left</option><option value=\"top-center\">Top centre</option><option value=\"top-right\">Top right</option><option value=\"top-left\">Top left</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Page Numbers</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Add Page Numbers to PDF Files</summary>\n<p>Choose a document, pick where the numbers go — top or bottom, left, centre or right — and press Add Page Numbers. Every page is stamped “Page N of M”, so readers always know where they are. The numbers are drawn in a small grey font that stays clear of your content. Nothing is uploaded to any server, so private documents stay private. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Add Page Numbers to PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I add page numbers to a PDF?</h3><p>Choose a document, pick the position for the numbers, and press Add Page Numbers. Every page is stamped “Page N of M” and the numbered PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I choose where the numbers appear?</h3><p>Yes — top or bottom, and left, centre or right. Bottom centre is the usual choice for reports and e-books.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The numbering happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/watermark-pdf/\">Watermark PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/edit-pdf/\">Edit PDF</a><a href=\"/blog/how-to-add-page-numbers-to-pdf/\">How to Add Page Numbers to a PDF</a></div>\n</section>\n<h2>Why Use This Add Page Numbers to PDF Online Free</h2><p>This add page numbers to pdf works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 113 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Add Page Numbers to PDF Free — No Sign-Up | GetToolsKaro</title>
        <meta name="description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/page-numbers/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Add Page Numbers to PDF Online Free"} />
        <meta property="og:description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/page-numbers/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=page-numbers"} />
        <meta property="og:image:alt" content={"Add Page Numbers to PDF Online Free — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Add Page Numbers to PDF Online Free"} />
        <meta name="twitter:description" content={"Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=page-numbers"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebPage", "dateModified": "2026-12-22", "name": "Add Page Numbers", "url": "https://gettoolskaro.com/tools/page-numbers/", "description": "Add page numbers to PDF free online — stamp Page N of M on every page, top or bottom. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I add page numbers to a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, pick the position for the numbers, and press Add Page Numbers. Every page is stamped “Page N of M” and the numbered PDF downloads."}}, {"@type": "Question", "name": "Can I choose where the numbers appear?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — top or bottom, and left, centre or right. Bottom centre is the usual choice for reports and e-books."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The numbering happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Add Page Numbers", "item": "https://gettoolskaro.com/tools/page-numbers/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/page-numbers/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolsKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
