import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Lighten / Darken Image</div>\n<h1 class=\"page\">Lighten / Darken Image</h1>\n<p class=\"lede\">Fix photo brightness with one slider — lighten or darken.</p>\n<div class=\"toolbox\">\n<label for=\"ld-file\">Choose an image</label>\n<input type=\"file\" id=\"ld-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<label for=\"ld-range\">Brightness: <span id=\"ld-val\">0</span></label>\n<input type=\"range\" id=\"ld-range\" min=\"-100\" max=\"100\" value=\"0\">\n<div class=\"result\" id=\"ld-out\"><canvas id=\"ld-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ld-dl\" type=\"button\">Download adjusted image</button></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Choose a photo from your device.</li>\n<li>Move the slider left to darken or right to lighten until it looks right.</li>\n<li>Download the adjusted image as a PNG.</li>\n</ol>\n<p><a href=\"/blog/how-to-lighten-or-darken-an-image/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Phone photos often come out too dark indoors or washed out in bright sun. A simple brightness correction rescues many of them. The adjustment happens on your device — your photo is never uploaded.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Does this reduce image quality?</h3><p>The image is saved as a PNG at its original size, so no extra compression is added. Extreme lightening of very dark photos can reveal noise that was hidden in the shadows.</p></div>\n<div class=\"faq\"><h3>What is the difference between lighten and darken here?</h3><p>One slider does both: positive values lighten, negative values darken, and 0 is the original photo.</p></div>\n<div class=\"faq\"><h3>Is my photo uploaded anywhere?</h3><p>No. The editing happens in your browser.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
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
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
