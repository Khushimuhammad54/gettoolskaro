import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Lighten / Darken Image</div>\n<h1 class=\"page\">Lighten / Darken Image</h1>\n<p class=\"lede\">Lighten & Darken Image online — too dark or too bright? Slide to lighten or darken any photo, preview the result instantly, and download the fixed image. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-lighten-or-darken-an-image/\">how to Lighten or Darken an Image</a>.</p>\n<div class=\"toolbox\">\n<label for=\"ld-file\">Choose an image</label>\n<input type=\"file\" id=\"ld-file\" accept=\"image/*\">\n<label for=\"ld-range\">Brightness: <span id=\"ld-val\">0</span></label>\n<input type=\"range\" id=\"ld-range\" min=\"-100\" max=\"100\" value=\"0\">\n<div class=\"result\" id=\"ld-out\"><canvas id=\"ld-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ld-dl\" type=\"button\">Download adjusted image</button></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Lighten / Darken Image</h2>\n<ol>\n<li>Choose a photo from your device.</li>\n<li>Move the slider left to darken or right to lighten until it looks right.</li>\n<li>Download the adjusted image as a PNG.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Phone photos often come out too dark indoors or washed out in bright sun. A simple brightness correction rescues many of them. The adjustment happens on your device — your photo is never uploaded.</p>\n</section>\n<section class=\"block\">\n<h2>Lighten / Darken Image FAQs</h2>\n<div class=\"faq\"><h3>Does this reduce image quality?</h3><p>The image is saved as a PNG at its original size, so no extra compression is added. Extreme lightening of very dark photos can reveal noise that was hidden in the shadows.</p></div>\n<div class=\"faq\"><h3>What is the difference between lighten and darken here?</h3><p>One slider does both: positive values lighten, negative values darken, and 0 is the original photo.</p></div>\n<div class=\"faq\"><h3>Is my photo uploaded anywhere?</h3><p>No. The editing happens in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a>\n</div></section>\n</div>";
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
        <title>Lighten & Darken Image — Brightness Adjuster | ToolKaro</title>
        <meta name="description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download."} />
        <meta name="keywords" content={"lighten image, darken image, brighten photo online, image brightness adjuster"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/lighten-darken-image/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Lighten / Darken Image — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download — your image never leaves your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/lighten-darken-image/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Lighten / Darken Image — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free image brightness tool. Lighten a dark photo or darken a bright one with a simple slider, preview instantly, and download — your image never leaves your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Lighten / Darken Image\",\"url\":\"https://gettoolskaro.com/tools/lighten-darken-image/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Does this reduce image quality?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The image is saved as a PNG at its original size, so no extra compression is added. Extreme lightening of very dark photos can reveal noise that was hidden in the shadows.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between lighten and darken here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"One slider does both: positive values lighten, negative values darken, and 0 is the original photo.\"}}, {\"@type\": \"Question\", \"name\": \"Is my photo uploaded anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The editing happens in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Lighten / Darken Image\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Choose a photo from your device.\"}, {\"@type\": \"HowToStep\", \"text\": \"Move the slider left to darken or right to lighten until it looks right.\"}, {\"@type\": \"HowToStep\", \"text\": \"Download the adjusted image as a PNG.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Lighten / Darken Image\",\"item\":\"https://gettoolskaro.com/tools/lighten-darken-image/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
