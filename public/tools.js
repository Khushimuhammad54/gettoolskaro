/* GetToolKaro tools — minified for PageSpeed 2026-12-18. Tool logic runs 100% in the browser. */
function $(e){return document.getElementById(e)}function show(e){e&&(e.classList.add("show"),e.style.display="block")}!function(){try{document.querySelectorAll("h2").forEach(function(e){"Related Tools"===e.textContent.trim()&&(e.style.textAlign="center")})}catch(e){}}(),function(){try{document.querySelectorAll(".toolbox input,.toolbox textarea").forEach(function(e){var t=(e.getAttribute("type")||"text").toLowerCase();e.readOnly||["hidden","file","checkbox","radio","color","range","submit","button"].indexOf(t)>-1||(e.value="")})}catch(e){}}();var TK_RESET_HOOKS={};if($("wc-input")){const e=$("wc-input"),t=()=>{const t=e.value,n=t.match(/\S+/g)||[],a=t.length,o=t.replace(/\s/g,"").length,i=(t.match(/[.!?]+(\s|$)/g)||[]).length,r=t.split(/\n\s*\n/).filter(e=>e.trim()).length;$("wc-words").textContent=n.length,$("wc-chars").textContent=a,$("wc-nospace").textContent=o,$("wc-sents").textContent=t.trim()?i:0,$("wc-paras").textContent=t.trim()?r:0,$("wc-read").textContent=Math.max(0,Math.round(n.length/200*60))+" sec";const s={};n.forEach(e=>{const t=e.toLowerCase().replace(/[^a-z0-9']/g,"");t.length>2&&(s[t]=(s[t]||0)+1)});const l=Object.entries(s).sort((e,t)=>t[1]-e[1]).slice(0,5);$("wc-density").innerHTML=n.length&&l.length?"<b>Top keywords:</b> "+l.map(([e,t])=>e+" — "+t+"× ("+(t/n.length*100).toFixed(1)+"%)").join(" · "):""};e.addEventListener("input",t),t(),$("wc-clear").onclick=()=>{e.value="",t()}}if($("cc-input")){const e=$("cc-input"),t=t=>{e.value=t};$("cc-upper").onclick=()=>t(e.value.toUpperCase()),$("cc-lower").onclick=()=>t(e.value.toLowerCase()),$("cc-title").onclick=()=>t(e.value.toLowerCase().replace(/\b\w/g,e=>e.toUpperCase())),$("cc-sentence").onclick=()=>t(e.value.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,e=>e.toUpperCase())),$("cc-spaces").onclick=()=>t(e.value.replace(/\s+/g," ").trim()),$("cc-copy").onclick=()=>{e.select(),navigator.clipboard&&navigator.clipboard.writeText(e.value)}}if($("age-btn")&&($("age-btn").onclick=()=>{const e=$("age-dob").value;if(!e)return;const t=new Date(e+"T00:00:00"),n=new Date;if(t>n)return $("age-out").innerHTML="Please pick a date in the past.",void show($("age-out"));let a=n.getFullYear()-t.getFullYear(),o=n.getMonth()-t.getMonth(),i=n.getDate()-t.getDate();i<0&&(o--,i+=new Date(n.getFullYear(),n.getMonth(),0).getDate()),o<0&&(a--,o+=12);const r=Math.floor((n-t)/864e5);$("age-out").innerHTML="<b>Your age:</b> "+a+" years, "+o+" months, "+i+" days<br><b>Total days lived:</b> "+r.toLocaleString()+"<br><b>Total weeks:</b> "+Math.floor(r/7).toLocaleString(),show($("age-out"))}),$("bmi-btn")&&($("bmi-btn").onclick=()=>{const e=parseFloat($("bmi-w").value),t=parseFloat($("bmi-h").value)/100;if(!e||!t)return;const n=e/(t*t);let a=n<18.5?"Underweight":n<25?"Normal (healthy)":n<30?"Overweight":"Obese";$("bmi-out").innerHTML="<b>Your BMI:</b> "+n.toFixed(1)+" — <b>"+a+"</b><br>Healthy weight range for your height: "+(18.5*t*t).toFixed(1)+" kg – "+(24.9*t*t).toFixed(1)+" kg",show($("bmi-out"))}),$("pct-btn")&&($("pct-btn").onclick=()=>{const e=$("pct-mode").value,t=parseFloat($("pct-a").value),n=parseFloat($("pct-b").value);if(isNaN(t)||isNaN(n))return;let a="";if("of"===e&&(a=t+"% of "+n+" = <b>"+(t/100*n).toLocaleString()+"</b>"),"iswhat"===e&&(a=t+" is <b>"+(t/n*100).toFixed(2)+"%</b> of "+n),"change"===e){const e=(n-t)/t*100;a="Change from "+t+" to "+n+" = <b>"+(e>=0?"+":"")+e.toFixed(2)+"%</b>"}$("pct-out").innerHTML=a,show($("pct-out"))}),$("emi-btn")&&($("emi-btn").onclick=()=>{const e=parseFloat($("emi-p").value),t=parseFloat($("emi-r").value),n=parseInt($("emi-n").value);if(!e||isNaN(t)||!n)return;const a=t/1200,o=0===a?e/n:e*a*Math.pow(1+a,n)/(Math.pow(1+a,n)-1),i=o*n;$("emi-out").innerHTML="<b>Monthly EMI:</b> "+o.toFixed(2)+"<br><b>Total payment:</b> "+i.toFixed(2)+"<br><b>Total interest:</b> "+(i-e).toFixed(2),show($("emi-out"))}),$("uc-btn")){const e={length:{base:"m",items:{Millimetres:.001,Centimetres:.01,Metres:1,Kilometres:1e3,Inches:.0254,Feet:.3048,Yards:.9144,Miles:1609.344}},weight:{base:"kg",items:{Grams:.001,Kilograms:1,Tonnes:1e3,Ounces:.0283495,Pounds:.453592,Stones:6.35029}},area:{base:"m2",items:{"Sq. Metres":1,"Sq. Feet":.092903,"Sq. Yards":.836127,Acres:4046.86,Hectares:1e4,"Sq. Kilometres":1e6}}},t=$("uc-cat"),n=$("uc-from"),a=$("uc-to"),o=()=>{const o=Object.keys(e[t.value].items);n.innerHTML=o.map(e=>"<option>"+e+"</option>").join(""),a.innerHTML=o.map(e=>"<option>"+e+"</option>").join(""),a.selectedIndex=o.length>1?1:0,$("uc-temp-row").style.display="temp"===t.value?"block":"none",$("uc-main-row").style.display="temp"===t.value?"none":"block"};t.onchange=o,o(),$("uc-btn").onclick=()=>{const o=parseFloat($("uc-val").value);if(isNaN(o))return;let i;if("temp"===t.value){const e=$("uc-tfrom").value,t=$("uc-tto").value;let n="Celsius"===e?o:"Fahrenheit"===e?5*(o-32)/9:o-273.15;i="Celsius"===t?n:"Fahrenheit"===t?9*n/5+32:n+273.15,$("uc-out").innerHTML=o+" ° "+e+" = <b>"+i.toFixed(2)+" "+t+"</b>"}else{const r=e[t.value].items;i=o*r[n.value]/r[a.value],$("uc-out").innerHTML=o+" "+n.value+" = <b>"+i.toLocaleString(void 0,{maximumFractionDigits:6})+" "+a.value+"</b>"}show($("uc-out"))}}if($("days-btn")&&($("days-btn").onclick=()=>{const e=$("days-a").value,t=$("days-b").value;if(!e||!t)return;const n=new Date(e+"T00:00:00"),a=new Date(t+"T00:00:00"),o=Math.round((a-n)/864e5),i=Math.abs(o);$("days-out").innerHTML="<b>"+i.toLocaleString()+" days</b> "+(o<0?"(first date is later) ":"")+"<br>= "+(i/7).toFixed(1)+" weeks · ≈ "+(i/30.44).toFixed(1)+" months · ≈ "+(i/365.25).toFixed(2)+" years",show($("days-out"))}),$("pw-btn")){const e=()=>{const e=parseInt($("pw-len").value)||16;let t="";if($("pw-lower").checked&&(t+="abcdefghijklmnopqrstuvwxyz"),$("pw-upper").checked&&(t+="ABCDEFGHIJKLMNOPQRSTUVWXYZ"),$("pw-num").checked&&(t+="0123456789"),$("pw-sym").checked&&(t+="!@#$%^&*()-_=+[]{}<>?"),!t)return $("pw-out").innerHTML="Tick at least one character type.",void show($("pw-out"));const n=new Uint32Array(e);crypto.getRandomValues(n);const a=[...n].map(e=>t[e%t.length]).join("");$("pw-out").innerHTML='<b style="word-break:break-all">'+a+"</b>",show($("pw-out")),$("pw-copy").style.display="inline-block",$("pw-copy").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(a)};$("pw-btn").onclick=e,e()}const tkImgCache=new WeakMap;function tkNativeImg(e){return new Promise((t,n)=>{const a=URL.createObjectURL(e),o=new Image,i=setTimeout(()=>{URL.revokeObjectURL(a),n(new Error("timeout"))},2e4);o.onload=()=>{clearTimeout(i),t([o,a])},o.onerror=()=>{clearTimeout(i),URL.revokeObjectURL(a),n(new Error("decode"))},o.src=a})}function tkLoadHeicLib(){return new Promise((e,t)=>{if(window.heic2any)return e();const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js",n.onload=()=>window.heic2any?e():t(new Error("heic lib")),n.onerror=t,document.body.appendChild(n)})}function tkSniffType(e){return e.slice(0,16).arrayBuffer().then(function(t){var n=new Uint8Array(t);return 255===n[0]&&216===n[1]&&255===n[2]?"image/jpeg":137===n[0]&&80===n[1]&&78===n[2]&&71===n[3]?"image/png":71===n[0]&&73===n[1]&&70===n[2]?"image/gif":66===n[0]&&77===n[1]?"image/bmp":82===n[0]&&73===n[1]&&70===n[2]&&70===n[3]&&87===n[8]&&69===n[9]&&66===n[10]&&80===n[11]?"image/webp":e.type||""}).catch(function(){return e.type||""})}function tkDataUrlImg(e){return new Promise(function(t,n){var a=new FileReader;a.onload=function(){var e=new Image;e.onload=function(){t([e,a.result])},e.onerror=n,e.src=a.result},a.onerror=n,a.readAsDataURL(e)})}function loadImg(e,t,n){const a=()=>{n&&n(new Error("This image could not be read."))};if(!e)return void a();const o=tkImgCache.get(e);o?t(o[0],o[1]):(async()=>{let n=e;try{const t=await tkSniffType(e);t&&t!==e.type&&(n=new Blob([e],{type:t}))}catch(e){}try{const a=await tkNativeImg(n);return tkImgCache.set(e,a),void t(a[0],a[1])}catch(e){}try{const a=await tkDataUrlImg(n);return tkImgCache.set(e,a),void t(a[0],a[1])}catch(e){}try{if(window.createImageBitmap){const a=await createImageBitmap(n),o=document.createElement("canvas");o.width=a.width,o.height=a.height,o.getContext("2d").drawImage(a,0,0);const i=o.toDataURL("image/png"),r=new Image;return await new Promise((e,t)=>{r.onload=e,r.onerror=t,r.src=i}),tkImgCache.set(e,[r,i]),void t(r,i)}}catch(e){}try{await tkLoadHeicLib();const n=await window.heic2any({blob:e,toType:"image/jpeg",quality:.92}),a=Array.isArray(n)?n[0]:n,o=await tkNativeImg(a);return tkImgCache.set(e,o),void t(o[0],o[1])}catch(e){}a()})()}function tkPreview(e,t){t&&loadImg(e,e=>{t.src=e.src,t.style.display="block"},()=>{t.style.display="none"})}const TK_IMG_ERR="Sorry, this image could not be read. JPG, PNG, WebP, HEIC, GIF and BMP are all supported — please check the file is a real image and try again.";function dl(e,t){const n=document.createElement("a");n.download=t,n.href=e.toDataURL($("dl-type")?$("dl-type").value:"image/jpeg",.92),n.click()}function fmtSize(e){return e>1048576?(e/1048576).toFixed(2)+" MB":(e/1024).toFixed(1)+" KB"}if($("ic-file")){let e=null;$("ic-file").onchange=t=>{const n=t.target.files[0];n&&(e=n,tkPreview(n,$("ic-prev")),$("ic-info").textContent="Original: "+n.name+" · "+fmtSize(n.size),$("ic-btn").click())},$("ic-btn").onclick=()=>{if(!e)return $("ic-out").innerHTML="Please choose an image first.",void show($("ic-out"));$("ic-out").innerHTML="⏳ Compressing…",show($("ic-out")),loadImg(e,t=>{const n=parseFloat($("ic-q").value),a=document.createElement("canvas");a.width=t.naturalWidth,a.height=t.naturalHeight,a.getContext("2d").drawImage(t,0,0),a.toBlob(t=>{$("ic-out").innerHTML="<b>Compressed size:</b> "+fmtSize(t.size)+" (saved "+(100-t.size/e.size*100).toFixed(0)+"%)",show($("ic-out"));const n=document.createElement("a");n.download="compressed-"+e.name.replace(/\.[^.]+$/,"")+".jpg",n.href=URL.createObjectURL(t),n.textContent="⬇ Download compressed image",n.className="btn alt",n.style.display="inline-block",n.style.marginTop="10px",$("ic-out").appendChild(document.createElement("br")),$("ic-out").appendChild(n)},"image/jpeg",n)},()=>{$("ic-out").innerHTML=TK_IMG_ERR,show($("ic-out"))})}}if($("ir-file")){let e=null;$("ir-file").onchange=t=>{const n=t.target.files[0];n&&(e=n,loadImg(n,e=>{$("ir-w").value=e.naturalWidth,$("ir-h").value=e.naturalHeight,$("ir-info").textContent="Original: "+e.naturalWidth+" × "+e.naturalHeight+" px · "+fmtSize(n.size)},()=>{$("ir-info").textContent=TK_IMG_ERR}))},$("ir-btn").onclick=()=>{if(!e)return $("ir-out").innerHTML="Please choose an image first.",void show($("ir-out"));$("ir-out").innerHTML="⏳ Resizing…",show($("ir-out")),loadImg(e,e=>{const t=parseInt($("ir-w").value),n=parseInt($("ir-h").value),a=document.createElement("canvas");a.width=t,a.height=n,a.getContext("2d").drawImage(e,0,0,t,n),$("ir-out").innerHTML="<b>Resized to "+t+" × "+n+" px.</b> ",show($("ir-out"));const o=document.createElement("a");o.download="resized-image.png",o.href=a.toDataURL("image/png"),o.textContent="⬇ Download resized image",o.className="btn alt",o.style.display="inline-block",o.style.marginTop="10px",$("ir-out").appendChild(o)},()=>{$("ir-out").innerHTML=TK_IMG_ERR,show($("ir-out"))})}}if($("iv-file")){let e=null;const t=()=>{if(!e)return $("iv-out").innerHTML="Please choose an image first.",void show($("iv-out"));$("iv-out").innerHTML="⏳ Converting…",show($("iv-out"));const t=$("iv-type").value,n=t.split("/")[1].replace("jpeg","jpg");loadImg(e,a=>{try{const o=document.createElement("canvas");o.width=a.naturalWidth,o.height=a.naturalHeight;const i=o.getContext("2d");"image/jpeg"===t&&(i.fillStyle="#ffffff",i.fillRect(0,0,o.width,o.height)),i.drawImage(a,0,0),o.toBlob(t=>{if(!t)return $("iv-out").innerHTML=TK_IMG_ERR,void show($("iv-out"));$("iv-out").innerHTML="<b>✅ Converted to "+n.toUpperCase()+".</b> "+a.naturalWidth+" × "+a.naturalHeight+" px · "+fmtSize(t.size)+"<br>",show($("iv-out"));const o=document.createElement("img");o.src=URL.createObjectURL(t),o.alt="Converted image preview",o.style.cssText="max-width:100%;max-height:320px;border-radius:8px;margin-top:10px;display:block",$("iv-out").appendChild(o);const i=document.createElement("a");i.download=(e.name.replace(/\.[^.]+$/,"")||"converted-image")+"."+n,i.href=URL.createObjectURL(t),i.textContent="⬇ Download "+n.toUpperCase()+" image",i.className="btn alt",i.style.display="inline-block",i.style.marginTop="10px",i.style.fontSize="1.05rem",$("iv-out").appendChild(i)},t,.92)}catch(e){$("iv-out").innerHTML=TK_IMG_ERR,show($("iv-out"))}},()=>{$("iv-out").innerHTML=TK_IMG_ERR,show($("iv-out"))})};$("iv-file").onchange=n=>{e=n.target.files[0]||null,e&&($("iv-info").textContent="Selected: "+e.name+" · "+fmtSize(e.size),t())},$("iv-type")&&($("iv-type").onchange=()=>{e&&t()}),$("iv-btn").onclick=t}function crc32(e){let t=crc32.t;if(!t){t=crc32.t=[];for(let e=0;e<256;e++){let n=e;for(let e=0;e<8;e++)n=1&n?3988292384^n>>>1:n>>>1;t[e]=n>>>0}}let n=4294967295;for(let a=0;a<e.length;a++)n=t[255&(n^e[a])]^n>>>8;return(4294967295^n)>>>0}function zipStore(e){const t=new TextEncoder,n=[],a=[];let o=0;const i=e=>new Uint8Array([255&e,e>>8&255]),r=e=>new Uint8Array([255&e,e>>8&255,e>>16&255,e>>24&255]),s=e=>{n.push(e),o+=e.length};for(const n of e){const e=t.encode(n.name),l=crc32(n.data),c=o;s(r(67324752)),s(i(20)),s(i(0)),s(i(0)),s(i(0)),s(i(0)),s(r(l)),s(r(n.data.length)),s(r(n.data.length)),s(i(e.length)),s(i(0)),s(e),s(n.data),a.push({name:e,crc:l,size:n.data.length,localOff:c})}const l=o;for(const e of a)s(r(33639248)),s(i(20)),s(i(20)),s(i(0)),s(i(0)),s(i(0)),s(i(0)),s(r(e.crc)),s(r(e.size)),s(r(e.size)),s(i(e.name.length)),s(i(0)),s(i(0)),s(i(0)),s(i(0)),s(r(0)),s(r(e.localOff)),s(e.name);const c=o-l;s(r(101010256)),s(i(0)),s(i(0)),s(i(a.length)),s(i(a.length)),s(r(c)),s(r(l)),s(i(0));const d=n.reduce((e,t)=>e+t.length,0),u=new Uint8Array(d);let p=0;for(const e of n)u.set(e,p),p+=e.length;return u}function xmlEsc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function makeDocx(e){const t=new TextEncoder,n='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+e.split(/\n/).map(e=>'<w:p><w:r><w:t xml:space="preserve">'+xmlEsc(e)+"</w:t></w:r></w:p>").join("")+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:bottom="1440" w:left="1440" w:right="1440"/></w:sectPr></w:body></w:document>',a=zipStore([{name:"[Content_Types].xml",data:t.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')},{name:"_rels/.rels",data:t.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')},{name:"word/document.xml",data:t.encode(n)}]);return new Blob([a],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"})}function latin1Bytes(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=255&e.charCodeAt(n);return t}function pdfAssemble(e){const t=[];let n=0;const a=e=>{t.push(e),n+=e.length},o=[0];a(latin1Bytes("%PDF-1.4\n")),e.forEach((e,t)=>{o.push(n),a(latin1Bytes(t+1+" 0 obj\n")),"string"==typeof e?a(latin1Bytes(e)):(a(latin1Bytes(e.streamHead+"\nstream\n")),a(e.streamBytes),a(latin1Bytes("\nendstream"))),a(latin1Bytes("\nendobj\n"))});const i=n;let r="xref\n0 "+(e.length+1)+"\n0000000000 65535 f \n";for(let t=1;t<=e.length;t++)r+=String(o[t]).padStart(10,"0")+" 00000 n \n";a(latin1Bytes(r+"trailer\n<< /Size "+(e.length+1)+" /Root 1 0 R >>\nstartxref\n"+i+"\n%%EOF"));const s=new Uint8Array(n);let l=0;for(const e of t)s.set(e,l),l+=e.length;return s}function pdfEscape(e){return e.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}function makeTextPdf(e){const t=e.replace(/[^\x09\x0A\x20-\x7E\xA0-\xFF]/g,"?"),n=[];t.split("\n").forEach(e=>{let t=e;for(;t.length>92;){let e=t.lastIndexOf(" ",92);e<20&&(e=92),n.push(t.slice(0,e)),t=t.slice(e).replace(/^ /,"")}n.push(t)});const a=[];for(let e=0;e<n.length;e+=48)a.push(n.slice(e,e+48));a.length||a.push([""]);const o=["<< /Type /Catalog /Pages 2 0 R >>"],i=a.map((e,t)=>3+2*t);return o.push("<< /Type /Pages /Kids ["+i.map(e=>e+" 0 R").join(" ")+"] /Count "+a.length+" >>"),a.forEach((e,t)=>{const n=4+2*t;o.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents "+n+" 0 R >>");let a="BT /F1 11 Tf 56 744 Td 15 TL\n";e.forEach((t,n)=>{a+="("+pdfEscape(t)+") Tj"+(n<e.length-1?" T*\n":"\n")}),a+="ET",o.push({streamHead:"<< /Length "+a.length+" >>",streamBytes:latin1Bytes(a)})}),new Blob([pdfAssemble(o)],{type:"application/pdf"})}function makeImagesPdf(e){const t=["<< /Type /Catalog /Pages 2 0 R >>"],n=e.map((e,t)=>3+3*t);return t.push("<< /Type /Pages /Kids ["+n.map(e=>e+" 0 R").join(" ")+"] /Count "+e.length+" >>"),e.forEach((e,n)=>{const a=3+3*n,o=a+1,i=a+2,r=Math.min(560/e.w,740/e.h,1),s=Math.round(e.w*r),l=Math.round(e.h*r),c=Math.round((612-s)/2),d=Math.round((792-l)/2);t.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im"+n+" "+i+" 0 R >> >> /Contents "+o+" 0 R >>");const u="q "+s+" 0 0 "+l+" "+c+" "+d+" cm /Im"+n+" Do Q";t.push({streamHead:"<< /Length "+u.length+" >>",streamBytes:latin1Bytes(u)}),t.push({streamHead:"<< /Type /XObject /Subtype /Image /Width "+e.w+" /Height "+e.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+e.bytes.length+" >>",streamBytes:e.bytes})}),new Blob([pdfAssemble(t)],{type:"application/pdf"})}async function pdfInflate(e){let t=e.length;for(;t>0&&(10===e[t-1]||13===e[t-1]||32===e[t-1]);)t--;const n=[e.slice(0,t),e];for(const e of n)try{const t=new DecompressionStream("deflate"),n=await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer();return new TextDecoder("latin1").decode(new Uint8Array(n))}catch(e){}throw new Error("inflate failed")}function pdfDecodeString(e){let t="";for(let n=0;n<e.length;n++){const a=e[n];if("\\"===a&&n+1<e.length){const a=e[++n];if("n"===a)t+="\n";else if("r"===a)t+="\r";else if("t"===a)t+="\t";else if("("===a||")"===a||"\\"===a)t+=a;else if(a>="0"&&a<="7"){let o=a;for(;n+1<e.length&&e[n+1]>="0"&&e[n+1]<="7"&&o.length<3;)o+=e[++n];t+=String.fromCharCode(parseInt(o,8))}else"\n"===a||("\r"===a?"\n"===e[n+1]&&n++:t+=a)}else t+=a}return t}function pdfHexText(e){const t=e.replace(/\s/g,""),n=[];for(let e=0;e+1<t.length;e+=2)n.push(parseInt(t.substr(e,2),16));if(n.length>=2&&254===n[0]&&255===n[1]){let e="";for(let t=2;t+1<n.length;t+=2)e+=String.fromCharCode(n[t]<<8|n[t+1]);return e}return n.map(e=>String.fromCharCode(e)).join("")}function pdfContentText(e){let t="";const n=/\((?:\\.|[^\\)])*\)|<([0-9A-Fa-f\s]+)>|\b(BT|ET|Td|TD)\b|T\*/g;let a,o=!1;const i=[];for(;a=n.exec(e);){const r=a[0];if("BT"===r){o=!0;continue}if("ET"===r){o=!1,t+="\n";continue}if(!o)continue;if("T*"===r||"Td"===r||"TD"===r){t+="\n";continue}"("===r[0]?i.push(pdfDecodeString(r.slice(1,-1))):"<"===r[0]&&i.push(pdfHexText(a[1]));const s=e.slice(n.lastIndex,n.lastIndex+6);/^\s*(Tj|TJ|'|")/.test(s)&&i.length&&(t+=i.join(" "),i.length=0)}return i.length&&(t+=i.join(" ")),t}async function pdfExtractText(e){const t=new Uint8Array(e),n=new TextDecoder("latin1").decode(t),a=[],o=/stream\r?\n/g;let i;for(;i=o.exec(n);){const e=i.index+i[0].length,r=n.indexOf("endstream",e);if(r<0)break;const s=t.slice(e,r);o.lastIndex=r+9;let l=null;try{l=await pdfInflate(s)}catch(e){l=new TextDecoder("latin1").decode(s)}l&&(l.includes("Tj")||l.includes("TJ"))&&a.push(pdfContentText(l))}return a.join("\n").replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}function saveBlob(e,t){const n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3)}if($("pw2-file")&&($("pw2-btn").onclick=async()=>{const e=$("pw2-file").files[0];if(!e)return $("pw2-out").innerHTML="Please choose a PDF file first.",void show($("pw2-out"));$("pw2-out").innerHTML="Reading your PDF…",show($("pw2-out"));try{const t=await pdfExtractText(await e.arrayBuffer());if(!t||t.length<3)return void($("pw2-out").innerHTML="<b>No selectable text found.</b> This PDF may be scanned images rather than text — scanned PDFs need OCR, which this free tool does not do.");saveBlob(makeDocx(t),e.name.replace(/\.pdf$/i,"")+".docx"),$("pw2-out").innerHTML="<b>Done!</b> Extracted "+t.split(/\s+/).length.toLocaleString()+" words into a Word file (.docx). Formatting is simplified to plain paragraphs."}catch(e){$("pw2-out").innerHTML="Sorry — this PDF could not be read. It may be encrypted or use an unusual structure."}}),$("i2p-file")&&($("i2p-btn").onclick=async()=>{const e=[...$("i2p-file").files];if(!e.length)return $("i2p-out").innerHTML="Please choose at least one image.",void show($("i2p-out"));$("i2p-out").innerHTML="Building your PDF…",show($("i2p-out"));try{const t=[];for(const n of e){const e=await new Promise((e,t)=>loadImg(n,e,t)),a=document.createElement("canvas");a.width=e.naturalWidth,a.height=e.naturalHeight;const o=a.getContext("2d");o.fillStyle="#ffffff",o.fillRect(0,0,a.width,a.height),o.drawImage(e,0,0);const i=await new Promise(e=>a.toBlob(e,"image/jpeg",.92));t.push({bytes:new Uint8Array(await i.arrayBuffer()),w:a.width,h:a.height})}saveBlob(makeImagesPdf(t),"images.pdf"),$("i2p-out").innerHTML="<b>Done!</b> "+t.length+" image(s) combined into one PDF — one page per image."}catch(e){$("i2p-out").innerHTML=TK_IMG_ERR,show($("i2p-out"))}}),$("t2p-btn")&&($("t2p-btn").onclick=()=>{const e=$("t2p-input").value;if(!e.trim())return $("t2p-out").innerHTML="Please type or paste some text first.",void show($("t2p-out"));saveBlob(makeTextPdf(e),"document.pdf"),$("t2p-out").innerHTML="<b>Done!</b> Your text was saved as a PDF file.",show($("t2p-out"))}),$("wx-btn")){const e={temperature:null,wind:{"Kilometres per hour":1,"Miles per hour":1.609344,"Metres per second":3.6,Knots:1.852,"Feet per second":1.09728},pressure:{"Hectopascals (hPa)":1,"Inches of mercury (inHg)":33.8639,"Millimetres of mercury (mmHg)":1.33322,"Atmospheres (atm)":1013.25,"Pounds per sq inch (psi)":68.9476},rain:{Millimetres:1,Centimetres:10,Inches:25.4}},t=$("wx-cat"),n=$("wx-from"),a=$("wx-to"),o=()=>{let o;o="temperature"===t.value?["Celsius","Fahrenheit","Kelvin"]:Object.keys(e[t.value]),n.innerHTML=o.map(e=>"<option>"+e+"</option>").join(""),a.innerHTML=o.map(e=>"<option>"+e+"</option>").join(""),a.selectedIndex=o.length>1?1:0};t.onchange=o,o(),$("wx-btn").onclick=()=>{const o=parseFloat($("wx-val").value);if(isNaN(o))return;let i,r="";if("temperature"===t.value){let e="Celsius"===n.value?o:"Fahrenheit"===n.value?5*(o-32)/9:o-273.15;i="Celsius"===a.value?e:"Fahrenheit"===a.value?9*e/5+32:e+273.15,r=" That is "+(e<=-40?"extremely cold":e<0?"freezing":e<10?"cold":e<18?"cool":e<25?"mild and pleasant":e<32?"warm":e<38?"hot":"very hot")+".",$("wx-out").innerHTML=o+"° "+n.value+" = <b>"+i.toFixed(2)+"° "+a.value+"</b>."+r}else{const r=e[t.value];i=o*r[n.value]/r[a.value],$("wx-out").innerHTML=o+" "+n.value+" = <b>"+i.toLocaleString(void 0,{maximumFractionDigits:4})+" "+a.value+"</b>"}show($("wx-out"))}}function audioBufferToWav(e){const t=Math.min(2,e.numberOfChannels),n=e.sampleRate,a=e.length,o=2*t,i=a*o,r=new ArrayBuffer(44+i),s=new DataView(r),l=(e,t)=>{for(let n=0;n<t.length;n++)s.setUint8(e+n,t.charCodeAt(n))};l(0,"RIFF"),s.setUint32(4,36+i,!0),l(8,"WAVE"),l(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,t,!0),s.setUint32(24,n,!0),s.setUint32(28,n*o,!0),s.setUint16(32,o,!0),s.setUint16(34,16,!0),l(36,"data"),s.setUint32(40,i,!0);const c=[];for(let n=0;n<t;n++)c.push(e.getChannelData(n));let d=44;for(let e=0;e<a;e++)for(let n=0;n<t;n++){let t=Math.max(-1,Math.min(1,c[n][e]));s.setInt16(d,t<0?32768*t:32767*t,!0),d+=2}return new Blob([r],{type:"audio/wav"})}if($("idl-btn")&&($("idl-btn").onclick=async()=>{const e=$("idl-url").value.trim();if(!e)return $("idl-out").innerHTML="Paste an image link first.",void show($("idl-out"));$("idl-out").innerHTML="Fetching the image…",show($("idl-out"));try{const t=await fetch(e,{mode:"cors"});if(!t.ok)throw new Error("bad");const n=await t.blob();let a="image";try{a=(new URL(e).pathname.split("/").pop()||"image").split("?")[0]||"image"}catch(e){}/\.(jpe?g|png|webp|gif|bmp|svg)$/i.test(a)||(a+=".jpg"),saveBlob(n,a),$("idl-out").innerHTML="<b>Downloaded!</b> "+a+" ("+fmtSize(n.size)+") saved to your device."}catch(t){$("idl-out").innerHTML='This image host blocks direct downloading from web pages (a browser security rule called CORS). <a href="'+e+'" target="_blank" rel="noopener"><b>Open the image in a new tab</b></a>, then long-press or right-click it and choose “Save image”.'}}),$("vae-btn")&&($("vae-btn").onclick=async()=>{const e=$("vae-file").files[0];if(!e)return $("vae-out").innerHTML="Choose a video file first.",void show($("vae-out"));$("vae-out").innerHTML="Extracting the audio — this can take a few seconds for long videos…",show($("vae-out"));try{const t=new(window.AudioContext||window.webkitAudioContext),n=await t.decodeAudioData(await e.arrayBuffer());saveBlob(audioBufferToWav(n),e.name.replace(/\.[^.]+$/,"")+".wav"),$("vae-out").innerHTML="<b>Done!</b> The full audio track was extracted as a WAV file ("+Math.round(n.duration)+" seconds, original quality). Note: browsers cannot encode MP3 directly, so the audio is delivered as WAV — the same uncompressed quality MP3s are made from."}catch(e){$("vae-out").innerHTML="Sorry — this video’s audio could not be decoded in the browser. MP4 files with standard AAC audio work best."}}),$("vt-file")){let e=null;$("vt-file").onchange=t=>{const n=t.target.files[0];n&&(e&&URL.revokeObjectURL(e),e=URL.createObjectURL(n),$("vt-video").src=e,$("vt-info").textContent="Loaded: "+n.name)},$("vt-btn").onclick=()=>{const t=$("vt-video");if(!e||!t.videoWidth)return $("vt-out").innerHTML="Choose a video first and let it load.",void show($("vt-out"));const n=parseFloat($("vt-time").value),a=()=>{const e=document.createElement("canvas");e.width=t.videoWidth,e.height=t.videoHeight,e.getContext("2d").drawImage(t,0,0),e.toBlob(t=>{saveBlob(t,"video-frame.jpg"),$("vt-out").innerHTML="<b>Saved!</b> Frame captured as a JPG image ("+e.width+" × "+e.height+").",show($("vt-out"))},"image/jpeg",.92)};!isNaN(n)&&n>=0?(t.currentTime=Math.min(n,t.duration||n),t.onseeked=()=>{t.onseeked=null,a()}):a()}}if($("sc-btn")&&($("sc-btn").onclick=()=>{let e,t=$("sc-url").value.trim();if(!t)return $("sc-out").innerHTML="Paste a website link first.",void show($("sc-out"));/^https?:\/\//i.test(t)||(t="https://"+t);try{e=new URL(t)}catch(e){return $("sc-out").innerHTML="That does not look like a valid link. Check it and try again.",void show($("sc-out"))}const n=e.hostname.toLowerCase(),a=[];let o=0;const i=(e,t)=>{o+=e,a.push({pts:e,msg:t})};"https:"!==e.protocol&&i(25,"No HTTPS — the connection is not encrypted, so anything you type can be read by others."),/^\d+\.\d+\.\d+\.\d+$/.test(n)&&i(30,"The address is a raw IP number instead of a domain name — real companies do not do this."),t.includes("@")&&i(20,'The link contains an "@" — a classic trick to hide the real destination.'),n.includes("xn--")&&i(20,"The domain uses punycode (xn--) — often used to imitate famous brand names with look-alike letters.");[".xyz",".top",".click",".buzz",".work",".live",".icu",".sbs",".rest",".gq",".tk",".ml",".cf",".monster",".best",".loan",".win",".party",".science",".trade",".webcam",".zip",".mov"].some(e=>n.endsWith(e))&&i(15,'The ending "'+n.split(".").pop()+'" is very cheap and is heavily used by scam sites. (Some honest sites use it too — it is one warning sign, not proof.)');const r=["paypal","apple","google","facebook","instagram","amazon","netflix","microsoft","whatsapp","binance","easypaisa","jazzcash","hbl","meezan","ubl","mcb","daraz","snapchat","tiktok"].find(e=>n.replace(/[^a-z]/g,"").includes(e));r&&!["paypal.com","apple.com","google.com","facebook.com","instagram.com","amazon.com","netflix.com","microsoft.com","whatsapp.com","binance.com","easypaisa.com.pk","jazzcash.com.pk","hbl.com","meezanbank.com","ubl.com.pk","mcb.com.pk","daraz.pk","snapchat.com","tiktok.com"].some(e=>n===e||n.endsWith("."+e))&&i(30,'The name "'+r+'" appears in this address, but this is NOT the official '+r+" website — a major impersonation warning.");const s=(n.match(/-/g)||[]).length;s>=3&&i(10,"The domain has "+s+" hyphens — official brands keep their names short and clean.");(n.match(/\d/g)||[]).length>=4&&i(10,"The domain contains many numbers — typical of throwaway scam domains.");n.split(".").length-2>=2&&i(15,"Many subdomains are stacked in front of the real domain — a common disguise trick.");["bit.ly","tinyurl.com","t.co","goo.gl","rb.gy","shorturl.at","is.gd","cutt.ly","rebrand.ly"].includes(n)&&i(10,"This is a shortened link — it hides where you will really land. Be extra careful.");const l=t.toLowerCase();let c=0;["login","verify","secure","account","update","free","bonus","prize","claim","wallet","airdrop","gift","winner","suspended","unlock"].forEach(e=>{l.includes(e)&&c++}),c>=2&&i(15,"The link leans on pressure words ("+c+" found: login / verify / free / prize style) — scammers rush you so you do not think."),t.length>90&&i(10,"The link is unusually long — long, messy links are a common hiding technique."),o=Math.min(100,o);const d=o>=50?'<span style="color:#dc2626">HIGH RISK — do not enter passwords, codes or payment details on this site.</span>':o>=20?'<span style="color:#d97706">BE CAREFUL — this link has warning signs. Verify it through the company’s official app or website before trusting it.</span>':'<span style="color:#16a34a">FEW WARNING SIGNS — nothing obviously wrong was found in the link itself. Stay alert anyway: even a clean-looking link can lead to a fake page.</span>';$("sc-out").innerHTML="<b>Risk score: "+o+" / 100</b><br>"+d+(a.length?"<br><br><b>What was found:</b><br>"+a.map(e=>"⚠️ "+e.msg).join("<br>"):"<br>No red flags were detected in the link structure.")+'<br><br><span style="color:var(--mut)">This is an instant red-flag check of the link itself, not a guarantee. Scammers copy real sites perfectly — when money or passwords are involved, always reach the company through its official app or by typing the address yourself.</span>',show($("sc-out"))},$("sa-btn").onclick=()=>{let e=0;const t=[];document.querySelectorAll(".sa-flag").forEach(n=>{n.checked&&(e+=parseInt(n.value),t.push(n.dataset.label))}),e=Math.min(100,e);const n=e>=50?'<span style="color:#dc2626">HIGH RISK — this app shows strong scam signs. Do not deposit money or share codes with it.</span>':e>=20?'<span style="color:#d97706">BE CAREFUL — some warning signs are present. Research the app and its developer before trusting it with money or logins.</span>':t.length?'<span style="color:#16a34a">LOWER RISK — only minor signs. Still keep the usual care: install from the official store and never share OTP codes.</span>':"Tick the warning signs that apply to the app, then press the button.";$("sa-out").innerHTML=t.length?"<b>Risk score: "+e+" / 100</b><br>"+n+"<br><br><b>Signs you ticked:</b><br>"+t.map(e=>"⚠️ "+e).join("<br>"):n,show($("sa-out"))}),$("hc-btn")&&($("hc-btn").onclick=()=>{const e=parseFloat($("hc-age").value),t=parseFloat($("hc-height").value),n=parseFloat($("hc-weight").value),a="female"===$("hc-gender").value,o=parseFloat($("hc-activity").value);if(!e||!t||!n)return $("hc-out").innerHTML="Please enter your age, height and weight.",void show($("hc-out"));const i=t/100,r=n/(i*i),s=r<18.5?"Underweight":r<25?"Healthy weight":r<30?"Overweight":"Obese",l=a?10*n+6.25*t-5*e-161:10*n+6.25*t-5*e+5,c=l*o,d=18.5*i*i,u=24.9*i*i,p=(.035*n).toFixed(1),h=220-e;let m="";const g=parseFloat($("hc-neck").value),f=parseFloat($("hc-waist").value),b=parseFloat($("hc-hip").value);if(g&&f){const e=Math.log10;let n=a?b?495/(1.29579-.35004*e(f+b-g)+.221*e(t))-450:NaN:495/(1.03238-.19077*e(f-g)+.15456*e(t))-450;!isNaN(n)&&n>2&&n<70&&(m="<br><b>Estimated body fat:</b> "+n.toFixed(1)+"% (US Navy tape-measure method — an estimate, not a scan)")}$("hc-out").innerHTML="<b>Your health snapshot:</b><br>• <b>BMI:</b> "+r.toFixed(1)+" — "+s+"<br>• <b>Healthy weight for your height:</b> "+d.toFixed(1)+" – "+u.toFixed(1)+" kg<br>• <b>Calories to maintain your weight:</b> about "+Math.round(c).toLocaleString()+" kcal/day (resting burn "+Math.round(l).toLocaleString()+" kcal)<br>• <b>Water:</b> about "+p+" litres per day<br>• <b>Max heart rate:</b> about "+h+" bpm — fat-burn zone ≈ "+Math.round(.6*h)+"–"+Math.round(.7*h)+" bpm, cardio zone ≈ "+Math.round(.7*h)+"–"+Math.round(.85*h)+" bpm"+m+'<br><br><span style="color:var(--mut)">General information only, not medical advice. For personal guidance, please see a doctor.</span>',show($("hc-out"))}),$("stc-btn")&&($("stc-btn").onclick=()=>{const e=parseFloat($("st-steps").value);if(!e)return $("stc-out").innerHTML="Enter a number of steps first.",void show($("stc-out"));const t=.415*(parseFloat($("st-height").value)||170)/100,n=e*t/1e3,a=n*(parseFloat($("st-weight").value)||70)*1.036;$("stc-out").innerHTML=e.toLocaleString()+" steps ≈ <b>"+n.toFixed(2)+" km</b> ("+(.621371*n).toFixed(2)+" miles) and about <b>"+Math.round(a)+' calories</b> burned.<br><span style="color:var(--mut)">Based on an average stride for your height ('+Math.round(100*t)+" cm). 10,000 steps ≈ "+(1e4*t/1e3).toFixed(1)+" km for you.</span>",show($("stc-out"))}),$("stl-start")){let e=!1,t=0,n=0,a=0,o=!1,i=null,r=null;const s=e=>{$("stl-info").textContent=e},l=()=>{const e=parseFloat($("st-height")?.value)||170,n=parseFloat($("st-weight")?.value)||70,a=.415*e/100,o=t*a/1e3,i=o*n*1.036;$("stl-count").textContent=t.toLocaleString(),$("stl-dist").textContent=o.toFixed(2)+" km · ~"+Math.round(i)+" kcal",$("st-steps")&&($("st-steps").value=t),$("stc-out")&&($("stc-out").innerHTML=t.toLocaleString()+" steps ≈ <b>"+o.toFixed(2)+" km</b> ("+(.621371*o).toFixed(2)+" miles) and about <b>"+Math.round(i)+' calories</b> burned.<br><span style="color:var(--mut)">Live result — updates automatically as you walk, based on your height ('+Math.round(100*a)+" cm stride) and weight.</span>",show($("stc-out")))},c=t=>{if(e=!1,window.removeEventListener("devicemotion",d),i&&(clearTimeout(i),i=null),r){try{r.release()}catch(e){}r=null}$("stl-start").disabled=!1,$("stl-stop").disabled=!0,t&&s(t)},d=i=>{if(!e)return;const r=i.accelerationIncludingGravity;if(!r||null===r.x||null===r.y||null===r.z)return;o=!0;const s=Math.sqrt((r.x||0)**2+(r.y||0)**2+(r.z||0)**2),c=Date.now();s>12&&a<=12&&c-n>300&&(t++,n=c,l()),a=s};$("stl-start").onclick=async()=>{if("undefined"!=typeof DeviceMotionEvent&&"function"==typeof DeviceMotionEvent.requestPermission)try{if("granted"!==await DeviceMotionEvent.requestPermission())return void s("Motion permission was not granted — the live counter needs it. Allow it and press Start again, or use the converter above.")}catch(e){return void s("Motion permission could not be requested on this device. The converter above still works.")}if("undefined"!=typeof DeviceMotionEvent){t=0,o=!1,l(),e=!0,window.addEventListener("devicemotion",d),s("Counting… walk with your phone in your hand or pocket, keep this page open and the screen on."),$("stl-start").disabled=!0,$("stl-stop").disabled=!1;try{navigator.wakeLock&&navigator.wakeLock.request&&(r=await navigator.wakeLock.request("screen"))}catch(e){}i=setTimeout(()=>{e&&!o&&c("No motion sensor data received — live counting works on phones, not on a computer/laptop. Open this page on your phone and press Start, or type your steps in the converter above.")},4e3)}else s("Live counting needs a phone motion sensor — this device or browser does not share motion data. Open this page on your phone, or use the converter above.")},["st-height","st-weight"].forEach(n=>{$(n)&&$(n).addEventListener("input",()=>{(e||t>0)&&l()})}),$("stl-stop").onclick=()=>{const e=t;c("Stopped. Final count: "+e.toLocaleString()+" steps — nice work! Distance and calories result is shown in the converter above."),e>0&&$("st-steps")&&($("st-steps").value=e)}}if($("uc-cat")){const e={volume:{Litres:1,Millilitres:.001,"Cubic metres":1e3,"US gallons":3.78541,"US cups":.236588,"Fluid ounces (US)":.0295735,Tablespoons:.0147868,Teaspoons:.00492892},speed:{"Kilometres per hour":1,"Miles per hour":1.609344,"Metres per second":3.6,Knots:1.852,"Feet per second":1.09728},time:{Seconds:1,Minutes:60,Hours:3600,Days:86400,Weeks:604800,Years:31557600},data:{Bytes:1,Kilobytes:1024,Megabytes:1048576,Gigabytes:1073741824,Terabytes:1099511627776,Bits:.125,Kilobits:128,Megabits:131072}},t=$("uc-cat");window.__ucFill;Object.keys(e).forEach(e=>{if(![...t.options].some(t=>t.value===e)){const n=document.createElement("option");n.value=e,n.textContent=e[0].toUpperCase()+e.slice(1),t.appendChild(n)}}),t.addEventListener("change",()=>{if(e[t.value]){const n=Object.keys(e[t.value]);$("uc-from").innerHTML=n.map(e=>"<option>"+e+"</option>").join(""),$("uc-to").innerHTML=n.map(e=>"<option>"+e+"</option>").join(""),$("uc-to").selectedIndex=n.length>1?1:0}});$("uc-btn").addEventListener("click",()=>{if(e[t.value]){const n=parseFloat($("uc-val").value);if(isNaN(n))return;const a=e[t.value],o=n*a[$("uc-from").value]/a[$("uc-to").value];$("uc-out").innerHTML=n+" "+$("uc-from").value+" = <b>"+o.toLocaleString(void 0,{maximumFractionDigits:6})+" "+$("uc-to").value+"</b>",show($("uc-out"))}},!0)}function tkFmt(e){return(Math.round(100*e)/100).toLocaleString("en-US")}function tkRate(e){return e>=1?tkFmt(e):String(parseFloat(e.toPrecision(4)))}function tkCopy(e,t){navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(e).then(()=>{const e=t.textContent;t.textContent="Copied ✓",setTimeout(()=>t.textContent=e,1600)})}if(function(){const e=document.getElementById("cur-from");if(!e)return;const t=document.getElementById("cur-to"),n=document.getElementById("cur-out"),a=document.getElementById("cur-note");let o=null;const i=["USD","PKR","EUR","GBP","INR","AED","SAR","QAR","KWD","OMR","BHD","TRY","CNY","JPY","AUD","CAD","CHF","SGD","MYR","THB","IDR","BDT","LKR","NPR","AFN"];function r(){if(!o)return;const a=parseFloat(document.getElementById("cur-amount").value)||0,i=a*o[t.value]/o[e.value];n.innerHTML='<span class="big">'+tkFmt(a)+" "+e.value+" = "+tkFmt(i)+" "+t.value+"</span><br>1 "+e.value+" = "+tkRate(o[t.value]/o[e.value])+" "+t.value+" &middot; 1 "+t.value+" = "+tkRate(o[e.value]/o[t.value])+" "+e.value,show(n)}fetch("https://open.er-api.com/v6/latest/USD").then(e=>e.json()).then(n=>{if("success"!==n.result)throw 0;o=n.rates;const s=Object.keys(o).sort(),l=i.filter(e=>o[e]).concat(s.filter(e=>!i.includes(e))).map(e=>'<option value="'+e+'">'+e+"</option>").join("");e.innerHTML=l,t.innerHTML=l,e.value=e.dataset.def||"USD",t.value=t.dataset.def||"PKR",a.textContent="Rates: live mid-market rates via the free ExchangeRate-API service, last updated "+n.time_last_update_utc+". Banks and money changers offer slightly lower rates.",r()}).catch(()=>{n.innerHTML='<span class="bad">Could not load live rates — check your internet connection and reload the page.</span>',show(n)}),document.getElementById("cur-btn").addEventListener("click",r),document.getElementById("cur-swap").addEventListener("click",()=>{const n=e.value;e.value=t.value,t.value=n,r()}),e.addEventListener("change",r),t.addEventListener("change",r)}(),function(){const e=document.getElementById("dict-btn");if(!e)return;const t=document.getElementById("dict-out");e.addEventListener("click",async()=>{const e=document.getElementById("dict-word").value.trim();if(!e)return t.innerHTML='<span class="bad">Type a word first.</span>',void show(t);t.textContent='Looking up "'+e+'"...',show(t);try{const n=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(e.toLowerCase()));if(!n.ok)throw 0;const a=(await n.json())[0];let o='<span class="big">'+a.word+"</span>";const i=(a.phonetics||[]).find(e=>e.text)||{},r=(a.phonetics||[]).find(e=>e.audio)||{};i.text&&(o+=' &nbsp;<span style="color:var(--mut)">'+i.text+"</span>"),r.audio&&(o+='<br><audio controls src="'+r.audio+'" style="margin-top:8px;max-width:100%"></audio>'),(a.meanings||[]).forEach(e=>{o+="<br><br><b>"+e.partOfSpeech+"</b>",(e.definitions||[]).slice(0,4).forEach(e=>{o+="<br>&bull; "+e.definition,e.example&&(o+='<br><span style="color:var(--mut)">Example: "'+e.example+'"</span>')});const n=(e.synonyms||[]).slice(0,8);n.length&&(o+='<br><span style="color:var(--mut)">Synonyms: '+n.join(", ")+"</span>"),show(t)}),t.innerHTML=o,show(t)}catch(e){t.innerHTML='<span class="bad">No definition found for that word — check the spelling, or check your internet connection.</span>',show(t)}})}(),function(){const e=document.getElementById("tr-from");if(!e)return;const t=document.getElementById("tr-to"),n=document.getElementById("tr-out"),a=document.getElementById("tr-text"),o=document.getElementById("tr-count"),i=[["en","English"],["ur","Urdu"],["hi","Hindi"],["ar","Arabic"],["fa","Persian"],["ps","Pashto"],["pa","Punjabi"],["sd","Sindhi"],["bn","Bengali"],["es","Spanish"],["fr","French"],["de","German"],["it","Italian"],["pt","Portuguese"],["ru","Russian"],["tr","Turkish"],["zh-CN","Chinese"],["ja","Japanese"],["ko","Korean"],["id","Indonesian"],["ms","Malay"],["th","Thai"],["vi","Vietnamese"],["nl","Dutch"],["sv","Swedish"],["pl","Polish"],["uk","Ukrainian"],["el","Greek"],["he","Hebrew"],["ta","Tamil"],["te","Telugu"],["ml","Malayalam"],["mr","Marathi"],["gu","Gujarati"],["kn","Kannada"],["si","Sinhala"],["ne","Nepali"],["my","Burmese"],["km","Khmer"],["lo","Lao"],["fil","Filipino"],["sw","Swahili"],["ha","Hausa"],["yo","Yoruba"],["ig","Igbo"],["am","Amharic"],["az","Azerbaijani"],["kk","Kazakh"],["uz","Uzbek"]].map(e=>'<option value="'+e[0]+'">'+e[1]+"</option>").join("");e.innerHTML=i,t.innerHTML=i,e.value="en",t.value="ur",a.addEventListener("input",()=>{o.textContent="("+a.value.length+" / 1500 characters)"});let r=null,s="";async function l(n){if(!("Translator"in self))throw 0;const a=e.value+"|"+t.value;if(s!==a){if("unavailable"===await Translator.availability({sourceLanguage:e.value,targetLanguage:t.value}))throw 0;r=await Translator.create({sourceLanguage:e.value,targetLanguage:t.value}),s=a}const o=await r.translate(n);if(!o)throw 0;return o}async function c(n){const a="fil"===e.value?"tl":e.value,o="fil"===t.value?"tl":t.value,i=await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl="+a+"&tl="+o+"&dt=t&q="+encodeURIComponent(n));if(!i.ok)throw 0;const r=await i.json(),s=r&&r[0]&&r[0].map(e=>e&&e[0]||"").join("");if(!s)throw 0;return s}async function d(n){const a=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(n)+"&langpair="+encodeURIComponent(e.value+"|"+t.value)),o=await a.json(),i=o&&o.responseData&&o.responseData.translatedText;if(!i||/MYMEMORY WARNING|QUOTA/i.test(i))throw new Error("limit");return i}document.getElementById("tr-btn").addEventListener("click",async()=>{const e=a.value.trim();if(!e)return n.innerHTML='<span class="bad">Type some text first.</span>',void show(n);if(e.length>1500)return n.innerHTML='<span class="bad">Please keep it under 1,500 characters at a time.</span>',void show(n);n.textContent="Translating...",show(n);try{const t=await async function(e){const t=[];let n=e;for(;n.length>450;){let e=n.lastIndexOf(". ",450);e<200&&(e=n.lastIndexOf(" ",450)),e<200&&(e=450),t.push(n.slice(0,e+1)),n=n.slice(e+1)}n&&t.push(n);let a="";for(const e of t){let t=null,n=null;for(const a of[l,c,d])try{t=await a(e);break}catch(e){n=e}if(null==t)throw n||new Error("fail");a+=t+" "}return a.trim()}(e);n.innerHTML='<span class="big" style="font-size:20px">'+t.replace(/</g,"&lt;")+"</span>"}catch(e){n.innerHTML='<span class="bad">'+("limit"===e.message?"The free translation service has reached its daily limit — please try again later.":"Translation failed — check your internet connection and try again.")+"</span>",show(n)}}),document.getElementById("tr-swap").addEventListener("click",()=>{const n=e.value;e.value=t.value,t.value=n})}(),function(){const e=document.getElementById("bld-btn");if(!e)return;const t=document.getElementById("bld-type"),n=document.getElementById("bld-rate"),a=document.getElementById("bld-out");t.addEventListener("change",()=>{n.value=t.value}),e.addEventListener("click",()=>{const e=parseFloat(document.getElementById("bld-len").value)||0,o=parseFloat(document.getElementById("bld-wid").value)||0,i=Math.max(1,parseInt(document.getElementById("bld-floors").value)||1),r=parseFloat(document.getElementById("bld-cover").value)||0,s=parseFloat(n.value)||0;if(e<=0||o<=0||r<=0||s<=0)return a.innerHTML='<span class="bad">Enter plot size, coverage and rate first.</span>',void show(a);const l=e*o,c=l*r/100*i,d=c*s,u=l/272.25,p=(0===t.selectedIndex?[["Bricks & blocks",20],["Steel (sarya)",18],["Cement",15],["Sand & crush",12],["Labour",28],["Other (shuttering, curing, etc.)",7]]:[["Grey structure (skeleton)",55],["Finishing (tiles, paint, woodwork)",30],["Fixtures (sanitary, electrical, kitchen)",15]]).map(e=>"<tr><td>"+e[0]+"</td><td>"+e[1]+"%</td><td>Rs "+tkFmt(d*e[1]/100)+"</td></tr>").join("");a.innerHTML='<span class="big">Estimated cost: Rs '+tkFmt(d)+"</span><br>Plot: "+tkFmt(l)+" sq ft ("+u.toFixed(2)+" marla"+(u>=20?" &middot; "+(u/20).toFixed(2)+" kanal":"")+") &middot; Total covered area: "+tkFmt(c)+" sq ft ("+i+" floor"+(i>1?"s":"")+" x "+r+"% coverage) &middot; Rate: Rs "+tkFmt(s)+"/sq ft<table><tr><th>Part</th><th>Share</th><th>Amount</th></tr>"+p+'</table><span style="color:var(--mut)">Planning estimate only — add a 10% buffer for price changes.</span>',show(a)})}(),function(){const e=document.getElementById("hb-btn");if(!e)return;const t=document.getElementById("hb-out");e.addEventListener("click",()=>{const e=e=>parseFloat(document.getElementById(e).value)||0,n=e("hb-income"),a=e("hb-save"),o=[["Rent / home loan",e("hb-rent"),"#2563eb"],["Groceries & kitchen",e("hb-groc"),"#0d9488"],["Bills & utilities",e("hb-util"),"#2e6be0"],["Transport & fuel",e("hb-trans"),"#d97706"],["Education",e("hb-edu"),"#db2777"],["Health",e("hb-health"),"#0891b2"],["Eating out & fun",e("hb-fun"),"#65a30d"],["Other",e("hb-other"),"#64748b"]];if(n<=0)return t.innerHTML='<span class="bad">Enter your monthly income first.</span>',void show(t);const i=o.reduce((e,t)=>e+t[1],0),r=n-i,s=r-a,l=o.filter(e=>e[1]>0).map(e=>'<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>'+e[0]+"</span><b>Rs "+tkFmt(e[1])+" &middot; "+(e[1]/n*100).toFixed(1)+'%</b></div><div style="background:#e2e8f0;border-radius:6px;height:10px"><div style="width:'+Math.min(100,e[1]/n*100)+"%;background:"+e[2]+';height:10px;border-radius:6px"></div></div></div>').join("");t.innerHTML='<span class="big">Left after expenses: Rs '+tkFmt(r)+"</span><br>Total expenses: Rs "+tkFmt(i)+" ("+(i/n*100).toFixed(1)+"% of income) &middot; Savings goal: Rs "+tkFmt(a)+"<br>"+(s>=0?'<span class="ok">After saving, Rs '+tkFmt(s)+" still remains — a workable budget.</span>":'<span class="bad">After this savings goal you are Rs '+tkFmt(-s)+" short — trim expenses or lower the goal for now.</span>")+l,show(t)})}(),function(){const e=document.getElementById("exp-add");if(!e)return;const t=document.getElementById("exp-out"),n=document.getElementById("exp-list");let a=[];try{a=JSON.parse(localStorage.getItem("tk-expenses")||"[]")}catch(e){a=[]}function o(){try{localStorage.setItem("tk-expenses",JSON.stringify(a))}catch(e){}if(!a.length)return t.innerHTML="No expenses yet — add your first one above.",show(t),void(n.innerHTML="");const e=a.reduce((e,t)=>e+t.a,0),i={};a.forEach(e=>{i[e.c]=(i[e.c]||0)+e.a});const r=Object.keys(i).sort((e,t)=>i[t]-i[e]).map(e=>e+": Rs "+tkFmt(i[e])).join(" &middot; ");t.innerHTML='<span class="big">Total spent: Rs '+tkFmt(e)+"</span><br>"+a.length+" expense"+(a.length>1?"s":"")+" &middot; Average: Rs "+tkFmt(e/a.length)+'<br><span style="color:var(--mut)">'+r+"</span>",show(t),n.innerHTML=a.map((e,t)=>'<div style="display:flex;justify-content:space-between;align-items:center;background:#fff;border:1px solid var(--line);border-radius:10px;padding:9px 13px;margin:6px 0"><span>'+e.n.replace(/</g,"&lt;")+' <span style="color:var(--mut)">('+e.c+")</span></span><span><b>Rs "+tkFmt(e.a)+'</b> <button type="button" data-del="'+t+'" style="background:#fee2e2;border:1px solid #fecaca;color:#b91c1c;border-radius:7px;padding:3px 9px;cursor:pointer;margin-left:8px">Remove</button></span></div>').join(""),n.querySelectorAll("[data-del]").forEach(e=>e.addEventListener("click",()=>{a.splice(+e.dataset.del,1),o()}))}e.addEventListener("click",()=>{const e=document.getElementById("exp-name").value.trim(),n=parseFloat(document.getElementById("exp-amt").value)||0,i=document.getElementById("exp-cat").value;if(!e||n<=0)return t.innerHTML='<span class="bad">Enter what you spent on and an amount.</span>',void show(t);a.unshift({n:e,a:n,c:i}),document.getElementById("exp-name").value="",document.getElementById("exp-amt").value="",o()}),document.getElementById("exp-clear").addEventListener("click",()=>{a=[],o()}),window.TK_RESET_HOOKS&&(TK_RESET_HOOKS["exp-add"]=function(){a=[],o()}),o()}(),function(){const e=document.getElementById("pf-btn");if(!e)return;const t=document.getElementById("pf-out");e.addEventListener("click",()=>{const e=e=>parseFloat(document.getElementById(e).value)||0,n=e("pf-cost"),a=e("pf-price"),o=e("pf-qty"),i=e("pf-extra");if(a<=0||o<=0)return t.innerHTML='<span class="bad">Enter a selling price and quantity first.</span>',void show(t);const r=a*o,s=n*o+i,l=r-s,c=r?l/r*100:0,d=n?(a-n)/n*100:0,u=a-n>0?Math.ceil(i/(a-n)):null;t.innerHTML='<span class="big">'+(l>=0?"Profit":"Loss")+": Rs "+tkFmt(Math.abs(l))+"</span><br>Revenue: Rs "+tkFmt(r)+" &middot; Total cost: Rs "+tkFmt(s)+" (units Rs "+tkFmt(n*o)+" + extra Rs "+tkFmt(i)+")<br>Profit per unit: Rs "+tkFmt(l/o)+" &middot; Margin: "+c.toFixed(1)+"% &middot; Markup: "+d.toFixed(1)+"%"+(null!==u?"<br>Break-even: sell at least "+u+" unit"+(1===u?"":"s")+" to cover the extra expenses.":""),show(t)})}(),function(){const e=document.getElementById("yt-btn");if(!e)return;const t=document.getElementById("yt-out");e.addEventListener("click",()=>{const e=function(e){const t=(e=e.trim()).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);return t?t[1]:/^[A-Za-z0-9_-]{11}$/.test(e)?e:null}(document.getElementById("yt-url").value);if(!e)return t.innerHTML='<span class="bad">That does not look like a YouTube link. Paste a full video link or the 11-character video ID.</span>',void show(t);t.innerHTML=[["HD — 1280 x 720","maxresdefault"],["SD — 640 x 480","sddefault"],["HQ — 480 x 360","hqdefault"]].map(t=>{const n="https://img.youtube.com/vi/"+e+"/"+t[1]+".jpg";return'<div style="margin:14px 0"><b>'+t[0]+'</b><br><img src="'+n+'" alt="YouTube thumbnail" style="max-width:100%;border-radius:10px;border:1px solid var(--line);margin:6px 0"><br><a class="btn" style="display:inline-block;color:#fff" href="'+n+'" target="_blank" rel="noopener">Open full image</a> <span style="color:var(--mut);font-size:13.5px">then right-click / long-press it to save</span></div>'}).join("")+'<span style="color:var(--mut);font-size:13.5px">If the HD image looks like a tiny placeholder, this video has no HD thumbnail — use SD or HQ.</span>',show(t)})}(),function(){const e=document.getElementById("ytt-btn");if(!e)return;const t=document.getElementById("ytt-out");e.addEventListener("click",()=>{const e=document.getElementById("ytt-topic").value.trim().toLowerCase();if(!e)return t.innerHTML='<span class="bad">Enter your video topic first.</span>',void show(t);const n=document.getElementById("ytt-extra").value.split(",").map(e=>e.trim().toLowerCase()).filter(Boolean),a=(new Date).getFullYear();let o=[e,"how to "+e.replace(/^how to /,""),e+" tutorial",e+" tips",e+" for beginners",e+" explained","best "+e,e+" "+a,e+" guide","what is "+e.replace(/^what is /,""),e+" in urdu",e+" in hindi",e+" in english",e+" tricks",e+" step by step"];o=Array.from(new Set(o.concat(n)));const i=o.join(", ");t.innerHTML='<span class="big" style="font-size:17px">'+o.length+" tags &middot; "+i.length+' / 500 characters</span><br><textarea rows="4" readonly style="margin-top:8px">'+i.replace(/</g,"&lt;")+'</textarea><br><button class="btn" type="button" id="ytt-copy">Copy all tags</button>'+(i.length>500?'<br><span class="bad">Over YouTube\'s 500-character limit — remove a few tags.</span>':""),show(t),document.getElementById("ytt-copy").addEventListener("click",function(){tkCopy(i,this)})})}(),function(){const e=document.getElementById("yd-btn");if(!e)return;const t=document.getElementById("yd-out");e.addEventListener("click",()=>{const e=e=>document.getElementById(e).value.trim(),n=e("yd-title"),a=e("yd-about"),o=e("yd-chapters"),i=e("yd-links"),r=e("yd-tags");if(!n||!a)return t.innerHTML='<span class="bad">Add at least a video title and the about text.</span>',void show(t);let s=a+"\n";o&&(s+="\n⏱ CHAPTERS\n"+o+"\n"),i&&(s+="\n🔗 LINKS\n"+i.split("\n").map(e=>{const t=e.split(" - ");return t.length>1?"• "+t[0].trim()+": "+t.slice(1).join(" - ").trim():"• "+e.trim()}).join("\n")+"\n"),s+="\n👍 If this video helped you, please LIKE, SHARE and SUBSCRIBE for more.\n",r&&(s+="\n"+r.split(",").map(e=>"#"+e.trim().replace(/\s+/g,"")).filter(e=>e.length>1).slice(0,5).join(" ")),t.innerHTML='<span class="big" style="font-size:17px">Your description &middot; '+s.length+' / 5,000 characters</span><br><textarea rows="10" readonly style="margin-top:8px">'+s.replace(/</g,"&lt;")+'</textarea><br><button class="btn" type="button" id="yd-copy">Copy description</button>',show(t),document.getElementById("yd-copy").addEventListener("click",function(){tkCopy(s,this)})})}(),function(){const e=document.getElementById("ht-btn");if(!e)return;const t=document.getElementById("ht-out");function n(e){return"#"+e.split(/\s+/).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join("")}e.addEventListener("click",()=>{const e=document.getElementById("ht-topic").value.trim().toLowerCase();if(!e)return t.innerHTML='<span class="bad">Enter your topic first.</span>',void show(t);const a=document.getElementById("ht-platform").value,o=document.getElementById("ht-boost").checked,i=e.split(/\s+/),r=i[i.length-1];let s=[n(e),n(r),n(e+" tips"),n("best "+e),n(e+" daily"),n(e+" community"),n(e+" lover"),n(e+" life")];o&&(s=s.concat({tiktok:["#fyp","#foryou","#viral","#trending","#foryoupage"],instagram:["#reels","#explore","#instagood","#viral","#trending"],facebook:["#viral","#trending","#foryou"],x:["#trending"]}[a])),s=Array.from(new Set(s));const l=s.slice(0,{tiktok:15,instagram:15,facebook:5,x:2}[a]),c=l.join(" ");t.innerHTML='<span class="big" style="font-size:17px">'+l.length+" hashtags for "+a.charAt(0).toUpperCase()+a.slice(1)+'</span><br><textarea rows="3" readonly style="margin-top:8px">'+c+'</textarea><br><button class="btn" type="button" id="ht-copy">Copy hashtags</button>',show(t),document.getElementById("ht-copy").addEventListener("click",function(){tkCopy(c,this)})})}(),function(){const e=document.getElementById("mt-btn");if(!e)return;const t=document.getElementById("mt-out"),n=document.getElementById("mt-title"),a=document.getElementById("mt-desc"),o=()=>{document.getElementById("mt-title-count").textContent="("+n.value.length+" / ~60 characters)",document.getElementById("mt-desc-count").textContent="("+a.value.length+" / ~160 characters)"};n.addEventListener("input",o),a.addEventListener("input",o),o(),e.addEventListener("click",()=>{const e=e=>document.getElementById(e).value.trim(),n=e("mt-title"),a=e("mt-desc"),o=e("mt-kw"),i=e("mt-url"),r=e("mt-img");if(!n||!a)return t.innerHTML='<span class="bad">Add at least a title and a description.</span>',void show(t);const s=e=>e.replace(/"/g,"&quot;");let l="<title>"+n.replace(/</g,"&lt;")+'</title>\n<meta name="description" content="'+s(a)+'">\n';o&&(l+='<meta name="keywords" content="'+s(o)+'">\n'),l+='<meta name="robots" content="index, follow">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n',i&&(l+='<link rel="canonical" href="'+s(i)+'">\n'),l+='<meta property="og:type" content="website">\n<meta property="og:title" content="'+s(n)+'">\n<meta property="og:description" content="'+s(a)+'">\n',i&&(l+='<meta property="og:url" content="'+s(i)+'">\n'),r&&(l+='<meta property="og:image" content="'+s(r)+'">\n'),l+='<meta name="twitter:card" content="summary_large_image">',t.innerHTML='<span class="big" style="font-size:17px">Your meta tags — paste inside &lt;head&gt;</span><br><textarea rows="9" readonly style="margin-top:8px">'+l.replace(/</g,"&lt;")+'</textarea><br><button class="btn" type="button" id="mt-copy">Copy meta tags</button>',show(t),document.getElementById("mt-copy").addEventListener("click",function(){tkCopy(l,this)})})}(),function(){const e=document.getElementById("rb-btn");if(!e)return;const t=document.getElementById("rb-out");e.addEventListener("click",()=>{const e=document.getElementById("rb-mode").value,n=document.getElementById("rb-block").value.split("\n").map(e=>e.trim()).filter(Boolean),a=document.getElementById("rb-sitemap").value.trim();let o="User-agent: *\n";"block"===e?o+="Disallow: /\n":n.length?n.forEach(e=>{o+="Disallow: "+("/"===e.charAt(0)?e:"/"+e)+"\n"}):o+="Disallow:\n",a&&(o+="\nSitemap: "+a+"\n"),t.innerHTML='<span class="big" style="font-size:17px">Your robots.txt</span><br><textarea rows="6" readonly style="margin-top:8px">'+o.replace(/</g,"&lt;")+'</textarea><br><button class="btn" type="button" id="rb-copy">Copy</button> <button class="btn" type="button" id="rb-dl" style="background:#0d9488">Download robots.txt</button>',show(t),document.getElementById("rb-copy").addEventListener("click",function(){tkCopy(o,this)}),document.getElementById("rb-dl").addEventListener("click",()=>{const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([o],{type:"text/plain"})),e.download="robots.txt",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),2e3)})})}(),function(){const e=document.getElementById("pm-btn");if(!e)return;const t=document.getElementById("pm-out");e.addEventListener("click",async()=>{const e=[...document.getElementById("pm-file").files];if(e.length<2)return t.innerHTML="Please choose at least <b>two</b> PDF files to merge.",void show(t);if(!window.PDFLib)return t.innerHTML="The PDF engine is still loading — please wait a few seconds and try again.",void show(t);t.innerHTML="Merging "+e.length+" PDFs…",show(t);try{const n=await PDFLib.PDFDocument.create();let a=0;for(const o of e){let e;try{e=await PDFLib.PDFDocument.load(await o.arrayBuffer())}catch(e){return t.innerHTML="Could not read <b>"+o.name+"</b> — it may be password-protected or damaged. Remove it and try again.",void show(t)}(await n.copyPages(e,e.getPageIndices())).forEach(e=>n.addPage(e)),a+=e.getPageCount()}const o=await n.save();saveBlob(new Blob([o],{type:"application/pdf"}),"merged.pdf"),t.innerHTML="<b>Done!</b> "+e.length+" PDFs merged into one document with <b>"+a+" pages</b> — check your downloads for merged.pdf.",show(t)}catch(e){t.innerHTML="Sorry — the merge failed. The files may be too large for your device memory; try fewer or smaller PDFs.",show(t)}})}(),function(){const e=document.getElementById("ps-btn");if(!e)return;const t=document.getElementById("ps-out"),n=document.getElementById("ps-mode"),a=document.getElementById("ps-range"),o=()=>{a.style.display="range"===n.value?"":"none"};n.addEventListener("change",o),o(),e.addEventListener("click",async()=>{const e=document.getElementById("ps-file").files[0];if(!e)return t.innerHTML="Please choose a PDF file first.",void show(t);if(!window.PDFLib)return t.innerHTML="The PDF engine is still loading — please wait a few seconds and try again.",void show(t);let a;t.innerHTML="Reading your PDF…",show(t);try{a=await PDFLib.PDFDocument.load(await e.arrayBuffer())}catch(e){return t.innerHTML="Could not read this PDF — it may be password-protected or damaged.",void show(t)}const o=a.getPageCount(),i=e.name.replace(/\.pdf$/i,"");try{if("range"===n.value){let e=parseInt(document.getElementById("ps-from").value)||1,n=parseInt(document.getElementById("ps-to").value)||o;e=Math.max(1,Math.min(e,o)),n=Math.max(e,Math.min(n,o));const r=await PDFLib.PDFDocument.create(),s=[];for(let t=e-1;t<n;t++)s.push(t);(await r.copyPages(a,s)).forEach(e=>r.addPage(e));const l=await r.save();saveBlob(new Blob([l],{type:"application/pdf"}),i+"-pages-"+e+"-"+n+".pdf"),t.innerHTML="<b>Done!</b> Extracted pages <b>"+e+" to "+n+"</b> of "+o+" into a new PDF.",show(t)}else{const e=[];for(let t=0;t<o;t++){const n=await PDFLib.PDFDocument.create(),[o]=await n.copyPages(a,[t]);n.addPage(o),e.push({name:i+"-page-"+(t+1)+".pdf",data:await n.save()})}saveBlob(new Blob([zipStore(e)],{type:"application/zip"}),i+"-pages.zip"),t.innerHTML="<b>Done!</b> Split into <b>"+o+" single-page PDFs</b>, packed into one ZIP — check your downloads.",show(t)}}catch(e){t.innerHTML="Sorry — the split failed. The file may be too large for your device memory.",show(t)}})}(),function(){const e=document.getElementById("ocr-btn");if(!e)return;const t=document.getElementById("ocr-out"),n=document.getElementById("ocr-text");async function a(e){if(!window.Tesseract)return t.innerHTML="The OCR engine is still loading — please wait a few seconds and try again.",void show(t);const a=document.getElementById("ocr-lang").value;t.innerHTML="Reading the image… <b>0%</b> (the first use of a language downloads its reading pack — a few MB, once only)",show(t);try{const o=((await Tesseract.recognize(e,a,{logger:e=>{"recognizing text"===e.status&&(t.innerHTML="Reading the image… <b>"+Math.round(100*e.progress)+"%</b>",show(t))}})).data.text||"").trim();if(!o)return t.innerHTML="<b>No text could be read.</b> Try a sharper, straighter photo with clear printed text.",void show(t);n.value=o,t.innerHTML="<b>Done!</b> Extracted <b>"+o.split(/\s+/).length.toLocaleString()+" words</b>. You can edit the text in the box, copy it, or download it as a .txt file.",show(t)}catch(e){t.innerHTML="Sorry — the OCR engine could not run. Check your internet connection (the language pack downloads on first use) and try again.",show(t)}}e.addEventListener("click",()=>{const e=document.getElementById("ocr-file").files[0];if(!e)return t.innerHTML="Please choose an image first — or press “Try a sample image”.",void show(t);t.innerHTML="Opening your image…",show(t),loadImg(e,e=>{const n=document.createElement("canvas");n.width=e.naturalWidth,n.height=e.naturalHeight;const o=n.getContext("2d");o.fillStyle="#ffffff",o.fillRect(0,0,n.width,n.height),o.drawImage(e,0,0),n.toBlob(e=>e?a(e):t.innerHTML=TK_IMG_ERR,"image/png")},()=>{t.innerHTML=TK_IMG_ERR,show(t)})}),document.getElementById("ocr-sample").addEventListener("click",()=>{const e=document.createElement("canvas");e.width=900,e.height=220;const t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,900,220),t.fillStyle="#111111",t.font="bold 72px Arial",t.textBaseline="middle",t.fillText("Hello GetToolKaro 12345",40,110),e.toBlob(e=>a(e),"image/png")}),document.getElementById("ocr-copy").addEventListener("click",function(){if(!n.value.trim())return t.innerHTML="There is no extracted text to copy yet.",void show(t);tkCopy(n.value,this)}),document.getElementById("ocr-dl").addEventListener("click",()=>{if(!n.value.trim())return t.innerHTML="There is no extracted text to download yet.",void show(t);saveBlob(new Blob([n.value],{type:"text/plain"}),"extracted-text.txt")})}(),function(){const e=document.getElementById("fz-btn");if(!e)return;const t=document.getElementById("fz-out"),n=document.getElementById("fz-file"),a=document.getElementById("fz-list");n.addEventListener("change",()=>{const e=[...n.files];if(!e.length)return void(a.innerHTML="");const t=e.reduce((e,t)=>e+t.size,0);a.innerHTML=e.map(e=>"<div>📄 "+e.name+' <span style="color:var(--mut)">('+fmtSize(e.size)+")</span></div>").join("")+'<div style="margin-top:6px"><b>'+e.length+" files · "+fmtSize(t)+" total</b></div>"}),e.addEventListener("click",async()=>{const e=[...n.files];if(!e.length)return t.innerHTML="Please choose at least one file to pack.",void show(t);t.innerHTML="Building your ZIP…",show(t);try{const n=[];for(const t of e)n.push({name:t.name,data:new Uint8Array(await t.arrayBuffer())});saveBlob(new Blob([zipStore(n)],{type:"application/zip"}),"toolkaro-files.zip"),t.innerHTML="<b>Done!</b> "+e.length+" file(s) packed into <b>toolkaro-files.zip</b> — check your downloads.",show(t)}catch(e){t.innerHTML="Sorry — the ZIP could not be built. The files may be too large for your device memory; try fewer files.",show(t)}})}(),function(){const e="https://widqpvpdwnaibbglbhgx.supabase.co",t="sb_publishable_plMgewd9paO9ofTAh707GA_Sdn9Bgqa";if(0===e.indexOf("__"))return;const n=location.pathname.match(/\/tools\/([a-z0-9-]+)/);if(!n)return;const a=n[1],o={apikey:t,Authorization:"Bearer "+t,"Content-Type":"application/json"},i=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[e])),r=document.createElement("section");r.className="tk-fb",r.innerHTML='<h2>⭐ Rate this tool &amp; comments</h2><div class="tk-fb-avg" id="tkFbAvg">Loading ratings…</div><div class="tk-fb-stars" id="tkFbStars" role="radiogroup" aria-label="Rate this tool">'+[1,2,3,4,5].map(e=>'<button type="button" data-star="'+e+'" aria-label="'+e+' stars">☆</button>').join("")+'</div><div class="tk-fb-msg" id="tkFbMsg"></div><div class="tk-fb-list" id="tkFbList">Loading comments…</div><form class="tk-fb-form" id="tkFbForm"><input id="tkFbName" maxlength="40" placeholder="Your name" required><textarea id="tkFbBody" maxlength="500" rows="3" placeholder="Write a comment about this tool…" required></textarea><button type="submit">Post comment</button></form>';const s=document.querySelector("footer.site");s?s.parentNode.insertBefore(r,s):document.body.appendChild(r);const l=document.getElementById("tkFbAvg"),c=document.getElementById("tkFbStars"),d=document.getElementById("tkFbMsg"),u=document.getElementById("tkFbList");function p(e){c.querySelectorAll("button").forEach(t=>{t.textContent=+t.dataset.star<=e?"★":"☆",t.classList.toggle("on",+t.dataset.star<=e)})}async function h(){try{const t=await fetch(e+"/rest/v1/ratings?tool=eq."+encodeURIComponent(a)+"&select=stars",{headers:o}),n=await t.json();if(!Array.isArray(n)||!n.length)return void(l.textContent="No ratings yet — be the first to rate this tool.");const i=n.reduce((e,t)=>e+(+t.stars||0),0)/n.length;l.innerHTML='<span class="tk-fb-big">'+function(e){let t="";for(let n=1;n<=5;n++)t+=e>=n-.25?"★":e>=n-.75?"⯨":"☆";return t}(i)+"</span> <b>"+i.toFixed(1)+"</b> out of 5 · "+n.length+" rating"+(n.length>1?"s":"")}catch(e){l.textContent="Ratings could not be loaded right now."}}const m="tk-rated-"+a,g=+localStorage.getItem(m)||0;async function f(){try{const t=await fetch(e+"/rest/v1/comments?tool=eq."+encodeURIComponent(a)+"&select=name,body,created_at&order=created_at.desc&limit=20",{headers:o}),n=await t.json();if(!Array.isArray(n)||!n.length)return void(u.innerHTML='<p class="tk-fb-none">No comments yet — share the first one below.</p>');u.innerHTML=n.map(e=>'<div class="tk-fb-c"><div class="tk-fb-ch"><b>'+i(e.name)+"</b><span>"+function(e){try{return new Date(e).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}catch(e){return""}}(e.created_at)+"</span></div><p>"+i(e.body)+"</p></div>").join("")}catch(e){u.innerHTML='<p class="tk-fb-none">Comments could not be loaded right now.</p>'}}g&&(p(g),d.textContent="You rated this tool "+g+" star"+(g>1?"s":"")+" — thanks!"),c.addEventListener("mouseover",e=>{e.target.dataset.star&&!g&&p(+e.target.dataset.star)}),c.addEventListener("mouseleave",()=>{g||p(0)}),c.addEventListener("click",async t=>{const n=+t.target.dataset.star;if(n)if(localStorage.getItem(m))d.textContent="You have already rated this tool.";else{p(n),d.textContent="Saving your rating…";try{if(!(await fetch(e+"/rest/v1/ratings",{method:"POST",headers:Object.assign({Prefer:"return=minimal"},o),body:JSON.stringify({tool:a,stars:n})})).ok)throw 0;localStorage.setItem(m,String(n)),d.textContent="Thanks! You rated this tool "+n+" star"+(n>1?"s":"")+".",h()}catch(e){d.textContent="Could not save your rating — please try again later."}}}),document.getElementById("tkFbForm").addEventListener("submit",async t=>{t.preventDefault();const n=document.getElementById("tkFbName").value.trim(),i=document.getElementById("tkFbBody").value.trim();if(!n||!i)return;const r=t.target.querySelector("button");r.disabled=!0,r.textContent="Posting…";try{if(!(await fetch(e+"/rest/v1/comments",{method:"POST",headers:Object.assign({Prefer:"return=minimal"},o),body:JSON.stringify({tool:a,name:n,body:i})})).ok)throw 0;document.getElementById("tkFbBody").value="",d.textContent="Comment posted — thank you!",f()}catch(e){d.textContent="Could not post your comment — please try again later."}r.disabled=!1,r.textContent="Post comment"}),h(),f()}(),function(){const e=e=>document.getElementById(e),t=window.show||(e=>e.classList.add("show"));if(e("rt-go")&&(e("rt-go").onclick=()=>{const n=parseFloat(e("rt-num").value),a=parseInt(e("rt-deg").value),o=e("rt-out");if(t(o),isNaN(n)||isNaN(a)||a<1)return void(o.textContent="Please enter a number and a root degree of 1 or more.");if(n<0&&a%2==0)return void(o.textContent="An even root of a negative number is not a real number.");const i=n<0?-Math.pow(-n,1/a):Math.pow(n,1/a);o.innerHTML="The <b>"+a+" root</b> of <b>"+n+"</b> is <b>"+i.toFixed(8).replace(/\.?0+$/,"")+'</b><br><span style="color:var(--mut)">Check: '+i.toFixed(6)+" ^ "+a+" ≈ "+Math.pow(i,a).toFixed(6)+"</span>"}),e("lg-go")){const n=e("lg-base"),a=e("lg-custom");n.onchange=()=>{a.style.display="custom"===n.value?"block":"none"},e("lg-go").onclick=()=>{const o=parseFloat(e("lg-num").value),i=e("lg-out");t(i);let r="e"===n.value?Math.E:"custom"===n.value?parseFloat(a.value):parseFloat(n.value);if(isNaN(o)||o<=0)return void(i.textContent="Please enter a positive number — logs of zero and negative numbers are undefined.");if(isNaN(r)||r<=0||1===r)return void(i.textContent="Please enter a valid base (positive, and not 1).");const s=Math.log(o)/Math.log(r);i.innerHTML="log<sub>"+("e"===n.value?"e":r)+"</sub>("+o+") = <b>"+s.toFixed(8).replace(/\.?0+$/,"")+'</b><br><span style="color:var(--mut)">Meaning: '+("e"===n.value?"e":r)+" ^ "+s.toFixed(6)+" ≈ "+o+"</span>"}}if(e("ab-go")&&(e("ab-go").onclick=()=>{const n=parseFloat(e("ab-h").value)||0,a=parseFloat(e("ab-m").value)||0,o=parseFloat(e("ab-s").value),i=e("ab-out");t(i);const r=60*n+a;if(r<=0)return void(i.textContent="Please enter the book length.");const s=r/o,l=e=>{const t=Math.floor(e/60);return(t?t+"h ":"")+Math.round(e%60)+"m"};i.innerHTML="At <b>"+o+"×</b> speed, this book takes <b>"+l(s)+'</b> of listening.<br><span style="color:var(--mut)">Normal speed: '+l(r)+" — you save "+l(r-s)+".</span>"}),e("hw-go")){const n=()=>document.fonts?document.fonts.ready:Promise.resolve();e("hw-go").onclick=async()=>{const a=e("hw-text").value.trim(),o=e("hw-out"),i=e("hw-canvas");if(!a)return void o.classList.add("show");await n();const r=i.getContext("2d");r.font="34px "+e("hw-font").value;const s=a.split(/\s+/),l=[];let c="";s.forEach(e=>{const t=c?c+" "+e:e;r.measureText(t).width>788&&c?(l.push(c),c=e):c=t}),c&&l.push(c);const d=54*Math.min(l.length,44)+112;i.width=900,i.height=d,r.fillStyle=e("hw-paper").value,r.fillRect(0,0,900,d),r.font="34px "+e("hw-font").value,r.fillStyle=e("hw-ink").value,r.textBaseline="top",l.slice(0,44).forEach((e,t)=>r.fillText(e,56,56+54*t)),t(o)},e("hw-dl").onclick=()=>{const t=document.createElement("a");t.download="handwriting-page.png",t.href=e("hw-canvas").toDataURL("image/png"),t.click()}}if(e("br-go")){let n="";const a=e=>e.split(/(\s+)/).map(e=>{if(/^\s+$/.test(e)||!e)return e;const t=e.length<=2?1:Math.ceil(.4*e.length);return"<b>"+e.slice(0,t)+"</b>"+e.slice(t)}).join("");e("br-go").onclick=()=>{n=e("br-in").value;const o=e("br-out");o.innerHTML=a(n.replace(/</g,"&lt;")),t(o)},e("br-copy").onclick=()=>{const e=n.split(/(\s+)/).map(e=>{if(/^\s+$/.test(e)||!e)return e;const t=e.length<=2?1:Math.ceil(.4*e.length);return"**"+e.slice(0,t)+"**"+e.slice(t)}).join("");window.tkCopy&&tkCopy(e)}}if(e("lb-go")){let n="";e("lb-go").onclick=()=>{let a=e("lb-in").value;const o=e("lb-mode").value;a="space"===o?a.replace(/\r?\n/g," "):"none"===o?a.replace(/\r?\n/g,""):a.split(/\n\s*\n/).map(e=>e.replace(/\r?\n/g," ")).join("\n\n"),e("lb-spaces").checked&&(a=a.replace(/[ \t]{2,}/g," ").replace(/ +\n/g,"\n").trim()),n=a;const i=e("lb-out");i.textContent=a,t(i)},e("lb-copy").onclick=()=>{window.tkCopy&&tkCopy(n)}}if(e("mc-enc")){const n={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----.",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-",'"':".-..-.","@":".--.-."},a={};Object.keys(n).forEach(e=>a[n[e]]=e);let o="";e("mc-enc").onclick=()=>{o=e("mc-in").value.toUpperCase().split("").map(e=>" "===e?"/":n[e]||"").filter(Boolean).join(" ");const a=e("mc-out");a.textContent=o,t(a)},e("mc-dec").onclick=()=>{o=e("mc-in").value.trim().split(/\s+/).map(e=>"/"===e?" ":a[e]||"").join("").replace(/ +/g," ");const n=e("mc-out");n.textContent=o,t(n)},e("mc-copy").onclick=()=>{window.tkCopy&&tkCopy(o)}}if(e("ue-enc")){let n="";const a=a=>{n=a;const o=e("ue-out");o.textContent=a,t(o)};e("ue-enc").onclick=()=>{try{a(encodeURIComponent(e("ue-in").value))}catch(e){a("Could not encode that text.")}},e("ue-dec").onclick=()=>{try{a(decodeURIComponent(e("ue-in").value.trim()))}catch(e){a("That does not look like a valid encoded URL — check for stray % signs.")}},e("ue-copy").onclick=()=>{window.tkCopy&&tkCopy(n)}}if(e("jc-j2c")){let n="",a="csv";const o=(o,i)=>{n=o,a=i;const r=e("jc-out");r.textContent=o,t(r)},i=e=>(e=null==e?"":String(e),/[",\n]/.test(e)?'"'+e.replace(/"/g,'""')+'"':e);e("jc-j2c").onclick=()=>{try{const t=JSON.parse(e("jc-in").value);if(!Array.isArray(t))throw new Error("not array");const n=[];if(t.forEach(e=>{e&&"object"==typeof e&&Object.keys(e).forEach(e=>{n.includes(e)||n.push(e)})}),!n.length)throw new Error("empty");o([n.join(",")].concat(t.map(e=>n.map(t=>i(e[t])).join(","))).join("\n"),"csv")}catch(e){o('Could not read that as a JSON array of objects. Example: [{"name":"Ali","age":30}]',"csv")}},e("jc-c2j").onclick=()=>{try{const t=[];let n=[""],a=!1,i=0;const r=e("jc-in").value;for(let e=0;e<r.length;e++){const o=r[e];a?'"'===o?'"'===r[e+1]?(n[i]+='"',e++):a=!1:n[i]+=o:'"'===o?a=!0:","===o?(n.push(""),i++):"\n"===o||"\r"===o?("\r"===o&&"\n"===r[e+1]&&e++,t.push(n),n=[""],i=0):n[i]+=o}(n.length>1||""!==n[0])&&t.push(n);const s=t[0].map(e=>e.trim()),l=t.slice(1).filter(e=>e.length>1||""!==e[0]).map(e=>{const t={};return s.forEach((n,a)=>{let o=null==e[a]?"":e[a];""===o||isNaN(o)||(o=+o),t[n]=o}),t});o(JSON.stringify(l,null,2),"json")}catch(e){o("Could not parse that CSV. Make sure the first row is the header row.","json")}},e("jc-copy").onclick=()=>{window.tkCopy&&tkCopy(n)},e("jc-dl").onclick=()=>{n&&saveBlob(new Blob([n],{type:"text/plain"}),"converted."+a)}}if(e("tb-enc")){let n="";const a=a=>{n=a;const o=e("tb-out");o.textContent=a,t(o)};e("tb-enc").onclick=()=>{const t=(new TextEncoder).encode(e("tb-in").value),n=Array.from(t).join(" "),o=Array.from(t).map(e=>e.toString(16).padStart(2,"0").toUpperCase()).join(" ");a("Size: "+t.length+" bytes\nDecimal: "+n+"\nHex: "+o)},e("tb-dec").onclick=()=>{try{const t=e("tb-in").value.split(/[\s,]+/).filter(Boolean).map(Number);if(!t.length||t.some(e=>isNaN(e)||e<0||e>255))throw 0;a((new TextDecoder).decode(new Uint8Array(t)))}catch(e){a("Please enter byte numbers only (0–255), separated by spaces or commas.")}},e("tb-copy").onclick=()=>{window.tkCopy&&tkCopy(n)}}if(e("np-in")){const t=e("np-in");t.value=localStorage.getItem("tk-notepad")||"";const n=()=>{e("np-count").textContent=(t.value.trim()?t.value.trim().split(/\s+/).length:0)+" words"};t.addEventListener("input",()=>{localStorage.setItem("tk-notepad",t.value),e("np-saved").textContent="Saved ✓",n()}),n(),e("np-dl").onclick=()=>saveBlob(new Blob([t.value],{type:"text/plain"}),"my-notes.txt"),e("np-clear").onclick=()=>{confirm("Clear the whole notepad? This cannot be undone.")&&(t.value="",localStorage.removeItem("tk-notepad"),n())}}if(e("ld-file")){let n=null;const a=e("ld-canvas"),o=()=>{if(!n)return;const t=a.getContext("2d");a.width=n.naturalWidth,a.height=n.naturalHeight,t.filter="brightness("+(1+e("ld-range").value/100)+")",t.drawImage(n,0,0),t.filter="none"};e("ld-file").addEventListener("change",a=>{const i=a.target.files[0];i&&loadImg(i,a=>{n=a,e("ld-range").value=0,e("ld-val").textContent="0",o(),t(e("ld-out"))},()=>{t(e("ld-out")),e("ld-out").insertAdjacentHTML("afterbegin","<p>"+TK_IMG_ERR+"</p>")})}),e("ld-range").addEventListener("input",()=>{e("ld-val").textContent=e("ld-range").value,o()}),e("ld-dl").onclick=()=>a.toBlob(e=>saveBlob(e,"adjusted-image.png"),"image/png")}if(e("ii-file")){const n=e("ii-canvas");e("ii-file").addEventListener("change",a=>{const o=a.target.files[0];o&&loadImg(o,a=>{const o=n.getContext("2d");n.width=a.naturalWidth,n.height=a.naturalHeight,o.filter="invert(1)",o.drawImage(a,0,0),o.filter="none",t(e("ii-out"))},()=>{t(e("ii-out")),e("ii-out").insertAdjacentHTML("afterbegin","<p>"+TK_IMG_ERR+"</p>")})}),e("ii-dl").onclick=()=>n.toBlob(e=>saveBlob(e,"inverted-image.png"),"image/png")}if(e("cp-file")){const n=e("cp-canvas");let a="";e("cp-file").addEventListener("change",a=>{const o=a.target.files[0];o&&loadImg(o,a=>{const o=n.getContext("2d");n.width=a.naturalWidth,n.height=a.naturalHeight,o.drawImage(a,0,0),t(e("cp-out"))},()=>{t(e("cp-out")),e("cp-out").insertAdjacentHTML("afterbegin","<p>"+TK_IMG_ERR+"</p>")})}),n.addEventListener("click",t=>{const o=n.getBoundingClientRect(),i=Math.floor((t.clientX-o.left)*n.width/o.width),r=Math.floor((t.clientY-o.top)*n.height/o.height),s=n.getContext("2d").getImageData(i,r,1,1).data;a="#"+[s[0],s[1],s[2]].map(e=>e.toString(16).padStart(2,"0")).join(""),e("cp-swatch").style.background=a,e("cp-hex").textContent=a.toUpperCase(),e("cp-rgb").textContent="rgb("+s[0]+", "+s[1]+", "+s[2]+")"}),e("cp-copy").onclick=()=>{a&&window.tkCopy&&tkCopy(a.toUpperCase())}}e("uz-file")&&e("uz-file").addEventListener("change",async n=>{const a=n.target.files[0],o=e("uz-out"),i=e("uz-list");if(a){if(t(o),!window.JSZip){i.textContent="Loading the unzip library…";try{await new Promise((e,t)=>{const n=document.createElement("script");n.src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js",n.onload=e,n.onerror=t,document.body.appendChild(n)})}catch(e){}}if(window.JSZip){i.textContent="Opening the ZIP…";try{const e=await JSZip.loadAsync(a),t=Object.keys(e.files).filter(t=>!e.files[t].dir);if(!t.length)return void(i.textContent="This ZIP appears to be empty.");i.innerHTML="<p><b>"+t.length+" file(s)</b> inside "+a.name+":</p>";for(const n of t){const t=e.files[n],a=await t.async("blob"),o=document.createElement("div");o.style.cssText="display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid rgba(120,130,160,.2)";const r=document.createElement("span");r.textContent=n+" ("+fmtSize(a.size)+")",r.style.wordBreak="break-all";const s=document.createElement("button");s.type="button",s.className="btn ghost",s.textContent="Download",s.onclick=()=>saveBlob(a,n.split("/").pop()||"file"),o.appendChild(r),o.appendChild(s),i.appendChild(o)}}catch(e){i.textContent="Could not open that file — please make sure it is a valid .zip archive."}}else i.textContent="The unzip library could not load — please check your connection and try again."}}),e("dn-go")&&(e("dn-go").onclick=async()=>{const n=e("dn-out");t(n);let a=e("dn-name").value.trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"");const o=e("dn-type").value;if(a){if("PTR"===o){const e=a.split(".");4===e.length&&(a=e.reverse().join(".")+".in-addr.arpa")}n.textContent="Looking up "+o+" records for "+a+"…";try{const e=await fetch("https://dns.google/resolve?name="+encodeURIComponent(a)+"&type="+o),t=await e.json();if(!t.Answer||!t.Answer.length)return void(n.textContent="No "+o+" records found for "+a+".");n.textContent=t.Answer.map(e=>e.data+"   (TTL "+e.TTL+"s)").join("\n")}catch(e){n.textContent="The lookup failed — please check your connection and try again."}}else n.textContent="Please enter a domain name."}),e("wh-go")&&(e("wh-go").onclick=async()=>{const n=e("wh-out");t(n);const a=e("wh-name").value.trim().replace(/^https?:\/\//,"").replace(/\/.*$/,"").replace(/^www\./,"");if(a&&a.includes(".")){n.textContent="Looking up "+a+"…";try{const e=await fetch("https://rdap.org/domain/"+encodeURIComponent(a));if(!e.ok)throw 0;const t=await e.json(),o={};(t.events||[]).forEach(e=>o[e.eventAction]=e.eventDate);let i="";(t.entities||[]).forEach(e=>{if((e.roles||[]).includes("registrar")&&e.vcardArray){const t=(e.vcardArray[1]||[]).find(e=>"fn"===e[0]);t&&(i=t[3])}});const r=(t.nameservers||[]).map(e=>e.ldhName).filter(Boolean),s=["Domain: "+(t.ldhName||a)];if(i&&s.push("Registrar: "+i),o.registration){const e=new Date(o.registration);s.push("Registered: "+e.toDateString());const t=Math.floor((Date.now()-e.getTime())/864e5);s.push("Domain age: "+Math.floor(t/365)+" years, "+t%365+" days ("+t.toLocaleString()+" days total)")}o.expiration&&s.push("Expires: "+new Date(o.expiration).toDateString()),o["last changed"]&&s.push("Last changed: "+new Date(o["last changed"]).toDateString()),r.length&&s.push("Nameservers: "+r.join(", ")),t.status&&t.status.length&&s.push("Status: "+t.status.join(", ")),n.textContent=s.join("\n")}catch(e){n.textContent="No registry data found for "+a+" — the registry for this extension may not publish RDAP data, or the domain may not be registered."}}else n.textContent="Please enter a domain name like example.com."})}(),function(){var e={"cur-from":"USD","cur-to":"PKR"},t={"np-in":{keys:["tk-notepad"],clear:["np-in"]},"ls-url":{keys:["tk-short-history"],clear:[]},"ja-name":{keys:["tk-job-profile","tk-job-tracker"],clear:["ja-name","ja-email","ja-phone","ja-skills","ja-exp"]},"cv-name":{keys:["tk-cv-draft"],clear:[]}},n=["exp-list","uz-list","ls-history"];function a(a){var o=a.querySelectorAll("input,select,textarea");if(o.forEach(function(t){if("file"!==t.type){var n=t._tkInit;if(n){if("checkbox"!==t.type&&"radio"!==t.type)return"SELECT"===t.tagName?e[t.id]&&t.querySelector('option[value="'+e[t.id]+'"]')?void(t.value=e[t.id]):n.i>=0&&n.i<t.options.length?void(t.selectedIndex=n.i):void(t.value=n.v):void(t.value=n.v);t.checked=!!n.c}}else t.value=""}),Object.keys(t).forEach(function(e){if(a.querySelector("#"+e)){var n=t[e];n.keys.forEach(function(e){try{localStorage.removeItem(e)}catch(e){}}),n.clear.forEach(function(e){var t=document.getElementById(e);t&&(t.value="")})}}),o.forEach(function(e){if("file"!==e.type){try{e.dispatchEvent(new Event("input",{bubbles:!0}))}catch(e){}try{e.dispatchEvent(new Event("change",{bubbles:!0}))}catch(e){}}}),a.querySelectorAll(".result").forEach(function(e){e.innerHTML="",e.classList.remove("show")}),a.querySelectorAll("canvas").forEach(function(e){try{var t=e.getContext("2d");t&&t.clearRect(0,0,e.width,e.height)}catch(e){}}),n.forEach(function(e){var t=document.getElementById(e);t&&a.contains(t)&&(t.innerHTML="")}),a.querySelectorAll("img.preview").forEach(function(e){e.removeAttribute("src"),e.style.display="none"}),a.querySelectorAll("video").forEach(function(e){try{e.pause()}catch(e){}e.removeAttribute("src");try{e.load()}catch(e){}}),Object.keys(TK_RESET_HOOKS).forEach(function(e){if(a.querySelector("#"+e))try{TK_RESET_HOOKS[e]()}catch(e){}}),"function"==typeof window.tkToolReset)try{window.tkToolReset()}catch(e){}}document.querySelectorAll(".toolbox").forEach(function(e){e.querySelectorAll("input,select,textarea").forEach(function(e){"checkbox"===e.type||"radio"===e.type?e._tkInit={c:e.checked}:"SELECT"===e.tagName?e._tkInit={v:e.value,i:e.selectedIndex}:e._tkInit={v:e.value}});var t=e.querySelector(".tk-reset");if(t)t.addEventListener("click",function(){a(e)});else{var n=document.createElement("button");n.type="button",n.className="btn ghost tk-reset",n.textContent="Reset",n.addEventListener("click",function(){a(e)});var o=e.querySelectorAll(".btn");o.length?o[o.length-1].after(n):e.appendChild(n)}})}(),$("ck-file")){let e=null,t=!1;const n=()=>{if(!e)return $("ck-out").innerHTML="Please choose an image first.",void show($("ck-out"));if(t)return;t=!0;const n=$("ck-btn"),a=n.textContent;n.disabled=!0,n.textContent="Compressing…",$("ck-out").innerHTML="⏳ Compressing your image…",show($("ck-out"));const o=1024*parseInt($("ck-target").value,10),i=()=>{t=!1,n.disabled=!1,n.textContent=a};loadImg(e,t=>{const n=(e,n)=>{const a=document.createElement("canvas");a.width=Math.max(1,Math.round(t.naturalWidth*e)),a.height=Math.max(1,Math.round(t.naturalHeight*e));const i=a.getContext("2d");i.fillStyle="#ffffff",i.fillRect(0,0,a.width,a.height),i.drawImage(t,0,0,a.width,a.height);let r=.05,s=.95,l=null,c=0;const d=()=>{const e=(r+s)/2;a.toBlob(t=>{t?(c++,t.size<=o?(l=t,r=e):s=e,c<10&&s-r>.02?d():l?n(l):a.toBlob(e=>n(e&&e.size<=o?e:null),"image/jpeg",.05)):n(null)},"image/jpeg",e)};d()},a=t=>{if(i(),!t)return $("ck-out").innerHTML="Could not reach that size. Please try a larger target.",void show($("ck-out"));$("ck-out").innerHTML="<b>✅ Compressed size: "+fmtSize(t.size)+"</b> (target "+$("ck-target").value+" KB, saved "+Math.max(0,100-t.size/e.size*100).toFixed(0)+"%)<br>",show($("ck-out"));const n=document.createElement("a");n.download="compressed-"+$("ck-target").value+"kb-"+e.name.replace(/\.[^.]+$/,"")+".jpg",n.href=URL.createObjectURL(t),n.textContent="⬇ Download compressed image",n.className="btn alt",n.style.display="inline-block",n.style.marginTop="10px",n.style.fontSize="1.05rem",$("ck-out").appendChild(n),$("ck-out").scrollIntoView({behavior:"smooth",block:"nearest"})};n(1,e=>{e?a(e):n(.7,e=>{e?a(e):n(.5,a)})})},()=>{i(),$("ck-out").innerHTML=TK_IMG_ERR,show($("ck-out"))})};$("ck-file").onchange=t=>{const a=t.target.files[0];a&&(e=a,tkPreview(a,$("ck-prev")),$("ck-info").textContent="Original: "+a.name+" · "+fmtSize(a.size),n())},$("ck-target").onchange=()=>{e&&n()},$("ck-btn").onclick=n}if($("heic-file")){let e=null;$("heic-file").onchange=t=>{e=t.target.files[0]||null,e&&($("heic-info").textContent="Selected: "+e.name+" · "+fmtSize(e.size),$("heic-btn").click())},$("heic-btn").onclick=()=>{if(!e)return $("heic-out").innerHTML="Please choose a photo first (HEIC, JPG, PNG, WebP, GIF or BMP).",void show($("heic-out"));$("heic-out").innerHTML="Converting… big photos can take a few seconds.",show($("heic-out")),loadImg(e,t=>{const n=document.createElement("canvas");n.width=t.naturalWidth,n.height=t.naturalHeight;const a=n.getContext("2d");a.fillStyle="#ffffff",a.fillRect(0,0,n.width,n.height),a.drawImage(t,0,0),n.toBlob(t=>{if(!t)return void($("heic-out").innerHTML=TK_IMG_ERR);$("heic-out").innerHTML="<b>✅ Converted to JPG.</b> "+fmtSize(t.size)+"<br>";const n=document.createElement("img");n.src=URL.createObjectURL(t),n.alt="Converted JPG preview",n.style.cssText="max-width:100%;max-height:320px;border-radius:8px;margin-top:10px;display:block",$("heic-out").appendChild(n);const a=document.createElement("a");a.download=e.name.replace(/\.[^.]+$/,"")+".jpg",a.href=URL.createObjectURL(t),a.textContent="⬇ Download JPG",a.className="btn alt",a.style.display="inline-block",a.style.marginTop="10px",a.style.fontSize="1.05rem",$("heic-out").appendChild(a)},"image/jpeg",.92)},()=>{$("heic-out").innerHTML=TK_IMG_ERR,show($("heic-out"))})}}if($("qr-btn")&&($("qr-btn").onclick=()=>{const e=($("qr-text").value||"").trim();if(!e)return $("qr-out").innerHTML="Please type a link or text first.",void show($("qr-out"));const t=()=>{try{const t=qrcode(0,"M");t.addData(e),t.make();const n=parseInt($("qr-size").value,10),a=t.getModuleCount(),o=Math.floor(n/(a+8)),i=o*(a+8),r=document.createElement("canvas");r.width=i,r.height=i;const s=r.getContext("2d");s.fillStyle="#ffffff",s.fillRect(0,0,i,i),s.fillStyle="#000000";for(let e=0;e<a;e++)for(let n=0;n<a;n++)t.isDark(e,n)&&s.fillRect((n+4)*o,(e+4)*o,o,o);$("qr-out").innerHTML="<b>Your QR code is ready.</b><br>",r.style.maxWidth="100%",r.style.height="auto",$("qr-out").appendChild(r);const l=document.createElement("a");l.download="qr-code.png",l.href=r.toDataURL("image/png"),l.textContent="⬇ Download QR code PNG",l.className="btn alt",l.style.display="inline-block",l.style.marginTop="10px",$("qr-out").appendChild(document.createElement("br")),$("qr-out").appendChild(l),show($("qr-out"))}catch(e){$("qr-out").innerHTML="That text is too long for one QR code. Please shorten it and try again.",show($("qr-out"))}};if(window.qrcode)t();else{const e=document.createElement("script");e.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js",e.onload=t,e.onerror=()=>{$("qr-out").innerHTML="QR library could not load. Please check your connection and try again.",show($("qr-out"))},document.body.appendChild(e)}}),$("dc-btn")){const e=e=>e.toLocaleString("en-US",{maximumFractionDigits:2}),t=()=>{const t=parseFloat($("dc-price").value),n=parseFloat($("dc-off").value),a=parseFloat($("dc-tax").value)||0;if(!(t>0)||isNaN(n))return $("dc-out").innerHTML="Enter the original price and discount percent first.",void show($("dc-out"));const o=t*n/100,i=t-o,r=i*a/100,s=i+r;$("dc-out").innerHTML='<span class="big">Sale price: '+e(i)+"</span><br>You save: "+e(o)+" ("+n+"% off "+e(t)+")"+(a>0?"<br>Tax ("+a+"%): "+e(r)+"<br><b>Final price with tax: "+e(s)+"</b>":""),show($("dc-out"))};$("dc-btn").onclick=t,["dc-price","dc-off","dc-tax"].forEach(e=>{$(e).addEventListener("input",()=>{$("dc-price").value&&$("dc-off").value&&t()})})}!function(){var e=$("tk-process");if(e){var t=(location.pathname.match(/\/tools\/([^\/]+)\//)||[])[1];if(!(["compress-pdf","crop-pdf","organize-pdf","page-numbers","pdf-to-jpg","pdf-to-png","pdf-to-txt","remove-pages","rotate-pdf","watermark-pdf","edit-pdf","ocr-pdf","pdf-forms","pdf-to-pdfa","redact-pdf","scan-to-pdf"].indexOf(t)>-1)){var n=$("tk-out"),a=null,o=null,i=[],r=[],s=!1;if("organize-pdf"===t&&$("og-file")){var l=function(){var e=$("og-list");a?(e.innerHTML=a.map(function(e,t){return'<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><span style="flex:1">Page '+(e+1)+'</span><button type="button" class="btn alt" data-og="up" data-i="'+t+'">↑</button><button type="button" class="btn alt" data-og="down" data-i="'+t+'">↓</button><button type="button" class="btn alt" data-og="del" data-i="'+t+'">✕</button></div>'}).join(""),e.querySelectorAll("button").forEach(function(e){e.onclick=function(){var t=+e.dataset.i;if("del"===e.dataset.og)a.splice(t,1);else if("up"===e.dataset.og&&t>0){var n=a[t-1];a[t-1]=a[t],a[t]=n}else if("down"===e.dataset.og&&t<a.length-1){var o=a[t+1];a[t+1]=a[t],a[t]=o}l()}})):e.innerHTML=""};$("og-file").onchange=async function(){var e=x("og-file");if(e)try{o=await L(e),a=o.getPageIndices(),l()}catch(e){w("Could not read that PDF.")}},$("og-add").onchange=async function(){var e=x("og-add");if(e&&o)try{var t=await L(e);(await o.copyPages(t,t.getPageIndices())).forEach(function(e){o.addPage(e)}),a=o.getPageIndices(),l(),w("Pages added. Reorder or delete, then press Organize PDF.")}catch(e){w("Could not add pages from that PDF.")}}}if("scan-to-pdf"===t){var c=function(e){Array.prototype.forEach.call(e,function(e){i.push(e)}),$("sp-list").textContent=i.length?i.length+" page(s) ready: "+i.map(function(e){return e.name}).join(", "):"No pages yet — add photos or take a scan."};$("sp-file")&&($("sp-file").onchange=function(e){c(e.target.files)}),$("sp-camera")&&($("sp-camera").onchange=function(e){c(e.target.files)}),$("sp-add")&&($("sp-add").onclick=function(){$("sp-file").click()})}if("edit-pdf"===t&&$("ep-file")&&($("ep-file").onchange=async function(){var e=x("ep-file");if(e)try{var t=await F(e,1,1.2),n=$("ep-canvas");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),n.style.display="block"}catch(e){}}),"redact-pdf"===t){var d=async function(){var e=x("rd-file");if(e)try{var t=await F(e,parseInt($("rd-page").value)||1,1.5),n=$("rd-canvas");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),n.style.display="block",$("rd-hint").style.display="block"}catch(e){w("Could not preview that PDF.")}};$("rd-file")&&($("rd-file").onchange=d),$("rd-page")&&($("rd-page").onchange=d);var u=$("rd-canvas"),p=null;if(u){var h=function(e){var t=u.getBoundingClientRect();return{x:(e.clientX-t.left)*u.width/t.width,y:(e.clientY-t.top)*u.height/t.height}};u.addEventListener("pointerdown",function(e){p=h(e)}),u.addEventListener("pointerup",function(e){if(p){var t=h(e),n={page:parseInt($("rd-page").value)||1,x:Math.min(p.x,t.x),y:Math.min(p.y,t.y),w:Math.abs(t.x-p.x),h:Math.abs(t.y-p.y),cw:u.width,ch:u.height};if(n.w>5&&n.h>5){r.push(n);var a=u.getContext("2d");a.fillStyle="#000",a.fillRect(n.x,n.y,n.w,n.h),$("rd-count").textContent=r.length+" area(s) marked."}p=null}})}$("rd-clear")&&($("rd-clear").onclick=function(){r=[],$("rd-count").textContent="No areas marked yet.",d()})}if("sign-pdf"===t&&$("sg-canvas")){var m=$("sg-canvas"),g=m.getContext("2d");g||(g={beginPath:function(){},moveTo:function(){},lineTo:function(){},stroke:function(){},clearRect:function(){}}),g.lineWidth=2.5,g.lineCap="round";var f=!1,b=function(e){var t=m.getBoundingClientRect();return{x:(e.clientX-t.left)*m.width/t.width,y:(e.clientY-t.top)*m.height/t.height}};m.addEventListener("pointerdown",function(e){f=!0;var t=b(e);g.beginPath(),g.moveTo(t.x,t.y)}),m.addEventListener("pointermove",function(e){if(f){var t=b(e);g.lineTo(t.x,t.y),g.stroke(),s=!0}}),m.addEventListener("pointerup",function(){f=!1}),$("sg-clear")&&($("sg-clear").onclick=function(){g.clearRect(0,0,m.width,m.height),s=!1})}"pdf-forms"===t&&$("pf-file")&&($("pf-file").onchange=async function(){var e=x("pf-file");if(e)try{var t=(await L(e)).getForm().getFields();if(!t.length)return $("pf-fields").innerHTML="No fillable fields found in this PDF.",void($("pf-builtin").style.display="block");$("pf-builtin").style.display="none",$("pf-fields").innerHTML=t.map(function(e,t){return"<label>"+e.getName()+'</label><input type="text" data-pf="'+t+'" placeholder="Enter value">'}).join("")}catch(e){$("pf-fields").textContent="Could not read that PDF form."}}),e.onclick=async function(){e.disabled=!0,w("Working… please wait.");try{var n,l,c,d,u;switch(t){case"compress-pdf":l=k("cmp-file"),(c=await L(l)).setTitle(""),c.setAuthor(""),c.setSubject(""),c.setProducer("GetToolKaro"),c.setCreator("GetToolKaro");var p=await c.save({useObjectStreams:!0});w("<b>Done!</b> Original: "+fmtSize(l.size)+" → Compressed: "+fmtSize(p.length)+" (saved "+Math.max(0,100-p.length/l.size*100).toFixed(0)+"%)."),y(new Blob([p],{type:"application/pdf"}),C(l)+"-compressed.pdf");break;case"rotate-pdf":l=k("rt-file"),c=await L(l),n=await T(),c.getPages().forEach(function(e){e.setRotation(n.degrees((e.getRotation().angle+parseInt($("rt-angle").value))%360))}),await M(c,C(l)+"-rotated.pdf");break;case"remove-pages":l=k("rp-file"),c=await L(l);var h={};($("rp-pages").value||"").split(",").forEach(function(e){var t=(e=e.trim()).match(/^(\d+)\s*-\s*(\d+)$/);if(t)for(var n=+t[1];n<=+t[2];n++)h[n]=1;else/^\d+$/.test(e)&&(h[+e]=1)});var m=c.getPageIndices().filter(function(e){return!h[e+1]});if(!m.length)throw new Error("That would remove every page. Please check the page numbers.");var g=await(await T()).PDFDocument.create();(await g.copyPages(c,m)).forEach(function(e){g.addPage(e)}),await M(g,C(l)+"-pages-removed.pdf",m.length+" page(s) kept.");break;case"crop-pdf":l=k("cr-file"),c=await L(l);var f=parseFloat($("cr-top").value)||0,b=parseFloat($("cr-right").value)||0,x=parseFloat($("cr-bottom").value)||0,S=parseFloat($("cr-left").value)||0;c.getPages().forEach(function(e){var t=e.getSize();e.setCropBox(S,x,Math.max(10,t.width-S-b),Math.max(10,t.height-f-x))}),await M(c,C(l)+"-cropped.pdf");break;case"page-numbers":l=k("pn-file"),c=await L(l),n=await T();var B=await c.embedFont(n.StandardFonts.Helvetica),P=$("pn-pos").value;c.getPages().forEach(function(e,t){var a=e.getSize(),o=String(t+1),i=B.widthOfTextAtSize(o,11),r=P.indexOf("left")>-1?36:P.indexOf("right")>-1?a.width-36-i:(a.width-i)/2,s=0===P.indexOf("top")?a.height-30:24;e.drawText(o,{x:r,y:s,size:11,font:B,color:n.rgb(.2,.2,.2)})}),await M(c,C(l)+"-numbered.pdf");break;case"watermark-pdf":l=k("wm-file"),c=await L(l),n=await T();var H=await c.embedFont(n.StandardFonts.HelveticaBold),R=$("wm-text").value||"GetToolKaro",D=parseFloat($("wm-opacity").value)||.3,j=$("wm-pos").value;c.getPages().forEach(function(e){var t=e.getSize(),a="center"===j||"diagonal"===j?48:16,o=H.widthOfTextAtSize(R,a),i=(t.width-o)/2,r=t.height/2,s=0;"diagonal"===j?s=35:"top-left"===j?(i=36,r=t.height-50):"top-right"===j?(i=t.width-36-o,r=t.height-50):"bottom-left"===j?(i=36,r=36):"bottom-right"===j&&(i=t.width-36-o,r=36),e.drawText(R,{x:i,y:r,size:a,font:H,color:n.rgb(.5,.5,.5),opacity:D,rotate:n.degrees(s)})}),await M(c,C(l)+"-watermarked.pdf");break;case"edit-pdf":l=k("ep-file"),c=await L(l),n=await T();var z=await c.embedFont(n.StandardFonts.Helvetica),A=Math.min(Math.max(1,parseInt($("ep-page").value)||1),c.getPageCount()),U=c.getPages()[A-1],O=U.getSize(),N=$("ep-text").value||"",q=parseFloat($("ep-size").value)||18,_=z.widthOfTextAtSize(N,q),K=$("ep-pos").value,G=36,W=O.height-50;"tr"===K?G=O.width-36-_:"bl"===K?W=36:"br"===K?(G=O.width-36-_,W=36):"c"===K&&(G=(O.width-_)/2,W=O.height/2),U.drawText(N,{x:G,y:W,size:q,font:z,color:n.rgb(.1,.1,.1)}),await M(c,C(l)+"-edited.pdf");break;case"sign-pdf":l=k("sg-file"),c=await L(l),n=await T();var Y=c.getPages()[c.getPageCount()-1],J=Y.getSize();if(s){var X=await c.embedPng($("sg-canvas").toDataURL("image/png"));Y.drawImage(X,{x:J.width-220,y:40,width:180,height:67})}else{var V=await c.embedFont(n.StandardFonts.HelveticaOblique);Y.drawText($("sg-name").value||"Signed",{x:J.width-220,y:60,size:22,font:V,color:n.rgb(.1,.1,.4)})}await M(c,C(l)+"-signed.pdf","Signature placed on the last page.");break;case"organize-pdf":if(!o||!a||!a.length)throw new Error("Please choose a PDF first.");var Z=await(await T()).PDFDocument.create();(await Z.copyPages(o,a)).forEach(function(e){Z.addPage(e)}),await M(Z,"organized.pdf",a.length+" page(s) in your chosen order.");break;case"scan-to-pdf":if(!i.length)throw new Error("Please add at least one photo first.");for(n=await T(),c=await n.PDFDocument.create(),u=0;u<i.length;u++){var Q=await new Promise(function(e,t){loadImg(i[u],e,t)}),ee=document.createElement("canvas");ee.width=Q.naturalWidth,ee.height=Q.naturalHeight;var te=ee.getContext("2d");te.fillStyle="#fff",te.fillRect(0,0,ee.width,ee.height),te.drawImage(Q,0,0);var ne=await c.embedJpg(ee.toDataURL("image/jpeg",.9)),ae=595*ee.height/ee.width;c.addPage([595,ae]).drawImage(ne,{x:0,y:0,width:595,height:ae})}await M(c,"scan.pdf",i.length+" page(s) created.");break;case"pdf-to-pdfa":l=k("pa-file"),c=await L(l),$("pa-title").value&&c.setTitle($("pa-title").value),$("pa-author").value&&c.setAuthor($("pa-author").value),c.setProducer("GetToolKaro PDF/A"),c.setCreator("GetToolKaro"),await M(c,C(l)+"-pdfa.pdf","Saved with PDF/A-style metadata.");break;case"pdf-forms":l=k("pf-file"),c=await L(l),n=await T();var oe=c.getForm(),ie=oe.getFields();if(ie.length){document.querySelectorAll("[data-pf]").forEach(function(e){var t=ie[+e.dataset.pf];try{"PDFTextField"===t.constructor.name&&t.setText(e.value)}catch(e){}});try{oe.flatten()}catch(e){}await M(c,C(l)+"-filled.pdf")}else{var re=await c.embedFont(n.StandardFonts.Helvetica),se=c.getPages()[0],le=se.getSize();[["Full name: ",$("pf-name").value],["Date: ",$("pf-date").value],["Signature: ",$("pf-sign").value]].forEach(function(e,t){e[1]&&se.drawText(e[0]+e[1],{x:48,y:le.height-70-26*t,size:13,font:re})}),await M(c,C(l)+"-filled.pdf")}break;case"redact-pdf":l=k("rd-file"),c=await L(l),n=await T(),r.forEach(function(e){var t=c.getPages()[e.page-1];if(t){var a=t.getSize();t.drawRectangle({x:e.x/e.cw*a.width,y:a.height-(e.y+e.h)/e.ch*a.height,width:e.w/e.cw*a.width,height:e.h/e.ch*a.height,color:n.rgb(0,0,0)})}});var ce=($("rd-words").value||"").split(",").map(function(e){return e.trim().toLowerCase()}).filter(Boolean);if(ce.length){var de=await E(),ue=await de.getDocument({data:await l.arrayBuffer(),isEvalSupported:false}).promise;for(u=1;u<=ue.numPages;u++){var pe=await ue.getPage(u),he=(pe.getViewport({scale:1}),await pe.getTextContent()),me=c.getPages()[u-1];he.items.forEach(function(e){var t=e.str.toLowerCase();ce.forEach(function(a){var o=t.indexOf(a);if(!(o<0)){var i=e.transform[4]+e.width*o/Math.max(1,e.str.length);me.drawRectangle({x:i-1,y:e.transform[5]-2,width:e.width*a.length/Math.max(1,e.str.length)+2,height:(e.height||10)+4,color:n.rgb(0,0,0)})}})})}}if(!r.length&&!ce.length)throw new Error("Mark an area on the page or type words to redact first.");await M(c,C(l)+"-redacted.pdf");break;case"compare-pdf":var ge=k("cp-a"),fe=k("cp-b"),be=(await I(ge)).join("\n"),we=(await I(fe)).join("\n"),ye=be.split("\n").map(function(e){return e.trim()}).filter(Boolean),ve=we.split("\n").map(function(e){return e.trim()}).filter(Boolean),xe={},ke={};ve.forEach(function(e){xe[e]=1}),ye.forEach(function(e){ke[e]=1});var $e=ye.filter(function(e){return!xe[e]}),Te=ve.filter(function(e){return!ke[e]});w("<b>Comparison done.</b> PDF 1: "+ye.length+" text lines · PDF 2: "+ve.length+" text lines.<br>Lines only in PDF 1: "+$e.length+" · Lines only in PDF 2: "+Te.length+($e.length||Te.length?"":"<br>The text of both PDFs is identical.")),y(new Blob(["ONLY IN PDF 1 ("+ge.name+"):\n"+$e.join("\n")+"\n\nONLY IN PDF 2 ("+fe.name+"):\n"+Te.join("\n")],{type:"text/plain"}),"pdf-comparison.txt");break;case"pdf-to-txt":l=k("pt-file"),w("<b>Done!</b> Text extracted from "+(d=await I(l)).length+" page(s)."),y(new Blob([d.join("\n\n--- Page break ---\n\n")],{type:"text/plain"}),C(l)+".txt");break;case"pdf-to-markdown":l=k("pmd-file");var Ee=(d=await I(l)).map(function(e,t){return"## Page "+(t+1)+"\n\n"+e}).join("\n\n");w("<b>Done!</b> Markdown created from "+d.length+" page(s)."),y(new Blob([Ee],{type:"text/markdown"}),C(l)+".md");break;case"pdf-to-jpg":case"pdf-to-png":l=k("pdf-to-jpg"===t?"pj-file":"pp-file");var Le=await E(),Me=await Le.getDocument({data:await l.arrayBuffer(),isEvalSupported:false}).promise;for(w("<b>Done!</b> "+Me.numPages+" page image(s) ready below."),u=1;u<=Me.numPages;u++){var Ce=await F(l,u,2),Ie=await new Promise(function(e){Ce.toBlob(e,"pdf-to-jpg"===t?"image/jpeg":"image/png",.92)});y(Ie,C(l)+"-page-"+u+("pdf-to-jpg"===t?".jpg":".png"))}break;case"pdf-to-excel":l=k("pe-file"),await v("XLSX"),d=await I(l);var Fe=XLSX.utils.book_new();d.forEach(function(e,t){var n=e.split("\n").map(function(e){return e.split(/\s{2,}|\t/)});XLSX.utils.book_append_sheet(Fe,XLSX.utils.aoa_to_sheet(n),"Page "+(t+1))}),w("<b>Done!</b> Excel file created with one sheet per page."),y(new Blob([XLSX.write(Fe,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),C(l)+".xlsx");break;case"excel-to-pdf":l=k("ep-file"),await v("XLSX"),n=await T();var Se=XLSX.read(await l.arrayBuffer());c=await n.PDFDocument.create();var Be=await c.embedFont(n.StandardFonts.Helvetica);Se.SheetNames.forEach(function(e){var t=XLSX.utils.sheet_to_json(Se.Sheets[e],{header:1}),n=c.addPage([595,842]),a=800;n.drawText(e,{x:40,y:a,size:14,font:Be}),a-=24,t.forEach(function(e){a<50&&(n=c.addPage([595,842]),a=800),n.drawText(e.map(function(e){return String(null==e?"":e)}).join("  |  ").slice(0,110),{x:40,y:a,size:9,font:Be}),a-=15})}),await M(c,C(l)+".pdf");break;case"word-to-pdf":l=k("wp-file"),await v("mammoth"),n=await T();var Pe=await mammoth.extractRawText({arrayBuffer:await l.arrayBuffer()});c=await n.PDFDocument.create();var He=await c.embedFont(n.StandardFonts.Helvetica),Re=c.addPage([595,842]),De=800;Pe.value.split("\n").forEach(function(e){var t=e.split(" "),n="",a=function(){De<50&&(Re=c.addPage([595,842]),De=800),Re.drawText(n,{x:48,y:De,size:11,font:He}),De-=16,n=""};t.forEach(function(e){(n+" "+e).length>95&&a(),n=n?n+" "+e:e}),a(),De-=6}),await M(c,C(l)+".pdf");break;case"html-to-pdf":var je=$("ht-input").value;if(!je.trim())throw new Error("Paste your HTML code first.");await v("html2canvas"),await v("jspdf");var ze=document.createElement("div");ze.style.cssText="position:fixed;left:-9999px;top:0;width:794px;background:#fff;padding:24px;color:#000",ze.innerHTML=je,document.body.appendChild(ze);var Ae=await html2canvas(ze,{scale:2});ze.remove();var Ue=new jspdf.jsPDF("p","mm","a4"),Oe=210*Ae.height/Ae.width;Ue.addImage(Ae.toDataURL("image/jpeg",.92),"JPEG",0,0,210,Math.min(Oe,297)),w("<b>Done!</b> Your HTML is now a PDF."),y(Ue.output("blob"),"html-to-pdf.pdf");break;case"pdf-to-powerpoint":l=k("pp-file"),await v("PptxGenJS");var Ne=await E(),qe=await Ne.getDocument({data:await l.arrayBuffer(),isEvalSupported:false}).promise,_e=new PptxGenJS;for(u=1;u<=qe.numPages;u++){var Ke=await F(l,u,1.5);_e.addSlide().addImage({data:Ke.toDataURL("image/jpeg",.85),x:0,y:0,w:10,h:5.63})}w("<b>Done!</b> "+qe.numPages+" slide(s) created."),y(await _e.write({outputType:"blob"}),C(l)+".pptx");break;case"ocr-pdf":l=k("oc-file"),window.Tesseract||await(et="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",new Promise(function(e,t){var n=document.createElement("script");n.src=et,n.onload=e,n.onerror=t,document.body.appendChild(n)}));var Ge=await E(),We=await Ge.getDocument({data:await l.arrayBuffer(),isEvalSupported:false}).promise,Ye=Math.min(5,We.numPages),Je="";for(n=await T(),c=await n.PDFDocument.create(),u=1;u<=Ye;u++){w("Reading page "+u+" of "+Ye+"…");var Xe=await F(l,u,2),Ve=await Tesseract.recognize(Xe,$("oc-lang").value);Je+="\n\n--- Page "+u+" ---\n"+Ve.data.text;var Ze=await c.embedJpg(Xe.toDataURL("image/jpeg",.85)),Qe=595*Xe.height/Xe.width;c.addPage([595,Qe]).drawImage(Ze,{x:0,y:0,width:595,height:Qe})}$("oc-text").value=Je.trim(),await M(c,C(l)+"-ocr.pdf","Text from "+Ye+" page(s) is in the box below.");break;default:throw new Error("This tool is not available right now.")}}catch(e){w("⚠️ "+(e&&e.message?e.message:"Something went wrong. Please try again."))}var et;e.disabled=!1}}}function w(e){n.innerHTML=e,show(n)}function y(e,t){var a=document.createElement("a");a.href=URL.createObjectURL(e),a.download=t,a.textContent="⬇ Download "+t,a.className="btn alt",a.style.display="inline-block",a.style.marginTop="10px",n.appendChild(document.createElement("br")),n.appendChild(a)}function v(e,t){return new Promise(function(n,a){var o=0,i=setInterval(function(){window[e]?(clearInterval(i),n(window[e])):(o+=200)>(t||15e3)&&(clearInterval(i),a(new Error(e+" did not load")))},200)})}function x(e){var t=$(e);return t&&t.files&&t.files[0]}function k(e){var t=x(e);if(!t)throw new Error("Please choose a file first.");return t}async function T(){return v("PDFLib")}async function E(){var e=await v("pdfjsLib");return e.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js",e}async function L(e){return(await T()).PDFDocument.load(await e.arrayBuffer(),{ignoreEncryption:!0})}async function M(e,t,n){var a=await e.save({useObjectStreams:!0});w("<b>Done!</b> "+(n||"")),y(new Blob([a],{type:"application/pdf"}),t)}function C(e){return e.name.replace(/\.[^.]+$/,"")}async function I(e){for(var t=await E(),n=await t.getDocument({data:await e.arrayBuffer(),isEvalSupported:false}).promise,a=[],o=1;o<=n.numPages;o++){var i=await n.getPage(o),r=await i.getTextContent(),s={},l=[];r.items.forEach(function(e){var t=Math.round(e.transform[5]);s[t]||(s[t]=[],l.push(t)),s[t].push(e.str)}),l.sort(function(e,t){return t-e}),a.push(l.map(function(e){return s[e].join(" ")}).join("\n"))}return a}async function F(e,t,n){var a=await E(),o=await a.getDocument({data:await e.arrayBuffer(),isEvalSupported:false}).promise,i=await o.getPage(Math.min(Math.max(1,t),o.numPages)),r=i.getViewport({scale:n||1.5}),s=document.createElement("canvas");return s.width=r.width,s.height=r.height,await i.render({canvasContext:s.getContext("2d"),viewport:r}).promise,s}}();

/* Feature branch tool fixes merged over main engine: changed handlers rebind after cloning elements to drop main listeners. */
(function(){try{['ab-go','age-btn','bmi-btn','br-copy','br-go','cp-copy','cp-file','days-btn','dn-go','emi-btn','hw-dl','hw-go','i2p-btn','ic-btn','ic-file','idl-btn','ii-dl','ii-file','ir-btn','ir-file','iv-btn','iv-file','jc-c2j','jc-copy','jc-dl','jc-j2c','lb-copy','lb-go','ld-dl','ld-file','ld-range','lg-go','mc-copy','mc-dec','mc-enc','np-clear','np-dl','pct-btn','pw-btn','pw-copy','pw2-btn','rd-clear','rd-file','rd-page','rt-go','sa-btn','sc-btn','stc-btn','tb-copy','tb-dec','tb-enc','tk-process','uc-btn','ue-copy','ue-dec','ue-enc','uz-file','wc-clear','wh-go','wx-btn'].forEach(function(id){var el=document.getElementById(id);if(!el||!el.parentNode)return;var c=el.cloneNode(true);if(el.value!==undefined)c.value=el.value;if(el.checked!==undefined)c.checked=el.checked;el.parentNode.replaceChild(c,el);});
function $(id){return document.getElementById(id)}
function show(el){if(el)el.classList.add('show')}
function tkEscapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function feedback(id,message){
  const out=$(id);
  out.textContent=message;
  show(out);
}
function validDomain(host){
  return host.length<=253 && host.includes('.') && host.split('.').every(
    part=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part)
  );
}
function publicLink(value){
  try{
    const u=new URL(value);
    return /^https?:$/.test(u.protocol) && !u.username && !u.password &&
      validDomain(u.hostname) && !/^(?:\d+\.){3}\d+$|\.(?:local|localhost|internal)$/i.test(u.hostname);
  }catch{return false;}
}

// Clear examples while preserving restored drafts.
(function(){try{document.querySelectorAll('.toolbox input,.toolbox textarea').forEach(function(el){
  var t=(el.getAttribute('type')||'text').toLowerCase();
  if(el.closest('.toolbox')?.querySelector('#cv-name,#ja-name,#np-in')||el.readOnly||['hidden','file','checkbox','radio','color','range','submit','button'].indexOf(t)>-1)return;
  el.value='';
});}catch(e){}})();


/* ---------- Reset registry (Dec 2026): per-tool reset hooks register here ---------- */
var TK_RESET_HOOKS={};


/* Calculator layout (2026-12-17): inputs panel + results panel inside each
   calculator toolbox. Layout only — every calculation stays in its original
   handler. Related tools are NOT moved into the toolbox. */
(function(){try{
 var calcs=['age-calculator','bmi-calculator','percentage-calculator','loan-calculator','profit-calculator','days-calculator','step-counter','building-estimator','house-budget','expenditure-calculator','root-calculator','log-calculator','audiobook-speed-calculator','health-checker','currency-converter','usd-to-pkr','gbp-to-pkr','unit-converter','weather-converter'];
 var slug=(location.pathname.match(/\/tools\/([^\/]+)\//)||[])[1];
 if(calcs.indexOf(slug)===-1)return;
 document.querySelectorAll('.toolbox').forEach(function(box){
   if(box.classList.contains('calc-layout'))return;
   var result=box.querySelector('.result');
   if(!result)return;
   var inputs=document.createElement('div');inputs.className='calc-inputs';
   Array.prototype.slice.call(box.childNodes).forEach(function(n){if(n!==result)inputs.appendChild(n);});
   var results=document.createElement('div');results.className='calc-results';
   results.innerHTML='<div class="calc-results-head">Your result</div><p class="calc-placeholder">Enter your values, then press the calculate button. Your result will appear here.</p>';
   results.appendChild(result);
   var bar=document.createElement('div');bar.className='calc-bar';bar.innerHTML='<div class="calc-bar-fill"></div>';results.appendChild(bar);
   box.appendChild(inputs);box.appendChild(results);
   box.classList.add('calc-layout');
   result.setAttribute('role','status');result.setAttribute('aria-live','polite');
   if(window.MutationObserver){
     new MutationObserver(function(){
       var m=(result.textContent||'').match(/(\d+(?:\.\d+)?)\s*%/);
       if(m){var v=Math.max(0,Math.min(100,parseFloat(m[1])));bar.style.display='block';bar.firstChild.style.width=v+'%';}
     }).observe(result,{childList:true,characterData:true,subtree:true});
   }
 });
}catch(e){}})();
if($('wc-input')){
  const inp=$('wc-input');
  const upd=()=>{
    const t=inp.value;
    try { sessionStorage.setItem('word-draft',t); } catch {}
    const words=t.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu)||[];
    const segments=Intl.Segmenter ? new Intl.Segmenter().segment(t) : t;
    let chars=0, noSpace=0;
    for(const part of segments){chars++;if(!/^\s+$/u.test(part.segment||part))noSpace++;}
    const sents=(t.match(/[.!?]+(\s|$)/g)||[]).length;
    const paras=t.split(/\n\s*\n/).filter(s=>s.trim()).length;
    $('wc-words').textContent=words.length;
    $('wc-chars').textContent=chars;
    $('wc-nospace').textContent=noSpace;
    $('wc-sents').textContent=t.trim()?sents:0;
    $('wc-paras').textContent=t.trim()?paras:0;
    $('wc-read').textContent=Math.max(0,Math.round(words.length/200*60))+' sec';
    // keyword density: top 5 words (len>2)
    const freq=Object.create(null);
    words.forEach(w=>{const k=w.toLowerCase().replace(/[^\p{L}\p{M}\p{N}']/gu,'');if(k.length>2)freq[k]=(freq[k]||0)+1});
    const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5);
    $('wc-density').innerHTML=words.length&&top.length?('<b>Top keywords:</b> '+top.map(([w,c])=>w+' — '+c+'× ('+(c/words.length*100).toFixed(1)+'%)').join(' · ')):'';
  };
  try { inp.value=sessionStorage.getItem('word-draft')||''; } catch {}
  inp.addEventListener('input',upd);upd();
  $('wc-clear').onclick=()=>{inp.value='';upd()};
}
if($('age-btn')){
  $('age-btn').onclick=()=>{
    const v=$('age-dob').value; if(!v)return feedback('age-out','Choose your date of birth.');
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
if($('bmi-btn')){
  $('bmi-btn').onclick=()=>{
    const w=parseFloat($('bmi-w').value), h=parseFloat($('bmi-h').value)/100;
    if(!(w>0 && h>0))return feedback('bmi-out','Enter a positive weight and height.');
    const bmi=w/(h*h);
    let cat=bmi<18.5?'Underweight':bmi<25?'Normal (healthy)':bmi<30?'Overweight':'Obese';
    $('bmi-out').innerHTML='<b>Your BMI:</b> '+bmi.toFixed(1)+' — <b>'+cat+'</b><br>Healthy weight range for your height: '+(18.5*h*h).toFixed(1)+' kg – '+(24.9*h*h).toFixed(1)+' kg';
    show($('bmi-out'));
  };
}
if($('pct-btn')){
  $('pct-btn').onclick=()=>{
    const mode=$('pct-mode').value, a=parseFloat($('pct-a').value), b=parseFloat($('pct-b').value);
    if(!Number.isFinite(a)||!Number.isFinite(b))return feedback('pct-out','Enter both numbers.');
    if((mode==='iswhat' && b===0)||(mode==='change' && a===0))return feedback('pct-out','The reference value cannot be zero.');
    let r='';
    if(mode==='of')r=a+'% of '+b+' = <b>'+(a/100*b).toLocaleString()+'</b>';
    if(mode==='iswhat')r=a+' is <b>'+(a/b*100).toFixed(2)+'%</b> of '+b;
    if(mode==='change'){const ch=(b-a)/a*100;r='Change from '+a+' to '+b+' = <b>'+(ch>=0?'+':'')+ch.toFixed(2)+'%</b>'}
    $('pct-out').innerHTML=r;show($('pct-out'));
  };
}
if($('emi-btn')){
  $('emi-btn').onclick=()=>{
    const P=parseFloat($('emi-p').value), annual=parseFloat($('emi-r').value), months=parseInt($('emi-n').value);
    if(!(P>0 && annual>=0 && months>0 && Number.isInteger(Number($('emi-n').value))))return feedback('emi-out','Enter a positive loan, a nonnegative rate and whole months.');
    const r=annual/1200;
    const emi=r===0?P/months:P*r/(-Math.expm1(-months*Math.log1p(r)));
    const total=emi*months;
    $('emi-out').innerHTML='<b>Monthly EMI:</b> '+emi.toFixed(2)+'<br><b>Total payment:</b> '+total.toFixed(2)+'<br><b>Total interest:</b> '+(total-P).toFixed(2);
    show($('emi-out'));
  };
}
if($('uc-btn')){
  const units={
    length:{base:'m',items:{Millimetres:0.001,Centimetres:0.01,Metres:1,Kilometres:1000,Inches:0.0254,Feet:0.3048,Yards:0.9144,Miles:1609.344}},
    weight:{base:'kg',items:{Grams:0.001,Kilograms:1,Tonnes:1000,Ounces:0.0283495,Pounds:0.453592,Stones:6.35029}},
    area:{base:'m2',items:{'Sq. Metres':1,'Sq. Feet':0.092903,'Sq. Yards':0.836127,Acres:4046.86,Hectares:10000,'Sq. Kilometres':1e6}}
  };
  const cat=$('uc-cat'), from=$('uc-from'), to=$('uc-to');
  const fill=()=>{$('uc-temp-row').style.display=cat.value==='temp'?'':'none';$('uc-main-row').style.display=cat.value==='temp'?'none':'';if(!units[cat.value])return;const items=Object.keys(units[cat.value].items);from.innerHTML=items.map(u=>'<option>'+u+'</option>').join('');to.innerHTML=items.map(u=>'<option>'+u+'</option>').join('');to.selectedIndex=items.length>1?1:0;};
  cat.onchange=fill;fill();
  $('uc-btn').onclick=()=>{
    if(!units[cat.value]&&cat.value!=='temp')return;
    const v=parseFloat($('uc-val').value); if(!Number.isFinite(v))return feedback('uc-out','Enter a number to convert.');
    let out;
    if(cat.value==='temp'){
      const f=$('uc-tfrom').value,t=$('uc-tto').value;
      let c=f==='Celsius'?v:f==='Fahrenheit'?(v-32)*5/9:v-273.15;
      if(c < -273.1500001)return feedback('uc-out','Temperature cannot be lower than absolute zero.');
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
if($('days-btn')){
  $('days-btn').onclick=()=>{
    const a=$('days-a').value,b=$('days-b').value; if(!a||!b)return feedback('days-out','Choose both dates.');
    const d1=new Date(a+'T00:00:00'),d2=new Date(b+'T00:00:00');
    const diff=Math.round((d2-d1)/864e5);
    const abs=Math.abs(diff);
    $('days-out').innerHTML='<b>'+abs.toLocaleString()+' days</b> '+(diff<0?'(first date is later) ':'')+'<br>= '+(abs/7).toFixed(1)+' weeks · ≈ '+(abs/30.44).toFixed(1)+' months · ≈ '+(abs/365.25).toFixed(2)+' years';
    show($('days-out'));
  };
}
if($('pw-btn')){
  const gen=()=>{
    const len=Number($('pw-len').value);
    $('pw-copy').style.display='none';
    if(!Number.isInteger(len)||len<6||len>64)return feedback('pw-out','Choose a length from 6 to 64.');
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
  $('pw-btn').onclick=gen;
}
if($('ic-file')){
  let cur=null;
  $('ic-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;$('ic-prev').src=URL.createObjectURL(f);$('ic-prev').style.display='block';$('ic-info').textContent='Original: '+f.name+' · '+fmtSize(f.size)};
  $('ic-btn').onclick=()=>{
    if(!$('ic-file').files.length||!cur)return feedback('ic-out','Choose an image first.');
    const selected=cur;
    loadImg(selected,img=>{
      const q=parseFloat($('ic-q').value);
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      const ctx=c.getContext('2d');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      ctx.drawImage(img,0,0);
      c.toBlob(b=>{
        if(!b||$('ic-file').files[0]!==selected)return;
        $('ic-out').textContent='JPEG size: '+fmtSize(b.size)+(b.size>=cur.size?' — keep the smaller original.':' (saved '+(100-b.size/cur.size*100).toFixed(0)+'%)')+' Transparency becomes white.';
        show($('ic-out'));
        const a=document.createElement('a');a.download='compressed-'+cur.name.replace(/\.[^.]+$/,'')+'.jpg';a.href=URL.createObjectURL(b);a.textContent='⬇ Download compressed image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
        $('ic-out').appendChild(document.createElement('br'));$('ic-out').appendChild(a);
      },'image/jpeg',q);
    });
  };
}
if($('ir-file')){
  let cur=null;
  $('ir-file').onchange=e=>{const f=e.target.files[0];if(!f)return;cur=f;loadImg(f,img=>{$('ir-w').value=img.naturalWidth;$('ir-h').value=img.naturalHeight;$('ir-info').textContent='Original: '+img.naturalWidth+' × '+img.naturalHeight+' px · '+fmtSize(f.size)})};
  $('ir-btn').onclick=()=>{
    if(!$('ir-file').files.length||!cur)return feedback('ir-out','Choose an image first.');
    loadImg(cur,img=>{
      const w=Number($('ir-w').value),h=Number($('ir-h').value);
      if(![w,h].every(v=>Number.isInteger(v)&&v>0&&v<=16384)||w*h>24000000)
        return feedback('ir-out','Enter positive whole dimensions up to 16,384 pixels per side and 24 megapixels total.');
      const c=document.createElement('canvas');c.width=w;c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      $('ir-out').innerHTML='<b>Resized to '+w+' × '+h+' px.</b> ';show($('ir-out'));
      const a=document.createElement('a');a.download='resized-image.png';a.href=c.toDataURL('image/png');a.textContent='⬇ Download resized image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
      $('ir-out').appendChild(a);
    });
  };
}
if($('iv-file')){
  let cur=null;
  $('iv-file').onchange=e=>{cur=e.target.files[0]||null;if(cur)$('iv-info').textContent='Selected: '+cur.name+' · '+fmtSize(cur.size)};
  $('iv-btn').onclick=()=>{
    if(!$('iv-file').files.length||!cur)return feedback('iv-out','Choose an image first.');
    const type=$('iv-type').value, ext=type.split('/')[1].replace('jpeg','jpg');
    loadImg(cur,img=>{
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      const ctx=c.getContext('2d');
      if(type==='image/jpeg'){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height)}
      ctx.drawImage(img,0,0);
      $('iv-out').innerHTML='<b>Converted to '+ext.toUpperCase()+'.</b> '+(type==='image/jpeg'?'Transparency becomes white. ':'');show($('iv-out'));
      const a=document.createElement('a');a.download='converted-image.'+ext;a.href=c.toDataURL(type,0.92);a.textContent='⬇ Download converted image';a.className='btn alt';a.style.display='inline-block';a.style.marginTop='10px';
      $('iv-out').appendChild(a);
    });
  };
}
if($('pw2-file')){
  $('pw2-btn').onclick=async()=>{
    const f=$('pw2-file').files[0];
    if(!f){$('pw2-out').innerHTML='Please choose a PDF file first.';show($('pw2-out'));return}
    $('pw2-out').innerHTML='Reading your PDF…';show($('pw2-out'));
    try{
      if(!(await f.slice(0,5).text()).startsWith('%PDF-'))throw new Error('Invalid PDF');
      const text=await pdfExtractText(await f.arrayBuffer());
      if(!text||text.length<3){$('pw2-out').innerHTML='<b>No selectable text found.</b> This PDF may be scanned images rather than text — scanned PDFs need OCR, which this free tool does not do.';return}
      saveBlob(makeDocx(text),f.name.replace(/\.pdf$/i,'')+'.docx');
      $('pw2-out').innerHTML='<b>Done!</b> Extracted '+text.split(/\s+/).length.toLocaleString()+' words into a Word file (.docx). Formatting is simplified to plain paragraphs.';
    }catch(e){$('pw2-out').innerHTML='Sorry — this PDF could not be read. It may be encrypted or use an unusual structure.'}
  };
}
if($('i2p-file')){
  $('i2p-btn').onclick=async()=>{
    const files=[...$('i2p-file').files];
    if(!files.length){$('i2p-out').innerHTML='Please choose at least one image.';show($('i2p-out'));return}
    if(location.pathname.includes('/jpg-to-pdf/') && files.some(f=>f.type!=='image/jpeg'))return feedback('i2p-out','Choose JPEG files only.');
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
    const v=parseFloat($('wx-val').value); if(!Number.isFinite(v))return feedback('wx-out','Enter a number to convert.');
    let out, note='';
    if(cat.value==='temperature'){
      let c=from.value==='Celsius'?v:from.value==='Fahrenheit'?(v-32)*5/9:v-273.15;
      if(c < -273.1500001)return feedback('wx-out','Temperature cannot be lower than absolute zero.');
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
if($('idl-btn')){
  $('idl-btn').onclick=async()=>{
    const url=$('idl-url').value.trim();
    if(!url){$('idl-out').innerHTML='Paste an image link first.';show($('idl-out'));return}
    if(!publicLink(url))return feedback('idl-out','Enter a public HTTP or HTTPS image URL.');
    $('idl-out').innerHTML='Fetching the image…';show($('idl-out'));
    try{
      const r=await fetch(url,{mode:'cors',credentials:'omit',redirect:'error'});
      if(!r.ok)throw new Error('bad');
      const blob=await r.blob();
      if(!/^image\/(jpeg|png|webp|gif|bmp)$/i.test(blob.type))return feedback('idl-out','Choose a JPEG, PNG, WebP, GIF or BMP image.');
      const bitmap=await createImageBitmap(blob);
      bitmap.close();
      const name='image.'+blob.type.split('/')[1];
      saveBlob(blob,name);
      feedback('idl-out','Download started for '+name+' ('+fmtSize(blob.size)+').');
    }catch(e){
      feedback('idl-out','Could not read this image. Check the URL and file type. Some sites block direct downloads.');
    }
  };
}
if($('sc-btn')){
  $('sc-btn').onclick=()=>{
    let raw=$('sc-url').value.trim();
    if(!raw){$('sc-out').innerHTML='Paste a website link first.';show($('sc-out'));return}
    if(!/^https?:\/\//i.test(raw))raw='https://'+raw;
    let u; try{u=new URL(raw)}catch(e){$('sc-out').innerHTML='That does not look like a valid link. Check it and try again.';show($('sc-out'));return}
    if(!publicLink(raw))return feedback('sc-out','Enter a public website address.');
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
if($('stc-btn')){
  $('stc-btn').onclick=()=>{
    const steps=parseFloat($('st-steps').value);
    if(!Number.isInteger(steps)||steps<=0||['st-height','st-weight'].some(id=>$(id).value && Number($(id).value)<=0)){$('stc-out').innerHTML='Enter positive whole steps and positive measurements.';show($('stc-out'));return}
    const h=parseFloat($('st-height').value)||170, w=parseFloat($('st-weight').value)||70;
    const stride=h*0.415/100; const km=steps*stride/1000;
    const kcal=km*w*1.036;
    $('stc-out').innerHTML=steps.toLocaleString()+' steps ≈ <b>'+km.toFixed(2)+' km</b> ('+(km*0.621371).toFixed(2)+' miles) and about <b>'+Math.round(kcal)+' calories</b> burned.<br><span style="color:var(--mut)">Based on an average stride for your height ('+Math.round(stride*100)+' cm). 10,000 steps ≈ '+(10000*stride/1000).toFixed(1)+' km for you.</span>';
    show($('stc-out'));
  };
}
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
      const v=parseFloat($('uc-val').value); if(!Number.isFinite(v))return feedback('uc-out','Enter a number to convert.');
      const u=extra[sel.value];
      const out=v*u[$('uc-from').value]/u[$('uc-to').value];
      $('uc-out').innerHTML=v+' '+$('uc-from').value+' = <b>'+out.toLocaleString(undefined,{maximumFractionDigits:6})+' '+$('uc-to').value+'</b>';
      show($('uc-out'));
    }
  },true);
}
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
 $('hw-go').onclick=async()=>{const txt=$('hw-text').value.trim(),o=$('hw-out'),cv=$('hw-canvas');if(!txt)return fieldError($('hw-text'),'Enter text to create your page.');
  await document.fonts.load('34px '+$('hw-font').value);await fontsReady();const ctx=cv.getContext('2d');const W=900,fs=34,lh=54,pad=56;ctx.font=fs+'px '+$('hw-font').value;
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
 $('br-copy').onclick=function(){const t=plain.split(/(\s+)/).map(w=>{if(/^\s+$/.test(w)||!w)return w;const n=w.length<=2?1:Math.ceil(w.length*0.4);return '**'+w.slice(0,n)+'**'+w.slice(n);}).join('');if(window.tkCopy)tkCopy(t,this);};}
/* Line break remover */
if($('lb-go')){let res='';
 $('lb-go').onclick=()=>{let t=$('lb-in').value;const mode=$('lb-mode').value;
  if(mode==='space')t=t.replace(/\r?\n/g,' ');
  else if(mode==='none')t=t.replace(/\r?\n/g,'');
  else t=t.split(/\n\s*\n/).map(p=>p.replace(/\r?\n/g,' ')).join('\n\n');
  if($('lb-spaces').checked)t=t.replace(/[ \t]{2,}/g,' ').replace(/ +\n/g,'\n').trim();
  res=t;const o=$('lb-out');o.textContent=t;show(o);};
 $('lb-copy').onclick=function(){if(window.tkCopy)tkCopy(res,this);};}
/* Morse code */
if($('mc-enc')){const M={'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.':'.-.-.-',',':'--..--','?':'..--..',"'":'.----.','!':'-.-.--','/':'-..-.','(':'-.--.',')':'-.--.-','&':'.-...',':':'---...',';':'-.-.-.','=':'-...-','+':'.-.-.','-':'-....-','"':'.-..-.','@':'.--.-.'};
 const R={};Object.keys(M).forEach(k=>R[M[k]]=k);let res='';
 $('mc-enc').onclick=()=>{res=$('mc-in').value.toUpperCase().split('').map(c=>c===' '?'/':(M[c]||'')).filter(Boolean).join(' ');const o=$('mc-out');o.textContent=res;show(o);};
 $('mc-dec').onclick=()=>{res=$('mc-in').value.trim().split(/\s+/).map(tok=>tok==='/'?' ':(R[tok]||'')).join('').replace(/ +/g,' ');const o=$('mc-out');o.textContent=res;show(o);};
 $('mc-copy').onclick=function(){if(window.tkCopy)tkCopy(res,this);};}
/* URL encoder */
if($('ue-enc')){let res='';
 const out=t=>{res=t;const o=$('ue-out');o.textContent=t;show(o);};
 $('ue-enc').onclick=()=>{try{out(encodeURIComponent($('ue-in').value));}catch(e){out('Could not encode that text.');}};
 $('ue-dec').onclick=()=>{try{out(decodeURIComponent($('ue-in').value.trim()));}catch(e){out('That does not look like a valid encoded URL — check for stray % signs.');}};
 $('ue-copy').onclick=function(){if(window.tkCopy)tkCopy(res,this);};}
/* JSON <-> CSV */
if($('jc-j2c')){let res='',ext='csv';
 const out=(t,e)=>{res=t;ext=e;const o=$('jc-out');o.textContent=t;show(o);};
 const esc=v=>{if(typeof v==='string' && /^\s*[=+@-]|^[\t\r\n]/u.test(v))v="'"+v;v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
 $('jc-j2c').onclick=()=>{try{const arr=JSON.parse($('jc-in').value);if(!Array.isArray(arr))throw new Error('not array');
   const keys=[];arr.forEach(o=>{if(o&&typeof o==='object')Object.keys(o).forEach(k=>{if(!keys.includes(k))keys.push(k);});});
   if(!keys.length)throw new Error('empty');
   out([keys.map(esc).join(',')].concat(arr.map(o=>keys.map(k=>esc(o[k])).join(','))).join('\n'),'csv');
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
 $('jc-copy').onclick=function(){if(window.tkCopy)tkCopy(res,this);};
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
 $('tb-copy').onclick=function(){if(window.tkCopy)tkCopy(res,this);};}
/* Online notepad */
if($('np-in')){const ta=$('np-in');ta.value=localStorage.getItem('tk-notepad')||'';
 const upd=()=>{$('np-count').textContent=(ta.value.trim()?ta.value.trim().split(/\s+/).length:0)+' words';};
 ta.addEventListener('input',()=>{localStorage.setItem('tk-notepad',ta.value);$('np-saved').textContent='Saved ✓';upd();});upd();
 $('np-dl').onclick=()=>saveBlob(new Blob([ta.value],{type:'text/plain'}),'my-notes.txt');
 $('np-clear').onclick=()=>{if(confirm('Clear the whole notepad? This cannot be undone.')){ta.value='';localStorage.removeItem('tk-notepad');upd();}};}
/* Lighten / darken image */
if($('ld-file')){let img=null;const cv=$('ld-canvas');
 const draw=()=>{if(!img)return;const ctx=cv.getContext('2d');cv.width=img.naturalWidth;cv.height=img.naturalHeight;ctx.filter='brightness('+(1+$('ld-range').value/100)+')';ctx.drawImage(img,0,0);ctx.filter='none';};
 $('ld-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{img=i;$('ld-range').value=0;$('ld-val').textContent='0';draw();show($('ld-out'));});});
 $('ld-range').addEventListener('input',()=>{$('ld-val').textContent=$('ld-range').value;draw();});
 $('ld-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'adjusted-image.png'),'image/png');}
/* Invert image */
if($('ii-file')){const cv=$('ii-canvas');
 $('ii-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.filter='invert(1)';ctx.drawImage(i,0,0);ctx.filter='none';show($('ii-out'));});});
 $('ii-dl').onclick=()=>cv.toBlob(b=>saveBlob(b,'inverted-image.png'),'image/png');}
/* Image color picker */
if($('cp-file')){const cv=$('cp-canvas');let hex='';
 $('cp-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;loadImg(f,i=>{const ctx=cv.getContext('2d');cv.width=i.naturalWidth;cv.height=i.naturalHeight;ctx.drawImage(i,0,0);show($('cp-out'));});});
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)*cv.width/r.width),y=Math.floor((e.clientY-r.top)*cv.height/r.height);
  const d=cv.getContext('2d').getImageData(x,y,1,1).data;hex='#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('');
  $('cp-swatch').style.background=hex;$('cp-hex').textContent=hex.toUpperCase();$('cp-rgb').textContent='rgb('+d[0]+', '+d[1]+', '+d[2]+')';});
 $('cp-copy').onclick=function(){if(hex&&window.tkCopy)tkCopy(hex.toUpperCase(),this);};}
/* Unzip files */
if($('uz-file')){$('uz-file').addEventListener('change',async e=>{const f=e.target.files[0];const out=$('uz-out'),list=$('uz-list');if(!f)return;show(out);
 if(!window.JSZip){list.textContent='The unzip library could not load — please check your connection and try again.';return;}
 list.textContent='Opening the ZIP…';
 try{const zip=await JSZip.loadAsync(f);const names=Object.keys(zip.files).filter(n=>!zip.files[n].dir);
  if(!names.length){list.textContent='This ZIP appears to be empty.';return;}
  list.innerHTML='<p><b>'+names.length+' file(s)</b> inside '+tkEscapeHtml(f.name)+':</p>';
  for(const n of names){const entry=zip.files[n];const blob=await entry.async('blob');
   const row=document.createElement('div');row.style.cssText='display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid rgba(120,130,160,.2)';
   const nm=document.createElement('span');nm.textContent=n+' ('+fmtSize(blob.size)+')';nm.style.wordBreak='break-all';
   const btn=document.createElement('button');btn.type='button';btn.className='btn ghost';btn.textContent='Download';
   btn.onclick=()=>saveBlob(blob,n.split('/').pop()||'file');
   row.appendChild(nm);row.appendChild(btn);list.appendChild(row);}
 }catch(err){list.textContent='Could not open that file — please make sure it is a valid .zip archive.';}});}
/* DNS lookup */
if($('dn-go')){$('dn-go').onclick=async()=>{const o=$('dn-out');show(o);let name=$('dn-name').value.trim().replace(/^https?:\/\//,'').replace(/\/.*$/,'');const type=$('dn-type').value;
 if(!validDomain(name)){o.textContent='Please enter a valid domain name.';return;}
 if(type==='PTR'){const parts=name.split('.');if(parts.length===4)name=parts.reverse().join('.')+'.in-addr.arpa';}
 o.textContent='Looking up '+type+' records for '+name+'…';
 try{const r=await fetch('https://dns.google/resolve?name='+encodeURIComponent(name)+'&type='+type);const j=await r.json();
  if(!j.Answer||!j.Answer.length){o.textContent='No '+type+' records found for '+name+'.';return;}
  o.textContent=j.Answer.map(a=>a.data+'   (TTL '+a.TTL+'s)').join('\n');
 }catch(e){o.textContent='The lookup failed — please check your connection and try again.';}};}
/* Whois lookup */
if($('wh-go')){$('wh-go').onclick=async()=>{const o=$('wh-out');show(o);const d=$('wh-name').value.trim().replace(/^https?:\/\//,'').replace(/\/.*$/,'').replace(/^www\./,'');
 if(!validDomain(d)){o.textContent='Please enter a domain name like example.com.';return;}
 o.textContent='Looking up '+d+'…';
 try{const providers=['https://rdap.org/domain/'];
  const zone=d.split('.').pop().toLowerCase();
  if(['com','net'].includes(zone))providers.unshift('https://rdap.verisign.com/'+zone+'/v1/domain/');
  let j;
  for(const base of providers){
    try {
      const r=await fetch(base+encodeURIComponent(d),{signal:AbortSignal.timeout(8000)});
      if(r.ok){j=await r.json();break;}
    } catch {}
  }
  if(!j)throw new Error('RDAP unavailable');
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
 }catch(e){o.textContent='Could not retrieve registry data for '+d+'. Check the domain or try again later.';}};}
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
  var CLEAR_IDS=['exp-list','uz-list','ls-history','ic-info','iv-info','ir-info','fz-list','cp-hex','cp-rgb'];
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
      if(el.type==='file'||box.querySelector('input[type=file],#cv-name,#ja-name'))return;
      try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}
      try{el.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}
    });
    /* 4. wipe results, canvases, previews, dynamic lists */
    box.querySelectorAll('.result').forEach(function(r){if(!r._hasControls)r.replaceChildren();r.classList.remove('show');});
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
      else el._tkInit={v:el.id==='wc-input'?'':el.value};
    });
    box.querySelectorAll('.result').forEach(r=>{
      r._hasControls=!!r.querySelector('canvas,video,#uz-list,input,button');
      r.setAttribute('aria-live','polite');
    });
    if(box.querySelector('.tk-reset'))return;
    var b=document.createElement('button');
    b.type='button';b.className='btn ghost tk-reset';b.textContent='Reset';
    b.addEventListener('click',function(){
      if(box.querySelector('#np-in,#cv-name,#ja-name,#exp-add')&&!confirm('Clear these fields and saved data on this device?'))return;
      resetBox(box);
      box.querySelector('.field-error')?.remove();
      if($('pw-copy'))$('pw-copy').style.display='none';
      if($('sg-clear'))$('sg-clear').click();
      if($('ic-prev'))$('ic-prev').style.display='none';
      if($('tk-process') && box.querySelector('input[type=file]'))location.reload();
    });
    var btns=Array.from(box.querySelectorAll('.btn')).filter(el=>!el.closest('.result'));
    if(btns.length)btns[btns.length-1].after(b);else box.appendChild(b);
  });
})();

function fieldError(field,message){
  const box=field.closest('.toolbox');
  box.querySelector('.field-error')?.remove();
  const error=document.createElement('p');
  error.className='field-error';
  error.setAttribute('role','alert');
  error.textContent=message;
  field.after(error);
}
document.querySelectorAll('.toolbox').forEach(box=>{
  box.addEventListener('input',e=>{
    if(e.target.closest('.result'))return;
    box.querySelector('.field-error')?.remove();
    if(e.target.type==='file'||box.querySelector('.calc-layout,#age-btn,#bmi-btn,#pct-btn,#emi-btn,#uc-btn,#wx-btn,#pw-btn,#ir-btn,#ic-btn,#iv-btn,#days-btn,#stc-btn,#mt-btn,#rb-btn,#ytt-btn,#ja-go')){
      box.querySelectorAll('.result').forEach(r=>r.classList.remove('show'));
      if($('pw-copy'))$('pw-copy').style.display='none';
    }
    if(e.target.id==='ocr-file')$('ocr-text').value='';
  },true);
  box.addEventListener('click',e=>{
    const id=e.target.closest('button')?.id;
    if(id!=='ja-go'&&id!=='cv-print')return;
    const fields=id==='ja-go'?['ja-name','ja-role','ja-email']:['cv-name','cv-email'];
    for(const key of fields.concat(id==='cv-print'?['cv-web']:[])){
      const field=$(key), value=field.value.trim();
      if(key==='cv-web'?value&&!publicLink(value):!value||/[<>]/.test(value)||(key.endsWith('email')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))){
        e.stopImmediatePropagation();
        fieldError(field,key==='cv-web'?'Enter a full HTTP or HTTPS website address.':'Enter a valid '+key.slice(3)+'.');
        field.focus();
        return;
      }
    }
  },true);
});

// Associate dynamically added CV fields with their visible labels.
(function(){
 const labelFields=()=>{
  document.querySelectorAll('#cv-jobs label,#cv-edus label').forEach(label=>{
   const field=label.nextElementSibling;
   if(field && field.matches('input,textarea,select'))field.setAttribute('aria-label',label.textContent);
  });
 };
 const box=document.querySelector('#cv-jobs')?.parentElement;
 if(box){labelFields();new MutationObserver(labelFields).observe(box,{childList:true,subtree:true});}
})();

if(document.getElementById("rd-canvas")){wire(Promise.resolve());}
function wire(libsReady) {
      const $ = (id) => document.getElementById(id);
      const out = $('tk-out');
      const btn = $('tk-process');
      if (!btn || btn.dataset.wired) return;
      btn.dataset.wired = '1';
      if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.js';
      }
      let pdfBytes = null, revision = 0, preview = 0;
      let pageCount = 0;
      let currentPage = 1;
      let renderScale = 1;
      let pageH = 0;
      let rects = [];
      let off = null;
      const say = (html) => { out.innerHTML = html; out.classList.add('show'); };
      const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const offerDownload = (bytes, name, msg) => {
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        say('<b>' + msg + '</b> <a href="' + url + '" download="' + name + '">Download ' + name + '</a>');
      };
      const updateCount = () => {
        $('rd-count').textContent = rects.length
          ? rects.length + ' area' + (rects.length > 1 ? 's' : '') + ' marked for redaction.'
          : 'No areas marked yet.';
      };
      const redraw = (drag) => {
        const canvas = $('rd-canvas');
        const ctx = canvas.getContext('2d');
        if (off) ctx.drawImage(off, 0, 0);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
        rects.filter((r) => r.page === currentPage).forEach((r) => {
          ctx.fillStyle = 'rgba(0,0,0,0.85)';
          ctx.fillRect(r.cx, r.cy, r.cw, r.ch);
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2;
          ctx.strokeRect(r.cx, r.cy, r.cw, r.ch);
        });
        if (drag) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fillRect(drag.cx, drag.cy, drag.cw, drag.ch);
          ctx.strokeStyle = '#e11d48';
          ctx.lineWidth = 2;
          ctx.strokeRect(drag.cx, drag.cy, drag.cw, drag.ch);
        }
      };
      const renderPage = async (n) => {
        const frame = ++preview;
        if (!pdfBytes || !window.pdfjsLib) return;
        try {
          const pdf = await window.pdfjsLib.getDocument({ isEvalSupported: false, data: pdfBytes.slice(0) }).promise;
          if (frame !== preview) return;
          currentPage = Math.max(1, Math.min(n, pdf.numPages));
          const page = await pdf.getPage(currentPage);
          if (frame !== preview) return;
          const vp1 = page.getViewport({ scale: 1 });
          renderScale = Math.min(1.5, 520 / vp1.width);
          pageH = vp1.height;
          const vp = page.getViewport({ scale: renderScale });
          const canvas = $('rd-canvas');
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          $('rd-hint').style.display = '';
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
          if (frame !== preview) return;
          canvas.style.display = 'block';
          off = document.createElement('canvas');
          off.width = canvas.width;
          off.height = canvas.height;
          off.getContext('2d').drawImage(canvas, 0, 0);
          redraw(null);
        } catch (e) { /* preview is a bonus; redaction itself uses pdf-lib */ }
      };
      $('rd-file').addEventListener('change', async () => {
        const id = ++revision;
        ++preview;
        off = pdfBytes = null;
        canvas.style.display = 'none';
        say('Choose a PDF to preview.');
        await libsReady.catch(() => {});
        if (id !== revision) return;
        const f = $('rd-file').files[0];
        if (!f) return;
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        say('Reading your PDF…');
        rects = [];
        updateCount();
        try {
          const input = await f.arrayBuffer();
          const doc = await window.PDFLib.PDFDocument.load(input.slice(0));
          if (id !== revision) return;
          pdfBytes = input;
          pageCount = doc.getPageCount();
          $('rd-page').max = pageCount;
          $('rd-page').value = 1;
          say('Loaded <b>' + esc(f.name) + '</b> — ' + pageCount + ' page' + (pageCount > 1 ? 's' : '') + '. Drag a box over anything sensitive, or type words to redact.');
          renderPage(1);
        } catch (e) {
          if (id !== revision) return;
          pdfBytes = null;
          say('Could not read this PDF — it may be password-protected or damaged.');
        }
      });
      $('rd-page').addEventListener('change', () => {
        const n = parseInt($('rd-page').value, 10) || 1;
        renderPage(n);
      });
      $('rd-clear').addEventListener('click', () => {
        rects = [];
        updateCount();
        redraw(null);
      });
      const canvas = $('rd-canvas');
      let dragStart = null;
      let dragCur = null;
      const pos = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      };
      canvas.addEventListener('pointerdown', (e) => {
        if (!pdfBytes) return;
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        dragStart = pos(e);
        dragCur = null;
      });
      canvas.addEventListener('pointermove', (e) => {
        if (!dragStart) return;
        const p = pos(e);
        dragCur = {
          cx: Math.min(dragStart.x, p.x), cy: Math.min(dragStart.y, p.y),
          cw: Math.abs(p.x - dragStart.x), ch: Math.abs(p.y - dragStart.y)
        };
        redraw(dragCur);
      });
      canvas.addEventListener('pointerup', (e) => {
        if (!dragStart) return;
        const p = pos(e);
        const cx = Math.min(dragStart.x, p.x);
        const cy = Math.min(dragStart.y, p.y);
        const cw = Math.abs(p.x - dragStart.x);
        const ch = Math.abs(p.y - dragStart.y);
        dragStart = null;
        dragCur = null;
        if (cw > 3 && ch > 3) {
          rects.push({
            page: currentPage, cx, cy, cw, ch, scale: renderScale,
            x: cx / renderScale,
            y: pageH - (cy + ch) / renderScale,
            w: cw / renderScale, h: ch / renderScale
          });
          updateCount();
        }
        redraw(null);
      });
      btn.addEventListener('click', async () => {
        await libsReady.catch(() => {});
        if (!pdfBytes) { say('Please choose a PDF file first.'); return; }
        if (!window.PDFLib) { say('The PDF engine is still loading — please wait a few seconds and try again.'); return; }
        const input = pdfBytes, id = revision;
        const words = $('rd-words').value.split(',').map((w) => w.trim()).filter(Boolean);
        say('Redacting…');
        try {
          let all = rects.slice();
          if (words.length && window.pdfjsLib) {
            const pdf = await window.pdfjsLib.getDocument({ isEvalSupported: false, data: input.slice(0) }).promise;
            for (let p = 1; p <= pdf.numPages; p++) {
              if (id !== revision) return;
            const page = await pdf.getPage(p);
              const tc = await page.getTextContent();
              tc.items.forEach((item) => {
                if (!item.str) return;
                const lower = item.str.toLowerCase();
                if (!words.some((w) => lower.includes(w.toLowerCase()))) return;
                // item.transform is in PDF user space (y up from the bottom):
                // [a,b,c,d,e,f] -> e = x from left, f = baseline y from bottom.
                const t = item.transform;
                all.push({
                  page: p,
                  x: t[4] - 1,
                  y: t[5] - 2,
                  w: item.width + 2,
                  h: item.height + 3
                });
              });
            }
          }
          if (id !== revision) return;
          if (!all.length) {
            say('No areas were marked or matched. Drag a box over sensitive content before exporting.');
            return;
          }
          // Rebuild from painted pixels. Copying original objects would retain hidden text.
          const source = await window.pdfjsLib.getDocument({ isEvalSupported: false, data: input.slice(0) }).promise;
          const doc = await window.PDFLib.PDFDocument.create();
          for (let n = 1; n <= source.numPages; n++) {
            say('Flattening page ' + n + ' of ' + source.numPages + '…');
            if (id !== revision) return;
            const page = await source.getPage(n);
            const view = page.getViewport({ scale: 2 });
            if (view.width * view.height > 24000000) throw new Error('Page too large');
            const bitmap = document.createElement('canvas');
            bitmap.width = Math.ceil(view.width);
            bitmap.height = Math.ceil(view.height);
            const ctx = bitmap.getContext('2d');
            await page.render({ canvasContext: ctx, viewport: view }).promise;
            ctx.fillStyle = '#000';
            for (const r of all.filter(area => area.page === n)) {
              const [x, y, endX, endY] = r.scale
                ? [r.cx, r.cy, r.cx + r.cw, r.cy + r.ch].map(v => v * 2 / r.scale)
                : view.convertToViewportRectangle([r.x, r.y, r.x + r.w, r.y + r.h]);
              ctx.fillRect(Math.min(x, endX) - 2, Math.min(y, endY) - 2,
                Math.abs(endX - x) + 4, Math.abs(endY - y) + 4);
            }
            const pixels = await doc.embedPng(bitmap.toDataURL());
            const sheet = doc.addPage([view.width / 2, view.height / 2]);
            sheet.drawImage(pixels, { width: sheet.getWidth(), height: sheet.getHeight() });
            bitmap.width = 0;
            page.cleanup();
          }
          await source.destroy();
          const bytes = await doc.save();
          if (id !== revision) return;
          offerDownload(bytes, 'redacted.pdf', 'Done! ' + all.length + ' area' + (all.length > 1 ? 's' : '') + ' blacked out. Review the flattened pages before sharing.');
        } catch (e) {
          if (id !== revision) return;
          say('Sorry — the redaction failed. The file may be password-protected or damaged.');
        }
      });
    }
    return () => {
      cancelled = true;
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach((s) => s.remove());
    };

}catch(e){if(window.console)console.error(e);}})();
