import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> \u203a Terms and Conditions</div>\n<h1 class=\"page\">Terms and Conditions \u2014 Using GetToolKaro</h1>\n<section class=\"block\">\n<p><b>Last updated: 17 December 2026</b></p>\n<h2 style=\"margin-top:16px\">1. About These Terms</h2>\n<p>Welcome to GetToolKaro (gettoolskaro.com), a free collection of online tools and guides run by Khushi Muhammad, Lahore, Punjab, Pakistan. By using this website you agree to these Terms and Conditions. If you do not agree, please do not use the site.</p>\n<h2 style=\"margin-top:16px\">2. Free Tools, No Account</h2>\n<p>Every tool on GetToolKaro is free and needs no sign-up. Tools run in your own web browser, so your files and text stay on your device. We may add, change or remove tools at any time to improve the service.</p>\n<h2 style=\"margin-top:16px\">3. Acceptable Use</h2>\n<p>You agree to use GetToolKaro only for lawful purposes. You must not use the tools to process content you have no right to use, to infringe copyright, to create spam or scams, or to harm other people or websites. You are responsible for the content you enter into the tools and for how you use the results.</p>\n<h2 style=\"margin-top:16px\">4. Your Content</h2>\n<p>Content you create with our tools \u2014 documents, images, calculations and text \u2014 belongs to you. Because processing happens on your device, we do not receive, store or claim any rights over it. Comments you post publicly on tool pages remain your responsibility; do not post private information.</p>\n<h2 style=\"margin-top:16px\">5. Accuracy of Results</h2>\n<p>We work hard to keep every tool accurate, but results are provided \"as is\" without any warranty. Calculator, converter and currency results are estimates for general information, not financial, legal, medical or professional advice. Always double-check important figures before relying on them. See our <a href=\"/disclaimer/\">Disclaimer</a>.</p>\n<h2 style=\"margin-top:16px\">6. Advertising</h2>\n<p>GetToolKaro may display advertising, including through Google AdSense, to keep the tools free. Advertisers are responsible for their own products and claims. How advertising cookies work is explained in our <a href=\"/privacy-policy/\">Privacy Policy</a>.</p>\n<h2 style=\"margin-top:16px\">7. Intellectual Property</h2>\n<p>The GetToolKaro name, logo, website design, tool code and blog articles belong to GetToolKaro unless stated otherwise. You may link to our pages and share our guides with credit. You may not copy the site or its tools to republish them as your own.</p>\n<h2 style=\"margin-top:16px\">8. External Links</h2>\n<p>Our guides link to outside websites for references and further reading. We are not responsible for the content or privacy practices of external sites.</p>\n<h2 style=\"margin-top:16px\">9. Limitation of Liability</h2>\n<p>To the fullest extent allowed by law, GetToolKaro is not liable for any loss or damage arising from using the site or relying on tool results, including lost files, missed deadlines or incorrect calculations. Keep your own backups of important files.</p>\n<h2 style=\"margin-top:16px\">10. Changes to These Terms</h2>\n<p>We may update these terms from time to time. The current version always lives on this page, with the date at the top. Continuing to use GetToolKaro after a change means you accept the updated terms.</p>\n<h2 style=\"margin-top:16px\">11. Contact</h2>\n<p>Questions about these terms? Email <a href=\"mailto:muhammad.bscs@gmail.com\">muhammad.bscs@gmail.com</a> or use the <a href=\"/contact/\">Contact page</a>.</p>\n</section>\n</div>";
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
        <title>Terms and Conditions | GetToolKaro</title>
        <meta name="description" content={"Read the GetToolKaro terms and conditions: free browser tools, acceptable use, accuracy of results, advertising and your rights as a visitor."} />
        <meta name="keywords" content={"terms, gettoolskaro"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/terms/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Terms and Conditions"} />
        <meta property="og:description" content={"Read the GetToolKaro terms and conditions: free browser tools, acceptable use, accuracy of results, advertising and your rights as a visitor."} />
        <meta property="og:url" content={"https://gettoolskaro.com/terms/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Terms and Conditions | GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Terms and Conditions"} />
        <meta name="twitter:description" content={"Read the GetToolKaro terms and conditions: free browser tools, acceptable use, accuracy of results, advertising and your rights as a visitor."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/terms/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Terms and Conditions | GetToolKaro\", \"url\": \"https://gettoolskaro.com/terms/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
