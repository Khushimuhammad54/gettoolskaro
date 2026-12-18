import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Health Checker</div>\n<h1 class=\"page\">Health Checker</h1>\n<p class=\"lede\">BMI, calories, water, heart-rate zones and body fat.</p>\n<div class=\"toolbox\">\n<div class=\"row2\"><div><label for=\"hc-age\">Age (years)</label><input type=\"number\" id=\"hc-age\" min=\"5\" max=\"120\" placeholder=\"e.g. 30\"></div>\n<div><label for=\"hc-gender\">Gender</label><select id=\"hc-gender\"><option value=\"male\">Male</option><option value=\"female\">Female</option></select></div></div>\n<div class=\"row2\"><div><label for=\"hc-height\">Height (cm)</label><input type=\"number\" id=\"hc-height\" placeholder=\"e.g. 170\"></div>\n<div><label for=\"hc-weight\">Weight (kg)</label><input type=\"number\" id=\"hc-weight\" placeholder=\"e.g. 70\"></div></div>\n<label for=\"hc-activity\">Daily activity</label>\n<select id=\"hc-activity\"><option value=\"1.2\">Sedentary — desk job, little exercise</option><option value=\"1.375\">Light — exercise 1–3 days a week</option><option value=\"1.55\" selected>Moderate — exercise 3–5 days a week</option><option value=\"1.725\">Active — exercise 6–7 days a week</option><option value=\"1.9\">Athlete — physical job or training twice a day</option></select>\n<p style=\"margin:14px 0 4px\"><b>Optional — for a body-fat estimate</b> (tape measure, cm):</p>\n<div class=\"row2\"><div><label for=\"hc-neck\">Neck (cm)</label><input type=\"number\" id=\"hc-neck\" placeholder=\"e.g. 38\"></div>\n<div><label for=\"hc-waist\">Waist (cm)</label><input type=\"number\" id=\"hc-waist\" placeholder=\"e.g. 85\"></div></div>\n<label for=\"hc-hip\">Hip (cm) — for women</label><input type=\"number\" id=\"hc-hip\" placeholder=\"e.g. 95\">\n<button class=\"btn\" id=\"hc-btn\" type=\"button\">Check My Health Numbers</button>\n<div class=\"result\" id=\"hc-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How the Health Checker Works</summary>\n<p>Enter your age, height and weight, pick your activity level, and press the button. GetToolKaro applies the standard formulas used by health professionals: BMI for weight category, Mifflin-St Jeor for resting calories, activity multipliers for daily maintenance calories, and 220 minus age for maximum heart rate. Adding neck and waist measurements (plus hip for women) unlocks the US Navy body-fat estimate. Everything is calculated in your browser — your health data never leaves your device. These numbers are general information, not medical advice.</p>\n<p><a href=\"/blog/how-to-check-bmi-calories-and-water-intake/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What does the Health Checker measure?</h3><p>Your BMI and weight category, the healthy weight range for your height, your daily calorie needs (resting burn and maintenance calories for your activity level), a daily water guide, your maximum heart rate with fat-burn and cardio zones — and, if you add tape measurements, an estimate of body fat percentage.</p></div>\n<div class=\"faq\"><h3>How accurate are these numbers?</h3><p>They use the standard formulas doctors and fitness professionals start with (Mifflin-St Jeor for calories, the US Navy method for body fat). They are good estimates for most people, but they are not a medical diagnosis — athletes, pregnant women and people with medical conditions should rely on a doctor's assessment.</p></div>\n<div class=\"faq\"><h3>What is a healthy BMI?</h3><p>For most adults, 18.5 to 24.9. Below that is underweight; 25 to 29.9 is overweight; 30 and above is obese. BMI does not measure body fat directly, which is why this page also offers the tape-measure body fat estimate.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/step-counter/\">Step Counter</a><a href=\"/tools/age-calculator/\">Age Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a></div>\n</section>\n</div>";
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
        <title>Health Checker — BMI, Calories & Water Intake | GetToolKaro</title>
        <meta name="description" content={"Free health checker: BMI, healthy weight range, daily calories, water intake, heart-rate zones and a body-fat estimate in one quick, private check."} />
        <meta name="keywords" content={"health checker, bmi checker, calorie calculator, bmr calculator, body fat calculator, heart rate zones, water intake calculator, health checker online, free health checker online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/health-checker/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Health Checker — BMI, Calories & Water Intake"} />
        <meta property="og:description" content={"Free health checker: BMI, healthy weight range, daily calories (BMR & TDEE), water intake, heart-rate zones and body-fat estimate in one quick check. Private and free."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/health-checker/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Health Checker — BMI, Calories &amp; Water Intake — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Health Checker — BMI, Calories & Water Intake"} />
        <meta name="twitter:description" content={"Free health checker: BMI, healthy weight range, daily calories (BMR & TDEE), water intake, heart-rate zones and body-fat estimate in one quick check. Private and free."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Health Checker\", \"url\": \"https://gettoolskaro.com/tools/health-checker/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Free health checker: BMI, healthy weight range, daily calories (BMR & TDEE), water intake, heart-rate zones and body-fat estimate in one quick check. Private and free.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What does the Health Checker measure?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Your BMI and weight category, the healthy weight range for your height, your daily calorie needs (resting burn and maintenance calories for your activity level), a daily water guide, your maximum heart rate with fat-burn and cardio zones \\u2014 and, if you add tape measurements, an estimate of body fat percentage.\"}}, {\"@type\": \"Question\", \"name\": \"How accurate are these numbers?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"They use the standard formulas doctors and fitness professionals start with (Mifflin-St Jeor for calories, the US Navy method for body fat). They are good estimates for most people, but they are not a medical diagnosis \\u2014 athletes, pregnant women and people with medical conditions should rely on a doctor's assessment.\"}}, {\"@type\": \"Question\", \"name\": \"What is a healthy BMI?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For most adults, 18.5 to 24.9. Below that is underweight; 25 to 29.9 is overweight; 30 and above is obese. BMI does not measure body fat directly, which is why this page also offers the tape-measure body fat estimate.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Health Checker\",\"item\":\"https://gettoolskaro.com/tools/health-checker/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
