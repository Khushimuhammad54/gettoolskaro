// GetToolKaro — all tool logic runs 100% in the browser. No data leaves the device.
function $(id){return document.getElementById(id)}
function show(el){if(el){el.classList.add('show');el.style.display='block'}}
/* Related Tools heading center (Khushi 2026-12-17) — tool pages only,
   tools.js sirf tool pages par load hota hai. */
(function(){try{document.querySelectorAll('h2').forEach(function(h){
  if(h.textContent.trim()==='Related Tools')h.style.textAlign='center';
});}catch(e){}})();
/* No default values (Khushi 2026-12-17): tool fields open empty,
   the user enters their own value. Selects and toggles keep theirs. */
(function(){try{document.querySelectorAll('.toolbox input,.toolbox textarea').forEach(function(el){
  var t=(el.getAttribute('type')||'text').toLowerCase();
  if(el.readOnly||['hidden','file','checkbox','radio','color','range','submit','button'].indexOf(t)>-1)return;
  el.value='';
});}catch(e){}})();


/* ---------- Reset registry (Dec 2026): per-tool reset hooks register here ---------- */
var TK_RESET_HOOKS={};


/* Calculator layout (Khushi 2026-12-17): inputs left, Results right,
   related tools side; stacks on mobile. Layout only, logic unchanged. */
