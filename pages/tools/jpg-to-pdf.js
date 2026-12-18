import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › JPG to PDF</div>\n<h1 class=\"page\">JPG to PDF</h1>\n<p class=\"lede\">Turn JPG photos into one PDF file in seconds, free.</p>\n<div class=\"toolbox\">\n<label for=\"i2p-file\">Choose one or more JPG images</label>\n<input type=\"file\" id=\"i2p-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\" multiple>\n<button class=\"btn\" id=\"i2p-btn\" type=\"button\">Create PDF</button>\n<div class=\"result\" id=\"i2p-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert JPG to PDF</summary>\n<p>Select your JPG images (hold Ctrl or tap to pick several), then press Create PDF. Each image is centred on its own page, scaled to fit while keeping its shape, and the finished PDF downloads instantly. Everything happens in your browser — no uploads, no watermarks, no page limits.</p>\n</details>\n<details class=\"guide-panel\"><summary>JPG to PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I convert JPG to PDF?</h3><p>Choose one or more JPG images and press Create PDF. Each JPG becomes one page of the finished PDF, in the order you selected them.</p></div>\n<div class=\"faq\"><h3>Can I convert multiple JPG files into one PDF?</h3><p>Yes — select as many JPG images as you like and they are combined into a single PDF, one image per page.</p></div>\n<div class=\"faq\"><h3>Are my JPG images uploaded anywhere?</h3><p>No. The PDF is assembled entirely in your browser; your images never leave your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Watch the Video Tutorial</h2><p>Watch the step-by-step JPG to PDF tutorial on the GetToolKaro YouTube channel. <a href=\"https://www.youtube.com/watch?v=T5PGc6m_nTA\" target=\"_blank\" rel=\"noopener\">Watch on YouTube \u2192</a></p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/blog/how-to-convert-jpg-to-pdf/\">How to Convert JPG to PDF</a><a href=\"/blog/christmas-crafts-for-kids/\">Christmas Crafts for Kids</a></div>\n</section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>JPG to PDF — Convert JPG to PDF Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta name="keywords" content={"jpg to pdf, convert jpg to pdf, jpg to pdf online, photo to pdf, jpg to pdf free, jpeg to pdf"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/jpg-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"JPG to PDF — Convert JPG to PDF Free Online"} />
        <meta property="og:description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/jpg-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"JPG to PDF — Convert JPG to PDF Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"JPG to PDF — Convert JPG to PDF Free Online"} />
        <meta name="twitter:description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "JPG to PDF", "url": "https://gettoolskaro.com/tools/jpg-to-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert JPG to PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose one or more JPG images and press Create PDF. Each JPG becomes one page of the finished PDF, in the order you selected them."}}, {"@type": "Question", "name": "Can I convert multiple JPG files into one PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — select as many JPG images as you like and they are combined into a single PDF, one image per page."}}, {"@type": "Question", "name": "Are my JPG images uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The PDF is assembled entirely in your browser; your images never leave your device."}}]}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "JPG to PDF", "item": "https://gettoolskaro.com/tools/jpg-to-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"VideoObject\", \"name\": \"How to Convert JPG to PDF Free Online \\u2014 No Sign-Up (Step by Step)\", \"description\": \"Watch the step-by-step JPG to PDF tutorial on the GetToolKaro YouTube channel.\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/T5PGc6m_nTA/hqdefault.jpg\", \"uploadDate\": \"2026-12-13\", \"embedUrl\": \"https://www.youtube.com/embed/T5PGc6m_nTA\", \"contentUrl\": \"https://www.youtube.com/watch?v=T5PGc6m_nTA\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
