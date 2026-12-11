import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Image to Text (OCR)</div>\n<h1 class=\"page\">Image to Text — Extract Text from a Photo</h1>\n<p class=\"lede\">Turn a photo of a document, a screenshot or a page from a book into editable text — no typing it out by hand. English and Urdu supported. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-extract-text-from-image/\">how to Extract Text From an Image (OCR)</a>.</p>\n<p>If this is one step in a bigger job, the free <a href=\"/tools/pdf-to-word/\">PDF to Word</a> and <a href=\"/tools/word-counter/\">Word Counter</a> help with the rest — see our guide <a href=\"/blog/how-to-extract-text-from-image/\">How to Extract Text From an Image (OCR)</a> for the full workflow.</p>\n<div class=\"toolbox\">\n<label for=\"ocr-file\">Choose an image (photo, screenshot, scan)</label>\n<input type=\"file\" id=\"ocr-file\" accept=\"image/*\">\n<label for=\"ocr-lang\">Language printed in the image</label>\n<select id=\"ocr-lang\">\n<option value=\"eng\">English</option>\n<option value=\"urd\">Urdu</option>\n<option value=\"eng+urd\">English + Urdu</option>\n</select>\n<button class=\"btn\" id=\"ocr-btn\" type=\"button\">Extract Text</button>\n<button class=\"btn alt\" id=\"ocr-sample\" type=\"button\">Try a sample image</button>\n<div class=\"result\" id=\"ocr-out\"></div>\n<label for=\"ocr-text\" style=\"margin-top:14px\">Extracted text</label>\n<textarea id=\"ocr-text\" rows=\"10\" placeholder=\"The text from your image will appear here…\"></textarea>\n<button class=\"btn alt\" id=\"ocr-copy\" type=\"button\">Copy text</button>\n<button class=\"btn alt\" id=\"ocr-dl\" type=\"button\">Download as .txt</button>\n</div>\n<section class=\"block\">\n<h2>How the Image to Text Works</h2>\n<p>Pick an image and the language printed in it, then press Extract Text. A real OCR (optical character recognition) engine runs inside your browser and reads the words out of the picture. The first use of a language downloads that language's reading pack (a few MB) — after that it is quick. Your image is processed on your own device and is never uploaded.</p>\n</section>\n<section class=\"block\">\n<h2>Image to Text FAQs</h2>\n<div class=\"faq\"><h3>How does Image to Text work?</h3><p>Choose a photo or screenshot, pick the language printed in it, and press Extract Text. An OCR engine runs inside your browser and reads the words out of the picture into an editable text box.</p></div>\n<div class=\"faq\"><h3>Is my image uploaded to a server?</h3><p>No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library — your image itself is never sent anywhere.</p></div>\n<div class=\"faq\"><h3>How accurate is it?</h3><p>Clear, straight, well-lit printed text reads very accurately. Blurry photos, handwriting, decorative fonts and tilted pages reduce accuracy — a sharper, straighter photo always works better.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/pdf-to-word/\">PDF to Word</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/image-to-pdf/\">Image to PDF</a><a href=\"/tools/case-converter/\">Case Converter</a><a href=\"/tools/ocr-pdf/\">OCR PDF</a><a href=\"/tools/pdf-to-markdown/\">PDF to Markdown</a></div>\n</section>\n</div>";
const SCRIPTS = [{"src":"https://cdn.jsdelivr.net/npm/tesseract.js@5.0.5/dist/tesseract.min.js"}];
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
        <title>Image to Text (OCR) — Extract Text from Photos | GetToolKaro</title>
        <meta name="description" content={"Extract text from images free with OCR: turn photos of documents, screenshots and notes into editable text in English and Urdu. Images never leave your device."} />
        <meta name="keywords" content={"image to text, ocr online free, extract text from image, photo to text, image to text converter, urdu ocr"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-to-text/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image to Text (OCR) — Extract Text from Photos"} />
        <meta property="og:description" content={"Extract text from images free online with OCR: turn photos of documents, screenshots and notes into editable text, in English and Urdu. Your image never leaves your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-to-text/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image to Text (OCR) — Extract Text from Photos"} />
        <meta name="twitter:description" content={"Extract text from images free online with OCR: turn photos of documents, screenshots and notes into editable text, in English and Urdu. Your image never leaves your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Image to Text (OCR)\", \"url\": \"https://gettoolskaro.com/tools/image-to-text/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Extract text from images free online with OCR: turn photos of documents, screenshots and notes into editable text, in English and Urdu. Your image never leaves your device.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How does Image to Text work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Choose a photo or screenshot, pick the language printed in it, and press Extract Text. An OCR engine runs inside your browser and reads the words out of the picture into an editable text box.\"}}, {\"@type\": \"Question\", \"name\": \"Is my image uploaded to a server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The reading happens on your own device. The first time you use a language, your browser downloads that language's reading pack (a few MB) from a public library — your image itself is never sent anywhere.\"}}, {\"@type\": \"Question\", \"name\": \"How accurate is it?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Clear, straight, well-lit printed text reads very accurately. Blurry photos, handwriting, decorative fonts and tilted pages reduce accuracy — a sharper, straighter photo always works better.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image to Text (OCR)\",\"item\":\"https://gettoolskaro.com/tools/image-to-text/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
