import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › DNS Lookup</div>\n<h1 class=\"page\">DNS Lookup</h1>\n<p class=\"lede\">Check A, MX, TXT, NS and all DNS records for any domain.</p>\n<div class=\"toolbox\">\n<label for=\"dn-name\">Domain name (or an IP address for PTR)</label>\n<input type=\"text\" id=\"dn-name\" placeholder=\"e.g. example.com\">\n<label for=\"dn-type\">Record type</label>\n<select id=\"dn-type\"><option value=\"A\">A (IPv4 address)</option><option value=\"AAAA\">AAAA (IPv6 address)</option><option value=\"CNAME\">CNAME (alias)</option><option value=\"MX\">MX (mail servers)</option><option value=\"TXT\">TXT (text / verification)</option><option value=\"NS\">NS (nameservers)</option><option value=\"SOA\">SOA (start of authority)</option><option value=\"SRV\">SRV (services)</option><option value=\"CAA\">CAA (certificate authority)</option><option value=\"PTR\">PTR (reverse DNS — enter an IP)</option></select>\n<button class=\"btn\" id=\"dn-go\" type=\"button\">Look up DNS</button>\n<div class=\"result\" id=\"dn-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Enter a domain name (without http:// or www).</li>\n<li>Choose the record type you want to check.</li>\n<li>Read the live records, with their TTL values.</li>\n</ol>\n<p><a href=\"/blog/how-to-check-dns-records-online/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>DNS is the internet's phone book: A records point a domain to a server, MX records route its email, and TXT records prove ownership and fight spam (SPF, DKIM, DMARC). After any DNS change, this lookup shows what the public internet actually sees. Queries go to Google's public DNS-over-HTTPS resolver.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How long do DNS changes take to appear?</h3><p>Usually minutes, but a record's TTL (shown with each result) is how long other servers may cache the old value — full worldwide propagation can take up to 24–48 hours in the worst case.</p></div>\n<div class=\"faq\"><h3>Why does my domain show no MX records?</h3><p>It means no mail servers are configured for the domain — email to that domain cannot be delivered until MX records are added with your email provider.</p></div>\n<div class=\"faq\"><h3>What is a PTR record?</h3><p>PTR is reverse DNS: it maps an IP address back to a hostname. For PTR lookups, enter the IP address and the tool reverses it automatically.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/whois-lookup/\">Whois & Domain Age Checker</a><a href=\"/tools/scam-checker/\">Scam Checker</a><a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a><a href=\"/tools/robots-generator/\">Robots.txt Generator</a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>DNS Lookup — A, MX, TXT Records | GetToolKaro</title>
        <meta name="description" content={"Free DNS lookup tool. Check any domain's A, AAAA, CNAME, MX, TXT, NS, SOA, SRV, CAA and PTR records instantly using public DNS-over-HTTPS."} />
        <meta name="keywords" content={"dns lookup, dns checker, mx lookup, txt record lookup, ns lookup, ptr lookup, check dns records, dns lookup online, free dns lookup online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/dns-lookup/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"DNS Lookup — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free DNS lookup tool. Check any domain's A, AAAA, CNAME, MX, TXT, NS, SOA, SRV, CAA and PTR records instantly using public DNS-over-HTTPS."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/dns-lookup/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"DNS Lookup — Check A, MX, TXT, NS &amp; All Records — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"DNS Lookup — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free DNS lookup tool. Check any domain's A, AAAA, CNAME, MX, TXT, NS, SOA, SRV, CAA and PTR records instantly using public DNS-over-HTTPS."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"DNS Lookup\",\"url\":\"https://gettoolskaro.com/tools/dns-lookup/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"How long do DNS changes take to appear?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Usually minutes, but a record's TTL (shown with each result) is how long other servers may cache the old value \\u2014 full worldwide propagation can take up to 24\\u201348 hours in the worst case.\"}}, {\"@type\": \"Question\", \"name\": \"Why does my domain show no MX records?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It means no mail servers are configured for the domain \\u2014 email to that domain cannot be delivered until MX records are added with your email provider.\"}}, {\"@type\": \"Question\", \"name\": \"What is a PTR record?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"PTR is reverse DNS: it maps an IP address back to a hostname. For PTR lookups, enter the IP address and the tool reverses it automatically.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"DNS Lookup\",\"item\":\"https://gettoolskaro.com/tools/dns-lookup/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"DNS Lookup \\u2014 A, MX, TXT Records | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/dns-lookup/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
