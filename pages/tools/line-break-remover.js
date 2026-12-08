import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Line Break Remover</div>\n<h1 class=\"page\">Line Break Remover — Remove Line Breaks & Spaces</h1>\n<p class=\"lede\">Clean up pasted text in one click: remove line breaks, join lines with spaces, turn paragraphs into single lines, and strip extra spaces. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-remove-line-breaks-from-text/\">how to Remove Line Breaks From Text</a>.</p>\n<div class=\"toolbox\">\n<label for=\"lb-in\">Your text</label>\n<textarea id=\"lb-in\" rows=\"6\" placeholder=\"Paste text with unwanted line breaks…\"></textarea>\n<label for=\"lb-mode\">Mode</label>\n<select id=\"lb-mode\"><option value=\"space\">Replace every line break with a space</option><option value=\"none\">Remove line breaks completely</option><option value=\"para\">Keep paragraph breaks, join lines inside paragraphs</option></select>\n<label style=\"font-weight:400\"><input type=\"checkbox\" id=\"lb-spaces\" checked> Also remove extra spaces</label>\n<button class=\"btn\" id=\"lb-go\" type=\"button\">Remove line breaks</button>\n<button class=\"btn ghost\" id=\"lb-copy\" type=\"button\">Copy result</button>\n<div class=\"result\" id=\"lb-out\" style=\"white-space:pre-wrap\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Line Break Remover</h2>\n<ol>\n<li>Paste the text — PDFs and emails are famous for broken lines.</li>\n<li>Choose how line breaks should be handled.</li>\n<li>Copy the cleaned text, ready to paste anywhere.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Text copied from PDFs, emails and web pages often arrives with a line break at the end of every line. This tool rejoins the text properly — including a paragraph mode that keeps blank-line paragraph breaks while joining the lines inside each paragraph.</p>\n</section>\n<section class=\"block\">\n<h2>Line Break Remover FAQs</h2>\n<div class=\"faq\"><h3>Why does copied PDF text have so many line breaks?</h3><p>PDFs store text as positioned lines, not flowing paragraphs, so copying inserts a break at every visual line. This tool removes them.</p></div>\n<div class=\"faq\"><h3>What is the difference between the modes?</h3><p>'Space' joins lines with a space (best for prose), 'Remove completely' joins without any space (best for fixing split words or codes), and 'Paragraph' keeps your paragraph structure.</p></div>\n<div class=\"faq\"><h3>Is my text uploaded?</h3><p>No, everything runs in your browser.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/bionic-reading/\">Bionic Reading Converter</a><a href=\"/tools/text-to-bytes/\">Text to Bytes Converter</a>\n</div></section>\n</div>";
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
        <title>Line Break Remover — Remove Line Breaks & Spaces | ToolKaro</title>
        <meta name="description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks. Instant, in your browser."} />
        <meta name="keywords" content={"line break remover, remove line breaks, paragraph to line, remove extra spaces, text cleaner, line break remover online, free line break remover online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/line-break-remover/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Line Break Remover — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks — with extra-space cleanup. Instant, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/line-break-remover/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Line Break Remover — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free line break remover. Remove line breaks from text, join paragraphs into one line, or keep paragraph breaks — with extra-space cleanup. Instant, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Line Break Remover\",\"url\":\"https://gettoolskaro.com/tools/line-break-remover/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Why does copied PDF text have so many line breaks?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"PDFs store text as positioned lines, not flowing paragraphs, so copying inserts a break at every visual line. This tool removes them.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between the modes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"'Space' joins lines with a space (best for prose), 'Remove completely' joins without any space (best for fixing split words or codes), and 'Paragraph' keeps your paragraph structure.\"}}, {\"@type\": \"Question\", \"name\": \"Is my text uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, everything runs in your browser.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Line Break Remover\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Paste the text — PDFs and emails are famous for broken lines.\"}, {\"@type\": \"HowToStep\", \"text\": \"Choose how line breaks should be handled.\"}, {\"@type\": \"HowToStep\", \"text\": \"Copy the cleaned text, ready to paste anywhere.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Line Break Remover\",\"item\":\"https://gettoolskaro.com/tools/line-break-remover/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
