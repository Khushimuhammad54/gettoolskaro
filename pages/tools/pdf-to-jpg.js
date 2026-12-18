import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to JPG</div>\n<h1 class=\"page\">PDF to JPG</h1>\n<p class=\"lede\">Turn every PDF page into a sharp JPG image in seconds.</p>\n<div class=\"toolbox\">\n<label for=\"pj-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pj-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Convert PDF to JPG</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert PDF to JPG</summary>\n<p>Choose a document and press Convert PDF to JPG. Each page is rendered in your browser at about twice normal resolution and offered as a JPG download, one link per page. Nothing is uploaded to any server, so private documents stay private. Scanned pages convert just as well as text pages, because every page is rendered as an image. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Convert PDF to JPG — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I convert PDF to JPG?</h3><p>Choose a document and press Convert PDF to JPG. Every page is rendered in your browser and a download link appears for each page as a JPG image.</p></div>\n<div class=\"faq\"><h3>What quality are the JPG images?</h3><p>Each page is rendered at about twice normal resolution, so text and photos stay sharp enough to share, print or use in a presentation.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>PDF to JPG: When JPG Is the Right Choice</h2><p>Choose JPG when you need small photo-style files: sharing a page on WhatsApp, posting a flyer on social media, or attaching a scanned form to an email with a size limit. JPG compresses smoothly, so a full page often lands well under 500 KB.</p><p>The trade-off is text sharpness. Fine print and line drawings can look slightly soft at low quality settings. If the page is mostly text or a logo, compare with <a href=\"/tools/pdf-to-png/\">PDF to PNG</a>, which keeps edges crisp at a larger file size. For a 10-page report you plan to share as images, JPG at high quality is usually the practical pick.</p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/jpg-to-pdf/\">JPG to PDF</a><a href=\"/tools/pdf-to-png/\">PDF to PNG</a><a href=\"/blog/how-to-convert-pdf-to-jpg/\">How to Convert PDF to JPG</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Convert PDF to JPG Online Free | GetToolKaro</title>
        <meta name="description" content={"Convert PDF to JPG free online — turn every PDF page into a sharp JPG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="keywords" content={"convert pdf to jpg, pdf to jpg converter, pdf to image, convert pdf pages to jpg, pdf to jpeg online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-jpg/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to JPG Online Free"} />
        <meta property="og:description" content={"Convert PDF to JPG free online — turn every PDF page into a sharp JPG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-jpg/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to JPG Online Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to JPG Online Free"} />
        <meta name="twitter:description" content={"Convert PDF to JPG free online — turn every PDF page into a sharp JPG image in seconds. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "PDF to JPG", "url": "https://gettoolskaro.com/tools/pdf-to-jpg/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert PDF to JPG free online — turn every PDF page into a sharp JPG image in seconds. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert PDF to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Convert PDF to JPG. Every page is rendered in your browser and a download link appears for each page as a JPG image."}}, {"@type": "Question", "name": "What quality are the JPG images?", "acceptedAnswer": {"@type": "Answer", "text": "Each page is rendered at about twice normal resolution, so text and photos stay sharp enough to share, print or use in a presentation."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "PDF to JPG", "item": "https://gettoolskaro.com/tools/pdf-to-jpg/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-jpg/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
