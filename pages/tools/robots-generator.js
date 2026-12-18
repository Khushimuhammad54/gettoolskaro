import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Robots.txt Generator</div>\n<h1 class=\"page\">Robots.txt Generator</h1>\n<p class=\"lede\">Create a robots.txt that controls search-engine crawling.</p>\n<div class=\"toolbox\">\n<label for=\"rb-mode\">Default rule for search engines</label>\n<select id=\"rb-mode\">\n<option value=\"allow\">Allow crawling everything (normal websites)</option>\n<option value=\"block\">Block crawling everything (private / under construction)</option>\n</select>\n<label for=\"rb-block\">Folders to block (one per line, e.g. /admin/)</label>\n<textarea id=\"rb-block\" rows=\"3\" placeholder=\"/admin/&#10;/private/\"></textarea>\n<label for=\"rb-sitemap\">Sitemap URL (optional)</label>\n<input type=\"text\" id=\"rb-sitemap\" placeholder=\"https://example.com/sitemap.xml\">\n<button class=\"btn\" id=\"rb-btn\" type=\"button\">Generate robots.txt</button>\n<div class=\"result\" id=\"rb-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Choose whether search engines may crawl your site by default.</li>\n<li>List any folders they must stay out of, and add your sitemap URL.</li>\n<li>Click “Generate robots.txt”, then copy or download it and place it at your site's root (yoursite.com/robots.txt).</li>\n</ol>\n<p><a href=\"/blog/what-is-robots-txt/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>What robots.txt Does</summary>\n<p>The robots.txt file is the first thing search-engine crawlers read when they visit your site. It is a set of polite instructions: which folders may be crawled and which are off-limits, plus a pointer to your sitemap so every important page is found. Admin areas, staging folders and duplicate print pages are typical things to block.</p>\n<p>Two cautions: robots.txt is not a lock — it asks crawlers to stay out. And honest ones obey, but it cannot hide a page from someone determined to see it (never put secrets in a “blocked” folder). And blocking a page stops crawling, which is different from removing it from Google. For that you need a noindex tag instead. Pair this file with good <a href=\"/tools/meta-tag-generator/\">meta tags</a> for a search-ready site.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Where does robots.txt go?</h3><p>At the very root of your domain: https://yoursite.com/robots.txt. It must be a plain text file named exactly “robots.txt”.</p></div>\n<div class=\"faq\"><h3>Should I block my admin folder?</h3><p>Yes — blocking /admin/ or /wp-admin/ keeps crawlers out of login and management areas and saves your crawl budget for real content.</p></div>\n<div class=\"faq\"><h3>What happens if I have no robots.txt?</h3><p>Crawlers assume everything is allowed. That is fine for many small sites, but adding the file with your sitemap line helps search engines find pages faster.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a><a href=\"/tools/currency-converter/\">Currency Converter</a>\n</div></section>\n</div>";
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
        <title>Robots.txt Generator Free Online | GetToolKaro</title>
        <meta name="description" content={"Free robots.txt generator: choose what search engines may crawl, block folders, add your sitemap, and download a ready robots.txt file for your website."} />
        <meta name="keywords" content={"robots.txt generator, create robots txt, robots file maker, seo robots, crawl control, robots.txt generator online, free robots.txt generator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/robots-generator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Robots.txt Generator — Create a robots.txt File"} />
        <meta property="og:description" content={"Free robots.txt generator: choose what search engines may crawl, block folders, add your sitemap, and download a ready robots.txt file for your website."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/robots-generator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Robots.txt Generator — Create a robots.txt File — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Robots.txt Generator — Create a robots.txt File"} />
        <meta name="twitter:description" content={"Free robots.txt generator: choose what search engines may crawl, block folders, add your sitemap, and download a ready robots.txt file for your website."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Robots.txt Generator\", \"url\": \"https://gettoolskaro.com/tools/robots-generator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Where does robots.txt go?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"At the very root of your domain: https://yoursite.com/robots.txt. It must be a plain text file named exactly \\u201crobots.txt\\u201d.\"}}, {\"@type\": \"Question\", \"name\": \"Should I block my admin folder?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 blocking /admin/ or /wp-admin/ keeps crawlers out of login and management areas and saves your crawl budget for real content.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if I have no robots.txt?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Crawlers assume everything is allowed. That is fine for many small sites, but adding the file with your sitemap line helps search engines find pages faster.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Robots.txt Generator\",\"item\":\"https://gettoolskaro.com/tools/robots-generator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
