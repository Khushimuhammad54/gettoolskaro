import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Morse Code Translator</div>\n<h1 class=\"page\">Morse Code Translator</h1>\n<p class=\"lede\">Translate text to morse code and morse back to text.</p>\n<div class=\"toolbox\">\n<label for=\"mc-in\">Text or morse code</label>\n<textarea id=\"mc-in\" rows=\"4\" placeholder=\"Type text, or morse like … --- …\"></textarea>\n<button class=\"btn\" id=\"mc-enc\" type=\"button\">Text → Morse</button>\n<button class=\"btn ghost\" id=\"mc-dec\" type=\"button\">Morse → Text</button>\n<button class=\"btn ghost\" id=\"mc-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"mc-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n<p style=\"margin-top:8px;color:var(--mut)\">Tip: in morse, separate letters with a space and words with \" / \". SOS is … --- …</p>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Type plain text and press Text → Morse, or paste morse code and press Morse → Text.</li>\n<li>Use a space between letters and ' / ' between words when writing morse.</li>\n<li>Copy the result with one click.</li>\n</ol>\n<p><a href=\"/blog/how-to-convert-text-to-morse-code/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Morse code, invented in the 1830s for the telegraph, encodes letters as short dots and long dashes. It is still used in radio, aviation, accessibility tools — and plenty of puzzles and games. This translator handles A–Z, 0–9 and common punctuation.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What is SOS in morse code?</h3><p>SOS is … --- … — three dots, three dashes, three dots. It was chosen because it is unmistakable, not because it stands for words.</p></div>\n<div class=\"faq\"><h3>How do I write a space between words in morse?</h3><p>Use a slash with spaces around it: ' / '. Letters within a word are separated by a single space.</p></div>\n<div class=\"faq\"><h3>Does morse code have capital letters?</h3><p>No — morse has one case. Decoding always produces capital letters, which is normal.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/case-converter/\">Case Converter</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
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
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
