const fs=require('fs'),path=require('path')
const {chromium}=require(process.env.PW)
const cases=require('./master-cases.json')
const slug=s=>s.toLowerCase().replace(/ ↔ /g,' to ').replace(/ \/ /g,'-').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const aliases={'Bionic Reading Converter':'bionic-reading','Morse Code Translator':'morse-code','PDF to PDF/A':'pdf-to-pdfa','Robots.txt Generator':'robots-generator','Loan EMI Calculator':'loan-calculator','Building Structure Estimator':'building-estimator','House Budget Maker':'house-budget','URL Encoder / Decoder':'url-encoder','JSON ↔ CSV Converter':'json-csv-converter','Text to Bytes Converter':'text-to-bytes','Video Thumbnail Grabber':'video-thumbnail','Lighten / Darken Image':'lighten-darken-image','Compress Image to 100KB':'compress-image-to-100kb','Merge PDF':'pdf-merger','Split PDF':'pdf-splitter','Add Page Numbers':'page-numbers','PDF to TXT':'pdf-to-txt','Image to Text (OCR)':'image-to-text','Unzip Files Online':'unzip-files','YouTube Thumbnail Downloader':'youtube-thumbnail','Whois & Domain Age Checker':'whois-lookup','Auto Job Apply Assistant':'auto-job-apply','QR Code Generator':'qr-code-generator','Worldwide Translator':'worldwide-translator','WebP to JPG':'webp-to-jpg','HEIC to JPG':'heic-to-jpg'}
const root=path.resolve('out'), report=cases.map(c=>({...c,status:'Manual',note:'Requires dedicated verification.'}))
const results=new Map(report.map(c=>[c.id,c]))
const set=(id,status,note)=>{Object.assign(results.get(id),{status,note})}
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CH,args:['--disable-gpu','--renderer-process-limit=1']})
try{
for(const c of cases.filter(c=>/^T\d+-01$/.test(c.id))){
const base=c.id.slice(0,-3), route=aliases[c.tool]||slug(c.tool)
const file=path.join(root,'tools',route,'index.html')
if(!fs.existsSync(file)){set(c.id,'Fail','Advertised route missing: '+route);continue}
const context=await browser.newContext({viewport:{width:390,height:800},reducedMotion:'reduce',serviceWorkers:'block'})
const p=await context.newPage(),errors=[],external=[]
await p.route('**/*',async r=>{
const u=new URL(r.request().url())
if(u.hostname!=='gtk.test'){external.push(u.origin);return r.abort()}
let f=path.join(root,decodeURIComponent(u.pathname))
if(u.pathname.endsWith('/'))f=path.join(f,'index.html')
if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:'Not found'})
return r.fulfill({path:f,contentType:({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.pdf':'application/pdf'})[path.extname(f)]||'application/octet-stream'})
})
p.on('pageerror',e=>errors.push(e.message.slice(0,120)))
try{
await p.goto('http://gtk.test/tools/'+route+'/',{waitUntil:'domcontentloaded',timeout:12000})
await p.waitForTimeout(150)
const info=await p.evaluate(()=>({heading:!!document.querySelector('h1'),overflow:document.documentElement.scrollWidth>innerWidth,fields:[...document.querySelectorAll('.toolbox input,.toolbox textarea,.toolbox select')].filter(e=>e.type!=='hidden').map(e=>({id:e.id,label:!!(e.labels?.length||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby'))})),button:!!document.querySelector('.toolbox button'),storage:Object.keys(localStorage)}))
if(!info.heading||errors.length)set(base+'-01','Fail','Heading missing or runtime error '+errors.join('; '))
else set(base+'-01','Partial','Route loaded with heading; valid output requires fixture verification.')
set(base+'-06',info.overflow||info.fields.some(f=>!f.label)?'Fail':'Partial', '390px overflow='+info.overflow+'; unlabeled fields='+info.fields.filter(f=>!f.label).map(f=>f.id).join(',')+'; keyboard/360px review pending.')
set(base+'-07',external.length?'Partial':'Partial','Initial external requests: '+([...new Set(external)].join(', ')||'none')+'; action and storage review pending.')
const btn=p.locator('.toolbox button').filter({visible:true}).first()
if(await btn.count() && await btn.isEnabled()){
await btn.click({timeout:2500})
await p.waitForTimeout(100)
const feedback=await p.locator('.result,.field-error,[role=alert]').allTextContents()
set(base+'-02',errors.length?'Fail':'Partial','Empty action feedback: '+(feedback.join(' ').trim().slice(0,160)||'none observed')+(errors.length?' errors '+errors.join('; '):'')+'; validation semantics require review.')
}
set(base+'-08','Partial','Initial load and empty action exercised; near-limit recovery remains unverified.')
}catch(e){set(base+'-01','Fail',e.message.slice(0,180))}
await context.close()
console.log(route)
}
}finally{await browser.close();fs.writeFileSync('qa/route-probes.json',JSON.stringify(report,null,2))}
})().catch(e=>{console.error(e);process.exitCode=1})
