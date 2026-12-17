import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Morse Code Translator</div>\n<h1 class=\"page\">Morse Code Translator</h1>\n<p class=\"lede\">Translate text into morse code — dots and dashes — and decode morse back into readable text. Letters, numbers and common punctuation supported. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-convert-text-to-morse-code/\">how to Convert Text to Morse Code</a>.</p>\n<p><b>Quick answer:</b> Morse Code Translator — Text to Morse &amp; Back — Free morse code translator. Convert text to morse code (dots and dashes) and decode morse back to text, instantly in your browser. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a> and <a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a> help with the rest — see our guide <a href=\"/blog/how-to-convert-text-to-morse-code/\">How to Convert Text to Morse Code</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"mc-in\">Text or morse code</label>\n<textarea id=\"mc-in\" rows=\"4\" placeholder=\"Type text, or morse like … --- …\"></textarea>\n<button class=\"btn\" id=\"mc-enc\" type=\"button\">Text → Morse</button>\n<button class=\"btn ghost\" id=\"mc-dec\" type=\"button\">Morse → Text</button>\n<button class=\"btn ghost\" id=\"mc-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"mc-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n<p style=\"margin-top:8px;color:var(--mut)\">Tip: in morse, separate letters with a space and words with \" / \". SOS is … --- …</p>\n</div>\n<section class=\"block\">\n<h2>How to Use the Morse Code Translator</h2>\n<ol>\n<li>Type plain text and press Text → Morse, or paste morse code and press Morse → Text.</li>\n<li>Use a space between letters and ' / ' between words when writing morse.</li>\n<li>Copy the result with one click.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Morse code, invented in the 1830s for the telegraph, encodes letters as short dots and long dashes. It is still used in radio, aviation, accessibility tools — and plenty of puzzles and games. This translator handles A–Z, 0–9 and common punctuation.</p>\n</section>\n<section class=\"block\">\n<h2>Morse Code Translator FAQs</h2>\n<div class=\"faq\"><h3>What is SOS in morse code?</h3><p>SOS is … --- … — three dots, three dashes, three dots. It was chosen because it is unmistakable, not because it stands for words.</p></div>\n<div class=\"faq\"><h3>How do I write a space between words in morse?</h3><p>Use a slash with spaces around it: ' / '. Letters within a word are separated by a single space.</p></div>\n<div class=\"faq\"><h3>Does morse code have capital letters?</h3><p>No — morse has one case. Decoding always produces capital letters, which is normal.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 108 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/case-converter/\">Case Converter</a>\n</div></section>\n</div>";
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
        <title>Morse Code Translator — Text to Morse & Back | GetToolKaro</title>
        <meta name="description" content={"Free morse code translator. Convert text to morse code (dots and dashes) and decode morse back to text, instantly in your browser."} />
        <meta name="keywords" content={"morse code translator, morse code converter, text to morse, morse to text, sos morse, morse code translator online, free morse code translator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/morse-code/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Morse Code Translator — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free morse code translator. Convert text to morse code (dots and dashes) and decode morse back to text, instantly in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/morse-code/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Morse Code Translator — Text to Morse &amp; Back — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Morse Code Translator — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free morse code translator. Convert text to morse code (dots and dashes) and decode morse back to text, instantly in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Morse Code Translator\",\"url\":\"https://gettoolskaro.com/tools/morse-code/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is SOS in morse code?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"SOS is \\u2026 --- \\u2026 \\u2014 three dots, three dashes, three dots. It was chosen because it is unmistakable, not because it stands for words.\"}}, {\"@type\": \"Question\", \"name\": \"How do I write a space between words in morse?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use a slash with spaces around it: ' / '. Letters within a word are separated by a single space.\"}}, {\"@type\": \"Question\", \"name\": \"Does morse code have capital letters?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 morse has one case. Decoding always produces capital letters, which is normal.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Morse Code Translator\",\"item\":\"https://gettoolskaro.com/tools/morse-code/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Morse Code Translator \\u2014 Text to Morse & Back | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/morse-code/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
