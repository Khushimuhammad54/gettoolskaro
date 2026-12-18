import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Whois & Domain Age Checker</div>\n<h1 class=\"page\">Whois &amp; Domain Age Checker</h1>\n<p class=\"lede\">Registrar, registration date, expiry and exact age of any domain.</p>\n<div class=\"toolbox\">\n<label for=\"wh-name\">Domain name</label>\n<input type=\"text\" id=\"wh-name\" placeholder=\"e.g. example.com\">\n<button class=\"btn\" id=\"wh-go\" type=\"button\">Look up domain</button>\n<div class=\"result\" id=\"wh-out\" style=\"white-space:pre-wrap\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Enter a domain name (without http:// or www).</li>\n<li>Click Look up — the tool queries the official registry (RDAP) service.</li>\n<li>Read the registrar, dates, nameservers and the domain's age.</li>\n</ol>\n<p><a href=\"/blog/whois-lookup-domain-age/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Whois data helps you check whether a website is newly registered (a common scam sign), when a domain you want will expire, and which registrar manages it. This tool uses RDAP — the modern, official replacement for classic whois — straight from the registries. Very new or unusual domain extensions may not publish full data.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Why is the owner's name and email hidden?</h3><p>Privacy laws and registrar privacy services hide personal details for most domains now. You will still see the registrar, dates and nameservers, which are public.</p></div>\n<div class=\"faq\"><h3>How is domain age calculated?</h3><p>From the registration (creation) date in the registry record to today — shown in years and days.</p></div>\n<div class=\"faq\"><h3>A lookup failed — why?</h3><p>Some small or country registries do not offer RDAP data. And brand-new domains can take a little time to appear. Try again later, or check a different domain.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/dns-lookup/\">DNS Lookup</a><a href=\"/tools/scam-checker/\">Scam Checker</a><a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a><a href=\"/tools/robots-generator/\">Robots.txt Generator</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Whois Lookup & Domain Age Checker Free Online | GetToolKaro</title>
        <meta name="description" content={"Free whois lookup. Find any domain's registrar, registration date, expiry date, nameservers and exact age — using the official RDAP registry service."} />
        <meta name="keywords" content={"whois lookup, domain age checker, domain registrar lookup, when was a domain registered, domain expiry checker, whois & domain age checker online, free whois & domain age checker online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/whois-lookup/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Whois & Domain Age Checker — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free whois lookup. Find any domain's registrar, registration date, expiry date, nameservers and exact age — using the official RDAP registry service."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/whois-lookup/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Whois Lookup &amp; Domain Age Checker Free Online — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Whois & Domain Age Checker — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free whois lookup. Find any domain's registrar, registration date, expiry date, nameservers and exact age — using the official RDAP registry service."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Whois & Domain Age Checker\",\"url\":\"https://gettoolskaro.com/tools/whois-lookup/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Why is the owner's name and email hidden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Privacy laws and registrar privacy services hide personal details for most domains now. You will still see the registrar, dates and nameservers, which are public.\"}}, {\"@type\": \"Question\", \"name\": \"How is domain age calculated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"From the registration (creation) date in the registry record to today \\u2014 shown in years and days.\"}}, {\"@type\": \"Question\", \"name\": \"A lookup failed \\u2014 why?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Some small or country registries do not offer RDAP data, and brand-new domains can take a little time to appear. Try again later, or check a different domain.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Whois & Domain Age Checker\",\"item\":\"https://gettoolskaro.com/tools/whois-lookup/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Whois Lookup & Domain Age Checker Free Online | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/whois-lookup/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
