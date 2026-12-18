// GetToolKaro — site chrome only (dashboard, share, theme). Tool logic lives in /tools.js, loaded only on /tools/* pages. The AI Help Assistant lives in /assistant.js and is lazy-loaded by the stub below.
// GetToolKaro — all tool logic runs 100% in the browser. No data leaves the device.
function $(id){return document.getElementById(id)}
function show(el){if(el)el.classList.add('show')}

/* ---------- Share buttons (tool & blog pages) ---------- */
document.querySelectorAll('.share').forEach(box=>{
  const url=encodeURIComponent(location.href), title=encodeURIComponent(document.title);
  box.innerHTML='<span>Share:</span>'+
  '<a target="_blank" rel="noopener" href="https://api.whatsapp.com/send?text='+title+'%20'+url+'">WhatsApp</a>'+
  '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+url+'">Facebook</a>'+
  '<a target="_blank" rel="noopener" href="https://x.com/intent/tweet?text='+title+'&url='+url+'">X</a>'+
  '<button type="button" class="share-copy">Copy link</button>';
  box.querySelector('.share-copy').onclick=async function(){
    try{
      if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(location.origin+location.pathname);
      this.textContent='Link copied ✓';
    }catch{
      this.textContent='Copy unavailable';
      this.title='Copy the page address from your browser.';
    }
  };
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
  const paintStars=()=>{document.querySelectorAll('.star').forEach(b=>{const on=favs.includes(keyOf(b));b.classList.toggle('on',on);b.textContent=on?'★':'☆';
    b.setAttribute('aria-pressed',String(on));
    const card=b.closest('.tool-card');
    if(card) b.setAttribute('aria-label',(on?'Remove favourite ':'Add favourite ')+card.querySelector('h3').textContent);})};
  document.querySelectorAll('.star').forEach(b=>{b.onclick=()=>{const h=keyOf(b);favs=favs.includes(h)?favs.filter(x=>x!==h):[...favs,h];try{localStorage.setItem('tk_favs',JSON.stringify(favs))}catch(err){}paintStars();apply()}});
  paintStars();
  let cat='all';
  const filterButtons = Array.from(document.querySelectorAll('#dash-filters .chip'));
  const category = document.createElement('select');
  category.className = 'dash-select';
  category.setAttribute('aria-label', 'Filter my tools');
  filterButtons.forEach(button => category.add(new Option(button.textContent, button.dataset.cat)));
  category.addEventListener('change', () => filterButtons[category.selectedIndex].click());
  $('dash-filters').before(category);
  const apply=()=>{
    const q=($('dash-search').value||'').toLowerCase().trim();
    category.value = cat;
    filterButtons.forEach(ch=>ch.setAttribute('aria-pressed',String(ch.dataset.cat===cat)));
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
  btn.setAttribute('aria-label','Open the GetToolKaro help assistant');
  document.body.appendChild(btn);
  let loading=false, loaded=false;
  function loadScript(openOnLoad){
    if(loaded)return true;
    if(openOnLoad)window.__tkChatOpenOnLoad=true;
    if(loading)return false;
    loading=true;
    const s=document.createElement('script');
    s.src='/assistant.js?v=20261219a'; s.async=true;
    s.onload=function(){loaded=true; loading=false;};
    s.onerror=function(){loading=false; window.__tkChatOpenOnLoad=false;};
    document.head.appendChild(s);
    return false;
  }
  btn.addEventListener('click',function(){loadScript(true);});
  btn.addEventListener('focus',function(){loadScript(false);});
  btn.addEventListener('mouseenter',function(){loadScript(false);});
})();

/* ---------- PWA: register the service worker (installable Android app) ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => { /* offline / first visit: try again next load */ });
  });
}

/* Lucide icons (pinned version) */
(function(){var s=document.createElement('script');s.src='https://unpkg.com/lucide@0.462.0/dist/umd/lucide.min.js';s.onload=function(){if(window.lucide)lucide.createIcons()};document.head.appendChild(s)})();

/* Sidebar active state follows the current page */
(function(){try{var p=location.pathname;document.querySelectorAll('.sb-item').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('#')>=0)return;var on=(h===p)||(h==='/dashboard/'&&p.indexOf('/dashboard')===0)||(h==='/blog/'&&p.indexOf('/blog')===0);if(on)a.classList.add('active');else a.classList.remove('active')})}catch(e){}})();

