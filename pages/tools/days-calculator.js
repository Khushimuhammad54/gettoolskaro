import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Days Calculator</div>\n<h1 class=\"page\">Days Calculator</h1>\n<p class=\"lede\">Count the number of days between two dates — for deadlines, projects, visas and events.</p>\n<div class=\"toolbox\">\n<div class=\"row\">\n<div><label for=\"days-a\">Start date</label><input type=\"date\" id=\"days-a\"></div>\n<div><label for=\"days-b\">End date</label><input type=\"date\" id=\"days-b\"></div>\n</div>\n<button class=\"btn\" id=\"days-btn\" type=\"button\">Calculate days</button>\n<div class=\"result\" id=\"days-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Select the start date.</li>\n<li>Select the end date.</li>\n<li>Click “Calculate days” to see the difference in days, weeks, months and years.</li>\n</ol>\n<p><a href=\"/blog/how-to-calculate-days-between-two-dates/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>When Do You Need to Count Days?</summary>\n<p>More often than you might think: visa validity windows, project deadlines, notice periods at work, subscription and warranty expiries, pregnancy due-date planning, and countdowns to weddings and exams. Counting manually across months of different lengths — and remembering leap years — is exactly where mistakes creep in.</p>\n<p>This calculator handles month lengths and leap years automatically. For age-related questions, the <a href=\"/tools/age-calculator/\">Age Calculator</a> counts from a birth date to today; for loan planning, pair dates with the <a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a> to match payments to your timeline.</p>\n</details>\n<details class=\"guide-panel\"><summary>Days Between Two Dates, Explained Simply</summary>\n<p>Pick a start date and an end date above. You get the exact count in days, weeks, months and years. Monday to the next Monday is 7 days.</p>\n<p>Searching in Norwegian? <i>Antall dager mellom to datoer</i> means days between two dates. The count works the same in every country, leap years included.</p>\n<h2>Days Calculator FAQs</h2>\n<div class=\"faq\"><h3>How do I count the days between two dates?</h3><p>Pick the start date and the end date above and click Calculate. The tool subtracts the two dates and shows the difference in days, weeks, months and years.</p></div>\n<div class=\"faq\"><h3>Does the result include both the start and end day?</h3><p>The result is the standard difference between the two dates (end minus start). If you need to count both endpoints inclusively — for example for billing days — add 1 to the result.</p></div>\n<div class=\"faq\"><h3>Can I count days in the past?</h3><p>Yes. Enter any two dates, past or future. If the first date is later than the second, the tool still shows the size of the gap.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/age-calculator/\">Age Calculator</a><a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/unit-converter/\">Unit Converter</a>\n</div></section>\n</div>";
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
        <title>Days Between Two Dates Calculator | GetToolKaro</title>
        <meta name="description" content={"Days between two dates calculator free: count exact days, weeks, months and years between any two dates. Instant result, no sign-up needed."} />
        <meta name="keywords" content={"days calculator, days between dates, date calculator, how many days between, countdown calculator, date difference calculator, days calculator online, free days calculator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/days-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Days Calculator — Days Between Two Dates"} />
        <meta property="og:description" content={"Count days between any two dates and see the gap in weeks, months and years."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/days-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Days Calculator — Count Days Between Two Dates — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Days Calculator — Days Between Two Dates"} />
        <meta name="twitter:description" content={"Count days between any two dates and see the gap in weeks, months and years."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Days Calculator\",\"url\":\"https://gettoolskaro.com/tools/days-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"How do I count the days between two dates?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Pick the start date and the end date above and click Calculate. The tool subtracts the two dates and shows the difference in days, weeks, months and years.\"}},\n{\"@type\":\"Question\",\"name\":\"Does the result include both the start and end day?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"The result is the standard difference between the two dates (end minus start). If you need to count both endpoints inclusively — for example for billing days — add 1 to the result.\"}},\n{\"@type\":\"Question\",\"name\":\"Can I count days in the past?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Enter any two dates, past or future. If the first date is later than the second, the tool still shows the size of the gap.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Days Calculator\",\"item\":\"https://gettoolskaro.com/tools/days-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
