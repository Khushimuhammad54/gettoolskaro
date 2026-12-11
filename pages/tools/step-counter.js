import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Step Counter</div>\n<h1 class=\"page\">Step Counter — Live Phone Step Counter & KM</h1>\n<p class=\"lede\">Count your steps live with your phone — no app to install — or convert any step total into distance and calories. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-count-steps-with-your-phone/\">how to Count Steps With Your Phone</a>.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/health-checker/\">Health Checker</a> and <a href=\"/tools/bmi-calculator/\">BMI Calculator</a> help with the rest — see our guide <a href=\"/blog/how-to-count-steps-with-your-phone/\">How to Count Steps With Your Phone</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<h2 style=\"margin-top:0\">Live Step Counter</h2>\n<div style=\"text-align:center;padding:10px 0\">\n<div id=\"stl-count\" style=\"font-size:3.25rem;font-weight:800;line-height:1\">0</div>\n<div style=\"color:var(--mut)\">steps</div>\n<div id=\"stl-dist\" style=\"font-weight:700;margin-top:6px\">0.00 km · ~0 kcal</div>\n</div>\n<button class=\"btn\" id=\"stl-start\" type=\"button\">Start Counting</button>\n<button class=\"btn\" id=\"stl-stop\" type=\"button\" disabled style=\"background:#64748b\">Stop</button>\n<div class=\"hint\" id=\"stl-info\">Works on most phones — keep this page open while you walk.</div>\n</div>\n<div class=\"toolbox\">\n<h2 style=\"margin-top:0\">Steps to Distance & Calories</h2>\n<label for=\"st-steps\">Number of steps</label>\n<input type=\"number\" id=\"st-steps\" placeholder=\"e.g. 10000\">\n<div class=\"row2\"><div><label for=\"st-height\">Your height (cm)</label><input type=\"number\" id=\"st-height\" placeholder=\"e.g. 170\"></div>\n<div><label for=\"st-weight\">Your weight (kg)</label><input type=\"number\" id=\"st-weight\" placeholder=\"e.g. 70\"></div></div>\n<button class=\"btn\" id=\"stc-btn\" type=\"button\">Convert Steps</button>\n<div class=\"result\" id=\"stc-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How the Step Counter Works</h2>\n<p>The live counter uses the motion sensor already inside your phone — the same one fitness apps use — and counts each walking rhythm it detects, updating your steps, distance and calories as you go. The converter below it works for any step total, for example from a watch or another app: give it your steps, height and weight, and it works out the distance you covered and the energy you burned. Nothing is recorded or uploaded; close the page and the count is gone.</p>\n</section>\n<section class=\"block\">\n<h2>Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How does the live step counter work?</h3><p>It listens to your phone's motion sensor and counts a step each time it detects the rhythm of a walking stride. Press Start, allow motion access if your phone asks, and walk with the phone in your hand or pocket with this page open. Accuracy varies by phone and how you carry it.</p></div>\n<div class=\"faq\"><h3>How many steps should I take a day?</h3><p>10,000 steps is the famous target — roughly 7–8 km for most people. Research suggests clear health benefits from around 7,000 steps a day, and every extra thousand helps. Start where you are and build up.</p></div>\n<div class=\"faq\"><h3>How are distance and calories estimated?</h3><p>Distance uses your stride length, estimated from your height (about 41.5% of it). Calories use the standard walking estimate of about 1.036 kcal per kilogram of body weight per kilometre. Both are solid estimates, not exact measurements.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/health-checker/\">Health Checker</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/days-calculator/\">Days Calculator</a></div>\n</section>\n</div>";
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
        <title>Step Counter — Live Phone Step Counter & KM | GetToolKaro</title>
        <meta name="description" content={"Free step counter: count steps live with your phone’s motion sensor, and convert steps to kilometres, miles and calories. No app install, no sign-up."} />
        <meta name="keywords" content={"step counter, pedometer online, steps to km, steps to calories, how many steps in a km, walk counter"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/step-counter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Step Counter — Live Phone Step Counter & KM"} />
        <meta property="og:description" content={"Free step counter: count steps live with your phone’s motion sensor, and convert steps to kilometres, miles and calories. No app install, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/step-counter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Step Counter — Live Phone Step Counter & KM"} />
        <meta name="twitter:description" content={"Free step counter: count steps live with your phone’s motion sensor, and convert steps to kilometres, miles and calories. No app install, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Step Counter\", \"url\": \"https://gettoolskaro.com/tools/step-counter/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Free step counter: count steps live with your phone\\u2019s motion sensor, and convert steps to kilometres, miles and calories. No app install, no sign-up.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How does the live step counter work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It listens to your phone's motion sensor and counts a step each time it detects the rhythm of a walking stride. Press Start, allow motion access if your phone asks, and walk with the phone in your hand or pocket with this page open. Accuracy varies by phone and how you carry it.\"}}, {\"@type\": \"Question\", \"name\": \"How many steps should I take a day?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"10,000 steps is the famous target \\u2014 roughly 7\\u20138 km for most people. Research suggests clear health benefits from around 7,000 steps a day, and every extra thousand helps. Start where you are and build up.\"}}, {\"@type\": \"Question\", \"name\": \"How are distance and calories estimated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Distance uses your stride length, estimated from your height (about 41.5% of it). Calories use the standard walking estimate of about 1.036 kcal per kilogram of body weight per kilometre. Both are solid estimates, not exact measurements.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Step Counter\",\"item\":\"https://gettoolskaro.com/tools/step-counter/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
