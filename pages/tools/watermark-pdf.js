import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Watermark PDF</div>\n<h1 class=\"page\">Watermark PDF</h1>\n<p class=\"lede\">Stamp your text on every PDF page, with the opacity you choose.</p>\n<div class=\"toolbox\">\n<label for=\"wm-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"wm-file\" accept=\"application/pdf,.pdf\">\n<label for=\"wm-text\">Watermark text</label>\n<input type=\"text\" id=\"wm-text\" value=\"GetToolKaro\">\n<label for=\"wm-opacity\">Opacity</label>\n<select id=\"wm-opacity\"><option value=\"0.2\">Light (20%)</option><option value=\"0.3\" selected>Medium (30%)</option><option value=\"0.5\">Strong (50%)</option></select>\n<label for=\"wm-pos\">Position</label>\n<select id=\"wm-pos\"><option value=\"center\" selected>Centre of the page</option><option value=\"diagonal\">Diagonal across the page</option><option value=\"top-left\">Top left</option><option value=\"top-right\">Top right</option><option value=\"bottom-left\">Bottom left</option><option value=\"bottom-right\">Bottom right</option></select>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Add Watermark</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Add Watermark to PDF Files</summary>\n<p>Choose a document, type your watermark text (your name, brand or “Confidential”), pick the opacity and position, and press Add Watermark. The text is stamped on every page in a large grey font. Nothing is uploaded to any server, so private documents stay private. A watermark makes a document easy to identify, but it does not stop a determined person removing it. It is a visible mark, not encryption. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Add Watermark to PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I add a watermark to a PDF?</h3><p>Choose a document, type your watermark text, pick the opacity and position, and press Add Watermark. The text is stamped on every page and the watermarked PDF downloads.</p></div>\n<div class=\"faq\"><h3>Can I change the watermark opacity?</h3><p>Yes — choose Light (20%), Medium (30%) or Strong (50%). A lighter watermark stays readable over text; a stronger one stands out more.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The watermarking happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/page-numbers/\">Add Page Numbers</a><a href=\"/tools/sign-pdf/\">Sign PDF</a><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/blog/how-to-add-watermark-to-pdf/\">How to Add a Watermark to a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Add Watermark to PDF Online Free | GetToolKaro</title>
        <meta name="description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta name="keywords" content={"add watermark to pdf, watermark pdf online, stamp pdf, pdf watermark free, confidential watermark pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/watermark-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Add Watermark to PDF Online Free"} />
        <meta property="og:description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/watermark-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Add Watermark to PDF Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Add Watermark to PDF Online Free"} />
        <meta name="twitter:description" content={"Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Watermark PDF", "url": "https://gettoolskaro.com/tools/watermark-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Add watermark to PDF free online — stamp your text on every page with the opacity you choose. No sign-up, no uploads, files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I add a watermark to a PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file, type your watermark text, pick the opacity and position, and press Add Watermark. The text is stamped on every page and the watermarked PDF downloads."}}, {"@type": "Question", "name": "Can I change the watermark opacity?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — choose Light (20%), Medium (30%) or Strong (50%). A lighter watermark stays readable over text; a stronger one stands out more."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The watermarking happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Watermark PDF", "item": "https://gettoolskaro.com/tools/watermark-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/watermark-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
