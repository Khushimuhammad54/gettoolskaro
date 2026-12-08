import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Meta Tag Generator</div>\n<h1 class=\"page\">Meta Tag Generator — SEO & Social Meta Tags</h1>\n<p class=\"lede\">Create copy-ready SEO and social meta tags for any web page — with live character counts so your title and description fit Google perfectly. For the full method, read our guide: <a href=\"/blog/meta-tag-generator-guide/\">Meta Tag Generator: Free SEO Meta Tags</a>.</p>\n<div class=\"toolbox\">\n<label for=\"mt-title\">Page title <span id=\"mt-title-count\" style=\"color:var(--mut)\"></span></label>\n<input type=\"text\" id=\"mt-title\" placeholder=\"e.g. Best Cake Shop in Lahore — Fresh Cakes Daily\">\n<label for=\"mt-desc\">Meta description <span id=\"mt-desc-count\" style=\"color:var(--mut)\"></span></label>\n<textarea id=\"mt-desc\" rows=\"3\" placeholder=\"Describe the page in one or two inviting sentences…\"></textarea>\n<label for=\"mt-kw\">Keywords (comma separated)</label>\n<input type=\"text\" id=\"mt-kw\" placeholder=\"cake shop, birthday cake, lahore\">\n<label for=\"mt-url\">Page URL</label>\n<input type=\"text\" id=\"mt-url\" placeholder=\"https://example.com/page\">\n<label for=\"mt-img\">Social share image URL (optional)</label>\n<input type=\"text\" id=\"mt-img\" placeholder=\"https://example.com/image.jpg\">\n<button class=\"btn\" id=\"mt-btn\" type=\"button\">Generate meta tags</button>\n<div class=\"result\" id=\"mt-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Meta Tag Generator</h2>\n<ol>\n<li>Enter your page title and description — watch the character counts (title ≈ 60, description ≈ 160).</li>\n<li>Add keywords, the page URL and an optional share image.</li>\n<li>Click “Generate meta tags” and paste the HTML into your page's &lt;head&gt;.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Why Meta Tags Matter</h2>\n<p>Meta tags are the hidden lines in a web page's head that tell Google and social platforms what the page is. Your title tag and meta description become the headline and snippet in search results — the difference between a click and a scroll-past. Open Graph tags do the same job when your link is shared on Facebook, WhatsApp or X, controlling the title, text and image people see.</p>\n<p>This generator writes the complete standard set for you — title, description, keywords, robots, canonical and Open Graph — correctly formatted and ready to paste. Building pages on ToolKaro itself? Every tool here already ships with these tags; that is part of why the site is search-ready.</p>\n</section>\n<section class=\"block\">\n<h2>Meta Tag Generator FAQs</h2>\n<div class=\"faq\"><h3>How long should a title tag be?</h3><p>About 50–60 characters. Longer titles get cut off in Google results. The counter above the field shows your length as you type.</p></div>\n<div class=\"faq\"><h3>Do keywords meta tags still help SEO?</h3><p>Google ignores the keywords tag for ranking, but some other engines still read it — including it costs nothing.</p></div>\n<div class=\"faq\"><h3>Where do I paste the generated tags?</h3><p>Inside the &lt;head&gt; section of your page's HTML, ideally near the top. Website builders like WordPress have SEO plugins with fields for the same values.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/robots-generator/\">Robots.txt Generator</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a><a href=\"/tools/hashtag-generator/\">Hashtag Generator</a>\n</div></section>\n</div>";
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
        <title>Meta Tag Generator — SEO & Social Meta Tags | ToolKaro</title>
        <meta name="description" content={"Free meta tag generator: create SEO title, description, keywords and Open Graph social tags for any web page, with live character counts and copy-ready HTML."} />
        <meta name="keywords" content={"meta tag generator, seo meta tags, open graph generator, meta description generator, html meta tags, meta tag generator online, free meta tag generator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/meta-tag-generator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Meta Tag Generator — SEO & Social Meta Tags"} />
        <meta property="og:description" content={"Free meta tag generator: create SEO title, description, keywords and Open Graph social tags for any web page, with live character counts and copy-ready HTML."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/meta-tag-generator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Meta Tag Generator — SEO & Social Meta Tags"} />
        <meta name="twitter:description" content={"Free meta tag generator: create SEO title, description, keywords and Open Graph social tags for any web page, with live character counts and copy-ready HTML."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Meta Tag Generator\", \"url\": \"https://gettoolskaro.com/tools/meta-tag-generator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How long should a title tag be?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"About 50\\u201360 characters. Longer titles get cut off in Google results. The counter above the field shows your length as you type.\"}}, {\"@type\": \"Question\", \"name\": \"Do keywords meta tags still help SEO?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Google ignores the keywords tag for ranking, but some other engines still read it \\u2014 including it costs nothing.\"}}, {\"@type\": \"Question\", \"name\": \"Where do I paste the generated tags?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Inside the &lt;head&gt; section of your page's HTML, ideally near the top. Website builders like WordPress have SEO plugins with fields for the same values.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Meta Tag Generator\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter your page title and description — watch the character counts (title ≈ 60, description ≈ 160).\"}, {\"@type\": \"HowToStep\", \"text\": \"Add keywords, the page URL and an optional share image.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Generate meta tags” and paste the HTML into your page's <head>.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Meta Tag Generator\",\"item\":\"https://gettoolskaro.com/tools/meta-tag-generator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
