import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Line Break Remover</div>\n<h1 class=\"page\">Line Break Remover</h1>\n<p class=\"lede\">Remove line breaks and extra spaces from pasted text.</p>\n<div class=\"toolbox\">\n<label for=\"lb-in\">Your text</label>\n<textarea id=\"lb-in\" rows=\"6\" placeholder=\"Paste text with unwanted line breaks…\"></textarea>\n<label for=\"lb-mode\">Mode</label>\n<select id=\"lb-mode\"><option value=\"space\">Replace every line break with a space</option><option value=\"none\">Remove line breaks completely</option><option value=\"para\">Keep paragraph breaks, join lines inside paragraphs</option></select>\n<label style=\"font-weight:400\"><input type=\"checkbox\" id=\"lb-spaces\" checked> Also remove extra spaces</label>\n<button class=\"btn\" id=\"lb-go\" type=\"button\">Remove line breaks</button>\n<button class=\"btn ghost\" id=\"lb-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"lb-out\" style=\"white-space:pre-wrap\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Paste the text — PDFs and emails are famous for broken lines.</li>\n<li>Choose how line breaks should be handled.</li>\n<li>Copy the cleaned text, ready to paste anywhere.</li>\n</ol>\n<p><a href=\"/blog/how-to-remove-line-breaks-from-text/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Text copied from PDFs, emails and web pages often arrives with a line break at the end of every line. This tool rejoins the text properly — including a paragraph mode that keeps blank-line paragraph breaks while joining the lines inside each paragraph.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Why does copied PDF text have so many line breaks?</h3><p>PDFs store text as positioned lines, not flowing paragraphs, so copying inserts a break at every visual line. This tool removes them.</p></div>\n<div class=\"faq\"><h3>What is the difference between the modes?</h3><p>'Space' joins lines with a space (best for prose), 'Remove completely' joins without any space (best for fixing split words or codes), and 'Paragraph' keeps your paragraph structure.</p></div>\n<div class=\"faq\"><h3>Is my text uploaded?</h3><p>No, everything runs in your browser.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/bionic-reading/\">Bionic Reading Converter</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Line Break Remover Free Online | GetToolKaro</title>
        <meta name="description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks. Instant, in your browser."} />
        <meta name="keywords" content={"line break remover, remove line breaks, paragraph to line, remove extra spaces, text cleaner, line break remover online, free line break remover online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/line-break-remover/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Line Break Remover — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks — with extra-space cleanup. Instant, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/line-break-remover/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Line Break Remover — Remove Line Breaks &amp; Spaces — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Line Break Remover — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks — with extra-space cleanup. Instant, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Line Break Remover\",\"url\":\"https://gettoolskaro.com/tools/line-break-remover/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Why does copied PDF text have so many line breaks?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"PDFs store text as positioned lines, not flowing paragraphs, so copying inserts a break at every visual line. This tool removes them.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between the modes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"'Space' joins lines with a space (best for prose), 'Remove completely' joins without any space (best for fixing split words or codes), and 'Paragraph' keeps your paragraph structure.\"}}, {\"@type\": \"Question\", \"name\": \"Is my text uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, everything runs in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Line Break Remover\",\"item\":\"https://gettoolskaro.com/tools/line-break-remover/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Line Break Remover Free Online | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/line-break-remover/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
