// ToolKaro — site chrome only (header search, AI assistant, dashboard, share, theme, translate). Tool logic lives in /tools.js, loaded only on /tools/* pages.
// ToolKaro — all tool logic runs 100% in the browser. No data leaves the device.
function $(id){return document.getElementById(id)}
function show(el){if(el)el.classList.add('show')}

/* ---------- Share buttons (tool & blog pages) ---------- */
document.querySelectorAll('.share').forEach(box=>{
  const url=encodeURIComponent(location.href), title=encodeURIComponent(document.title);
  box.innerHTML='<span>Share:</span>'+
  '<a target="_blank" rel="noopener" href="https://wa.me/?text='+title+'%20'+url+'">WhatsApp</a>'+
  '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+url+'">Facebook</a>'+
  '<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+title+'&url='+url+'">X</a>'+
  '<button type="button" class="share-copy">Copy link</button>';
  box.querySelector('.share-copy').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href);this.textContent='Link copied ✓'};
});

/* ---------- Recently-used tracking (stored on device only) ---------- */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href*="tools/"]');
  if(!a)return;
  try{
    const href=a.getAttribute('href');
    const name=(a.querySelector('h3')?a.querySelector('h3').textContent:a.textContent).trim();
    let r=JSON.parse(localStorage.getItem('tk_recent')||'[]');
    r=r.filter(x=>x.href!==href); r.unshift({href:href,name:name}); r=r.slice(0,4);
    localStorage.setItem('tk_recent',JSON.stringify(r));
  }catch(err){}
});

/* ---------- Dashboard: search, filter, favourites, recent ---------- */
if($('dash-grid')){
  const cards=[...document.querySelectorAll('.tool-card')];
  let favs=[]; try{favs=JSON.parse(localStorage.getItem('tk_favs')||'[]')}catch(err){}
  favs=favs.map(h=>{const m=/^tools\/([a-z0-9-]+)\.html$/.exec(h||'');return m?'/tools/'+m[1]+'/':h});
  const keyOf=b=>{const c=b.closest('.tool-card');const a=c?c.querySelector('a'):null;return a?a.getAttribute('href'):(b.dataset.fav||'')};
  const paintStars=()=>{document.querySelectorAll('.star').forEach(b=>{const on=favs.includes(keyOf(b));b.classList.toggle('on',on);b.textContent=on?'★':'☆'})};
  document.querySelectorAll('.star').forEach(b=>{b.onclick=()=>{const h=keyOf(b);favs=favs.includes(h)?favs.filter(x=>x!==h):[...favs,h];try{localStorage.setItem('tk_favs',JSON.stringify(favs))}catch(err){}paintStars();apply()}});
  paintStars();
  let cat='all';
  const apply=()=>{
    const q=($('dash-search').value||'').toLowerCase().trim();
    let visible=0;
    cards.forEach(c=>{
      const href=c.querySelector('a').getAttribute('href');
      const okCat=cat==='all'||c.dataset.cat===cat||(cat==='fav'&&favs.includes(href));
      const okQ=!q||q.split(/[^a-z0-9]+/).filter(Boolean).every(function(qw){return (c.dataset.name+' '+c.querySelector('h3').textContent.toLowerCase()).split(/[^a-z0-9]+/).some(function(w){return w&&w.startsWith(qw)})});
      const showIt=okCat&&okQ; c.style.display=showIt?'':'none'; if(showIt)visible++;
    });
    $('dash-empty').style.display=visible?'none':'block';
  };
  $('dash-search').addEventListener('input',apply);
  document.querySelectorAll('#dash-filters .chip').forEach(ch=>{ch.onclick=()=>{document.querySelectorAll('#dash-filters .chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');cat=ch.dataset.cat;apply()}});
  // favourites first when "All tools" is selected
  const grid=$('dash-grid');
  cards.sort((a,b)=>{const fa=favs.includes(a.querySelector('a').getAttribute('href'))?0:1, fb=favs.includes(b.querySelector('a').getAttribute('href'))?0:1; return fa-fb}).forEach(c=>grid.appendChild(c));
  const dq=new URLSearchParams(location.search).get('q'); if(dq)$('dash-search').value=dq;
  apply();
  // recent
  try{
    const r=JSON.parse(localStorage.getItem('tk_recent')||'[]');
    if(r.length){$('dash-recent-wrap').style.display='block';$('dash-recent').innerHTML=r.map(x=>'<a href="'+x.href+'">'+x.name+'</a>').join('')}
  }catch(err){}
}

