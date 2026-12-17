import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Invert Image Colors</div>\n<h1 class=\"page\">Invert Image Colors — Photo Negative Maker</h1>\n<p class=\"lede\">Turn any image into its colour negative — every colour becomes its opposite. One click to invert, one click to download. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-invert-image-colors-online/\">how to Invert Image Colors Online Free</a>.</p>\n<p><b>Quick answer:</b> Invert Image Colors — Photo Negative Maker — Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a> or the <a href=\"/tools/image-color-picker/\">Image Color Picker</a>, and read our guide <a href=\"/blog/how-to-invert-image-colors-online/\">How to Invert Image Colors Online Free</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"ii-file\">Choose an image</label>\n<input type=\"file\" id=\"ii-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<div class=\"result\" id=\"ii-out\"><canvas id=\"ii-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ii-dl\" type=\"button\">Download inverted image</button></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Invert Image Colors</h2>\n<ol>\n<li>Choose an image from your device.</li>\n<li>It is inverted instantly — dark becomes light, and every colour flips to its opposite.</li>\n<li>Download the negative as a PNG.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Inverting colours makes photo negatives, x-ray-style effects, and high-contrast versions of diagrams that are easier for some eyes to read. It is also the quickest way to turn a dark-mode screenshot into a light-mode one. All processing is on your device.</p>\n</section>\n<section class=\"block\">\n<h2>Invert Image Colors FAQs</h2>\n<div class=\"faq\"><h3>What does inverting do to colours?</h3><p>Each colour channel is replaced by 255 minus its value: white becomes black, red becomes cyan, blue becomes yellow, and so on.</p></div>\n<div class=\"faq\"><h3>Can I invert back to the original?</h3><p>Yes — inverting an inverted image restores the original exactly.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded?</h3><p>No, the inversion happens in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/image-compressor/\">Image Compressor</a>\n</div></section>\n</div>";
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
        <title>Invert Image Colors — Photo Negative Maker | GetToolKaro</title>
        <meta name="description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta name="keywords" content={"invert image colors, photo negative, invert colors online, negative image maker"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/invert-image-colors/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Invert Image Colors — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/invert-image-colors/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Invert Image Colors — Photo Negative Maker — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Invert Image Colors — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Invert Image Colors\",\"url\":\"https://gettoolskaro.com/tools/invert-image-colors/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What does inverting do to colours?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Each colour channel is replaced by 255 minus its value: white becomes black, red becomes cyan, blue becomes yellow, and so on.\"}}, {\"@type\": \"Question\", \"name\": \"Can I invert back to the original?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 inverting an inverted image restores the original exactly.\"}}, {\"@type\": \"Question\", \"name\": \"Is my image uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, the inversion happens in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Invert Image Colors\",\"item\":\"https://gettoolskaro.com/tools/invert-image-colors/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Invert Image Colors \\u2014 Photo Negative Maker | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/invert-image-colors/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
