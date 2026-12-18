(function(){
  if(window.top!==window.self||window.__TK_PREMIUM_UI__)return;
  window.__TK_PREMIUM_UI__=true;
  var calculators=new Set(['age-calculator','bmi-calculator','percentage-calculator','loan-calculator','profit-calculator','days-calculator','step-counter','building-estimator','house-budget','expenditure-calculator','root-calculator','log-calculator','audiobook-speed-calculator','health-checker','currency-converter','usd-to-pkr','gbp-to-pkr','unit-converter','weather-converter']);
  var dialog,frame,title;
  function ensureDialog(){
    if(dialog)return;
    dialog=document.createElement('dialog');dialog.className='tk-calculator-dialog';dialog.setAttribute('aria-label','Calculator quick view');
    var head=document.createElement('div');head.className='tk-dialog-head';
    var mark=document.createElement('div');mark.className='tk-dialog-mark';mark.textContent='∑';mark.setAttribute('aria-hidden','true');
    var copy=document.createElement('div');copy.style.minWidth='0';
    title=document.createElement('div');title.className='tk-dialog-title';title.textContent='Quick calculator';
    var sub=document.createElement('div');sub.className='tk-dialog-subtitle';sub.textContent='Private, instant calculations on your device';
    copy.appendChild(title);copy.appendChild(sub);
    var close=document.createElement('button');close.type='button';close.className='tk-dialog-close';close.textContent='×';close.setAttribute('aria-label','Close calculator');
    close.addEventListener('click',closeDialog);
    head.appendChild(mark);head.appendChild(copy);head.appendChild(close);
    frame=document.createElement('iframe');frame.className='tk-dialog-frame';frame.title='Calculator';frame.loading='eager';frame.setAttribute('allow','clipboard-read; clipboard-write');
    dialog.appendChild(head);dialog.appendChild(frame);document.body.appendChild(dialog);
    dialog.addEventListener('click',function(e){if(e.target===dialog)closeDialog();});
    dialog.addEventListener('close',function(){document.body.classList.remove('tk-dialog-open');frame.src='about:blank';});
    dialog.addEventListener('cancel',function(){document.body.classList.remove('tk-dialog-open');});
  }
  function closeDialog(){if(dialog&&dialog.open)dialog.close();}
  function openCalculator(url,label){
    ensureDialog();title.textContent=label||'Quick calculator';frame.src=url;dialog.showModal();document.body.classList.add('tk-dialog-open');
  }
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    if(a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
    var url;try{url=new URL(a.href,location.href)}catch(_){return;}
    if(url.origin!==location.origin)return;
    var match=url.pathname.match(/^\/tools\/([^/]+)\/?$/);if(!match||!calculators.has(match[1]))return;
    if(url.pathname===location.pathname)return;
    e.preventDefault();
    var card=a.closest('.tool-card,.card');var heading=card&&card.querySelector('h3');
    openCalculator(url.pathname+url.search+url.hash,(heading&&heading.textContent.trim())||a.textContent.trim()||'Quick calculator');
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dialog&&dialog.open)closeDialog();});
})();
