// ToolKaro — all tool logic runs 100% in the browser. No data leaves the device.
function $(id){return document.getElementById(id)}
function show(el){if(el)el.classList.add('show')}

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
function loadImg(file,cb){const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>cb(img,url);img.src=url}
function dl(canvas,name){const a=document.createElement('a');a.download=name;a.href=canvas.toDataURL($('dl-type')?$('dl-type').value:'image/jpeg',0.92);a.click()}
function fmtSize(b){return b>1048576?(b/1048576).toFixed(2)+' MB':(b/1024).toFixed(1)+' KB'}

/* Image Compressor */
if($('ic-file')){
  let cur=null;
  $('ic-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;$('ic-prev').src=URL.createObjectURL(f);$('ic-prev').style.display='block';$('ic-info').textContent='Original: '+f.name+' · '+fmtSize(f.size)};
  $('ic-btn').onclick=()=>{
    if(!cur)return;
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
    });
  };
}

/* Image Resizer */
if($('ir-file')){
  let cur=null;
  $('ir-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;loadImg(f,img=>{$('ir-w').value=img.naturalWidth;$('ir-h').value=img.naturalHeight;$('ir-info').textContent='Original: '+img.naturalWidth+' × '+img.naturalHeight+' px · '+fmtSize(f.size)})};
  $('ir-btn').onclick=()=>{
    if(!cur)return;
    loadImg(cur,img=>{
      const w=parseInt($('ir-w').value),h=parseInt($('ir-h').value);
      const c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      $('ir-out').innerHTML='<b>Resized to '+w+' × '+h+' px.</b> ';show($('ir-out'));
      const a=document.createElement('a');a.download='resized-image.png';a.href=c.toDataURL('image/png');a.textContent='⬇ Download resized image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
      $('ir-out').appendChild(a);
    });
  };
}

/* Image Converter */
if($('iv-file')){
  let cur=null;
  $('iv-file').onchange=e=>{cur=e.target.files[0]||null;if(cur)$('iv-info').textContent='Selected: '+cur.name+' · '+fmtSize(cur.size)};
  $('iv-btn').onclick=()=>{
    if(!cur)return;
    const type=$('iv-type').value, ext=type.split('/')[1].replace('jpeg','jpg');
    loadImg(cur,img=>{
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      const ctx=c.getContext('2d');
      if(type==='image/jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height)}
      ctx.drawImage(img,0,0);
      $('iv-out').innerHTML='<b>Converted to '+ext.toUpperCase()+'.</b> ';show($('iv-out'));
      const a=document.createElement('a');a.download='converted-image.'+ext;a.href=c.toDataURL(type,0.92);a.textContent='⬇ Download converted image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
      $('iv-out').appendChild(a);
    });
  };
}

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
    const imgs=[];
    for(const f of files){
      const bmp=await createImageBitmap(f);
      const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;
      c.getContext('2d').drawImage(bmp,0,0);
      const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.92));
      imgs.push({bytes:new Uint8Array(await blob.arrayBuffer()),w:bmp.width,h:bmp.height});
    }
    saveBlob(makeImagesPdf(imgs),'images.pdf');
    $('i2p-out').innerHTML='<b>Done!</b> '+imgs.length+' image(s) combined into one PDF — one page per image.';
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
  let counting=false, steps=0, lastPeak=0, lastMag=0;
  const info=t=>{$('stl-info').textContent=t};
  const update=()=>{const h=parseFloat($('st-height')?.value)||170; const stride=h*0.415/100; const km=steps*stride/1000;
    $('stl-count').textContent=steps.toLocaleString();
    $('stl-dist').textContent=km.toFixed(2)+' km · ~'+Math.round(km*70*1.036)+' kcal';};
  const onMotion=e=>{
    if(!counting)return;
    const a=e.accelerationIncludingGravity; if(!a)return;
    const mag=Math.sqrt((a.x||0)**2+(a.y||0)**2+(a.z||0)**2);
    const now=Date.now();
    if(mag>12&&lastMag<=12&&now-lastPeak>300){steps++;lastPeak=now;update()}
    lastMag=mag;
  };
  $('stl-start').onclick=async()=>{
    if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'){
      try{const p=await DeviceMotionEvent.requestPermission(); if(p!=='granted'){info('Motion permission was not granted — the live counter needs it. The converter above still works.');return}}catch(err){info('Motion permission could not be requested on this device.');return}
    }
    if(typeof DeviceMotionEvent==='undefined'){info('This device or browser does not share motion data — the live counter works on most phones. The converter above still works.');return}
    steps=0;update();counting=true;
    window.addEventListener('devicemotion',onMotion);
    info('Counting… walk with your phone in your hand or pocket and keep this page open.');
    $('stl-start').disabled=true;$('stl-stop').disabled=false;
  };
  $('stl-stop').onclick=()=>{
    counting=false;window.removeEventListener('devicemotion',onMotion);
    info('Stopped. Final count: '+steps.toLocaleString()+' steps — nice work!');
    $('stl-start').disabled=false;$('stl-stop').disabled=true;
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
    const opts=ordered.map(c=>'<option value="'+c+'">'+c+'</option>').join('');from.innerHTML=opts;to.innerHTML=opts;from.value='USD';to.value='PKR';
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
  async function chunkTranslate(text){const chunks=[];let s=text;
    while(s.length>450){let cut=s.lastIndexOf('. ',450);if(cut<200)cut=s.lastIndexOf(' ',450);if(cut<200)cut=450;chunks.push(s.slice(0,cut+1));s=s.slice(cut+1);}
    if(s)chunks.push(s);let res='';
    for(const c of chunks){const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(c)+'&langpair='+encodeURIComponent(from.value+'|'+to.value));
      const d=await r.json();const t=d&&d.responseData&&d.responseData.translatedText;
      if(!t||/MYMEMORY WARNING|QUOTA/i.test(t))throw new Error('limit');res+=t+' ';}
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
    runOcr(f);
  });
  document.getElementById('ocr-sample').addEventListener('click',()=>{
    const c=document.createElement('canvas');c.width=900;c.height=220;const x=c.getContext('2d');
    x.fillStyle='#ffffff';x.fillRect(0,0,900,220);x.fillStyle='#111111';x.font='bold 72px Arial';x.textBaseline='middle';
    x.fillText('Hello ToolKaro 12345',40,110);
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
 $('ld-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);const i=new Image();i.onload=()=>{img=i;$('ld-range').value=0;$('ld-val').textContent='0';draw();show($('ld-out'));};i.src=u;});
 $('ld-range').addEventListener('input',()=>{$('ld-val').textContent=$('ld-range').value;draw();});
 $('ld-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'adjusted-image.png'),'image/png');}
/* Invert image */
if($('ii-file')){const cv=$('ii-canvas');
 $('ii-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);const i=new Image();i.onload=()=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.filter='invert(1)';ctx.drawImage(i,0,0);ctx.filter='none';show($('ii-out'));};i.src=u;});
 $('ii-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'inverted-image.png'),'image/png');}
/* Image color picker */
if($('cp-file')){const cv=$('cp-canvas');let hex='';
 $('cp-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);const i=new Image();i.onload=()=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.drawImage(i,0,0);show($('cp-out'));};i.src=u;});
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)*cv.width/r.width),y=Math.floor((e.clientY-r.top)*cv.height/r.height);
  const d=cv.getContext('2d').getImageData(x,y,1,1).data;hex='#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
  $('cp-swatch').style.background=hex;$('cp-hex').textContent=hex.toUpperCase();$('cp-rgb').textContent='rgb('+d[0]+', '+d[1]+', '+d[2]+')';});
 $('cp-copy').onclick=()=>{if(hex&&window.tkCopy)tkCopy(hex.toUpperCase());};}
/* Unzip files */
if($('uz-file')){$('uz-file').addEventListener('change',async e=>{const f=e.target.files[0];const out=$('uz-out'),list=$('uz-list');if(!f)return;show(out);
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
