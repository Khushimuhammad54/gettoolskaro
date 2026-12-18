import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › Privacy Policy</div>\n<h1 class=\"page\">Privacy Policy</h1>\n<section class=\"block\">\n<p><b>Last updated: 18 December 2026</b></p>\n<h2 style=\"margin-top:16px\">Local processing and storage</h2>\n<p>File conversions and calculations run on your device. Your browser can store notes, favourites, recent tools, expenses and career drafts on this device. Clear site data to remove them. Avoid saving private information on shared devices.</p>\n<h2 style=\"margin-top:16px\">Online Tools</h2>\n<p>Currency, DNS, domain registration, dictionary, translation, job search, link and download tools use online services. Your query, text or URL can be sent to those providers. Some tools load scripts, language packs and images from third parties, which receive connection information. Avoid entering private data into online tools.</p>\n<h2 style=\"margin-top:16px\">Ratings and Comments</h2>\n<p>Ratings and comments connect to Supabase only after you select Load ratings and comments. Each tool page lets visitors leave a star rating and a comment. If you post one, the name you enter and your comment are stored in our database (Supabase) and shown publicly on that tool's page, so please do not include private information in a comment. Ratings are stored without any name. To have a comment removed, contact us through the Contact page.</p>\n<h2 style=\"margin-top:16px\">Information We May Collect</h2>\n<p>Our host may record IP addresses and pages visited for security and maintenance.</p>\n<h2 style=\"margin-top:16px\">Cookies</h2>\n<p>We use Google Analytics to measure page visits, approximate location and device type; Google may use cookies for this. In the EEA, UK and Switzerland analytics stays off until you allow it. Everywhere else it is on by default, and you can turn it off any time with the analytics toggle in the footer; your choice is remembered on your device. Advertising cookies stay denied unless advertising is enabled and you consent where required.</p>\n<h2 style=\"margin-top:16px\">Advertising and Google AdSense</h2><p>GetToolKaro may show advertising through Google AdSense to keep the tools free. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to GetToolKaro and other sites on the internet. You may opt out of personalised advertising by visiting <a href=\"https://policies.google.com/technologies/ads\" rel=\"nofollow\">Google Ads Settings</a>, or opt out of third-party vendor cookies at <a href=\"https://youradchoices.com/\" rel=\"nofollow\">YourAdChoices</a>. Advertising providers may receive connection and page information. Online tools can send the queries described above to their service providers. Avoid entering private information into online tools or public comments.</p><h2 style=\"margin-top:16px\">Children's Privacy</h2><p>GetToolKaro is a general-audience tools website and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.</p><h2 style=\"margin-top:16px\">Contact Us About Privacy</h2><p>Questions about this policy? Email <a href=\"mailto:muhammad.bscs@gmail.com\">muhammad.bscs@gmail.com</a> or use the <a href=\"/contact/\">Contact page</a>. See also our <a href=\"/terms/\">Terms and Conditions</a> and <a href=\"/disclaimer/\">Disclaimer</a>.</p><h2 style=\"margin-top:16px\">External Links</h2>\n<p>Our pages may link to other websites. We are not responsible for the privacy practices of external sites.</p>\n<h2 style=\"margin-top:16px\">Changes</h2>\n<p>We may update this policy from time to time. The current version will always be available on this page.</p>\n</section>\n</div>";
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
        <title>Privacy Policy | GetToolKaro</title>
        <meta name="description" content={"GetToolKaro privacy policy: all tools run in your browser. We do not collect, upload or store your text, images, dates or generated passwords."} />
        <meta name="keywords" content={"privacy policy, toolkaro privacy policy, data privacy"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/privacy-policy/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Privacy Policy"} />
        <meta property="og:description" content={"GetToolKaro privacy policy: all tools run in your browser. We do not collect, upload or store your text, images, dates or generated passwords."} />
        <meta property="og:url" content={"https://gettoolskaro.com/privacy-policy/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Privacy Policy — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Privacy Policy"} />
        <meta name="twitter:description" content={"GetToolKaro privacy policy: all tools run in your browser. We do not collect, upload or store your text, images, dates or generated passwords."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/privacy-policy/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
