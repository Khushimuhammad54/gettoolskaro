// ToolKaro — site chrome only (header search, dashboard, share, theme, translate). Tool logic lives in /tools.js, loaded only on /tools/* pages. The AI Help Assistant lives in /assistant.js and is lazy-loaded by the stub below.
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

/* ---------- AI Help Assistant (lazy) ----------
   The assistant (~45 KB of data + answer rules) lives in /assistant.js and is
   loaded only when the visitor actually wants it. This stub creates the exact
   same trigger button immediately (same class, text, aria-label, position via
   CSS) and loads /assistant.js on first click (opens it), or preloads it on
   first focus/hover so the panel opens instantly. */
(function(){
  if(!document.body)return;
  const btn=document.createElement('button');
  btn.className='tk-chat-btn'; btn.type='button'; btn.innerHTML='💬 AI Help';
  btn.setAttribute('aria-label','Open the ToolKaro help assistant');
  document.body.appendChild(btn);
  let loading=false, loaded=false;
  function loadScript(openOnLoad){
    if(loaded)return true;
    if(openOnLoad)window.__tkChatOpenOnLoad=true;
    if(loading)return false;
    loading=true;
    const s=document.createElement('script');
    s.src='/assistant.js'; s.async=true;
    s.onload=function(){loaded=true; loading=false;};
    s.onerror=function(){loading=false; window.__tkChatOpenOnLoad=false;};
    document.head.appendChild(s);
    return false;
  }
  btn.addEventListener('click',function(){loadScript(true);});
  btn.addEventListener('focus',function(){loadScript(false);});
  btn.addEventListener('mouseenter',function(){loadScript(false);});
})();

/* ---------- Header search (site-wide, sits in the top bar next to the menu) ----------
   NOTE (perf round 2): _app.js already renders the #tk-hq input in the header, so the
   old guard `||document.getElementById('tk-hq')` made this IIFE return immediately and
   the search box was never wired. The IIFE below already reuses the existing
   .tk-hsearch wrapper/input when present, so the guard is just `if(!nav)return;`. */
(function(){
  const nav=document.querySelector('header.site nav.main');if(!nav)return;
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
   ['Compress PDF','tools/compress-pdf/','🗜️','compress pdf reduce size shrink smaller'],
   ['PDF to JPG','tools/pdf-to-jpg/','🖼️','pdf to jpg convert image picture'],
   ['Rotate PDF','tools/rotate-pdf/','🔄','rotate pdf turn pages sideways'],
   ['Add Page Numbers','tools/page-numbers/','🔢','page numbers pdf numbering stamp'],
   ['Watermark PDF','tools/watermark-pdf/','💧','watermark pdf stamp text logo'],
   ['Organize PDF','tools/organize-pdf/','🗂️','organize pdf reorder sort pages'],
   ['Remove Pages','tools/remove-pages/','✂️','remove pages pdf delete blank'],
   ['Crop PDF','tools/crop-pdf/','✂️','crop pdf trim margins cut'],
   ['PDF to Markdown','tools/pdf-to-markdown/','📝','pdf to markdown md convert text'],
   ['Sign PDF','tools/sign-pdf/','✒️','sign pdf signature draw'],
   ['Compare PDF','tools/compare-pdf/','🔍','compare pdf files differences versions'],
   ['HTML to PDF','tools/html-to-pdf/','🌐','html to pdf converter code webpage'],
   ['PDF to PowerPoint','tools/pdf-to-powerpoint/','📊','pdf to powerpoint ppt slides'],
   ['PDF to Excel','tools/pdf-to-excel/','📈','pdf to excel xlsx spreadsheet tables'],
   ['Excel to PDF','tools/excel-to-pdf/','📄','excel to pdf xlsx spreadsheet'],
   ['Word to PDF','tools/word-to-pdf/','📄','word to pdf docx document'],
   ['Edit PDF','tools/edit-pdf/','✏️','edit pdf online add text annotate'],
   ['PDF Forms','tools/pdf-forms/','📋','pdf forms fillable filler fields'],
   ['Redact PDF','tools/redact-pdf/','⬛','redact pdf black out hide sensitive'],
   ['Scan to PDF','tools/scan-to-pdf/','📷','scan to pdf camera photo document'],
   ['PDF to PDF/A','tools/pdf-to-pdfa/','🗄️','pdf to pdfa archival archive'],
   ['OCR PDF','tools/ocr-pdf/','🔤','ocr pdf searchable scanned text'],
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

/* Header nav: active item + one dropdown open at a time */
(function(){try{var p=location.pathname;document.querySelectorAll('nav.main a').forEach(function(a){var h=a.getAttribute('href')||'';var on=(h===p)||(h!=='/'&&h!=='/blog/'&&p.indexOf(h)===0);if(on)a.classList.add('active')})}catch(e){}})();
document.querySelectorAll('.nav-drop').forEach(function(d){d.addEventListener('toggle',function(){if(d.open){document.querySelectorAll('.nav-drop').forEach(function(o){if(o!==d)o.open=false})}})});
