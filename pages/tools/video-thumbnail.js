import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Video Thumbnail Grabber</div>\n<h1 class=\"page\">Video Thumbnail Grabber</h1>\n<p class=\"lede\">Capture any video frame as a JPG image.</p>\n<div class=\"toolbox\">\n<label for=\"vt-file\">Choose a video file</label>\n<input type=\"file\" id=\"vt-file\" accept=\"video/*\">\n<video id=\"vt-video\" controls style=\"width:100%;border-radius:10px;margin:6px 0;background:#000\"></video>\n<div class=\"hint\" id=\"vt-info\">No video loaded yet.</div>\n<label for=\"vt-time\">Capture at second (optional)</label>\n<input type=\"number\" id=\"vt-time\" step=\"0.1\" min=\"0\" placeholder=\"e.g. 12.5 — or leave empty for the current frame\">\n<button class=\"btn\" id=\"vt-btn\" type=\"button\">Capture Frame as JPG</button>\n<div class=\"result\" id=\"vt-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How the Video Thumbnail Grabber Works</summary>\n<p>Load a video, play it or type the exact second you want, then press Capture. The frame is saved as a full-resolution JPG — ready to use as a YouTube thumbnail, a poster, or a still photo from your clip. Everything runs on your device; nothing is uploaded.</p>\n<p><a href=\"/blog/how-to-download-youtube-video-thumbnails/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>What is the Video Thumbnail Grabber for?</h3><p>It saves a still frame from any moment of a video as a JPG image — ideal for YouTube thumbnails, preview pictures, posters and capturing a perfect moment from a clip.</p></div>\n<div class=\"faq\"><h3>How do I pick the exact moment?</h3><p>Enter the second you want (for example 12.5), or leave it empty to capture the frame currently shown in the player. You can play the video and pause at the moment first.</p></div>\n<div class=\"faq\"><h3>Is my video uploaded?</h3><p>No — the video plays and is captured entirely on your device.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>Copyright and Fair Use Notice</h2><p>Only download or save content that is yours, is in the public domain, or that you have permission to use. GetToolKaro does not host, store or redistribute other people's images or videos, and this tool must not be used to infringe copyright. Read our <a href=\"/disclaimer/\">Disclaimer</a> and <a href=\"/terms/\">Terms and Conditions</a> before use.</p></section>\n<section class=\"block\"><h2>Related Tools</h2>\n<div class=\"related\"><a href=\"/tools/video-audio-extractor/\">Video Audio Extractor</a><a href=\"/tools/image-downloader/\">Image Downloader</a><a href=\"/tools/image-compressor/\">Image Compressor</a><a href=\"/tools/image-resizer/\">Image Resizer</a></div>\n</section>\n</div>";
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
        <title>Video Thumbnail Grabber — Capture Any Frame | GetToolKaro</title>
        <meta name="description" content={"Grab a thumbnail from any video free online: pick a second and save that frame as a high-quality JPG image. Perfect for YouTube thumbnails."} />
        <meta name="keywords" content={"video thumbnail grabber, capture frame from video, video to image, get thumbnail from video, video screenshot tool, video thumbnail grabber online, free video thumbnail grabber online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/video-thumbnail/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Video Thumbnail Grabber — Capture Any Frame"} />
        <meta property="og:description" content={"Grab a thumbnail from any video free online: pick a second and save that frame as a high-quality JPG image. Perfect for YouTube thumbnails. Private, in your browser."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/video-thumbnail/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Video Thumbnail Grabber — Capture Any Frame — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Video Thumbnail Grabber — Capture Any Frame"} />
        <meta name="twitter:description" content={"Grab a thumbnail from any video free online: pick a second and save that frame as a high-quality JPG image. Perfect for YouTube thumbnails. Private, in your browser."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"Video Thumbnail Grabber\", \"url\": \"https://gettoolskaro.com/tools/video-thumbnail/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"description\": \"Grab a thumbnail from any video free online: pick a second and save that frame as a high-quality JPG image. Perfect for YouTube thumbnails. Private, in your browser.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is the Video Thumbnail Grabber for?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It saves a still frame from any moment of a video as a JPG image \\u2014 ideal for YouTube thumbnails, preview pictures, posters and capturing a perfect moment from a clip.\"}}, {\"@type\": \"Question\", \"name\": \"How do I pick the exact moment?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Enter the second you want (for example 12.5), or leave it empty to capture the frame currently shown in the player. You can play the video and pause at the moment first.\"}}, {\"@type\": \"Question\", \"name\": \"Is my video uploaded?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 the video plays and is captured entirely on your device.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Video Thumbnail Grabber\",\"item\":\"https://gettoolskaro.com/tools/video-thumbnail/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
