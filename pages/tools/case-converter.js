import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Case Converter</div>\n<h1 class=\"page\">Case Converter — Change Text Case Instantly</h1>\n<p class=\"lede\">Accidentally typed in caps, or need a headline in Title Case? Convert your text between cases instantly — no retyping. For the full method, read our guide: <a href=\"/blog/case-converter-guide/\">Case Converter: Change Text Case in Seconds</a>.</p>\n<div class=\"toolbox\">\n<label for=\"cc-input\">Your text</label>\n<textarea id=\"cc-input\" placeholder=\"Type or paste your text here…\"></textarea>\n<button class=\"btn\" id=\"cc-upper\" type=\"button\">UPPERCASE</button>\n<button class=\"btn\" id=\"cc-lower\" type=\"button\">lowercase</button>\n<button class=\"btn\" id=\"cc-title\" type=\"button\">Title Case</button>\n<button class=\"btn\" id=\"cc-sentence\" type=\"button\">Sentence case</button>\n<button class=\"btn ghost\" id=\"cc-spaces\" type=\"button\">Remove extra spaces</button>\n<button class=\"btn alt\" id=\"cc-copy\" type=\"button\">Copy text</button>\n</div>\n<section class=\"block\">\n<h2>How to Use the Case Converter</h2>\n<ol>\n<li>Paste or type your text into the box.</li>\n<li>Click the case you need — the text converts instantly.</li>\n<li>Click “Copy text” and paste it wherever you need it.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Which Case Should You Use?</h2>\n<p><b>UPPERCASE</b> is for short labels, warnings and acronyms — whole paragraphs in caps are hard to read and look like shouting online. <b>lowercase</b> suits casual messages and code. <b>Title Case</b> is the standard for headlines, book titles and video titles. <b>Sentence case</b> is the normal, most readable style for articles and documents, and many modern brands use it for headings too.</p>\n<p>Writers often pair this tool with the <a href=\"/tools/word-counter/\">Word Counter</a>: fix the case first, then check length and keyword use before publishing. If your pasted text has messy double spaces from a PDF, the “Remove extra spaces” button cleans it in one click.</p>\n</section>\n<section class=\"block\">\n<h2>Case Converter FAQs</h2>\n<div class=\"faq\"><h3>What is Title Case?</h3><p>Title Case capitalises the first letter of every word, like this: The Quick Brown Fox. It is commonly used for headlines, titles and headings.</p></div>\n<div class=\"faq\"><h3>What is Sentence case?</h3><p>Sentence case capitalises only the first letter of each sentence, with the rest in lowercase — the normal style for paragraphs and articles.</p></div>\n<div class=\"faq\"><h3>Can I convert a whole document at once?</h3><p>Yes. Paste as much text as you like into the box and click a conversion button. The whole text converts instantly, and your original is only changed in the box itself.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/image-converter/\">Image Converter</a>\n</div></section>\n</div>";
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
        <title>Case Converter — Change Text Case Instantly | ToolKaro</title>
        <meta name="description" content={"Free case converter. Convert text to UPPERCASE, lowercase, Title Case or Sentence case instantly, remove extra spaces and copy with one click."} />
        <meta name="keywords" content={"case converter, uppercase to lowercase, title case converter, sentence case, text converter, change text case online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/case-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Case Converter — Change Text Case Instantly"} />
        <meta property="og:description" content={"Convert text between UPPERCASE, lowercase, Title Case and Sentence case in one click."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/case-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Case Converter — Change Text Case Instantly"} />
        <meta name="twitter:description" content={"Convert text between UPPERCASE, lowercase, Title Case and Sentence case in one click."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Case Converter\",\"url\":\"https://gettoolskaro.com/tools/case-converter/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"What is Title Case?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Title Case capitalises the first letter of every word, like this: The Quick Brown Fox. It is commonly used for headlines, titles and headings.\"}},\n{\"@type\":\"Question\",\"name\":\"What is Sentence case?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Sentence case capitalises only the first letter of each sentence, with the rest in lowercase — the normal style for paragraphs and articles.\"}},\n{\"@type\":\"Question\",\"name\":\"Can I convert a whole document at once?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Paste as much text as you like into the box and click a conversion button. The whole text converts instantly, and your original is only changed in the box itself.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Case Converter\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Paste or type your text into the box.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click the case you need — the text converts instantly.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Copy text” and paste it wherever you need it.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Case Converter\",\"item\":\"https://gettoolskaro.com/tools/case-converter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
