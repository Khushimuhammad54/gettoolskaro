import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Root Calculator</div>\n<h1 class=\"page\">Root Calculator — Square, Cube & Nth Root</h1>\n<p class=\"lede\">Find the square root, cube root or any nth root of a number — instantly, with the answer checked by raising it back to the power. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-calculate-square-root-online/\">how to Calculate Square Root Online</a>.</p>\n<div class=\"toolbox\">\n<label for=\"rt-num\">Number</label>\n<input type=\"number\" id=\"rt-num\" step=\"any\" placeholder=\"e.g. 144\">\n<label for=\"rt-deg\">Root degree (2 = square root, 3 = cube root)</label>\n<input type=\"number\" id=\"rt-deg\" value=\"2\" min=\"1\" step=\"1\">\n<button class=\"btn\" id=\"rt-go\" type=\"button\">Calculate root</button>\n<div class=\"result\" id=\"rt-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Root Calculator</h2>\n<ol>\n<li>Enter the number you want the root of.</li>\n<li>Set the degree — 2 for a square root, 3 for a cube root, or any other whole number.</li>\n<li>Read the root, plus the check that raises it back to the original number.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Roots are the reverse of powers: the square root of 144 is 12 because 12 × 12 = 144. Root calculations appear in geometry (the Pythagorean theorem), science, finance and engineering, and this calculator handles any degree — including cube roots of negative numbers.</p>\n</section>\n<section class=\"block\">\n<h2>Root Calculator FAQs</h2>\n<div class=\"faq\"><h3>What is the square root of 144?</h3><p>The square root of 144 is 12, because 12 squared (12 × 12) equals 144. Enter 144 with degree 2 above to see it.</p></div>\n<div class=\"faq\"><h3>Can I find the cube root of a negative number?</h3><p>Yes. Odd roots (cube root, 5th root…) of negative numbers are real — the cube root of −27 is −3. Even roots of negative numbers are not real numbers, and the calculator will say so.</p></div>\n<div class=\"faq\"><h3>What does nth root mean?</h3><p>The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/log-calculator/\">Log Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a>\n</div></section>\n</div>";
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
        <title>Root Calculator — Square, Cube & Nth Root | ToolKaro</title>
        <meta name="description" content={"Free online root calculator. Find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta name="keywords" content={"root calculator, square root calculator, cube root calculator, nth root, sqrt calculator, root calculator online, free root calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Root Calculator — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free online root calculator. Find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Root Calculator — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free online root calculator. Find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Root Calculator\",\"url\":\"https://gettoolskaro.com/tools/root-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is the square root of 144?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The square root of 144 is 12, because 12 squared (12 \\u00d7 12) equals 144. Enter 144 with degree 2 above to see it.\"}}, {\"@type\": \"Question\", \"name\": \"Can I find the cube root of a negative number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Odd roots (cube root, 5th root\\u2026) of negative numbers are real \\u2014 the cube root of \\u221227 is \\u22123. Even roots of negative numbers are not real numbers, and the calculator will say so.\"}}, {\"@type\": \"Question\", \"name\": \"What does nth root mean?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Root Calculator\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Enter the number you want the root of.\"}, {\"@type\": \"HowToStep\", \"text\": \"Set the degree — 2 for a square root, 3 for a cube root, or any other whole number.\"}, {\"@type\": \"HowToStep\", \"text\": \"Read the root, plus the check that raises it back to the original number.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Root Calculator\",\"item\":\"https://gettoolskaro.com/tools/root-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
