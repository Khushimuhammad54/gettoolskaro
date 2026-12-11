import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › BMI Calculator</div>\n<h1 class=\"page\">BMI Calculator — Check Your Body Mass Index</h1>\n<p class=\"lede\">Calculate your Body Mass Index (BMI) from your weight and height, see your weight category, and find the healthy weight range for your height. For the full method, read our guide: <a href=\"/blog/bmi-chart-healthy-weight-range/\">BMI Chart: Find Your Healthy Weight Range</a>.</p>\n<p>You may also need the free <a href=\"/tools/unit-converter/\">Unit Converter</a> and the <a href=\"/tools/age-calculator/\">Age Calculator</a> — and our guide <a href=\"/blog/bmi-chart-healthy-weight-range/\">BMI Chart: Find Your Healthy Weight Range</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<div class=\"row\">\n<div><label for=\"bmi-w\">Weight (kg)</label><input type=\"number\" id=\"bmi-w\" placeholder=\"e.g. 70\" min=\"1\" step=\"any\"></div>\n<div><label for=\"bmi-h\">Height (cm)</label><input type=\"number\" id=\"bmi-h\" placeholder=\"e.g. 175\" min=\"1\" step=\"any\"></div>\n</div>\n<button class=\"btn\" id=\"bmi-btn\" type=\"button\">Calculate BMI</button>\n<div class=\"result\" id=\"bmi-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the BMI Calculator</h2>\n<ol>\n<li>Enter your weight in kilograms.</li>\n<li>Enter your height in centimetres.</li>\n<li>Click “Calculate BMI” to see your score, your category and your healthy weight range.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Understanding Your BMI Result</h2>\n<p>BMI (Body Mass Index) compares your weight with your height to give a quick indication of whether you are underweight, in the healthy range, overweight or obese. The standard adult categories are: under 18.5 underweight, 18.5–24.9 healthy, 25–29.9 overweight, and 30 or above obese.</p>\n<p>BMI is a screening tool, not a diagnosis. It does not account for muscle mass, bone density or where fat is stored, so athletes may score high while being very fit. Use your result as a starting point, and read our full guide — <a href=\"/blog/what-is-bmi-how-to-calculate/\">What is BMI and how do you calculate it?</a> — for the formula, examples and limitations. Need to convert pounds or feet first? Use the <a href=\"/tools/unit-converter/\">Unit Converter</a>.</p>\n</section>\n<section class=\"block\">\n<h2>BMI Calculator FAQs</h2>\n<div class=\"faq\"><h3>What is the BMI formula?</h3><p>BMI = weight in kilograms divided by height in metres squared. For example, 70 kg at 1.75 m gives 70 ÷ (1.75 × 1.75) = 22.9.</p></div>\n<div class=\"faq\"><h3>What is a healthy BMI?</h3><p>For most adults, a BMI between 18.5 and 24.9 is considered the healthy range. Below 18.5 is underweight, 25–29.9 is overweight and 30 or above is obese.</p></div>\n<div class=\"faq\"><h3>Is BMI accurate for everyone?</h3><p>BMI is a useful screening guide, but it does not measure body fat directly. Very muscular people can have a high BMI without excess fat, and BMI ranges differ for children and teenagers.</p></div>\n<div class=\"faq\"><h3>Is there a BMI calculator for women?</h3><p>Yes — this BMI calculator works for women: enter your weight and height and it shows your Body Mass Index and healthy weight range. The standard BMI ranges are the same for adult women and men, though athletes and older adults should read the result with care.</p></div>\n<div class=\"faq\"><h3>Is there a BMI calculator for men?</h3><p>Yes — this BMI calculator works for men as well: enter your weight and height to get your Body Mass Index and see whether you are underweight, healthy, overweight or obese. The standard adult BMI ranges apply to men and women alike.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/age-calculator/\">Age Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a>\n</div></section>\n</div>";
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
        <title>BMI Calculator — Check Your Body Mass Index | GetToolKaro</title>
        <meta name="description" content={"Free BMI calculator. Enter your weight and height to calculate your Body Mass Index, see your weight category and your healthy weight range. Instant results."} />
        <meta name="keywords" content={"bmi calculator, body mass index, calculate bmi, healthy weight calculator, bmi chart, am I overweight, bmi calculator online, free bmi calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/bmi-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"BMI Calculator — Check Your Body Mass Index"} />
        <meta property="og:description" content={"Calculate your BMI from your weight and height and see your healthy weight range."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/bmi-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"BMI Calculator — Check Your Body Mass Index"} />
        <meta name="twitter:description" content={"Calculate your BMI from your weight and height and see your healthy weight range."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"BMI Calculator\",\"url\":\"https://gettoolskaro.com/tools/bmi-calculator/\",\"applicationCategory\":\"HealthApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What is the BMI formula?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"BMI = weight in kilograms divided by height in metres squared. For example, 70 kg at 1.75 m gives 70 ÷ (1.75 × 1.75) = 22.9.\"}},{\"@type\":\"Question\",\"name\":\"What is a healthy BMI?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"For most adults, a BMI between 18.5 and 24.9 is considered the healthy range. Below 18.5 is underweight, 25–29.9 is overweight and 30 or above is obese.\"}},{\"@type\":\"Question\",\"name\":\"Is BMI accurate for everyone?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"BMI is a useful screening guide, but it does not measure body fat directly. Very muscular people can have a high BMI without excess fat, and BMI ranges differ for children and teenagers.\"}},{\"@type\":\"Question\",\"name\":\"Is there a BMI calculator for women?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this BMI calculator works for women: enter your weight and height and it shows your Body Mass Index and healthy weight range. The standard BMI ranges are the same for adult women and men, though athletes and older adults should read the result with care.\"}},{\"@type\":\"Question\",\"name\":\"Is there a BMI calculator for men?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this BMI calculator works for men as well: enter your weight and height to get your Body Mass Index and see whether you are underweight, healthy, overweight or obese. The standard adult BMI ranges apply to men and women alike.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"BMI Calculator\",\"item\":\"https://gettoolskaro.com/tools/bmi-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
