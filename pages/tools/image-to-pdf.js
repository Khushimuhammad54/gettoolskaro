import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Image to PDF Converter</div>\n<h1 class=\"page\">Image to PDF Converter</h1>\n<p class=\"lede\">Combine your photos and images into one tidy PDF — one image per page. Perfect for documents, assignments and scanned pages. For the full method, read our guide: <a href=\"/blog/how-to-convert-image-to-pdf/\">Convert Image to PDF on Mobile & PC</a>.</p>\n<p>Pair it with the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> or the <a href=\"/tools/text-to-pdf/\">Text to PDF</a>. For the full method, read our guide <a href=\"/blog/how-to-convert-image-to-pdf/\">Convert Image to PDF on Mobile & PC</a>.</p>\n<div class=\"toolbox\">\n<label for=\"i2p-file\">Choose one or more images</label>\n<input type=\"file\" id=\"i2p-file\" accept=\"image/*\" multiple>\n<button class=\"btn\" id=\"i2p-btn\" type=\"button\">Create PDF</button>\n<div class=\"result\" id=\"i2p-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How the Image to PDF Converter Works</h2>\n<p>Select your images (hold Ctrl or tap to pick several), then press Create PDF. Each image is centred on its own page, scaled to fit while keeping its shape, and the finished PDF downloads instantly. Everything happens in your browser — no uploads, no watermarks, no page limits.</p>\n</section>\n<section class=\"block\">\n<h2>PNG to PDF — Turn PNG Images into a PDF</h2>\n<p>To convert PNG to PDF, choose your PNG images, press Create PDF, and download a single PDF with one image per page. PNG files keep their sharp edges in the PDF, which makes this the easy way to turn screenshots, scanned pages and PNG photos into a shareable document. If your pictures are JPG photos, use the dedicated <a href=\"/tools/jpg-to-pdf/\">JPG to PDF converter</a> instead.</p>\n</section>\n<section class=\"block\">\n<h2>Image to PDF Converter FAQs</h2>\n<div class=\"faq\"><h3>How many images can I combine?</h3><p>As many as your device can handle comfortably — each image becomes one page of the PDF, in the order you selected them.</p></div>\n<div class=\"faq\"><h3>Which image formats are supported?</h3><p>JPG, PNG, WebP and most other formats your browser can display. Images are placed on standard A4-style pages, centred and scaled to fit.</p></div>\n<div class=\"faq\"><h3>Are my images uploaded?</h3><p>No. The PDF is assembled entirely in your browser; your images never leave your device.</p></div>\n<div class=\"faq\"><h3>Can I convert PNG to PDF?</h3><p>Yes — to convert PNG to PDF, choose your PNG images in the Image to PDF converter and press Create PDF. Each PNG becomes one page of the finished PDF, free with no sign-up.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/text-to-pdf/\">Text to PDF</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/scan-to-pdf/\">Scan to PDF</a><a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a><a href=\"/tools/jpg-to-pdf/\">JPG to PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    for (const item of SCRIPTS) {
      const s = document.createElement('script');
      if (item.src) { s.src = item.src; s.async = false; }
      else { s.textContent = item.code; }
      document.body.appendChild(s);
      added.push(s);
    }
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Image to PDF Converter — JPG & PNG into One PDF | GetToolKaro</title>
        <meta name="description" content={"Convert images to PDF free online: combine JPG, PNG and WebP pictures into a single PDF file, one image per page. Private, in your browser — no uploads."} />
        <meta name="keywords" content={"image to pdf, jpg to pdf, png to pdf, combine images into pdf, photo to pdf converter, image to pdf online, free image to pdf online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image to PDF Converter — JPG & PNG into One PDF"} />
        <meta property="og:description" content={"Convert images to PDF free online: combine JPG, PNG and WebP pictures into a single PDF file, one image per page. Private, in your browser — no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image to PDF Converter — JPG & PNG into One PDF"} />
        <meta name="twitter:description" content={"Convert images to PDF free online: combine JPG, PNG and WebP pictures into a single PDF file, one image per page. Private, in your browser — no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Image to PDF Converter\", \"url\": \"https://gettoolskaro.com/tools/image-to-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Convert images to PDF free online: combine JPG, PNG and WebP pictures into a single PDF file, one image per page. Private, in your browser \\u2014 no uploads.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How many images can I combine?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"As many as your device can handle comfortably — each image becomes one page of the PDF, in the order you selected them.\"}},{\"@type\":\"Question\",\"name\":\"Which image formats are supported?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"JPG, PNG, WebP and most other formats your browser can display. Images are placed on standard A4-style pages, centred and scaled to fit.\"}},{\"@type\":\"Question\",\"name\":\"Are my images uploaded?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The PDF is assembled entirely in your browser; your images never leave your device.\"}},{\"@type\":\"Question\",\"name\":\"Can I convert PNG to PDF?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — to convert PNG to PDF, choose your PNG images in the Image to PDF converter and press Create PDF. Each PNG becomes one page of the finished PDF, free with no sign-up.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image to PDF\",\"item\":\"https://gettoolskaro.com/tools/image-to-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
