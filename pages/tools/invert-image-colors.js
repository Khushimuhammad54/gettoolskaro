import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Invert Image Colors</div>\n<h1 class=\"page\">Invert Image Colors — Photo Negative Maker</h1>\n<p class=\"lede\">Turn any image into its colour negative — every colour becomes its opposite. One click to invert, one click to download. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-invert-image-colors-online/\">how to Invert Image Colors Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"ii-file\">Choose an image</label>\n<input type=\"file\" id=\"ii-file\" accept=\"image/*\">\n<div class=\"result\" id=\"ii-out\"><canvas id=\"ii-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ii-dl\" type=\"button\">Download inverted image</button></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Invert Image Colors</h2>\n<ol>\n<li>Choose an image from your device.</li>\n<li>It is inverted instantly — dark becomes light, and every colour flips to its opposite.</li>\n<li>Download the negative as a PNG.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Inverting colours makes photo negatives, x-ray-style effects, and high-contrast versions of diagrams that are easier for some eyes to read. It is also the quickest way to turn a dark-mode screenshot into a light-mode one. All processing is on your device.</p>\n</section>\n<section class=\"block\">\n<h2>Invert Image Colors FAQs</h2>\n<div class=\"faq\"><h3>What does inverting do to colours?</h3><p>Each colour channel is replaced by 255 minus its value: white becomes black, red becomes cyan, blue becomes yellow, and so on.</p></div>\n<div class=\"faq\"><h3>Can I invert back to the original?</h3><p>Yes — inverting an inverted image restores the original exactly.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded?</h3><p>No, the inversion happens in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/image-compressor/\">Image Compressor</a>\n</div></section>\n</div>";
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
        <title>Invert Image Colors — Photo Negative Maker | ToolKaro</title>
        <meta name="description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta name="keywords" content={"invert image colors, photo negative, invert colors online, negative image maker"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/invert-image-colors/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Invert Image Colors — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/invert-image-colors/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Invert Image Colors — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free invert image colors tool. Turn any photo into its negative with one click and download it. Works in your browser — nothing is uploaded."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Invert Image Colors\",\"url\":\"https://gettoolskaro.com/tools/invert-image-colors/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What does inverting do to colours?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Each colour channel is replaced by 255 minus its value: white becomes black, red becomes cyan, blue becomes yellow, and so on.\"}}, {\"@type\": \"Question\", \"name\": \"Can I invert back to the original?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 inverting an inverted image restores the original exactly.\"}}, {\"@type\": \"Question\", \"name\": \"Is my image uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, the inversion happens in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Invert Image Colors\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Choose an image from your device.\"}, {\"@type\": \"HowToStep\", \"text\": \"It is inverted instantly — dark becomes light, and every colour flips to its opposite.\"}, {\"@type\": \"HowToStep\", \"text\": \"Download the negative as a PNG.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Invert Image Colors\",\"item\":\"https://gettoolskaro.com/tools/invert-image-colors/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
