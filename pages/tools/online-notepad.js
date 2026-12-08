import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Online Notepad</div>\n<h1 class=\"page\">Online Notepad — Free Notepad That Saves</h1>\n<p class=\"lede\">A simple notepad that lives in your browser: write, and your notes save automatically on this device. Download them as a text file whenever you like. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-use-an-online-notepad/\">how to Use an Online Notepad</a>.</p>\n<div class=\"toolbox\">\n<label for=\"np-in\">Your notes</label>\n<textarea id=\"np-in\" rows=\"12\" placeholder=\"Start writing — your notes save automatically in this browser…\"></textarea>\n<p style=\"margin:6px 0;color:var(--mut)\"><span id=\"np-count\">0 words</span> · <span id=\"np-saved\">Saved</span></p>\n<button class=\"btn\" id=\"np-dl\" type=\"button\">Download as .txt</button>\n<button class=\"btn ghost\" id=\"np-clear\" type=\"button\">Clear notepad</button>\n</div>\n<section class=\"block\">\n<h2>How to Use the Online Notepad</h2>\n<ol>\n<li>Just start typing — there is nothing to set up.</li>\n<li>Your notes are saved automatically in this browser, even if you close the tab.</li>\n<li>Download a .txt copy any time, or clear the pad when you are done.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Sometimes you just need a blank page that remembers. This notepad keeps your text in your own browser's local storage — private to this device, available offline, and never sent to any server. Remember that clearing your browser data will erase it, so download anything important.</p>\n</section>\n<section class=\"block\">\n<h2>Online Notepad FAQs</h2>\n<div class=\"faq\"><h3>Where are my notes stored?</h3><p>In your browser's local storage on this device only. They are not uploaded, and they will not appear on your other devices.</p></div>\n<div class=\"faq\"><h3>What happens if I clear my browser data?</h3><p>The notes are erased, like any local storage. Use the Download button to keep a permanent copy of anything important.</p></div>\n<div class=\"faq\"><h3>Is there a word limit?</h3><p>Only your browser's local storage limit (usually several megabytes of text) — far more than normal notes need.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/text-to-handwriting/\">Text to Handwriting</a><a href=\"/tools/line-break-remover/\">Line Break Remover</a><a href=\"/tools/case-converter/\">Case Converter</a>\n</div></section>\n</div>";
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
        <title>Online Notepad — Free Notepad That Saves | ToolKaro</title>
        <meta name="description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta name="keywords" content={"online notepad, free notepad, notepad online, write notes online, browser notepad"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/online-notepad/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Online Notepad — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/online-notepad/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Online Notepad — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Online Notepad\",\"url\":\"https://gettoolskaro.com/tools/online-notepad/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Where are my notes stored?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In your browser's local storage on this device only. They are not uploaded, and they will not appear on your other devices.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if I clear my browser data?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The notes are erased, like any local storage. Use the Download button to keep a permanent copy of anything important.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a word limit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only your browser's local storage limit (usually several megabytes of text) \\u2014 far more than normal notes need.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Online Notepad\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Just start typing — there is nothing to set up.\"}, {\"@type\": \"HowToStep\", \"text\": \"Your notes are saved automatically in this browser, even if you close the tab.\"}, {\"@type\": \"HowToStep\", \"text\": \"Download a .txt copy any time, or clear the pad when you are done.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Online Notepad\",\"item\":\"https://gettoolskaro.com/tools/online-notepad/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
