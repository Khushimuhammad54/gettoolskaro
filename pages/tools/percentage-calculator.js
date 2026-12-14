import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Percentage Calculator</div>\n<h1 class=\"page\">Percentage Calculator</h1>\n<p class=\"lede\">Three percentage calculations in one tool: percentage of a number, one number as a percent of another, and percentage increase or decrease. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-calculate-percentage/\">how to Calculate Percentage in Seconds</a>.</p>\n<p><b>Quick answer:</b> Percentage Calculator — Calculate Percentages — Free percentage calculator. Find what is X% of a number, what percent one number is of another, and percentage increase or decrease. Instant. GetToolKaro is a free online tools website founded by <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>; this tool runs in your browser on phone and computer, with no sign-up.</p>\n<p>For the next step, try the free <a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a> or the <a href=\"/tools/bmi-calculator/\">BMI Calculator</a>, and read our guide <a href=\"/blog/how-to-calculate-percentage/\">How to Calculate Percentage in Seconds</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"pct-mode\">Calculation type</label>\n<select id=\"pct-mode\">\n<option value=\"of\">What is X% of Y?</option>\n<option value=\"iswhat\">X is what percent of Y?</option>\n<option value=\"change\">Percentage change from X to Y</option>\n</select>\n<div class=\"row\">\n<div><label for=\"pct-a\">X (first number)</label><input type=\"number\" id=\"pct-a\" placeholder=\"e.g. 20\" step=\"any\"></div>\n<div><label for=\"pct-b\">Y (second number)</label><input type=\"number\" id=\"pct-b\" placeholder=\"e.g. 250\" step=\"any\"></div>\n</div>\n<button class=\"btn\" id=\"pct-btn\" type=\"button\">Calculate</button>\n<div class=\"result\" id=\"pct-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Percentage Calculator</h2>\n<ol>\n<li>Choose the type of calculation from the dropdown.</li>\n<li>Enter the two numbers.</li>\n<li>Click “Calculate” to see the answer instantly.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Percentages in Everyday Life</h2>\n<p>Percentages show up everywhere: exam marks (45 out of 60 is 75%), shop discounts (20% off 250 is 50 saved), salary raises, tax, tips and profit margins. The three formulas behind almost every percentage question are simple. Percentage of a number: multiply and divide by 100. One number as a percent of another: divide, then multiply by 100. Percentage change: (new − old) ÷ old × 100.</p>\n<p>This calculator applies the right formula for you, so you never mix them up. Working out a loan instead? The <a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a> shows monthly payments and total interest. Need exam marks as a percentage for an application? Pair this with the <a href=\"/tools/age-calculator/\">Age Calculator</a> for the age fields on the same form.</p>\n</section>\n<section class=\"block\">\n<h2>Percentage Calculator FAQs</h2>\n<div class=\"faq\"><h3>How do I calculate a percentage of a number?</h3><p>Multiply the number by the percentage and divide by 100. Example: 20% of 250 = 250 × 20 ÷ 100 = 50.</p></div>\n<div class=\"faq\"><h3>How do I calculate percentage increase?</h3><p>Subtract the old value from the new value, divide by the old value and multiply by 100. Example: from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase.</p></div>\n<div class=\"faq\"><h3>How do I find what percent one number is of another?</h3><p>Divide the first number by the second and multiply by 100. Example: 45 out of 60 = 45 ÷ 60 × 100 = 75%.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 90 free online tools and 105 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None — processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 90 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/word-counter/\">Word Counter</a>\n</div></section>\n</div>";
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
        <title>Percentage Calculator — Calculate Percentages | GetToolKaro</title>
        <meta name="description" content={"Free percentage calculator. Find what is X% of a number, what percent one number is of another, and percentage increase or decrease. Instant."} />
        <meta name="keywords" content={"percentage calculator, percent calculator, percentage increase calculator, what is x percent of, percentage change, calculate percentage, percentage calculator online, free percentage calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/percentage-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Percentage Calculator — Fast & Free"} />
        <meta property="og:description" content={"Calculate percentages, percentage of a number and percentage change in seconds."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/percentage-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Percentage Calculator — Calculate Percentages — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Percentage Calculator — Fast & Free"} />
        <meta name="twitter:description" content={"Calculate percentages, percentage of a number and percentage change in seconds."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Percentage Calculator\",\"url\":\"https://gettoolskaro.com/tools/percentage-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"How do I calculate a percentage of a number?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Multiply the number by the percentage and divide by 100. Example: 20% of 250 = 250 × 20 ÷ 100 = 50.\"}},\n{\"@type\":\"Question\",\"name\":\"How do I calculate percentage increase?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Subtract the old value from the new value, divide by the old value and multiply by 100. Example: from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase.\"}},\n{\"@type\":\"Question\",\"name\":\"How do I find what percent one number is of another?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Divide the first number by the second and multiply by 100. Example: 45 out of 60 = 45 ÷ 60 × 100 = 75%.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Percentage Calculator\",\"item\":\"https://gettoolskaro.com/tools/percentage-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
