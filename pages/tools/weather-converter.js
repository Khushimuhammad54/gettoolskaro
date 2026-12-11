import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Weather Converter</div>\n<h1 class=\"page\">Weather Converter — Temperature, Wind & Pressure</h1>\n<p class=\"lede\">Convert the units in any weather forecast: temperature, wind speed, air pressure and rainfall — plus a plain-English guide to how the temperature actually feels. For the full method, read our guide: <a href=\"/blog/how-to-convert-temperature-wind-and-pressure/\">Convert Weather Units Online Free</a>.</p>\n<p>Pair it with the free <a href=\"/tools/unit-converter/\">Unit Converter</a> or the <a href=\"/tools/percentage-calculator/\">Percentage Calculator</a>. For the full method, read our guide <a href=\"/blog/how-to-convert-temperature-wind-and-pressure/\">Convert Weather Units Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"wx-cat\">What are you converting?</label>\n<select id=\"wx-cat\"><option value=\"temperature\">Temperature</option><option value=\"wind\">Wind speed</option><option value=\"pressure\">Air pressure</option><option value=\"rain\">Rainfall</option></select>\n<label for=\"wx-val\">Value</label>\n<input type=\"number\" id=\"wx-val\" placeholder=\"e.g. 30\" step=\"any\">\n<div class=\"row2\"><div><label for=\"wx-from\">From</label><select id=\"wx-from\"></select></div>\n<div><label for=\"wx-to\">To</label><select id=\"wx-to\"></select></div></div>\n<button class=\"btn\" id=\"wx-btn\" type=\"button\">Convert</button>\n<div class=\"result\" id=\"wx-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How the Weather Converter Works</h2>\n<p>Weather is reported in different units around the world, and travellers, pilots, sailors and storm-watchers constantly translate between them. Pick a category, enter the value, and convert instantly. As a quick feel guide for temperature: below 0°C is freezing, 10°C is cold, 20°C is mild and pleasant, 30°C is warm to hot, and 38°C and above is very hot. For wind: 20 km/h is a fresh breeze, 50 km/h is a strong wind, and 90 km/h and above is storm force. Standard sea-level air pressure is 1013 hPa (29.92 inHg); falling pressure usually means unsettled weather is coming.</p>\n</section>\n<section class=\"block\">\n<h2>Weather Converter FAQs</h2>\n<div class=\"faq\"><h3>What does a Weather Converter do?</h3><p>It converts the units weather is reported in: temperature (Celsius, Fahrenheit, Kelvin), wind speed (km/h, mph, m/s, knots), air pressure (hPa, inHg, mmHg) and rainfall (mm, inches).</p></div>\n<div class=\"faq\"><h3>Why do forecasts use different units?</h3><p>The US reports temperature in Fahrenheit and wind in mph, most of the world uses Celsius and km/h, aviation and sea weather use knots, and pressure appears as hPa, inHg or mmHg depending on the source.</p></div>\n<div class=\"faq\"><h3>What is 100°F in Celsius?</h3><p>100°F is 37.8°C — a very hot day. And the famous crossover point: −40° is the same in both scales.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a></div>\n</section>\n</div>";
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
        <title>Weather Converter — Temperature, Wind & Pressure | GetToolKaro</title>
        <meta name="description" content={"Free weather unit converter: Celsius to Fahrenheit, wind speed km/h to mph and knots, pressure hPa to inHg, rainfall mm to inches."} />
        <meta name="keywords" content={"weather converter, celsius to fahrenheit, wind speed converter, kmh to mph, pressure converter hpa to inhg, rainfall converter, weather converter online, free weather converter online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/weather-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Weather Converter — Temperature, Wind & Pressure"} />
        <meta property="og:description" content={"Free weather unit converter: Celsius to Fahrenheit, wind speed km/h to mph and knots, pressure hPa to inHg, rainfall mm to inches — with a plain-English feel guide."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/weather-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Weather Converter — Temperature, Wind & Pressure"} />
        <meta name="twitter:description" content={"Free weather unit converter: Celsius to Fahrenheit, wind speed km/h to mph and knots, pressure hPa to inHg, rainfall mm to inches — with a plain-English feel guide."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Weather Converter\", \"url\": \"https://gettoolskaro.com/tools/weather-converter/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Free weather unit converter: Celsius to Fahrenheit, wind speed km/h to mph and knots, pressure hPa to inHg, rainfall mm to inches \\u2014 with a plain-English feel guide.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What does a Weather Converter do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It converts the units weather is reported in: temperature (Celsius, Fahrenheit, Kelvin), wind speed (km/h, mph, m/s, knots), air pressure (hPa, inHg, mmHg) and rainfall (mm, inches).\"}}, {\"@type\": \"Question\", \"name\": \"Why do forecasts use different units?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The US reports temperature in Fahrenheit and wind in mph, most of the world uses Celsius and km/h, aviation and sea weather use knots, and pressure appears as hPa, inHg or mmHg depending on the source.\"}}, {\"@type\": \"Question\", \"name\": \"What is 100\\u00b0F in Celsius?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"100\\u00b0F is 37.8\\u00b0C \\u2014 a very hot day. And the famous crossover point: \\u221240\\u00b0 is the same in both scales.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Weather Converter\",\"item\":\"https://gettoolskaro.com/tools/weather-converter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
