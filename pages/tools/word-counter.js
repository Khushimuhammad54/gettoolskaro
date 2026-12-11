import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Word Counter</div>\n<h1 class=\"page\">Word Counter — Words, Characters & Reading Time</h1>\n<p class=\"lede\">Count words, characters, sentences and paragraphs in any text — and check reading time plus keyword density for SEO. Results update as you type.</p>\n<p>For the next step, try the free <a href=\"/tools/case-converter/\">Case Converter</a> or the <a href=\"/tools/password-generator/\">Password Generator</a>, and read our guide <a href=\"/blog/word-count-guide/\">How Long Should It Be? A Word Count Guide</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"wc-input\">Your text</label>\n<textarea id=\"wc-input\" placeholder=\"Type or paste your text here…\"></textarea>\n<div class=\"stats\">\n<div class=\"stat\"><b id=\"wc-words\">0</b><span>Words</span></div>\n<div class=\"stat\"><b id=\"wc-chars\">0</b><span>Characters</span></div>\n<div class=\"stat\"><b id=\"wc-nospace\">0</b><span>Chars (no spaces)</span></div>\n<div class=\"stat\"><b id=\"wc-sents\">0</b><span>Sentences</span></div>\n<div class=\"stat\"><b id=\"wc-paras\">0</b><span>Paragraphs</span></div>\n<div class=\"stat\"><b id=\"wc-read\">0 sec</b><span>Reading time</span></div>\n</div>\n<p id=\"wc-density\" style=\"margin-top:14px\"></p>\n<button class=\"btn ghost\" id=\"wc-clear\" type=\"button\">Clear text</button>\n</div>\n<section class=\"block\">\n<h2>How to Use the Word Counter</h2>\n<ol>\n<li>Type or paste your text into the box — counting starts immediately.</li>\n<li>Read the live totals for words, characters, sentences and paragraphs.</li>\n<li>Use the keyword list to check that your main topic words appear naturally, without stuffing.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Why Word Count Matters</h2>\n<p>Word count limits are everywhere: school essays, university assignments, job application letters, freelance articles and social media posts all have targets or hard limits. A reliable word counter saves you from counting by hand and helps you plan your writing — a 1,000-word article, for example, takes most readers about five minutes.</p>\n<p>For bloggers and SEO writers, this tool also shows your most-used keywords and their density. Repeating your main keyword naturally (around 1–2% of the text) helps search engines understand your topic, while over-using it can hurt your rankings. Read our guide on <a href=\"/blog/word-count-guide/\">ideal word counts for essays, blogs and speeches</a> for target lengths that work.</p>\n</section>\n<section class=\"block\">\n<h2>Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I count words in my text?</h3><p>Paste or type your text into the box above. The word count, character count, sentence count and reading time update instantly as you type.</p></div>\n<div class=\"faq\"><h3>What is a good keyword density for SEO?</h3><p>Most writers aim for a natural keyword density of about 1–2%. Higher densities can look like keyword stuffing to search engines, so keep your writing natural.</p></div>\n<div class=\"faq\"><h3>How is reading time calculated?</h3><p>Reading time is estimated at an average adult reading speed of about 200 words per minute.</p></div>\n<div class=\"faq\"><h3>Is the word counter free with no sign-up?</h3><p>Yes — this word counter is completely free with no sign-up. Paste your text and see the word count, character count and reading time instantly.</p></div>\n<div class=\"faq\"><h3>What is the difference between word count and character count?</h3><p>Word count is the number of words in your text; character count includes every letter, space and punctuation mark. This tool shows both, so you can check a word count limit and a character limit at the same time.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a>\n</div></section>\n</div>";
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
        <title>Word Counter — Words, Characters & Reading Time | GetToolKaro</title>
        <meta name="description" content={"Free online word counter: count words, characters, sentences and paragraphs, check reading time and keyword density for SEO. Instant, no sign-up."} />
        <meta name="keywords" content={"word counter, character counter, count words online, reading time calculator, keyword density checker, word count tool"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/word-counter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Word Counter — Free Online Word & Character Counter"} />
        <meta property="og:description" content={"Count words, characters, sentences and reading time instantly. Includes keyword density for SEO writing."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/word-counter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Word Counter — Free Online Word & Character Counter"} />
        <meta name="twitter:description" content={"Count words, characters, sentences and reading time instantly. Includes keyword density for SEO writing."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Word Counter\",\"url\":\"https://gettoolskaro.com/tools/word-counter/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How do I count words in my text?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Paste or type your text into the box above. The word count, character count, sentence count and reading time update instantly as you type.\"}},{\"@type\":\"Question\",\"name\":\"What is a good keyword density for SEO?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Most writers aim for a natural keyword density of about 1–2%. Higher densities can look like keyword stuffing to search engines, so keep your writing natural.\"}},{\"@type\":\"Question\",\"name\":\"How is reading time calculated?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Reading time is estimated at an average adult reading speed of about 200 words per minute.\"}},{\"@type\":\"Question\",\"name\":\"Is the word counter free with no sign-up?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this word counter is completely free with no sign-up. Paste your text and see the word count, character count and reading time instantly.\"}},{\"@type\":\"Question\",\"name\":\"What is the difference between word count and character count?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Word count is the number of words in your text; character count includes every letter, space and punctuation mark. This tool shows both, so you can check a word count limit and a character limit at the same time.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Word Counter\",\"item\":\"https://gettoolskaro.com/tools/word-counter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
