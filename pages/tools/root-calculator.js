import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Root Calculator</div>\n<h1 class=\"page\">Root Calculator</h1>\n<p class=\"lede\">Square roots, cube roots and any nth root, with a built-in check.</p>\n<div class=\"toolbox calc-layout\"><div class=\"calc-inputs\">\n<label for=\"rt-num\">Number</label>\n<input type=\"number\" id=\"rt-num\" step=\"any\" placeholder=\"e.g. 144\">\n<label for=\"rt-deg\">Root degree (2 = square root, 3 = cube root)</label>\n<input type=\"number\" id=\"rt-deg\" value=\"2\" min=\"1\" step=\"1\">\n<button class=\"btn\" id=\"rt-go\" type=\"button\">Calculate root</button>\n\n<button type=\"button\" class=\"btn calc-clear\">Clear</button><button type=\"button\" class=\"btn ghost tk-reset\">Reset</button></div><div class=\"calc-results\"><div class=\"calc-results-head\">Results</div><p class=\"calc-placeholder\">Enter your values and press Calculate. Your result will appear here.</p><div class=\"result\" id=\"rt-out\"></div><div class=\"calc-bar\"><div class=\"calc-bar-fill\"></div></div></div><section class=\"block calc-related\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/log-calculator/\">Log Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a>\n</div></section></div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Enter the number you want the root of.</li>\n<li>Set the degree — 2 for a square root, 3 for a cube root, or any other whole number.</li>\n<li>Read the root, plus the check that raises it back to the original number.</li>\n</ol>\n<p><a href=\"/blog/how-to-calculate-square-root-online/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Roots are the reverse of powers: the square root of 144 is 12 because 12 × 12 = 144. Root calculations appear in geometry (the Pythagorean theorem), science, finance and engineering. And this calculator handles any degree — including cube roots of negative numbers.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What is the square root of 144?</h3><p>The square root of 144 is 12, because 12 squared (12 × 12) equals 144. Enter 144 with degree 2 above to see it.</p></div>\n<div class=\"faq\"><h3>Can I find the cube root of a negative number?</h3><p>Yes. Odd roots (cube root, 5th root…) of negative numbers are real — the cube root of −27 is −3. Even roots of negative numbers are not real numbers, and the calculator will say so.</p></div>\n<div class=\"faq\"><h3>What does nth root mean?</h3><p>The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.</p></div>\n</details>\n<div class=\"share\"></div>\n\n\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Square Root Calculator — Square, Cube Roots | GetToolKaro</title>
        <meta name="description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta name="keywords" content={"root calculator, square root calculator, cube root calculator, nth root, sqrt calculator, root calculator online, free root calculator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Square Root Calculator — Square, Cube Roots"} />
        <meta property="og:description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Square Root Calculator — Square, Cube Roots — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Square Root Calculator — Square, Cube Roots"} />
        <meta name="twitter:description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Root Calculator\",\"url\":\"https://gettoolskaro.com/tools/root-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is the square root of 144?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The square root of 144 is 12, because 12 squared (12 \\u00d7 12) equals 144. Enter 144 with degree 2 above to see it.\"}}, {\"@type\": \"Question\", \"name\": \"Can I find the cube root of a negative number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Odd roots (cube root, 5th root\\u2026) of negative numbers are real \\u2014 the cube root of \\u221227 is \\u22123. Even roots of negative numbers are not real numbers, and the calculator will say so.\"}}, {\"@type\": \"Question\", \"name\": \"What does nth root mean?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Root Calculator\",\"item\":\"https://gettoolskaro.com/tools/root-calculator/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Square Root Calculator \\u2014 Square, Cube Roots | GetToolKaro\", \"url\": \"https://gettoolskaro.com/tools/root-calculator/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
