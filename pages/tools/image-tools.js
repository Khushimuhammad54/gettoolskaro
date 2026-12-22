import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Image Tools</div>\n<h1 class=\"page\">Free Online Image Tools</h1>\n\n<section class=\"block\"><h2 class=\"sr-only\">Choose a tool</h2><div class=\"related\"><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/image-to-jpg/\">Image to JPG</a><a href=\"/tools/image-downloader/\">Image Downloader Online</a><a href=\"/tools/png-to-jpg/\">PNG to JPG Converter</a><a href=\"/tools/jpg-to-png/\">JPG to PNG</a><a href=\"/tools/image-color-picker/\">Image Color Picker</a><a href=\"/tools/invert-image-colors/\">Invert Image Colors</a><a href=\"/tools/lighten-darken-image/\">Lighten & Darken Image</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/tools/resize-image-to-100kb/\">Resize Image to 100KB</a><a href=\"/tools/compress-jpg-to-100kb/\">Compress JPG to 100KB</a><a href=\"/tools/compress-png-to-100kb/\">Compress PNG to 100KB</a><a href=\"/tools/passport-size-photo/\">Passport Size Photo Maker</a><a href=\"/tools/cnic-photo-resizer/\">CNIC Photo Resizer</a><a href=\"/tools/exam-form-photo-signature-resizer/\">Exam Form Photo & Signature Resizer</a></div></section>\n<details class=\"guide-panel\"><summary>Who Uses These Tools?</summary><p>Sellers shrink product photos so listings load fast. Students extract text from a photographed page. Designers grab an exact HEX colour from a logo. Pick a tool below and finish in under a minute.</p><p>Every tool is free, needs no sign-up, and runs in your browser. Read the matching how-to guides on the <a href=\"/blog/\">GetToolsKaro blog</a>, or browse <a href=\"/tools/\">all 113 free tools</a>.</p></details>\n<details class=\"guide-panel\"><summary>Image Tools — Common Questions</summary><h3>Will compressing ruin my photo?</h3><p>The compressor balances size and quality, so photos stay clear on screen. Keep your original as a backup.</p><h3>Are images uploaded?</h3><p>No. Image tools process pictures inside your browser.</p><h3>JPG or PNG — which should I choose?</h3><p>JPG suits photos and small files. PNG suits logos, screenshots and transparent backgrounds.</p></details>\n<section class=\"block\"><h2>Browse Other Categories</h2><p><a href=\"/tools/pdf-tools/\">PDF Tools</a> · <a href=\"/tools/calculators/\">Calculators</a> · <a href=\"/tools/converters/\">Converters & Text Tools</a> · <a href=\"/tools/image-tools/\">Image Tools</a> · <a href=\"/tools/file-tools/\">File Tools</a> · <a href=\"/tools/seo-web-tools/\">SEO & Web Tools</a> · <a href=\"/tools/youtube-social/\">YouTube & Social Tools</a> · <a href=\"/tools/safety-downloads/\">Safety Tools</a> · <a href=\"/tools/jobs-career/\">Jobs & Career Tools</a></p></section>\n<section class=\"block\"><h2>Which image tool do I need?</h2><p>Compress to make a photo smaller, resize to change its dimensions, and convert to change its format. For forms that ask for 100KB, use Compress Image to 100KB. Tip: keep your original photo and download edited copies.</p></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Free Online Image Tools — Compress & Resize | GetToolsKaro</title>
        <meta name="description" content={"Free online image tools: compress photos, resize to exact pixels, convert JPG, PNG and WebP, pick colours and extract text. No sign-up needed."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-tools/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Free Online Image Tools"} />
        <meta property="og:description" content={"Free online image tools: compress photos, resize to exact pixels, convert JPG, PNG and WebP, pick colours and extract text. No sign-up needed."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-tools/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <meta property="og:image:alt" content={"Free Image Tools — Compress, Resize & Convert"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Free Online Image Tools"} />
        <meta name="twitter:description" content={"Free online image tools: compress photos, resize to exact pixels, convert JPG, PNG and WebP, pick colours and extract text. No sign-up needed."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/tools/image-tools/\"}]}" }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"ItemList\", \"name\": \"Image Tools\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Image Compressor\", \"item\": \"https://gettoolskaro.com/tools/image-compressor/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Image Resizer\", \"item\": \"https://gettoolskaro.com/tools/image-resizer/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Image Converter\", \"item\": \"https://gettoolskaro.com/tools/image-converter/\"}, {\"@type\": \"ListItem\", \"position\": 4, \"name\": \"Image to JPG\", \"item\": \"https://gettoolskaro.com/tools/image-to-jpg/\"}, {\"@type\": \"ListItem\", \"position\": 5, \"name\": \"PNG to JPG\", \"item\": \"https://gettoolskaro.com/tools/png-to-jpg/\"}, {\"@type\": \"ListItem\", \"position\": 6, \"name\": \"JPG to PNG\", \"item\": \"https://gettoolskaro.com/tools/jpg-to-png/\"}, {\"@type\": \"ListItem\", \"position\": 7, \"name\": \"Image Color Picker\", \"item\": \"https://gettoolskaro.com/tools/image-color-picker/\"}, {\"@type\": \"ListItem\", \"position\": 8, \"name\": \"Invert Image Colors\", \"item\": \"https://gettoolskaro.com/tools/invert-image-colors/\"}, {\"@type\": \"ListItem\", \"position\": 9, \"name\": \"Lighten & Darken Image\", \"item\": \"https://gettoolskaro.com/tools/lighten-darken-image/\"}, {\"@type\": \"ListItem\", \"position\": 10, \"name\": \"Image to Text (OCR)\", \"item\": \"https://gettoolskaro.com/tools/image-to-text/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