/* ================= AI Help Assistant (smart, site-trained) ================= */
const TK_TOOLS=[{"s": "tools/audiobook-speed-calculator", "n": "Audiobook Speed Calculator", "c": "Calculators", "d": "Real listening time at any playback speed — and the time you save.", "k": "audio book listening time speed podcast lecture save time"}, {"s": "tools/log-calculator", "n": "Log Calculator", "c": "Calculators", "d": "Logarithms in base 10, e, 2 or any custom base.", "k": "logarithm log10 ln maths log"}, {"s": "tools/root-calculator", "n": "Root Calculator", "c": "Calculators", "d": "Square roots, cube roots and any nth root, with a built-in check.", "k": "square root cube root sqrt nth root jar"}, {"s": "tools/age-calculator", "n": "Age Calculator", "c": "Calculators", "d": "Find your exact age in years, months and days — plus total days and weeks you have lived.", "k": "age umar birthday date birth dob exact kitni janam din saal"}, {"s": "tools/bmi-calculator", "n": "BMI Calculator", "c": "Calculators", "d": "Calculate your Body Mass Index and see whether your weight is in the healthy range for your height.", "k": "bmi body mass index weight height healthy motapa wazan qadd"}, {"s": "tools/percentage-calculator", "n": "Percentage Calculator", "c": "Calculators", "d": "Work out percentages, percentage of a number and percentage increase or decrease in seconds.", "k": "percent percentage marks discount fee hisaab number"}, {"s": "tools/loan-calculator", "n": "Loan EMI Calculator", "c": "Calculators", "d": "Calculate your monthly loan EMI, total payment and total interest before you borrow.", "k": "loan emi qarz installment bank interest monthly payment karza sood"}, {"s": "tools/days-calculator", "n": "Days Calculator", "c": "Calculators", "d": "Count the number of days between two dates — for deadlines, projects, visas and events.", "k": "days between dates date difference deadline countdown kitne din visa muddat"}, {"s": "tools/health-checker", "n": "Health Checker", "c": "Calculators", "d": "BMI, calories, water, heart-rate zones and body fat.", "k": "health bmi calories water heart rate body fat sehat wazan checkup"}, {"s": "tools/step-counter", "n": "Step Counter", "c": "Calculators", "d": "Count steps live, or convert steps to km and calories.", "k": "steps walk qadam pedometer running distance calories chalna"}, {"s": "tools/building-estimator", "n": "Building Structure Estimator", "c": "Calculators", "d": "Estimate house construction cost — grey structure or complete — from plot size and floors.", "k": "building construction cost house ghar makaan plot grey structure estimate kharcha tameer"}, {"s": "tools/house-budget", "n": "House Budget Maker", "c": "Calculators", "d": "Plan your monthly household budget and see your balance and savings.", "k": "house budget monthly ghar kharcha income expenses savings mahina hisaab"}, {"s": "tools/expenditure-calculator", "n": "Expenditure Calculator", "c": "Calculators", "d": "Add up daily expenses item by item, with totals by category.", "k": "expenditure expense kharcha spending roz hisaab list paisa"}, {"s": "tools/profit-calculator", "n": "Profit Calculator", "c": "Calculators", "d": "Profit, margin, markup and break-even from your cost and selling prices.", "k": "profit munafa margin markup break even business cost selling price nafa nuqsan"}, {"s": "tools/online-notepad", "n": "Online Notepad", "c": "Converters, Text & Language", "d": "A browser notepad that saves automatically, with word count.", "k": "notepad notes note likhna diary save text editor"}, {"s": "tools/text-to-bytes", "n": "Text to Bytes Converter", "c": "Converters, Text & Language", "d": "See the exact UTF-8 bytes of any text — decimal and hex.", "k": "bytes byte utf8 hex data size computer"}, {"s": "tools/json-csv-converter", "n": "JSON ↔ CSV Converter", "c": "Converters, Text & Language", "d": "JSON arrays to CSV spreadsheets, and CSV back to JSON.", "k": "json csv excel spreadsheet convert data table"}, {"s": "tools/url-encoder", "n": "URL Encoder / Decoder", "c": "Converters, Text & Language", "d": "Percent-encode URLs safely, or decode them back to readable text.", "k": "url encode decode link percent encoding web address"}, {"s": "tools/morse-code", "n": "Morse Code Translator", "c": "Converters, Text & Language", "d": "Translate text to morse code and morse back to text.", "k": "morse code dots dashes signal secret"}, {"s": "tools/line-break-remover", "n": "Line Break Remover", "c": "Converters, Text & Language", "d": "Remove line breaks and extra spaces from pasted text.", "k": "line break remove lines paragraph join text saaf safai"}, {"s": "tools/bionic-reading", "n": "Bionic Reading Converter", "c": "Converters, Text & Language", "d": "Bold word beginnings that guide your eyes for faster reading.", "k": "bionic reading fast speed parhna study"}, {"s": "tools/text-to-handwriting", "n": "Text to Handwriting", "c": "Converters, Text & Language", "d": "Turn typed text into a handwritten page and download it as an image.", "k": "handwriting handwritten assignment haath likhai likhawat notes image"}, {"s": "tools/unit-converter", "n": "Unit Converter", "c": "Converters, Text & Language", "d": "Convert length, weight, area and temperature — metres to feet, kilograms to pounds, Celsius to Fahrenheit and more.", "k": "unit convert kg pounds feet metres meter litres gallon inches conversion tabdeel naap"}, {"s": "tools/weather-converter", "n": "Weather Converter", "c": "Converters, Text & Language", "d": "Temperature, wind, pressure and rainfall units.", "k": "weather temperature celsius fahrenheit wind pressure rain mausam garmi sardi"}, {"s": "tools/word-counter", "n": "Word Counter", "c": "Converters, Text & Language", "d": "Count words, characters, sentences and reading time. See your top keywords and density for SEO writing.", "k": "word counter count words characters essay length reading time ginna alfaaz"}, {"s": "tools/case-converter", "n": "Case Converter", "c": "Converters, Text & Language", "d": "Convert text to UPPERCASE, lowercase, Title Case or Sentence case with one click.", "k": "uppercase lowercase capital letters title case sentence text badalna"}, {"s": "tools/password-generator", "n": "Password Generator", "c": "Converters, Text & Language", "d": "Create strong, random passwords with letters, numbers and symbols. Generated on your device only.", "k": "password generator strong random secure pin code banana banao"}, {"s": "tools/currency-converter", "n": "Currency Converter", "c": "Converters, Text & Language", "d": "Live exchange rates for 160+ world currencies — USD, PKR, EUR and more.", "k": "currency exchange rate dollar euro pound riyal dirham paisa forex money tabdeel", "tip": "Rates are live mid-market rates from a free service; banks and money changers offer slightly less."}, {"s": "tools/worldwide-dictionary", "n": "Worldwide Dictionary", "c": "Converters, Text & Language", "d": "English meanings, pronunciation audio, examples and synonyms.", "k": "dictionary meaning definition matlab synonym english word lughat", "tip": "Meanings, pronunciation audio and examples come from a free online dictionary service."}, {"s": "tools/worldwide-translator", "n": "Worldwide Translator", "c": "Converters, Text & Language", "d": "Translate text between 50+ languages instantly.", "k": "translate translator translation tarjuma language urdu english hindi arabic zuban", "tip": "Note: the text you type is sent to a free translation service, and a free daily limit can apply."}, {"s": "tools/image-color-picker", "n": "Image Color Picker", "c": "Image Tools", "d": "Click any point in an image to get its HEX and RGB colour.", "k": "color picker colour hex rgb pick rang photo point"}, {"s": "tools/invert-image-colors", "n": "Invert Image Colors", "c": "Image Tools", "d": "Turn any photo into its colour negative with one click.", "k": "invert negative photo colors ulta rang effect"}, {"s": "tools/lighten-darken-image", "n": "Lighten / Darken Image", "c": "Image Tools", "d": "Fix photo brightness with one slider — lighten or darken.", "k": "lighten darken brightness bright photo roshni andhera chamak"}, {"s": "tools/image-compressor", "n": "Image Compressor", "c": "Image Tools", "d": "Compress JPG and PNG images to a smaller file size without uploading them anywhere. Private and free.", "k": "compress image photo size reduce mb kb chhota shrink quality tasveer form upload"}, {"s": "tools/image-resizer", "n": "Image Resizer", "c": "Image Tools", "d": "Resize any image to exact pixel dimensions for websites, forms and social media.", "k": "resize image dimensions pixels width height passport photo size badalna"}, {"s": "tools/image-converter", "n": "Image Converter", "c": "Image Tools", "d": "Convert images between JPG, PNG and WebP formats instantly in your browser.", "k": "convert image jpg png webp format photo tabdeel badalna"}, {"s": "tools/video-thumbnail", "n": "Video Thumbnail Grabber", "c": "Image Tools", "d": "Capture any video frame as a JPG image.", "k": "video thumbnail frame capture screenshot second image clip scene"}, {"s": "tools/unzip-files", "n": "Unzip Files Online", "c": "File Tools", "d": "Open ZIP archives in your browser and download the files inside.", "k": "unzip extract zip open archive files kholna band"}, {"s": "tools/pdf-to-word", "n": "PDF to Word", "c": "File Tools", "d": "Extract a PDF's text into an editable Word file.", "k": "pdf word docx doc convert editable file text", "tip": "Note: it works on text-based PDFs — scanned PDFs are pictures, so use the Image to Text (OCR) tool for those."}, {"s": "tools/image-to-pdf", "n": "Image to PDF", "c": "File Tools", "d": "Combine images into one PDF, a page per picture.", "k": "image pdf photo jpg pictures one file banana"}, {"s": "tools/text-to-pdf", "n": "Text to PDF", "c": "File Tools", "d": "Type or paste text and download it as a PDF.", "k": "text pdf type likhna document banana file"}, {"s": "tools/pdf-merger", "n": "Merge PDF", "c": "File Tools", "d": "Combine two or more PDFs into a single document.", "k": "merge combine join jodna ek saath files jorna"}, {"s": "tools/pdf-splitter", "n": "Split PDF", "c": "File Tools", "d": "Extract a page range, or split into single pages.", "k": "split separate pages extract page alag todna hissa"}, {"s": "tools/image-to-text", "n": "Image to Text (OCR)", "c": "File Tools", "d": "Read the words out of a photo or screenshot — English and Urdu.", "k": "ocr image text photo screenshot likhai parhna scan nikalna words"}, {"s": "tools/files-to-zip", "n": "Files to ZIP", "c": "File Tools", "d": "Pack many files into one ZIP archive for easy sharing.", "k": "zip files archive pack folder ek file banana compress bhejna"}, {"s": "tools/scam-checker", "n": "Scam Checker", "c": "Safety & Downloads", "d": "Check a suspicious website link or app for red flags.", "k": "scam fraud fake website check link safe dhoka phishing verify shak", "tip": "Safety tip: never share OTP codes or passwords, whatever a site or app promises."}, {"s": "tools/image-downloader", "n": "Image Downloader", "c": "Safety & Downloads", "d": "Save an image to your device from its link.", "k": "download image photo save picture link karna hasil", "tip": "Note: if a host blocks direct downloading, the tool opens the image in a new tab so you can save it from there."}, {"s": "tools/video-audio-extractor", "n": "Video Audio Extractor", "c": "Safety & Downloads", "d": "Pull the full audio track out of any video.", "k": "video audio extract mp3 sound song gana awaz nikalna music", "tip": "Note: browsers cannot encode MP3 directly, so you get the full audio as a high-quality WAV file."}, {"s": "tools/youtube-thumbnail", "n": "YouTube Thumbnail Downloader", "c": "YouTube & Social", "d": "Download any video thumbnail in HD, SD and HQ from its link.", "k": "youtube thumbnail download video hd image poster"}, {"s": "tools/youtube-tag-generator", "n": "YouTube Tag Generator", "c": "YouTube & Social", "d": "Generate SEO tags for your video from its topic, with a 500-character check.", "k": "youtube tags seo video keywords rank views"}, {"s": "tools/youtube-description-generator", "n": "YouTube Description Generator", "c": "YouTube & Social", "d": "Build a professional description with chapters, links and hashtags.", "k": "youtube description video likhna chapters bio", "tip": "Honest note: no website can extract another video’s description — this tool builds a professional one for YOUR videos."}, {"s": "tools/hashtag-generator", "n": "Hashtag Generator", "c": "YouTube & Social", "d": "Ready-to-copy hashtags for TikTok, Instagram, Facebook and X.", "k": "hashtag tags tiktok instagram facebook social media viral"}, {"s": "tools/whois-lookup", "n": "Whois & Domain Age Checker", "c": "SEO & Web Tools", "d": "Registrar, registration date, expiry and exact age of any domain.", "k": "whois domain age owner registrar expiry website purana check"}, {"s": "tools/dns-lookup", "n": "DNS Lookup", "c": "SEO & Web Tools", "d": "Check A, MX, TXT, NS and all DNS records for any domain.", "k": "dns records domain mx txt ns check server website"}, {"s": "tools/meta-tag-generator", "n": "Meta Tag Generator", "c": "SEO & Web Tools", "d": "Create SEO and social meta tags for any web page, copy-ready.", "k": "meta tags seo open graph title description website code google"}, {"s": "tools/robots-generator", "n": "Robots.txt Generator", "c": "SEO & Web Tools", "d": "Create a robots.txt that controls search-engine crawling.", "k": "robots txt generator crawl google bot sitemap website file"}, {"s": "tools/link-shortener", "n": "Link Shortener", "c": "SEO & Web Tools", "d": "Turn long URLs into short, shareable links in one click.", "k": "shorten link short url tiny chhota share asaan"}, {"s": "tools/job-finder", "n": "Job Finder", "c": "Jobs & Career", "d": "Search live job listings from real employers and apply in one click.", "k": "job finder jobs naukri rozgar hiring vacancy career talaash", "tip": "You apply on the employer’s own page — pair it with the CV Builder and Auto Job Apply Assistant."}, {"s": "tools/auto-job-apply", "n": "Auto Job Apply Assistant", "c": "Jobs & Career", "d": "Build a tailored cover letter and application email for any job in one click — plus an application tracker.", "k": "cover letter application email job apply naukri darkhwast arz"}, {"s": "tools/cv-builder", "n": "CV Builder", "c": "Jobs & Career", "d": "Create a professional CV with live preview, 3 templates and a print-ready PDF.", "k": "cv resume biodata banana builder profile job document"}];

