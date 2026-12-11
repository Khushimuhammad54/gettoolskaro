import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Image Compressor</div>\n<h1 class=\"page\">Image Compressor — Compress JPG & PNG, No Upload</h1>\n<p class=\"lede\">Make image files smaller without uploading them anywhere. Pick a photo, choose a quality level, and download the compressed JPG — privately, in your browser. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-compress-images-for-whatsapp/\">how to Compress Images for WhatsApp</a>.</p>\n<p>You may also need the free <a href=\"/tools/image-resizer/\">Image Resizer</a> and the <a href=\"/tools/image-converter/\">Image Converter</a> — and our guide <a href=\"/blog/compress-image-without-losing-quality/\">Compress an Image Without Losing Quality</a> explains the whole process step by step.</p>\n<div class=\"toolbox\">\n<label for=\"ic-file\">Choose an image (JPG or PNG)</label>\n<input type=\"file\" id=\"ic-file\" accept=\"image/*\">\n<p id=\"ic-info\" style=\"margin-top:8px;color:var(--mut)\"></p>\n<img id=\"ic-prev\" class=\"preview\" style=\"display:none\" alt=\"Selected image preview\">\n<label for=\"ic-q\">Quality: <span id=\"ic-qv\">80%</span></label>\n<input type=\"range\" id=\"ic-q\" min=\"0.3\" max=\"0.95\" step=\"0.05\" value=\"0.8\" oninput=\"document.getElementById('ic-qv').textContent=Math.round(this.value*100)+'%'\">\n<button class=\"btn\" id=\"ic-btn\" type=\"button\">Compress image</button>\n<div class=\"result\" id=\"ic-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Compress an Image</h2>\n<ol>\n<li>Click “Choose an image” and select a JPG or PNG from your device.</li>\n<li>Set the quality slider — 80% is best for most photos.</li>\n<li>Click “Compress image”, check the new file size, and download.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Why Compress Images?</h2>\n<p>Phone photos are often 3–8 MB each. That size causes real problems: upload forms reject them (many government and job portals cap uploads at 200 KB–2 MB), websites load slowly (which hurts both visitors and Google rankings), and email attachments bounce. Compression typically cuts a photo's size by 60–80% while keeping it visually identical on screen.</p>\n<p>Most online compressors make you upload your photos to their servers. This one is different: the work happens on your device, so private photos, ID scans and documents stay private. For the full method — including which quality level to pick for print, web and forms — read our guide on <a href=\"/blog/compress-image-without-losing-quality/\">how to compress an image without losing quality</a>. Need different dimensions instead? Use the <a href=\"/tools/image-resizer/\">Image Resizer</a>, or change format with the <a href=\"/tools/image-converter/\">Image Converter</a>.</p>\n</section>\n<section class=\"block\">\n<h2>Frequently Asked Questions</h2>\n<div class=\"faq\"><h3>Are my images uploaded to a server?</h3><p>No. Compression happens entirely inside your browser using your own device. Your images never leave your computer or phone, which makes this tool safe for personal photos and documents.</p></div>\n<div class=\"faq\"><h3>What quality setting should I choose?</h3><p>80% quality is the sweet spot for most photos: the file shrinks dramatically while the image still looks sharp. Use 90% for images you will print or display large, and 60–70% when smallest size matters most.</p></div>\n<div class=\"faq\"><h3>Will compression change my image dimensions?</h3><p>No. This compressor keeps the same width and height and only reduces file size. To change dimensions, use our Image Resizer tool.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-converter/\">Image Converter</a><a href=\"/tools/password-generator/\">Password Generator</a><a href=\"/tools/word-counter/\">Word Counter</a>\n</div></section>\n</div>";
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
        <title>Image Compressor — Compress JPG & PNG Free | GetToolKaro</title>
        <meta name="description" content={"Free image compressor. Reduce JPG and PNG file size by up to 80% without uploading your images anywhere — compression happens privately in your browser."} />
        <meta name="keywords" content={"image compressor, compress image online, reduce image size, compress jpg, compress png, image size reducer, shrink photo"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/image-compressor/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Image Compressor — Compress JPG & PNG Free"} />
        <meta property="og:description" content={"Compress images in your browser. No upload, no watermark, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/image-compressor/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Image Compressor — Compress JPG & PNG Free"} />
        <meta name="twitter:description" content={"Compress images in your browser. No upload, no watermark, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Image Compressor\",\"url\":\"https://gettoolskaro.com/tools/image-compressor/\",\"applicationCategory\":\"MultimediaApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[\n{\"@type\":\"Question\",\"name\":\"Are my images uploaded to a server?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Compression happens entirely inside your browser using your own device. Your images never leave your computer or phone, which makes this tool safe for personal photos and documents.\"}},\n{\"@type\":\"Question\",\"name\":\"What quality setting should I choose?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"80% quality is the sweet spot for most photos: the file shrinks dramatically while the image still looks sharp. Use 90% for images you will print or display large, and 60–70% when smallest size matters most.\"}},\n{\"@type\":\"Question\",\"name\":\"Will compression change my image dimensions?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. This compressor keeps the same width and height and only reduces file size. To change dimensions, use our Image Resizer tool.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Image Compressor\",\"item\":\"https://gettoolskaro.com/tools/image-compressor/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
