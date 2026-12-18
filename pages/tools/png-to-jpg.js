import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PNG to JPG</div>\n<h1 class=\"page\">PNG to JPG</h1>\n<p class=\"lede\">Convert PNG images to smaller JPG files instantly.</p>\n<div class=\"toolbox\">\n<label for=\"iv-file\">Choose an image</label>\n<input type=\"file\" id=\"iv-file\" accept=\"image/png,.png\">\n<p id=\"iv-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<label for=\"iv-type\">Convert to</label>\n<select id=\"iv-type\">\n<option value=\"image/jpeg\" selected>JPG</option><option value=\"image/png\">PNG</option><option value=\"image/webp\">WebP</option>\n</select>\n<button class=\"btn\" id=\"iv-btn\" type=\"button\">Convert image</button>\n<div class=\"result\" id=\"iv-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert PNG to JPG</summary>\n<p>Select a PNG image, make sure JPG is selected as the target format, and press Convert image. Your PNG is converted in your browser and the JPG downloads instantly. Nothing is uploaded to any server.</p>\n<p><a href=\"/blog/how-to-convert-png-to-jpg/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>PNG vs JPG — What Changes?</summary>\n<p>PNG is lossless and supports transparency; JPG is smaller and works everywhere but has no transparency. Transparent areas become white when you convert PNG to JPG. If your PNG is a photo, the JPG will be much smaller with almost no visible difference.</p>\n</details>\n<details class=\"guide-panel\"><summary>PNG to JPG — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I convert PNG to JPG?</h3><p>Choose a PNG image, make sure JPG is selected, and press Convert image. The JPG downloads instantly.</p></div>\n<div class=\"faq\"><h3>Will converting PNG to JPG lose quality?</h3><p>A photo PNG converts to JPG with almost no visible difference, and the file gets much smaller. Sharp graphics and text can look slightly softer, because JPG compresses flat colours less cleanly than PNG.</p></div>\n<div class=\"faq\"><h3>What happens to transparency when I convert PNG to JPG?</h3><p>JPG does not support transparency, so transparent areas are filled with white. If you need transparency, convert to PNG or WebP instead.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>PNG to JPG: Shrink Screenshots and Graphics</h2><p>A PNG screenshot can be 2–5 MB. The same image as JPG is often 200–400 KB, which uploads faster and fits email limits. That size saving is the main reason to convert PNG to JPG.</p><p>Remember two losses: transparency becomes a solid background, and sharp text edges may blur slightly. Converting a logo for a website? Keep PNG. Converting a photo or a big screenshot to share? JPG wins. To go the other way for editing, use <a href=\"/tools/jpg-to-png/\">JPG to PNG</a>.</p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/jpg-to-png/\">JPG to PNG</a><a href=\"/tools/image-to-jpg/\">Image to JPG</a><a href=\"/tools/image-compressor/\">Image Compressor</a></div>\n</section>\n</div>";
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
        <title>PNG to JPG — Convert PNG to JPG Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert PNG to JPG free online: turn PNG images into smaller JPG photos in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta name="keywords" content={"png to jpg, convert png to jpg, png to jpg online, png to jpeg, png to jpg free, convert png image to jpg"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/png-to-jpg/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"PNG to JPG — Convert PNG to JPG Free Online"} />
        <meta property="og:description" content={"Convert PNG to JPG free online: turn PNG images into smaller JPG photos in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/png-to-jpg/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"PNG to JPG — Convert PNG to JPG Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"PNG to JPG — Convert PNG to JPG Free Online"} />
        <meta name="twitter:description" content={"Convert PNG to JPG free online: turn PNG images into smaller JPG photos in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "PNG to JPG", "url": "https://gettoolskaro.com/tools/png-to-jpg/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert PNG to JPG free online: turn PNG images into smaller JPG photos in seconds, right in your browser. No sign-up, no uploads — private and free."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert PNG to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PNG image, make sure JPG is selected, and press Convert image. The JPG downloads instantly."}}, {"@type": "Question", "name": "Will converting PNG to JPG lose quality?", "acceptedAnswer": {"@type": "Answer", "text": "A photo PNG converts to JPG with almost no visible difference, and the file gets much smaller. Sharp graphics and text can look slightly softer, because JPG compresses flat colours less cleanly than PNG."}}, {"@type": "Question", "name": "What happens to transparency when I convert PNG to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "JPG does not support transparency, so transparent areas are filled with white. If you need transparency, convert to PNG or WebP instead."}}]}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "PNG to JPG", "item": "https://gettoolskaro.com/tools/png-to-jpg/"}]}) }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
