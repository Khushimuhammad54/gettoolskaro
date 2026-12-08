import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Text to Bytes Converter</div>\n<h1 class=\"page\">Text to Bytes Converter</h1>\n<p class=\"lede\">See exactly how text is stored: convert any text into its UTF-8 bytes (decimal and hex), or turn a list of bytes back into readable text. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-convert-text-to-bytes/\">how to Convert Text to Bytes Online</a>.</p>\n<div class=\"toolbox\">\n<label for=\"tb-in\">Text, or bytes (e.g. 72 101 108 108 111)</label>\n<textarea id=\"tb-in\" rows=\"4\" placeholder=\"Type text, or a list of byte numbers…\"></textarea>\n<button class=\"btn\" id=\"tb-enc\" type=\"button\">Text → Bytes</button>\n<button class=\"btn ghost\" id=\"tb-dec\" type=\"button\">Bytes → Text</button>\n<button class=\"btn ghost\" id=\"tb-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"tb-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Text to Bytes Converter</h2>\n<ol>\n<li>Type text and press Text → Bytes to see its decimal bytes, hex bytes and total size.</li>\n<li>Or paste byte numbers (separated by spaces or commas) and press Bytes → Text.</li>\n<li>Copy whichever result you need.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Computers store text as numbers. In UTF-8 — the standard for the web — plain English letters take one byte each, while characters from other scripts, like Urdu or emoji, take two to four bytes. That is why a '100-character' message can be much bigger than 100 bytes. This tool makes the invisible visible.</p>\n</section>\n<section class=\"block\">\n<h2>Text to Bytes Converter FAQs</h2>\n<div class=\"faq\"><h3>How many bytes is the letter A?</h3><p>One byte: 65 in decimal, 41 in hex. Most basic English letters and digits are one byte in UTF-8.</p></div>\n<div class=\"faq\"><h3>Why is an emoji 4 bytes?</h3><p>Emoji live far beyond the original 128-character ASCII set, so UTF-8 uses up to four bytes to represent them.</p></div>\n<div class=\"faq\"><h3>What numbers can I paste for Bytes → Text?</h3><p>Any list of numbers from 0 to 255, separated by spaces or commas — for example 72 101 108 108 111 spells 'Hello'.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/morse-code/\">Morse Code Translator</a><a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/json-csv-converter/\">JSON ↔ CSV Converter</a><a href=\"/tools/word-counter/\">Word Counter</a>\n</div></section>\n</div>";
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
        <title>Text to Bytes — Convert Text & Bytes | ToolKaro</title>
        <meta name="description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta name="keywords" content={"text to bytes, bytes to text, utf-8 bytes, string to bytes, byte converter, text to bytes converter online, free text to bytes converter online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/text-to-bytes/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Text to Bytes Converter — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/text-to-bytes/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Text to Bytes Converter — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free text to bytes converter. See the exact UTF-8 bytes of any text (decimal and hex), and convert byte lists back into text."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Text to Bytes Converter\",\"url\":\"https://gettoolskaro.com/tools/text-to-bytes/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"How many bytes is the letter A?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"One byte: 65 in decimal, 41 in hex. Most basic English letters and digits are one byte in UTF-8.\"}}, {\"@type\": \"Question\", \"name\": \"Why is an emoji 4 bytes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Emoji live far beyond the original 128-character ASCII set, so UTF-8 uses up to four bytes to represent them.\"}}, {\"@type\": \"Question\", \"name\": \"What numbers can I paste for Bytes \\u2192 Text?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Any list of numbers from 0 to 255, separated by spaces or commas \\u2014 for example 72 101 108 108 111 spells 'Hello'.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Text to Bytes Converter\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Type text and press Text → Bytes to see its decimal bytes, hex bytes and total size.\"}, {\"@type\": \"HowToStep\", \"text\": \"Or paste byte numbers (separated by spaces or commas) and press Bytes → Text.\"}, {\"@type\": \"HowToStep\", \"text\": \"Copy whichever result you need.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Text to Bytes Converter\",\"item\":\"https://gettoolskaro.com/tools/text-to-bytes/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
