import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> \u203a <a href=\"/tools/\">Tools</a> \u203a Image Tools</div>\n<h1 class=\"page\">Free Image Tools \u2014 Compress, Resize & Convert</h1>\n<p class=\"lede\">Compress photos for WhatsApp, resize images to exact pixels, convert between JPG, PNG and WebP, pick colours, invert a photo and extract text from a picture. Everything happens on your device, so personal photos stay private.</p>\n<section class=\"block\"><h2>Image Tools on GetToolKaro</h2><div class=\"related\"><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/image-to-jpg/\">Image to JPG</a><a href=\"/tools/png-to-jpg/\">PNG to JPG</a><a href=\"/tools/jpg-to-png/\">JPG to PNG</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a><a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/lighten-darken-image/\">Lighten & Darken Image</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/tools/compress-image-to-100kb/\">Compress Image to 100KB</a><a href=\"/tools/heic-to-jpg/\">HEIC to JPG</a><a href=\"/tools/webp-to-jpg/\">WebP to JPG</a></div></section>\n<section class=\"block\"><h2>Who Uses These Tools?</h2><p>Sellers shrink product photos so listings load fast. Students extract text from a photographed page. Designers grab an exact HEX colour from a logo. Pick a tool below and finish in under a minute.</p><p>Every tool is free, needs no sign-up, and runs in your browser. Read the matching how-to guides on the <a href=\"/blog/\">GetToolKaro blog</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p></section>\n<section class=\"block\"><h2>Image Tools \u2014 Common Questions</h2><h3>Will compressing ruin my photo?</h3><p>The compressor balances size and quality, so photos stay clear on screen. Keep your original as a backup.</p><h3>Are images uploaded?</h3><p>No. Image tools process pictures inside your browser.</p><h3>JPG or PNG \u2014 which should I choose?</h3><p>JPG suits photos and small files. PNG suits logos, screenshots and transparent backgrounds.</p></section>\n<section class=\"block\"><h2>Browse Other Categories</h2><p><a href=\"/tools/pdf-tools/\">PDF Tools</a> \u00b7 <a href=\"/tools/calculators/\">Calculators</a> \u00b7 <a href=\"/tools/converters/\">Converters & Text Tools</a> \u00b7 <a href=\"/tools/image-tools/\">Image Tools</a> \u00b7 <a href=\"/tools/file-tools/\">File Tools</a> \u00b7 <a href=\"/tools/seo-web-tools/\">SEO & Web Tools</a> \u00b7 <a href=\"/tools/youtube-social/\">YouTube & Social Tools</a> \u00b7 <a href=\"/tools/safety-downloads/\">Safety Tools</a> \u00b7 <a href=\"/tools/jobs-career/\">Jobs & Career Tools</a></p></section>\n</div>";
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
        <title>Free Image Tools — Compress, Resize & Convert | GetToolKaro</title>
        <meta name="description" content={"Compress photos for WhatsApp, resize images to exact pixels, convert between JPG, PNG and WebP, pick colours, invert a photo and extract text from a."} />
        <meta name="keywords" content={"image tools, free image tools online, gettoolskaro"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-tools/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image Tools"} />
        <meta property="og:description" content={"Compress photos for WhatsApp, resize images to exact pixels, convert between JPG, PNG and WebP, pick colours, invert a photo and extract text from a."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-tools/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Free Image Tools — Compress, Resize & Convert"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image Tools"} />
        <meta name="twitter:description" content={"Compress photos for WhatsApp, resize images to exact pixels, convert between JPG, PNG and WebP, pick colours, invert a photo and extract text from a."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/tools/image-tools/\"}]}" }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"ItemList\", \"name\": \"Image Tools\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Image Compressor\", \"item\": \"https://gettoolskaro.com/tools/image-compressor/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Image Resizer\", \"item\": \"https://gettoolskaro.com/tools/image-resizer/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Image Converter\", \"item\": \"https://gettoolskaro.com/tools/image-converter/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"Image to JPG\", \"item\": \"https://gettoolskaro.com/tools/image-to-jpg/\"}, {\"@type\": \"ListItem\", \"position\": 5, \"name\": \"PNG to JPG\", \"item\": \"https://gettoolskaro.com/tools/png-to-jpg/\"}, {\"@type\": \"ListItem\", \"position\": 6, \"name\": \"JPG to PNG\", \"item\": \"https://gettoolskaro.com/tools/jpg-to-png/\"}, {\"@type\": \"ListItem\", \"position\": 7, \"name\": \"Image Color Picker\", \"item\": \"https://gettoolskaro.com/tools/image-color-picker/\"}, {\"@type\": \"ListItem\", \"position\": 8, \"name\": \"Invert Image Colors\", \"item\": \"https://gettoolskaro.com/tools/invert-image-colors/\"}, {\"@type\": \"ListItem\", \"position\": 9, \"name\": \"Lighten & Darken Image\", \"item\": \"https://gettoolskaro.com/tools/lighten-darken-image/\"}, {\"@type\": \"ListItem\", \"position\": 10, \"name\": \"Image to Text (OCR)\", \"item\": \"https://gettoolskaro.com/tools/image-to-text/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Free Image Tools \\u2014 Compress, Resize & Convert | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/image-tools/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
