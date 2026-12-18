import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Age Calculator</div>\n<h1 class=\"page\">Age Calculator</h1>\n<p class=\"lede\">Find your exact age in years, months and days — plus total days and weeks you have lived.</p>\n<div class=\"toolbox\">\n<label for=\"age-dob\">Date of birth</label>\n<input type=\"date\" id=\"age-dob\">\n<button class=\"btn\" id=\"age-btn\" type=\"button\">Calculate my age</button>\n<div class=\"result\" id=\"age-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Select your date of birth in the date box.</li>\n<li>Click “Calculate my age”.</li>\n<li>See your exact age in years, months and days, plus your total days and weeks lived.</li>\n</ol>\n<p><a href=\"/blog/how-to-calculate-age-for-official-documents/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Why You Need Your Exact Age</summary>\n<p>“How old are you?” sounds simple, but official forms rarely want just the year. School admissions, competitive exams, government jobs, passports and insurance forms often ask for your age in years, months and days — sometimes on a fixed cut-off date. A small mistake can make an application invalid, which is why an exact age calculator is so useful.</p>\n<p>The tricky part is the calendar itself: months have different lengths and leap years add an extra day every four years. This calculator handles all of that automatically. For the manual method and worked examples, read our guide on <a href=\"/blog/how-to-calculate-your-exact-age/\">how to calculate your exact age</a>. Planning around a deadline instead? Try the <a href=\"/tools/days-calculator/\">Days Calculator</a> to count days between any two dates.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>How is exact age calculated?</h3><p>Exact age is the time between your date of birth and today, expressed in full years, then the remaining full months, then the remaining days. This calculator does that arithmetic for you, including leap years.</p></div>\n<div class=\"faq\"><h3>Why do forms ask for age on a specific date?</h3><p>Schools, exams and jobs often need your age on a cut-off date (for example 31 December) rather than today. Count to that date the same way: full years, then months, then days from your birth date.</p></div>\n<div class=\"faq\"><h3>Is my date of birth stored anywhere?</h3><p>No. The calculation runs entirely in your browser on your device. Nothing is sent to a server.</p></div>\n<div class=\"faq\"><h3>How do I calculate my age?</h3><p>Enter your date of birth in this age calculator and it works out your exact age in years, months and days — plus the total days and weeks you have lived.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><p>Need the gap between any two dates? Use the free <a href=\"/tools/days-calculator/\">days between two dates calculator</a>, or read how to <a href=\"/blog/how-to-calculate-days-between-two-dates/\">count days between two dates</a>.</p>\n<h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a>\n</div></section>\n</div>";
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
        <title>Age Calculator — Exact Age in Years | GetToolKaro</title>
        <meta name="description" content={"Free age calculator. Enter your date of birth to find your exact age in years, months and days, plus total days and weeks lived. Instant and private."} />
        <meta name="keywords" content={"age calculator, calculate age from date of birth, how old am I, exact age calculator, dob calculator, age in days, age calculator online, free age calculator online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/age-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Age Calculator — Your Exact Age in Years, Months & Days"} />
        <meta property="og:description" content={"Enter your date of birth and get your exact age, total days lived and weeks lived — instantly."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/age-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Age Calculator — Your Exact Age in Years &amp; Days — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Age Calculator — Your Exact Age in Years, Months & Days"} />
        <meta name="twitter:description" content={"Enter your date of birth and get your exact age, total days lived and weeks lived — instantly."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Age Calculator\",\"url\":\"https://gettoolskaro.com/tools/age-calculator/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"How is exact age calculated?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Exact age is the time between your date of birth and today, expressed in full years, then the remaining full months, then the remaining days. This calculator does that arithmetic for you, including leap years.\"}},{\"@type\":\"Question\",\"name\":\"Why do forms ask for age on a specific date?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Schools, exams and jobs often need your age on a cut-off date (for example 31 December) rather than today. Count to that date the same way: full years, then months, then days from your birth date.\"}},{\"@type\":\"Question\",\"name\":\"Is my date of birth stored anywhere?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The calculation runs entirely in your browser on your device. Nothing is sent to a server.\"}},{\"@type\":\"Question\",\"name\":\"How do I calculate my age?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Enter your date of birth in this age calculator and it works out your exact age in years, months and days — plus the total days and weeks you have lived.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Age Calculator\",\"item\":\"https://gettoolskaro.com/tools/age-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