const TK_PREFIX=(()=>{const p=location.pathname.split('/').filter(Boolean); if(p.length&&p[p.length-1].includes('.'))p.pop(); return '../'.repeat(p.length)})();
function tkNorm(s){return ' '+String(s||'').toLowerCase().replace(/[^a-z0-9%\s]/g,' ').replace(/\s+/g,' ')+' '}
function tkToks(s){return String(s||'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>=3)}
function tkSearch(qRaw){
  const q=tkNorm(qRaw), toks=tkToks(qRaw), res=[];
  for(const t of TK_TOOLS){
    let sc=0; const nm=tkToks(t.n), kw=tkToks(t.k), ds=tkToks(t.d), ct=tkToks(t.c);
    if(q.includes(' '+t.n.toLowerCase()+' '))sc+=12;
    for(const w of toks){
      if(nm.includes(w))sc+=4;
      if(kw.includes(w))sc+=3;
      if(ds.includes(w))sc+=1;
      if(ct.includes(w))sc+=1;
    }
    if(sc>0)res.push({t:t,sc:sc});
  }
  return res.sort((a,b)=>b.sc-a.sc);
}
function tkToolAnswer(hit, also){
  const t=hit.t;
  let txt=t.n+' — '+t.d+(t.tip?' '+t.tip:'');
  const out={text:txt, slug:t.s+'/', label:'Open '+t.n};
  if(also&&also.length)out.links=also.map(h=>({slug:h.t.s+'/', label:h.t.n}));
  return out;
}
function tkCatList(cat){
  const items=TK_TOOLS.filter(t=>t.c===cat);
  return '<div class="tk-list"><b>'+cat+' ('+items.length+' tools)</b><br>'+items.map(t=>'<a href="'+TK_PREFIX+t.s+'/">'+t.n+'</a>').join(' · ')+'</div>';
}
function tkAllList(){
  const cats=[]; for(const t of TK_TOOLS)if(!cats.includes(t.c))cats.push(t.c);
  return cats.map(c=>tkCatList(c)).join('');
}
function tkAnswer(qRaw){
  const q=tkNorm(qRaw);
  const has=(...ws)=>ws.some(w=>q.includes(w));
  if(has('all tools','show tools','list tools','show all','list all','sab tools','saare tools','sare tools','tools list','what tools','which tools','kya kya','60 tools','saare','menu dikhao','tools dikhao'))
    return {text:'Here is the full ToolKaro toolbox — all 60 free tools, grouped by category. Tap any tool to open it:', html:tkAllList(), slug:'dashboard/', label:'Open the Dashboard'};
  const CATMAP=[['Image Tools',['image tools','photo tools','tasveer tools','image ke tools']],['File Tools',['pdf tools','file tools','pdf ke tools']],['Calculators',['calculators','calculator tools','hisab tools']],['Converters, Text & Language',['converter tools','text tools','converters']],['Jobs & Career',['job tools','career tools','naukri tools']],['SEO & Web Tools',['seo tools','web tools','website tools']],['YouTube & Social',['youtube tools','social tools','social media tools']],['Safety & Downloads',['safety tools','download tools']]];
  for(const [cat,phrases] of CATMAP){
    if(phrases.some(p=>q.includes(' '+p+' '))||phrases.some(p=>q.includes(p)))
      return {text:'These are all our '+cat.toLowerCase()+':', html:tkCatList(cat), slug:'dashboard/', label:'Open the Dashboard'};
  }
  if(has('who are you','your name','what can you do','kya kar sakte','tum kon','aap kon','help me','madad','bot ho','assistant'))
    return {text:'I am the ToolKaro assistant and I know all 60 tools on this site — calculators, converters, image and PDF tools, YouTube and SEO tools, a scam checker, translator, dictionary, CV builder and job tools. Ask me in your own words, in English or Roman Urdu — for example "photo chhota karna hai", "merge pdf" or "BMI check karna hai" — and I will point you to the exact tool.', slug:'dashboard/', label:'Browse All 60 Tools'};
  if((has('youtube','facebook','tiktok','instagram')&&has('download')&&has('video'))||has('download video','video download','video utaro','video utaaro'))
    return tkAnswerRules(qRaw);
  const hits=tkSearch(qRaw);
  if(hits.length&&hits[0].sc>=10)
    return tkToolAnswer(hits[0], hits.slice(1).filter(h=>h.sc>=6).slice(0,2));
  const r=tkAnswerRules(qRaw);
  if(r&&!r.miss)return r;
  if(hits.length&&hits[0].sc>=4)
    return {text:'I could not find an exact match, but these tools look closest to what you asked:', links:hits.slice(0,3).map(h=>({slug:h.t.s+'/',label:h.t.n})), slug:'dashboard/', label:'Browse All 60 Tools'};
  return {text:'I could not match that exactly — I can help with anything about ToolKaro\u2019s 60 free tools. Try asking in different words, or browse by category:', html:tkAllList(), slug:'dashboard/', label:'Open the Dashboard'};
}
function tkAnswerRules(qRaw){
  const q=' '+qRaw.toLowerCase()+' ';
  const has=(...ws)=>ws.some(w=>q.includes(w));
  const A=(text,slug,label)=>({text:text,slug:slug,label:label});
  if(has('cv','resume','biodata'))return A('The CV Builder creates a professional CV with a live A4 preview, 3 templates (Classic, Modern, Minimal) and a print-ready PDF download. Your data stays in your browser — pair it with the Job Finder to apply.','tools/cv-builder/','Open CV Builder');

  if(has('shorten','short link','tiny url','chhota link'))return A('The Link Shortener turns any long URL into a short, shareable link in one click — free, no sign-up, with your recent links saved on your device.','tools/link-shortener/','Open Link Shortener');
  if(has('cover letter','application email')||(has('apply')&&has('job','naukri')))return A('The Auto Job Apply Assistant saves your profile once, then builds a tailored cover letter and application email for any job post in one click — plus an application tracker.','tools/auto-job-apply/','Open Auto Job Apply Assistant');
  if(has('job','naukri','career','rozgar'))return A('The Job Finder searches live listings from real employers — filter by keyword or remote-only, then apply on the employer\'s own page. Prepare your application with the Auto Job Apply Assistant.','tools/job-finder/','Open Job Finder');
  if(has('unzip','extract zip','open zip'))return A('The Unzip Files tool opens a ZIP archive right in your browser — you see every file inside and download the ones you need. Nothing is uploaded.','tools/unzip-files/','Open Unzip Files');
  if(has('dns'))return A('The DNS Lookup tool checks any domain\'s A, MX, TXT, NS and other records live, using Google\'s public DNS service.','tools/dns-lookup/','Open DNS Lookup');
  if(has('whois','domain age','domain kitna purana','domain registered'))return A('The Whois & Domain Age Checker shows a domain\'s registrar, registration date, expiry and exact age from the official registry.','tools/whois-lookup/','Open Whois Lookup');
  if(has('handwriting','handwritten','haath ki likhai'))return A('The Text to Handwriting converter turns typed text into a handwritten page in three styles and four ink colours — download it as an image.','tools/text-to-handwriting/','Open Text to Handwriting');
  if(has('bionic'))return A('The Bionic Reading Converter bolds the start of every word so your eyes can move through text faster.','tools/bionic-reading/','Open Bionic Reading');
  if(has('line break','paragraph to line'))return A('The Line Break Remover cleans pasted text — remove line breaks, join lines with spaces, or keep paragraph breaks.','tools/line-break-remover/','Open Line Break Remover');
  if(has('morse'))return A('The Morse Code Translator converts text to dots and dashes, and morse back to text.','tools/morse-code/','Open Morse Code Translator');
  if(has('url')&&has('encod','decod'))return A('The URL Encoder / Decoder percent-encodes special characters for safe links, and decodes encoded URLs back to readable text.','tools/url-encoder/','Open URL Encoder');
  if(has('json')&&has('csv'))return A('The JSON ↔ CSV Converter turns JSON arrays into spreadsheet-ready CSV and CSV tables back into JSON, in your browser.','tools/json-csv-converter/','Open JSON ↔ CSV Converter');
  if(has('bytes','byte'))return A('The Text to Bytes converter shows the exact UTF-8 bytes of any text (decimal and hex), and turns byte lists back into text.','tools/text-to-bytes/','Open Text to Bytes');
  if(has('notepad','note pad','notes likh'))return A('The Online Notepad saves your notes automatically in your browser — with a word count and one-click download.','tools/online-notepad/','Open Online Notepad');
  if(has('invert','negative')&&has('image','photo','tasveer'))return A('The Invert Image Colors tool turns any photo into its colour negative with one click.','tools/invert-image-colors/','Open Invert Image Colors');
  if(has('lighten','darken','brighten','brightness'))return A('The Lighten / Darken Image tool adjusts photo brightness with one slider — lighten dark photos or tone down bright ones.','tools/lighten-darken-image/','Open Lighten / Darken Image');
  if(has('color picker','colour picker','pick color','pick colour','hex color','hex colour'))return A('The Image Color Picker reads the exact HEX and RGB colour of any point you click in an image.','tools/image-color-picker/','Open Image Color Picker');
  if(has('root')&&has('calcul','square','cube','sqrt'))return A('The Root Calculator finds square roots, cube roots and any nth root instantly, with a built-in check.','tools/root-calculator/','Open Root Calculator');
  if(has('log')&&has('calcul','logarithm'))return A('The Log Calculator works out logarithms in base 10, e, 2 or any custom base.','tools/log-calculator/','Open Log Calculator');
  if(has('audiobook','listening time','playback speed'))return A('The Audiobook Speed Calculator shows the real listening time of a book at 1.25×, 1.5×, 2× and more — and how much time you save.','tools/audiobook-speed-calculator/','Open Audiobook Speed Calculator');
  if(has('pdf')&&has('word','docx','doc'))return A('For that, use the PDF to Word converter — it extracts the text from a text-based PDF and builds a real Word (.docx) file, right in your browser. Scanned PDFs are pictures, so they need OCR, which the tool will tell you about.','tools/pdf-to-word/','Open PDF to Word');
  if(has('pdf')&&has('image','photo','jpg','png','picture'))return A('The Image to PDF tool combines your pictures into one PDF — one image per page, in the order you pick them.','tools/image-to-pdf/','Open Image to PDF');
  if(has('pdf')&&has('text','type',' likh','note'))return A('The Text to PDF tool turns typed or pasted text into a clean PDF document.','tools/text-to-pdf/','Open Text to PDF');
  if(has('merge','combine','join')&&has('pdf'))return A('The Merge PDF tool joins two or more PDF files into one document, in the order you pick them — right in your browser, nothing uploaded.','tools/pdf-merger/','Open Merge PDF');
  if(has('split','separate','extract')&&has('pdf','page','pages'))return A('The Split PDF tool extracts a page range into a new PDF, or splits a document into one PDF per page (downloaded as a ZIP).','tools/pdf-splitter/','Open Split PDF');
  if(has('ocr')||((has('image','photo','picture','screenshot')||has('tasveer'))&&has('text','likhai','words')))return A('The Image to Text tool uses OCR to read the words out of a photo or screenshot into editable text — English and Urdu. The image never leaves your device.','tools/image-to-text/','Open Image to Text');
  if(has('zip','archive'))return A('The Files to ZIP tool packs any files you choose into a single ZIP archive, built in your browser — handy for emailing or sharing many files as one.','tools/files-to-zip/','Open Files to ZIP');
  if(has('pdf'))return A('We have five PDF tools: Merge PDF (join files into one), Split PDF (extract pages), PDF to Word (text into a Word file), Image to PDF (pictures into one PDF), and Text to PDF (typed text into a PDF). The dashboard lists them all under File Tools.','dashboard/','Open the Dashboard');
  if(has('scam','fraud','fake website','dhoka','dhokha','is it safe','check website','suspicious'))return A('Use the Scam Checker: paste the suspicious link and it scores the red flags — fake brand names, no HTTPS, disguised addresses. It also has a checklist for scam apps. Remember: never share OTP codes or passwords, whatever a site or app promises.','tools/scam-checker/','Open Scam Checker');
  if(has('youtube')&&has('thumbnail'))return A('The YouTube Thumbnail Downloader shows and downloads any video thumbnail in HD, SD and HQ — just paste the video link.','tools/youtube-thumbnail/','Open YouTube Thumbnail Downloader');
  if(has('youtube')&&has('tag'))return A('The YouTube Tag Generator builds a ready-to-paste tag set from your video topic, with variations and a 500-character check.','tools/youtube-tag-generator/','Open YouTube Tag Generator');
  if(has('youtube')&&has('description'))return A('An honest note first: no web page can extract the description of another video — YouTube does not allow it. What we have is a Description Generator that builds a professional description for YOUR videos (about, chapters, links, hashtags).','tools/youtube-description-generator/','Open Description Generator');
  if(has('hashtag','hashtags','tiktok tag','instagram tag','social media tag'))return A('The Hashtag Generator creates ready-to-copy hashtags for TikTok, Instagram, Facebook and X from your topic, sized right for each platform.','tools/hashtag-generator/','Open Hashtag Generator');
  if(has('youtube','tiktok','facebook video','instagram video','download video','video download'))return A('An honest answer: no web page can download videos from YouTube, Facebook or TikTok links — browsers block it for security, and those sites require a server app. What this site CAN do with your own video files: extract the audio (Video Audio Extractor) and grab thumbnails (Video Thumbnail Grabber).','tools/video-audio-extractor/','Open Video Audio Extractor');
  if(has('mp3','audio','song','extract audio','sound from'))return A('The Video Audio Extractor pulls the complete audio track out of your own video file. One honest note: browsers cannot encode MP3 directly, so you get a full-quality WAV — the master format MP3s are made from.','tools/video-audio-extractor/','Open Video Audio Extractor');
  if(has('thumbnail','frame','screenshot')&&has('video','clip'))return A('The Video Thumbnail Grabber saves any frame of a video as a JPG — perfect for YouTube thumbnails. Pick the exact second, or capture the frame on screen.','tools/video-thumbnail/','Open Video Thumbnail Grabber');
  if(has('download')&&has('image','photo','picture'))return A('The Image Downloader saves an image from its direct link. If a host blocks direct downloading (a browser security rule), the tool opens the image in a new tab so you can save it from there.','tools/image-downloader/','Open Image Downloader');
  if(has('compress','chhota','reduce size','file size','mb kam','shrink'))return A('The Image Compressor shrinks image file size with a quality slider and a live before/after size comparison — your image never leaves your device.','tools/image-compressor/','Open Image Compressor');
  if(has('resize','dimension','pixel'))return A('The Image Resizer changes an image to exact pixel dimensions — handy for forms, portals and profile pictures.','tools/image-resizer/','Open Image Resizer');
  if(has('convert')&&has('image','jpg','png','webp','format'))return A('The Image Converter switches images between JPG, PNG and WebP in your browser.','tools/image-converter/','Open Image Converter');
  if(has('health','sehat','bmi','calorie','body fat','heart','weight loss','motai'))return A('The Health Checker gives you BMI, healthy weight range, daily calories, water needs, heart-rate zones and a body-fat estimate in one quick check. It is general information, not medical advice.','tools/health-checker/','Open Health Checker');
  if(has('step','qadam','walk','pedometer'))return A('The Step Counter can count your steps live using your phone motion sensor, and it also converts any step total into kilometres and calories.','tools/step-counter/','Open Step Counter');
  if(has('weather','mausam','fahrenheit','celsius','temperature','wind','barish'))return A('The Weather Converter handles temperature (Celsius, Fahrenheit, Kelvin), wind speed, air pressure and rainfall — with a plain-English guide to how the temperature feels.','tools/weather-converter/','Open Weather Converter');
  if(has('age','umar','birthday','date of birth','dob','kitni umar'))return A('The Age Calculator works out your exact age in years, months and days — and the weekday you were born.','tools/age-calculator/','Open Age Calculator');
  if(has('loan','emi','qarz','bank loan','installment'))return A('The Loan EMI Calculator shows your monthly payment, total payment and total interest for any loan amount, rate and period.','tools/loan-calculator/','Open Loan EMI Calculator');
  if(has('percent','marks','discount','%'))return A('The Percentage Calculator does percent of a number, what percent one number is of another, and percentage increase or decrease — great for exam marks and discounts.','tools/percentage-calculator/','Open Percentage Calculator');
  if(has('word','essay','characters','count','likhai'))return A('The Word Counter counts words, characters, sentences and reading time, and shows keyword density for SEO writing.','tools/word-counter/','Open Word Counter');
  if(has('password','secure','strong'))return A('The Password Generator creates strong random passwords on your own device — nothing is sent anywhere. Aim for 16+ characters with symbols.','tools/password-generator/','Open Password Generator');
  if(has('uppercase','lowercase','capital','case'))return A('The Case Converter switches text between UPPERCASE, lowercase, Title Case, Sentence case and more, in one click.','tools/case-converter/','Open Case Converter');
  if(has('days','deadline','dates','countdown','kitne din'))return A('The Days Calculator counts the exact days between two dates — deadlines, visas, projects and events.','tools/days-calculator/','Open Days Calculator');
  if(has('youtube'))return A('We have three YouTube tools: the Thumbnail Downloader (HD thumbnails from any link), the Tag Generator (SEO tags from your topic) and the Description Generator (professional descriptions with chapters and links).','tools/youtube-thumbnail/','Open YouTube Tools');
  if(has('meta tag','meta tags','open graph','seo tag'))return A('The Meta Tag Generator writes copy-ready SEO and social meta tags for any web page, with live title/description character counts.','tools/meta-tag-generator/','Open Meta Tag Generator');
  if(has('robots','crawl'))return A('The Robots.txt Generator creates a correct robots.txt for your website — allow or block crawlers, protect folders, and add your sitemap.','tools/robots-generator/','Open Robots.txt Generator');
  if(has('extension','extensions','add on','addon'))return A('Extensions are not tools we can run here, but our blog guide lists the 10 best free browser extensions — ad blocking, passwords, grammar, dark mode and more — and how to stay safe with them.','blog/best-browser-extensions/','Read the Extensions Guide');
  if(has('currency','exchange rate','forex','money convert','dollar rate','euro rate','currency rate'))return A('The Currency Converter uses live exchange rates for 160+ currencies — USD, PKR, EUR, GBP, INR, AED and more — so you can check the fair rate before exchanging or sending money.','tools/currency-converter/','Open Currency Converter');
  if(has('translate','translator','translation','tarjuma'))return A('The Worldwide Translator translates text between 50+ languages — English, Urdu, Hindi, Arabic, Spanish, French and more. It uses a free translation service, so typed text is sent to that service and a free daily limit can apply.','tools/worldwide-translator/','Open Translator');
  if(has('dictionary','meaning','definition','matlab','synonym'))return A('The Worldwide Dictionary gives English word meanings with phonetic pronunciation, audio, example sentences and synonyms.','tools/worldwide-dictionary/','Open Dictionary');
  if(has('building','construction','estimator','structure','ghar banana','makaan banana','house cost','construction cost'))return A('The Building Structure Estimator works out house construction cost from your plot size, floors and type — grey structure or complete — with a material-wise breakdown. Rates are editable for your city.','tools/building-estimator/','Open Building Estimator');
  if(has('budget','ghar ka budget','monthly budget','household'))return A('The House Budget Maker plans your month: income against rent, groceries, bills, transport and more, with a savings goal and a clear visual breakdown.','tools/house-budget/','Open House Budget Maker');
  if(has('expenditure','expense','kharcha','kharch','spending'))return A('The Expenditure Calculator adds up what you actually spend, item by item, with totals by category. Your list is saved only in your own browser.','tools/expenditure-calculator/','Open Expenditure Calculator');
  if(has('profit','munafa','margin','markup','break even','breakeven'))return A('The Profit Calculator gives your total profit, margin, markup and break-even units from cost price, selling price, quantity and extra expenses.','tools/profit-calculator/','Open Profit Calculator');
  if(has('unit','convert','kg','pound','feet','metre','meter','litre','gallon','gb','mb'))return A('The Unit Converter covers length, weight, area, temperature, volume, speed, time and data storage (KB, MB, GB) — pick a category and convert instantly.','tools/unit-converter/','Open Unit Converter');
  if(has('dashboard','favourite','favorite','all tools','list','kya kya','sab tools'))return A('The Tools Dashboard lists all 60 tools with search, category filters, favourites (star) and your recently used tools.','dashboard/','Open the Dashboard');
  if(has('privacy','private','data','upload','safe','mera data','security'))return A('Your files stay on your device — images, PDFs and text files are processed entirely inside your browser and never uploaded. Three tools fetch public data online: the Currency Converter (live rates), the Dictionary (definitions), and the Translator, which sends the text you type to a free translation service. The site only uses Google Analytics to count anonymous visits (how many people, from which countries), as explained in the Privacy Policy.','privacy-policy/','Read the Privacy Policy');
  if(has('free','price','cost','paisa','charges','fees'))return A('Everything on ToolKaro is completely free — no sign-up, no watermarks, no usage limits.');
  if(has('blog','article','guide','parhna'))return A('The ToolKaro blog has plain-English guides: image compression, exact age, BMI, strong passwords and word counts — each one links to the matching tool.','blog/','Read the Blog');
  if(has('contact','message bhejo','send message','email karo','rabta','baat karni'))return A('You can message the ToolKaro team from the Contact page — help with a tool, a problem to report, or a suggestion for a new tool. We usually reply within two working days.','contact/','Contact Us');
  if(has('about','contact','who made','owner','kis ne banaya'))return A('ToolKaro is a free toolbox built on one principle: your data stays on your device. You can read more on the About page.','about/','About ToolKaro');
  if(has('thank','shukriya','great','nice','acha'))return A('You are welcome! If a tool helped you, sharing ToolKaro with a friend is the best way to support the site. Anything else I can find for you?');
  if(has(' hello ',' hi ',' salam ',' aoa ',' hey ',' assalam '))return A('Hello! I am the ToolKaro assistant. Ask me things like "convert PDF to Word", "compress image", "check a scam link" — or tap a suggestion below.');
  const _fb=A('I could not match that to a tool yet — but here is the full picture: ToolKaro has 60 free tools (calculators, converters, image tools, PDF tools — merge, split, OCR and ZIP included — YouTube and SEO tools, a scam checker, a translator, a dictionary, budget and profit tools). The dashboard is the fastest way to find the right one. Try asking, for example, "PDF to Word" or "BMI".','dashboard/','Browse All 60 Tools'); _fb.miss=true; return _fb;
}
(function(){
  if(!document.body)return;
  const path=location.pathname;
  const prefix=(()=>{const p=path.split('/').filter(Boolean); if(p.length&&p[p.length-1].includes('.'))p.pop(); return '../'.repeat(p.length)})();
  const btn=document.createElement('button');
  btn.className='tk-chat-btn'; btn.type='button'; btn.innerHTML='💬 AI Help';
  btn.setAttribute('aria-label','Open the ToolKaro help assistant');
  const panel=document.createElement('div');
  panel.className='tk-chat-panel';
  panel.innerHTML='<div class="tk-chat-head"><img src="'+prefix+'logo.png" alt=""><div><b>ToolKaro Assistant</b><span>Ask about any tool — instant answers</span></div><button type="button" class="tk-chat-x" aria-label="Close">✕</button></div>'+
  '<div class="tk-chat-body"></div>'+
  '<div class="tk-chips"><button type="button" class="tk-chip">Show all 60 tools</button><button type="button" class="tk-chip">Convert PDF to Word</button><button type="button" class="tk-chip">Compress an image</button><button type="button" class="tk-chip">Check a scam link</button><button type="button" class="tk-chip">Is my data uploaded?</button></div>'+
  '<form class="tk-chat-form"><input type="text" placeholder="Type your question…" autocomplete="off"><button type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(panel);
  const body=panel.querySelector('.tk-chat-body');
  const input=panel.querySelector('input');
  let greeted=false;
  const addMsg=(html,who)=>{
    const d=document.createElement('div'); d.className='tk-msg '+who;
    if(who==='bot')d.innerHTML=html; else d.textContent=html;
    body.appendChild(d); body.scrollTop=body.scrollHeight; return d;
  };
  const answer=q=>{
    const typing=addMsg('<span class="tk-dots"><i></i><i></i><i></i></span>','bot');
    setTimeout(()=>{
      let a; try{a=tkAnswer(q)}catch(e){a={text:'Sorry — something went wrong on my side. Please try the Dashboard to find your tool.',slug:'dashboard/',label:'Open the Dashboard'}}
      let html=a.text.replace(/</g,'&lt;');
      if(a.html)html+='<br>'+a.html;
      if(a.slug)html+='<br><a class="tk-go" href="'+prefix+a.slug+'">'+a.label+' →</a>';
      if(a.links)a.links.forEach(L=>{html+=' <a class="tk-go" href="'+prefix+L.slug+'">'+L.label+' →</a>'});
      typing.innerHTML=html; body.scrollTop=body.scrollHeight;
    },450);
  };
  const send=q=>{q=(q||'').trim(); if(!q)return; addMsg(q,'user'); input.value=''; answer(q)};
  panel.querySelector('.tk-chat-form').addEventListener('submit',e=>{e.preventDefault();send(input.value)});
  panel.querySelectorAll('.tk-chip').forEach(ch=>ch.addEventListener('click',()=>send(ch.textContent)));
  const toggle=force=>{
    const open=force!==undefined?force:!panel.classList.contains('open');
    panel.classList.toggle('open',open);
    if(open&&!greeted){greeted=true;addMsg('Hello! I am the ToolKaro assistant. I know all 60 ToolKaro tools. Ask me anything in your own words — "photo chhota karna hai", "merge PDF", "BMI check" — or tap "Show all 60 tools" below.','bot')}
    if(open)input.focus();
  };
  btn.addEventListener('click',()=>toggle());
  panel.querySelector('.tk-chat-x').addEventListener('click',()=>toggle(false));
})();

/* ---------- Header search (site-wide, sits in the top bar next to the menu) ---------- */
(function(){
  const nav=document.querySelector('header.site nav.main');if(!nav||document.getElementById('tk-hq'))return;
  const prefix=(()=>{const p=location.pathname.split('/').filter(Boolean); if(p.length&&p[p.length-1].includes('.'))p.pop(); return '../'.repeat(p.length)})();
  const TOOLS=[
   ['Age Calculator','tools/age-calculator/','🎂','age dob date of birth exact'],
   ['BMI Calculator','tools/bmi-calculator/','⚖️','bmi weight height body mass'],
   ['Percentage Calculator','tools/percentage-calculator/','%','percent marks discount percentage'],
   ['Loan EMI Calculator','tools/loan-calculator/','🏦','loan emi bank interest monthly'],
   ['Days Calculator','tools/days-calculator/','📅','days dates between difference deadline'],
   ['Health Checker','tools/health-checker/','❤️','health bmi calories water heart rate body fat'],
   ['Step Counter','tools/step-counter/','👟','steps walking km calories pedometer'],
   ['Building Structure Estimator','tools/building-estimator/','🏗️','building construction cost house plot'],
   ['House Budget Maker','tools/house-budget/','🏠','house budget monthly household planner'],
   ['Expenditure Calculator','tools/expenditure-calculator/','🧾','expenditure expense kharcha spending'],
   ['Profit Calculator','tools/profit-calculator/','💰','profit margin markup business break even'],
   ['Unit Converter','tools/unit-converter/','🔄','unit convert length weight kg pounds'],
   ['Weather Converter','tools/weather-converter/','🌦️','weather temperature wind pressure rain'],
   ['Word Counter','tools/word-counter/','📝','word counter characters reading time keyword'],
   ['Case Converter','tools/case-converter/','🔤','case uppercase lowercase title sentence'],
   ['Password Generator','tools/password-generator/','🔐','password strong random secure'],
   ['Currency Converter','tools/currency-converter/','💱','currency exchange rate usd pkr dollar'],
   ['Worldwide Dictionary','tools/worldwide-dictionary/','📖','dictionary meaning definition synonyms'],
   ['Worldwide Translator','tools/worldwide-translator/','🌐','translator translate language urdu english'],
   ['Image Compressor','tools/image-compressor/','🗜️','compress image jpg png reduce size'],
   ['Image Resizer','tools/image-resizer/','📐','resize image pixels dimensions'],
   ['Image Converter','tools/image-converter/','🖼️','convert image png jpg webp format'],
   ['Video Thumbnail Grabber','tools/video-thumbnail/','🎬','video thumbnail frame capture'],
   ['PDF to Word','tools/pdf-to-word/','📄','pdf to word docx convert'],
   ['Image to PDF','tools/image-to-pdf/','🗂️','image to pdf combine photos'],
   ['Text to PDF','tools/text-to-pdf/','✍️','text to pdf type paste notes'],
   ['Merge PDF','tools/pdf-merger/','🔗','merge combine join pdf files'],
   ['Split PDF','tools/pdf-splitter/','✂️','split extract pages separate pdf'],
   ['Image to Text (OCR)','tools/image-to-text/','🔤','ocr image to text extract photo scan'],
   ['Files to ZIP','tools/files-to-zip/','🗜️','zip archive pack files create'],
   ['Scam Checker','tools/scam-checker/','🛡️','scam check website link fake fraud'],
   ['Image Downloader','tools/image-downloader/','⬇️','download image save picture url'],
   ['Video Audio Extractor','tools/video-audio-extractor/','🎵','video audio extract mp3 sound'],
   ['YouTube Thumbnail Downloader','tools/youtube-thumbnail/','▶️','youtube thumbnail download hd'],
   ['YouTube Tag Generator','tools/youtube-tag-generator/','🏷️','youtube tags generator seo'],
   ['YouTube Description Generator','tools/youtube-description-generator/','📝','youtube description generator chapters'],
   ['Hashtag Generator','tools/hashtag-generator/','#️⃣','hashtag generator tiktok instagram'],
   ['Meta Tag Generator','tools/meta-tag-generator/','🔎','meta tags seo open graph html'],
   ['Robots.txt Generator','tools/robots-generator/','🤖','robots txt generator crawl sitemap'],
   ['Root Calculator','tools/root-calculator/','√','root square cube nth sqrt'],
   ['Log Calculator','tools/log-calculator/','📐','log logarithm ln log10 math'],
   ['Audiobook Speed Calculator','tools/audiobook-speed-calculator/','🎧','audiobook speed listening time playback'],
   ['Text to Handwriting','tools/text-to-handwriting/','✒️','handwriting handwritten notes assignment'],
   ['Bionic Reading Converter','tools/bionic-reading/','👀','bionic reading fast focus bold'],
   ['Line Break Remover','tools/line-break-remover/','¶','line break remover paragraph join'],
   ['Morse Code Translator','tools/morse-code/','📡','morse code translator dots dashes'],
   ['URL Encoder / Decoder','tools/url-encoder/','🔗','url encode decode percent link'],
   ['JSON to CSV Converter','tools/json-csv-converter/','🗃️','json csv convert excel data'],
   ['Text to Bytes','tools/text-to-bytes/','💾','text bytes size utf8 storage'],
   ['Online Notepad','tools/online-notepad/','🗒️','notepad notes online write save'],
   ['Lighten / Darken Image','tools/lighten-darken-image/','🌗','lighten darken image brightness photo'],
   ['Invert Image Colors','tools/invert-image-colors/','🎨','invert colors negative image'],
   ['Image Color Picker','tools/image-color-picker/','🎯','color picker hex rgb eyedropper photo'],
   ['Unzip Files','tools/unzip-files/','🗜️','unzip extract zip archive open'],
   ['DNS Lookup','tools/dns-lookup/','🌐','dns lookup records mx a txt domain'],
   ['Whois & Domain Age Checker','tools/whois-lookup/','🔍','whois domain age owner expiry check'],
   ['Link Shortener','tools/link-shortener/','✂️','shorten link short url tiny'],
   ['Job Finder','tools/job-finder/','💼','jobs finder naukri career hiring remote'],
   ['Auto Job Apply Assistant','tools/auto-job-apply/','📨','job apply cover letter application email'],
   ['CV Builder','tools/cv-builder/','📄','cv builder resume maker professional template']
  ];
  let wrap=document.querySelector('.tk-hsearch');
  if(!wrap){wrap=document.createElement('div');wrap.className='tk-hsearch';
  wrap.innerHTML='<input type="text" id="tk-hq" placeholder="🔍 Search tools…" autocomplete="off" aria-label="Search tools"><div class="tk-hresults" id="tk-hresults"></div>';
  nav.insertAdjacentElement('afterend',wrap);}
  const q=wrap.querySelector('#tk-hq'),box=wrap.querySelector('#tk-hresults');
  let current=[];
  function render(){
    const v=q.value.trim().toLowerCase();
    if(!v){box.style.display='none';box.innerHTML='';current=[];return}
    current=TOOLS.filter(t=>(t[0]+' '+t[3]).toLowerCase().includes(v)).slice(0,8);
    if(!current.length){box.innerHTML='<div class="tk-hnone">No tool matches — try the <a href="'+prefix+'dashboard/">dashboard</a>.</div>';box.style.display='block';return}
    box.innerHTML=current.map(t=>'<a href="'+prefix+t[1]+'"><span>'+t[2]+'</span>'+t[0]+'</a>').join('');
    box.style.display='block';
  }
  q.addEventListener('input',render);
  q.addEventListener('focus',render);
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))box.style.display='none'});
  q.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&current.length)location.href=prefix+current[0][1];
    if(e.key==='Escape')box.style.display='none';
  });
})();

