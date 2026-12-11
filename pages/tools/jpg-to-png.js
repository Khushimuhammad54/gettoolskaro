import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › JPG to PNG</div>\n<h1 class=\"page\">JPG to PNG — Convert JPG Images to PNG</h1>\n<p class=\"lede\">Convert JPG to PNG and turn JPG photos into PNG images with lossless quality — free, online, with no sign-up and no uploads. Perfect for logos, screenshots and images you plan to edit again. For the full method, read our guide: <a href=\"/blog/how-to-convert-jpg-to-png/\">How to Convert JPG to PNG Online Free</a>.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/image-converter/\">Image Converter</a> and <a href=\"/tools/png-to-jpg/\">PNG to JPG</a> help with the rest — see our guide <a href=\"/blog/how-to-convert-jpg-to-png/\">How to Convert JPG to PNG Online Free</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"iv-file\">Choose an image</label>\n<input type=\"file\" id=\"iv-file\" accept=\"image/jpeg,.jpg,.jpeg\">\n<p id=\"iv-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<label for=\"iv-type\">Convert to</label>\n<select id=\"iv-type\">\n<option value=\"image/png\" selected>PNG</option><option value=\"image/jpeg\">JPG</option><option value=\"image/webp\">WebP</option>\n</select>\n<button class=\"btn\" id=\"iv-btn\" type=\"button\">Convert image</button>\n<div class=\"result\" id=\"iv-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Convert JPG to PNG</h2>\n<p>Select a JPG image, make sure PNG is selected as the target format, and press Convert image. Your JPG is converted in your browser and the PNG downloads instantly. Nothing is uploaded to any server.</p>\n</section>\n<section class=\"block\">\n<h2>JPG vs PNG — Which One Do You Need?</h2>\n<p><b>JPG</b> is the universal photo format: small files, works everywhere, but no transparency and slight quality loss each time you re-save. <b>PNG</b> is lossless and supports transparent backgrounds — perfect for logos, icons and screenshots — but photo files can be several times larger than JPG.</p>\n</section>\n<section class=\"block\">\n<h2>JPG to PNG — Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>How do I convert JPG to PNG?</h3><p>Choose a JPG image, make sure PNG is selected, and press Convert image. The PNG downloads instantly.</p></div>\n<div class=\"faq\"><h3>Will my PNG keep transparency?</h3><p>A JPG has no transparency to keep — JPG files cannot store transparent areas. The converted PNG will have a solid background where the JPG had colour.</p></div>\n<div class=\"faq\"><h3>Is the converted PNG bigger than the JPG?</h3><p>Usually yes. PNG is lossless, so the same photo saved as PNG is several times larger than the JPG. Convert to PNG when you need quality or editing, not when you need a small file.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/png-to-jpg/\">PNG to JPG</a><a href=\"/tools/image-to-jpg/\">Image to JPG</a><a href=\"/tools/image-compressor/\">Image Compressor</a></div>\n</section>\n</div>";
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
        <title>JPG to PNG — Convert JPG to PNG Free Online | GetToolKaro</title>
        <meta name="description" content={"Convert JPG to PNG free online: turn JPG photos into lossless PNG images in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta name="keywords" content={"jpg to png, convert jpg to png, jpg to png online, jpg to png free, jpeg to png, convert jpg image to png"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/jpg-to-png/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"JPG to PNG — Convert JPG to PNG Free Online"} />
        <meta property="og:description" content={"Convert JPG to PNG free online: turn JPG photos into lossless PNG images in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/jpg-to-png/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"JPG to PNG — Convert JPG to PNG Free Online"} />
        <meta name="twitter:description" content={"Convert JPG to PNG free online: turn JPG photos into lossless PNG images in seconds, right in your browser. No sign-up, no uploads — private and free."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "JPG to PNG", "url": "https://gettoolskaro.com/tools/jpg-to-png/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert JPG to PNG free online: turn JPG photos into lossless PNG images in seconds, right in your browser. No sign-up, no uploads — private and free."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert JPG to PNG?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a JPG image, make sure PNG is selected, and press Convert image. The PNG downloads instantly."}}, {"@type": "Question", "name": "Will my PNG keep transparency?", "acceptedAnswer": {"@type": "Answer", "text": "A JPG has no transparency to keep — JPG files cannot store transparent areas. The converted PNG will have a solid background where the JPG had colour."}}, {"@type": "Question", "name": "Is the converted PNG bigger than the JPG?", "acceptedAnswer": {"@type": "Answer", "text": "Usually yes. PNG is lossless, so the same photo saved as PNG is several times larger than the JPG. Convert to PNG when you need quality or editing, not when you need a small file."}}]}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "JPG to PNG", "item": "https://gettoolskaro.com/tools/jpg-to-png/"}]}) }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
