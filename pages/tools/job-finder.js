import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Job Finder</div>\n<h1 class=\"page\">Job Finder — Search Live Jobs & Apply Online Free</h1>\n<p class=\"lede\">Search fresh job listings from real employers. Filter by keyword, tick “remote only” if you want work-from-home roles, and apply on the employer's own page. For a step-by-step walkthrough, read our guide on <a href=\"/blog/how-to-find-jobs-online-free/\">how to Find Jobs Online Free</a>.</p>\n<div class=\"toolbox\">\n<label for=\"jf-q\">Job title, skill or company</label>\n<input type=\"text\" id=\"jf-q\" placeholder=\"e.g. developer, designer, marketing\">\n<label style=\"display:block;margin:8px 0\"><input type=\"checkbox\" id=\"jf-remote\"> Remote jobs only</label>\n<button class=\"btn\" id=\"jf-go\" type=\"button\">Search jobs</button>\n<div class=\"result\" id=\"jf-out\" style=\"white-space:normal\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the Job Finder</h2>\n<ol>\n<li>Type a job title, skill or company name (or leave it empty to browse the latest).</li><li>Optionally tick “Remote jobs only”.</li><li>Click a job's Apply button to open the employer's own application page.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>About This Tool</h2>\n<p>This finder searches the free Arbeitnow job board, which aggregates live listings from real employers (mostly Europe and remote-friendly companies). Results are fetched fresh each time you search — ToolKaro does not store listings or your searches. When you apply, you go to the employer's own page, so your application goes straight to the source. Pair it with the Auto Job Apply Assistant to prepare a tailored cover letter in seconds.</p>\n</section>\n<section class=\"block\">\n<h2>Job Finder FAQs</h2>\n<div class=\"faq\"><h3>Are these real, current jobs?</h3><p>Yes — listings come live from the Arbeitnow job board each time you search. Always check the closing date on the employer's page.</p></div><div class=\"faq\"><h3>Do I apply through ToolKaro?</h3><p>No — Apply opens the employer's own page. That is safer and your application reaches the right system.</p></div><div class=\"faq\"><h3>Why do I mostly see European and remote jobs?</h3><p>That is what this job board specialises in. Use the remote-only filter if you are searching from elsewhere.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/auto-job-apply/\">Auto Job Apply Assistant</a><a href=\"/tools/link-shortener/\">Link Shortener</a><a href=\"/tools/word-counter/\">Word Counter</a><a href=\"/tools/online-notepad/\">Online Notepad</a>\n</div></section>\n</div>";
const SCRIPTS = [{"code":"\nvar jfJobs=[];\nfunction jfStrip(html){ var d=document.createElement('div'); d.innerHTML=html||''; return (d.textContent||'').replace(/\\s+/g,' ').trim(); }\nfunction jfRender(){\n  var out=document.getElementById('jf-out'); var q=document.getElementById('jf-q').value.trim().toLowerCase();\n  var ro=document.getElementById('jf-remote').checked;\n  var list=jfJobs.filter(function(j){\n    if(ro&&!j.remote) return false;\n    if(!q) return true;\n    var hay=(j.title+' '+j.company_name+' '+(j.location||'')+' '+(j.tags||[]).join(' ')).toLowerCase();\n    return hay.indexOf(q)>-1;\n  }).slice(0,30);\n  if(!list.length){ out.innerHTML='<p>No matching jobs in the latest listings. Try a shorter keyword.</p>'; show(out); return; }\n  var html='<p><b>'+list.length+' jobs found</b></p>';\n  list.forEach(function(j){\n    var snip=jfStrip(j.description).slice(0,150);\n    html+='<div style=\"border:1px solid #ddd;border-radius:10px;padding:12px;margin:10px 0\">'\n      +'<b>'+jfStrip(j.title)+'</b><br><span>'+jfStrip(j.company_name)+' \\u00b7 '+jfStrip(j.location||'')+(j.remote?' \\u00b7 Remote':'')+'</span>'\n      +(snip?'<p style=\"margin:6px 0\">'+snip+'\\u2026</p>':'')\n      +'<p style=\"margin:6px 0\"><a class=\"btn\" href=\"'+j.url+'\" target=\"_blank\" rel=\"noopener\">Apply on employer site</a></p></div>';\n  });\n  out.innerHTML=html; show(out);\n}\nasync function jfLoad(){\n  var out=document.getElementById('jf-out'); out.textContent='Loading the latest jobs\\u2026'; show(out);\n  try{\n    var all=[];\n    for(var p=1;p<=3;p++){ var r=await fetch('https://www.arbeitnow.com/api/job-board-api?page='+p); var j=await r.json(); if(j&&j.data) all=all.concat(j.data); }\n    jfJobs=all; jfRender();\n  }catch(e){ out.textContent='Could not load jobs just now (the job board did not respond). Please try again in a moment.'; show(out); }\n}\ndocument.getElementById('jf-go').addEventListener('click', jfRender);\ndocument.getElementById('jf-q').addEventListener('input', function(){ if(jfJobs.length) jfRender(); });\ndocument.getElementById('jf-remote').addEventListener('change', jfRender);\njfLoad();\n"}];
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
        <title>Job Finder — Search Live Jobs & Apply Online Free | ToolKaro</title>
        <meta name="description" content={"Free job finder. Search fresh job listings from real employers worldwide — filter by keyword and remote-only, then apply on the employer's own page."} />
        <meta name="keywords" content={"job finder, find jobs online, remote jobs, job search, latest jobs, apply for jobs"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/job-finder/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Job Finder — Free Online Tool | ToolKaro"} />
        <meta property="og:description" content={"Free job finder. Search fresh job listings from real employers worldwide — filter by keyword and remote-only, then apply on the employer's own page."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/job-finder/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Job Finder — Free Online Tool | ToolKaro"} />
        <meta name="twitter:description" content={"Free job finder. Search fresh job listings from real employers worldwide — filter by keyword and remote-only, then apply on the employer's own page."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Job Finder\",\"url\":\"https://gettoolskaro.com/tools/job-finder/\",\"applicationCategory\":\"UtilitiesApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\": \"Question\", \"name\": \"Are these real, current jobs?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes \\u2014 listings come live from the Arbeitnow job board each time you search. Always check the closing date on the employer's page.\"}},{\"@type\": \"Question\", \"name\": \"Do I apply through ToolKaro?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No \\u2014 Apply opens the employer's own page. That is safer and your application reaches the right system.\"}},{\"@type\": \"Question\", \"name\": \"Why do I mostly see European and remote jobs?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"That is what this job board specialises in. Use the remote-only filter if you are searching from elsewhere.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"HowTo\", \"name\": \"How to Use the Job Finder\", \"step\": [{\"@type\": \"HowToStep\", \"text\": \"Type a job title, skill or company name (or leave it empty to browse the latest).\"}, {\"@type\": \"HowToStep\", \"text\": \"Optionally tick “Remote jobs only”.\"}, {\"@type\": \"HowToStep\", \"text\": \"Click a job's Apply button to open the employer's own application page.\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Job Finder\",\"item\":\"https://gettoolskaro.com/tools/job-finder/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
