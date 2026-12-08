import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Currency Converter</div>\n<h1 class=\"page\">Currency Converter — Live Exchange Rates</h1>\n<p class=\"lede\">Convert between 160+ world currencies with live exchange rates — dollars to rupees, euros to pounds, and everything in between. For the full method, read our guides: <a href=\"/blog/usd-to-pkr-currency-converter/\">USD to PKR Currency Converter: Live Rates</a> and <a href=\"/blog/usd-to-pkr-for-freelancers/\">USD to PKR for Freelancers: Get Paid More</a>.</p>\n<div class=\"toolbox\">\n<label for=\"cur-amount\">Amount</label>\n<input type=\"number\" id=\"cur-amount\" value=\"100\" min=\"0\" step=\"any\">\n<label for=\"cur-from\">From</label>\n<select id=\"cur-from\"></select>\n<button class=\"btn\" id=\"cur-swap\" type=\"button\" style=\"background:#0d9488;margin:4px 0 10px\">⇄ Swap currencies</button>\n<label for=\"cur-to\">To</label>\n<select id=\"cur-to\"></select>\n<button class=\"btn\" id=\"cur-btn\" type=\"button\">Convert</button>\n<div class=\"result\" id=\"cur-out\">Loading live exchange rates…</div>\n<p style=\"color:var(--mut);font-size:0.8438rem;margin-top:10px\" id=\"cur-note\"></p>\n</div>\n<section class=\"block\">\n<h2>How to Use the Currency Converter</h2>\n<ol>\n<li>Enter the amount you want to convert.</li>\n<li>Choose the currency you have and the currency you want.</li>\n<li>Click “Convert” to see the result with today's live rate.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About Live Exchange Rates</h2>\n<p>Exchange rates move every day with the world markets, so a converter is only useful if its rates are fresh. This tool fetches live mid-market rates (the same reference rates banks use between themselves) for more than 160 currencies, from US dollars and euros to Pakistani and Indian rupees, UAE dirhams and Saudi riyals.</p>\n<p>Remember that the rate you actually get at a bank, money changer or remittance service will be slightly lower — every service keeps a small margin. Use this converter to know the fair rate before you exchange, send or receive money, so nobody can short-change you. This tool needs an internet connection to fetch the latest rates; the amount you type is never stored.</p>\n</section>\n<section class=\"block\">\n<h2>Currency Converter FAQs</h2>\n<div class=\"faq\"><h3>How often are the rates updated?</h3><p>The rates come from a live exchange-rate service and are refreshed about once a day. The date of the rates being used is shown under the result.</p></div>\n<div class=\"faq\"><h3>Why is the bank's rate different?</h3><p>Banks and money changers add a small margin (spread) to the mid-market rate. This converter shows the mid-market reference rate, so you can judge how fair an offered rate is.</p></div>\n<div class=\"faq\"><h3>Which currencies are supported?</h3><p>More than 160 world currencies, including USD, PKR, INR, EUR, GBP, AED, SAR, QAR, KWD, TRY, CNY, JPY, AUD and CAD.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/profit-calculator/\">Profit Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/weather-converter/\">Weather Converter</a>\n</div></section>\n</div>";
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
        <title>Currency Converter — Live Exchange Rates | ToolKaro</title>
        <meta name="description" content={"Free currency converter with live exchange rates for 160+ world currencies — USD, PKR, EUR, GBP, INR, AED and more. Convert any amount instantly."} />
        <meta name="keywords" content={"currency converter, exchange rate, usd to pkr, dollar rate today, money converter, forex converter, currency converter online, free currency converter online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/currency-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Currency Converter — Live Exchange Rates"} />
        <meta property="og:description" content={"Free currency converter with live exchange rates for 160+ world currencies — USD, PKR, EUR, GBP, INR, AED and more. Convert any amount instantly."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/currency-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Currency Converter — Live Exchange Rates"} />
        <meta name="twitter:description" content={"Free currency converter with live exchange rates for 160+ world currencies — USD, PKR, EUR, GBP, INR, AED and more. Convert any amount instantly."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Currency Converter\", \"url\": \"https://gettoolskaro.com/tools/currency-converter/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How often are the rates updated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The rates come from a live exchange-rate service and are refreshed about once a day. The date of the rates being used is shown under the result.\"}}, {\"@type\": \"Question\", \"name\": \"Why is the bank's rate different?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Banks and money changers add a small margin (spread) to the mid-market rate. This converter shows the mid-market reference rate, so you can judge how fair an offered rate is.\"}}, {\"@type\": \"Question\", \"name\": \"Which currencies are supported?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"More than 160 world currencies, including USD, PKR, INR, EUR, GBP, AED, SAR, QAR, KWD, TRY, CNY, JPY, AUD and CAD.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Currency Converter\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter the amount you want to convert.\"}, {\"@type\": \"HowToStep\", \"text\": \"Choose the currency you have and the currency you want.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Convert” to see the result with today's live rate.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Currency Converter\",\"item\":\"https://gettoolskaro.com/tools/currency-converter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
