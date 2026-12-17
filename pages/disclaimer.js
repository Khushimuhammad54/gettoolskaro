import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> \u203a Disclaimer</div>\n<h1 class=\"page\">Disclaimer \u2014 Please Read Before You Rely on a Result</h1>\n<section class=\"block\">\n<p><b>Last updated: 17 December 2026</b></p>\n<h2 style=\"margin-top:16px\">General Information Only</h2>\n<p>All tools, calculators, converters and guides on GetToolKaro are provided for general information and everyday convenience. They are not financial, legal, medical, tax or other professional advice. For decisions that matter \u2014 a loan, a job application, a health question, an official document \u2014 check the result with a qualified professional or the official source.</p>\n<h2 style=\"margin-top:16px\">Accuracy</h2>\n<p>We test our tools carefully, but we cannot guarantee that every result is complete or error-free. Exchange rates come from public sources and change during the day; banks and money changers may offer different rates. Health figures such as BMI are rough guides, not a diagnosis. Always verify important numbers before you act on them.</p>\n<h2 style=\"margin-top:16px\">Your Files and Content</h2>\n<p>Tools run in your browser, so your files stay on your device. Keep backups: if a conversion goes wrong, your original file is your safety copy. You are responsible for having the right to use any file, image, video or text you process with our tools.</p>\n<h2 style=\"margin-top:16px\">Copyright Reminder</h2>\n<p>Some tools can save images or thumbnails from a link. Only download content that is yours, is in the public domain, or that you have permission to use. GetToolKaro does not host or redistribute other people's content, and we are not responsible for how visitors use downloaded material.</p>\n<h2 style=\"margin-top:16px\">External Links and Ads</h2>\n<p>Guides may link to external websites, and the site may show advertising, including Google AdSense ads. We do not control or endorse external sites, products or advertiser claims. See our <a href=\"/privacy-policy/\">Privacy Policy</a> for how advertising cookies work.</p>\n<h2 style=\"margin-top:16px\">No Warranty</h2>\n<p>GetToolKaro is provided \"as is\", free of charge, without warranties of any kind. To the fullest extent allowed by law we are not liable for losses arising from using the site. These points sit alongside our <a href=\"/terms/\">Terms and Conditions</a>.</p>\n<h2 style=\"margin-top:16px\">Contact</h2>\n<p>Spotted an error in a tool or guide? Tell us at <a href=\"mailto:muhammad.bscs@gmail.com\">muhammad.bscs@gmail.com</a> or through the <a href=\"/contact/\">Contact page</a> and we will fix it.</p>\n</section>\n</div>";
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
        <title>Disclaimer | GetToolKaro</title>
        <meta name="description" content={"GetToolKaro disclaimer: tools and guides are for general information, results are estimates, and downloaded content must be yours or permitted."} />
        <meta name="keywords" content={"disclaimer, gettoolskaro"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/disclaimer/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Disclaimer"} />
        <meta property="og:description" content={"GetToolKaro disclaimer: tools and guides are for general information, results are estimates, and downloaded content must be yours or permitted."} />
        <meta property="og:url" content={"https://gettoolskaro.com/disclaimer/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Disclaimer | GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Disclaimer"} />
        <meta name="twitter:description" content={"GetToolKaro disclaimer: tools and guides are for general information, results are estimates, and downloaded content must be yours or permitted."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/disclaimer/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Disclaimer | GetToolKaro\", \"url\": \"https://gettoolskaro.com/disclaimer/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
