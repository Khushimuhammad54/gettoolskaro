import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Text to Bytes Converter</div>\n<h1 class=\"page\">Text to Bytes Converter</h1>\n<p class=\"lede\">See the exact UTF-8 bytes of any text — decimal and hex.</p>\n<div class=\"toolbox\">\n<label for=\"tb-in\">Text, or bytes (e.g. 72 101 108 108 111)</label>\n<textarea id=\"tb-in\" rows=\"4\" placeholder=\"Type text, or a list of byte numbers…\"></textarea>\n<button class=\"btn\" id=\"tb-enc\" type=\"button\">Text → Bytes</button>\n<button class=\"btn ghost\" id=\"tb-dec\" type=\"button\">Bytes → Text</button>\n<button class=\"btn ghost\" id=\"tb-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"tb-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Type text and press Text → Bytes to see its decimal bytes, hex bytes and total size.</li>\n<li>Or paste byte numbers (separated by spaces or commas) and press Bytes → Text.</li>\n<li>Copy whichever result you need.</li>\n</ol>\n<p><a href=\"/blog/how-to-convert-text-to-bytes/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Computers store text as numbers. In UTF-8 — the standard for the web — plain English letters take one byte each, while characters from other scripts, like Urdu or emoji, take two to four bytes. That is why a '100-character' message can be much bigger than 100 bytes. This tool makes the invisible visible.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How many bytes is the letter A?</h3><p>One byte: 65 in decimal, 41 in hex. Most basic English letters and digits are one byte in UTF-8.</p></div>\n<div class=\"faq\"><h3>Why is an emoji 4 bytes?</h3><p>Emoji live far beyond the original 128-character ASCII set, so UTF-8 uses up to four bytes to represent them.</p></div>\n<div class=\"faq\"><h3>What numbers can I paste for Bytes → Text?</h3><p>Any list of numbers from 0 to 255, separated by spaces or commas — for example 72 101 108 108 111 spells 'Hello'.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/morse-code/\">Morse Code Translator</a><a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/json-csv-converter/\">JSON ↔ CSV Converter</a><a href=\"/tools/word-counter/\">Word Counter</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Text to Bytes — Convert Text & Bytes | GetToolKaro</title>
        <meta name="description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta name="keywords" content={"text to bytes, bytes to text, utf-8 bytes, string to bytes, byte converter, text to bytes converter online, free text to bytes converter online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/text-to-bytes/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Text to Bytes Converter — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/text-to-bytes/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Text to Bytes — Convert Text &amp; Bytes — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Text to Bytes Converter — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Text to Bytes Converter\",\"url\":\"https://gettoolskaro.com/tools/text-to-bytes/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"How many bytes is the letter A?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"One byte: 65 in decimal, 41 in hex. Most basic English letters and digits are one byte in UTF-8.\"}}, {\"@type\": \"Question\", \"name\": \"Why is an emoji 4 bytes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Emoji live far beyond the original 128-character ASCII set, so UTF-8 uses up to four bytes to represent them.\"}}, {\"@type\": \"Question\", \"name\": \"What numbers can I paste for Bytes \\u2192 Text?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Any list of numbers from 0 to 255, separated by spaces or commas \\u2014 for example 72 101 108 108 111 spells 'Hello'.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Text to Bytes Converter\",\"item\":\"https://gettoolskaro.com/tools/text-to-bytes/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Text to Bytes \\u2014 Convert Text & Bytes | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/text-to-bytes/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
