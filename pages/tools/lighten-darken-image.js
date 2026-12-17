import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Lighten / Darken Image</div>\n<h1 class=\"page\">Lighten / Darken Image</h1>\n<p class=\"lede\">Lighten & Darken Image online — too dark or too bright? Slide to lighten or darken any photo, preview the result instantly, and download the fixed image. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-lighten-or-darken-an-image/\">how to Lighten or Darken an Image</a>.</p>\n<p><b>Quick answer:</b> Lighten &amp; Darken Image — Brightness Adjuster — Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/image-compressor/\">Image Compressor</a> and the <a href=\"/tools/invert-image-colors/\">Invert Image Colors</a> — and our guide <a href=\"/blog/how-to-lighten-or-darken-an-image/\">How to Lighten or Darken an Image</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"ld-file\">Choose an image</label>\n<input type=\"file\" id=\"ld-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<label for=\"ld-range\">Brightness: <span id=\"ld-val\">0</span></label>\n<input type=\"range\" id=\"ld-range\" min=\"-100\" max=\"100\" value=\"0\">\n<div class=\"result\" id=\"ld-out\"><canvas id=\"ld-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ld-dl\" type=\"button\">Download adjusted image</button></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Lighten / Darken Image</h2>\n<ol>\n<li>Choose a photo from your device.</li>\n<li>Move the slider left to darken or right to lighten until it looks right.</li>\n<li>Download the adjusted image as a PNG.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Phone photos often come out too dark indoors or washed out in bright sun. A simple brightness correction rescues many of them. The adjustment happens on your device — your photo is never uploaded.</p>\n</section>\n<section class=\"block\">\n<h2>Lighten / Darken Image FAQs</h2>\n<div class=\"faq\"><h3>Does this reduce image quality?</h3><p>The image is saved as a PNG at its original size, so no extra compression is added. Extreme lightening of very dark photos can reveal noise that was hidden in the shadows.</p></div>\n<div class=\"faq\"><h3>What is the difference between lighten and darken here?</h3><p>One slider does both: positive values lighten, negative values darken, and 0 is the original photo.</p></div>\n<div class=\"faq\"><h3>Is my photo uploaded anywhere?</h3><p>No. The editing happens in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a>\n</div></section>\n</div>";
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
        <title>Lighten & Darken Image — Brightness Adjuster | GetToolKaro</title>
        <meta name="description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download."} />
        <meta name="keywords" content={"lighten image, darken image, brighten photo online, image brightness adjuster"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/lighten-darken-image/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Lighten / Darken Image — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download — your image never leaves your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/lighten-darken-image/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Lighten &amp; Darken Image — Brightness Adjuster — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Lighten / Darken Image — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download — your image never leaves your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Lighten / Darken Image\",\"url\":\"https://gettoolskaro.com/tools/lighten-darken-image/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Does this reduce image quality?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The image is saved as a PNG at its original size, so no extra compression is added. Extreme lightening of very dark photos can reveal noise that was hidden in the shadows.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between lighten and darken here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"One slider does both: positive values lighten, negative values darken, and 0 is the original photo.\"}}, {\"@type\": \"Question\", \"name\": \"Is my photo uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The editing happens in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Lighten / Darken Image\",\"item\":\"https://gettoolskaro.com/tools/lighten-darken-image/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Lighten & Darken Image \\u2014 Brightness Adjuster | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/lighten-darken-image/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
