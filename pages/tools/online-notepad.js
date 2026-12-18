import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Online Notepad</div>\n<h1 class=\"page\">Online Notepad</h1>\n<p class=\"lede\">A browser notepad that saves automatically, with word count.</p>\n<div class=\"toolbox\">\n<label for=\"np-in\">Your notes</label>\n<textarea id=\"np-in\" rows=\"12\" placeholder=\"Start writing — your notes save automatically in this browser…\"></textarea>\n<p style=\"margin:6px 0;color:var(--mut)\"><span id=\"np-count\">0 words</span> · <span id=\"np-saved\">Saved</span></p>\n<button class=\"btn\" id=\"np-dl\" type=\"button\">Download as .txt</button>\n<button class=\"btn ghost\" id=\"np-clear\" type=\"button\">Clear notepad</button>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Just start typing — there is nothing to set up.</li>\n<li>Your notes are saved automatically in this browser, even if you close the tab.</li>\n<li>Download a .txt copy any time, or clear the pad when you are done.</li>\n</ol>\n<p><a href=\"/blog/how-to-use-an-online-notepad/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Sometimes you just need a blank page that remembers. This notepad keeps your text in your own browser's local storage — private to this device, available offline, and never sent to any server. Remember that clearing your browser data will erase it, so download anything important.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Where are my notes stored?</h3><p>In your browser's local storage on this device only. They are not uploaded, and they will not appear on your other devices.</p></div>\n<div class=\"faq\"><h3>What happens if I clear my browser data?</h3><p>The notes are erased, like any local storage. Use the Download button to keep a permanent copy of anything important.</p></div>\n<div class=\"faq\"><h3>Is there a word limit?</h3><p>Only your browser's local storage limit (usually several megabytes of text) — far more than normal notes need.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/text-to-handwriting/\">Text to Handwriting</a><a href=\"/tools/line-break-remover/\">Line Break Remover</a><a href=\"/tools/case-converter/\">Case Converter</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Online Notepad — Free Notepad That Saves | GetToolKaro</title>
        <meta name="description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta name="keywords" content={"online notepad, free notepad, notepad online, write notes online, browser notepad"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/online-notepad/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Online Notepad — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/online-notepad/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Online Notepad — Free Notepad That Saves — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Online Notepad — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free online notepad. Write notes in your browser with automatic saving, a live word count, and one-click download as a text file. No sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Online Notepad\",\"url\":\"https://gettoolskaro.com/tools/online-notepad/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Where are my notes stored?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In your browser's local storage on this device only. They are not uploaded, and they will not appear on your other devices.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if I clear my browser data?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The notes are erased, like any local storage. Use the Download button to keep a permanent copy of anything important.\"}}, {\"@type\": \"Question\", \"name\": \"Is there a word limit?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only your browser's local storage limit (usually several megabytes of text) \\u2014 far more than normal notes need.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Online Notepad\",\"item\":\"https://gettoolskaro.com/tools/online-notepad/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Online Notepad \\u2014 Free Notepad That Saves | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/online-notepad/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
