import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Log Calculator</div>\n<h1 class=\"page\">Log Calculator — Logarithm in Any Base</h1>\n<p class=\"lede\">Calculate logarithms in any base — common log (base 10), natural log (base e), binary log (base 2) or your own custom base. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-use-a-log-calculator/\">how to Use a Log Calculator</a>.</p>\n<div class=\"toolbox\">\n<label for=\"lg-num\">Number (must be positive)</label>\n<input type=\"number\" id=\"lg-num\" step=\"any\" placeholder=\"e.g. 1000\">\n<label for=\"lg-base\">Base</label>\n<select id=\"lg-base\"><option value=\"10\">10 (common log)</option><option value=\"e\">e (natural log, ln)</option><option value=\"2\">2 (binary log)</option><option value=\"custom\">Custom base…</option></select>\n<input type=\"number\" id=\"lg-custom\" step=\"any\" placeholder=\"Custom base, e.g. 5\" style=\"display:none;margin-top:8px\">\n<button class=\"btn\" id=\"lg-go\" type=\"button\">Calculate log</button>\n<div class=\"result\" id=\"lg-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Log Calculator</h2>\n<ol>\n<li>Enter the positive number you want the logarithm of.</li>\n<li>Choose a base — 10, e, 2, or type a custom base.</li>\n<li>Read the result, shown with the meaning: base raised to this power gives your number.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>A logarithm answers the question 'to what power must I raise this base to get this number?' Logs are used in science (pH, decibels, earthquake scales), computing (binary log), finance (compound growth) and maths classes everywhere.</p>\n</section>\n<section class=\"block\">\n<h2>Log Calculator FAQs</h2>\n<div class=\"faq\"><h3>What is log base 10 of 1000?</h3><p>log₁₀(1000) = 3, because 10³ = 1000.</p></div>\n<div class=\"faq\"><h3>What is the natural log (ln)?</h3><p>The natural log uses the constant e (≈ 2.718) as its base. It appears throughout science and finance, especially in growth and decay calculations.</p></div>\n<div class=\"faq\"><h3>Why can't I take the log of zero or a negative number?</h3><p>No power of a positive base ever gives zero or a negative result, so the logarithm is undefined there — the calculator will tell you instead of showing a wrong answer.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/root-calculator/\">Root Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/profit-calculator/\">Profit Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a>\n</div></section>\n</div>";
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
        <title>Log Calculator — Logarithm in Any Base | ToolKaro</title>
        <meta name="description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta name="keywords" content={"log calculator, logarithm calculator, natural log calculator, log base 2, ln calculator, log calculator online, free log calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/log-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Log Calculator — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/log-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Log Calculator — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free online log calculator. Calculate logarithms in base 10, base 2, base e (natural log) or any custom base, instantly and accurately."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Log Calculator\",\"url\":\"https://gettoolskaro.com/tools/log-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is log base 10 of 1000?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"log\\u2081\\u2080(1000) = 3, because 10\\u00b3 = 1000.\"}}, {\"@type\": \"Question\", \"name\": \"What is the natural log (ln)?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The natural log uses the constant e (\\u2248 2.718) as its base. It appears throughout science and finance, especially in growth and decay calculations.\"}}, {\"@type\": \"Question\", \"name\": \"Why can't I take the log of zero or a negative number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No power of a positive base ever gives zero or a negative result, so the logarithm is undefined there \\u2014 the calculator will tell you instead of showing a wrong answer.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Log Calculator\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter the positive number you want the logarithm of.\"}, {\"@type\": \"HowToStep\", \"text\": \"Choose a base — 10, e, 2, or type a custom base.\"}, {\"@type\": \"HowToStep\", \"text\": \"Read the result, shown with the meaning: base raised to this power gives your number.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Log Calculator\",\"item\":\"https://gettoolskaro.com/tools/log-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
