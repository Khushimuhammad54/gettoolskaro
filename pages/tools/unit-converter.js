import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Unit Converter</div>\n<h1 class=\"page\">Unit Converter — Length, Weight & Temperature</h1>\n<p class=\"lede\">Convert between metric and imperial units: length, weight, area and temperature. Accurate conversion factors, instant results. For the full method, read our guide: <a href=\"/blog/unit-converter-guide/\">Unit Converter Guide: Length, Weight & More</a>.</p>\n<div class=\"toolbox\">\n<label for=\"uc-cat\">Category</label>\n<select id=\"uc-cat\">\n<option value=\"length\">Length</option>\n<option value=\"weight\">Weight</option>\n<option value=\"area\">Area</option>\n<option value=\"temp\">Temperature</option>\n</select>\n<label for=\"uc-val\">Value to convert</label>\n<input type=\"number\" id=\"uc-val\" placeholder=\"e.g. 70\" step=\"any\">\n<div class=\"row\" id=\"uc-main-row\">\n<div><label for=\"uc-from\">From</label><select id=\"uc-from\"></select></div>\n<div><label for=\"uc-to\">To</label><select id=\"uc-to\"></select></div>\n</div>\n<div class=\"row\" id=\"uc-temp-row\" style=\"display:none\">\n<div><label for=\"uc-tfrom\">From</label><select id=\"uc-tfrom\"><option>Celsius</option><option>Fahrenheit</option><option>Kelvin</option></select></div>\n<div><label for=\"uc-tto\">To</label><select id=\"uc-tto\"><option>Fahrenheit</option><option>Celsius</option><option>Kelvin</option></select></div>\n</div>\n<button class=\"btn\" id=\"uc-btn\" type=\"button\">Convert</button>\n<div class=\"result\" id=\"uc-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Unit Converter</h2>\n<ol>\n<li>Pick a category: length, weight, area or temperature.</li>\n<li>Enter the value and choose the “from” and “to” units.</li>\n<li>Click “Convert” for the exact result.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Common Conversions</h2>\n<p>Some conversions come up again and again. Weight: 1 kilogram = 2.20462 pounds, and 1 pound = 16 ounces. Length: 1 metre = 3.28084 feet, 1 mile = 1.609 kilometres, and 1 inch = 2.54 centimetres exactly. Area: 1 acre = 43,560 square feet — useful for land and property measurements. Temperature: water freezes at 0°C / 32°F and boils at 100°C / 212°F.</p>\n<p>Whether you are converting your weight for the <a href=\"/tools/bmi-calculator/\">BMI Calculator</a>, checking a recipe, measuring land, or converting a weather forecast, this tool uses the standard international conversion factors so the numbers match what professionals use.</p>\n</section>\n<section class=\"block\">\n<h2>Unit Converter FAQs</h2>\n<div class=\"faq\"><h3>How do I convert kilograms to pounds?</h3><p>Multiply kilograms by 2.20462. Example: 70 kg × 2.20462 = 154.3 lb. Or simply use the Weight section of this converter.</p></div>\n<div class=\"faq\"><h3>How do I convert Celsius to Fahrenheit?</h3><p>Multiply the Celsius temperature by 9/5 and add 32. Example: 30°C × 9/5 + 32 = 86°F.</p></div>\n<div class=\"faq\"><h3>How many square feet are in an acre?</h3><p>One acre equals 43,560 square feet (about 4,046.86 square metres).</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a>\n</div></section>\n</div>";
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
        <title>Unit Converter — Length, Weight & Temperature | ToolKaro</title>
        <meta name="description" content={"Free unit converter: length, weight, area, temperature, volume, speed, time and data — metres to feet, kg to pounds, litres to gallons and more, instantly."} />
        <meta name="keywords" content={"unit converter, kg to lbs, metres to feet, celsius to fahrenheit, acres to square feet, length converter, weight converter, temperature converter, unit converter online, free unit converter online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/unit-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Unit Converter — Length, Weight, Area & Temperature"} />
        <meta property="og:description" content={"Convert between metric and imperial units instantly — free and accurate."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/unit-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Unit Converter — Length, Weight, Area & Temperature"} />
        <meta name="twitter:description" content={"Convert between metric and imperial units instantly — free and accurate."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Unit Converter\",\"url\":\"https://gettoolskaro.com/tools/unit-converter/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"How do I convert kilograms to pounds?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Multiply kilograms by 2.20462. Example: 70 kg × 2.20462 = 154.3 lb. Or simply use the Weight section of this converter.\"}},\n{\"@type\":\"Question\",\"name\":\"How do I convert Celsius to Fahrenheit?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Multiply the Celsius temperature by 9/5 and add 32. Example: 30°C × 9/5 + 32 = 86°F.\"}},\n{\"@type\":\"Question\",\"name\":\"How many square feet are in an acre?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"One acre equals 43,560 square feet (about 4,046.86 square metres).\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Unit Converter\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Pick a category: length, weight, area or temperature.\"}, {\"@type\": \"HowToStep\", \"text\": \"Enter the value and choose the “from” and “to” units.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Convert” for the exact result.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Unit Converter\",\"item\":\"https://gettoolskaro.com/tools/unit-converter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
