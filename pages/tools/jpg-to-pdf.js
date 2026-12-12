import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › JPG to PDF</div>\n<h1 class=\"page\">JPG to PDF — Convert JPG Images to PDF</h1>\n<p class=\"lede\">Convert JPG to PDF and turn your JPG photos into a single PDF file — free, online, with no sign-up and no uploads. One image per page, perfect for documents, assignments and scanned pages. For the full method, read our guide: <a href=\"/blog/how-to-convert-jpg-to-pdf/\">How to Convert JPG to PDF Online Free</a>.</p>\n<p>Pair it with the free <a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a> or the <a href=\"/tools/image-to-pdf/\">Image to PDF</a>. For the full method, read our guide <a href=\"/blog/how-to-convert-jpg-to-pdf/\">How to Convert JPG to PDF Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"i2p-file\">Choose one or more JPG images</label>\n<input type=\"file\" id=\"i2p-file\" accept=\"image/jpeg,.jpg,.jpeg\" multiple>\n<button class=\"btn\" id=\"i2p-btn\" type=\"button\">Create PDF</button>\n<div class=\"result\" id=\"i2p-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert JPG to PDF</h2>\n<p>Select your JPG images (hold Ctrl or tap to pick several), then press Create PDF. Each image is centred on its own page, scaled to fit while keeping its shape, and the finished PDF downloads instantly. Everything happens in your browser — no uploads, no watermarks, no page limits.</p>\n</section>\n<section class=\"block\">\n<h2>JPG to PDF — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert JPG to PDF?</h3><p>Choose one or more JPG images and press Create PDF. Each JPG becomes one page of the finished PDF, in the order you selected them.</p></div>\n<div class=\"faq\"><h3>Can I convert multiple JPG files into one PDF?</h3><p>Yes — select as many JPG images as you like and they are combined into a single PDF, one image per page.</p></div>\n<div class=\"faq\"><h3>Are my JPG images uploaded anywhere?</h3><p>No. The PDF is assembled entirely in your browser; your images never leave your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-jpg/\">PDF to JPG</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/blog/how-to-convert-jpg-to-pdf/\">How to Convert JPG to PDF</a><a href=\"/blog/christmas-crafts-for-kids/\">Christmas Crafts for Kids</a></div>\n</section>\n</div>";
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
        <title>JPG to PDF — Convert JPG to PDF Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta name="keywords" content={"jpg to pdf, convert jpg to pdf, jpg to pdf online, photo to pdf, jpg to pdf free, jpeg to pdf"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/jpg-to-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"JPG to PDF — Convert JPG to PDF Free Online"} />
        <meta property="og:description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/jpg-to-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"JPG to PDF — Convert JPG to PDF Free Online"} />
        <meta name="twitter:description" content={"Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "JPG to PDF", "url": "https://gettoolskaro.com/tools/jpg-to-pdf/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert JPG to PDF free online: turn JPG photos into a single PDF file, one image per page. No sign-up, no uploads — private, in your browser."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert JPG to PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Choose one or more JPG images and press Create PDF. Each JPG becomes one page of the finished PDF, in the order you selected them."}}, {"@type": "Question", "name": "Can I convert multiple JPG files into one PDF?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — select as many JPG images as you like and they are combined into a single PDF, one image per page."}}, {"@type": "Question", "name": "Are my JPG images uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The PDF is assembled entirely in your browser; your images never leave your device."}}]}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "JPG to PDF", "item": "https://gettoolskaro.com/tools/jpg-to-pdf/"}]}) }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
