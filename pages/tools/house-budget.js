import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › House Budget Maker</div>\n<h1 class=\"page\">House Budget Maker — Monthly Household Budget</h1>\n<p class=\"lede\">Plan your monthly household budget: set your income and spending for each part of home life, and see your balance and savings at a glance. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-plan-your-house-budget/\">how to Plan Your House Budget</a>.</p>\n<div class=\"toolbox\">\n<label for=\"hb-income\">Monthly income (Rs)</label>\n<input type=\"number\" id=\"hb-income\" value=\"100000\" min=\"0\" step=\"any\">\n<label for=\"hb-rent\">Rent / home loan (Rs)</label>\n<input type=\"number\" id=\"hb-rent\" value=\"25000\" min=\"0\" step=\"any\">\n<label for=\"hb-groc\">Groceries & kitchen (Rs)</label>\n<input type=\"number\" id=\"hb-groc\" value=\"30000\" min=\"0\" step=\"any\">\n<label for=\"hb-util\">Bills — electricity, gas, water, internet, mobile (Rs)</label>\n<input type=\"number\" id=\"hb-util\" value=\"12000\" min=\"0\" step=\"any\">\n<label for=\"hb-trans\">Transport & fuel (Rs)</label>\n<input type=\"number\" id=\"hb-trans\" value=\"8000\" min=\"0\" step=\"any\">\n<label for=\"hb-edu\">Education (Rs)</label>\n<input type=\"number\" id=\"hb-edu\" value=\"6000\" min=\"0\" step=\"any\">\n<label for=\"hb-health\">Health (Rs)</label>\n<input type=\"number\" id=\"hb-health\" value=\"3000\" min=\"0\" step=\"any\">\n<label for=\"hb-fun\">Eating out & entertainment (Rs)</label>\n<input type=\"number\" id=\"hb-fun\" value=\"4000\" min=\"0\" step=\"any\">\n<label for=\"hb-other\">Other expenses (Rs)</label>\n<input type=\"number\" id=\"hb-other\" value=\"2000\" min=\"0\" step=\"any\">\n<label for=\"hb-save\">Savings goal (Rs)</label>\n<input type=\"number\" id=\"hb-save\" value=\"10000\" min=\"0\" step=\"any\">\n<button class=\"btn\" id=\"hb-btn\" type=\"button\">Make my budget</button>\n<div class=\"result\" id=\"hb-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the House Budget Maker</h2>\n<ol>\n<li>Enter your total monthly income.</li>\n<li>Fill in what you spend (or plan to spend) on each part of home life, plus a savings goal.</li>\n<li>Click “Make my budget” to see your balance and a category-by-category breakdown.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>The 50/30/20 Rule of Thumb</h2>\n<p>A simple way to judge a household budget is the 50/30/20 rule: about 50% of income for needs (rent, groceries, bills, transport), 30% for wants (eating out, entertainment, shopping) and 20% for savings and debt payments. Few families match it exactly — rent alone can break it in a big city — but it shows at a glance whether spending is balanced.</p>\n<p>This maker totals your plan, shows what is left after expenses and after your savings goal, and draws each category's share of your income so the biggest leaks are easy to spot. When the month actually starts, log what you really spend in the <a href=\"/tools/expenditure-calculator/\">Expenditure Calculator</a> and compare it with this plan — that one habit is most of successful budgeting.</p>\n</section>\n<section class=\"block\">\n<h2>House Budget Maker FAQs</h2>\n<div class=\"faq\"><h3>What if my expenses are more than my income?</h3><p>The maker shows the shortfall in red. Look at the biggest categories first — usually rent, groceries and transport — and trim wants before needs. Even a small monthly saving goal, kept consistently, beats a large one that collapses.</p></div>\n<div class=\"faq\"><h3>How much should a family save each month?</h3><p>A common target is 10–20% of income. If that is impossible right now, start with any fixed amount and raise it as income grows.</p></div>\n<div class=\"faq\"><h3>Is my budget data saved anywhere?</h3><p>No. The calculation happens in your browser and nothing is sent to a server.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/expenditure-calculator/\">Expenditure Calculator</a><a href=\"/tools/profit-calculator/\">Profit Calculator</a><a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a>\n</div></section>\n</div>";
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
        <title>House Budget Maker — Monthly Household Budget | ToolKaro</title>
        <meta name="description" content={"Free house budget maker: enter monthly income and expenses — rent, groceries, bills, transport — to see your balance, savings and where the money goes."} />
        <meta name="keywords" content={"house budget, monthly budget planner, household budget, ghar ka budget, budget maker, family budget calculator, house budget maker online, free house budget maker online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/house-budget/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"House Budget Maker — Monthly Household Budget"} />
        <meta property="og:description" content={"Free house budget maker: enter your monthly income and household expenses — rent, groceries, bills, transport — to see your balance, savings and where the money goes."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/house-budget/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"House Budget Maker — Monthly Household Budget"} />
        <meta name="twitter:description" content={"Free house budget maker: enter your monthly income and household expenses — rent, groceries, bills, transport — to see your balance, savings and where the money goes."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"House Budget Maker\", \"url\": \"https://gettoolskaro.com/tools/house-budget/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What if my expenses are more than my income?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The maker shows the shortfall in red. Look at the biggest categories first \\u2014 usually rent, groceries and transport \\u2014 and trim wants before needs. Even a small monthly saving goal, kept consistently, beats a large one that collapses.\"}}, {\"@type\": \"Question\", \"name\": \"How much should a family save each month?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A common target is 10\\u201320% of income. If that is impossible right now, start with any fixed amount and raise it as income grows.\"}}, {\"@type\": \"Question\", \"name\": \"Is my budget data saved anywhere?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The calculation happens in your browser and nothing is sent to a server.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the House Budget Maker\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter your total monthly income.\"}, {\"@type\": \"HowToStep\", \"text\": \"Fill in what you spend (or plan to spend) on each part of home life, plus a savings goal.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Make my budget” to see your balance and a category-by-category breakdown.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"House Budget Maker\",\"item\":\"https://gettoolskaro.com/tools/house-budget/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
