import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Worldwide Dictionary</div>\n<h1 class=\"page\">Worldwide Dictionary</h1>\n<p class=\"lede\">Look up any English word — clear meanings, how to pronounce it (with audio), example sentences and synonyms. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-use-an-online-dictionary/\">how to Use an Online Dictionary</a>.</p>\n<div class=\"toolbox\">\n<label for=\"dict-word\">Type an English word</label>\n<input type=\"text\" id=\"dict-word\" placeholder=\"e.g. beautiful\">\n<button class=\"btn\" id=\"dict-btn\" type=\"button\">Find meaning</button>\n<div class=\"result\" id=\"dict-out\"></div>\n<p style=\"color:var(--mut);font-size:0.8438rem;margin-top:10px\">Definitions come from a free public dictionary service, so this tool needs an internet connection.</p>\n</div>\n<section class=\"block\">\n<h2>How to Use the Worldwide Dictionary</h2>\n<ol>\n<li>Type any English word in the box.</li>\n<li>Click “Find meaning”.</li>\n<li>Read the definitions, listen to the pronunciation, and check the examples and synonyms.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Build Your English Vocabulary</h2>\n<p>A good dictionary does more than give a meaning. For every word you look up, this dictionary shows the phonetic spelling so you can say it correctly, an audio pronunciation you can listen to, meanings grouped by noun, verb, adjective and more, real example sentences that show the word in use, and synonyms you can use instead.</p>\n<p>It is ideal for students writing essays, professionals drafting emails, and anyone learning English anywhere in the world. Keep it open while you read or write — looking up words as you meet them is the fastest way to grow a strong vocabulary. Pair it with the <a href=\"/tools/worldwide-translator/\">Worldwide Translator</a> when you need a whole sentence in another language instead of a single word.</p>\n</section>\n<section class=\"block\">\n<h2>Worldwide Dictionary FAQs</h2>\n<div class=\"faq\"><h3>Is this dictionary free?</h3><p>Yes, completely free. Definitions, pronunciations and synonyms come from a free public dictionary service.</p></div>\n<div class=\"faq\"><h3>Can I hear how a word is pronounced?</h3><p>Yes — when an audio recording exists for the word, a play button appears next to the phonetic spelling.</p></div>\n<div class=\"faq\"><h3>Which language does it cover?</h3><p>English words with English meanings. For translating sentences between languages, use the Worldwide Translator instead.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/worldwide-translator/\">Worldwide Translator</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/unit-converter/\">Unit Converter</a>\n</div></section>\n</div>";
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
        <title>Worldwide Dictionary — Meanings & Pronunciation | ToolKaro</title>
        <meta name="description" content={"Free online English dictionary: meanings, phonetic pronunciation with audio, example sentences and synonyms for any English word. Instant results."} />
        <meta name="keywords" content={"dictionary, english dictionary, word meaning, definition, pronunciation, synonyms, vocabulary, worldwide dictionary online, free worldwide dictionary online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/worldwide-dictionary/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Worldwide Dictionary — Meanings & Pronunciation"} />
        <meta property="og:description" content={"Free online English dictionary: meanings, phonetic pronunciation with audio, example sentences and synonyms for any English word. Instant results."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/worldwide-dictionary/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Worldwide Dictionary — Meanings & Pronunciation"} />
        <meta name="twitter:description" content={"Free online English dictionary: meanings, phonetic pronunciation with audio, example sentences and synonyms for any English word. Instant results."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Worldwide Dictionary\", \"url\": \"https://gettoolskaro.com/tools/worldwide-dictionary/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is this dictionary free?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, completely free. Definitions, pronunciations and synonyms come from a free public dictionary service.\"}}, {\"@type\": \"Question\", \"name\": \"Can I hear how a word is pronounced?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 when an audio recording exists for the word, a play button appears next to the phonetic spelling.\"}}, {\"@type\": \"Question\", \"name\": \"Which language does it cover?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"English words with English meanings. For translating sentences between languages, use the Worldwide Translator instead.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Worldwide Dictionary\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Type any English word in the box.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Find meaning”.\"}, {\"@type\": \"HowToStep\", \"text\": \"Read the definitions, listen to the pronunciation, and check the examples and synonyms.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Worldwide Dictionary\",\"item\":\"https://gettoolskaro.com/tools/worldwide-dictionary/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
