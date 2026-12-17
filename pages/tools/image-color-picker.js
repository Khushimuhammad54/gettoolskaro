import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Image Color Picker</div>\n<h1 class=\"page\">Image Color Picker — Pick HEX & RGB Colors</h1>\n<p class=\"lede\">Upload an image and click anywhere on it to get the exact colour at that point — HEX and RGB codes you can copy straight into your design or code. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-pick-a-color-from-an-image/\">how to Pick a Color from an Image</a>.</p>\n<p><b>Quick answer:</b> Image Color Picker — Pick HEX &amp; RGB Colors — Free image color picker. Upload an image and click any point to get its exact HEX and RGB color code. Perfect for designers — runs in your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/invert-image-colors/\">Invert Image Colors</a> or the <a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a>, and read our guide <a href=\"/blog/how-to-pick-a-color-from-an-image/\">How to Pick a Color from an Image</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"cp-file\">Choose an image</label>\n<input type=\"file\" id=\"cp-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<div class=\"result\" id=\"cp-out\"><canvas id=\"cp-canvas\" style=\"max-width:100%;border-radius:8px;cursor:crosshair\"></canvas>\n<p style=\"margin-top:10px\">Clicked colour: <span id=\"cp-swatch\" style=\"display:inline-block;width:22px;height:22px;border:1px solid #999;border-radius:5px;vertical-align:middle\"></span> <b id=\"cp-hex\">#------</b> · <span id=\"cp-rgb\">rgb(-, -, -)</span> <button class=\"btn ghost\" id=\"cp-copy\" type=\"button\">Copy HEX</button></p></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Image Color Picker</h2>\n<ol>\n<li>Choose an image from your device.</li>\n<li>Click (or tap) the exact spot whose colour you need.</li>\n<li>Copy the HEX code, or read the RGB values alongside it.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Designers constantly need the exact colour from a logo, photo or screenshot. This eyedropper reads the pixel you click and gives you the code in HEX and RGB — the two formats every design tool and website uses. Your image never leaves your device.</p>\n</section>\n<section class=\"block\">\n<h2>Image Color Picker FAQs</h2>\n<div class=\"faq\"><h3>How accurate is the picked colour?</h3><p>It is the exact pixel value from your image file at the point you click — no estimation.</p></div>\n<div class=\"faq\"><h3>What is the difference between HEX and RGB?</h3><p>They are two ways of writing the same colour: HEX like #2563eb is common in web design, RGB like rgb(37, 99, 235) is common in code and graphics tools.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded to a server?</h3><p>No — it is opened and read in your browser only.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a>\n<a href=\"/blog/christmas-outfit-ideas/\">Christmas Outfit Ideas</a></div></section>\n</div>";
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
        <title>Image Color Picker — Pick HEX & RGB Colors | GetToolKaro</title>
        <meta name="description" content={"Free image color picker. Upload an image and click any point to get its exact HEX and RGB color code. Perfect for designers — runs in your browser."} />
        <meta name="keywords" content={"image color picker, color picker from image, hex color from image, eyedropper tool online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-color-picker/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image Color Picker — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free image color picker. Upload an image and click any point to get its exact HEX and RGB color code. Perfect for designers — runs in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-color-picker/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Image Color Picker — Pick HEX &amp; RGB Colors — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image Color Picker — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free image color picker. Upload an image and click any point to get its exact HEX and RGB color code. Perfect for designers — runs in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Image Color Picker\",\"url\":\"https://gettoolskaro.com/tools/image-color-picker/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"How accurate is the picked colour?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It is the exact pixel value from your image file at the point you click \\u2014 no estimation.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between HEX and RGB?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"They are two ways of writing the same colour: HEX like #2563eb is common in web design, RGB like rgb(37, 99, 235) is common in code and graphics tools.\"}}, {\"@type\": \"Question\", \"name\": \"Is my image uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 it is opened and read in your browser only.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image Color Picker\",\"item\":\"https://gettoolskaro.com/tools/image-color-picker/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Image Color Picker \\u2014 Pick HEX & RGB Colors | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/image-color-picker/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
