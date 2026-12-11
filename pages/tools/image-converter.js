import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Image Converter</div>\n<h1 class=\"page\">Image Converter — Convert PNG, JPG & WebP</h1>\n<p class=\"lede\">Convert images between JPG, PNG and WebP formats — for forms that demand JPG, logos that need PNG transparency, or websites that want WebP speed. For the full method, read our guide: <a href=\"/blog/image-converter-jpg-png-webp/\">JPG to PNG, PNG to WebP: Image Converter</a>.</p>\n<p>Pair it with the free <a href=\"/tools/image-compressor/\">Image Compressor</a> or the <a href=\"/tools/image-resizer/\">Image Resizer</a>. For the full method, read our guide <a href=\"/blog/image-converter-jpg-png-webp/\">JPG to PNG, PNG to WebP: Image Converter</a>.</p>\n<div class=\"toolbox\">\n<label for=\"iv-file\">Choose an image</label>\n<input type=\"file\" id=\"iv-file\" accept=\"image/*\">\n<p id=\"iv-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<label for=\"iv-type\">Convert to</label>\n<select id=\"iv-type\">\n<option value=\"image/jpeg\">JPG</option>\n<option value=\"image/png\">PNG</option>\n<option value=\"image/webp\">WebP</option>\n</select>\n<button class=\"btn\" id=\"iv-btn\" type=\"button\">Convert image</button>\n<div class=\"result\" id=\"iv-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert an Image</h2>\n<ol>\n<li>Select the image you want to convert.</li>\n<li>Choose the target format: JPG, PNG or WebP.</li>\n<li>Click “Convert image” and download the new file.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>JPG vs PNG vs WebP — Which One Do You Need?</h2>\n<p><b>JPG</b> is the universal photo format: small files, works everywhere, but no transparency and slight quality loss each time you re-save. <b>PNG</b> is lossless and supports transparent backgrounds — perfect for logos, icons and screenshots — but photo files can be several times larger than JPG. <b>WebP</b> is the modern web format: photo quality close to JPG at noticeably smaller sizes, with transparency support; all current browsers handle it, though some older software and forms still ask for JPG or PNG.</p>\n<p>Common jobs: a form rejects your PNG photo — convert to JPG here, then shrink it with the <a href=\"/tools/image-compressor/\">Image Compressor</a> if needed. A logo needs a transparent background kept — convert to PNG or WebP, not JPG. Wrong dimensions as well? Fix them with the <a href=\"/tools/image-resizer/\">Image Resizer</a>.</p>\n</section>\n<section class=\"block\">\n<h2>Image Converter FAQs</h2>\n<div class=\"faq\"><h3>Which image format should I use?</h3><p>JPG is best for photos and smallest file sizes. PNG keeps sharp edges and transparency, ideal for logos and screenshots. WebP gives the smallest files for websites and is supported by all modern browsers.</p></div>\n<div class=\"faq\"><h3>What happens to transparency when converting PNG to JPG?</h3><p>JPG does not support transparency, so transparent areas are filled with white during conversion. If you need transparency preserved, convert to PNG or WebP instead.</p></div>\n<div class=\"faq\"><h3>Are my images uploaded to a server?</h3><p>No. Conversion happens entirely in your browser on your own device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/png-to-jpg/\">PNG to JPG</a><a href=\"/tools/jpg-to-png/\">JPG to PNG</a><a href=\"/tools/image-to-jpg/\">Image to JPG</a>\n</div></section>\n</div>";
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
        <title>Image Converter — Convert PNG, JPG & WebP | GetToolKaro</title>
        <meta name="description" content={"Free image converter. Convert images between JPG, PNG and WebP formats instantly in your browser — no upload, no watermark, no sign-up."} />
        <meta name="keywords" content={"image converter, png to jpg, jpg to png, webp converter, convert image online, image format converter"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image Converter — JPG, PNG & WebP"} />
        <meta property="og:description" content={"Convert image formats instantly in your browser. Private and free."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image Converter — JPG, PNG & WebP"} />
        <meta name="twitter:description" content={"Convert image formats instantly in your browser. Private and free."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Image Converter\",\"url\":\"https://gettoolskaro.com/tools/image-converter/\",\"applicationCategory\":\"MultimediaApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"Which image format should I use?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"JPG is best for photos and smallest file sizes. PNG keeps sharp edges and transparency, ideal for logos and screenshots. WebP gives the smallest files for websites and is supported by all modern browsers.\"}},\n{\"@type\":\"Question\",\"name\":\"What happens to transparency when converting PNG to JPG?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"JPG does not support transparency, so transparent areas are filled with white during conversion. If you need transparency preserved, convert to PNG or WebP instead.\"}},\n{\"@type\":\"Question\",\"name\":\"Are my images uploaded to a server?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Conversion happens entirely in your browser on your own device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image Converter\",\"item\":\"https://gettoolskaro.com/tools/image-converter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
