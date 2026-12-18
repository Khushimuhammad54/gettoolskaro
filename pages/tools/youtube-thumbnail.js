import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › YouTube Thumbnail Downloader</div>\n<h1 class=\"page\">YouTube Thumbnail Downloader</h1>\n<p class=\"lede\">Download any video thumbnail in HD, SD and HQ from its link.</p>\n<div class=\"toolbox\">\n<label for=\"yt-url\">YouTube video link or video ID</label>\n<input type=\"text\" id=\"yt-url\" placeholder=\"e.g. https://www.youtube.com/watch?v=… or a Shorts link\">\n<button class=\"btn\" id=\"yt-btn\" type=\"button\">Get thumbnails</button>\n<div class=\"result\" id=\"yt-out\"></div>\n</div>\n<details class=\"guide-panel\"><summary>How to use this tool</summary>\n<ol>\n<li>Copy the link of any YouTube video (or Short) and paste it above.</li>\n<li>Click “Get thumbnails”.</li>\n<li>Preview the HD, SD and HQ versions and download the size you need.</li>\n</ol>\n<p><a href=\"/blog/youtube-thumbnail-downloader-guide/\">Read the step-by-step guide</a></p></details>\n<details class=\"guide-panel\"><summary>About YouTube Thumbnails</summary>\n<p>Every YouTube video has public thumbnail images in several sizes: HD (1280×720), SD (640×480) and HQ (480×360). This tool reads the video ID from your link and shows you all of them. So you can study what top creators in your niche are doing, keep a copy of your own thumbnails, or reuse a frame style for your next design.</p>\n<p>A note on fairness: thumbnails belong to their creators. Use downloaded thumbnails for research, inspiration and your own videos — do not re-upload someone else's thumbnail as your own. Making your own? Pair this with the <a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a> and the <a href=\"/tools/youtube-description-generator/\">YouTube Description Generator</a> for a complete upload toolkit.</p>\n</details>\n<details class=\"guide-panel\"><summary>Common questions</summary>\n<div class=\"faq\"><h3>Which link formats work?</h3><p>Watch links, youtu.be short links, Shorts links, embed links and live links all work — or paste the 11-character video ID on its own.</p></div>\n<div class=\"faq\"><h3>Why does the HD version sometimes look small?</h3><p>If a video has no HD thumbnail, YouTube returns a tiny placeholder. In that case use the SD or HQ version, which always exist.</p></div>\n<div class=\"faq\"><h3>Is this allowed?</h3><p>Viewing and downloading publicly served thumbnail images for research and your own channel work is standard practice. The images remain the property of their creators.</p></div>\n</details>\n<div class=\"share\"></div>\n\n<section class=\"block\" id=\"tk-seo-fix-20261217\"><h2>Copyright and Fair Use Notice</h2><p>Only download or save content that is yours, is in the public domain, or that you have permission to use. GetToolKaro does not host, store or redistribute other people's images or videos, and this tool must not be used to infringe copyright. Read our <a href=\"/disclaimer/\">Disclaimer</a> and <a href=\"/terms/\">Terms and Conditions</a> before use.</p></section>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/youtube-tag-generator/\">YouTube Tag Generator</a><a href=\"/tools/youtube-description-generator/\">YouTube Description Generator</a><a href=\"/tools/hashtag-generator/\">Hashtag Generator</a><a href=\"/tools/video-thumbnail/\">Video Thumbnail Grabber</a>\n</div></section>\n</div>";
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
        <title>YouTube Thumbnail Downloader in HD | GetToolKaro</title>
        <meta name="description" content={"Free YouTube thumbnail downloader: paste any YouTube video link to view and download its thumbnail in HD (1280x720), SD and HQ quality instantly."} />
        <meta name="keywords" content={"youtube thumbnail downloader, download youtube thumbnail, youtube thumbnail grabber, yt thumbnail hd, video thumbnail download, youtube thumbnail downloader online, free youtube thumbnail downloader online"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/youtube-thumbnail/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"YouTube Thumbnail Downloader — Thumbnails in HD"} />
        <meta property="og:description" content={"Free YouTube thumbnail downloader: paste any YouTube video link to view and download its thumbnail in HD (1280x720), SD and HQ quality instantly."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/youtube-thumbnail/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"YouTube Thumbnail Downloader — Thumbnails in HD — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"YouTube Thumbnail Downloader — Thumbnails in HD"} />
        <meta name="twitter:description" content={"Free YouTube thumbnail downloader: paste any YouTube video link to view and download its thumbnail in HD (1280x720), SD and HQ quality instantly."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"YouTube Thumbnail Downloader\", \"url\": \"https://gettoolskaro.com/tools/youtube-thumbnail/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Any\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which link formats work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Watch links, youtu.be short links, Shorts links, embed links and live links all work \\u2014 or paste the 11-character video ID on its own.\"}}, {\"@type\": \"Question\", \"name\": \"Why does the HD version sometimes look small?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"If a video has no HD thumbnail, YouTube returns a tiny placeholder. In that case use the SD or HQ version, which always exist.\"}}, {\"@type\": \"Question\", \"name\": \"Is this allowed?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Viewing and downloading publicly served thumbnail images for research and your own channel work is standard practice. The images remain the property of their creators.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"YouTube Thumbnail Downloader\",\"item\":\"https://gettoolskaro.com/tools/youtube-thumbnail/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
