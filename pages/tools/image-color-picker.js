import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Image Color Picker</div>\n<h1 class=\"page\">Image Color Picker</h1>\n<p class=\"lede\">Click any point in an image to get its HEX and RGB colour.</p>\n<div class=\"toolbox\">\n<label for=\"cp-file\">Choose an image</label>\n<input type=\"file\" id=\"cp-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<div class=\"result\" id=\"cp-out\"><canvas id=\"cp-canvas\" style=\"max-width:100%;border-radius:8px;cursor:crosshair\"></canvas>\n<p style=\"margin-top:10px\">Clicked colour: <span id=\"cp-swatch\" style=\"display:inline-block;width:22px;height:22px;border:1px solid #999;border-radius:5px;vertical-align:middle\"></span> <b id=\"cp-hex\">#------</b> · <span id=\"cp-rgb\">rgb(-, -, -)</span> <button class=\"btn ghost\" id=\"cp-copy\" type=\"button\">Copy HEX</button></p></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Choose an image from your device.</li>\n<li>Click (or tap) the exact spot whose colour you need.</li>\n<li>Copy the HEX code, or read the RGB values alongside it.</li>\n</ol>\n<p><a href=\"/blog/how-to-pick-a-color-from-an-image/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Designers constantly need the exact colour from a logo, photo or screenshot. This eyedropper reads the pixel you click and gives you the code in HEX and RGB — the two formats every design tool and website uses. Your image never leaves your device.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How accurate is the picked colour?</h3><p>It is the exact pixel value from your image file at the point you click — no estimation.</p></div>\n<div class=\"faq\"><h3>What is the difference between HEX and RGB?</h3><p>They are two ways of writing the same colour: HEX like #2563eb is common in web design, RGB like rgb(37, 99, 235) is common in code and graphics tools.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded to a server?</h3><p>No — it is opened and read in your browser only.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a>\n<a href=\"/blog/christmas-outfit-ideas/\">Christmas Outfit Ideas</a></div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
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
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
