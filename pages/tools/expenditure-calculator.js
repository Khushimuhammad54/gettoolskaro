import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Expenditure Calculator</div>\n<h1 class=\"page\">Expenditure Calculator</h1>\n<p class=\"lede\">Add up daily expenses item by item, with totals by category.</p>\n<div class=\"toolbox\">\n<label for=\"exp-name\">What did you spend on?</label>\n<input type=\"text\" id=\"exp-name\" placeholder=\"e.g. Groceries at the market\">\n<label for=\"exp-amt\">Amount (Rs)</label>\n<input type=\"number\" id=\"exp-amt\" min=\"0\" step=\"any\" placeholder=\"e.g. 1500\">\n<label for=\"exp-cat\">Category</label>\n<select id=\"exp-cat\">\n<option>Food</option><option>Transport</option><option>Bills</option><option>Shopping</option>\n<option>Health</option><option>Education</option><option>Fun</option><option>Other</option>\n</select>\n<button class=\"btn\" id=\"exp-add\" type=\"button\">Add expense</button>\n<div class=\"result\" id=\"exp-out\"></div>\n<div id=\"exp-list\" style=\"margin-top:12px\"></div>\n<button class=\"btn\" id=\"exp-clear\" type=\"button\" style=\"background:#b91c1c;margin-top:10px\">Clear all expenses</button>\n<p style=\"color:var(--mut);font-size:0.8438rem;margin-top:10px\">Your expense list is stored only in this browser on this device — nobody else can see it.</p>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Type what you spent on and the amount, and pick a category.</li>\n<li>Click “Add expense” — repeat for every item.</li>\n<li>See your running total, category totals and average, and remove items or clear the list any time.</li>\n</ol>\n<p><a href=\"/blog/how-to-track-monthly-expenditure/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Why Tracking Small Expenses Works</summary>\n<p>Most money does not disappear in one big purchase. It leaks away in dozens of small ones: a rickshaw here, a snack there, a top-up, a delivery fee. An expenditure calculator makes the leaks visible. Add each expense as you make it, and by the end of the week the category totals tell you exactly where the money went.</p>\n<p>Use it for a single day, a shopping trip, an event like a wedding or a trip, or as your daily money diary. Then set next month's limits with the <a href=\"/tools/house-budget/\">House Budget Maker</a>: plan first, track second, adjust third — that loop is the whole secret of personal budgeting.</p>\n</details>\n<details class=\"guide-panel\"><summary>Example: One Month of Daily Expenses</summary>\n<p>Say you spend 300 a day on food and travel. That is about 9,000 in a 30-day month. Small daily costs add up fast.</p>\n<p>Add each expense above with its category. The calculator shows your total and your average per day. Then you can see which category takes the most. That is the first place to save.</p>\n<h2>Expenditure Calculator FAQs</h2>\n<div class=\"faq\"><h3>Is my expense list saved?</h3><p>Yes — in your own browser's local storage on this device. So it is still here when you come back. It is never sent to a server, and clearing the list deletes it completely.</p></div>\n<div class=\"faq\"><h3>Can I remove a single expense?</h3><p>Yes. Every item in the list has a remove button, and the totals update instantly.</p></div>\n<div class=\"faq\"><h3>What is the difference between this and the House Budget Maker?</h3><p>The Budget Maker is a plan you set before the month. This calculator records what you actually spend, item by item, as it happens.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/house-budget/\">House Budget Maker</a><a href=\"/tools/profit-calculator/\">Profit Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a>\n</div></section>\n</div>";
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
        <title>Expenditure Calculator Free Online | GetToolKaro</title>
        <meta name="description" content={"Expenditure calculator free online: add daily expenses, see category totals and average spend, and find where your money goes. Private, no sign-up."} />
        <meta name="keywords" content={"expenditure calculator, expense calculator, daily expense tracker, kharcha calculator, spending tracker, expense total, expenditure calculator online, free expenditure calculator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/expenditure-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Expenditure Calculator Free Online"} />
        <meta property="og:description" content={"Expenditure calculator free online: add daily expenses, see category totals and average spend, and find where your money goes. Private, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/expenditure-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Expenditure Calculator — Track Daily Expenses — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Expenditure Calculator — Track Daily Expenses"} />
        <meta name="twitter:description" content={"Expenditure calculator free online: add daily expenses, see category totals and average spend, and find where your money goes. Private, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Expenditure Calculator\", \"url\": \"https://gettoolskaro.com/tools/expenditure-calculator/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is my expense list saved?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 in your own browser's local storage on this device, so it is still here when you come back. It is never sent to a server, and clearing the list deletes it completely.\"}}, {\"@type\": \"Question\", \"name\": \"Can I remove a single expense?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Every item in the list has a remove button, and the totals update instantly.\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between this and the House Budget Maker?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The Budget Maker is a plan you set before the month; this calculator records what you actually spend, item by item, as it happens.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Expenditure Calculator\",\"item\":\"https://gettoolskaro.com/tools/expenditure-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
