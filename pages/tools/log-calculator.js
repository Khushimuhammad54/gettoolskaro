import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Log Calculator</div>\n<h1 class=\"page\">Log Calculator</h1>\n<p class=\"lede\">Logarithms in base 10, e, 2 or any custom base.</p>\n<div class=\"toolbox calc-layout\"><div class=\"calc-inputs\">\n<label for=\"lg-num\">Number (must be positive)</label>\n<input type=\"number\" id=\"lg-num\" step=\"any\" placeholder=\"e.g. 1000\">\n<label for=\"lg-base\">Base</label>\n<select id=\"lg-base\"><option value=\"10\">10 (common log)</option><option value=\"e\">e (natural log, ln)</option><option value=\"2\">2 (binary log)</option><option value=\"custom\">Custom base…</option></select>\n<input type=\"number\" aria-label=\"Custom logarithm base\" id=\"lg-custom\" step=\"any\" placeholder=\"Custom base, e.g. 5\" style=\"display:none;margin-top:8px\">\n<button class=\"btn\" id=\"lg-go\" type=\"button\">Calculate log</button>\n\n<button type=\"button\" class=\"btn calc-clear\">Clear</button><button type=\"button\" class=\"btn ghost tk-reset\">Reset</button></div><div class=\"calc-results\"><div class=\"calc-results-head\">Results</div><p class=\"calc-placeholder\">Enter your values and press Calculate. Your result will appear here.</p><div class=\"result\" id=\"lg-out\"></div><div class=\"calc-bar\"><div class=\"calc-bar-fill\"></div></div></div><section class=\"block calc-related\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/root-calculator/\">Root Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/profit-calculator/\">Profit Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a>\n</div></section></div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Enter the positive number you want the logarithm of.</li>\n<li>Choose a base — 10, e, 2, or type a custom base.</li>\n<li>Read the result, shown with the meaning: base raised to this power gives your number.</li>\n</ol>\n<p><a href=\"/blog/how-to-use-a-log-calculator/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>A logarithm answers the question 'to what power must I raise this base to get this number?' Logs are used in science (pH, decibels, earthquake scales), computing (binary log), finance (compound growth) and maths classes everywhere.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What is log base 10 of 1000?</h3><p>log₁₀(1000) = 3, because 10³ = 1000.</p></div>\n<div class=\"faq\"><h3>What is the natural log (ln)?</h3><p>The natural log uses the constant e (≈ 2.718) as its base. It appears throughout science and finance, especially in growth and decay calculations.</p></div>\n<div class=\"faq\"><h3>Why can't I take the log of zero or a negative number?</h3><p>No power of a positive base ever gives zero or a negative result. So the logarithm is undefined there — the calculator will tell you instead of showing a wrong answer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Log Calculator — Logarithm in Any Base | GetToolKaro</title>
        <meta name="description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta name="keywords" content={"log calculator, logarithm calculator, natural log calculator, log base 2, ln calculator, log calculator online, free log calculator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/log-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Log Calculator — Free Online Tool | GetToolKaro"} />
        <meta property="og:description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/log-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Log Calculator — Logarithm in Any Base — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Log Calculator — Free Online Tool | GetToolKaro"} />
        <meta name="twitter:description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Log Calculator\",\"url\":\"https://gettoolskaro.com/tools/log-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is log base 10 of 1000?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"log\\u2081\\u2080(1000) = 3, because 10\\u00b3 = 1000.\"}}, {\"@type\": \"Question\", \"name\": \"What is the natural log (ln)?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The natural log uses the constant e (\\u2248 2.718) as its base. It appears throughout science and finance, especially in growth and decay calculations.\"}}, {\"@type\": \"Question\", \"name\": \"Why can't I take the log of zero or a negative number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No power of a positive base ever gives zero or a negative result, so the logarithm is undefined there \\u2014 the calculator will tell you instead of showing a wrong answer.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Log Calculator\",\"item\":\"https://gettoolskaro.com/tools/log-calculator/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Log Calculator \\u2014 Logarithm in Any Base | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/log-calculator/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
