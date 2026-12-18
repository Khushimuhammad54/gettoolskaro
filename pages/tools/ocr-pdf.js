import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › OCR PDF</div>\n<h1 class=\"page\">OCR PDF</h1>\n<p class=\"lede\">Turn a scanned PDF into a searchable PDF with a text layer.</p>\n<div class=\"toolbox\">\n<label for=\"oc-file\">Choose a scanned PDF file</label>\n<input type=\"file\" id=\"oc-file\" accept=\"application/pdf,.pdf\">\n<label for=\"oc-lang\">Language printed in the PDF</label>\n<select id=\"oc-lang\">\n<option value=\"eng\" selected>English</option>\n<option value=\"urd\">Urdu</option>\n<option value=\"eng+urd\">English + Urdu</option>\n</select>\n<p style=\"margin-top:8px\">Up to 5 pages are OCRed at a time. The OCR engine loads only when you press the button — the first use downloads the language pack (a few MB).</p>\n<button class=\"btn\" id=\"tk-process\" type=\"button\">OCR &amp; Download Searchable PDF</button>\n<div class=\"result\" id=\"tk-out\"></div>\n<label for=\"oc-text\" style=\"margin-top:14px\">Extracted text</label>\n<textarea id=\"oc-text\" rows=\"8\" placeholder=\"The text read from your PDF will appear here…\"></textarea>\n</div>\n<details class=\"guide-panel\"><summary>How to OCR PDF Online</summary>\n<p>Choose your scanned PDF and the language printed in it, then press OCR &amp; Download Searchable PDF. A real OCR (optical character recognition) engine runs inside your browser, reads the words off each page. And rebuilds the document with an invisible text layer over the page images — so you can search, select and copy the text. The searchable PDF downloads instantly. Everything happens on your own device — your file is never uploaded to a server.</p>\n</details>\n<details class=\"guide-panel\"><summary>OCR PDF — Frequently Asked Questions</summary>\n<div class=\"faq\"><h3>What is a searchable PDF?</h3><p>A searchable PDF looks exactly like the original scan. But it has a hidden layer of recognised text underneath each page image. That makes the text findable with Ctrl+F and copyable, just like a normal document.</p></div>\n<div class=\"faq\"><h3>How many pages can I OCR?</h3><p>Up to 5 pages at a time, to keep the work fast on phones and slower computers. For a longer document, split it first with our Split PDF tool and OCR each part.</p></div>\n<div class=\"faq\"><h3>Is my PDF uploaded to a server?</h3><p>No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library. Your document itself is never sent anywhere. Password-protected documents cannot be OCRed.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/image-to-text/\">Image to Text (OCR)</a><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/scan-to-pdf/\">Scan to PDF</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a><a href=\"/blog/how-to-ocr-pdf/\">How to OCR a PDF</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"/vendor/pdf-lib.min.js"},{"src":"/vendor/pdf.min.js"}];
const TESSERACT_SRC = "https://cdn.jsdelivr.net/npm/tesseract.js@5.0.5/dist/tesseract.min.js";
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>OCR PDF Online — Make Scanned PDF Searchable | GetToolKaro</title>
        <meta name="description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta name="keywords" content={"ocr pdf, ocr pdf online, make pdf searchable, scanned pdf to searchable pdf, pdf ocr free"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/ocr-pdf/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"OCR PDF Online — Make Scanned PDF Searchable"} />
        <meta property="og:description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/ocr-pdf/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"OCR PDF Online — Make Scanned PDF Searchable — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"OCR PDF Online — Make Scanned PDF Searchable"} />
        <meta name="twitter:description" content={"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"OCR PDF\", \"url\": \"https://gettoolskaro.com/tools/ocr-pdf/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"dateModified\": \"2026-12-17\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"OCR PDF online free: turn a scanned PDF into a searchable PDF with a hidden text layer. Runs in your browser — no uploads, no sign-up.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is a searchable PDF?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A searchable PDF looks exactly like the original scan, but it has a hidden layer of recognised text underneath each page image. That makes the text findable with Ctrl+F and copyable, just like a normal document.\"}}, {\"@type\": \"Question\", \"name\": \"How many pages can I OCR?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Up to 5 pages at a time, to keep the work fast on phones and slower computers. For a longer document, split it first with our Split PDF tool and OCR each part.\"}}, {\"@type\": \"Question\", \"name\": \"Is my PDF uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library — your PDF itself is never sent anywhere. Password-protected PDFs cannot be OCRed.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"OCR PDF\",\"item\":\"https://gettoolskaro.com/tools/ocr-pdf/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
