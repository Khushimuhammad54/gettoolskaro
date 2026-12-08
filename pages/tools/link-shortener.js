import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Link Shortener</div>\n<h1 class=\"page\">Link Shortener — Shorten Long URLs, No Sign-Up</h1>\n<p class=\"lede\">Paste a long link and get a short one you can share anywhere. Your recent short links are kept on your own device for quick copying. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-shorten-a-link/\">how to Shorten a Long Link for Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"ls-url\">Long URL</label>\n<input type=\"text\" id=\"ls-url\" placeholder=\"e.g. https://example.com/a/very/long/page?with=parameters\">\n<button class=\"btn\" id=\"ls-go\" type=\"button\">Shorten link</button>\n<div class=\"result\" id=\"ls-out\" style=\"white-space:pre-wrap;word-break:break-all\"></div>\n<div id=\"ls-history\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Link Shortener</h2>\n<ol>\n<li>Paste the long URL you want to shorten.</li><li>Click “Shorten link” and copy your short link.</li><li>Share it anywhere — it redirects to your original page.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>Short links are easier to share in messages, fit better in posts and bios, and look cleaner in print. This tool creates your short link through free public shortening services (da.gd, with clck.ru and spoo.me as fallbacks) and keeps a small history of your recent links in your own browser — nothing is stored on ToolKaro's side. Shortened links keep working as long as the shortening service keeps them, which for these services is indefinite.</p>\n</section>\n<section class=\"block\">\n<h2>Link Shortener FAQs</h2>\n<div class=\"faq\"><h3>Is it free with no sign-up?</h3><p>Yes — shortening is free and unlimited for normal use, and no account is needed.</p></div><div class=\"faq\"><h3>Can I choose my own short name?</h3><p>Free public shorteners assign the short code automatically. Custom names need an account with a shortening service.</p></div><div class=\"faq\"><h3>Where is my history stored?</h3><p>Only in your browser (localStorage). Clearing your browser data clears the list; the short links themselves keep working.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/url-encoder/\">URL Encoder / Decoder</a><a href=\"/tools/meta-tag-generator/\">Meta Tag Generator</a><a href=\"/tools/hashtag-generator/\">Hashtag Generator</a>\n</div></section>\n</div>";
const SCRIPTS = [{"code":"\nfunction lsRender(){\n  var box=document.getElementById('ls-history'); var h=[];\n  try{h=JSON.parse(localStorage.getItem('tk-short-history')||'[]');}catch(e){}\n  if(!h.length){box.innerHTML='';return;}\n  var html='<h3 style=\"margin-top:14px\">Your recent short links</h3>';\n  h.forEach(function(x){ html+='<p style=\"word-break:break-all\"><a href=\"'+x.s+'\" target=\"_blank\" rel=\"noopener\">'+x.s+'</a><br><small>'+x.l+'</small></p>'; });\n  box.innerHTML=html;\n}\nasync function lsShorten(u){\n  var r=await fetch('https://da.gd/s?url='+encodeURIComponent(u));\n  if(r.ok){ var t=(await r.text()).trim(); if(/^https:\\/\\/da\\.gd\\//.test(t)) return t; }\n  throw new Error('dagd');\n}\nasync function lsFallback(u){\n  try{ var r=await fetch('https://clck.ru/--?url='+encodeURIComponent(u));\n    if(r.ok){ var t=(await r.text()).trim(); if(/^https:\\/\\/clck\\.ru\\//.test(t)) return t; } }catch(e){}\n  var r2=await fetch('https://spoo.me/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body:'url='+encodeURIComponent(u)});\n  var j2=await r2.json(); if(j2&&j2.short_url) return j2.short_url; throw new Error('all');\n}\ndocument.getElementById('ls-go').addEventListener('click', async function(){\n  var out=document.getElementById('ls-out'); var u=document.getElementById('ls-url').value.trim();\n  if(!u){out.textContent='Please paste a link first.';show(out);return;}\n  if(!/^https?:\\/\\//i.test(u)) u='https://'+u;\n  out.textContent='Shortening\\u2026';show(out);\n  try{\n    var s; try{ s=await lsShorten(u); }catch(e){ s=await lsFallback(u); }\n    out.innerHTML='';\n    var a=document.createElement('a'); a.href=s; a.target='_blank'; a.rel='noopener'; a.textContent=s; out.appendChild(a);\n    var b=document.createElement('button'); b.className='btn'; b.type='button'; b.textContent='Copy short link'; b.style.marginLeft='8px';\n    b.addEventListener('click',function(){navigator.clipboard.writeText(s); b.textContent='Copied!';});\n    out.appendChild(b);\n    var h=[]; try{h=JSON.parse(localStorage.getItem('tk-short-history')||'[]');}catch(e){}\n    h.unshift({s:s,l:u}); h=h.slice(0,8); localStorage.setItem('tk-short-history',JSON.stringify(h)); lsRender();\n  }catch(e){ out.textContent='The shortening services did not respond just now. Please try again in a moment.'; }\n  show(out);\n});\nlsRender();\n"}];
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
        <title>Link Shortener — Shorten Long URLs, No Sign-Up | ToolKaro</title>
        <meta name="description" content={"Free link shortener. Paste any long URL and get a short, clean link for WhatsApp, social media and messages — with your recent links saved on your device."} />
        <meta name="keywords" content={"link shortener, url shortener, shorten url, short link maker, tiny url alternative, link shortener online, free link shortener online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/link-shortener/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Link Shortener — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free link shortener. Paste any long URL and get a short, clean link for WhatsApp, social media and messages — with your recent links saved on your device."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/link-shortener/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Link Shortener — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free link shortener. Paste any long URL and get a short, clean link for WhatsApp, social media and messages — with your recent links saved on your device."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Link Shortener\",\"url\":\"https://gettoolskaro.com/tools/link-shortener/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Is it free with no sign-up?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 shortening is free and unlimited for normal use, and no account is needed.\"}},{\"@type\": \"Question\", \"name\": \"Can I choose my own short name?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Free public shorteners assign the short code automatically. Custom names need an account with a shortening service.\"}},{\"@type\": \"Question\", \"name\": \"Where is my history stored?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only in your browser (localStorage). Clearing your browser data clears the list; the short links themselves keep working.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Link Shortener\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Paste the long URL you want to shorten.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click “Shorten link” and copy your short link.\"}, {\"@type\": \"HowToStep\", \"text\": \"Share it anywhere — it redirects to your original page.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Link Shortener\",\"item\":\"https://gettoolskaro.com/tools/link-shortener/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
