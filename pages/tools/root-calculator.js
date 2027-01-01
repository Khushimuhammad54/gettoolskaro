import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Root Calculator</div>\n<h1 class=\"page\">Root Calculator Online — Square and Cube Root</h1>\n<p class=\"lede\">This free root calculator online finds square roots, cube roots and any nth root instantly, with a built-in check.</p>\n<div class=\"toolbox\">\n<label for=\"rt-num\">Number</label>\n<input type=\"number\" id=\"rt-num\" step=\"any\" placeholder=\"e.g. 144\">\n<label for=\"rt-deg\">Root degree (2 = square root, 3 = cube root)</label>\n<input type=\"number\" id=\"rt-deg\" value=\"2\" min=\"1\" step=\"1\">\n<button class=\"btn\" id=\"rt-go\" type=\"button\">Calculate root</button>\n<div class=\"result\" id=\"rt-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Enter the number you want the root of.</li>\n<li>Set the degree — 2 for a square root, 3 for a cube root, or any other whole number.</li>\n<li>Read the root, plus the check that raises it back to the original number.</li>\n</ol>\n<p><a href=\"/blog/how-to-calculate-square-root-online/\">Read the guide: how to calculate square root online</a></p></details>\n<details class=\"guide-panel\"><summary>About This Tool</summary>\n<p>Roots are the reverse of powers: the square root of 144 is 12 because 12 × 12 = 144. Root calculations appear in geometry (the Pythagorean theorem), science, finance and engineering, and this calculator handles any degree — including cube roots of negative numbers.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What is the square root of 144?</h3><p>The square root of 144 is 12, because 12 squared (12 × 12) equals 144. Enter 144 with degree 2 above to see it.</p></div>\n<div class=\"faq\"><h3>Can I find the cube root of a negative number?</h3><p>Yes. Odd roots (cube root, 5th root…) of negative numbers are real — the cube root of −27 is −3. Even roots of negative numbers are not real numbers, and the calculator will say so.</p></div>\n<div class=\"faq\"><h3>What does nth root mean?</h3><p>The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Root Calculator: Steps and Examples</h2><p>Type the number, choose the degree, and read the result. Degree 2 is the square root. Degree 3 is the cube root. Any other degree works the same way.</p><p>Examples: the square root of 144 is 12. The cube root of 27 is 3. Limit: an even root of a negative number has no real answer, so the tool cannot return one. Check big results by raising the answer back to the degree.</p></section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/log-calculator/\">Log Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a>\n</div></section>\n<h2>Why Use This Square Root Calculator Online Free</h2><p>This square root calculator works in your browser with no sign-up and no install. It is free on phone and computer, and your files and text stay on your device while you work. GetToolsKaro has 114 free tools for PDF, images, calculators, converters and text.</p></div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Root Calculator Free – Square &amp; Cube Root | GetToolsKaro</title>
        <meta name="description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown. No sign-up needed."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Square Root Calculator — Square, Cube Roots"} />
        <meta property="og:description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/root-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=root-calculator"} />
        <meta property="og:image:alt" content={"Square Root Calculator — Square, Cube Roots — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Square Root Calculator — Square, Cube Roots"} />
        <meta name="twitter:description" content={"Free square root calculator: find square roots, cube roots and any nth root of a number instantly, with the checking power shown."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=root-calculator"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\", \"dateModified\": \"2027-01-01\",\"name\":\"Root Calculator\",\"url\":\"https://gettoolskaro.com/tools/root-calculator/\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"What is the square root of 144?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The square root of 144 is 12, because 12 squared (12 \\u00d7 12) equals 144. Enter 144 with degree 2 above to see it.\"}}, {\"@type\": \"Question\", \"name\": \"Can I find the cube root of a negative number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Odd roots (cube root, 5th root\\u2026) of negative numbers are real \\u2014 the cube root of \\u221227 is \\u22123. Even roots of negative numbers are not real numbers, and the calculator will say so.\"}}, {\"@type\": \"Question\", \"name\": \"What does nth root mean?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The nth root of a number is the value that, multiplied by itself n times, gives the original number. Degree 2 is the square root, degree 3 is the cube root.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Root Calculator\",\"item\":\"https://gettoolskaro.com/tools/root-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
