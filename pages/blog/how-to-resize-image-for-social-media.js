import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/blog/\">Home</a> › <a href=\"/blog/\">Blog</a> › Image Resizer</div>\n<article class=\"post\">\n<h1>How to Resize an Image for WhatsApp, Instagram & Facebook</h1>\n<img class=\"post-img\" src=\"/images/hero-laptop.webp\" alt=\"Laptop showing an image resizer online tool for social media photos\" width=\"720\" height=\"480\">\n<p>An <a href=\"/tools/image-resizer/\">Image Resizer</a> — a free image resizer online — lets you change a photo to the exact width and height WhatsApp, Instagram or Facebook need, without installing an app. Upload your photo, pick a preset or type custom dimensions, then download the resized copy. It takes under a minute, and your original file stays untouched.</p>\n<h2>How to Use an Image Resizer Online</h2>\n<p>Resizing with an image resizer online is simple, but the order matters: resize first, then check the result, then compress if the file is still too large.</p>\n<ol>\n<li><b>Open the tool:</b> go to the <a href=\"/tools/image-resizer/\">Image Resizer</a> in your browser.</li>\n<li><b>Upload your image:</b> choose a JPG, PNG or WebP photo from your computer or phone.</li>\n<li><b>Pick a size:</b> choose a preset for WhatsApp, Instagram or Facebook, or type your own width and height.</li>\n<li><b>Keep the proportions:</b> leave the aspect ratio locked unless you want to crop, so faces and text do not stretch.</li>\n<li><b>Download:</b> save the resized image and check it at full size before you post it.</li>\n</ol>\n<h2>The Right Sizes for WhatsApp, Instagram and Facebook</h2>\n<p>Each platform crops images differently, so the right size depends on where the photo will appear. These are the sizes people commonly use:</p>\n<ul>\n<li><b>WhatsApp profile photo:</b> 640 × 640 pixels, square.</li>\n<li><b>WhatsApp status:</b> 1080 × 1920 pixels, vertical.</li>\n<li><b>Instagram post:</b> 1080 × 1080 pixels, square, or 1080 × 1350 for portrait.</li>\n<li><b>Instagram story:</b> 1080 × 1920 pixels, vertical.</li>\n<li><b>Facebook post:</b> 1200 × 630 pixels, landscape.</li>\n<li><b>Facebook cover:</b> 820 × 312 pixels, wide and short.</li>\n</ul>\n<p>If a photo is the wrong shape for the platform, resizing alone will not fix it — you need to crop it too. And if the resized file is still too large to send, read our guide on <a href=\"/blog/compress-image-without-losing-quality/\">How to Compress an Image Without Losing Quality</a> and shrink the file without making it look blurry.</p>\n<h2>Worked Example: An Image Resizer Online in Action</h2>\n<p>Take a phone photo that is 4032 × 3024 pixels and about 3 MB. You want it as a square Instagram post. An image resizer online crops the centre to 3024 × 3024, then scales it down to 1080 × 1080. The result is a sharp square photo that uploads fast and is not cropped awkwardly by Instagram.</p>\n<div class=\"example\"><b>Worked example:</b> A 4032 × 3024 phone photo, about 3 MB, becomes a 1080 × 1080 Instagram post. Crop the centre to a square first, then scale down to 1080 pixels wide. The resized photo stays sharp, the file is much smaller, and nothing in the original photo is stretched.</div>\n<h2>Common Mistakes to Avoid When You Resize Images Online</h2>\n<p>The biggest mistake is stretching a photo to fit a size instead of cropping it — people and text look wrong. The second is enlarging a small image: a 400-pixel photo will look soft at 1080 pixels, because resizing cannot add detail that was never there. The third is saving in the wrong format: a photo with transparency needs PNG, while an ordinary photo is usually smaller as JPG or WebP. Our guide on <a href=\"/blog/image-converter-jpg-png-webp/\">JPG to PNG, PNG to WebP: Image Converter Guide</a> explains which format to pick, and when to change it.</p>\n<h2>Or Just Use the Resizer</h2>\n<p>The ToolKaro <a href=\"/tools/image-resizer/\">Image Resizer</a> is free, with no sign-up and nothing uploaded — everything runs in your browser. If the resized file is still too big, shrink it with the <a href=\"/tools/image-compressor/\">Image Compressor</a>, or change its format with the <a href=\"/tools/image-converter/\">Image Converter</a>.</p>\n<h2>Frequently Asked Questions</h2>\n<p><b>Will resizing reduce the quality of my photo?</b> Shrinking a photo keeps it sharp, because you are removing pixels, not adding them. Enlarging a small photo is what makes it look soft or blurry.</p>\n<p><b>Can I resize an image without cropping it?</b> Yes, if you keep the aspect ratio locked. The image keeps its shape, but it will not fill a square or vertical frame exactly — for that, you need to crop it.</p>\n<p><b>What format should I save a resized photo in?</b> JPG or WebP for ordinary photos, because the files are smaller. Use PNG only when you need transparency or very sharp text and lines.</p>\n<div class=\"cta\"><b>Try it now:</b> <a href=\"/tools/image-resizer/\">Open the free Image Resizer →</a></div>\n</article>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/image-resizer/\">Image Resizer</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-converter/\">Image Converter</a>\n</div></section>\n<section class=\"block\"><h2>Related Guides</h2><div class=\"related\">\n<a href=\"/blog/compress-image-without-losing-quality/\">How to Compress an Image Without Losing Quality</a><a href=\"/blog/image-converter-jpg-png-webp/\">JPG to PNG, PNG to WebP: Image Converter Guide</a>\n</div></section>\n</div>";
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
        <title>How to Resize an Image for WhatsApp, Instagram & Facebook | ToolKaro Blog</title>
        <meta name="description" content={"Resize images online for WhatsApp, Instagram and Facebook with a free image resizer online: pick the right size, keep quality, and download in seconds."} />
        <meta name="keywords" content={"image resizer online, resize image online, resize image for instagram, resize image for whatsapp, resize photo online free"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/blog/how-to-resize-image-for-social-media/"} />
        <meta property="og:type" content={"article"} />
        <meta property="og:title" content={"How to Resize an Image for WhatsApp, Instagram & Facebook"} />
        <meta property="og:description" content={"A free image resizer online with the right sizes for WhatsApp, Instagram and Facebook — no app, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/blog/how-to-resize-image-for-social-media/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"How to Resize an Image for WhatsApp, Instagram & Facebook"} />
        <meta name="twitter:description" content={"A free image resizer online with the right sizes for WhatsApp, Instagram and Facebook — no app, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"How to Resize an Image for WhatsApp, Instagram & Facebook\",\"author\":{\"@type\":\"Organization\",\"name\":\"ToolKaro\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"ToolKaro\"},\"datePublished\":\"2026-12-04\",\"dateModified\":\"2026-12-04\",\"mainEntityOfPage\":\"https://gettoolskaro.com/blog/how-to-resize-image-for-social-media.html\"}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Blog\",\"item\":\"https://gettoolskaro.com/blog/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"How to Resize an Image for WhatsApp, Instagram & Facebook\",\"item\":\"https://gettoolskaro.com/blog/how-to-resize-image-for-social-media/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
