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
  btn.setAttribute('aria-label','Open the GetToolKaro help assistant');
  document.body.appendChild(btn);
  let loading=false, loaded=false;
  function loadScript(openOnLoad){
    if(loaded)return true;
    if(openOnLoad)window.__tkChatOpenOnLoad=true;
    if(loading)return false;
    loading=true;
    const s=document.createElement('script');
    s.src='/assistant.js?v=20261217a'; s.async=true;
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

/* Sidebar (UI v3): burger toggle for mobile */
document.addEventListener('click',function(e){
  if(!e.target.closest)return;
  var burger=document.getElementById('tk-burger');
  function setNav(open){document.body.classList.toggle('nav-open',open);if(burger){burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?'Close menu':'Open menu');burger.textContent=open?'\u2715':'\u2630';}}
  if(e.target.closest('#tk-burger')){setNav(!document.body.classList.contains('nav-open'));}
  else if(e.target.closest('.tk-backdrop')){setNav(false);}
  else if(e.target.closest('nav.main a')){setNav(false);}
});



/* Lucide icons (pinned version) — only on pages that actually use icons (home/dashboard); saves ~80 KB on every other page */
(function(){if(!document.querySelector('[data-lucide]'))return;var s=document.createElement('script');s.src='https://unpkg.com/lucide@0.462.0/dist/umd/lucide.min.js';s.onload=function(){if(window.lucide)lucide.createIcons()};document.head.appendChild(s)})();

/* Sidebar active state follows the current page */
(function(){try{var p=location.pathname;document.querySelectorAll('.sb-item').forEach(function(a){var h=a.getAttribute('href')||'';if(h.indexOf('#')>=0)return;var on=(h===p)||(h==='/dashboard/'&&p.indexOf('/dashboard')===0)||(h==='/blog/'&&p.indexOf('/blog')===0);if(on)a.classList.add('active');else a.classList.remove('active')})}catch(e){}})();

/* Header nav: active item + one dropdown open at a time */
(function(){try{var p=location.pathname;document.querySelectorAll('nav.main a').forEach(function(a){var h=a.getAttribute('href')||'';var on=(h===p)||(h!=='/'&&h!=='/blog/'&&p.indexOf(h)===0);if(on)a.classList.add('active')})}catch(e){}})();
document.querySelectorAll('.nav-drop').forEach(function(d){d.addEventListener('toggle',function(){if(d.open){document.querySelectorAll('.nav-drop').forEach(function(o){if(o!==d)o.open=false})}})});

/* Header nav: close dropdown when clicking anywhere else on the page (Dec 2026) */
document.addEventListener('click',function(e){
  if(!e.target||!e.target.closest)return;
  if(e.target.closest('.nav-drop'))return;
  document.querySelectorAll('.nav-drop[open]').forEach(function(d){d.open=false});
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){document.querySelectorAll('.nav-drop[open]').forEach(function(d){d.open=false});document.body.classList.remove('nav-open');var b=document.getElementById('tk-burger');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');b.textContent='\u2630';}}
});
