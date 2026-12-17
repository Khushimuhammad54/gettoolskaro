import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › URL Encoder / Decoder</div>\n<h1 class=\"page\">URL Encoder / Decoder</h1>\n<p class=\"lede\">Encode special characters in a URL so links work everywhere — or decode a percent-encoded URL back into readable text. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-encode-a-url-online/\">how to Encode a URL Online Free</a>.</p>\n<p><b>Quick answer:</b> URL Encoder / Decoder — Encode &amp; Decode URLs — Free URL encoder and decoder. Percent-encode special characters for safe links, or decode an encoded URL back to readable text. Instant and private. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>You may also need the free <a href=\"/tools/morse-code/\">Morse Code Translator</a> and the <a href=\"/tools/json-csv-converter/\">JSON ↔ CSV Converter</a> — and our guide <a href=\"/blog/how-to-encode-a-url-online/\">How to Encode a URL Online Free</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"ue-in\">Text or URL</label>\n<textarea id=\"ue-in\" rows=\"4\" placeholder=\"Paste a URL or text…\"></textarea>\n<button class=\"btn\" id=\"ue-enc\" type=\"button\">Encode</button>\n<button class=\"btn ghost\" id=\"ue-dec\" type=\"button\">Decode</button>\n<button class=\"btn ghost\" id=\"ue-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"ue-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the URL Encoder / Decoder</h2>\n<ol>\n<li>Paste the URL or text.</li>\n<li>Press Encode to make it link-safe, or Decode to make an encoded URL readable.</li>\n<li>Copy the result.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>URLs can only contain a limited set of characters. So spaces and symbols are percent-encoded (a space becomes %20, for example). Encoding is essential when you build links with search queries, names or messages inside them. Decoding helps you read what a complicated link actually says before you click it.</p>\n</section>\n<section class=\"block\">\n<h2>URL Encoder / Decoder FAQs</h2>\n<div class=\"faq\"><h3>What does %20 mean in a URL?</h3><p>%20 is the percent-encoding of a space character. Every % sign is followed by two hexadecimal digits for one character.</p></div>\n<div class=\"faq\"><h3>Should I encode the whole URL or just parts?</h3><p>This tool encodes everything except letters, numbers and a few safe marks — which is exactly right for query values and text you place inside a link.</p></div>\n<div class=\"faq\"><h3>Is anything uploaded?</h3><p>No — encoding and decoding happen in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/morse-code/\">Morse Code Translator</a><a href=\"/tools/json-csv-converter/\">JSON ↔ CSV Converter</a><a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a>\n</div></section>\n</div>";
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
        <title>URL Encoder / Decoder — Encode & Decode URLs | GetToolKaro</title>
        <meta name="description" content={"Free URL encoder and decoder. Percent-encode special characters for safe links, or decode an encoded URL back to readable text. Instant and private."} />
        <meta name="keywords" content={"url encoder, url decoder, percent encoding, encode url online, decode url"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/url-encoder/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"URL Encoder / Decoder — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free URL encoder and decoder. Percent-encode special characters for safe links, or decode an encoded URL back to readable text. Instant and private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/url-encoder/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"URL Encoder / Decoder — Encode &amp; Decode URLs — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"URL Encoder / Decoder — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free URL encoder and decoder. Percent-encode special characters for safe links, or decode an encoded URL back to readable text. Instant and private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"URL Encoder / Decoder\",\"url\":\"https://gettoolskaro.com/tools/url-encoder/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What does %20 mean in a URL?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"%20 is the percent-encoding of a space character. Every % sign is followed by two hexadecimal digits for one character.\"}}, {\"@type\": \"Question\", \"name\": \"Should I encode the whole URL or just parts?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"This tool encodes everything except letters, numbers and a few safe marks \\u2014 which is exactly right for query values and text you place inside a link.\"}}, {\"@type\": \"Question\", \"name\": \"Is anything uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 encoding and decoding happen in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"URL Encoder / Decoder\",\"item\":\"https://gettoolskaro.com/tools/url-encoder/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"URL Encoder / Decoder \\u2014 Encode & Decode URLs | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/url-encoder/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
