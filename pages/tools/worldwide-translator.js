import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Worldwide Translator</div>\n<h1 class=\"page\">Worldwide Translator</h1>\n<p class=\"lede\">Translate words and sentences between 50+ languages — English, Urdu, Hindi, Arabic, Spanish, French, German, Chinese and many more. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-translate-text-online-free/\">how to Translate Text Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"tr-from\">From</label>\n<select id=\"tr-from\"></select>\n<label for=\"tr-to\">To</label>\n<select id=\"tr-to\"></select>\n<button class=\"btn\" id=\"tr-swap\" type=\"button\" style=\"background:#0d9488;margin:4px 0 10px\">⇄ Swap languages</button>\n<label for=\"tr-text\">Text to translate <span id=\"tr-count\" style=\"color:var(--mut)\"></span></label>\n<textarea id=\"tr-text\" rows=\"4\" placeholder=\"Type or paste text here…\"></textarea>\n<button class=\"btn\" id=\"tr-btn\" type=\"button\">Translate</button>\n<div class=\"result\" id=\"tr-out\"></div>\n<p style=\"color:var(--mut);font-size:0.8438rem;margin-top:10px\">Translation is provided by a free public translation service — the text you type is sent to that service to be translated, and a free daily limit may apply. Please do not translate private or sensitive text.</p>\n</div>\n<section class=\"block\">\n<h2>How to Use the Worldwide Translator</h2>\n<ol>\n<li>Choose the language of your text and the language you want.</li>\n<li>Type or paste your text (up to about 1,500 characters at a time).</li>\n<li>Click “Translate” and read the result. Use ⇄ to swap the languages.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>One Translator for the Whole World</h2>\n<p>Whether you are reading a message from a friend abroad, writing to a customer in another country, studying a foreign language or travelling, a translator removes the language barrier in seconds. This one covers more than 50 languages — from Urdu, Hindi, Arabic and Persian to Spanish, French, German, Turkish, Chinese, Japanese and Korean.</p>\n<p>Machine translation is best for everyday meaning: messages, signs, short paragraphs and simple documents. For legal, medical or official documents, always have the translation checked by a professional human translator. Shorter, simpler sentences translate most accurately, so break long text into clear sentences where you can.</p>\n</section>\n<section class=\"block\">\n<h2>Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How many languages are supported?</h3><p>More than 50, including English, Urdu, Hindi, Arabic, Persian, Pashto, Punjabi, Bengali, Spanish, French, German, Italian, Portuguese, Russian, Turkish, Chinese, Japanese and Korean.</p></div>\n<div class=\"faq\"><h3>Is there a limit?</h3><p>The free translation service behind this tool has a daily fair-use limit. If a translation fails with a limit message, please try again later.</p></div>\n<div class=\"faq\"><h3>Is my text private?</h3><p>Your text is sent to the free translation service to be translated — that is how the tool works. Do not translate passwords, private documents or sensitive personal text.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/worldwide-dictionary/\">Worldwide Dictionary</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/currency-converter/\">Currency Converter</a>\n</div></section>\n</div>";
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
        <title>Worldwide Translator — Translate 50+ Languages | ToolKaro</title>
        <meta name="description" content={"Free online translator for 50+ languages: English, Urdu, Hindi, Arabic, Spanish, French, German, Chinese and many more. Translate words and sentences instantly."} />
        <meta name="keywords" content={"translator, translate, english to urdu, urdu to english, language translator, online translation, tarjuma"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/worldwide-translator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Worldwide Translator — Translate 50+ Languages"} />
        <meta property="og:description" content={"Free online translator for 50+ languages: English, Urdu, Hindi, Arabic, Spanish, French, German, Chinese and many more. Translate words and sentences instantly."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/worldwide-translator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Worldwide Translator — Translate 50+ Languages"} />
        <meta name="twitter:description" content={"Free online translator for 50+ languages: English, Urdu, Hindi, Arabic, Spanish, French, German, Chinese and many more. Translate words and sentences instantly."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Worldwide Translator\", \"url\": \"https://gettoolskaro.com/tools/worldwide-translator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How many languages are supported?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"More than 50, including English, Urdu, Hindi, Arabic, Persian, Pashto, Punjabi, Bengali, Spanish, French, German, Italian, Portuguese, Russian, Turkish, Chinese, Japanese and Korean.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a limit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The free translation service behind this tool has a daily fair-use limit. If a translation fails with a limit message, please try again later.\"}}, {\"@type\": \"Question\", \"name\": \"Is my text private?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Your text is sent to the free translation service to be translated \\u2014 that is how the tool works. Do not translate passwords, private documents or sensitive personal text.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Worldwide Translator\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Choose the language of your text and the language you want.\"}, {\"@type\": \"HowToStep\", \"text\": \"Type or paste your text (up to about 1,500 characters at a time).\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Translate” and read the result. Use ⇄ to swap the languages.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Worldwide Translator\",\"item\":\"https://gettoolskaro.com/tools/worldwide-translator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
