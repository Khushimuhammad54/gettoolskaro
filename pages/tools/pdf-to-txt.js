import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › PDF to TXT</div>\n<h1 class=\"page\">PDF to TXT</h1>\n<p class=\"lede\">Extract the text from any PDF as a plain .txt file.</p>\n<div class=\"toolbox\">\n<label for=\"pt-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"pt-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Extract Text</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Convert PDF to TXT</summary>\n<p>Choose a document and press Extract Text. The text of every page is read in your browser and shown on the page, ready to copy or download as a .txt file. Nothing is uploaded to any server. Scanned, image-only documents contain no text to extract — for those, use OCR first. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Convert PDF to TXT — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I convert PDF to TXT?</h3><p>Choose a document and press Extract Text. The text of every page is read in your browser and shown on the page, with a download link for a .txt file.</p></div>\n<div class=\"faq\"><h3>Will the extracted text keep the layout?</h3><p>No. TXT is plain text, so fonts, columns and images are not kept — only the words, in reading order. For formatted documents, use the document to Word converter instead.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The conversion happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Example and tips</h2><p>TXT is best when you only need the words: notes, quotes, or text for another app. Layout, tables and images are not kept. Tip: for a scanned PDF with no text layer, use OCR first, then extract the text.</p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/blog/how-to-convert-pdf-to-txt/\">How to Convert PDF to TXT</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Convert PDF to TXT Online Free | GetToolsKaro</title>
        <meta name="description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/pdf-to-txt/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Convert PDF to TXT Online Free"} />
        <meta property="og:description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/pdf-to-txt/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Convert PDF to TXT Online Free — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Convert PDF to TXT Online Free"} />
        <meta name="twitter:description" content={"Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", "name": "PDF to TXT", "url": "https://gettoolskaro.com/tools/pdf-to-txt/", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "description": "Convert PDF to TXT free online — extract the text from any PDF into a plain text file. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I convert PDF to TXT?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Extract Text. The text of every page is read in your browser and shown on the page, with a download link for a .txt file."}}, {"@type": "Question", "name": "Will the extracted text keep the layout?", "acceptedAnswer": {"@type": "Answer", "text": "No. TXT is plain text, so fonts, columns and images are not kept — only the words, in reading order. For formatted documents, use the PDF to Word converter instead."}}, {"@type": "Question", "name": "Why did my PDF produce no text?", "acceptedAnswer": {"@type": "Answer", "text": "Some PDFs are scanned images with no text layer. This tool can only extract text that exists in the file; for scanned pages, use the OCR PDF tool first."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "PDF to TXT", "item": "https://gettoolskaro.com/tools/pdf-to-txt/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/pdf-to-txt/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolsKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
