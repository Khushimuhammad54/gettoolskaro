import Head from 'next/head';
import { useRef, useState } from 'react';
import Script from 'next/script';

let heicDecoder;
function loadHeicDecoder(){
 if(typeof window.heic2any==='function')return Promise.resolve(window.heic2any);
 if(!heicDecoder)heicDecoder=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='/vendor/heic2any.js';
  script.onload=()=>typeof window.heic2any==='function'?resolve(window.heic2any):reject(new Error('Decoder unavailable'));
  script.onerror=()=>reject(new Error('Decoder unavailable'));
  document.head.appendChild(script);
 }).catch(err=>{heicDecoder=null;throw err;});
 return heicDecoder;
}

export default function ChecklistTool({kind,title,description}) {
 const [a,setA]=useState(''),[b,setB]=useState(''),[message,setMessage]=useState(''),[ready,setReady]=useState(false);
 const canvas=useRef(null),file=useRef(null),generation=useRef(0),compressed=useRef(null);
 function clearImage(){generation.current++;compressed.current=null;setMessage('');if(canvas.current){canvas.current.width=0;canvas.current.height=0;}}
 function reset(){clearImage();setA('');setB('');if(file.current)file.current.value='';}
 function discount(e){e.preventDefault();const price=Number(a),pct=Number(b);
  if(!a.trim()||!b.trim()||!Number.isFinite(price)||!Number.isFinite(pct)||price<0||pct<0||pct>100){setMessage('Enter a nonnegative price and a discount from 0 to 100%.');return;}
  setMessage('Final price '+(price*(1-pct/100)).toFixed(2)+' · You save '+(price*pct/100).toFixed(2));
 }
 function qr(e){e.preventDefault();const bytes=new TextEncoder().encode(a);
  if(!bytes.length||bytes.length>500){setMessage('Enter text up to 500 UTF-8 bytes.');return;}
  if(!window.GTKQR){setMessage('The QR library is still loading. Try again shortly.');return;}
  try{let q=new window.GTKQR(-1,1);q.addData(Array.from(bytes,v=>String.fromCharCode(v)).join(''));q.make();
   let c=canvas.current,n=q.getModuleCount(),scale=6;c.width=c.height=(n+8)*scale;let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';
   for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
   setMessage('QR code ready to download.');
  }catch{setMessage('Could not encode this text. Try a shorter value.');}
 }
 async function image(e){e.preventDefault();let f=file.current?.files[0],id=++generation.current;
  if(!f){setMessage('Choose an image first.');return;}
  if(f.size>30*1024*1024){setMessage('Choose an image smaller than 30 MB.');return;}
  let bitmap;
  setMessage('Processing image…');compressed.current=null;
  if(canvas.current){canvas.current.width=0;canvas.current.height=0;}
  try{
   let source=f;
   if(kind==='heic'){
    const decode=await loadHeicDecoder();
    source=await decode({blob:f,toType:'image/jpeg',quality:.92});
    if(Array.isArray(source))source=source[0];
   }
   if(id!==generation.current)return;
   bitmap=await createImageBitmap(source);if(id!==generation.current){bitmap.close();return;}
   if(bitmap.width*bitmap.height>24000000)throw Error('Image exceeds 24 megapixels.');
   let c=document.createElement('canvas');c.width=bitmap.width;c.height=bitmap.height;let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(bitmap,0,0);bitmap.close();bitmap=null;
   if(kind==='small'){let blob;for(let attempt=0;attempt<20;attempt++){
    blob=await new Promise(r=>c.toBlob(r,'image/jpeg',Math.max(.2,.92-attempt*.04)));
    if(!blob||blob.size<=100000)break;
    if(attempt>=8&&attempt%3===0){let tmp=document.createElement('canvas');tmp.width=c.width;tmp.height=c.height;tmp.getContext('2d').drawImage(c,0,0);c.width=Math.max(1,Math.floor(c.width*.8));c.height=Math.max(1,Math.floor(c.height*.8));ctx.drawImage(tmp,0,0,c.width,c.height);}
   }
   if(id!==generation.current)return;
   if(!blob||blob.size>100000){setMessage('Could not reach 100 KB. Try a smaller image.');return;}
   compressed.current=blob;setMessage('JPEG compressed to '+blob.size+' bytes. Ready to download.');
   }else{setMessage('Image ready. Download the JPEG below.');}
   if(id!==generation.current)return;
   const preview=canvas.current;preview.width=c.width;preview.height=c.height;preview.getContext('2d').drawImage(c,0,0);
  }catch(err){bitmap?.close();if(id===generation.current)setMessage(err.message==='Image exceeds 24 megapixels.'?err.message:kind==='heic'?'Could not decode this HEIC image. Check the file and try again.':'This browser could not decode the image. Try another image.');}
 }
 function download(blob){if(!blob)return;let url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='converted.jpg';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 function save(){if(kind==='small'){if(compressed.current)download(compressed.current);return;}canvas.current?.toBlob(blob=>{if(!blob)return;let url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=kind==='qr'?'qr-code.png':'converted.jpg';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},kind==='qr'?'image/png':'image/jpeg',.92);}
 const slug={discount:'discount-calculator',qr:'qr-code-generator',small:'compress-image-to-100kb',heic:'heic-to-jpg',webp:'webp-to-jpg'}[kind];
 const steps={discount:['Enter the first price.','Enter the discount percent.','Tap Calculate.','Read the final price and saving.'],qr:['Type your text or link.','Tap Generate QR code.','Check the code on screen.','Download the PNG file.'],small:['Choose your image.','Tap Convert image.','Wait for the result.','Download the small JPG file.'],heic:['Choose your HEIC photo.','Tap Convert image.','Wait for the JPG result.','Download the JPG file.'],webp:['Choose your WebP image.','Tap Convert image.','Check the preview.','Download the JPG file.']}[kind];
 const schema={'@context':'https://schema.org','@graph':[{'@type':'WebApplication','@id':'https://gettoolskaro.com/tools/'+slug+'/#tool',name:title,url:'https://gettoolskaro.com/tools/'+slug+'/',description:description,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',inLanguage:'en',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},publisher:{'@id':'https://gettoolskaro.com/#organization'},author:{'@id':'https://gettoolskaro.com/about/#khushi-muhammad'}},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://gettoolskaro.com/'},{'@type':'ListItem',position:2,name:'Tools',item:'https://gettoolskaro.com/tools/'},{'@type':'ListItem',position:3,name:title,item:'https://gettoolskaro.com/tools/'+slug+'/'}]},{'@type':'FAQPage',mainEntity:[{'@type':'Question',name:'Is '+title+' free?',acceptedAnswer:{'@type':'Answer',text:'Yes. This tool is free. No sign-up is needed.'}},{'@type':'Question',name:'Are my files uploaded?',acceptedAnswer:{'@type':'Answer',text:'No. This tool runs in your browser. Your files stay on your device.'}}]},{'@type':'HowTo',name:'How to use '+title,step:steps.map((t,i)=>({'@type':'HowToStep',position:i+1,text:t}))}]};
 const extra={discount:'Example: a Rs 2,000 shirt at 25% off costs Rs 1,500. You save Rs 500. Tip: check if tax or delivery is added after the discount, because the final bill can still be higher than the sale price.',qr:'Example: paste your shop link or Wi-Fi text, generate the code, then scan it with your phone camera before you print it. Tip: short links make a simpler code that scans faster from a distance.',small:'Example: many job and admission forms ask for a photo under 100KB. This tool lowers quality step by step until the JPG is at most 100,000 bytes, so the form accepts it. Tip: start with a clear, well-lit photo for the best result.',heic:'iPhones save photos as HEIC, but many websites and Windows apps only accept JPG. This tool converts the first HEIC image to a normal JPG you can upload anywhere. Tip: keep the original HEIC if you may edit the photo later.',webp:'WebP images are small on websites, but some forms and old apps reject them. Convert WebP to JPG when a site asks for a JPG photo. Tip: JPG has no transparency, so clear backgrounds become white.'}[kind];
 return <><Head><title>{title + ' Online Free | GetToolsKaro'}</title><meta name="description" content={description}/><meta name="robots" content="index, follow, max-image-preview:large"/><meta property="og:title" content={title + ' Online Free'}/><meta property="og:description" content={description}/><meta property="og:image" content="https://gettoolskaro.com/og-image.png"/><meta name="twitter:card" content="summary_large_image"/><link rel="canonical" href={'https://gettoolskaro.com/tools/'+slug+'/'}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></Head>
 {kind==='qr'&&<Script src="/vendor/gtk-qr.js" onReady={()=>setReady(true)}/>}
 <div className="wrap"><div className="crumbs"><a href="/">Home</a> › <a href="/tools/">Tools</a> › {title}</div><h1 className="page">{title}</h1><p className="lede">{description}</p>
 <form className="toolbox" onSubmit={kind==='discount'?discount:kind==='qr'?qr:image}>
 {kind==='discount'?<><label htmlFor="price">Original price</label><input id="price" type="number" step="any" value={a} onChange={e=>setA(e.target.value)}/><label htmlFor="percent">Discount (%)</label><input id="percent" type="number" step="any" value={b} onChange={e=>setB(e.target.value)}/></>:kind==='qr'?<><label htmlFor="qr-text">Text or URL</label><textarea id="qr-text" value={a} onChange={e=>{setA(e.target.value);setMessage('');if(canvas.current)canvas.current.width=0;}}/></>:<><label htmlFor="image-file">Choose an image</label><input id="image-file" ref={file} type="file" accept={kind==='heic'?'.heic,.heif,image/heic,image/heif':kind==='webp'?'image/webp': 'image/*'} onChange={clearImage}/></>}
 <button className="btn" type="submit" disabled={kind==='qr'&&!ready}>{kind==='discount'?'Calculate':kind==='qr'?'Generate QR code':'Convert image'}</button> <button type="button" className="btn ghost tk-reset" onClick={reset}>Reset</button>
 <p role="status">{message}</p>
 {kind!=='discount'&&<><canvas ref={canvas} width="0" height="0" style={{maxWidth:'100%',height:'auto'}}/>{message&&(message.includes('ready')||message.includes('compressed'))&&<button className="btn" type="button" onClick={save}>Download</button>}</>}
 </form>{kind==='heic'&&<p>HEIC files are decoded on your device. The first image is converted to JPEG without the original metadata.</p>}
 <section className="block"><h2>Quick answer</h2><p>{description} It is free. No sign-up is needed. It runs in your browser. Your files stay on your device.</p><h2>How to use {title}</h2><ol>{steps.map(t=><li key={t}>{t}</li>)}</ol><h2>Example and tips</h2><p>{extra}</p><h2>Common questions</h2><h3>Is this tool free?</h3><p>Yes. Use it as often as you like.</p><h3>Does it work on mobile?</h3><p>Yes. It works on phones and computers.</p><h3>Are my files private?</h3><p>Yes. Files are not uploaded to a server.</p><p>Related tools: <a href="/tools/compress-image-to-100kb/">Compress Image to 100KB</a> · <a href="/tools/heic-to-jpg/">HEIC to JPG</a> · <a href="/tools/webp-to-jpg/">WebP to JPG</a> · <a href="/tools/qr-code-generator/">QR Code Generator</a> · <a href="/tools/discount-calculator/">Discount Calculator</a></p><p>Written by <a href="/about/">Khushi Muhammad, Founder of GetToolsKaro</a>. Last updated 19 December 2026.</p></section></div></>;
}
