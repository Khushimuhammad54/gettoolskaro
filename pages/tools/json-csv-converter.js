import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › JSON ↔ CSV Converter</div>\n<h1 class=\"page\">JSON ↔ CSV Converter</h1>\n<p class=\"lede\">JSON arrays to CSV spreadsheets, and CSV back to JSON.</p>\n<div class=\"toolbox\">\n<label for=\"jc-in\">Input</label>\n<textarea id=\"jc-in\" rows=\"7\" placeholder='JSON: [{\"name\":\"Ali\",\"age\":30}] — or CSV with a header row'></textarea>\n<button class=\"btn\" id=\"jc-j2c\" type=\"button\">JSON → CSV</button>\n<button class=\"btn ghost\" id=\"jc-c2j\" type=\"button\">CSV → JSON</button>\n<button class=\"btn ghost\" id=\"jc-copy\" type=\"button\">Copy result</button>\n<button class=\"btn ghost\" id=\"jc-dl\" type=\"button\">Download result</button>\n<div class=\"result\" id=\"jc-out\" style=\"white-space:pre-wrap;word-break:break-all;max-height:320px;overflow:auto\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Paste JSON (an array of objects) or CSV (with a header row).</li>\n<li>Choose the direction — JSON → CSV or CSV → JSON.</li>\n<li>Copy the result or download it as a file.</li>\n</ol>\n<p><a href=\"/blog/json-to-csv-converter-guide/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Developers and analysts move data between JSON (used by APIs and apps) and CSV (used by Excel and Google Sheets) every day. This converter handles quoted CSV fields, commas inside values. And mixed columns — and because it runs locally, even private data stays on your device.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What JSON shape does JSON → CSV need?</h3><p>An array of objects, like [{&quot;name&quot;:&quot;Ali&quot;,&quot;age&quot;:30}]. The keys become the CSV column headers.</p></div>\n<div class=\"faq\"><h3>Will numbers stay numbers in CSV → JSON?</h3><p>Values that look like numbers are converted to real JSON numbers; everything else stays a string.</p></div>\n<div class=\"faq\"><h3>Is my data uploaded to a server?</h3><p>No. The conversion runs entirely in your browser.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/online-notepad/\">Online Notepad</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>JSON to CSV Converter Free Online | GetToolKaro</title>
        <meta name="description" content={"Free JSON to CSV and CSV to JSON converter. Turn JSON arrays into spreadsheet-ready CSV, and CSV tables into JSON — instantly in your browser."} />
        <meta name="keywords" content={"json to csv, csv to json, json csv converter, convert json online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/json-csv-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"JSON ↔ CSV Converter — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free JSON to CSV and CSV to JSON converter. Turn JSON arrays into spreadsheet-ready CSV, and CSV tables into JSON — instantly in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/json-csv-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"JSON to CSV &amp; CSV to JSON Converter Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"JSON ↔ CSV Converter — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free JSON to CSV and CSV to JSON converter. Turn JSON arrays into spreadsheet-ready CSV, and CSV tables into JSON — instantly in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"JSON ↔ CSV Converter\",\"url\":\"https://gettoolskaro.com/tools/json-csv-converter/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What JSON shape does JSON \\u2192 CSV need?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"An array of objects, like [{&quot;name&quot;:&quot;Ali&quot;,&quot;age&quot;:30}]. The keys become the CSV column headers.\"}}, {\"@type\": \"Question\", \"name\": \"Will numbers stay numbers in CSV \\u2192 JSON?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Values that look like numbers are converted to real JSON numbers; everything else stays a string.\"}}, {\"@type\": \"Question\", \"name\": \"Is my data uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The conversion runs entirely in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"JSON ↔ CSV Converter\",\"item\":\"https://gettoolskaro.com/tools/json-csv-converter/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"JSON to CSV Converter Free Online | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/json-csv-converter/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
