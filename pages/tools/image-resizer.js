import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Image Resizer</div>\n<h1 class=\"page\">Image Resizer — Resize Images to Exact Pixels</h1>\n<p class=\"lede\">Resize any image to exact pixel dimensions — for online forms, websites and social media — right in your browser. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-resize-image-for-social-media/\">how to Resize an Image for Social Media</a>.</p>\n<p>For the next step, try the free <a href=\"/tools/image-compressor/\">Image Compressor</a> or the <a href=\"/tools/image-converter/\">Image Converter</a>, and read our guide <a href=\"/blog/how-to-resize-image-for-social-media/\">How to Resize an Image for Social Media</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"ir-file\">Choose an image</label>\n<input type=\"file\" id=\"ir-file\" accept=\"image/*\">\n<p id=\"ir-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<div class=\"row\">\n<div><label for=\"ir-w\">New width (px)</label><input type=\"number\" id=\"ir-w\" min=\"1\"></div>\n<div><label for=\"ir-h\">New height (px)</label><input type=\"number\" id=\"ir-h\" min=\"1\"></div>\n</div>\n<button class=\"btn\" id=\"ir-btn\" type=\"button\">Resize image</button>\n<div class=\"result\" id=\"ir-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Resize an Image</h2>\n<ol>\n<li>Select an image — the tool shows its current dimensions.</li>\n<li>Type the new width and height in pixels.</li>\n<li>Click “Resize image” and download the result as a PNG.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Common Image Sizes</h2>\n<p>Different platforms want different sizes. Useful references: YouTube thumbnail 1280 × 720, Instagram post 1080 × 1080, Instagram/Facebook story and reels cover 1080 × 1920, Facebook post 1200 × 630, website hero images 1920 × 1080, and profile pictures are usually displayed square, so 800 × 800 works well. Online application forms often demand small exact sizes such as 350 × 450 pixels.</p>\n<p>Tip: to keep a photo's proportions, scale both numbers by the same factor — halving the width means halving the height. If the resized file is still too big for a form's size limit, run it through the <a href=\"/tools/image-compressor/\">Image Compressor</a> next. To switch formats (for example PNG to JPG), use the <a href=\"/tools/image-converter/\">Image Converter</a>.</p>\n</section>\n<section class=\"block\">\n<h2>Image Resizer FAQs</h2>\n<div class=\"faq\"><h3>What size should a passport-style photo be?</h3><p>Requirements vary by country and form. A common digital size is 350 × 450 pixels or 600 × 600 pixels. Always check the exact pixel and file-size requirements on the form, then set those numbers here and compress afterwards if the file is still too large.</p></div>\n<div class=\"faq\"><h3>Will resizing make my image blurry?</h3><p>Making an image smaller stays sharp. Making it much larger than the original can look soft, because the tool has to stretch existing pixels. For best quality, start from the largest original you have.</p></div>\n<div class=\"faq\"><h3>Are my images uploaded anywhere?</h3><p>No. Resizing happens on your own device inside your browser. Nothing is sent to a server.</p></div>\n<div class=\"faq\"><h3>How do I resize an image?</h3><p>Choose an image, set the exact width and height you need, and press Resize image. The resized image downloads instantly — free, in your browser, with no sign-up.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/unit-converter/\">Unit Converter</a>\n<a href=\"/blog/cozy-christmas-mantle-decor-ideas/\">Cozy Christmas Mantle Decor Ideas</a></div></section>\n</div>";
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
        <title>Image Resizer — Resize Images to Exact Pixels | GetToolKaro</title>
        <meta name="description" content={"Free image resizer. Resize any image to exact pixel width and height for websites, application forms and social media. Works privately in your browser."} />
        <meta name="keywords" content={"image resizer, resize image online, resize photo, image size changer, resize image to pixels, photo resizer"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-resizer/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image Resizer — Exact Pixel Sizes, Free"} />
        <meta property="og:description" content={"Resize images to any pixel dimensions in your browser. No upload needed."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-resizer/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image Resizer — Exact Pixel Sizes, Free"} />
        <meta name="twitter:description" content={"Resize images to any pixel dimensions in your browser. No upload needed."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Image Resizer\",\"url\":\"https://gettoolskaro.com/tools/image-resizer/\",\"applicationCategory\":\"MultimediaApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What size should a passport-style photo be?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Requirements vary by country and form. A common digital size is 350 × 450 pixels or 600 × 600 pixels. Always check the exact pixel and file-size requirements on the form, then set those numbers here and compress afterwards if the file is still too large.\"}},{\"@type\":\"Question\",\"name\":\"Will resizing make my image blurry?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Making an image smaller stays sharp. Making it much larger than the original can look soft, because the tool has to stretch existing pixels. For best quality, start from the largest original you have.\"}},{\"@type\":\"Question\",\"name\":\"Are my images uploaded anywhere?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Resizing happens on your own device inside your browser. Nothing is sent to a server.\"}},{\"@type\":\"Question\",\"name\":\"How do I resize an image?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Choose an image, set the exact width and height you need, and press Resize image. The resized image downloads instantly — free, in your browser, with no sign-up.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image Resizer\",\"item\":\"https://gettoolskaro.com/tools/image-resizer/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