/* ---------- Language selector (Google Translate, site-wide) ---------- */
(function(){
  if(document.getElementById('tk-lang'))return;
  var anchor=document.querySelector('.tk-hsearch')||document.querySelector('header.site nav.main');
  var head=document.querySelector('header.site .wrap');
  if(!head)return;
  var box=document.createElement('div');
  box.id='tk-lang';
  box.innerHTML='<span aria-hidden="true" style="font-size:15px">🌐</span><div id="google_translate_element"></div>';
  if(anchor&&anchor.parentNode===head)anchor.insertAdjacentElement('afterend',box);
  else head.appendChild(box);
  var st=document.createElement('style');
  st.textContent='#tk-lang{display:flex;align-items:center;gap:4px}'
    +'.goog-te-banner-frame.skiptranslate{display:none!important}'
    +'body{top:0!important}'
    +'.goog-te-gadget{font-size:0!important;color:transparent!important}'
    +'.goog-te-gadget .goog-te-combo{font-size:13px;padding:4px 6px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#111;max-width:128px;margin:0}'
    +'.goog-te-gadget img{display:none!important}'
    +'.goog-tooltip,.goog-tooltip:hover{display:none!important}'
    +'.goog-text-highlight{background:none!important;box-shadow:none!important}'
    +'@media (max-width:700px){.goog-te-gadget .goog-te-combo{max-width:92px;font-size:12px}}';
  document.head.appendChild(st);
  window.googleTranslateElementInit=function(){
    new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'google_translate_element');
  };
  var loadTkTranslate=function(){
    if(window.__tkTrLoaded)return; window.__tkTrLoaded=true;
    var sc=document.createElement('script');
    sc.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    sc.async=true;
    document.head.appendChild(sc);
  };
  var tkIdle=function(){ if('requestIdleCallback' in window)requestIdleCallback(loadTkTranslate,{timeout:2500}); else setTimeout(loadTkTranslate,1200); };
  if(document.readyState==='complete')tkIdle(); else window.addEventListener('load',tkIdle);
})();

