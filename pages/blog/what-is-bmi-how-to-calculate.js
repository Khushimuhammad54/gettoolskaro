import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/blog/\">Blog</a> › BMI Explained</div>\n<article class=\"post\">\n<h1>What Is BMI and How Do You Calculate It?</h1>\n<p class=\"tk-post-meta\"><time datetime=\"2026-12-03\">3 December 2026</time> · GetToolKaro Blog</p>\n<img class=\"post-img\" src=\"/images/blog-health.webp\" alt=\"Illustration of a scale, a heart and a measuring tape\" width=\"720\" height=\"480\">\n<p class=\"tk-lede\">BMI — Body Mass Index — is a single number that compares your weight with your height. Doctors, insurers and fitness programmes use it as a quick first check of whether your weight is likely to be healthy for your height. It is not a complete picture of health, but it is a useful starting point that anyone can calculate in seconds.</p>\n<p>The free <a href=\"/tools/bmi-calculator/\">BMI Calculator</a> handles this in one step. When you need more, the <a href=\"/tools/unit-converter/\">Unit Converter</a> and our guide <a href=\"/blog/how-to-calculate-your-exact-age/\">How to Calculate Your Exact Age</a> pick up where this leaves off.</p>\n<h2>The BMI Formula</h2>\n<p><b>BMI = weight (kg) ÷ height (m)²</b>. Example: if you weigh 70 kg and are 1.75 m tall, your BMI is 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625 = <b>22.9</b>.</p>\n<h2>The BMI Categories for Adults</h2>\n<ul>\n<li><b>Below 18.5</b> — Underweight</li>\n<li><b>18.5 to 24.9</b> — Healthy range</li>\n<li><b>25 to 29.9</b> — Overweight</li>\n<li><b>30 and above</b> — Obese</li>\n</ul>\n<p>So the example above (22.9) sits comfortably in the healthy range. Our <a href=\"/tools/bmi-calculator/\">BMI Calculator</a> also works out the healthy weight range for your exact height, which is more actionable than the score alone: it tells you the kilograms, not just the category. For the full chart, see our <a href=\"/blog/bmi-chart-healthy-weight-range/\">BMI chart and healthy weight range</a>.</p>\n<h2>When BMI Can Mislead You</h2>\n<p>BMI cannot tell muscle from fat. A bodybuilder or rugby player may score “overweight” while carrying very little fat, and an elderly person may score “healthy” while having low muscle mass. It also uses different charts for children and teenagers, whose bodies are still growing, and standard cut-offs may not fit every population equally well. Treat BMI as a screening signal: if your score is outside the healthy range, it is a prompt to look deeper — waist measurement, body composition and a conversation with a doctor — not a verdict.</p>\n<h2>BMI Calculator for Women and Men</h2>\n<p>The standard BMI ranges are the same for adult women and men, so one <a href=\"/tools/bmi-calculator/\">BMI calculator for women</a> works just as well as a <a href=\"/tools/bmi-calculator/\">BMI calculator for men</a> — enter your weight and height and compare your number with the healthy range. Where the sexes differ is interpretation: women naturally carry a higher body-fat percentage than men at the same BMI, and muscle mass, age and pregnancy all change what a single number means. That is why the result is a starting point, not a diagnosis.</p>\n<h2>Check Yours in Seconds</h2>\n<p>Enter your weight and height in the free <a href=\"/tools/bmi-calculator/\">BMI Calculator</a>. If your measurements are in pounds, inches or feet, convert them first with the <a href=\"/tools/unit-converter/\">Unit Converter</a>.</p>\n<div class=\"example\"><b>Worked example:</b> An adult who weighs 70 kg and is 175 cm tall: first convert the height to metres (1.75 m) and square it (1.75 × 1.75 = 3.0625). Then divide the weight by that number: 70 ÷ 3.0625 = 22.9. A BMI of 22.9 sits inside the healthy range of 18.5 to 24.9 — no diet panic needed.</div>\n<div class=\"cta\"><b>Try it now:</b> <a href=\"/tools/bmi-calculator/\">Open the free BMI Calculator →</a></div>\n</article>\n<div class=\"share\"><span>Share:</span><a href=\"https://x.com/intent/tweet?text=What%20Is%20BMI%20and%20How%20Do%20You%20Calculate%20It%3F&amp;url=https%3A%2F%2Fgettoolskaro.com%2Fblog%2Fwhat-is-bmi-how-to-calculate%2F\" target=\"_blank\" rel=\"noopener\">X</a><a href=\"https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fgettoolskaro.com%2Fblog%2Fwhat-is-bmi-how-to-calculate%2F\" target=\"_blank\" rel=\"noopener\">Facebook</a><a href=\"https://api.whatsapp.com/send?text=What%20Is%20BMI%20and%20How%20Do%20You%20Calculate%20It%3F%20https%3A%2F%2Fgettoolskaro.com%2Fblog%2Fwhat-is-bmi-how-to-calculate%2F\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><button type=\"button\" onclick=\"navigator.clipboard.writeText('https://gettoolskaro.com/blog/what-is-bmi-how-to-calculate/');this.textContent='Copied!'\">Copy link</button></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/age-calculator/\">Age Calculator</a>\n</div></section>\n<section class=\"block tk-related\"><h2>Related Guides</h2><div class=\"tk-relgrid\">\n<a class=\"tk-relcard\" href=\"/blog/how-to-calculate-your-exact-age/\"><img src=\"/images/blog-calendar.webp\" alt=\"How to Calculate Your Exact Age\" loading=\"lazy\"><span><b>How to Calculate Your Exact Age</b></span></a>\n<a class=\"tk-relcard\" href=\"/blog/strong-password-guide/\"><img src=\"/images/blog-lock.webp\" alt=\"Create a Strong Password You Will Remember\" loading=\"lazy\"><span><b>Create a Strong Password You Will Remember</b></span></a>\n<a class=\"tk-relcard\" href=\"/blog/how-to-calculate-age-for-official-documents/\"><img src=\"/images/blog-calendar.webp\" alt=\"How to Calculate Age for Official Documents\" loading=\"lazy\"><span><b>How to Calculate Age for Official Documents</b></span></a>\n<a class=\"tk-relcard\" href=\"/blog/how-to-calculate-square-root-online/\"><img src=\"/images/rocket.webp\" alt=\"How to Calculate Square Root Online\" loading=\"lazy\"><span><b>How to Calculate Square Root Online</b></span></a>\n</div></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "blog-post";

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
        <title>What Is BMI and How Do You Calculate It? | GetToolKaro Blog</title>
        <meta name="description" content={"BMI explained in plain words: the Body Mass Index formula, the healthy range, worked examples and where BMI can mislead you — plus a free BMI calculator."} />
        <meta name="keywords" content={"what is bmi, how to calculate bmi, body mass index formula, healthy bmi range, bmi explained"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/blog/what-is-bmi-how-to-calculate/"} />
        <meta property="og:type" content={"article"} />
        <meta property="og:title" content={"What Is BMI and How Do You Calculate It?"} />
        <meta property="og:description" content={"The BMI formula, healthy ranges and limitations — explained simply, with examples."} />
        <meta property="og:url" content={"https://gettoolskaro.com/blog/what-is-bmi-how-to-calculate/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"What Is BMI and How Do You Calculate It?"} />
        <meta name="twitter:description" content={"The BMI formula, healthy ranges and limitations — explained simply, with examples."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"What Is BMI and How Do You Calculate It?\",\"author\":{\"@type\":\"Organization\",\"name\":\"GetToolKaro\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"GetToolKaro\"},\"datePublished\":\"2026-12-03\",\"dateModified\":\"2026-12-11\",\"mainEntityOfPage\":\"https://gettoolskaro.com/blog/what-is-bmi-how-to-calculate/\"}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Blog\",\"item\":\"https://gettoolskaro.com/blog/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"What Is BMI and How Do You Calculate It?\",\"item\":\"https://gettoolskaro.com/blog/what-is-bmi-how-to-calculate/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