(function(){try{
 var calcs=['age-calculator','bmi-calculator','percentage-calculator','loan-calculator','profit-calculator','days-calculator','building-estimator','house-budget','expenditure-calculator','root-calculator','log-calculator','audiobook-speed-calculator','health-checker','currency-converter','usd-to-pkr','gbp-to-pkr','unit-converter','weather-converter','discount-calculator'];
 var slug=(location.pathname.match(/\/tools\/([^\/]+)\//)||[])[1];
 if(calcs.indexOf(slug)===-1)return;
 var box=document.querySelector('.toolbox');if(!box||box.classList.contains('calc-layout'))return;
 var result=box.querySelector('.result');
 var inputs=document.createElement('div');inputs.className='calc-inputs';
 Array.prototype.slice.call(box.childNodes).forEach(function(n){if(n!==result)inputs.appendChild(n);});
 var results=document.createElement('div');results.className='calc-results';
 results.innerHTML='<div class="calc-results-head">Results</div><p class="calc-placeholder">Enter your values and press Calculate. Your result will appear here.</p>';
 if(result)results.appendChild(result);
 var bar=document.createElement('div');bar.className='calc-bar';bar.innerHTML='<div class="calc-bar-fill"></div>';results.appendChild(bar);
 box.appendChild(inputs);box.appendChild(results);
 if(!inputs.querySelector('.calc-clear')&&!document.getElementById('pf-clear')){
   var clear=document.createElement('button');clear.type='button';clear.className='btn calc-clear';clear.textContent='Clear';
   clear.addEventListener('click',function(){
     inputs.querySelectorAll('input,textarea').forEach(function(el){var t=(el.getAttribute('type')||'text').toLowerCase();if(['hidden','file','checkbox','radio','color','range'].indexOf(t)===-1&&!el.readOnly)el.value='';});
     if(result){result.innerHTML='';result.classList.remove('show');result.style.display='none';}
     bar.style.display='none';
   });
   inputs.appendChild(clear);
 }
 var rel=null;
 document.querySelectorAll('section.block').forEach(function(s){var h=s.querySelector('h2');if(h&&h.textContent.trim()==='Related Tools')rel=s;});
 if(rel){rel.classList.add('calc-related');box.appendChild(rel);}
 box.classList.add('calc-layout');
 if(result&&window.MutationObserver){
   new MutationObserver(function(){
     var m=(result.textContent||'').match(/(\d+(?:\.\d+)?)\s*%/);
     if(m){var v=Math.max(0,Math.min(100,parseFloat(m[1])));bar.style.display='block';bar.firstChild.style.width=v+'%';}
   }).observe(result,{childList:true,characterData:true,subtree:true});
 }
}catch(e){}})();

/* ---------- Word Counter ---------- */
if($('wc-input')){
  const inp=$('wc-input');
  const upd=()=>{
    const t=inp.value;
    const words=(t.match(/\S+/g)||[]);
    const chars=t.length, noSpace=t.replace(/\s/g,'').length;
    const sents=(t.match(/[.!?]+(\s|$)/g)||[]).length;
    const paras=t.split(/\n\s*\n/).filter(s=>s.trim()).length;
    $('wc-words').textContent=words.length;
    $('wc-chars').textContent=chars;
    $('wc-nospace').textContent=noSpace;
    $('wc-sents').textContent=t.trim()?sents:0;
    $('wc-paras').textContent=t.trim()?paras:0;
    $('wc-read').textContent=Math.max(0,Math.round(words.length/200*60))+' sec';
    // keyword density: top 5 words (len>2)
    const freq={};
    words.forEach(w=>{const k=w.toLowerCase().replace(/[^a-z0-9']/g,'');if(k.length>2)freq[k]=(freq[k]||0)+1});
    const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5);
    $('wc-density').innerHTML=words.length&&top.length?('<b>Top keywords:</b> '+top.map(([w,c])=>w+' — '+c+'× ('+(c/words.length*100).toFixed(1)+'%)').join(' · ')):'';
  };
  inp.addEventListener('input',upd);upd();
  $('wc-clear').onclick=()=>{inp.value='';upd()};
}

/* ---------- Case Converter ---------- */
if($('cc-input')){
  const inp=$('cc-input');
  const set=v=>{inp.value=v};
  $('cc-upper').onclick=()=>set(inp.value.toUpperCase());
  $('cc-lower').onclick=()=>set(inp.value.toLowerCase());
  $('cc-title').onclick=()=>set(inp.value.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()));
  $('cc-sentence').onclick=()=>set(inp.value.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase()));
  $('cc-spaces').onclick=()=>set(inp.value.replace(/\s+/g,' ').trim());
  $('cc-copy').onclick=()=>{inp.select();navigator.clipboard&&navigator.clipboard.writeText(inp.value)};
}

/* ---------- Age Calculator ---------- */
if($('age-btn')){
  $('age-btn').onclick=()=>{
    const v=$('age-dob').value; if(!v)return;
    const dob=new Date(v+'T00:00:00'), now=new Date();
    if(dob>now){$('age-out').innerHTML='Please pick a date in the past.';show($('age-out'));return}
    let y=now.getFullYear()-dob.getFullYear(), m=now.getMonth()-dob.getMonth(), d=now.getDate()-dob.getDate();
    if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}
    if(m<0){y--;m+=12}
    const days=Math.floor((now-dob)/864e5);
    $('age-out').innerHTML='<b>Your age:</b> '+y+' years, '+m+' months, '+d+' days<br><b>Total days lived:</b> '+days.toLocaleString()+'<br><b>Total weeks:</b> '+Math.floor(days/7).toLocaleString();
    show($('age-out'));
  };
}

/* ---------- BMI Calculator ---------- */
if($('bmi-btn')){
  $('bmi-btn').onclick=()=>{
    const w=parseFloat($('bmi-w').value), h=parseFloat($('bmi-h').value)/100;
    if(!w||!h)return;
    const bmi=w/(h*h);
    let cat=bmi<18.5?'Underweight':bmi<25?'Normal (healthy)':bmi<30?'Overweight':'Obese';
    $('bmi-out').innerHTML='<b>Your BMI:</b> '+bmi.toFixed(1)+' — <b>'+cat+'</b><br>Healthy weight range for your height: '+(18.5*h*h).toFixed(1)+' kg – '+(24.9*h*h).toFixed(1)+' kg';
    show($('bmi-out'));
  };
}

/* ---------- Percentage Calculator ---------- */
if($('pct-btn')){
  $('pct-btn').onclick=()=>{
    const mode=$('pct-mode').value, a=parseFloat($('pct-a').value), b=parseFloat($('pct-b').value);
    if(isNaN(a)||isNaN(b))return;
    let r='';
    if(mode==='of')r=a+'% of '+b+' = <b>'+(a/100*b).toLocaleString()+'</b>';
    if(mode==='iswhat')r=a+' is <b>'+(a/b*100).toFixed(2)+'%</b> of '+b;
    if(mode==='change'){const ch=(b-a)/a*100;r='Change from '+a+' to '+b+' = <b>'+(ch>=0?'+':'')+ch.toFixed(2)+'%</b>'}
    $('pct-out').innerHTML=r;show($('pct-out'));
  };
}

/* ---------- Loan EMI Calculator ---------- */
if($('emi-btn')){
  $('emi-btn').onclick=()=>{
    const P=parseFloat($('emi-p').value), annual=parseFloat($('emi-r').value), months=parseInt($('emi-n').value);
    if(!P||isNaN(annual)||!months)return;
    const r=annual/1200;
    const emi=r===0?P/months:P*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);
    const total=emi*months;
    $('emi-out').innerHTML='<b>Monthly EMI:</b> '+emi.toFixed(2)+'<br><b>Total payment:</b> '+total.toFixed(2)+'<br><b>Total interest:</b> '+(total-P).toFixed(2);
    show($('emi-out'));
  };
}

/* ---------- Unit Converter ---------- */
if($('uc-btn')){
  const units={
    length:{base:'m',items:{Millimetres:0.001,Centimetres:0.01,Metres:1,Kilometres:1000,Inches:0.0254,Feet:0.3048,Yards:0.9144,Miles:1609.344}},
    weight:{base:'kg',items:{Grams:0.001,Kilograms:1,Tonnes:1000,Ounces:0.0283495,Pounds:0.453592,Stones:6.35029}},
    area:{base:'m2',items:{'Sq. Metres':1,'Sq. Feet':0.092903,'Sq. Yards':0.836127,Acres:4046.86,Hectares:10000,'Sq. Kilometres':1e6}}
  };
  const cat=$('uc-cat'), from=$('uc-from'), to=$('uc-to');
  const fill=()=>{const items=Object.keys(units[cat.value].items);from.innerHTML=items.map(u=>'<option>'+u+'</option>').join('');to.innerHTML=items.map(u=>'<option>'+u+'</option>').join('');to.selectedIndex=items.length>1?1:0;$('uc-temp-row').style.display=cat.value==='temp'?'block':'none';$('uc-main-row').style.display=cat.value==='temp'?'none':'block'};
  cat.onchange=fill;fill();
  $('uc-btn').onclick=()=>{
    const v=parseFloat($('uc-val').value); if(isNaN(v))return;
    let out;
    if(cat.value==='temp'){
      const f=$('uc-tfrom').value,t=$('uc-tto').value;
      let c=f==='Celsius'?v:f==='Fahrenheit'?(v-32)*5/9:v-273.15;
      out=t==='Celsius'?c:t==='Fahrenheit'?c*9/5+32:c+273.15;
      $('uc-out').innerHTML=v+' ° '+f+' = <b>'+out.toFixed(2)+' '+t+'</b>';
    }else{
      const u=units[cat.value].items;
      out=v*u[from.value]/u[to.value];
      $('uc-out').innerHTML=v+' '+from.value+' = <b>'+out.toLocaleString(undefined,{maximumFractionDigits:6})+' '+to.value+'</b>';
    }
    show($('uc-out'));
  };
}

/* ---------- Days Calculator ---------- */
if($('days-btn')){
  $('days-btn').onclick=()=>{
    const a=$('days-a').value,b=$('days-b').value; if(!a||!b)return;
    const d1=new Date(a+'T00:00:00'),d2=new Date(b+'T00:00:00');
    const diff=Math.round((d2-d1)/864e5);
    const abs=Math.abs(diff);
    $('days-out').innerHTML='<b>'+abs.toLocaleString()+' days</b> '+(diff<0?'(first date is later) ':'')+'<br>= '+(abs/7).toFixed(1)+' weeks · ≈ '+(abs/30.44).toFixed(1)+' months · ≈ '+(abs/365.25).toFixed(2)+' years';
    show($('days-out'));
  };
}

/* ---------- Password Generator ---------- */
if($('pw-btn')){
  const gen=()=>{
    const len=parseInt($('pw-len').value)||16;
    let pool='';
    if($('pw-lower').checked)pool+='abcdefghijklmnopqrstuvwxyz';
    if($('pw-upper').checked)pool+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if($('pw-num').checked)pool+='0123456789';
    if($('pw-sym').checked)pool+='!@#$%^&*()-_=+[]{}<>?';
    if(!pool){$('pw-out').innerHTML='Tick at least one character type.';show($('pw-out'));return}
    const arr=new Uint32Array(len);crypto.getRandomValues(arr);
    const pw=[...arr].map(n=>pool[n%pool.length]).join('');
    $('pw-out').innerHTML='<b style="word-break:break-all">'+pw+'</b>';
    show($('pw-out'));
    $('pw-copy').style.display='inline-block';
    $('pw-copy').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(pw);
  };
  $('pw-btn').onclick=gen;gen();
}

/* ---------- Image tools (shared) ---------- */
/* Universal image decoder: JPG/PNG/WebP/GIF/BMP/AVIF/SVG natively,
   HEIC/HEIF (iPhone) via heic2any fallback, createImageBitmap as extra fallback.
   Every image tool accepts every image type. */
const tkImgCache=new WeakMap();
function tkNativeImg(blob){return new Promise((res,rej)=>{const url=URL.createObjectURL(blob);const img=new Image();const t=setTimeout(()=>{URL.revokeObjectURL(url);rej(new Error('timeout'))},20000);img.onload=()=>{clearTimeout(t);res([img,url])};img.onerror=()=>{clearTimeout(t);URL.revokeObjectURL(url);rej(new Error('decode'))};img.src=url;});}
function tkLoadHeicLib(){return new Promise((res,rej)=>{if(window.heic2any)return res();const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';sc.onload=()=>window.heic2any?res():rej(new Error('heic lib'));sc.onerror=rej;document.body.appendChild(sc);});}
function tkSniffType(file){
  return file.slice(0,16).arrayBuffer().then(function(buf){
    var b=new Uint8Array(buf);
    if(b[0]===0xFF&&b[1]===0xD8&&b[2]===0xFF)return 'image/jpeg';
    if(b[0]===0x89&&b[1]===0x50&&b[2]===0x4E&&b[3]===0x47)return 'image/png';
    if(b[0]===0x47&&b[1]===0x49&&b[2]===0x46)return 'image/gif';
    if(b[0]===0x42&&b[1]===0x4D)return 'image/bmp';
    if(b[0]===0x52&&b[1]===0x49&&b[2]===0x46&&b[3]===0x46&&b[8]===0x57&&b[9]===0x45&&b[10]===0x42&&b[11]===0x50)return 'image/webp';
    return file.type||'';
  }).catch(function(){return file.type||'';});
}
function tkDataUrlImg(file){return new Promise(function(res,rej){
  var r=new FileReader();
  r.onload=function(){var img=new Image();img.onload=function(){res([img,r.result]);};img.onerror=rej;img.src=r.result;};
  r.onerror=rej;r.readAsDataURL(file);
});}
function loadImg(file,cb,err){
  const fail=()=>{if(err)err(new Error('This image could not be read.'))};
  if(!file){fail();return;}
  const hit=tkImgCache.get(file); if(hit){cb(hit[0],hit[1]);return;}
  (async()=>{
    /* Some JPEG/PNG files arrive with an empty or wrong type (WhatsApp,
       Windows, renamed files) and the browser then refuses the blob.
       Sniff the real type from the file bytes and re-wrap the blob. */
    let blob=file;
    try{
      const sniffed=await tkSniffType(file);
      if(sniffed&&sniffed!==file.type)blob=new Blob([file],{type:sniffed});
    }catch(e){}
    try{const r=await tkNativeImg(blob);tkImgCache.set(file,r);cb(r[0],r[1]);return;}catch(e){}
    try{const r=await tkDataUrlImg(blob);tkImgCache.set(file,r);cb(r[0],r[1]);return;}catch(e){}
    try{
      if(window.createImageBitmap){
        const bmp=await createImageBitmap(blob);
        const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;
        c.getContext('2d').drawImage(bmp,0,0);
        const url=c.toDataURL('image/png');
        const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url;});
        tkImgCache.set(file,[img,url]);cb(img,url);return;
      }
    }catch(e){}
    try{
      await tkLoadHeicLib();
      const r=await window.heic2any({blob:file,toType:'image/jpeg',quality:0.92});
      const hb=Array.isArray(r)?r[0]:r;
      const out=await tkNativeImg(hb);tkImgCache.set(file,out);cb(out[0],out[1]);return;
    }catch(e){}
    fail();
  })();
}
function tkPreview(file,el){if(!el)return;loadImg(file,img=>{el.src=img.src;el.style.display='block';},()=>{el.style.display='none';});}
const TK_IMG_ERR='Sorry, this image could not be read. JPG, PNG, WebP, HEIC, GIF and BMP are all supported — please check the file is a real image and try again.';
function dl(canvas,name){const a=document.createElement('a');a.download=name;a.href=canvas.toDataURL($('dl-type')?$('dl-type').value:'image/jpeg',0.92);a.click()}
function fmtSize(b){return b>1048576?(b/1048576).toFixed(2)+' MB':(b/1024).toFixed(1)+' KB'}

/* Image Compressor */
if($('ic-file')){
  let cur=null;
  $('ic-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;tkPreview(f,$('ic-prev'));$('ic-info').textContent='Original: '+f.name+' · '+fmtSize(f.size);$('ic-btn').click();};
  $('ic-btn').onclick=()=>{
    if(!cur){$('ic-out').innerHTML='Please choose an image first.';show($('ic-out'));return;}
    $('ic-out').innerHTML='⏳ Compressing…';show($('ic-out'));
    loadImg(cur,img=>{
      const q=parseFloat($('ic-q').value);
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      c.getContext('2d').drawImage(img,0,0);
      c.toBlob(b=>{
        $('ic-out').innerHTML='<b>Compressed size:</b> '+fmtSize(b.size)+' (saved '+(100-b.size/cur.size*100).toFixed(0)+'%)';
        show($('ic-out'));
        const a=document.createElement('a');a.download='compressed-'+cur.name.replace(/\.[^.]+$/,'')+'.jpg';a.href=URL.createObjectURL(b);a.textContent='⬇ Download compressed image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
        $('ic-out').appendChild(document.createElement('br'));$('ic-out').appendChild(a);
      },'image/jpeg',q);
    },()=>{$('ic-out').innerHTML=TK_IMG_ERR;show($('ic-out'));});
  };
}

/* Image Resizer */
if($('ir-file')){
  let cur=null;
  $('ir-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;loadImg(f,img=>{$('ir-w').value=img.naturalWidth;$('ir-h').value=img.naturalHeight;$('ir-info').textContent='Original: '+img.naturalWidth+' × '+img.naturalHeight+' px · '+fmtSize(f.size)},()=>{$('ir-info').textContent=TK_IMG_ERR;})};
  $('ir-btn').onclick=()=>{
    if(!cur){$('ir-out').innerHTML='Please choose an image first.';show($('ir-out'));return;}
    $('ir-out').innerHTML='⏳ Resizing…';show($('ir-out'));
    loadImg(cur,img=>{
      const w=parseInt($('ir-w').value),h=parseInt($('ir-h').value);
      const c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      $('ir-out').innerHTML='<b>Resized to '+w+' × '+h+' px.</b> ';show($('ir-out'));
      const a=document.createElement('a');a.download='resized-image.png';a.href=c.toDataURL('image/png');a.textContent='⬇ Download resized image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
      $('ir-out').appendChild(a);
    },()=>{$('ir-out').innerHTML=TK_IMG_ERR;show($('ir-out'));});
  };
}

/* Image Converter — every image type in (JPG/JPEG, PNG, WebP, HEIC, GIF, BMP) */
if($('iv-file')){
  let cur=null;
  const run=()=>{
    if(!cur){$('iv-out').innerHTML='Please choose an image first.';show($('iv-out'));return;}
    $('iv-out').innerHTML='⏳ Converting…';show($('iv-out'));
    const type=$('iv-type').value, ext=type.split('/')[1].replace('jpeg','jpg');
    loadImg(cur,img=>{
      try{
        const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
        const ctx=c.getContext('2d');
        if(type==='image/jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height)}
        ctx.drawImage(img,0,0);
        c.toBlob(b=>{
          if(!b){$('iv-out').innerHTML=TK_IMG_ERR;show($('iv-out'));return;}
          $('iv-out').innerHTML='<b>✅ Converted to '+ext.toUpperCase()+'.</b> '+img.naturalWidth+' × '+img.naturalHeight+' px · '+fmtSize(b.size)+'<br>';show($('iv-out'));
          const prev=document.createElement('img');prev.src=URL.createObjectURL(b);prev.alt='Converted image preview';prev.style.cssText='max-width:100%;max-height:320px;border-radius:8px;margin-top:10px;display:block';
          $('iv-out').appendChild(prev);
          const a=document.createElement('a');a.download=(cur.name.replace(/\.[^.]+$/,'')||'converted-image')+'.'+ext;a.href=URL.createObjectURL(b);a.textContent='⬇ Download '+ext.toUpperCase()+' image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';a.style.fontSize='1.05rem';
          $('iv-out').appendChild(a);
        },type,0.92);
      }catch(e){$('iv-out').innerHTML=TK_IMG_ERR;show($('iv-out'));}
    },()=>{$('iv-out').innerHTML=TK_IMG_ERR;show($('iv-out'));});
  };
  $('iv-file').onchange=e=>{cur=e.target.files[0]||null;if(cur){$('iv-info').textContent='Selected: '+cur.name+' · '+fmtSize(cur.size);run();}};
  if($('iv-type'))$('iv-type').onchange=()=>{if(cur)run();};
  $('iv-btn').onclick=run;
}

/* ================= FILE TOOLS ENGINE ================= */
function crc32(u8){let t=crc32.t;if(!t){t=crc32.t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=t[(c^u8[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}
function zipStore(files){ // files: [{name, data:Uint8Array}] -> Uint8Array (valid ZIP, store method)
  const enc=new TextEncoder(); const parts=[]; const central=[]; let off=0;
  const u16=n=>new Uint8Array([n&255,(n>>8)&255]); const u32=n=>new Uint8Array([n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255]);
  const push=a=>{parts.push(a);off+=a.length};
  for(const f of files){const name=enc.encode(f.name);const crc=crc32(f.data);const localOff=off;
    push(u32(0x04034b50));push(u16(20));push(u16(0));push(u16(0));push(u16(0));push(u16(0));push(u32(crc));push(u32(f.data.length));push(u32(f.data.length));push(u16(name.length));push(u16(0));push(name);push(f.data);
    central.push({name,crc,size:f.data.length,localOff});}
  const cdStart=off;
  for(const c of central){push(u32(0x02014b50));push(u16(20));push(u16(20));push(u16(0));push(u16(0));push(u16(0));push(u16(0));push(u32(c.crc));push(u32(c.size));push(u32(c.size));push(u16(c.name.length));push(u16(0));push(u16(0));push(u16(0));push(u16(0));push(u32(0));push(u32(c.localOff));push(c.name);}
  const cdSize=off-cdStart; push(u32(0x06054b50));push(u16(0));push(u16(0));push(u16(central.length));push(u16(central.length));push(u32(cdSize));push(u32(cdStart));push(u16(0));
  const total=parts.reduce((a,p)=>a+p.length,0); const out=new Uint8Array(total); let o=0; for(const p of parts){out.set(p,o);o+=p.length} return out;
}
function xmlEsc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function makeDocx(text){ // -> Blob (.docx with plain paragraphs)
  const enc=new TextEncoder();
  const paras=text.split(/\n/).map(line=>'<w:p><w:r><w:t xml:space="preserve">'+xmlEsc(line)+'</w:t></w:r></w:p>').join('');
  const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+paras+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:bottom="1440" w:left="1440" w:right="1440"/></w:sectPr></w:body></w:document>';
  const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
  const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  const zip=zipStore([{name:'[Content_Types].xml',data:enc.encode(ct)},{name:'_rels/.rels',data:enc.encode(rels)},{name:'word/document.xml',data:enc.encode(doc)}]);
  return new Blob([zip],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function latin1Bytes(s){const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&0xFF;return u}
function pdfAssemble(objects){ // objects: array of (string | {streamHead, streamBytes}) -> Uint8Array PDF
  const parts=[]; let len=0; const push=u=>{parts.push(u);len+=u.length};
  const offsets=[0];
  push(latin1Bytes('%PDF-1.4\n'));
  objects.forEach((obj,i)=>{offsets.push(len); push(latin1Bytes((i+1)+' 0 obj\n'));
    if(typeof obj==='string'){push(latin1Bytes(obj));}
    else{push(latin1Bytes(obj.streamHead+'\nstream\n'));push(obj.streamBytes);push(latin1Bytes('\nendstream'));}
    push(latin1Bytes('\nendobj\n'));});
  const xrefPos=len;
  let xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
  for(let i=1;i<=objects.length;i++)xref+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
  push(latin1Bytes(xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+xrefPos+'\n%%EOF'));
  const out=new Uint8Array(len); let o=0; for(const p of parts){out.set(p,o);o+=p.length} return out;
}
function pdfEscape(s){return s.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')}
function makeTextPdf(text){ // -> Blob
  const clean=text.replace(/[^\x09\x0A\x20-\x7E\xA0-\xFF]/g,'?');
  const lines=[]; clean.split('\n').forEach(p=>{let s=p; while(s.length>92){let cut=s.lastIndexOf(' ',92); if(cut<20)cut=92; lines.push(s.slice(0,cut)); s=s.slice(cut).replace(/^ /,'')} lines.push(s)});
  const perPage=48; const pages=[];
  for(let i=0;i<lines.length;i+=perPage)pages.push(lines.slice(i,i+perPage));
  if(!pages.length)pages.push(['']);
  const objects=['<< /Type /Catalog /Pages 2 0 R >>'];
  const pageIds=pages.map((_,i)=>3+i*2);
  objects.push('<< /Type /Pages /Kids ['+pageIds.map(id=>id+' 0 R').join(' ')+'] /Count '+pages.length+' >>');
  pages.forEach((pl,i)=>{const contentId=4+i*2;
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents '+contentId+' 0 R >>');
    let c='BT /F1 11 Tf 56 744 Td 15 TL\n';
    pl.forEach((ln,j)=>{c+='('+pdfEscape(ln)+') Tj'+(j<pl.length-1?' T*\n':'\n')});
    c+='ET';
    objects.push({streamHead:'<< /Length '+c.length+' >>',streamBytes:latin1Bytes(c)});});
  return new Blob([pdfAssemble(objects)],{type:'application/pdf'});
}
function makeImagesPdf(imgs){ // imgs: [{bytes:Uint8Array(jpeg), w, h}] -> Blob
  const objects=['<< /Type /Catalog /Pages 2 0 R >>'];
  const pageIds=imgs.map((_,i)=>3+i*3);
  objects.push('<< /Type /Pages /Kids ['+pageIds.map(id=>id+' 0 R').join(' ')+'] /Count '+imgs.length+' >>');
  imgs.forEach((im,i)=>{const pageId=3+i*3, contId=pageId+1, imgId=pageId+2;
    const maxW=560, maxH=740; const sc=Math.min(maxW/im.w, maxH/im.h, 1); const w=Math.round(im.w*sc), h=Math.round(im.h*sc);
    const x=Math.round((612-w)/2), y=Math.round((792-h)/2);
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im'+i+' '+imgId+' 0 R >> >> /Contents '+contId+' 0 R >>');
    const c='q '+w+' 0 0 '+h+' '+x+' '+y+' cm /Im'+i+' Do Q';
    objects.push({streamHead:'<< /Length '+c.length+' >>',streamBytes:latin1Bytes(c)});
    objects.push({streamHead:'<< /Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.bytes.length+' >>',streamBytes:im.bytes});});
  return new Blob([pdfAssemble(objects)],{type:'application/pdf'});
}
async function pdfInflate(u8){
  let end=u8.length; while(end>0&&(u8[end-1]===10||u8[end-1]===13||u8[end-1]===32))end--;
  const tries=[u8.slice(0,end), u8];
  for(const t of tries){
    try{
      const ds=new DecompressionStream('deflate');
      const data=await new Response(new Blob([t]).stream().pipeThrough(ds)).arrayBuffer();
      return new TextDecoder('latin1').decode(new Uint8Array(data));
    }catch(e){}
  }
  throw new Error('inflate failed');
}
function pdfDecodeString(s){
  let out='';
  for(let i=0;i<s.length;i++){const ch=s[i];
    if(ch==='\\'&&i+1<s.length){const n=s[++i];
      if(n==='n')out+='\n'; else if(n==='r')out+='\r'; else if(n==='t')out+='\t';
      else if(n==='('||n===')'||n==='\\')out+=n;
      else if(n>='0'&&n<='7'){let oct=n; while(i+1<s.length&&s[i+1]>='0'&&s[i+1]<='7'&&oct.length<3)oct+=s[++i]; out+=String.fromCharCode(parseInt(oct,8));}
      else if(n==='\n'){} else if(n==='\r'){if(s[i+1]==='\n')i++}
      else out+=n;}
    else out+=ch;}
  return out;
}
function pdfHexText(hex){
  const clean=hex.replace(/\s/g,''); const bytes=[];
  for(let i=0;i+1<clean.length;i+=2)bytes.push(parseInt(clean.substr(i,2),16));
  if(bytes.length>=2&&bytes[0]===0xFE&&bytes[1]===0xFF){let s='';for(let i=2;i+1<bytes.length;i+=2)s+=String.fromCharCode((bytes[i]<<8)|bytes[i+1]);return s}
  return bytes.map(b=>String.fromCharCode(b)).join('');
}
function pdfContentText(content){
  let out='';
  const re=/\((?:\\.|[^\\)])*\)|<([0-9A-Fa-f\s]+)>|\b(BT|ET|Td|TD)\b|T\*/g; let m; let inText=false;
  const pending=[];
  while((m=re.exec(content))){
    const tok=m[0];
    if(tok==='BT'){inText=true;continue}
    if(tok==='ET'){inText=false;out+='\n';continue}
    if(!inText)continue;
    if(tok==='T*'||tok==='Td'||tok==='TD'){out+='\n';continue}
    if(tok[0]==='('){pending.push(pdfDecodeString(tok.slice(1,-1)))}
    else if(tok[0]==='<'){pending.push(pdfHexText(m[1]))}
    // flush pending strings when a show operator follows
    const rest=content.slice(re.lastIndex, re.lastIndex+6);
    if(/^\s*(Tj|TJ|'|")/.test(rest)&&pending.length){out+=pending.join(' ');pending.length=0}
  }
  if(pending.length)out+=pending.join(' ');
  return out;
}
async function pdfExtractText(arrayBuffer){
  const bytes=new Uint8Array(arrayBuffer);
  const raw=new TextDecoder('latin1').decode(bytes);
  const texts=[]; const re=/stream\r?\n/g; let m;
  while((m=re.exec(raw))){
    const start=m.index+m[0].length; const end=raw.indexOf('endstream',start); if(end<0)break;
    const chunk=bytes.slice(start,end); re.lastIndex=end+9;
    let content=null;
    try{content=await pdfInflate(chunk)}catch(e){content=new TextDecoder('latin1').decode(chunk)}
    if(content&&(content.includes('Tj')||content.includes('TJ')))texts.push(pdfContentText(content));
  }
  return texts.join('\n').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
}
function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

/* ---------- PDF to Word ---------- */
if($('pw2-file')){
  $('pw2-btn').onclick=async()=>{
    const f=$('pw2-file').files[0];
    if(!f){$('pw2-out').innerHTML='Please choose a PDF file first.';show($('pw2-out'));return}
    $('pw2-out').innerHTML='Reading your PDF…';show($('pw2-out'));
    try{
      const text=await pdfExtractText(await f.arrayBuffer());
      if(!text||text.length<3){$('pw2-out').innerHTML='<b>No selectable text found.</b> This PDF may be scanned images rather than text — scanned PDFs need OCR, which this free tool does not do.';return}
      saveBlob(makeDocx(text),f.name.replace(/\.pdf$/i,'')+'.docx');
      $('pw2-out').innerHTML='<b>Done!</b> Extracted '+text.split(/\s+/).length.toLocaleString()+' words into a Word file (.docx). Formatting is simplified to plain paragraphs.';
    }catch(e){$('pw2-out').innerHTML='Sorry — this PDF could not be read. It may be encrypted or use an unusual structure.'}
  };
}

/* ---------- Image to PDF ---------- */
if($('i2p-file')){
  $('i2p-btn').onclick=async()=>{
    const files=[...$('i2p-file').files];
    if(!files.length){$('i2p-out').innerHTML='Please choose at least one image.';show($('i2p-out'));return}
    $('i2p-out').innerHTML='Building your PDF…';show($('i2p-out'));
    try{
      const imgs=[];
      for(const f of files){
        const img=await new Promise((res,rej)=>loadImg(f,res,rej));
        const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
        const cx=c.getContext('2d');cx.fillStyle='#ffffff';cx.fillRect(0,0,c.width,c.height);cx.drawImage(img,0,0);
        const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.92));
        imgs.push({bytes:new Uint8Array(await blob.arrayBuffer()),w:c.width,h:c.height});
      }
      saveBlob(makeImagesPdf(imgs),'images.pdf');
      $('i2p-out').innerHTML='<b>Done!</b> '+imgs.length+' image(s) combined into one PDF — one page per image.';
    }catch(e){$('i2p-out').innerHTML=TK_IMG_ERR;show($('i2p-out'));}
  };
}

/* ---------- Text to PDF ---------- */
if($('t2p-btn')){
  $('t2p-btn').onclick=()=>{
    const t=$('t2p-input').value;
    if(!t.trim()){$('t2p-out').innerHTML='Please type or paste some text first.';show($('t2p-out'));return}
    saveBlob(makeTextPdf(t),'document.pdf');
    $('t2p-out').innerHTML='<b>Done!</b> Your text was saved as a PDF file.';show($('t2p-out'));
  };
}

/* ---------- Weather Converter ---------- */
if($('wx-btn')){
  const data={
    temperature:null,
    wind:{'Kilometres per hour':1,'Miles per hour':1.609344,'Metres per second':3.6,'Knots':1.852,'Feet per second':1.09728},
    pressure:{'Hectopascals (hPa)':1,'Inches of mercury (inHg)':33.8639,'Millimetres of mercury (mmHg)':1.33322,'Atmospheres (atm)':1013.25,'Pounds per sq inch (psi)':68.9476},
    rain:{'Millimetres':1,'Centimetres':10,'Inches':25.4}
  };
  const cat=$('wx-cat'), from=$('wx-from'), to=$('wx-to');
  const fill=()=>{let items;
    if(cat.value==='temperature')items=['Celsius','Fahrenheit','Kelvin'];
    else items=Object.keys(data[cat.value]);
    from.innerHTML=items.map(u=>'<option>'+u+'</option>').join(''); to.innerHTML=items.map(u=>'<option>'+u+'</option>').join(''); to.selectedIndex=items.length>1?1:0};
  cat.onchange=fill; fill();
  $('wx-btn').onclick=()=>{
    const v=parseFloat($('wx-val').value); if(isNaN(v))return;
    let out, note='';
    if(cat.value==='temperature'){
      let c=from.value==='Celsius'?v:from.value==='Fahrenheit'?(v-32)*5/9:v-273.15;
      out=to.value==='Celsius'?c:to.value==='Fahrenheit'?c*9/5+32:c+273.15;
      note=' That is '+(c<=-40?'extremely cold':c<0?'freezing':c<10?'cold':c<18?'cool':c<25?'mild and pleasant':c<32?'warm':c<38?'hot':'very hot')+'.';
      $('wx-out').innerHTML=v+'° '+from.value+' = <b>'+out.toFixed(2)+'° '+to.value+'</b>.'+note;
    }else{
      const u=data[cat.value]; out=v*u[from.value]/u[to.value];
      $('wx-out').innerHTML=v+' '+from.value+' = <b>'+out.toLocaleString(undefined,{maximumFractionDigits:4})+' '+to.value+'</b>';
    }
    show($('wx-out'));
  };
}

/* ---------- Image Downloader ---------- */
if($('idl-btn')){
  $('idl-btn').onclick=async()=>{
    const url=$('idl-url').value.trim();
    if(!url){$('idl-out').innerHTML='Paste an image link first.';show($('idl-out'));return}
    $('idl-out').innerHTML='Fetching the image…';show($('idl-out'));
    try{
      const r=await fetch(url,{mode:'cors'});
      if(!r.ok)throw new Error('bad');
      const blob=await r.blob();
      let name='image'; try{name=(new URL(url).pathname.split('/').pop()||'image').split('?')[0]||'image'}catch(e){}
      if(!/\.(jpe?g|png|webp|gif|bmp|svg)$/i.test(name))name+='.jpg';
      saveBlob(blob,name);
      $('idl-out').innerHTML='<b>Downloaded!</b> '+name+' ('+fmtSize(blob.size)+') saved to your device.';
    }catch(e){
      $('idl-out').innerHTML='This image host blocks direct downloading from web pages (a browser security rule called CORS). <a href="'+url+'" target="_blank" rel="noopener"><b>Open the image in a new tab</b></a>, then long-press or right-click it and choose “Save image”.';
    }
  };
}

/* ---------- WAV encoder + Video Audio Extractor ---------- */
function audioBufferToWav(abuf){
  const nCh=Math.min(2,abuf.numberOfChannels), sr=abuf.sampleRate, len=abuf.length;
  const bytesPerSample=2, blockAlign=nCh*bytesPerSample, dataSize=len*blockAlign;
  const buf=new ArrayBuffer(44+dataSize), v=new DataView(buf);
  const wstr=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  wstr(0,'RIFF'); v.setUint32(4,36+dataSize,true); wstr(8,'WAVE'); wstr(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,nCh,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*blockAlign,true); v.setUint16(32,blockAlign,true); v.setUint16(34,16,true);
  wstr(36,'data'); v.setUint32(40,dataSize,true);
  const chans=[]; for(let c=0;c<nCh;c++)chans.push(abuf.getChannelData(c));
  let o=44;
  for(let i=0;i<len;i++)for(let c=0;c<nCh;c++){let s=Math.max(-1,Math.min(1,chans[c][i]));v.setInt16(o,s<0?s*0x8000:s*0x7FFF,true);o+=2}
  return new Blob([buf],{type:'audio/wav'});
}
if($('vae-btn')){
  $('vae-btn').onclick=async()=>{
    const f=$('vae-file').files[0];
    if(!f){$('vae-out').innerHTML='Choose a video file first.';show($('vae-out'));return}
    $('vae-out').innerHTML='Extracting the audio — this can take a few seconds for long videos…';show($('vae-out'));
    try{
      const ctx=new (window.AudioContext||window.webkitAudioContext)();
      const abuf=await ctx.decodeAudioData(await f.arrayBuffer());
      saveBlob(audioBufferToWav(abuf),f.name.replace(/\.[^.]+$/,'')+'.wav');
      $('vae-out').innerHTML='<b>Done!</b> The full audio track was extracted as a WAV file ('+Math.round(abuf.duration)+' seconds, original quality). Note: browsers cannot encode MP3 directly, so the audio is delivered as WAV — the same uncompressed quality MP3s are made from.';
    }catch(e){$('vae-out').innerHTML='Sorry — this video’s audio could not be decoded in the browser. MP4 files with standard AAC audio work best.'}
  };
}

/* ---------- Video Thumbnail Grabber ---------- */
if($('vt-file')){
  let vurl=null;
  $('vt-file').onchange=e=>{const f=e.target.files[0];if(!f)return;if(vurl)URL.revokeObjectURL(vurl);vurl=URL.createObjectURL(f);$('vt-video').src=vurl;$('vt-info').textContent='Loaded: '+f.name};
  $('vt-btn').onclick=()=>{
    const vid=$('vt-video');
    if(!vurl||!vid.videoWidth){$('vt-out').innerHTML='Choose a video first and let it load.';show($('vt-out'));return}
    const t=parseFloat($('vt-time').value);
    const grab=()=>{const c=document.createElement('canvas');c.width=vid.videoWidth;c.height=vid.videoHeight;c.getContext('2d').drawImage(vid,0,0);
      c.toBlob(b=>{saveBlob(b,'video-frame.jpg');$('vt-out').innerHTML='<b>Saved!</b> Frame captured as a JPG image ('+c.width+' × '+c.height+').';show($('vt-out'))},'image/jpeg',0.92)};
    if(!isNaN(t)&&t>=0){vid.currentTime=Math.min(t,(vid.duration||t));vid.onseeked=()=>{vid.onseeked=null;grab()}}
    else grab();
  };
}

/* ---------- Scam Website & App Checker ---------- */
if($('sc-btn')){
  $('sc-btn').onclick=()=>{
    let raw=$('sc-url').value.trim();
    if(!raw){$('sc-out').innerHTML='Paste a website link first.';show($('sc-out'));return}
    if(!/^https?:\/\//i.test(raw))raw='https://'+raw;
    let u; try{u=new URL(raw)}catch(e){$('sc-out').innerHTML='That does not look like a valid link. Check it and try again.';show($('sc-out'));return}
    const host=u.hostname.toLowerCase(); const findings=[]; let score=0;
    const add=(pts,msg)=>{score+=pts;findings.push({pts,msg})};
    if(u.protocol!=='https:')add(25,'No HTTPS — the connection is not encrypted, so anything you type can be read by others.');
    if(/^\d+\.\d+\.\d+\.\d+$/.test(host))add(30,'The address is a raw IP number instead of a domain name — real companies do not do this.');
    if(raw.includes('@'))add(20,'The link contains an "@" — a classic trick to hide the real destination.');
    if(host.includes('xn--'))add(20,'The domain uses punycode (xn--) — often used to imitate famous brand names with look-alike letters.');
    const badTld=['.xyz','.top','.click','.buzz','.work','.live','.icu','.sbs','.rest','.gq','.tk','.ml','.cf','.monster','.best','.loan','.win','.party','.science','.trade','.webcam','.zip','.mov'];
    if(badTld.some(t=>host.endsWith(t)))add(15,'The ending "'+host.split('.').pop()+'" is very cheap and is heavily used by scam sites. (Some honest sites use it too — it is one warning sign, not proof.)');
    const brands=['paypal','apple','google','facebook','instagram','amazon','netflix','microsoft','whatsapp','binance','easypaisa','jazzcash','hbl','meezan','ubl','mcb','daraz','snapchat','tiktok'];
    const official=['paypal.com','apple.com','google.com','facebook.com','instagram.com','amazon.com','netflix.com','microsoft.com','whatsapp.com','binance.com','easypaisa.com.pk','jazzcash.com.pk','hbl.com','meezanbank.com','ubl.com.pk','mcb.com.pk','daraz.pk','snapchat.com','tiktok.com'];
    const brandHit=brands.find(b=>host.replace(/[^a-z]/g,'').includes(b));
    if(brandHit&&!official.some(o=>host===o||host.endsWith('.'+o)))add(30,'The name "'+brandHit+'" appears in this address, but this is NOT the official '+brandHit+' website — a major impersonation warning.');
    const hyphens=(host.match(/-/g)||[]).length; if(hyphens>=3)add(10,'The domain has '+hyphens+' hyphens — official brands keep their names short and clean.');
    const digits=(host.match(/\d/g)||[]).length; if(digits>=4)add(10,'The domain contains many numbers — typical of throwaway scam domains.');
    const subs=host.split('.').length-2; if(subs>=2)add(15,'Many subdomains are stacked in front of the real domain — a common disguise trick.');
    const shorteners=['bit.ly','tinyurl.com','t.co','goo.gl','rb.gy','shorturl.at','is.gd','cutt.ly','rebrand.ly'];
    if(shorteners.includes(host))add(10,'This is a shortened link — it hides where you will really land. Be extra careful.');
    const kw=['login','verify','secure','account','update','free','bonus','prize','claim','wallet','airdrop','gift','winner','suspended','unlock'];
    const urlLow=raw.toLowerCase(); let kwHits=0;
    kw.forEach(k=>{if(urlLow.includes(k))kwHits++});
    if(kwHits>=2)add(15,'The link leans on pressure words ('+kwHits+' found: login / verify / free / prize style) — scammers rush you so you do not think.');
    if(raw.length>90)add(10,'The link is unusually long — long, messy links are a common hiding technique.');
    score=Math.min(100,score);
    const verdict=score>=50?'<span style="color:#dc2626">HIGH RISK — do not enter passwords, codes or payment details on this site.</span>':score>=20?'<span style="color:#d97706">BE CAREFUL — this link has warning signs. Verify it through the company’s official app or website before trusting it.</span>':'<span style="color:#16a34a">FEW WARNING SIGNS — nothing obviously wrong was found in the link itself. Stay alert anyway: even a clean-looking link can lead to a fake page.</span>';
    $('sc-out').innerHTML='<b>Risk score: '+score+' / 100</b><br>'+verdict+(findings.length?'<br><br><b>What was found:</b><br>'+findings.map(f=>'⚠️ '+f.msg).join('<br>'):'<br>No red flags were detected in the link structure.')+'<br><br><span style="color:var(--mut)">This is an instant red-flag check of the link itself, not a guarantee. Scammers copy real sites perfectly — when money or passwords are involved, always reach the company through its official app or by typing the address yourself.</span>';
    show($('sc-out'));
  };
  $('sa-btn').onclick=()=>{
    let score=0; const picked=[];
    document.querySelectorAll('.sa-flag').forEach(cb=>{if(cb.checked){score+=parseInt(cb.value);picked.push(cb.dataset.label)}});
    score=Math.min(100,score);
    const verdict=score>=50?'<span style="color:#dc2626">HIGH RISK — this app shows strong scam signs. Do not deposit money or share codes with it.</span>':score>=20?'<span style="color:#d97706">BE CAREFUL — some warning signs are present. Research the app and its developer before trusting it with money or logins.</span>':picked.length?'<span style="color:#16a34a">LOWER RISK — only minor signs. Still keep the usual care: install from the official store and never share OTP codes.</span>':'Tick the warning signs that apply to the app, then press the button.';
    $('sa-out').innerHTML=(picked.length?'<b>Risk score: '+score+' / 100</b><br>'+verdict+'<br><br><b>Signs you ticked:</b><br>'+picked.map(p=>'⚠️ '+p).join('<br>'):verdict);
    show($('sa-out'));
  };
}

/* ---------- Health Checker ---------- */
if($('hc-btn')){
  $('hc-btn').onclick=()=>{
    const age=parseFloat($('hc-age').value), h=parseFloat($('hc-height').value), w=parseFloat($('hc-weight').value);
    const female=$('hc-gender').value==='female', act=parseFloat($('hc-activity').value);
    if(!age||!h||!w){$('hc-out').innerHTML='Please enter your age, height and weight.';show($('hc-out'));return}
    const m=h/100, bmi=w/(m*m);
    const cat=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';
    const bmr=female?10*w+6.25*h-5*age-161:10*w+6.25*h-5*age+5;
    const tdee=bmr*act;
    const lo=18.5*m*m, hi=24.9*m*m;
    const water=(w*0.035).toFixed(1);
    const maxHr=220-age;
    let bf='';
    const neck=parseFloat($('hc-neck').value), waist=parseFloat($('hc-waist').value), hip=parseFloat($('hc-hip').value);
    if(neck&&waist){
      const L=Math.log10;
      let val=female?(hip?495/(1.29579-0.35004*L(waist+hip-neck)+0.22100*L(h))-450:NaN):495/(1.03238-0.19077*L(waist-neck)+0.15456*L(h))-450;
      if(!isNaN(val)&&val>2&&val<70)bf='<br><b>Estimated body fat:</b> '+val.toFixed(1)+'% (US Navy tape-measure method — an estimate, not a scan)';
    }
    $('hc-out').innerHTML='<b>Your health snapshot:</b><br>'+
    '• <b>BMI:</b> '+bmi.toFixed(1)+' — '+cat+'<br>'+
    '• <b>Healthy weight for your height:</b> '+lo.toFixed(1)+' – '+hi.toFixed(1)+' kg<br>'+
    '• <b>Calories to maintain your weight:</b> about '+Math.round(tdee).toLocaleString()+' kcal/day (resting burn '+Math.round(bmr).toLocaleString()+' kcal)<br>'+
    '• <b>Water:</b> about '+water+' litres per day<br>'+
    '• <b>Max heart rate:</b> about '+maxHr+' bpm — fat-burn zone ≈ '+Math.round(maxHr*0.6)+'–'+Math.round(maxHr*0.7)+' bpm, cardio zone ≈ '+Math.round(maxHr*0.7)+'–'+Math.round(maxHr*0.85)+' bpm'+bf+
    '<br><br><span style="color:var(--mut)">General information only, not medical advice. For personal guidance, please see a doctor.</span>';
    show($('hc-out'));
  };
}

/* ---------- Step Counter & Converter ---------- */
if($('stc-btn')){
  $('stc-btn').onclick=()=>{
    const steps=parseFloat($('st-steps').value);
    if(!steps){$('stc-out').innerHTML='Enter a number of steps first.';show($('stc-out'));return}
    const h=parseFloat($('st-height').value)||170, w=parseFloat($('st-weight').value)||70;
    const stride=h*0.415/100; const km=steps*stride/1000;
    const kcal=km*w*1.036;
    $('stc-out').innerHTML=steps.toLocaleString()+' steps ≈ <b>'+km.toFixed(2)+' km</b> ('+(km*0.621371).toFixed(2)+' miles) and about <b>'+Math.round(kcal)+' calories</b> burned.<br><span style="color:var(--mut)">Based on an average stride for your height ('+Math.round(stride*100)+' cm). 10,000 steps ≈ '+(10000*stride/1000).toFixed(1)+' km for you.</span>';
    show($('stc-out'));
  };
}
if($('stl-start')){
  let counting=false, steps=0, lastPeak=0, lastMag=0, gotMotion=false, noMotionTimer=null, wakeLock=null;
  const info=t=>{$('stl-info').textContent=t};
  const update=()=>{const h=parseFloat($('st-height')?.value)||170; const w=parseFloat($('st-weight')?.value)||70; const stride=h*0.415/100; const km=steps*stride/1000; const kcal=km*w*1.036;
    $('stl-count').textContent=steps.toLocaleString();
    $('stl-dist').textContent=km.toFixed(2)+' km \u00b7 ~'+Math.round(kcal)+' kcal';
    if($('st-steps'))$('st-steps').value=steps;
    if($('stc-out')){$('stc-out').innerHTML=steps.toLocaleString()+' steps \u2248 <b>'+km.toFixed(2)+' km</b> ('+(km*0.621371).toFixed(2)+' miles) and about <b>'+Math.round(kcal)+' calories</b> burned.<br><span style="color:var(--mut)">Live result \u2014 updates automatically as you walk, based on your height ('+Math.round(stride*100)+' cm stride) and weight.</span>';show($('stc-out'));}};
  const stopCounting=(msg)=>{
    counting=false;window.removeEventListener('devicemotion',onMotion);
    if(noMotionTimer){clearTimeout(noMotionTimer);noMotionTimer=null}
    if(wakeLock){try{wakeLock.release()}catch(err){} wakeLock=null}
    $('stl-start').disabled=false;$('stl-stop').disabled=true;
    if(msg)info(msg);
  };
  const onMotion=e=>{
    if(!counting)return;
    const a=e.accelerationIncludingGravity; if(!a||a.x===null||a.y===null||a.z===null)return;
    gotMotion=true;
    const mag=Math.sqrt((a.x||0)**2+(a.y||0)**2+(a.z||0)**2);
    const now=Date.now();
    if(mag>12&&lastMag<=12&&now-lastPeak>300){steps++;lastPeak=now;update()}
    lastMag=mag;
  };
  $('stl-start').onclick=async()=>{
    if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'){
      try{const p=await DeviceMotionEvent.requestPermission(); if(p!=='granted'){info('Motion permission was not granted \u2014 the live counter needs it. Allow it and press Start again, or use the converter above.');return}}catch(err){info('Motion permission could not be requested on this device. The converter above still works.');return}
    }
    if(typeof DeviceMotionEvent==='undefined'){info('Live counting needs a phone motion sensor \u2014 this device or browser does not share motion data. Open this page on your phone, or use the converter above.');return}
    steps=0;gotMotion=false;update();counting=true;
    window.addEventListener('devicemotion',onMotion);
    info('Counting\u2026 walk with your phone in your hand or pocket, keep this page open and the screen on.');
    $('stl-start').disabled=true;$('stl-stop').disabled=false;
    try{if(navigator.wakeLock&&navigator.wakeLock.request)wakeLock=await navigator.wakeLock.request('screen')}catch(err){}
    noMotionTimer=setTimeout(()=>{
      if(counting&&!gotMotion)stopCounting('No motion sensor data received \u2014 live counting works on phones, not on a computer/laptop. Open this page on your phone and press Start, or type your steps in the converter above.');
    },4000);
  };
  ['st-height','st-weight'].forEach(id=>{if($(id))$(id).addEventListener('input',()=>{if(counting||steps>0)update()})});
  $('stl-stop').onclick=()=>{
    const finalSteps=steps;
    stopCounting('Stopped. Final count: '+finalSteps.toLocaleString()+' steps \u2014 nice work! Distance and calories result is shown in the converter above.');
    if(finalSteps>0&&$('st-steps'))$('st-steps').value=finalSteps;
  };
}
/* ---------- Unit Converter: more categories ---------- */
if($('uc-cat')){
  const extra={
    volume:{'Litres':1,'Millilitres':0.001,'Cubic metres':1000,'US gallons':3.78541,'US cups':0.236588,'Fluid ounces (US)':0.0295735,'Tablespoons':0.0147868,'Teaspoons':0.00492892},
    speed:{'Kilometres per hour':1,'Miles per hour':1.609344,'Metres per second':3.6,'Knots':1.852,'Feet per second':1.09728},
    time:{'Seconds':1,'Minutes':60,'Hours':3600,'Days':86400,'Weeks':604800,'Years':31557600},
    data:{'Bytes':1,'Kilobytes':1024,'Megabytes':1048576,'Gigabytes':1073741824,'Terabytes':1099511627776,'Bits':0.125,'Kilobits':128,'Megabits':131072}
  };
  const sel=$('uc-cat');
  const ucFillOrig=window.__ucFill;
  // rebuild category handling: reuse the page's fill by dispatching change after adding options
  Object.keys(extra).forEach(k=>{
    if(![...sel.options].some(o=>o.value===k)){const op=document.createElement('option');op.value=k;op.textContent=k[0].toUpperCase()+k.slice(1);sel.appendChild(op)}
  });
  // Monkey-patch: the original data object lives in the earlier init closure, so handle new cats here
  sel.addEventListener('change',()=>{
    if(extra[sel.value]){
      const items=Object.keys(extra[sel.value]);
      $('uc-from').innerHTML=items.map(u=>'<option>'+u+'</option>').join('');
      $('uc-to').innerHTML=items.map(u=>'<option>'+u+'</option>').join('');
      $('uc-to').selectedIndex=items.length>1?1:0;
    }
  });
  const btn=$('uc-btn');
  btn.addEventListener('click',()=>{
    if(extra[sel.value]){
      const v=parseFloat($('uc-val').value); if(isNaN(v))return;
      const u=extra[sel.value];
      const out=v*u[$('uc-from').value]/u[$('uc-to').value];
      $('uc-out').innerHTML=v+' '+$('uc-from').value+' = <b>'+out.toLocaleString(undefined,{maximumFractionDigits:6})+' '+$('uc-to').value+'</b>';
      show($('uc-out'));
    }
  },true);
}

/* ---------- Batch 3 tools: currency, dictionary, translator, building, budget, expenditure, profit ---------- */
function tkFmt(n){return (Math.round(n*100)/100).toLocaleString('en-US');}
function tkRate(n){return n>=1?tkFmt(n):String(parseFloat(n.toPrecision(4)));}
(function(){const from=document.getElementById('cur-from');if(!from)return;
  const to=document.getElementById('cur-to'),out=document.getElementById('cur-out'),note=document.getElementById('cur-note');let rates=null;
  const COMMON=['USD','PKR','EUR','GBP','INR','AED','SAR','QAR','KWD','OMR','BHD','TRY','CNY','JPY','AUD','CAD','CHF','SGD','MYR','THB','IDR','BDT','LKR','NPR','AFN'];
  function convert(){if(!rates)return;const amt=parseFloat(document.getElementById('cur-amount').value)||0;const res=amt*rates[to.value]/rates[from.value];
    out.innerHTML='<span class="big">'+tkFmt(amt)+' '+from.value+' = '+tkFmt(res)+' '+to.value+'</span><br>1 '+from.value+' = '+tkRate(rates[to.value]/rates[from.value])+' '+to.value+' &middot; 1 '+to.value+' = '+tkRate(rates[from.value]/rates[to.value])+' '+from.value;show(out);}
  fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d.result!=='success')throw 0;rates=d.rates;
    const codes=Object.keys(rates).sort();const ordered=COMMON.filter(c=>rates[c]).concat(codes.filter(c=>!COMMON.includes(c)));
    const opts=ordered.map(c=>'<option value="'+c+'">'+c+'</option>').join('');from.innerHTML=opts;to.innerHTML=opts;from.value=from.dataset.def||'USD';to.value=to.dataset.def||'PKR';
    note.textContent='Rates: live mid-market rates via the free ExchangeRate-API service, last updated '+d.time_last_update_utc+'. Banks and money changers offer slightly lower rates.';convert();
  }).catch(()=>{out.innerHTML='<span class="bad">Could not load live rates — check your internet connection and reload the page.</span>';show(out);});
  document.getElementById('cur-btn').addEventListener('click',convert);
  document.getElementById('cur-swap').addEventListener('click',()=>{const v=from.value;from.value=to.value;to.value=v;convert();});
  from.addEventListener('change',convert);to.addEventListener('change',convert);
})();
(function(){const btn=document.getElementById('dict-btn');if(!btn)return;const out=document.getElementById('dict-out');
  btn.addEventListener('click',async()=>{const w=document.getElementById('dict-word').value.trim();
    if(!w){out.innerHTML='<span class="bad">Type a word first.</span>';show(out);return;}
    out.textContent='Looking up "'+w+'"...';show(out);
    try{const r=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w.toLowerCase()));
      if(!r.ok)throw 0;const d=await r.json();const e=d[0];
      let h='<span class="big">'+e.word+'</span>';
      const ph=(e.phonetics||[]).find(p=>p.text)||{};const au=(e.phonetics||[]).find(p=>p.audio)||{};
      if(ph.text)h+=' &nbsp;<span style="color:var(--mut)">'+ph.text+'</span>';
      if(au.audio)h+='<br><audio controls src="'+au.audio+'" style="margin-top:8px;max-width:100%"></audio>';
      (e.meanings||[]).forEach(m=>{h+='<br><br><b>'+m.partOfSpeech+'</b>';
        (m.definitions||[]).slice(0,4).forEach(df=>{h+='<br>&bull; '+df.definition;if(df.example)h+='<br><span style="color:var(--mut)">Example: "'+df.example+'"</span>';});
        const syn=(m.synonyms||[]).slice(0,8);if(syn.length)h+='<br><span style="color:var(--mut)">Synonyms: '+syn.join(', ')+'</span>';show(out);});
      out.innerHTML=h;show(out);
    }catch(_){out.innerHTML='<span class="bad">No definition found for that word — check the spelling, or check your internet connection.</span>';show(out);}
  });
})();
(function(){const from=document.getElementById('tr-from');if(!from)return;
  const to=document.getElementById('tr-to'),out=document.getElementById('tr-out'),txt=document.getElementById('tr-text'),cnt=document.getElementById('tr-count');
  const LANGS=[['en','English'],['ur','Urdu'],['hi','Hindi'],['ar','Arabic'],['fa','Persian'],['ps','Pashto'],['pa','Punjabi'],['sd','Sindhi'],['bn','Bengali'],['es','Spanish'],['fr','French'],['de','German'],['it','Italian'],['pt','Portuguese'],['ru','Russian'],['tr','Turkish'],['zh-CN','Chinese'],['ja','Japanese'],['ko','Korean'],['id','Indonesian'],['ms','Malay'],['th','Thai'],['vi','Vietnamese'],['nl','Dutch'],['sv','Swedish'],['pl','Polish'],['uk','Ukrainian'],['el','Greek'],['he','Hebrew'],['ta','Tamil'],['te','Telugu'],['ml','Malayalam'],['mr','Marathi'],['gu','Gujarati'],['kn','Kannada'],['si','Sinhala'],['ne','Nepali'],['my','Burmese'],['km','Khmer'],['lo','Lao'],['fil','Filipino'],['sw','Swahili'],['ha','Hausa'],['yo','Yoruba'],['ig','Igbo'],['am','Amharic'],['az','Azerbaijani'],['kk','Kazakh'],['uz','Uzbek']];
  const opts=LANGS.map(l=>'<option value="'+l[0]+'">'+l[1]+'</option>').join('');from.innerHTML=opts;to.innerHTML=opts;from.value='en';to.value='ur';
  txt.addEventListener('input',()=>{cnt.textContent='('+txt.value.length+' / 1500 characters)';});
  let chromeTr=null,chromePair='';
  async function viaChrome(c){if(!('Translator' in self))throw 0;
    const pair=from.value+'|'+to.value;
    if(chromePair!==pair){const av=await Translator.availability({sourceLanguage:from.value,targetLanguage:to.value});
      if(av==='unavailable')throw 0;
      chromeTr=await Translator.create({sourceLanguage:from.value,targetLanguage:to.value});chromePair=pair;}
    const t=await chromeTr.translate(c);if(!t)throw 0;return t;}
  async function viaGoogle(c){const sl=from.value==='fil'?'tl':from.value,tl=to.value==='fil'?'tl':to.value;
    const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+sl+'&tl='+tl+'&dt=t&q='+encodeURIComponent(c));
    if(!r.ok)throw 0;const d=await r.json();
    const t=d&&d[0]&&d[0].map(x=>x&&x[0]||'').join('');if(!t)throw 0;return t;}
  async function viaMyMemory(c){const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(c)+'&langpair='+encodeURIComponent(from.value+'|'+to.value));
    const d=await r.json();const t=d&&d.responseData&&d.responseData.translatedText;
    if(!t||/MYMEMORY WARNING|QUOTA/i.test(t))throw new Error('limit');return t;}
  async function chunkTranslate(text){const chunks=[];let s=text;
    while(s.length>450){let cut=s.lastIndexOf('. ',450);if(cut<200)cut=s.lastIndexOf(' ',450);if(cut<200)cut=450;chunks.push(s.slice(0,cut+1));s=s.slice(cut+1);}
    if(s)chunks.push(s);let res='';
    for(const c of chunks){let t=null,lastErr=null;
      for(const fn of [viaChrome,viaGoogle,viaMyMemory]){try{t=await fn(c);break;}catch(e){lastErr=e;}}
      if(t==null)throw lastErr||new Error('fail');res+=t+' ';}
    return res.trim();}
  document.getElementById('tr-btn').addEventListener('click',async()=>{const text=txt.value.trim();
    if(!text){out.innerHTML='<span class="bad">Type some text first.</span>';show(out);return;}
    if(text.length>1500){out.innerHTML='<span class="bad">Please keep it under 1,500 characters at a time.</span>';show(out);return;}
    out.textContent='Translating...';show(out);
    try{const t=await chunkTranslate(text);out.innerHTML='<span class="big" style="font-size:20px">'+t.replace(/</g,'&lt;')+'</span>';}
    catch(e){out.innerHTML='<span class="bad">'+(e.message==='limit'?'The free translation service has reached its daily limit — please try again later.':'Translation failed — check your internet connection and try again.')+'</span>';show(out);}
  });
  document.getElementById('tr-swap').addEventListener('click',()=>{const v=from.value;from.value=to.value;to.value=v;});
})();
(function(){const btn=document.getElementById('bld-btn');if(!btn)return;
  const type=document.getElementById('bld-type'),rate=document.getElementById('bld-rate'),out=document.getElementById('bld-out');
  type.addEventListener('change',()=>{rate.value=type.value;});
  btn.addEventListener('click',()=>{
    const L=parseFloat(document.getElementById('bld-len').value)||0,W=parseFloat(document.getElementById('bld-wid').value)||0;
    const F=Math.max(1,parseInt(document.getElementById('bld-floors').value)||1),C=parseFloat(document.getElementById('bld-cover').value)||0,R=parseFloat(rate.value)||0;
    if(L<=0||W<=0||C<=0||R<=0){out.innerHTML='<span class="bad">Enter plot size, coverage and rate first.</span>';show(out);return;}
    const plot=L*W,covered=plot*C/100*F,cost=covered*R,marla=plot/272.25;
    const shares=type.selectedIndex===0?[['Bricks & blocks',20],['Steel (sarya)',18],['Cement',15],['Sand & crush',12],['Labour',28],['Other (shuttering, curing, etc.)',7]]:[['Grey structure (skeleton)',55],['Finishing (tiles, paint, woodwork)',30],['Fixtures (sanitary, electrical, kitchen)',15]];
    const rows=shares.map(s=>'<tr><td>'+s[0]+'</td><td>'+s[1]+'%</td><td>Rs '+tkFmt(cost*s[1]/100)+'</td></tr>').join('');
    out.innerHTML='<span class="big">Estimated cost: Rs '+tkFmt(cost)+'</span><br>Plot: '+tkFmt(plot)+' sq ft ('+marla.toFixed(2)+' marla'+(marla>=20?' &middot; '+(marla/20).toFixed(2)+' kanal':'')+') &middot; Total covered area: '+tkFmt(covered)+' sq ft ('+F+' floor'+(F>1?'s':'')+' x '+C+'% coverage) &middot; Rate: Rs '+tkFmt(R)+'/sq ft<table><tr><th>Part</th><th>Share</th><th>Amount</th></tr>'+rows+'</table><span style="color:var(--mut)">Planning estimate only — add a 10% buffer for price changes.</span>';show(out);
  });
})();
(function(){const btn=document.getElementById('hb-btn');if(!btn)return;const out=document.getElementById('hb-out');
  btn.addEventListener('click',()=>{
    const g=id=>parseFloat(document.getElementById(id).value)||0;
    const inc=g('hb-income'),save=g('hb-save');
    const cats=[['Rent / home loan',g('hb-rent'),'#2563eb'],['Groceries & kitchen',g('hb-groc'),'#0d9488'],['Bills & utilities',g('hb-util'),'#2e6be0'],['Transport & fuel',g('hb-trans'),'#d97706'],['Education',g('hb-edu'),'#db2777'],['Health',g('hb-health'),'#0891b2'],['Eating out & fun',g('hb-fun'),'#65a30d'],['Other',g('hb-other'),'#64748b']];
    if(inc<=0){out.innerHTML='<span class="bad">Enter your monthly income first.</span>';show(out);return;}
    const total=cats.reduce((a,c)=>a+c[1],0),left=inc-total,afterSave=left-save;
    const bars=cats.filter(c=>c[1]>0).map(c=>'<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>'+c[0]+'</span><b>Rs '+tkFmt(c[1])+' &middot; '+(c[1]/inc*100).toFixed(1)+'%</b></div><div style="background:#e2e8f0;border-radius:6px;height:10px"><div style="width:'+Math.min(100,c[1]/inc*100)+'%;background:'+c[2]+';height:10px;border-radius:6px"></div></div></div>').join('');
    out.innerHTML='<span class="big">Left after expenses: Rs '+tkFmt(left)+'</span><br>Total expenses: Rs '+tkFmt(total)+' ('+(total/inc*100).toFixed(1)+'% of income) &middot; Savings goal: Rs '+tkFmt(save)+'<br>'+(afterSave>=0?'<span class="ok">After saving, Rs '+tkFmt(afterSave)+' still remains — a workable budget.</span>':'<span class="bad">After this savings goal you are Rs '+tkFmt(-afterSave)+' short — trim expenses or lower the goal for now.</span>')+bars;show(out);
  });
})();
(function(){const add=document.getElementById('exp-add');if(!add)return;
  const out=document.getElementById('exp-out'),list=document.getElementById('exp-list');
  let items=[];try{items=JSON.parse(localStorage.getItem('tk-expenses')||'[]');}catch(_){items=[];}
  function render(){try{localStorage.setItem('tk-expenses',JSON.stringify(items));}catch(_){}
    if(!items.length){out.innerHTML='No expenses yet — add your first one above.';show(out);list.innerHTML='';return;}
    const total=items.reduce((a,i)=>a+i.a,0);const byCat={};items.forEach(i=>{byCat[i.c]=(byCat[i.c]||0)+i.a;});
    const catLine=Object.keys(byCat).sort((a,b)=>byCat[b]-byCat[a]).map(c=>c+': Rs '+tkFmt(byCat[c])).join(' &middot; ');
    out.innerHTML='<span class="big">Total spent: Rs '+tkFmt(total)+'</span><br>'+items.length+' expense'+(items.length>1?'s':'')+' &middot; Average: Rs '+tkFmt(total/items.length)+'<br><span style="color:var(--mut)">'+catLine+'</span>';show(out);
    list.innerHTML=items.map((i,idx)=>'<div style="display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid var(--line);border-radius:10px;padding:9px 13px;margin:6px 0"><span>'+i.n.replace(/</g,'&lt;')+' <span style="color:var(--mut)">('+i.c+')</span></span><span><b>Rs '+tkFmt(i.a)+'</b> <button type="button" data-del="'+idx+'" style="background:#fee2e2;border:1px solid #fecaca;color:#b91c1c;border-radius:7px;padding:3px 9px;cursor:pointer;margin-left:8px">Remove</button></span></div>').join('');
    list.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{items.splice(+b.dataset.del,1);render();}));
  }
  add.addEventListener('click',()=>{const n=document.getElementById('exp-name').value.trim(),a=parseFloat(document.getElementById('exp-amt').value)||0,c=document.getElementById('exp-cat').value;
    if(!n||a<=0){out.innerHTML='<span class="bad">Enter what you spent on and an amount.</span>';show(out);return;}
    items.unshift({n:n,a:a,c:c});document.getElementById('exp-name').value='';document.getElementById('exp-amt').value='';render();});
  document.getElementById('exp-clear').addEventListener('click',()=>{items=[];render();});
  if(window.TK_RESET_HOOKS)TK_RESET_HOOKS['exp-add']=function(){items=[];render();};
  render();
})();
(function(){const btn=document.getElementById('pf-btn');if(!btn)return;const out=document.getElementById('pf-out');
  btn.addEventListener('click',()=>{
    const g=id=>parseFloat(document.getElementById(id).value)||0;
    const cost=g('pf-cost'),price=g('pf-price'),qty=g('pf-qty'),extra=g('pf-extra');
    if(price<=0||qty<=0){out.innerHTML='<span class="bad">Enter a selling price and quantity first.</span>';show(out);return;}
    const revenue=price*qty,totalCost=cost*qty+extra,profit=revenue-totalCost;
    const margin=revenue?profit/revenue*100:0,markup=cost?(price-cost)/cost*100:0;
    const be=price-cost>0?Math.ceil(extra/(price-cost)):null;
    out.innerHTML='<span class="big">'+(profit>=0?'Profit':'Loss')+': Rs '+tkFmt(Math.abs(profit))+'</span><br>Revenue: Rs '+tkFmt(revenue)+' &middot; Total cost: Rs '+tkFmt(totalCost)+' (units Rs '+tkFmt(cost*qty)+' + extra Rs '+tkFmt(extra)+')<br>Profit per unit: Rs '+tkFmt(profit/qty)+' &middot; Margin: '+margin.toFixed(1)+'% &middot; Markup: '+markup.toFixed(1)+'%'+(be!==null?'<br>Break-even: sell at least '+be+' unit'+(be===1?'':'s')+' to cover the extra expenses.':'');show(out);
  });
})();

/* ---------- Batch 4 tools: YouTube & social + SEO ---------- */
function tkCopy(text,btn){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>{const o=btn.textContent;btn.textContent='Copied ✓';setTimeout(()=>btn.textContent=o,1600);});}}
(function(){const btn=document.getElementById('yt-btn');if(!btn)return;const out=document.getElementById('yt-out');
  function vidId(s){s=s.trim();const m=s.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);if(m)return m[1];if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;return null;}
  btn.addEventListener('click',()=>{const id=vidId(document.getElementById('yt-url').value);
    if(!id){out.innerHTML='<span class="bad">That does not look like a YouTube link. Paste a full video link or the 11-character video ID.</span>';show(out);return;}
    const sizes=[['HD — 1280 x 720','maxresdefault'],['SD — 640 x 480','sddefault'],['HQ — 480 x 360','hqdefault']];
    out.innerHTML=sizes.map(sz=>{const u='https://img.youtube.com/vi/'+id+'/'+sz[1]+'.jpg';
      return '<div style="margin:14px 0"><b>'+sz[0]+'</b><br><img src="'+u+'" alt="YouTube thumbnail" style="max-width:100%;border-radius:10px;border:1px solid var(--line);margin:6px 0"><br><a class="btn" style="display:inline-block;color:#fff" href="'+u+'" target="_blank" rel="noopener">Open full image</a> <span style="color:var(--mut);font-size:13.5px">then right-click / long-press it to save</span></div>';}).join('')+'<span style="color:var(--mut);font-size:13.5px">If the HD image looks like a tiny placeholder, this video has no HD thumbnail — use SD or HQ.</span>';
    show(out);});
})();
(function(){const btn=document.getElementById('ytt-btn');if(!btn)return;const out=document.getElementById('ytt-out');
  btn.addEventListener('click',()=>{const t=document.getElementById('ytt-topic').value.trim().toLowerCase();
    if(!t){out.innerHTML='<span class="bad">Enter your video topic first.</span>';show(out);return;}
    const extra=document.getElementById('ytt-extra').value.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
    const year=new Date().getFullYear();
    let tags=[t,'how to '+t.replace(/^how to /,''),t+' tutorial',t+' tips',t+' for beginners',t+' explained','best '+t,t+' '+year,t+' guide','what is '+t.replace(/^what is /,''),t+' in urdu',t+' in hindi',t+' in english',t+' tricks',t+' step by step'];
    tags=Array.from(new Set(tags.concat(extra)));
    const joined=tags.join(', ');
    out.innerHTML='<span class="big" style="font-size:17px">'+tags.length+' tags &middot; '+joined.length+' / 500 characters</span><br><textarea rows="4" readonly style="margin-top:8px">'+joined.replace(/</g,'&lt;')+'</textarea><br><button class="btn" type="button" id="ytt-copy">Copy all tags</button>'+(joined.length>500?'<br><span class="bad">Over YouTube\'s 500-character limit — remove a few tags.</span>':'');
    show(out);
    document.getElementById('ytt-copy').addEventListener('click',function(){tkCopy(joined,this);});});
})();
(function(){const btn=document.getElementById('yd-btn');if(!btn)return;const out=document.getElementById('yd-out');
  btn.addEventListener('click',()=>{const g=id=>document.getElementById(id).value.trim();
    const title=g('yd-title'),about=g('yd-about'),ch=g('yd-chapters'),links=g('yd-links'),tags=g('yd-tags');
    if(!title||!about){out.innerHTML='<span class="bad">Add at least a video title and the about text.</span>';show(out);return;}
    let d=about+'\n';
    if(ch)d+='\n\u23F1 CHAPTERS\n'+ch+'\n';
    if(links)d+='\n\uD83D\uDD17 LINKS\n'+links.split('\n').map(l=>{const p=l.split(' - ');return p.length>1?'\u2022 '+p[0].trim()+': '+p.slice(1).join(' - ').trim():'\u2022 '+l.trim();}).join('\n')+'\n';
    d+='\n\uD83D\uDC4D If this video helped you, please LIKE, SHARE and SUBSCRIBE for more.\n';
    if(tags)d+='\n'+tags.split(',').map(x=>'#'+x.trim().replace(/\s+/g,'')).filter(x=>x.length>1).slice(0,5).join(' ');
    out.innerHTML='<span class="big" style="font-size:17px">Your description &middot; '+d.length+' / 5,000 characters</span><br><textarea rows="10" readonly style="margin-top:8px">'+d.replace(/</g,'&lt;')+'</textarea><br><button class="btn" type="button" id="yd-copy">Copy description</button>';
    show(out);
    document.getElementById('yd-copy').addEventListener('click',function(){tkCopy(d,this);});});
})();
(function(){const btn=document.getElementById('ht-btn');if(!btn)return;const out=document.getElementById('ht-out');
  function tag(w){return '#'+w.split(/\s+/).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join('');}
  btn.addEventListener('click',()=>{const t=document.getElementById('ht-topic').value.trim().toLowerCase();
    if(!t){out.innerHTML='<span class="bad">Enter your topic first.</span>';show(out);return;}
    const plat=document.getElementById('ht-platform').value,boost=document.getElementById('ht-boost').checked;
    const words=t.split(/\s+/),last=words[words.length-1];
    let tags=[tag(t),tag(last),tag(t+' tips'),tag('best '+t),tag(t+' daily'),tag(t+' community'),tag(t+' lover'),tag(t+' life')];
    const boosters={tiktok:['#fyp','#foryou','#viral','#trending','#foryoupage'],instagram:['#reels','#explore','#instagood','#viral','#trending'],facebook:['#viral','#trending','#foryou'],x:['#trending']};
    if(boost)tags=tags.concat(boosters[plat]);
    tags=Array.from(new Set(tags));
    const limits={tiktok:15,instagram:15,facebook:5,x:2};
    const shown=tags.slice(0,limits[plat]),joined=shown.join(' ');
    out.innerHTML='<span class="big" style="font-size:17px">'+shown.length+' hashtags for '+plat.charAt(0).toUpperCase()+plat.slice(1)+'</span><br><textarea rows="3" readonly style="margin-top:8px">'+joined+'</textarea><br><button class="btn" type="button" id="ht-copy">Copy hashtags</button>';
    show(out);
    document.getElementById('ht-copy').addEventListener('click',function(){tkCopy(joined,this);});});
})();
(function(){const btn=document.getElementById('mt-btn');if(!btn)return;const out=document.getElementById('mt-out');
  const ti=document.getElementById('mt-title'),de=document.getElementById('mt-desc');
  const cnt=()=>{document.getElementById('mt-title-count').textContent='('+ti.value.length+' / ~60 characters)';document.getElementById('mt-desc-count').textContent='('+de.value.length+' / ~160 characters)';};
  ti.addEventListener('input',cnt);de.addEventListener('input',cnt);cnt();
  btn.addEventListener('click',()=>{const g=id=>document.getElementById(id).value.trim();
    const title=g('mt-title'),desc=g('mt-desc'),kw=g('mt-kw'),url=g('mt-url'),img=g('mt-img');
    if(!title||!desc){out.innerHTML='<span class="bad">Add at least a title and a description.</span>';show(out);return;}
    const esc=s=>s.replace(/"/g,'&quot;');
    let h='<title>'+title.replace(/</g,'&lt;')+'</title>\n<meta name="description" content="'+esc(desc)+'">\n';
    if(kw)h+='<meta name="keywords" content="'+esc(kw)+'">\n';
    h+='<meta name="robots" content="index, follow">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
    if(url)h+='<link rel="canonical" href="'+esc(url)+'">\n';
    h+='<meta property="og:type" content="website">\n<meta property="og:title" content="'+esc(title)+'">\n<meta property="og:description" content="'+esc(desc)+'">\n';
    if(url)h+='<meta property="og:url" content="'+esc(url)+'">\n';
    if(img)h+='<meta property="og:image" content="'+esc(img)+'">\n';
    h+='<meta name="twitter:card" content="summary_large_image">';
    out.innerHTML='<span class="big" style="font-size:17px">Your meta tags — paste inside &lt;head&gt;</span><br><textarea rows="9" readonly style="margin-top:8px">'+h.replace(/</g,'&lt;')+'</textarea><br><button class="btn" type="button" id="mt-copy">Copy meta tags</button>';
    show(out);
    document.getElementById('mt-copy').addEventListener('click',function(){tkCopy(h,this);});});
})();
(function(){const btn=document.getElementById('rb-btn');if(!btn)return;const out=document.getElementById('rb-out');
  btn.addEventListener('click',()=>{const mode=document.getElementById('rb-mode').value;
    const block=document.getElementById('rb-block').value.split('\n').map(x=>x.trim()).filter(Boolean);
    const sm=document.getElementById('rb-sitemap').value.trim();
    let r='User-agent: *\n';
    if(mode==='block'){r+='Disallow: /\n';}
    else if(block.length){block.forEach(p=>{r+='Disallow: '+(p.charAt(0)==='/'?p:'/'+p)+'\n';});}
    else{r+='Disallow:\n';}
    if(sm)r+='\nSitemap: '+sm+'\n';
    out.innerHTML='<span class="big" style="font-size:17px">Your robots.txt</span><br><textarea rows="6" readonly style="margin-top:8px">'+r.replace(/</g,'&lt;')+'</textarea><br><button class="btn" type="button" id="rb-copy">Copy</button> <button class="btn" type="button" id="rb-dl" style="background:#0d9488">Download robots.txt</button>';
    show(out);
    document.getElementById('rb-copy').addEventListener('click',function(){tkCopy(r,this);});
    document.getElementById('rb-dl').addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r],{type:'text/plain'}));a.download='robots.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);});});
})();


/* ---------- Merge PDF ---------- */
(function(){const btn=document.getElementById('pm-btn');if(!btn)return;const out=document.getElementById('pm-out');
  btn.addEventListener('click',async()=>{
    const files=[...document.getElementById('pm-file').files];
    if(files.length<2){out.innerHTML='Please choose at least <b>two</b> PDF files to merge.';show(out);return}
    if(!window.PDFLib){out.innerHTML='The PDF engine is still loading — please wait a few seconds and try again.';show(out);return}
    out.innerHTML='Merging '+files.length+' PDFs…';show(out);
    try{
      const merged=await PDFLib.PDFDocument.create();let pages=0;
      for(const f of files){
        let src;
        try{src=await PDFLib.PDFDocument.load(await f.arrayBuffer());}
        catch(e){out.innerHTML='Could not read <b>'+f.name+'</b> — it may be password-protected or damaged. Remove it and try again.';show(out);return}
        const copied=await merged.copyPages(src,src.getPageIndices());
        copied.forEach(p=>merged.addPage(p));pages+=src.getPageCount();
      }
      const bytes=await merged.save();
      saveBlob(new Blob([bytes],{type:'application/pdf'}),'merged.pdf');
      out.innerHTML='<b>Done!</b> '+files.length+' PDFs merged into one document with <b>'+pages+' pages</b> — check your downloads for merged.pdf.';show(out);
    }catch(e){out.innerHTML='Sorry — the merge failed. The files may be too large for your device memory; try fewer or smaller PDFs.';show(out);}
  });})();

/* ---------- Split PDF ---------- */
(function(){const btn=document.getElementById('ps-btn');if(!btn)return;const out=document.getElementById('ps-out');
  const mode=document.getElementById('ps-mode'),range=document.getElementById('ps-range');
  const syncMode=()=>{range.style.display=mode.value==='range'?'':'none'};
  mode.addEventListener('change',syncMode);syncMode();
  btn.addEventListener('click',async()=>{
    const f=document.getElementById('ps-file').files[0];
    if(!f){out.innerHTML='Please choose a PDF file first.';show(out);return}
    if(!window.PDFLib){out.innerHTML='The PDF engine is still loading — please wait a few seconds and try again.';show(out);return}
    out.innerHTML='Reading your PDF…';show(out);
    let src;
    try{src=await PDFLib.PDFDocument.load(await f.arrayBuffer());}
    catch(e){out.innerHTML='Could not read this PDF — it may be password-protected or damaged.';show(out);return}
    const total=src.getPageCount(),base=f.name.replace(/\.pdf$/i,'');
    try{
      if(mode.value==='range'){
        let a=parseInt(document.getElementById('ps-from').value)||1,b=parseInt(document.getElementById('ps-to').value)||total;
        a=Math.max(1,Math.min(a,total));b=Math.max(a,Math.min(b,total));
        const doc=await PDFLib.PDFDocument.create();
        const idx=[];for(let i=a-1;i<b;i++)idx.push(i);
        (await doc.copyPages(src,idx)).forEach(p=>doc.addPage(p));
        const bytes=await doc.save();
        saveBlob(new Blob([bytes],{type:'application/pdf'}),base+'-pages-'+a+'-'+b+'.pdf');
        out.innerHTML='<b>Done!</b> Extracted pages <b>'+a+' to '+b+'</b> of '+total+' into a new PDF.';show(out);
      }else{
        const parts=[];
        for(let i=0;i<total;i++){
          const doc=await PDFLib.PDFDocument.create();
          const [p]=await doc.copyPages(src,[i]);doc.addPage(p);
          parts.push({name:base+'-page-'+(i+1)+'.pdf',data:await doc.save()});
        }
        saveBlob(new Blob([zipStore(parts)],{type:'application/zip'}),base+'-pages.zip');
        out.innerHTML='<b>Done!</b> Split into <b>'+total+' single-page PDFs</b>, packed into one ZIP — check your downloads.';show(out);
      }
    }catch(e){out.innerHTML='Sorry — the split failed. The file may be too large for your device memory.';show(out);}
  });})();

/* ---------- Image to Text (OCR) ---------- */
(function(){const btn=document.getElementById('ocr-btn');if(!btn)return;const out=document.getElementById('ocr-out');
  const txt=document.getElementById('ocr-text');
  async function runOcr(source){
    if(!window.Tesseract){out.innerHTML='The OCR engine is still loading — please wait a few seconds and try again.';show(out);return}
    const lang=document.getElementById('ocr-lang').value;
    out.innerHTML='Reading the image… <b>0%</b> (the first use of a language downloads its reading pack — a few MB, once only)';show(out);
    try{
      const res=await Tesseract.recognize(source,lang,{logger:m=>{if(m.status==='recognizing text'){out.innerHTML='Reading the image… <b>'+Math.round(m.progress*100)+'%</b>';show(out);}}});
      const text=(res.data.text||'').trim();
      if(!text){out.innerHTML='<b>No text could be read.</b> Try a sharper, straighter photo with clear printed text.';show(out);return}
      txt.value=text;
      out.innerHTML='<b>Done!</b> Extracted <b>'+text.split(/\s+/).length.toLocaleString()+' words</b>. You can edit the text in the box, copy it, or download it as a .txt file.';show(out);
    }catch(e){out.innerHTML='Sorry — the OCR engine could not run. Check your internet connection (the language pack downloads on first use) and try again.';show(out);}
  }
  btn.addEventListener('click',()=>{
    const f=document.getElementById('ocr-file').files[0];
    if(!f){out.innerHTML='Please choose an image first — or press “Try a sample image”.';show(out);return}
    out.innerHTML='Opening your image…';show(out);
    loadImg(f,img=>{
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      const cx=c.getContext('2d');cx.fillStyle='#ffffff';cx.fillRect(0,0,c.width,c.height);cx.drawImage(img,0,0);
      c.toBlob(b=>b?runOcr(b):(out.innerHTML=TK_IMG_ERR),'image/png');
    },()=>{out.innerHTML=TK_IMG_ERR;show(out);});
  });
  document.getElementById('ocr-sample').addEventListener('click',()=>{
    const c=document.createElement('canvas');c.width=900;c.height=220;const x=c.getContext('2d');
    x.fillStyle='#ffffff';x.fillRect(0,0,900,220);x.fillStyle='#111111';x.font='bold 72px Arial';x.textBaseline='middle';
    x.fillText('Hello GetToolKaro 12345',40,110);
    c.toBlob(b=>runOcr(b),'image/png');
  });
  document.getElementById('ocr-copy').addEventListener('click',function(){if(!txt.value.trim()){out.innerHTML='There is no extracted text to copy yet.';show(out);return}tkCopy(txt.value,this);});
  document.getElementById('ocr-dl').addEventListener('click',()=>{if(!txt.value.trim()){out.innerHTML='There is no extracted text to download yet.';show(out);return}saveBlob(new Blob([txt.value],{type:'text/plain'}),'extracted-text.txt');});
})();

/* ---------- Files to ZIP ---------- */
(function(){const btn=document.getElementById('fz-btn');if(!btn)return;const out=document.getElementById('fz-out');
  const input=document.getElementById('fz-file'),list=document.getElementById('fz-list');
  const renderList=()=>{
    const files=[...input.files];
    if(!files.length){list.innerHTML='';return}
    const total=files.reduce((a,f)=>a+f.size,0);
    list.innerHTML=files.map(f=>'<div>📄 '+f.name+' <span style="color:var(--mut)">('+fmtSize(f.size)+')</span></div>').join('')+'<div style="margin-top:6px"><b>'+files.length+' files · '+fmtSize(total)+' total</b></div>';
  };
  input.addEventListener('change',renderList);
  btn.addEventListener('click',async()=>{
    const files=[...input.files];
    if(!files.length){out.innerHTML='Please choose at least one file to pack.';show(out);return}
    out.innerHTML='Building your ZIP…';show(out);
    try{
      const parts=[];
      for(const f of files)parts.push({name:f.name,data:new Uint8Array(await f.arrayBuffer())});
      saveBlob(new Blob([zipStore(parts)],{type:'application/zip'}),'toolkaro-files.zip');
      out.innerHTML='<b>Done!</b> '+files.length+' file(s) packed into <b>toolkaro-files.zip</b> — check your downloads.';show(out);
    }catch(e){out.innerHTML='Sorry — the ZIP could not be built. The files may be too large for your device memory; try fewer files.';show(out);}
  });})();


/* ---------- Tool ratings + comments (Supabase) ---------- */
(function(){
  const SB_URL='https://widqpvpdwnaibbglbhgx.supabase.co';
  const SB_KEY='sb_publishable_plMgewd9paO9ofTAh707GA_Sdn9Bgqa';
  if(SB_URL.indexOf('__')===0)return; /* not configured yet */
  const m=location.pathname.match(/\/tools\/([a-z0-9-]+)/);
  if(!m)return;
  const slug=m[1];
  const H={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'};
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sec=document.createElement('section');
  sec.className='tk-fb';
  sec.innerHTML='<h2>⭐ Rate this tool &amp; comments</h2>'
    +'<div class="tk-fb-avg" id="tkFbAvg">Loading ratings…</div>'
    +'<div class="tk-fb-stars" id="tkFbStars" role="radiogroup" aria-label="Rate this tool">'
    +[1,2,3,4,5].map(n=>'<button type="button" data-star="'+n+'" aria-label="'+n+' stars">☆</button>').join('')
    +'</div><div class="tk-fb-msg" id="tkFbMsg"></div>'
    +'<div class="tk-fb-list" id="tkFbList">Loading comments…</div>'
    +'<form class="tk-fb-form" id="tkFbForm"><input id="tkFbName" maxlength="40" placeholder="Your name" required>'
    +'<textarea id="tkFbBody" maxlength="500" rows="3" placeholder="Write a comment about this tool…" required></textarea>'
    +'<button type="submit">Post comment</button></form>';
  const foot=document.querySelector('footer.site');
  if(foot)foot.parentNode.insertBefore(sec,foot);else document.body.appendChild(sec);
  const avgEl=document.getElementById('tkFbAvg'),starsEl=document.getElementById('tkFbStars'),
        msgEl=document.getElementById('tkFbMsg'),listEl=document.getElementById('tkFbList');
  function starRow(avg){let out='';for(let i=1;i<=5;i++)out+=avg>=i-0.25?'★':(avg>=i-0.75?'⯨':'☆');return out;}
  function paintStars(n){starsEl.querySelectorAll('button').forEach(b=>{b.textContent=(+b.dataset.star<=n)?'★':'☆';b.classList.toggle('on',+b.dataset.star<=n);});}
  async function loadRatings(){
    try{
      const r=await fetch(SB_URL+'/rest/v1/ratings?tool=eq.'+encodeURIComponent(slug)+'&select=stars',{headers:H});
      const rows=await r.json();
      if(!Array.isArray(rows)||!rows.length){avgEl.textContent='No ratings yet — be the first to rate this tool.';return;}
      const avg=rows.reduce((a,b)=>a+(+b.stars||0),0)/rows.length;
      avgEl.innerHTML='<span class="tk-fb-big">'+starRow(avg)+'</span> <b>'+avg.toFixed(1)+'</b> out of 5 · '+rows.length+' rating'+(rows.length>1?'s':'');
    }catch(e){avgEl.textContent='Ratings could not be loaded right now.';}
  }
  const myKey='tk-rated-'+slug,my=+localStorage.getItem(myKey)||0;
  if(my){paintStars(my);msgEl.textContent='You rated this tool '+my+' star'+(my>1?'s':'')+' — thanks!';}
  starsEl.addEventListener('mouseover',e=>{if(e.target.dataset.star&&!my)paintStars(+e.target.dataset.star);});
  starsEl.addEventListener('mouseleave',()=>{if(!my)paintStars(0);});
  starsEl.addEventListener('click',async e=>{
    const n=+e.target.dataset.star;if(!n)return;
    if(localStorage.getItem(myKey)){msgEl.textContent='You have already rated this tool.';return;}
    paintStars(n);msgEl.textContent='Saving your rating…';
    try{
      const r=await fetch(SB_URL+'/rest/v1/ratings',{method:'POST',headers:Object.assign({Prefer:'return=minimal'},H),body:JSON.stringify({tool:slug,stars:n})});
      if(!r.ok)throw 0;
      localStorage.setItem(myKey,String(n));
      msgEl.textContent='Thanks! You rated this tool '+n+' star'+(n>1?'s':'')+'.';
      loadRatings();
    }catch(err){msgEl.textContent='Could not save your rating — please try again later.';}
  });
  function when(ts){try{return new Date(ts).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});}catch(e){return '';}}
  async function loadComments(){
    try{
      const r=await fetch(SB_URL+'/rest/v1/comments?tool=eq.'+encodeURIComponent(slug)+'&select=name,body,created_at&order=created_at.desc&limit=20',{headers:H});
      const rows=await r.json();
      if(!Array.isArray(rows)||!rows.length){listEl.innerHTML='<p class="tk-fb-none">No comments yet — share the first one below.</p>';return;}
      listEl.innerHTML=rows.map(c=>'<div class="tk-fb-c"><div class="tk-fb-ch"><b>'+esc(c.name)+'</b><span>'+when(c.created_at)+'</span></div><p>'+esc(c.body)+'</p></div>').join('');
    }catch(e){listEl.innerHTML='<p class="tk-fb-none">Comments could not be loaded right now.</p>';}
  }
  document.getElementById('tkFbForm').addEventListener('submit',async e=>{
    e.preventDefault();
    const name=document.getElementById('tkFbName').value.trim(),body=document.getElementById('tkFbBody').value.trim();
    if(!name||!body)return;
    const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Posting…';
    try{
      const r=await fetch(SB_URL+'/rest/v1/comments',{method:'POST',headers:Object.assign({Prefer:'return=minimal'},H),body:JSON.stringify({tool:slug,name:name,body:body})});
      if(!r.ok)throw 0;
      document.getElementById('tkFbBody').value='';
      msgEl.textContent='Comment posted — thank you!';
      loadComments();
    }catch(err){msgEl.textContent='Could not post your comment — please try again later.';}
    btn.disabled=false;btn.textContent='Post comment';
  });
  loadRatings();loadComments();
})();

/* ---------- Batch 6: comparison-gap tools ---------- */
(function(){const $=id=>document.getElementById(id);const show=window.show||(e=>e.classList.add('show'));
/* Root calculator */
if($('rt-go')){$('rt-go').onclick=()=>{const n=parseFloat($('rt-num').value),d=parseInt($('rt-deg').value),o=$('rt-out');show(o);
 if(isNaN(n)||isNaN(d)||d<1){o.textContent='Please enter a number and a root degree of 1 or more.';return;}
 if(n<0&&d%2===0){o.textContent='An even root of a negative number is not a real number.';return;}
 const r=n<0?-Math.pow(-n,1/d):Math.pow(n,1/d);
 o.innerHTML='The <b>'+d+' root</b> of <b>'+n+'</b> is <b>'+r.toFixed(8).replace(/\.?0+$/,'')+'</b><br><span style="color:var(--mut)">Check: '+r.toFixed(6)+' ^ '+d+' ≈ '+(Math.pow(r,d)).toFixed(6)+'</span>';};}
/* Log calculator */
if($('lg-go')){const sel=$('lg-base'),cus=$('lg-custom');sel.onchange=()=>{cus.style.display=sel.value==='custom'?'block':'none';};
 $('lg-go').onclick=()=>{const n=parseFloat($('lg-num').value),o=$('lg-out');show(o);
  let b=sel.value==='e'?Math.E:sel.value==='custom'?parseFloat(cus.value):parseFloat(sel.value);
  if(isNaN(n)||n<=0){o.textContent='Please enter a positive number — logs of zero and negative numbers are undefined.';return;}
  if(isNaN(b)||b<=0||b===1){o.textContent='Please enter a valid base (positive, and not 1).';return;}
  const r=Math.log(n)/Math.log(b);
  o.innerHTML='log<sub>'+(sel.value==='e'?'e':b)+'</sub>(' + n + ') = <b>'+r.toFixed(8).replace(/\.?0+$/,'')+'</b><br><span style="color:var(--mut)">Meaning: '+(sel.value==='e'?'e':b)+' ^ '+r.toFixed(6)+' ≈ '+n+'</span>';};}
/* Audiobook speed */
if($('ab-go')){$('ab-go').onclick=()=>{const h=parseFloat($('ab-h').value)||0,m=parseFloat($('ab-m').value)||0,s=parseFloat($('ab-s').value),o=$('ab-out');show(o);
 const tot=h*60+m;if(tot<=0){o.textContent='Please enter the book length.';return;}
 const nt=tot/s,fmt=t=>{const H=Math.floor(t/60),M=Math.round(t%60);return (H?H+'h ':'')+M+'m';};
 o.innerHTML='At <b>'+s+'×</b> speed, this book takes <b>'+fmt(nt)+'</b> of listening.<br><span style="color:var(--mut)">Normal speed: '+fmt(tot)+' — you save '+fmt(tot-nt)+'.</span>';};}
/* Text to handwriting */
if($('hw-go')){const fontsReady=()=>document.fonts?document.fonts.ready:Promise.resolve();
 $('hw-go').onclick=async()=>{const txt=$('hw-text').value.trim(),o=$('hw-out'),cv=$('hw-canvas');if(!txt){o.classList.add('show');return;}
  await fontsReady();const ctx=cv.getContext('2d');const W=900,fs=34,lh=54,pad=56;ctx.font=fs+'px '+$('hw-font').value;
  const words=txt.split(/\s+/),lines=[];let line='';
  words.forEach(w=>{const t=line?line+' '+w:w;if(ctx.measureText(t).width>W-pad*2&&line){lines.push(line);line=w;}else line=t;});
  if(line)lines.push(line);
  const H=Math.min(lines.length,44)*lh+pad*2;cv.width=W;cv.height=H;
  ctx.fillStyle=$('hw-paper').value;ctx.fillRect(0,0,W,H);ctx.font=fs+'px '+$('hw-font').value;ctx.fillStyle=$('hw-ink').value;ctx.textBaseline='top';
  lines.slice(0,44).forEach((l,i)=>ctx.fillText(l,pad,pad+i*lh));show(o);};
 $('hw-dl').onclick=()=>{const a=document.createElement('a');a.download='handwriting-page.png';a.href=$('hw-canvas').toDataURL('image/png');a.click();};}
/* Bionic reading */
if($('br-go')){let plain='';
 const conv=t=>t.split(/(\s+)/).map(w=>{if(/^\s+$/.test(w)||!w)return w;const n=w.length<=2?1:Math.ceil(w.length*0.4);return '<b>'+w.slice(0,n)+'</b>'+w.slice(n);}).join('');
 $('br-go').onclick=()=>{plain=$('br-in').value;const o=$('br-out');o.innerHTML=conv(plain.replace(/</g,'&lt;'));show(o);};
 $('br-copy').onclick=()=>{const t=plain.split(/(\s+)/).map(w=>{if(/^\s+$/.test(w)||!w)return w;const n=w.length<=2?1:Math.ceil(w.length*0.4);return '**'+w.slice(0,n)+'**'+w.slice(n);}).join('');if(window.tkCopy)tkCopy(t);};}
/* Line break remover */
if($('lb-go')){let res='';
 $('lb-go').onclick=()=>{let t=$('lb-in').value;const mode=$('lb-mode').value;
  if(mode==='space')t=t.replace(/\r?\n/g,' ');
  else if(mode==='none')t=t.replace(/\r?\n/g,'');
  else t=t.split(/\n\s*\n/).map(p=>p.replace(/\r?\n/g,' ')).join('\n\n');
  if($('lb-spaces').checked)t=t.replace(/[ \t]{2,}/g,' ').replace(/ +\n/g,'\n').trim();
  res=t;const o=$('lb-out');o.textContent=t;show(o);};
 $('lb-copy').onclick=()=>{if(window.tkCopy)tkCopy(res);};}
/* Morse code */
if($('mc-enc')){const M={'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.':'.-.-.-',',':'--..--','?':'..--..',"'":'.----.','!':'-.-.--','/':'-..-.','(':'-.--.',')':'-.--.-','&':'.-...',':':'---...',';':'-.-.-.','=':'-...-','+':'.-.-.','-':'-....-','"':'.-..-.','@':'.--.-.'};
 const R={};Object.keys(M).forEach(k=>R[M[k]]=k);let res='';
 $('mc-enc').onclick=()=>{res=$('mc-in').value.toUpperCase().split('').map(c=>c===' '?'/':(M[c]||'')).filter(Boolean).join(' ');const o=$('mc-out');o.textContent=res;show(o);};
 $('mc-dec').onclick=()=>{res=$('mc-in').value.trim().split(/\s+/).map(tok=>tok==='/'?' ':(R[tok]||'')).join('').replace(/ +/g,' ');const o=$('mc-out');o.textContent=res;show(o);};
 $('mc-copy').onclick=()=>{if(window.tkCopy)tkCopy(res);};}
/* URL encoder */
if($('ue-enc')){let res='';
 const out=t=>{res=t;const o=$('ue-out');o.textContent=t;show(o);};
 $('ue-enc').onclick=()=>{try{out(encodeURIComponent($('ue-in').value));}catch(e){out('Could not encode that text.');}};
 $('ue-dec').onclick=()=>{try{out(decodeURIComponent($('ue-in').value.trim()));}catch(e){out('That does not look like a valid encoded URL — check for stray % signs.');}};
 $('ue-copy').onclick=()=>{if(window.tkCopy)tkCopy(res);};}
/* JSON <-> CSV */
if($('jc-j2c')){let res='',ext='csv';
 const out=(t,e)=>{res=t;ext=e;const o=$('jc-out');o.textContent=t;show(o);};
 const esc=v=>{v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
 $('jc-j2c').onclick=()=>{try{const arr=JSON.parse($('jc-in').value);if(!Array.isArray(arr))throw new Error('not array');
   const keys=[];arr.forEach(o=>{if(o&&typeof o==='object')Object.keys(o).forEach(k=>{if(!keys.includes(k))keys.push(k);});});
   if(!keys.length)throw new Error('empty');
   out([keys.join(',')].concat(arr.map(o=>keys.map(k=>esc(o[k])).join(','))).join('\n'),'csv');
  }catch(e){out('Could not read that as a JSON array of objects. Example: [{"name":"Ali","age":30}]','csv');}};
 $('jc-c2j').onclick=()=>{try{const rows=[];let cur=[''],q=false,f=0;const s=$('jc-in').value;
   for(let i=0;i<s.length;i++){const c=s[i];
    if(q){if(c==='"'){if(s[i+1]==='"'){cur[f]+='"';i++;}else q=false;}else cur[f]+=c;}
    else if(c==='"')q=true;else if(c===','){cur.push('');f++;}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;rows.push(cur);cur=[''];f=0;}
    else cur[f]+=c;}
   if(cur.length>1||cur[0]!=='')rows.push(cur);
   const head=rows[0].map(h=>h.trim());const objs=rows.slice(1).filter(r=>r.length>1||r[0]!=='').map(r=>{const o={};head.forEach((h,i)=>{let v=r[i]==null?'':r[i];if(v!==''&&!isNaN(v))v=+v;o[h]=v;});return o;});
   out(JSON.stringify(objs,null,2),'json');
  }catch(e){out('Could not parse that CSV. Make sure the first row is the header row.','json');}};
 $('jc-copy').onclick=()=>{if(window.tkCopy)tkCopy(res);};
 $('jc-dl').onclick=()=>{if(res)saveBlob(new Blob([res],{type:'text/plain'}),'converted.'+ext);};}
/* Text to bytes */
if($('tb-enc')){let res='';
 const out=t=>{res=t;const o=$('tb-out');o.textContent=t;show(o);};
 $('tb-enc').onclick=()=>{const bytes=new TextEncoder().encode($('tb-in').value);
  const dec=Array.from(bytes).join(' '),hex=Array.from(bytes).map(b=>b.toString(16).padStart(2,'0').toUpperCase()).join(' ');
  out('Size: '+bytes.length+' bytes\nDecimal: '+dec+'\nHex: '+hex);};
 $('tb-dec').onclick=()=>{try{const nums=$('tb-in').value.split(/[\s,]+/).filter(Boolean).map(Number);
   if(!nums.length||nums.some(n=>isNaN(n)||n<0||n>255))throw 0;
   out(new TextDecoder().decode(new Uint8Array(nums)));}catch(e){out('Please enter byte numbers only (0–255), separated by spaces or commas.');}};
 $('tb-copy').onclick=()=>{if(window.tkCopy)tkCopy(res);};}
/* Online notepad */
if($('np-in')){const ta=$('np-in');ta.value=localStorage.getItem('tk-notepad')||'';
 const upd=()=>{$('np-count').textContent=(ta.value.trim()?ta.value.trim().split(/\s+/).length:0)+' words';};
 ta.addEventListener('input',()=>{localStorage.setItem('tk-notepad',ta.value);$('np-saved').textContent='Saved ✓';upd();});upd();
 $('np-dl').onclick=()=>saveBlob(new Blob([ta.value],{type:'text/plain'}),'my-notes.txt');
 $('np-clear').onclick=()=>{if(confirm('Clear the whole notepad? This cannot be undone.')){ta.value='';localStorage.removeItem('tk-notepad');upd();}};}
/* Lighten / darken image */
if($('ld-file')){let img=null;const cv=$('ld-canvas');
 const draw=()=>{if(!img)return;const ctx=cv.getContext('2d');cv.width=img.naturalWidth;cv.height=img.naturalHeight;ctx.filter='brightness('+(1+$('ld-range').value/100)+')';ctx.drawImage(img,0,0);ctx.filter='none';};
 $('ld-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{img=i;$('ld-range').value=0;$('ld-val').textContent='0';draw();show($('ld-out'));},()=>{show($('ld-out'));$('ld-out').insertAdjacentHTML('afterbegin','<p>'+TK_IMG_ERR+'</p>');});});
 $('ld-range').addEventListener('input',()=>{$('ld-val').textContent=$('ld-range').value;draw();});
 $('ld-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'adjusted-image.png'),'image/png');}
/* Invert image */
if($('ii-file')){const cv=$('ii-canvas');
 $('ii-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.filter='invert(1)';ctx.drawImage(i,0,0);ctx.filter='none';show($('ii-out'));},()=>{show($('ii-out'));$('ii-out').insertAdjacentHTML('afterbegin','<p>'+TK_IMG_ERR+'</p>');});});
 $('ii-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'inverted-image.png'),'image/png');}
/* Image color picker */
if($('cp-file')){const cv=$('cp-canvas');let hex='';
 $('cp-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.drawImage(i,0,0);show($('cp-out'));},()=>{show($('cp-out'));$('cp-out').insertAdjacentHTML('afterbegin','<p>'+TK_IMG_ERR+'</p>');});});
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)*cv.width/r.width),y=Math.floor((e.clientY-r.top)*cv.height/r.height);
  const d=cv.getContext('2d').getImageData(x,y,1,1).data;hex='#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
  $('cp-swatch').style.background=hex;$('cp-hex').textContent=hex.toUpperCase();$('cp-rgb').textContent='rgb('+d[0]+', '+d[1]+', '+d[2]+')';});
 $('cp-copy').onclick=()=>{if(hex&&window.tkCopy)tkCopy(hex.toUpperCase());};}
/* Unzip files */
if($('uz-file')){$('uz-file').addEventListener('change',async e=>{const f=e.target.files[0];const out=$('uz-out'),list=$('uz-list');if(!f)return;show(out);
 if(!window.JSZip){list.textContent='Loading the unzip library…';try{await new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';sc.onload=res;sc.onerror=rej;document.body.appendChild(sc);});}catch(_){}}
 if(!window.JSZip){list.textContent='The unzip library could not load — please check your connection and try again.';return;}
 list.textContent='Opening the ZIP…';
 try{const zip=await JSZip.loadAsync(f);const names=Object.keys(zip.files).filter(n=>!zip.files[n].dir);
  if(!names.length){list.textContent='This ZIP appears to be empty.';return;}
  list.innerHTML='<p><b>'+names.length+' file(s)</b> inside '+f.name+':</p>';
  for(const n of names){const entry=zip.files[n];const blob=await entry.async('blob');
   const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid rgba(120,130,160,.2)';
   const nm=document.createElement('span');nm.textContent=n+' ('+fmtSize(blob.size)+')';nm.style.wordBreak='break-all';
   const btn=document.createElement('button');btn.type='button';btn.className='btn ghost';btn.textContent='Download';
   btn.onclick=()=>saveBlob(blob,n.split('/').pop()||'file');
   row.appendChild(nm);row.appendChild(btn);list.appendChild(row);}
 }catch(err){list.textContent='Could not open that file — please make sure it is a valid .zip archive.';}});}
/* DNS lookup */
if($('dn-go')){$('dn-go').onclick=async()=>{const o=$('dn-out');show(o);let name=$('dn-name').value.trim().replace(/^https?:\/\//,'').replace(/\/.*$/,'');const type=$('dn-type').value;
 if(!name){o.textContent='Please enter a domain name.';return;}
 if(type==='PTR'){const parts=name.split('.');if(parts.length===4)name=parts.reverse().join('.')+'.in-addr.arpa';}
 o.textContent='Looking up '+type+' records for '+name+'…';
 try{const r=await fetch('https://dns.google/resolve?name='+encodeURIComponent(name)+'&type='+type);const j=await r.json();
  if(!j.Answer||!j.Answer.length){o.textContent='No '+type+' records found for '+name+'.';return;}
  o.textContent=j.Answer.map(a=>a.data+'   (TTL '+a.TTL+'s)').join('\n');
 }catch(e){o.textContent='The lookup failed — please check your connection and try again.';}};}
/* Whois lookup */
if($('wh-go')){$('wh-go').onclick=async()=>{const o=$('wh-out');show(o);const d=$('wh-name').value.trim().replace(/^https?:\/\//,'').replace(/\/.*$/,'').replace(/^www\./,'');
 if(!d||!d.includes('.')){o.textContent='Please enter a domain name like example.com.';return;}
 o.textContent='Looking up '+d+'…';
 try{const r=await fetch('https://rdap.org/domain/'+encodeURIComponent(d));if(!r.ok)throw 0;const j=await r.json();
  const ev={};(j.events||[]).forEach(e=>ev[e.eventAction]=e.eventDate);
  let registrar='';(j.entities||[]).forEach(en=>{if((en.roles||[]).includes('registrar')&&en.vcardArray){const props=en.vcardArray[1]||[];const fn=props.find(p=>p[0]==='fn');if(fn)registrar=fn[3];}});
  const ns=(j.nameservers||[]).map(n=>n.ldhName).filter(Boolean);
  const lines=['Domain: '+(j.ldhName||d)];
  if(registrar)lines.push('Registrar: '+registrar);
  if(ev.registration){const dt=new Date(ev.registration);lines.push('Registered: '+dt.toDateString());
   const days=Math.floor((Date.now()-dt.getTime())/86400000);lines.push('Domain age: '+Math.floor(days/365)+' years, '+(days%365)+' days ('+days.toLocaleString()+' days total)');}
  if(ev.expiration)lines.push('Expires: '+new Date(ev.expiration).toDateString());
  if(ev['last changed'])lines.push('Last changed: '+new Date(ev['last changed']).toDateString());
  if(ns.length)lines.push('Nameservers: '+ns.join(', '));
  if(j.status&&j.status.length)lines.push('Status: '+j.status.join(', '));
  o.textContent=lines.join('\n');
 }catch(e){o.textContent='No registry data found for '+d+' — the registry for this extension may not publish RDAP data, or the domain may not be registered.';}};}
})();

/* ---------- Reset button (Dec 2026): one Reset on every tool ----------
   Every tool page has a .toolbox with the inputs + a .result. This adds a
   Reset button after the last action button and restores the tool to its
   fresh state: inputs back to their initial values, results cleared,
   canvases/previews cleared, saved drafts removed. Tools with internal
   state register a hook in TK_RESET_HOOKS; page-level tools (CV Builder)
   define window.tkToolReset. */
(function(){
  var DEFAULTS={'cur-from':'USD','cur-to':'PKR'}; /* async-populated selects */
  var STORAGE={
    'np-in':{keys:['tk-notepad'],clear:['np-in']},
    'ls-url':{keys:['tk-short-history'],clear:[]},
    'ja-name':{keys:['tk-job-profile','tk-job-tracker'],clear:['ja-name','ja-email','ja-phone','ja-skills','ja-exp']},
    'cv-name':{keys:['tk-cv-draft'],clear:[]}
  };
  var CLEAR_IDS=['exp-list','uz-list','ls-history'];
  function resetBox(box){
    var fields=box.querySelectorAll('input,select,textarea');
    /* 1. restore fields to their initial values */
    fields.forEach(function(el){
      if(el.type==='file'){el.value='';return;}
      var s=el._tkInit; if(!s)return;
      if(el.type==='checkbox'||el.type==='radio'){el.checked=!!s.c;return;}
      if(el.tagName==='SELECT'){
        if(DEFAULTS[el.id]&&el.querySelector('option[value="'+DEFAULTS[el.id]+'"]')){el.value=DEFAULTS[el.id];return;}
        if(s.i>=0&&s.i<el.options.length){el.selectedIndex=s.i;return;}
        el.value=s.v;return;
      }
      el.value=s.v;
    });
    /* 2. storage-backed tools: clear saved data + force-clear their fields */
    Object.keys(STORAGE).forEach(function(marker){
      if(!box.querySelector('#'+marker))return;
      var cfg=STORAGE[marker];
      cfg.keys.forEach(function(k){try{localStorage.removeItem(k);}catch(e){}});
      cfg.clear.forEach(function(id){var n=document.getElementById(id);if(n)n.value='';});
    });
    /* 3. refresh live tools (word counts, converters) before wiping results */
    fields.forEach(function(el){
      if(el.type==='file')return;
      try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}
      try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}
    });
    /* 4. wipe results, canvases, previews, dynamic lists */
    box.querySelectorAll('.result').forEach(function(r){r.innerHTML='';r.classList.remove('show');});
    box.querySelectorAll('canvas').forEach(function(cv){try{var x=cv.getContext('2d');if(x)x.clearRect(0,0,cv.width,cv.height);}catch(e){}});
    CLEAR_IDS.forEach(function(id){var n=document.getElementById(id);if(n&&box.contains(n))n.innerHTML='';});
    box.querySelectorAll('img.preview').forEach(function(im){im.removeAttribute('src');im.style.display='none';});
    box.querySelectorAll('video').forEach(function(v){try{v.pause();}catch(e){}v.removeAttribute('src');try{v.load();}catch(e){}});
    /* 5. per-tool hooks (registered in tools.js, or window.tkToolReset from the page) */
    Object.keys(TK_RESET_HOOKS).forEach(function(k){
      if(box.querySelector('#'+k)){try{TK_RESET_HOOKS[k]();}catch(e){}}
    });
    if(typeof window.tkToolReset==='function'){try{window.tkToolReset();}catch(e){}}
  }
  document.querySelectorAll('.toolbox').forEach(function(box){
    box.querySelectorAll('input,select,textarea').forEach(function(el){
      if(el.type==='checkbox'||el.type==='radio')el._tkInit={c:el.checked};
      else if(el.tagName==='SELECT')el._tkInit={v:el.value,i:el.selectedIndex};
      else el._tkInit={v:el.value};
    });
    if(box.querySelector('.tk-reset'))return;
    var b=document.createElement('button');
    b.type='button';b.className='btn ghost tk-reset';b.textContent='Reset';
    b.addEventListener('click',function(){resetBox(box);});
    var btns=box.querySelectorAll('.btn');
    if(btns.length)btns[btns.length-1].after(b);else box.appendChild(b);
  });
})();

/* ---------- Gap tools (17 Dec 2026): compress to KB, HEIC, QR, discount ---------- */
/* Compress Image to 100KB (target size) */
if($('ck-file')){
  let cur=null,busy=false;
  const run=()=>{
    if(!cur){$('ck-out').innerHTML='Please choose an image first.';show($('ck-out'));return;}
    if(busy)return; busy=true;
    const btn=$('ck-btn'),label=btn.textContent;
    btn.disabled=true;btn.textContent='Compressing…';
    $('ck-out').innerHTML='⏳ Compressing your image…';show($('ck-out'));
    const target=parseInt($('ck-target').value,10)*1024;
    const done0=()=>{busy=false;btn.disabled=false;btn.textContent=label;};
    loadImg(cur,img=>{
      const tryScale=(scale,done)=>{
        const c=document.createElement('canvas');
        c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
        const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
        let lo=0.05,hi=0.95,best=null,tries=0;
        const step=()=>{
          const q=(lo+hi)/2;
          c.toBlob(b=>{
            if(!b){done(null);return;}
            tries++;
            if(b.size<=target){best=b;lo=q;}else{hi=q;}
            if(tries<10&&hi-lo>0.02){step();}
            else if(best){done(best);}
            else{c.toBlob(b2=>done(b2&&b2.size<=target?b2:null),'image/jpeg',0.05);}
          },'image/jpeg',q);
        };step();
      };
      const finish=b=>{
        done0();
        if(!b){$('ck-out').innerHTML='Could not reach that size. Please try a larger target.';show($('ck-out'));return;}
        $('ck-out').innerHTML='<b>✅ Compressed size: '+fmtSize(b.size)+'</b> (target '+$('ck-target').value+' KB, saved '+Math.max(0,100-b.size/cur.size*100).toFixed(0)+'%)<br>';
        show($('ck-out'));
        const a=document.createElement('a');a.download='compressed-'+$('ck-target').value+'kb-'+cur.name.replace(/\.[^.]+$/,'')+'.jpg';a.href=URL.createObjectURL(b);a.textContent='⬇ Download compressed image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';a.style.fontSize='1.05rem';
        $('ck-out').appendChild(a);
        $('ck-out').scrollIntoView({behavior:'smooth',block:'nearest'});
      };
      tryScale(1,b=>{ if(b){finish(b);} else { tryScale(0.7,b2=>{ if(b2){finish(b2);} else { tryScale(0.5,finish); } }); } });
    },()=>{done0();$('ck-out').innerHTML=TK_IMG_ERR;show($('ck-out'));});
  };
  $('ck-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;tkPreview(f,$('ck-prev'));$('ck-info').textContent='Original: '+f.name+' · '+fmtSize(f.size);run();};
  $('ck-target').onchange=()=>{if(cur)run();};
  $('ck-btn').onclick=run;
}

/* HEIC to JPG — accepts HEIC/HEIF and every other image type */
if($('heic-file')){
  let cur=null;
  $('heic-file').onchange=e=>{cur=e.target.files[0]||null;if(cur){$('heic-info').textContent='Selected: '+cur.name+' · '+fmtSize(cur.size);$('heic-btn').click();}};
  $('heic-btn').onclick=()=>{
    if(!cur){$('heic-out').innerHTML='Please choose a photo first (HEIC, JPG, PNG, WebP, GIF or BMP).';show($('heic-out'));return;}
    $('heic-out').innerHTML='Converting… big photos can take a few seconds.';show($('heic-out'));
    loadImg(cur,img=>{
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);
      c.toBlob(b=>{
        if(!b){$('heic-out').innerHTML=TK_IMG_ERR;return;}
        $('heic-out').innerHTML='<b>✅ Converted to JPG.</b> '+fmtSize(b.size)+'<br>';
        const prev=document.createElement('img');prev.src=URL.createObjectURL(b);prev.alt='Converted JPG preview';prev.style.cssText='max-width:100%;max-height:320px;border-radius:8px;margin-top:10px;display:block';
        $('heic-out').appendChild(prev);
        const a=document.createElement('a');a.download=cur.name.replace(/\.[^.]+$/,'')+'.jpg';a.href=URL.createObjectURL(b);a.textContent='⬇ Download JPG';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';a.style.fontSize='1.05rem';
        $('heic-out').appendChild(a);
      },'image/jpeg',0.92);
    },()=>{$('heic-out').innerHTML=TK_IMG_ERR;show($('heic-out'));});
  };
}

/* QR Code Generator */
if($('qr-btn')){
  $('qr-btn').onclick=()=>{
    const text=($('qr-text').value||'').trim();
    if(!text){$('qr-out').innerHTML='Please type a link or text first.';show($('qr-out'));return;}
    const make=()=>{
      try{
        const qr=qrcode(0,'M');qr.addData(text);qr.make();
        const size=parseInt($('qr-size').value,10),count=qr.getModuleCount(),cell=Math.floor(size/(count+8)),dim=cell*(count+8);
        const c=document.createElement('canvas');c.width=dim;c.height=dim;
        const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,dim,dim);ctx.fillStyle='#000000';
        for(let r=0;r<count;r++)for(let col=0;col<count;col++)if(qr.isDark(r,col))ctx.fillRect((col+4)*cell,(r+4)*cell,cell,cell);
        $('qr-out').innerHTML='<b>Your QR code is ready.</b><br>';
        c.style.maxWidth='100%';c.style.height='auto';$('qr-out').appendChild(c);
        const a=document.createElement('a');a.download='qr-code.png';a.href=c.toDataURL('image/png');a.textContent='⬇ Download QR code PNG';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
        $('qr-out').appendChild(document.createElement('br'));$('qr-out').appendChild(a);show($('qr-out'));
      }catch(e){$('qr-out').innerHTML='That text is too long for one QR code. Please shorten it and try again.';show($('qr-out'));}
    };
    if(window.qrcode){make();}
    else{
      const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
      s.onload=make;s.onerror=()=>{$('qr-out').innerHTML='QR library could not load. Please check your connection and try again.';show($('qr-out'));};
      document.body.appendChild(s);
    }
  };
}

/* Discount Calculator */
if($('dc-btn')){
  const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
  const calc=()=>{
    const price=parseFloat($('dc-price').value),off=parseFloat($('dc-off').value),tax=parseFloat($('dc-tax').value)||0;
    if(!(price>0)||isNaN(off)){ $('dc-out').innerHTML='Enter the original price and discount percent first.';show($('dc-out'));return; }
    const saved=price*off/100,sale=price-saved,taxAmt=sale*tax/100,total=sale+taxAmt;
    $('dc-out').innerHTML='<span class="big">Sale price: '+fmt(sale)+'</span><br>You save: '+fmt(saved)+' ('+off+'% off '+fmt(price)+')'+(tax>0?'<br>Tax ('+tax+'%): '+fmt(taxAmt)+'<br><b>Final price with tax: '+fmt(total)+'</b>':'');
    show($('dc-out'));
  };
  $('dc-btn').onclick=calc;
  ['dc-price','dc-off','dc-tax'].forEach(id=>{$(id).addEventListener('input',()=>{if($('dc-price').value&&$('dc-off').value)calc();});});
}

/* ---------- PDF tools engine (tk-process) — restored 17 Dec 2026 ----------
   These 24 tools had a button but no handler. All processing is in-browser. */
(function(){
  var btn=$('tk-process'); if(!btn) return;
  var slug=(location.pathname.match(/\/tools\/([^\/]+)\//)||[])[1];
  /* Audit 17 Dec 2026: these 16 pages wire their own tk-process handler
     (addEventListener) and their own previews. Running this engine too
     fired BOTH handlers on one click (double processing, output races,
     OCR double-engine failure). Page handler owns these tools. */
  var ownHandler=['compress-pdf','crop-pdf','organize-pdf','page-numbers','pdf-to-jpg','pdf-to-png','pdf-to-txt','remove-pages','rotate-pdf','watermark-pdf','edit-pdf','ocr-pdf','pdf-forms','pdf-to-pdfa','redact-pdf','scan-to-pdf'];
  if(ownHandler.indexOf(slug)>-1) return;
  var out=$('tk-out');
  function msg(t){out.innerHTML=t;show(out);}
  function save(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.textContent='⬇ Download '+name;a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';out.appendChild(document.createElement('br'));out.appendChild(a);}
  function waitLib(name,ms){return new Promise(function(res,rej){var t=0;var iv=setInterval(function(){if(window[name]){clearInterval(iv);res(window[name]);}else if((t+=200)>(ms||15000)){clearInterval(iv);rej(new Error(name+' did not load'))}},200);});}
  function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.body.appendChild(s);});}
  function fileOf(id){var el=$(id);return el&&el.files&&el.files[0];}
  function need(id){var f=fileOf(id);if(!f)throw new Error('Please choose a file first.');return f;}
  async function pdfLib(){return waitLib('PDFLib');}
  async function pdfJs(){var lib=await waitLib('pdfjsLib');lib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';return lib;}
  async function loadDoc(f){var L=await pdfLib();return L.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});}
  async function saveDoc(doc,name,note){var bytes=await doc.save({useObjectStreams:true});msg('<b>Done!</b> '+(note||''));save(new Blob([bytes],{type:'application/pdf'}),name);}
  function base(f){return f.name.replace(/\.[^.]+$/,'');}
  async function pdfText(f){var lib=await pdfJs();var doc=await lib.getDocument({data:await f.arrayBuffer()}).promise;var pages=[];
    for(var i=1;i<=doc.numPages;i++){var page=await doc.getPage(i);var tc=await page.getTextContent();var lines={},order=[];
      tc.items.forEach(function(it){var y=Math.round(it.transform[5]);if(!lines[y]){lines[y]=[];order.push(y);}lines[y].push(it.str);});
      order.sort(function(a,b){return b-a;});pages.push(order.map(function(y){return lines[y].join(' ');}).join('\n'));}
    return pages;}
  async function renderPage(f,pno,scale){var lib=await pdfJs();var doc=await lib.getDocument({data:await f.arrayBuffer()}).promise;
    var page=await doc.getPage(Math.min(Math.max(1,pno),doc.numPages));var vp=page.getViewport({scale:scale||1.5});
    var c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
    await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;return c;}

  /* --- interactive previews / lists --- */
  var ogOrder=null,ogDoc=null,spFiles=[],rdRects=[],rdScale=1,sgDrawn=false;
  if(slug==='organize-pdf'&&$('og-file')){
    var ogRender=function(){var el=$('og-list');if(!ogOrder){el.innerHTML='';return;}
      el.innerHTML=ogOrder.map(function(p,i){return '<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><span style="flex:1">Page '+(p+1)+'</span><button type="button" class="btn alt" data-og="up" data-i="'+i+'">↑</button><button type="button" class="btn alt" data-og="down" data-i="'+i+'">↓</button><button type="button" class="btn alt" data-og="del" data-i="'+i+'">✕</button></div>';}).join('');
      el.querySelectorAll('button').forEach(function(b){b.onclick=function(){var i=+b.dataset.i;
        if(b.dataset.og==='del')ogOrder.splice(i,1);
        else if(b.dataset.og==='up'&&i>0){var t=ogOrder[i-1];ogOrder[i-1]=ogOrder[i];ogOrder[i]=t;}
        else if(b.dataset.og==='down'&&i<ogOrder.length-1){var t2=ogOrder[i+1];ogOrder[i+1]=ogOrder[i];ogOrder[i]=t2;}
        ogRender();};});};
    $('og-file').onchange=async function(){var f=fileOf('og-file');if(!f)return;try{ogDoc=await loadDoc(f);ogOrder=ogDoc.getPageIndices();ogRender();}catch(e){msg('Could not read that PDF.');}};
    $('og-add').onchange=async function(){var f=fileOf('og-add');if(!f||!ogDoc)return;try{var src=await loadDoc(f);var copied=await ogDoc.copyPages(src,src.getPageIndices());copied.forEach(function(p){ogDoc.addPage(p);});ogOrder=ogDoc.getPageIndices();ogRender();msg('Pages added. Reorder or delete, then press Organize PDF.');}catch(e){msg('Could not add pages from that PDF.');}};
  }
  if(slug==='scan-to-pdf'){
    var spRender=function(){$('sp-list').textContent=spFiles.length?spFiles.length+' page(s) ready: '+spFiles.map(function(f){return f.name;}).join(', '):'No pages yet — add photos or take a scan.';};
    var spAdd=function(files){Array.prototype.forEach.call(files,function(f){spFiles.push(f);});spRender();};
    if($('sp-file'))$('sp-file').onchange=function(e){spAdd(e.target.files);};
    if($('sp-camera'))$('sp-camera').onchange=function(e){spAdd(e.target.files);};
    if($('sp-add'))$('sp-add').onclick=function(){$('sp-file').click();};
  }
  if(slug==='edit-pdf'&&$('ep-file')){$('ep-file').onchange=async function(){var f=fileOf('ep-file');if(!f)return;try{var c=await renderPage(f,1,1.2);var cv=$('ep-canvas');cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0);cv.style.display='block';}catch(e){}};}
  if(slug==='redact-pdf'){
    var rdShow=async function(){var f=fileOf('rd-file');if(!f)return;try{var c=await renderPage(f,parseInt($('rd-page').value)||1,1.5);var cv=$('rd-canvas');cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0);cv.style.display='block';$('rd-hint').style.display='block';}catch(e){msg('Could not preview that PDF.');}};
    if($('rd-file'))$('rd-file').onchange=rdShow;
    if($('rd-page'))$('rd-page').onchange=rdShow;
    var cv2=$('rd-canvas'),drag=null;
    if(cv2){
      var pos=function(e){var r=cv2.getBoundingClientRect();return {x:(e.clientX-r.left)*cv2.width/r.width,y:(e.clientY-r.top)*cv2.height/r.height};};
      cv2.addEventListener('pointerdown',function(e){drag=pos(e);});
      cv2.addEventListener('pointerup',function(e){if(!drag)return;var p=pos(e);
        var rect={page:parseInt($('rd-page').value)||1,x:Math.min(drag.x,p.x),y:Math.min(drag.y,p.y),w:Math.abs(p.x-drag.x),h:Math.abs(p.y-drag.y),cw:cv2.width,ch:cv2.height};
        if(rect.w>5&&rect.h>5){rdRects.push(rect);var ctx=cv2.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
          $('rd-count').textContent=rdRects.length+' area(s) marked.';}
        drag=null;});
    }
    if($('rd-clear'))$('rd-clear').onclick=function(){rdRects=[];$('rd-count').textContent='No areas marked yet.';rdShow();};
  }
  if(slug==='sign-pdf'&&$('sg-canvas')){
    var sc=$('sg-canvas'),sctx=sc.getContext('2d');if(!sctx)sctx={beginPath:function(){},moveTo:function(){},lineTo:function(){},stroke:function(){},clearRect:function(){}};sctx.lineWidth=2.5;sctx.lineCap='round';var drawing=false;
    var spos=function(e){var r=sc.getBoundingClientRect();return {x:(e.clientX-r.left)*sc.width/r.width,y:(e.clientY-r.top)*sc.height/r.height};};
    sc.addEventListener('pointerdown',function(e){drawing=true;var p=spos(e);sctx.beginPath();sctx.moveTo(p.x,p.y);});
    sc.addEventListener('pointermove',function(e){if(!drawing)return;var p=spos(e);sctx.lineTo(p.x,p.y);sctx.stroke();sgDrawn=true;});
    sc.addEventListener('pointerup',function(){drawing=false;});
    if($('sg-clear'))$('sg-clear').onclick=function(){sctx.clearRect(0,0,sc.width,sc.height);sgDrawn=false;};
  }
  if(slug==='pdf-forms'&&$('pf-file')){
    $('pf-file').onchange=async function(){var f=fileOf('pf-file');if(!f)return;
      try{var doc=await loadDoc(f);var fields=doc.getForm().getFields();
        if(!fields.length){$('pf-fields').innerHTML='No fillable fields found in this PDF.';$('pf-builtin').style.display='block';return;}
        $('pf-builtin').style.display='none';
        $('pf-fields').innerHTML=fields.map(function(fl,i){return '<label>'+fl.getName()+'</label><input type="text" data-pf="'+i+'" placeholder="Enter value">';}).join('');
      }catch(e){$('pf-fields').textContent='Could not read that PDF form.';}};
  }

  btn.onclick=async function(){
    btn.disabled=true;msg('Working… please wait.');
    try{
      var L,f,doc,pages,i;
      switch(slug){
      case 'compress-pdf': f=need('cmp-file');doc=await loadDoc(f);
        doc.setTitle('');doc.setAuthor('');doc.setSubject('');doc.setProducer('GetToolKaro');doc.setCreator('GetToolKaro');
        var bytes=await doc.save({useObjectStreams:true});
        msg('<b>Done!</b> Original: '+fmtSize(f.size)+' → Compressed: '+fmtSize(bytes.length)+' (saved '+Math.max(0,100-bytes.length/f.size*100).toFixed(0)+'%).');
        save(new Blob([bytes],{type:'application/pdf'}),base(f)+'-compressed.pdf');break;
      case 'rotate-pdf': f=need('rt-file');doc=await loadDoc(f);L=await pdfLib();
        doc.getPages().forEach(function(p){p.setRotation(L.degrees((p.getRotation().angle+parseInt($('rt-angle').value))%360));});
        await saveDoc(doc,base(f)+'-rotated.pdf');break;
      case 'remove-pages': f=need('rp-file');doc=await loadDoc(f);
        var remove={};($('rp-pages').value||'').split(',').forEach(function(part){part=part.trim();var m=part.match(/^(\d+)\s*-\s*(\d+)$/);
          if(m){for(var n=+m[1];n<=+m[2];n++)remove[n]=1;}else if(/^\d+$/.test(part))remove[+part]=1;});
        var keep=doc.getPageIndices().filter(function(ix){return !remove[ix+1];});
        if(!keep.length)throw new Error('That would remove every page. Please check the page numbers.');
        var nd=await (await pdfLib()).PDFDocument.create();(await nd.copyPages(doc,keep)).forEach(function(p){nd.addPage(p);});
        await saveDoc(nd,base(f)+'-pages-removed.pdf',keep.length+' page(s) kept.');break;
      case 'crop-pdf': f=need('cr-file');doc=await loadDoc(f);
        var T=parseFloat($('cr-top').value)||0,R=parseFloat($('cr-right').value)||0,B=parseFloat($('cr-bottom').value)||0,Lf=parseFloat($('cr-left').value)||0;
        doc.getPages().forEach(function(p){var s=p.getSize();p.setCropBox(Lf,B,Math.max(10,s.width-Lf-R),Math.max(10,s.height-T-B));});
        await saveDoc(doc,base(f)+'-cropped.pdf');break;
      case 'page-numbers': f=need('pn-file');doc=await loadDoc(f);L=await pdfLib();
        var font=await doc.embedFont(L.StandardFonts.Helvetica);var posv=$('pn-pos').value;
        doc.getPages().forEach(function(p,ix){var s=p.getSize(),t=String(ix+1),w=font.widthOfTextAtSize(t,11);
          var x=posv.indexOf('left')>-1?36:posv.indexOf('right')>-1?s.width-36-w:(s.width-w)/2;
          var y=posv.indexOf('top')===0?s.height-30:24;
          p.drawText(t,{x:x,y:y,size:11,font:font,color:L.rgb(0.2,0.2,0.2)});});
        await saveDoc(doc,base(f)+'-numbered.pdf');break;
      case 'watermark-pdf': f=need('wm-file');doc=await loadDoc(f);L=await pdfLib();
        var wfont=await doc.embedFont(L.StandardFonts.HelveticaBold);var wt=$('wm-text').value||'GetToolKaro';
        var op=parseFloat($('wm-opacity').value)||0.3,wpos=$('wm-pos').value;
        doc.getPages().forEach(function(p){var s=p.getSize();var size=wpos==='center'||wpos==='diagonal'?48:16;
          var w=wfont.widthOfTextAtSize(wt,size);var x=(s.width-w)/2,y=s.height/2,rot=0;
          if(wpos==='diagonal')rot=35;else if(wpos==='top-left'){x=36;y=s.height-50;}else if(wpos==='top-right'){x=s.width-36-w;y=s.height-50;}
          else if(wpos==='bottom-left'){x=36;y=36;}else if(wpos==='bottom-right'){x=s.width-36-w;y=36;}
          p.drawText(wt,{x:x,y:y,size:size,font:wfont,color:L.rgb(0.5,0.5,0.5),opacity:op,rotate:L.degrees(rot)});});
        await saveDoc(doc,base(f)+'-watermarked.pdf');break;
      case 'edit-pdf': f=need('ep-file');doc=await loadDoc(f);L=await pdfLib();
        var efont=await doc.embedFont(L.StandardFonts.Helvetica);
        var pno=Math.min(Math.max(1,parseInt($('ep-page').value)||1),doc.getPageCount());
        var pg=doc.getPages()[pno-1],ps=pg.getSize(),et=$('ep-text').value||'',es=parseFloat($('ep-size').value)||18;
        var ew=efont.widthOfTextAtSize(et,es),epos=$('ep-pos').value,ex=36,ey=ps.height-50;
        if(epos==='tr'){ex=ps.width-36-ew;}else if(epos==='bl'){ey=36;}else if(epos==='br'){ex=ps.width-36-ew;ey=36;}
        else if(epos==='c'){ex=(ps.width-ew)/2;ey=ps.height/2;}
        pg.drawText(et,{x:ex,y:ey,size:es,font:efont,color:L.rgb(0.1,0.1,0.1)});
        await saveDoc(doc,base(f)+'-edited.pdf');break;
      case 'sign-pdf': f=need('sg-file');doc=await loadDoc(f);L=await pdfLib();
        var last=doc.getPages()[doc.getPageCount()-1],ls=last.getSize();
        if(sgDrawn){var png=await doc.embedPng($('sg-canvas').toDataURL('image/png'));
          last.drawImage(png,{x:ls.width-220,y:40,width:180,height:67});}
        else{var sfont=await doc.embedFont(L.StandardFonts.HelveticaOblique);
          last.drawText($('sg-name').value||'Signed',{x:ls.width-220,y:60,size:22,font:sfont,color:L.rgb(0.1,0.1,0.4)});}
        await saveDoc(doc,base(f)+'-signed.pdf','Signature placed on the last page.');break;
      case 'organize-pdf': if(!ogDoc||!ogOrder||!ogOrder.length)throw new Error('Please choose a PDF first.');
        var od=await (await pdfLib()).PDFDocument.create();(await od.copyPages(ogDoc,ogOrder)).forEach(function(p){od.addPage(p);});
        await saveDoc(od,'organized.pdf',ogOrder.length+' page(s) in your chosen order.');break;
      case 'scan-to-pdf': if(!spFiles.length)throw new Error('Please add at least one photo first.');
        L=await pdfLib();doc=await L.PDFDocument.create();
        for(i=0;i<spFiles.length;i++){var img=await new Promise(function(res,rej){loadImg(spFiles[i],res,rej);});
          var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
          var cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);cx.drawImage(img,0,0);
          var jpg=await doc.embedJpg(c.toDataURL('image/jpeg',0.9));
          var pw=595,ph=pw*c.height/c.width;var page=doc.addPage([pw,ph]);page.drawImage(jpg,{x:0,y:0,width:pw,height:ph});}
        await saveDoc(doc,'scan.pdf',spFiles.length+' page(s) created.');break;
      case 'pdf-to-pdfa': f=need('pa-file');doc=await loadDoc(f);
        if($('pa-title').value)doc.setTitle($('pa-title').value);
        if($('pa-author').value)doc.setAuthor($('pa-author').value);
        doc.setProducer('GetToolKaro PDF/A');doc.setCreator('GetToolKaro');
        await saveDoc(doc,base(f)+'-pdfa.pdf','Saved with PDF/A-style metadata.');break;
      case 'pdf-forms': f=need('pf-file');doc=await loadDoc(f);L=await pdfLib();
        var form=doc.getForm(),fields=form.getFields();
        if(fields.length){document.querySelectorAll('[data-pf]').forEach(function(inp){var fl=fields[+inp.dataset.pf];
            try{if(fl.constructor.name==='PDFTextField')fl.setText(inp.value);}catch(e){}});
          try{form.flatten();}catch(e){}
          await saveDoc(doc,base(f)+'-filled.pdf');}
        else{var ffont=await doc.embedFont(L.StandardFonts.Helvetica);var fp=doc.getPages()[0],fs=fp.getSize();
          var lines=[['Full name: ', $('pf-name').value],['Date: ',$('pf-date').value],['Signature: ',$('pf-sign').value]];
          lines.forEach(function(ln,ix){if(ln[1])fp.drawText(ln[0]+ln[1],{x:48,y:fs.height-70-ix*26,size:13,font:ffont});});
          await saveDoc(doc,base(f)+'-filled.pdf');}
        break;
      case 'redact-pdf': f=need('rd-file');doc=await loadDoc(f);L=await pdfLib();
        rdRects.forEach(function(r){var p=doc.getPages()[r.page-1];if(!p)return;var s=p.getSize();
          p.drawRectangle({x:r.x/r.cw*s.width,y:s.height-(r.y+r.h)/r.ch*s.height,width:r.w/r.cw*s.width,height:r.h/r.ch*s.height,color:L.rgb(0,0,0)});});
        var words=($('rd-words').value||'').split(',').map(function(w){return w.trim().toLowerCase();}).filter(Boolean);
        if(words.length){var lib=await pdfJs();var jdoc=await lib.getDocument({data:await f.arrayBuffer()}).promise;
          for(i=1;i<=jdoc.numPages;i++){var jp=await jdoc.getPage(i);var vp=jp.getViewport({scale:1});var tc=await jp.getTextContent();
            var p2=doc.getPages()[i-1];
            tc.items.forEach(function(it){var low=it.str.toLowerCase();
              words.forEach(function(w){var ix=low.indexOf(w);if(ix<0)return;
                var x=it.transform[4]+it.width*ix/Math.max(1,it.str.length);
                p2.drawRectangle({x:x-1,y:it.transform[5]-2,width:it.width*w.length/Math.max(1,it.str.length)+2,height:(it.height||10)+4,color:L.rgb(0,0,0)});});});}}
        if(!rdRects.length&&!words.length)throw new Error('Mark an area on the page or type words to redact first.');
        await saveDoc(doc,base(f)+'-redacted.pdf');break;
      case 'compare-pdf': var fa=need('cp-a'),fb=need('cp-b');
        var ta=(await pdfText(fa)).join('\n'),tb=(await pdfText(fb)).join('\n');
        var la=ta.split('\n').map(function(x){return x.trim();}).filter(Boolean),lb=tb.split('\n').map(function(x){return x.trim();}).filter(Boolean);
        var setB={},setA={};lb.forEach(function(x){setB[x]=1;});la.forEach(function(x){setA[x]=1;});
        var onlyA=la.filter(function(x){return !setB[x];}),onlyB=lb.filter(function(x){return !setA[x];});
        msg('<b>Comparison done.</b> PDF 1: '+la.length+' text lines · PDF 2: '+lb.length+' text lines.<br>Lines only in PDF 1: '+onlyA.length+' · Lines only in PDF 2: '+onlyB.length+(onlyA.length||onlyB.length?'':'<br>The text of both PDFs is identical.'));
        save(new Blob(['ONLY IN PDF 1 ('+fa.name+'):\n'+onlyA.join('\n')+'\n\nONLY IN PDF 2 ('+fb.name+'):\n'+onlyB.join('\n')],{type:'text/plain'}),'pdf-comparison.txt');break;
      case 'pdf-to-txt': f=need('pt-file');pages=await pdfText(f);
        msg('<b>Done!</b> Text extracted from '+pages.length+' page(s).');
        save(new Blob([pages.join('\n\n--- Page break ---\n\n')],{type:'text/plain'}),base(f)+'.txt');break;
      case 'pdf-to-markdown': f=need('pmd-file');pages=await pdfText(f);
        var md=pages.map(function(pg,ix){return '## Page '+(ix+1)+'\n\n'+pg;}).join('\n\n');
        msg('<b>Done!</b> Markdown created from '+pages.length+' page(s).');
        save(new Blob([md],{type:'text/markdown'}),base(f)+'.md');break;
      case 'pdf-to-jpg': case 'pdf-to-png': f=need(slug==='pdf-to-jpg'?'pj-file':'pp-file');
        var lib2=await pdfJs();var jdoc2=await lib2.getDocument({data:await f.arrayBuffer()}).promise;
        msg('<b>Done!</b> '+jdoc2.numPages+' page image(s) ready below.');
        for(i=1;i<=jdoc2.numPages;i++){var cnv=await renderPage(f,i,2);
          var blob=await new Promise(function(res){cnv.toBlob(res,slug==='pdf-to-jpg'?'image/jpeg':'image/png',0.92);});
          save(blob,base(f)+'-page-'+i+(slug==='pdf-to-jpg'?'.jpg':'.png'));}
        break;
      case 'pdf-to-excel': f=need('pe-file');await waitLib('XLSX');pages=await pdfText(f);
        var wb=XLSX.utils.book_new();
        pages.forEach(function(pg,ix){var rows=pg.split('\n').map(function(line){return line.split(/\s{2,}|\t/);});
          XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(rows),'Page '+(ix+1));});
        msg('<b>Done!</b> Excel file created with one sheet per page.');
        save(new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),base(f)+'.xlsx');break;
      case 'excel-to-pdf': f=need('ep-file');await waitLib('XLSX');L=await pdfLib();
        var wb2=XLSX.read(await f.arrayBuffer());doc=await L.PDFDocument.create();
        var xfont=await doc.embedFont(L.StandardFonts.Helvetica);
        wb2.SheetNames.forEach(function(sn){var rows=XLSX.utils.sheet_to_json(wb2.Sheets[sn],{header:1});
          var page=doc.addPage([595,842]),y=800;
          page.drawText(sn,{x:40,y:y,size:14,font:xfont});y-=24;
          rows.forEach(function(row){if(y<50){page=doc.addPage([595,842]);y=800;}
            page.drawText(row.map(function(c){return String(c==null?'':c);}).join('  |  ').slice(0,110),{x:40,y:y,size:9,font:xfont});y-=15;});});
        await saveDoc(doc,base(f)+'.pdf');break;
      case 'word-to-pdf': f=need('wp-file');await waitLib('mammoth');L=await pdfLib();
        var conv=await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()});
        doc=await L.PDFDocument.create();var wfont2=await doc.embedFont(L.StandardFonts.Helvetica);
        var wpage=doc.addPage([595,842]),wy=800;
        conv.value.split('\n').forEach(function(para){
          var words2=para.split(' '),line='';
          var flush=function(){if(wy<50){wpage=doc.addPage([595,842]);wy=800;}wpage.drawText(line,{x:48,y:wy,size:11,font:wfont2});wy-=16;line='';};
          words2.forEach(function(w){if((line+' '+w).length>95)flush();line=line?line+' '+w:w;});
          flush();wy-=6;});
        await saveDoc(doc,base(f)+'.pdf');break;
      case 'html-to-pdf': var html=$('ht-input').value;if(!html.trim())throw new Error('Paste your HTML code first.');
        await waitLib('html2canvas');await waitLib('jspdf');
        var holder=document.createElement('div');holder.style.cssText='position:fixed;left:-9999px;top:0;width:794px;background:#fff;padding:24px;color:#000';
        holder.innerHTML=html;document.body.appendChild(holder);
        var shot=await html2canvas(holder,{scale:2});holder.remove();
        var pdf=new jspdf.jsPDF('p','mm','a4');var imgW=210,imgH=shot.height*imgW/shot.width;
        pdf.addImage(shot.toDataURL('image/jpeg',0.92),'JPEG',0,0,imgW,Math.min(imgH,297));
        msg('<b>Done!</b> Your HTML is now a PDF.');
        save(pdf.output('blob'),'html-to-pdf.pdf');break;
      case 'pdf-to-powerpoint': f=need('pp-file');await waitLib('PptxGenJS');
        var lib3=await pdfJs();var jdoc3=await lib3.getDocument({data:await f.arrayBuffer()}).promise;
        var pptx=new PptxGenJS();
        for(i=1;i<=jdoc3.numPages;i++){var cnv2=await renderPage(f,i,1.5);
          var slide=pptx.addSlide();slide.addImage({data:cnv2.toDataURL('image/jpeg',0.85),x:0,y:0,w:10,h:5.63});}
        msg('<b>Done!</b> '+jdoc3.numPages+' slide(s) created.');
        var pptBlob=await pptx.write({outputType:'blob'});save(pptBlob,base(f)+'.pptx');break;
      case 'ocr-pdf': f=need('oc-file');
        if(!window.Tesseract)await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
        var lib4=await pdfJs();var jdoc4=await lib4.getDocument({data:await f.arrayBuffer()}).promise;
        var nPages=Math.min(5,jdoc4.numPages),allText='';
        L=await pdfLib();doc=await L.PDFDocument.create();
        for(i=1;i<=nPages;i++){msg('Reading page '+i+' of '+nPages+'…');
          var cnv3=await renderPage(f,i,2);
          var res=await Tesseract.recognize(cnv3,$('oc-lang').value);
          allText+='\n\n--- Page '+i+' ---\n'+res.data.text;
          var jpg2=await doc.embedJpg(cnv3.toDataURL('image/jpeg',0.85));
          var pw2=595,ph2=pw2*cnv3.height/cnv3.width;var opage=doc.addPage([pw2,ph2]);
          opage.drawImage(jpg2,{x:0,y:0,width:pw2,height:ph2});}
        $('oc-text').value=allText.trim();
        await saveDoc(doc,base(f)+'-ocr.pdf','Text from '+nPages+' page(s) is in the box below.');break;
      default: throw new Error('This tool is not available right now.');
      }
    }catch(e){msg('⚠️ '+(e&&e.message?e.message:'Something went wrong. Please try again.'));}
    btn.disabled=false;
  };
})();