// Optional analytics stays off until the visitor opts in.
(function(){
  const choice=document.getElementById('analytics-opt-in');
  if(!choice)return;
  const status=document.getElementById('analytics-status');
  const key='tk-analytics';
  const id='G-HYYRKF9ZKZ';
  function update(){
    window['ga-disable-'+id]=!choice.checked;
    status.textContent=choice.checked?'Enabled':'Off';
    if(!choice.checked||document.getElementById('tk-analytics-script'))return;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js',new Date());
    gtag('config',id,{page_location:location.origin+location.pathname});
    const script=document.createElement('script');
    script.id='tk-analytics-script';
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.appendChild(script);
  }
  try{ choice.checked=localStorage.getItem(key)==='yes'; }catch{}
  update();
  choice.addEventListener('change',()=>{
    update();
    try{localStorage.setItem(key,choice.checked?'yes':'no');}
    catch{status.textContent+=' for this page only';}
  });
})();

/* Main branch additions: nav search query + GA events (respect analytics opt-in via window.gtag) */
;(function(){try{var q=new URLSearchParams(location.search).get("q");if(!q)return;q=q.trim();var inp=document.querySelector(".tk-navsearch input");if(inp)inp.value=q;if(location.pathname!=="/tools/")return;var needle=q.toLowerCase(),n=0;document.querySelectorAll("section.block.tk-tools .grid .card").forEach(function(c){var hit=c.textContent.toLowerCase().indexOf(needle)>-1;c.style.display=hit?"":"none";if(hit)n++});var h=document.querySelector(".tk-alltools .home-h1");if(h)h.textContent=n?("Search: "+q+" \u2014 "+n+" tool"+(n>1?"s":"")):("No tool found for \""+q+"\"");}catch(e){}})();
/* GA key event: tool_use — fired once per tool page on first real interaction inside the tool box */
(function(){try{var m=location.pathname.match(/^\/tools\/([^\/]+)\/?$/);if(!m)return;var hubs={'calculators':1,'converters':1,'image-tools':1,'pdf-tools':1,'file-tools':1,'safety-downloads':1,'youtube-social':1,'seo-web-tools':1,'jobs-career':1};if(hubs[m[1]])return;var box=document.querySelector('.toolbox');if(!box)return;var sent=false;function fire(){if(sent)return;sent=true;if(typeof window.gtag==='function'){window.gtag('event','tool_use',{tool_name:m[1],page_path:location.pathname});}}['click','change','input'].forEach(function(ev){box.addEventListener(ev,fire,{passive:true});});}catch(e){}})();

/* GA events: download, search, outbound/share clicks — so usage is visible in Analytics */
(function(){try{
function send(name,params){if(typeof window.gtag==='function'){window.gtag('event',name,params||{});}}
function toolSlug(){var m=location.pathname.match(/^\/tools\/([^\/]+)\/?$/);return m?m[1]:'';}
document.addEventListener('click',function(e){
  var a=e.target.closest?e.target.closest('a'):null;
  var btn=e.target.closest?e.target.closest('button'):null;
  var label=((a?a.textContent:(btn?btn.textContent:''))||'').trim().slice(0,80);
  if(a&&(a.hasAttribute('download')||(a.getAttribute('href')||'').indexOf('blob:')===0)){
    send('file_download',{file_name:a.getAttribute('download')||label||'download',tool_name:toolSlug(),page_path:location.pathname});return;
  }
  if(btn&&/download/i.test(label)){send('file_download',{file_name:label,tool_name:toolSlug(),page_path:location.pathname});return;}
  if(a&&a.href&&a.hostname&&a.hostname!==location.hostname){
    send('outbound_click',{link_url:a.href,link_text:label,page_path:location.pathname});
  }
},{passive:true});
document.addEventListener('submit',function(e){
  var f=e.target;if(!f||!f.querySelector)return;
  var inp=f.querySelector('input[type="search"],input[name="q"],input[name="query"]');
  if(inp&&inp.value.trim()){send('search',{search_term:inp.value.trim().slice(0,100),page_path:location.pathname});}
},{passive:true});
}catch(err){}})();
