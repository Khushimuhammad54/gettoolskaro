import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Invert Image Colors</div>\n<h1 class=\"page\">Invert Image Colors</h1>\n<p class=\"lede\">Turn any photo into its colour negative with one click.</p>\n<div class=\"toolbox\">\n<label for=\"ii-file\">Choose an image</label>\n<input type=\"file\" id=\"ii-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<div class=\"result\" id=\"ii-out\"><canvas id=\"ii-canvas\" style=\"max-width:100%;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"ii-dl\" type=\"button\">Download inverted image</button></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Choose an image from your device.</li>\n<li>It is inverted instantly — dark becomes light, and every colour flips to its opposite.</li>\n<li>Download the negative as a PNG.</li>\n</ol>\n<p><a href=\"/blog/how-to-invert-image-colors-online/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Inverting colours makes photo negatives, x-ray-style effects, and high-contrast versions of diagrams that are easier for some eyes to read. It is also the quickest way to turn a dark-mode screenshot into a light-mode one. All processing is on your device.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What does inverting do to colours?</h3><p>Each colour channel is replaced by 255 minus its value: white becomes black, red becomes cyan, blue becomes yellow, and so on.</p></div>\n<div class=\"faq\"><h3>Can I invert back to the original?</h3><p>Yes — inverting an inverted image restores the original exactly.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded?</h3><p>No, the inversion happens in your browser.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/image-compressor/\">Image Compressor</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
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
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
