import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Password Generator</div>\n<h1 class=\"page\">Password Generator — Create Strong Passwords</h1>\n<p class=\"lede\">Generate strong, random passwords in one click. Passwords are created securely on your own device — they never leave your browser.</p>\n<p>For the next step, try the free <a href=\"/tools/word-counter/\">Word Counter</a> or the <a href=\"/tools/case-converter/\">Case Converter</a>, and read our guide <a href=\"/blog/best-browser-extensions/\">10 Best Free Browser Extensions for Everyone</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<label for=\"pw-len\">Password length</label>\n<input type=\"number\" id=\"pw-len\" value=\"16\" min=\"6\" max=\"64\">\n<label class=\"check\"><input type=\"checkbox\" id=\"pw-lower\" checked> Lowercase letters (a–z)</label>\n<label class=\"check\"><input type=\"checkbox\" id=\"pw-upper\" checked> Uppercase letters (A–Z)</label>\n<label class=\"check\"><input type=\"checkbox\" id=\"pw-num\" checked> Numbers (0–9)</label>\n<label class=\"check\"><input type=\"checkbox\" id=\"pw-sym\" checked> Symbols (!@#$%…)</label>\n<button class=\"btn\" id=\"pw-btn\" type=\"button\">Generate new password</button>\n<button class=\"btn alt\" id=\"pw-copy\" type=\"button\" style=\"display:none\">Copy password</button>\n<div class=\"result\" id=\"pw-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Password Generator</h2>\n<ol>\n<li>Choose a length — 16 characters or more is recommended.</li>\n<li>Tick the character types you want (all four is strongest).</li>\n<li>Click “Generate new password”, then copy it into the site you are signing up for and your password manager.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Why Random Passwords Matter</h2>\n<p>Most account hacks do not involve clever hacking — they reuse passwords leaked from other websites, or guess common choices like birthdays and “password123”. A unique, random 16-character password is effectively unguessable, and using a different one for every account means one leak cannot unlock the rest of your life.</p>\n<p>This generator uses your browser's built-in cryptographic random generator, the same technology security software relies on. Because everything happens on your device, the password exists only where you can see it. For the full method — including how to handle passwords you must type by hand — read our <a href=\"/blog/strong-password-guide/\">strong password guide</a>.</p>\n</section>\n<section class=\"block\">\n<h2>Password Generator FAQs</h2>\n<div class=\"faq\"><h3>What makes a password strong?</h3><p>Length matters most: use at least 14–16 characters with a mix of lowercase, uppercase, numbers and symbols, and never reuse the same password on two sites.</p></div>\n<div class=\"faq\"><h3>Are passwords from this generator stored anywhere?</h3><p>No. Passwords are generated inside your browser using your device's secure random number generator. They are never sent to or stored on any server.</p></div>\n<div class=\"faq\"><h3>How should I remember strong passwords?</h3><p>Use a reputable password manager, or write passwords down and keep the paper somewhere physically safe. Read our strong password guide for a memorable-passphrase method.</p></div>\n<div class=\"faq\"><h3>Is this a random password generator?</h3><p>Yes — this is a random password generator: every password is created on your device from secure random values, so no two generated passwords are alike.</p></div>\n<div class=\"faq\"><h3>Is this a strong password generator?</h3><p>Yes — it is a strong password generator by default: long passwords mixing upper- and lowercase letters, numbers and symbols. Longer passwords are far harder to guess, so choose 16 characters or more for important accounts.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/days-calculator/\">Days Calculator</a>\n</div></section>\n</div>";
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
        <title>Password Generator — Create Strong Passwords | GetToolKaro</title>
        <meta name="description" content={"Free password generator. Create strong, random passwords with letters, numbers and symbols — generated securely on your own device, never sent anywhere."} />
        <meta name="keywords" content={"password generator, strong password generator, random password generator, secure password, create password online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/password-generator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Password Generator — Strong & Random"} />
        <meta property="og:description" content={"Generate strong random passwords on your own device. Free, private, instant."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/password-generator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Password Generator — Strong & Random"} />
        <meta name="twitter:description" content={"Generate strong random passwords on your own device. Free, private, instant."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Password Generator\",\"url\":\"https://gettoolskaro.com/tools/password-generator/\",\"applicationCategory\":\"SecurityApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What makes a password strong?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Length matters most: use at least 14–16 characters with a mix of lowercase, uppercase, numbers and symbols, and never reuse the same password on two sites.\"}},{\"@type\":\"Question\",\"name\":\"Are passwords from this generator stored anywhere?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Passwords are generated inside your browser using your device's secure random number generator. They are never sent to or stored on any server.\"}},{\"@type\":\"Question\",\"name\":\"How should I remember strong passwords?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Use a reputable password manager, or write passwords down and keep the paper somewhere physically safe. Read our strong password guide for a memorable-passphrase method.\"}},{\"@type\":\"Question\",\"name\":\"Is this a random password generator?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this is a random password generator: every password is created on your device from secure random values, so no two generated passwords are alike.\"}},{\"@type\":\"Question\",\"name\":\"Is this a strong password generator?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — it is a strong password generator by default: long passwords mixing upper- and lowercase letters, numbers and symbols. Longer passwords are far harder to guess, so choose 16 characters or more for important accounts.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Password Generator\",\"item\":\"https://gettoolskaro.com/tools/password-generator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
