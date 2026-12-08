import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Profit Calculator</div>\n<h1 class=\"page\">Profit Calculator — Profit, Margin & Markup</h1>\n<p class=\"lede\">Work out the profit on anything you sell — total profit, profit margin, markup and break-even — from your cost and selling prices. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-calculate-profit-margin/\">how to Calculate Profit Margin</a>.</p>\n<div class=\"toolbox\">\n<label for=\"pf-cost\">Cost price per unit (what one item costs you)</label>\n<input type=\"number\" id=\"pf-cost\" value=\"500\" min=\"0\" step=\"any\">\n<label for=\"pf-price\">Selling price per unit</label>\n<input type=\"number\" id=\"pf-price\" value=\"750\" min=\"0\" step=\"any\">\n<label for=\"pf-qty\">Quantity sold</label>\n<input type=\"number\" id=\"pf-qty\" value=\"100\" min=\"0\" step=\"any\">\n<label for=\"pf-extra\">Other expenses (rent, delivery, packing — total)</label>\n<input type=\"number\" id=\"pf-extra\" value=\"5000\" min=\"0\" step=\"any\">\n<button class=\"btn\" id=\"pf-btn\" type=\"button\">Calculate profit</button>\n<div class=\"result\" id=\"pf-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Profit Calculator</h2>\n<ol>\n<li>Enter what one unit costs you and what you sell it for.</li>\n<li>Add how many units you sold and any extra business expenses.</li>\n<li>Click “Calculate profit” for your profit, margin, markup and break-even point.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Profit, Margin and Markup — Without the Confusion</h2>\n<p>Three numbers describe every sale. <b>Profit</b> is simply what is left: selling price minus all costs. <b>Margin</b> is profit as a percentage of the selling price — the share of every rupee of sales you keep. <b>Markup</b> is profit as a percentage of the cost price — how much you added on top of cost. Margin and markup are often confused; the same sale can be a 33% margin and a 50% markup, and both are correct.</p>\n<p>The calculator also shows your <b>break-even units</b>: how many units you must sell just to cover your extra expenses like rent and delivery, before you earn a single rupee of profit. Shopkeepers, online sellers and freelancers use these numbers to set prices that actually make money. Running a shop's daily money? Pair this with the <a href=\"/tools/expenditure-calculator/\">Expenditure Calculator</a> for expenses and the <a href=\"/tools/house-budget/\">House Budget Maker</a> at home.</p>\n</section>\n<section class=\"block\">\n<h2>Profit Calculator FAQs</h2>\n<div class=\"faq\"><h3>What is the difference between margin and markup?</h3><p>Margin = profit ÷ selling price. Markup = profit ÷ cost price. Because the selling price is bigger than the cost, the margin percentage is always smaller than the markup for the same sale.</p></div>\n<div class=\"faq\"><h3>What does break-even mean?</h3><p>The number of units you must sell so that the profit per unit covers your fixed extra expenses. Below it you lose money overall; above it you are in profit.</p></div>\n<div class=\"faq\"><h3>The result shows a loss — what should I check?</h3><p>Either the selling price is too low, the cost too high, or extra expenses are eating the per-unit profit. Try raising the price slightly or increasing quantity to spread the fixed expenses.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/expenditure-calculator/\">Expenditure Calculator</a><a href=\"/tools/house-budget/\">House Budget Maker</a><a href=\"/tools/currency-converter/\">Currency Converter</a>\n</div></section>\n</div>";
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
        <title>Profit Calculator — Profit, Margin & Markup | ToolKaro</title>
        <meta name="description" content={"Free profit calculator: enter cost price, selling price, quantity and extra expenses to get total profit, profit margin, markup and break-even units instantly."} />
        <meta name="keywords" content={"profit calculator, profit margin calculator, markup calculator, business profit, munafa calculator, break even calculator, profit calculator online, free profit calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/profit-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Profit Calculator — Profit, Margin & Markup"} />
        <meta property="og:description" content={"Free profit calculator: enter cost price, selling price, quantity and extra expenses to get total profit, profit margin, markup and break-even units instantly."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/profit-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Profit Calculator — Profit, Margin & Markup"} />
        <meta name="twitter:description" content={"Free profit calculator: enter cost price, selling price, quantity and extra expenses to get total profit, profit margin, markup and break-even units instantly."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Profit Calculator\", \"url\": \"https://gettoolskaro.com/tools/profit-calculator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is the difference between margin and markup?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Margin = profit \\u00f7 selling price. Markup = profit \\u00f7 cost price. Because the selling price is bigger than the cost, the margin percentage is always smaller than the markup for the same sale.\"}}, {\"@type\": \"Question\", \"name\": \"What does break-even mean?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The number of units you must sell so that the profit per unit covers your fixed extra expenses. Below it you lose money overall; above it you are in profit.\"}}, {\"@type\": \"Question\", \"name\": \"The result shows a loss \\u2014 what should I check?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Either the selling price is too low, the cost too high, or extra expenses are eating the per-unit profit. Try raising the price slightly or increasing quantity to spread the fixed expenses.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Profit Calculator\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter what one unit costs you and what you sell it for.\"}, {\"@type\": \"HowToStep\", \"text\": \"Add how many units you sold and any extra business expenses.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Calculate profit” for your profit, margin, markup and break-even point.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Profit Calculator\",\"item\":\"https://gettoolskaro.com/tools/profit-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