/* ---------- PWA: register the service worker (installable Android app) ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => { /* offline / first visit: try again next load */ });
  });
}

/* Sidebar (UI v3): burger toggle for mobile */
document.addEventListener('click',function(e){
  if(!e.target.closest)return;
  if(e.target.closest('#tk-burger')){document.body.classList.toggle('nav-open');}
  else if(e.target.closest('.tk-backdrop')){document.body.classList.remove('nav-open');}
  else if(e.target.closest('.sidebar a')){document.body.classList.remove('nav-open');}
});

/* ---------- Dark mode toggle ---------- */
(function(){
  var btn=document.getElementById('tk-theme');
  var sync=function(){ if(btn)btn.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'\u2600\uFE0F':'\uD83C\uDF19'; };
  document.addEventListener('click',function(e){
    if(!e.target.closest||!e.target.closest('#tk-theme'))return;
    var dark=document.documentElement.getAttribute('data-theme')==='dark';
    if(dark){document.documentElement.removeAttribute('data-theme'); try{localStorage.setItem('tk-theme','light')}catch(err){}}
    else{document.documentElement.setAttribute('data-theme','dark'); try{localStorage.setItem('tk-theme','dark')}catch(err){}}
    sync();
  });
  sync();
})();

/* Lucide icons (pinned version) */
(function(){var s=document.createElement('script');s.src='https://unpkg.com/lucide@0.462.0/dist/umd/lucide.min.js';s.onload=function(){if(window.lucide)lucide.createIcons()};document.head.appendChild(s)})();

/* Sidebar active state follows the current page */
(function(){try{var p=location.pathname;document.querySelectorAll('.sb-item').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('#')>=0)return;var on=(h===p)||(h==='/dashboard/'&&p.indexOf('/dashboard')===0)||(h==='/blog/'&&p.indexOf('/blog')===0);if(on)a.classList.add('active');else a.classList.remove('active')})}catch(e){}})();
