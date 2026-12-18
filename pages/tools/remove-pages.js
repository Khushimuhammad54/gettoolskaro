import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Remove Pages</div>\n<h1 class=\"page\">Remove Pages</h1>\n<p class=\"lede\">Delete the pages you do not need from any PDF.</p>\n<div class=\"toolbox\">\n<label for=\"rp-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"rp-file\" accept=\"application/pdf,.pdf\">\n<label for=\"rp-pages\">Pages to remove (for example 1, or 2, 4-6)</label>\n<input type=\"text\" id=\"rp-pages\" value=\"1\">\n<div id=\"rp-list\"></div>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Remove Pages</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Remove Pages from PDF Files</summary>\n<p>Choose a document, then type the pages to remove — a single page like 3, several like 2, 5, 8, or a range like 4-7 — or tick pages in the list that appears. Press Remove Pages and download the cleaned PDF. At least one page must remain in the document. Nothing is uploaded to any server, so private documents stay private. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>How to Remove Lines from a PDF Free</summary>\n<p>Want to remove lines from a PDF, not whole pages? This tool deletes full pages. For a line of text on a page, use the <a href=\"/tools/redact-pdf/\">remove lines from a PDF free tool</a> to cover it. It blacks out names, numbers and text lines. To add new text over a page, use <a href=\"/tools/edit-pdf/\">edit PDF online</a>.</p>\n<p>If the whole page is wrong, delete that page here. Then download the clean file in seconds.</p>\n</details>\n<h2>Remove Pages from PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I remove pages from a PDF?</h3><p>Choose a document, type the page numbers to remove — for example 2, or 3-5 — or tick pages in the list that appears, then press Remove Pages.</p></div>\n<div class=\"faq\"><h3>Can I remove several pages at once?</h3><p>Yes — list them separated by commas, like 2, 5, 8, or use a range like 4-7. You can also combine the text box with the tick boxes.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The removal happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</section>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/pdf-splitter/\">Split PDF</a><a href=\"/tools/crop-pdf/\">Crop PDF</a><a href=\"/blog/how-to-remove-pages-from-pdf/\">How to Remove Pages from a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>How to Remove Pages from PDF Free | GetToolKaro</title>
        <meta name="description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta name="keywords" content={"remove pages from pdf, delete pdf pages, remove pdf pages online, delete pages from pdf free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/remove-pages/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Remove Pages from PDF Online Free"} />
        <meta property="og:description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/remove-pages/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Remove Pages from PDF Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Remove Pages from PDF Online Free"} />
        <meta name="twitter:description" content={"How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Remove Pages", "url": "https://gettoolskaro.com/tools/remove-pages/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "How to remove pages from a PDF free online: delete the pages you do not need and download the rest in seconds. No sign-up, no uploads, private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I remove pages from a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, type the page numbers to remove — for example 2, or 3-5 — or tick pages in the list that appears, then press Remove Pages."}}, {"@type": "Question", "name": "Can I remove several pages at once?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — list them separated by commas, like 2, 5, 8, or use a range like 4-7. You can also combine the text box with the tick boxes."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The removal happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Remove Pages", "item": "https://gettoolskaro.com/tools/remove-pages/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/remove-pages/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
