import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Compress PDF</div>\n<h1 class=\"page\">Compress PDF</h1>\n<p class=\"lede\">Shrink your PDF file size in seconds, right in your browser.</p>\n<div class=\"toolbox\">\n<label for=\"cmp-file\">Choose a PDF file</label>\n<input type=\"file\" id=\"cmp-file\" accept=\"application/pdf,.pdf\">\n<button class=\"btn\" id=\"tk-process\" type=\"button\">Compress PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to Compress PDF Online</summary>\n<p>Choose a document and press Compress PDF. GetToolsKaro re-saves the file in your browser with optimised object streams and strips the document metadata, then shows you the original and new file sizes so you can see exactly what was saved. Nothing is uploaded to any server, so private documents stay private. A PDF that is already well optimised may shrink very little — the tool tells you the before and after sizes. Password-protected documents cannot be processed.</p>\n</details>\n<details class=\"guide-panel\"><summary>Compress PDF Online — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>How do I compress a PDF online?</h3><p>Choose a document and press Compress PDF. GetToolsKaro re-saves it in your browser with optimised object streams and stripped metadata, then shows the original and new sizes with a download link for the smaller file.</p></div>\n<div class=\"faq\"><h3>Will compressing reduce my PDF quality?</h3><p>No — this tool re-saves the file without changing the text or images, so quality stays the same. Already-optimised documents may shrink very little, and the tool shows you the before and after sizes so you can judge the result.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded anywhere?</h3><p>No. The compression happens entirely inside your browser on your own device. Your documents never leave your phone or computer.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" lang=\"ur-Latn\"><h2>Urdu mein sawal jawab</h2><div class=\"faq\"><h3>PDF compress kaise karein?</h3><p>Upar apni PDF file select karein. Phir “Compress PDF” dabayein. Tool purana aur naya size dikhaye ga. Phir chhoti file download kar lein.</p></div><div class=\"faq\"><h3>Kya PDF ki quality kam ho jati hai?</h3><p>Nahi. Ye tool text aur images change nahi karta. Agar PDF pehle se optimized ho to size bohat kam nahi hoga.</p></div><div class=\"faq\"><h3>Kya meri PDF upload hoti hai?</h3><p>Nahi. PDF aap ke browser mein process hoti hai. File aap ke phone ya computer par rehti hai.</p></div></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-merger/\">Merge PDF</a><a href=\"/tools/organize-pdf/\">Organize PDF</a><a href=\"/tools/remove-pages/\">Remove Pages from PDF</a><a href=\"/blog/how-to-compress-pdf/\">How to Compress a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src": "/vendor/pdf-lib.min.js"}];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Compress PDF — Reduce PDF File Size Free | GetToolsKaro</title>
        <meta name="description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/compress-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Compress PDF — Reduce PDF File Size Free"} />
        <meta property="og:description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/compress-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Compress PDF — Reduce PDF File Size Free — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Compress PDF — Reduce PDF File Size Free"} />
        <meta name="twitter:description" content={"Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "WebPage", "name": "Compress PDF", "url": "https://gettoolskaro.com/tools/compress-pdf/", "description": "Compress PDF online free — shrink your PDF file size in seconds, right in your browser. No sign-up, no uploads, your files stay private."}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How do I compress a PDF online?", "acceptedAnswer": {"@type": "Answer", "text": "Choose a PDF file and press Compress PDF. GetToolsKaro re-saves it in your browser with optimised object streams and stripped metadata, then shows the original and new sizes with a download link for the smaller file."}}, {"@type": "Question", "name": "Will compressing reduce my PDF quality?", "acceptedAnswer": {"@type": "Answer", "text": "No — this tool re-saves the file without changing the text or images, so quality stays the same. Already-optimised PDFs may shrink very little, and the tool shows you the before and after sizes so you can judge the result."}}, {"@type": "Question", "name": "Is my PDF uploaded anywhere?", "acceptedAnswer": {"@type": "Answer", "text": "No. The compression happens entirely inside your browser on your own device. Your documents never leave your phone or computer."}}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://gettoolskaro.com/"}, {"@type": "ListItem", "position": 2, "name": "Tools Dashboard", "item": "https://gettoolskaro.com/dashboard/"}, {"@type": "ListItem", "position": 3, "name": "Compress PDF", "item": "https://gettoolskaro.com/tools/compress-pdf/"}]}) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"url\": \"https://gettoolskaro.com/tools/compress-pdf/\", \"author\": {\"@type\": \"Person\", \"name\": \"Khushi Muhammad\", \"url\": \"https://gettoolskaro.com/about/\", \"jobTitle\": \"Founder, GetToolsKaro\"}, \"speakable\": {\"@type\": \"SpeakableSpecification\", \"cssSelector\": [\"h1\", \".lede\"]}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
