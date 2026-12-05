import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › About</div>\n<h1 class=\"page\">About ToolKaro — Free Online Tools That Respect Your Privacy</h1>\n<img class=\"about-img\" src=\"/images/rocket.webp\" alt=\"ToolKaro rocket\" width=\"720\" height=\"480\">\n<section class=\"block\">\n<p>ToolKaro is a small, free toolbox for everyday tasks: calculating an exact age for a form, converting units, counting words, shrinking a photo so it uploads, or generating a password you can trust.</p>\n<p>We built ToolKaro around one principle: <b>your data stays on your device</b>. Every tool runs entirely inside your web browser. Your text is never uploaded, your images are never sent to a server, and generated passwords exist only on your screen. There is no account to create and nothing to install.</p>\n<p>Each tool page also explains the method behind the result — the formula, the standards used and the common mistakes — because a number you understand is a number you can trust. Our <a href=\"/blog/\">blog</a> collects longer guides on the same topics.</p>\n<h2 style=\"margin-top:20px\">What You Will Find Here — All 60 Tools</h2>\n<ul>\n<li><b>Calculators:</b> <a href=\"/tools/age-calculator/\">Age Calculator</a>, <a href=\"/tools/bmi-calculator/\">BMI Calculator</a>, <a href=\"/tools/percentage-calculator/\">Percentage Calculator</a>, <a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a>, <a href=\"/tools/days-calculator/\">Days Calculator</a>, <a href=\"/tools/health-checker/\">Health Checker</a>, <a href=\"/tools/step-counter/\">Step Counter</a>, <a href=\"/tools/building-estimator/\">Building Structure Estimator</a>, <a href=\"/tools/house-budget/\">House Budget Maker</a>, <a href=\"/tools/expenditure-calculator/\">Expenditure Calculator</a>, <a href=\"/tools/profit-calculator/\">Profit Calculator</a>, <a href=\"/tools/root-calculator/\">Root Calculator</a>, <a href=\"/tools/log-calculator/\">Log Calculator</a>, <a href=\"/tools/audiobook-speed-calculator/\">Audiobook Speed Calculator</a></li>\n<li><b>Converters, text & language:</b> <a href=\"/tools/unit-converter/\">Unit Converter</a>, <a href=\"/tools/weather-converter/\">Weather Converter</a>, <a href=\"/tools/word-counter/\">Word Counter</a>, <a href=\"/tools/case-converter/\">Case Converter</a>, <a href=\"/tools/password-generator/\">Password Generator</a>, <a href=\"/tools/currency-converter/\">Currency Converter</a>, <a href=\"/tools/worldwide-dictionary/\">Worldwide Dictionary</a>, <a href=\"/tools/worldwide-translator/\">Worldwide Translator</a>, <a href=\"/tools/text-to-handwriting/\">Text to Handwriting</a>, <a href=\"/tools/bionic-reading/\">Bionic Reading Converter</a>, <a href=\"/tools/line-break-remover/\">Line Break Remover</a>, <a href=\"/tools/morse-code/\">Morse Code Translator</a>, <a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a>, <a href=\"/tools/json-csv-converter/\">JSON ↔ CSV Converter</a>, <a href=\"/tools/text-to-bytes/\">Text to Bytes</a>, <a href=\"/tools/online-notepad/\">Online Notepad</a></li>\n<li><b>Image tools:</b> <a href=\"/tools/image-compressor/\">Image Compressor</a>, <a href=\"/tools/image-resizer/\">Image Resizer</a>, <a href=\"/tools/image-converter/\">Image Converter</a>, <a href=\"/tools/video-thumbnail/\">Video Thumbnail Grabber</a>, <a href=\"/tools/lighten-darken-image/\">Lighten / Darken Image</a>, <a href=\"/tools/invert-image-colors/\">Invert Image Colors</a>, <a href=\"/tools/image-color-picker/\">Image Color Picker</a></li>\n<li><b>File tools:</b> <a href=\"/tools/pdf-to-word/\">PDF to Word</a>, <a href=\"/tools/image-to-pdf/\">Image to PDF</a>, <a href=\"/tools/text-to-pdf/\">Text to PDF</a>, <a href=\"/tools/pdf-merger/\">Merge PDF</a>, <a href=\"/tools/pdf-splitter/\">Split PDF</a>, <a href=\"/tools/image-to-text/\">Image to Text (OCR)</a>, <a href=\"/tools/files-to-zip/\">Files to ZIP</a>, <a href=\"/tools/unzip-files/\">Unzip Files</a></li>\n<li><b>YouTube & social:</b> <a href=\"/tools/youtube-thumbnail/\">YouTube Thumbnail Downloader</a>, <a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a>, <a href=\"/tools/youtube-description-generator/\">YouTube Description Generator</a>, <a href=\"/tools/hashtag-generator/\">Hashtag Generator</a></li>\n<li><b>SEO & web:</b> <a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a>, <a href=\"/tools/robots-generator/\">Robots.txt Generator</a>, <a href=\"/tools/dns-lookup/\">DNS Lookup</a>, <a href=\"/tools/whois-lookup/\">Whois & Domain Age Checker</a></li>\n<li><a href=\"/tools/link-shortener/\">Link Shortener</a> — Turn long URLs into short, shareable links in one click.</li>\n<li><a href=\"/tools/job-finder/\">Job Finder</a> — Search live job listings from real employers and apply in one click.</li>\n<li><a href=\"/tools/auto-job-apply/\">Auto Job Apply Assistant</a> — Build a tailored cover letter and application email for any job in one click — plus an application tracker.</li>\n<li><a href=\"/tools/cv-builder/\">CV Builder</a> — Create a professional CV with live preview, 3 templates and a print-ready PDF.</li>\n<li><b>Safety & downloads:</b> <a href=\"/tools/scam-checker/\">Scam Checker</a>, <a href=\"/tools/image-downloader/\">Image Downloader</a>, <a href=\"/tools/video-audio-extractor/\">Video Audio Extractor</a></li>\n</ul>\n<p>Or browse everything at once on the <a href=\"/dashboard/\">Tools Dashboard</a> — with search, categories and favourites.</p>\n<p style=\"margin-top:14px\">ToolKaro is free to use and free to link to. If a tool helped you, sharing it is the best way to support the site.</p>\n</section>\n</div>";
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
        <title>About ToolKaro — Free Online Tools That Respect Your Privacy</title>
        <meta name="description" content={"ToolKaro offers free online calculators, converters, a word counter and image tools that run entirely in your browser — no sign-up, no uploads."} />
        <meta name="keywords" content={"about toolkaro, free online tools, private online tools, browser tools"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/about/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"About ToolKaro — Free Online Tools That Respect Your Privacy"} />
        <meta property="og:description" content={"ToolKaro offers free online calculators, converters, a word counter and image tools that run entirely in your browser — no sign-up, no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/about/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"About ToolKaro — Free Online Tools That Respect Your Privacy"} />
        <meta name="twitter:description" content={"ToolKaro offers free online calculators, converters, a word counter and image tools that run entirely in your browser — no sign-up, no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"About ToolKaro\",\"item\":\"https://gettoolskaro.com/about/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
