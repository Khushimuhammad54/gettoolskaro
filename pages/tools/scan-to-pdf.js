import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Scan to PDF</div>\n<h1 class=\"page\">Scan to PDF</h1>\n<p class=\"lede\">Turn phone photos or camera scans into one PDF.</p>\n<div class=\"toolbox\">\n<label for=\"sp-file\">Choose photos (one per page)</label>\n<input type=\"file\" id=\"sp-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\" multiple>\n<label for=\"sp-camera\">Or take a photo with your camera</label>\n<input type=\"file\" id=\"sp-camera\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\" capture=\"environment\">\n<button class=\"btn alt\" id=\"sp-add\" type=\"button\">Add another page</button>\n<div id=\"sp-list\" style=\"margin-top:10px\">No pages yet — add photos or take a scan.</div>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Create PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Scan to PDF</summary>\n<p>Pick photos from your device, or tap the camera field on your phone to snap a page. Each image becomes one page of the document, in the order you added them — use Add another page to keep going. Press Create PDF and the finished document downloads instantly, with every image fitted neatly onto an A4 page. No app to install, no account, and your images never leave your device.</p>\n</details>\n<details class=\"guide-panel\"><summary>Scan to PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>Do I need to install an app to scan to PDF?</h3><p>No. This tool works in your phone or computer browser — pick photos or use your camera. And the document is built on the spot.</p></div>\n<div class=\"faq\"><h3>Which images can I turn into a PDF?</h3><p>JPG, PNG, WebP and most other formats your browser can display. Each image becomes one full page, scaled to fit an A4 page while keeping its shape.</p></div>\n<div class=\"faq\"><h3>Are my scans uploaded anywhere?</h3><p>No. The PDF is assembled entirely in your browser on your own device. Your photos never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/ocr-pdf/\">OCR PDF</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/blog/how-to-scan-to-pdf/\">How to Scan to PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Scan to PDF — Turn Photos into PDF Free | GetToolKaro</title>
        <meta name="description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta name="keywords" content={"scan to pdf, photo to pdf, camera to pdf, scan document to pdf, scan to pdf online free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/scan-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Scan to PDF — Turn Photos into PDF Free"} />
        <meta property="og:description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/scan-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Scan to PDF — Turn Photos into PDF Free — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Scan to PDF — Turn Photos into PDF Free"} />
        <meta name="twitter:description" content={"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Scan to PDF\", \"url\": \"https://gettoolskaro.com/tools/scan-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Scan to PDF free online: turn phone photos or camera scans into one PDF, one page per image. No app, no sign-up — your images never leave your device.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Do I need to install an app to scan to PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. This tool works in your phone or computer browser — pick photos or use your camera, and the PDF is built on the spot.\"}}, {\"@type\": \"Question\", \"name\": \"Which images can I turn into a PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"JPG, PNG, WebP and most other formats your browser can display. Each image becomes one full page, scaled to fit an A4 page while keeping its shape.\"}}, {\"@type\": \"Question\", \"name\": \"Are my scans uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The PDF is assembled entirely in your browser on your own device. Your photos never leave your phone or computer.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Scan to PDF\",\"item\":\"https://gettoolskaro.com/tools/scan-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
