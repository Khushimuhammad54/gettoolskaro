import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Text to Handwriting</div>\n<h1 class=\"page\">Text to Handwriting — Typed Text to Handwriting</h1>\n<p class=\"lede\">Turn typed text into a handwritten page. Pick a handwriting style and ink colour, preview your notes, and download the page as an image. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-convert-text-to-handwriting/\">how to Convert Text to Handwriting</a>.</p>\n<div class=\"toolbox\">\n<label for=\"hw-text\">Your text</label>\n<textarea id=\"hw-text\" rows=\"6\" placeholder=\"Type or paste the text you want in handwriting…\"></textarea>\n<div class=\"row\">\n<div><label for=\"hw-font\">Handwriting style</label>\n<select id=\"hw-font\"><option value=\"'Caveat',cursive\">Style 1 — neat &amp; rounded</option><option value=\"'Kalam',cursive\">Style 2 — marker pen</option><option value=\"'Shadows Into Light',cursive\">Style 3 — tall &amp; slim</option></select></div>\n<div><label for=\"hw-ink\">Ink colour</label>\n<select id=\"hw-ink\"><option value=\"#1a237e\">Blue pen</option><option value=\"#111111\">Black pen</option><option value=\"#4a148c\">Purple pen</option><option value=\"#b71c1c\">Red pen</option></select></div>\n<div><label for=\"hw-paper\">Paper</label>\n<select id=\"hw-paper\"><option value=\"#fffdf4\">Cream paper</option><option value=\"#ffffff\">White paper</option><option value=\"#fdf3e3\">Old paper</option></select></div>\n</div>\n<button class=\"btn\" id=\"hw-go\" type=\"button\">Convert to handwriting</button>\n<div class=\"result\" id=\"hw-out\"><canvas id=\"hw-canvas\" style=\"max-width:100%;border:1px solid #ddd;border-radius:8px\"></canvas><br><button class=\"btn\" id=\"hw-dl\" type=\"button\">Download page as image</button></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Text to Handwriting</h2>\n<ol>\n<li>Type or paste your text.</li>\n<li>Choose a handwriting style, ink colour and paper colour.</li>\n<li>Click Convert, check the preview, then download the finished page as a PNG image.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Handwritten pages are handy for study notes, journal pages, letters, social-media posts and classroom material. Everything is drawn on your own device — your text is never uploaded anywhere.</p>\n</section>\n<section class=\"block\">\n<h2>Text to Handwriting FAQs</h2>\n<div class=\"faq\"><h3>Is my text uploaded to a server?</h3><p>No. The handwriting page is drawn in your browser with a canvas, and the download is generated on your device.</p></div>\n<div class=\"faq\"><h3>Which handwriting styles are available?</h3><p>Three Google handwriting fonts — a neat rounded style, a marker-pen style and a tall slim style — each in four ink colours.</p></div>\n<div class=\"faq\"><h3>How much text fits on one page?</h3><p>The page grows with your text, up to about 40 lines. For very long notes, split the text into a few pages.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/online-notepad/\">Online Notepad</a><a href=\"/tools/bionic-reading/\">Bionic Reading Converter</a>\n</div></section>\n</div>";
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
        <title>Text to Handwriting — Typed Text to Handwriting | ToolKaro</title>
        <meta name="description" content={"Free text to handwriting converter: turn typed text into realistic handwritten notes in several styles and ink colours, then download the page as an image."} />
        <meta name="keywords" content={"text to handwriting, handwriting converter, typed to handwritten, handwriting generator, notes maker, text to handwriting online, free text to handwriting online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/text-to-handwriting/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Text to Handwriting — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free text to handwriting converter. Turn typed text into realistic handwritten notes in several handwriting styles and ink colours, then download the page as an image."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/text-to-handwriting/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Text to Handwriting — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free text to handwriting converter. Turn typed text into realistic handwritten notes in several handwriting styles and ink colours, then download the page as an image."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Text to Handwriting\",\"url\":\"https://gettoolskaro.com/tools/text-to-handwriting/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Is my text uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The handwriting page is drawn in your browser with a canvas, and the download is generated on your device.\"}}, {\"@type\": \"Question\", \"name\": \"Which handwriting styles are available?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Three Google handwriting fonts \\u2014 a neat rounded style, a marker-pen style and a tall slim style \\u2014 each in four ink colours.\"}}, {\"@type\": \"Question\", \"name\": \"How much text fits on one page?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The page grows with your text, up to about 40 lines. For very long notes, split the text into a few pages.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Text to Handwriting\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Type or paste your text.\"}, {\"@type\": \"HowToStep\", \"text\": \"Choose a handwriting style, ink colour and paper colour.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click Convert, check the preview, then download the finished page as a PNG image.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Text to Handwriting\",\"item\":\"https://gettoolskaro.com/tools/text-to-handwriting/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
