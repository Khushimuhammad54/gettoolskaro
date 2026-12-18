import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › YouTube Description Generator</div>\n<h1 class=\"page\">YouTube Description Generator</h1>\n<p class=\"lede\">Build a professional description with chapters, links and hashtags.</p>\n<div class=\"toolbox\">\n<label for=\"yd-title\">Video title</label>\n<input type=\"text\" id=\"yd-title\" placeholder=\"e.g. Chicken Biryani Recipe — Step by Step\">\n<label for=\"yd-about\">What is the video about? (2–4 lines)</label>\n<textarea id=\"yd-about\" rows=\"3\" placeholder=\"In this video you will learn…\"></textarea>\n<label for=\"yd-chapters\">Chapters (one per line: 00:00 Intro)</label>\n<textarea id=\"yd-chapters\" rows=\"4\" placeholder=\"00:00 Intro&#10;01:30 Ingredients&#10;05:00 Cooking\"></textarea>\n<label for=\"yd-links\">Links (one per line: Label - https://…)</label>\n<textarea id=\"yd-links\" rows=\"3\" placeholder=\"My channel - https://youtube.com/@…\"></textarea>\n<label for=\"yd-tags\">Hashtags (comma separated, without #)</label>\n<input type=\"text\" id=\"yd-tags\" placeholder=\"e.g. biryani, recipe, cooking\">\n<button class=\"btn\" id=\"yd-btn\" type=\"button\">Generate description</button>\n<div class=\"result\" id=\"yd-out\"></div>\n<p style=\"color:var(--mut);font-size:0.8438rem;margin-top:10px\">An honest note: no web tool can extract the description from someone else's YouTube video — YouTube does not allow pages to read it. This generator builds a polished description for YOUR videos instead.</p>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Fill in your video title and a short “about” paragraph.</li>\n<li>Add chapters and links if you use them, plus up to a few hashtags.</li>\n<li>Click “Generate description” and copy the result into YouTube Studio.</li>\n</ol>\n<p><a href=\"/blog/how-to-write-youtube-description/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>What a Good YouTube Description Contains</summary>\n<p>The first two lines matter most: they appear in search results and under your title. So they should say plainly what the viewer will get. After that, a strong description adds chapters (which YouTube turns into a clickable timeline), useful links, and a small set of hashtags. This generator assembles all of it in the standard format, with a character counter against YouTube's 5,000-character limit.</p>\n<p>Descriptions also carry your keywords naturally — the words viewers search for. Write the about section in plain sentences using your main keyword once or twice, generate your tags with the <a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a>, and your upload is fully optimised.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Can this tool extract a description from another video?</h3><p>No — and no other web page can either. YouTube does not let websites read video descriptions; tools that claim to would need YouTube's official API access. This generator is for writing your own descriptions well.</p></div>\n<div class=\"faq\"><h3>How long can a YouTube description be?</h3><p>Up to 5,000 characters. Most strong descriptions use 1,000–2,500 — enough for the about section, chapters and links without padding.</p></div>\n<div class=\"faq\"><h3>How many hashtags should I add?</h3><p>Three to five relevant hashtags is the sweet spot. YouTube shows the first three above your title.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>Writing Descriptions Viewers and Search Both Like</h2><p>The first two lines matter most: they appear in search results and above the fold. Say what the video delivers, include your main keyword naturally, and add your most important link there.</p><p>Below that, add chapters with timestamps, a short summary, and links to related videos or tools. Avoid stuffing the same keyword again and again — write for a person deciding whether to watch, and search engines will follow.</p></section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a><a href=\"/tools/youtube-thumbnail/\">YouTube Thumbnail Downloader</a><a href=\"/tools/hashtag-generator/\">Hashtag Generator</a><a href=\"/tools/word-counter/\">Word Counter</a>\n</div></section>\n</div>";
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
        <title>YouTube Description Generator Free | GetToolKaro</title>
        <meta name="description" content={"Free YouTube description generator: build a professional video description with about section, chapters, links and hashtags from a simple form. Copy and paste."} />
        <meta name="keywords" content={"youtube description generator, video description maker, youtube description template, description for youtube video, youtube description generator online, free youtube description generator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/youtube-description-generator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"YouTube Description Generator — Pro Descriptions"} />
        <meta property="og:description" content={"Free YouTube description generator: build a professional video description with about section, chapters, links and hashtags from a simple form. Copy and paste."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/youtube-description-generator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"YouTube Description Generator — Pro Descriptions — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"YouTube Description Generator — Pro Descriptions"} />
        <meta name="twitter:description" content={"Free YouTube description generator: build a professional video description with about section, chapters, links and hashtags from a simple form. Copy and paste."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"YouTube Description Generator\", \"url\": \"https://gettoolskaro.com/tools/youtube-description-generator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can this tool extract a description from another video?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 and no other web page can either. YouTube does not let websites read video descriptions; tools that claim to would need YouTube's official API access. This generator is for writing your own descriptions well.\"}}, {\"@type\": \"Question\", \"name\": \"How long can a YouTube description be?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Up to 5,000 characters. Most strong descriptions use 1,000\\u20132,500 \\u2014 enough for the about section, chapters and links without padding.\"}}, {\"@type\": \"Question\", \"name\": \"How many hashtags should I add?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Three to five relevant hashtags is the sweet spot. YouTube shows the first three above your title.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"YouTube Description Generator\",\"item\":\"https://gettoolskaro.com/tools/youtube-description-generator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
