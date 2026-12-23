import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> \u203a Chrome Extension</div>\n<h1 class=\"page\">GetToolsKaro Chrome Extension</h1>\n<p class=\"lede\">Open 30 popular free tools in one click from your Chrome toolbar. Search tools, browse categories, and use right-click shortcuts. No sign-up.</p>\n<div class=\"toolbox\" style=\"text-align:center\">\n<img src=\"/api/chrome-extension/?preview=1\" alt=\"GetToolsKaro Chrome extension popup with tool search and categories\" width=\"360\" height=\"900\" loading=\"lazy\" style=\"max-width:100%;height:auto;border-radius:12px\">\n<p><a class=\"btn\" href=\"/gettoolskaro-chrome-extension.zip\" download>Download Chrome Extension (ZIP)</a></p>\n<p style=\"font-size:14px\">Free download. This extension is <b>not on the Chrome Web Store yet</b>, so you install it manually with the steps below. It takes about one minute.</p>\n</div>\n<h2>How to Install the Chrome Extension</h2>\n<details class=\"guide-panel\" open><summary>Manual install steps</summary>\n<ol>\n<li>Press the download button above and save the zip file.</li>\n<li>Extract (unzip) the file into a folder. Keep that folder, Chrome needs it.</li>\n<li>Open Chrome and go to <b>chrome://extensions</b>.</li>\n<li>Turn on <b>Developer mode</b> at the top right.</li>\n<li>Press <b>Load unpacked</b> and select the extracted folder.</li>\n<li>Pin the GetToolsKaro icon from the puzzle-piece menu so it stays in your toolbar.</li>\n</ol></details>\n<h2>Extension Features</h2>\n<details class=\"guide-panel\"><summary>What the extension does</summary>\n<p>The popup lets you search 30 popular tools and browse PDF, Image, Calculators, Converters and Text categories. Every tool opens on gettoolskaro.com in a new tab. Right-click shortcuts are included too: selected text can open the Word Counter, and any image can open Compress Image or Download Image. The extension asks for only one permission (contextMenus), collects no data, and does not track you.</p>\n<p>Looking for a tool that is not in the popup? Browse <a href=\"/tools/\">all 114 free tools</a> or try the new <a href=\"/tools/seo-checker/\">SEO Checker</a>.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Is the GetToolsKaro Chrome extension free?</h3><p>Yes, the extension is free. It opens GetToolsKaro tools in one click and needs no sign-up.</p></div>\n<div class=\"faq\"><h3>Is it on the Chrome Web Store?</h3><p>Not yet. For now you install it manually from the zip file on this page using Developer mode and Load unpacked. We will update this page if it is published on the Chrome Web Store.</p></div>\n<div class=\"faq\"><h3>Does the extension collect my data?</h3><p>No. The extension only adds a toolbar popup and right-click menu items. It has one permission, contextMenus, and it does not track you or collect your data.</p></div>\n<div class=\"faq\"><h3>Which browsers does it work in?</h3><p>It is built for Google Chrome. Other Chromium browsers that support Manifest V3 extensions may also load it, but Chrome is the tested target.</p></div>\n</details>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/seo-checker/\">SEO Checker</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/qr-code-generator/\">QR Code Generator</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>GetToolsKaro Chrome Extension — Free Download</title>
        <meta name="description" content={"Download the free GetToolsKaro Chrome extension: 30 popular PDF, image, calculator and text tools in one click, with right-click shortcuts. No sign-up."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/chrome-extension/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"GetToolsKaro Chrome Extension — Free Download"} />
        <meta property="og:description" content={"Download the free GetToolsKaro Chrome extension: 30 popular PDF, image, calculator and text tools in one click, with right-click shortcuts. No sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/chrome-extension/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <meta property="og:image:alt" content={"GetToolsKaro Chrome Extension — Free Online Tools"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"GetToolsKaro Chrome Extension — Free Download"} />
        <meta name="twitter:description" content={"Download the free GetToolsKaro Chrome extension: 30 popular PDF, image, calculator and text tools in one click, with right-click shortcuts. No sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-21\", \"name\": \"GetToolsKaro Chrome Extension\", \"url\": \"https://gettoolskaro.com/chrome-extension/\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is the GetToolsKaro Chrome extension free?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, the extension is free. It opens GetToolsKaro tools in one click and needs no sign-up.\"}}, {\"@type\": \"Question\", \"name\": \"Is it on the Chrome Web Store?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not yet. For now you install it manually from the zip file on this page using Developer mode and Load unpacked. We will update this page if it is published on the Chrome Web Store.\"}}, {\"@type\": \"Question\", \"name\": \"Does the extension collect my data?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The extension only adds a toolbar popup and right-click menu items. It has one permission, contextMenus, and it does not track you or collect your data.\"}}, {\"@type\": \"Question\", \"name\": \"Which browsers does it work in?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It is built for Google Chrome. Other Chromium browsers that support Manifest V3 extensions may also load it, but Chrome is the tested target.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://gettoolskaro.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Chrome Extension\", \"item\": \"https://gettoolskaro.com/chrome-extension/\"}]}" }} />

      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
