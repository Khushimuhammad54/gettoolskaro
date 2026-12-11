import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Image to JPG</div>\n<h1 class=\"page\">Image to JPG — Convert Any Image to JPG</h1>\n<p class=\"lede\">Convert any image to JPG — PNG, WebP, GIF or BMP — and get a small, universal JPG photo — free, online, with no sign-up and no uploads. Perfect for forms, uploads and websites that only accept JPG. For the full method, read our guide: <a href=\"/blog/how-to-convert-image-to-jpg/\">How to Convert an Image to JPG Free</a>.</p>\n<p>You may also need the free <a href=\"/tools/image-converter/\">Image Converter</a> and the <a href=\"/tools/png-to-jpg/\">PNG to JPG</a> — and our guide <a href=\"/blog/how-to-convert-image-to-jpg/\">How to Convert Image to JPG Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"iv-file\">Choose an image</label>\n<input type=\"file\" id=\"iv-file\" accept=\"image/*\">\n<p id=\"iv-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<label for=\"iv-type\">Convert to</label>\n<select id=\"iv-type\">\n<option value=\"image/jpeg\" selected>JPG</option><option value=\"image/png\">PNG</option><option value=\"image/webp\">WebP</option>\n</select>\n<button class=\"btn\" id=\"iv-btn\" type=\"button\">Convert image</button>\n<div class=\"result\" id=\"iv-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert an Image to JPG</h2>\n<p>Select any image, make sure JPG is selected as the target format, and press Convert image. Your image is converted in your browser and the JPG downloads instantly. Nothing is uploaded to any server.</p>\n</section>\n<section class=\"block\">\n<h2>What Happens to Transparency?</h2>\n<p>JPG does not support transparency, so transparent areas are filled with white during conversion. If you need transparency preserved, convert to PNG or WebP instead.</p>\n</section>\n<section class=\"block\">\n<h2>Image to JPG — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert an image to JPG?</h3><p>Choose any image — PNG, WebP, GIF or BMP — make sure JPG is selected, and press Convert image. The JPG downloads instantly.</p></div>\n<div class=\"faq\"><h3>What happens to transparency when converting to JPG?</h3><p>JPG does not support transparency, so transparent areas are filled with white. If you need transparency, convert to PNG or WebP instead.</p></div>\n<div class=\"faq\"><h3>Are my images uploaded to a server?</h3><p>No. Conversion happens entirely in your browser on your own device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/png-to-jpg/\">PNG to JPG</a><a href=\"/tools/jpg-to-png/\">JPG to PNG</a><a href=\"/tools/image-compressor/\">Image Compressor</a></div>\n</section>\n</div>";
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
        <title>Image to JPG — Convert Images to JPG Free | GetToolKaro</title>
        <meta name="description" content={"Convert any image to JPG free online: turn PNG, WebP or GIF pictures into a small JPG photo. No sign-up, no uploads — private, in your browser."} />
        <meta name="keywords" content={"image to jpg, convert image to jpg, image to jpg online, png to jpg, webp to jpg, picture to jpg"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-to-jpg/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image to JPG — Convert Images to JPG Free"} />
        <meta property="og:description" content={"Convert any image to JPG free online: turn PNG, WebP or GIF pictures into a small JPG photo. No sign-up, no uploads — private, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-to-jpg/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image to JPG — Convert Images to JPG Free"} />
        <meta name="twitter:description" content={"Convert any image to JPG free online: turn PNG, WebP or GIF pictures into a small JPG photo. No sign-up, no uploads — private, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "Image to JPG", "url": "https://gettoolskaro.com/tools/image-to-jpg/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert any image to JPG free online: turn PNG, WebP or GIF pictures into a small JPG photo. No sign-up, no uploads — private, in your browser."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert an image to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose any image — PNG, WebP, GIF or BMP — make sure JPG is selected, and press Convert image. The JPG downloads instantly."}}, {"@type": "Question", "name": "What happens to transparency when converting to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "JPG does not support transparency, so transparent areas are filled with white. If you need transparency, convert to PNG or WebP instead."}}, {"@type": "Question", "name": "Are my images uploaded to a server?", "acceptedAnswer": {"@type": "Answer", "text": "No. Conversion happens entirely in your browser on your own device."}}]}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Image to JPG", "item": "https://gettoolskaro.com/tools/image-to-jpg/"}]}) }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
