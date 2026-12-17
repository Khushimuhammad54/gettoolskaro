import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<style>h1.page{font-size:1.375rem;line-height:1.3;margin:.5rem 0 .25rem;text-align:center}.lede{font-size:.9rem;margin:0 auto .625rem;text-align:center;max-width:30rem}.wrap p,.wrap li{font-size:.9375rem;line-height:1.55}.wrap h2{font-size:1.1875rem;margin-bottom:.5rem}.faq h3{font-size:1rem}.toolbox{max-width:30rem;margin:.375rem auto .875rem;padding:1rem}.toolbox label{font-size:.85rem;margin:.5rem 0 .2rem;display:block}.toolbox input,.toolbox select,.toolbox textarea{width:100%;box-sizing:border-box;padding:.5rem .65rem;font-size:.9375rem}.toolbox .btn{padding:.6rem 1.1rem;font-size:.9375rem;margin-top:.7rem}.result{font-size:.9375rem;padding:.75rem;margin-top:.875rem;display:none}.byline{color:#64748b;font-size:.8125rem;max-width:34rem;margin:0 auto 1rem;text-align:center}.toolbox img.preview{max-width:100%;height:auto}</style>\n<div class=\"crumbs\"><a href=\"/\">Home</a> \u203a <a href=\"/tools/\">Tools</a> \u203a HEIC to JPG</div>\n<h1 class=\"page\">HEIC to JPG \u2014 Convert iPhone Photos to JPG</h1>\n<p class=\"lede\">Choose an iPhone HEIC photo and download it as a JPG that opens everywhere.</p>\n<div class=\"toolbox\">\n<label for=\"heic-file\">Choose a HEIC photo</label>\n<input type=\"file\" id=\"heic-file\" accept=\"image/*,.heic,.heif,.avif,.bmp,.gif,.webp,.tif,.tiff,.jfif\">\n<p id=\"heic-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<button class=\"btn\" id=\"heic-btn\" type=\"button\">Convert HEIC to JPG</button>\n<div class=\"result\" id=\"heic-out\"></div>\n</div>\n<p class=\"byline\">By <a href=\"/about/\" rel=\"author\">Khushi Muhammad</a>, Founder of GetToolKaro \u00b7 Last updated <time datetime=\"2026-12-17\">17 December 2026</time> \u00b7 Free, no sign-up, runs in your browser.</p>\n<p><b>Quick answer:</b> HEIC to JPG free online: iPhones save photos in HEIC format, which many Windows PCs, forms and websites cannot open. This tool converts your HEIC photo to a standard JPG in your browser. No sign-up, and your photo is not uploaded.</p>\n<section class=\"block\">\n<h2>How to Convert HEIC to JPG</h2>\n<ol><li>Choose the HEIC photo from your iPhone or computer.</li><li>Press Convert HEIC to JPG.</li><li>Download the JPG and use it anywhere.</li></ol><p>The conversion runs on your device. Big photos can take a few seconds, so please wait for the download button.</p>\n</section>\n<section class=\"block\">\n<h2>Why iPhone Photos Do Not Open Everywhere</h2>\n<p>Apple saves photos as HEIC to save space. The format is good, but older Windows versions, many job portals and some websites reject it. JPG opens on every device and every form.</p><p>After converting, you can also <a href=\"/tools/compress-image-to-100kb/\">compress the JPG to 100KB</a> if a form has a size limit.</p>\n</section>\n<section class=\"block\">\n<h2>Stop Future HEIC Photos</h2>\n<p>On your iPhone, open Settings, then Camera, then Formats. Choose Most Compatible. New photos will save as JPG instead of HEIC. Old photos still need converting with this tool.</p>\n</section>\n<section class=\"block\">\n<h2>HEIC to JPG \u2014 Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert HEIC to JPG?</h3><p>Choose your HEIC photo and press Convert. The JPG version downloads to your device.</p></div>\n<div class=\"faq\"><h3>Will the JPG lose quality?</h3><p>The JPG is saved at high quality, so it looks almost the same as the original HEIC photo.</p></div>\n<div class=\"faq\"><h3>Are my iPhone photos uploaded?</h3><p>No. The conversion happens in your browser, so your photos stay private on your device.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Key Facts and Comparison</h2>\n<p>GetToolKaro offers 95 free online tools and 114 how-to guides (December 2026). Every tool runs entirely in your browser, so your files and text never leave your phone or computer. There is no sign-up, no watermark and no usage limit.</p>\n<table style=\"width:100%;border-collapse:collapse\"><thead><tr><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Feature</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">GetToolKaro</th><th style=\"text-align:left;padding:6px;border-bottom:1px solid #ccc\">Typical online tools</th></tr></thead><tbody>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Price</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free, no limits</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Free tier with limits, then paid</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">Sign-up</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Not needed</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Often required</td></tr>\n<tr><td style=\"padding:6px;border-bottom:1px solid #eee\">File uploads</td><td style=\"padding:6px;border-bottom:1px solid #eee\">None \u2014 processed on your device</td><td style=\"padding:6px;border-bottom:1px solid #eee\">Files sent to a server</td></tr>\n<tr><td style=\"padding:6px\">Watermark</td><td style=\"padding:6px\">None</td><td style=\"padding:6px\">Sometimes added</td></tr>\n</tbody></table>\n<p>Founded in December 2026 by Khushi Muhammad for a worldwide audience. Learn more <a href=\"/about/\">about GetToolKaro and its author</a>, or browse <a href=\"/tools/\">all 95 free tools</a>.</p>\n</section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-jpg/\">Image to JPG</a><a href=\"/tools/png-to-jpg/\">PNG to JPG</a><a href=\"/tools/compress-image-to-100kb/\">Compress Image to 100KB</a><a href=\"/tools/image-compressor/\">Image Compressor</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js"}];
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
        <title>HEIC to JPG — Convert iPhone Photos Free | GetToolKaro</title>
        <meta name="description" content={"Convert HEIC to JPG free online. Turn iPhone HEIC photos into JPG files that open everywhere, right in your browser. No sign-up and no uploads."} />
        <meta name="keywords" content={"heic to jpg, convert heic to jpg, heic to jpg online free, iphone photo to jpg, heic converter"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/heic-to-jpg/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"HEIC to JPG \u2014 Convert iPhone Photos Free"} />
        <meta property="og:description" content={"Convert HEIC to JPG free online. Turn iPhone HEIC photos into JPG files that open everywhere, right in your browser. No sign-up and no uploads."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/heic-to-jpg/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"HEIC to JPG \u2014 GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"HEIC to JPG \u2014 Convert iPhone Photos Free"} />
        <meta name="twitter:description" content={"Convert HEIC to JPG free online. Turn iPhone HEIC photos into JPG files that open everywhere, right in your browser. No sign-up and no uploads."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "HEIC to JPG", "url": "https://gettoolskaro.com/tools/heic-to-jpg/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "dateModified": "2026-12-17", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert HEIC to JPG free online. Turn iPhone HEIC photos into JPG files that open everywhere, right in your browser. No sign-up and no uploads."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert HEIC to JPG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose your HEIC photo and press Convert. The JPG version downloads to your device."}}, {"@type": "Question", "name": "Will the JPG lose quality?", "acceptedAnswer": {"@type": "Answer", "text": "The JPG is saved at high quality, so it looks almost the same as the original HEIC photo."}}, {"@type": "Question", "name": "Are my iPhone photos uploaded?", "acceptedAnswer": {"@type": "Answer", "text": "No. The conversion happens in your browser, so your photos stay private on your device."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools", "item": "https://gettoolskaro.com/tools/"}, {"@type": "ListItem", "position": 3, "name": "HEIC to JPG", "item": "https://gettoolskaro.com/tools/heic-to-jpg/"}]}) }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
