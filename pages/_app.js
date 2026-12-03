import Script from 'next/script';

const HEADER = "<header class=\"site\"><div class=\"wrap\">\n<a class=\"logo\" href=\"/\"><img class=\"logo-img\" src=\"/logo.png\" alt=\"ToolKaro logo\">Tool<span>Karo</span></a>\n<nav class=\"main\">\n<a href=\"/\">Home</a><a href=\"/dashboard/\">Dashboard</a><a href=\"#tools\">Tools</a><a href=\"/blog/\">Blog</a><a href=\"/about/\">About</a><a href=\"/contact/\">Contact</a>\n</nav></div></header>";
const FOOTER = "<footer class=\"site\"><div class=\"wrap\">\n<div class=\"cols\">\n<div><h4>Calculators</h4><ul>\n<li><a href=\"/tools/age-calculator/\">Age Calculator</a></li>\n<li><a href=\"/tools/bmi-calculator/\">BMI Calculator</a></li>\n<li><a href=\"/tools/percentage-calculator/\">Percentage Calculator</a></li>\n<li><a href=\"/tools/loan-calculator/\">Loan EMI Calculator</a></li>\n<li><a href=\"/tools/days-calculator/\">Days Calculator</a></li></ul></div>\n<div><h4>Converters & Text</h4><ul>\n<li><a href=\"/tools/unit-converter/\">Unit Converter</a></li>\n<li><a href=\"/tools/word-counter/\">Word Counter</a></li>\n<li><a href=\"/tools/case-converter/\">Case Converter</a></li>\n<li><a href=\"/tools/password-generator/\">Password Generator</a></li></ul></div>\n<div><h4>Image Tools</h4><ul>\n<li><a href=\"/tools/image-compressor/\">Image Compressor</a></li>\n<li><a href=\"/tools/image-resizer/\">Image Resizer</a></li>\n<li><a href=\"/tools/image-converter/\">Image Converter</a></li></ul></div>\n<div><h4>Site</h4><ul>\n<li><a href=\"/blog/\">Blog</a></li>\n<li><a href=\"/about/\">About Us</a></li>\n<li><a href=\"/contact/\">Contact</a> · <a href=\"/privacy-policy/\">Privacy Policy</a></li>\n<li><a href=\"sitemap.xml\">Sitemap</a></li></ul></div>\n</div>\n<div class=\"fine\">© 2026 ToolKaro — Free online tools for everyday tasks. All tools run privately in your browser.</div>\n</div></footer>";

export default function App({ Component, pageProps }) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: HEADER }} />
      <Component {...pageProps} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER }} />
      <Script src="/tools.js" strategy="afterInteractive" />
    </>
  );
}
