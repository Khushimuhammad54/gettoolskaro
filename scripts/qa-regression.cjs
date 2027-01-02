// Run from project root after next build with Playwright and Chromium installed.
const assert=require('assert')
const fs=require('fs'),{chromium}=require(process.env.PW||'playwright')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CH,args:['--disable-gpu','--renderer-process-limit=1']})
try {
const p=await b.newPage({reducedMotion:'reduce',serviceWorkers:'block'})
p.setDefaultTimeout(30000)
p.on('pageerror',e=>console.log('ERROR',p.url(),e.message.slice(0,90)))
await p.route('**/*',r=>{
let u=new URL(r.request().url()),x=u.pathname
const file='out'+x+(x.endsWith('/')?'index.html':'')
if(u.hostname==='127.0.0.1'&&fs.existsSync(file))return r.fulfill({path:file})
return r.abort()
})
p.setDefaultTimeout(6000)
async function visit(slug){
 await p.goto('http://127.0.0.1:3617/tools/'+slug+'/')
 await p.waitForSelector('.tk-reset',{state:'attached'})
}
const cases=[
 ['bmi-calculator','bmi',{},/positive/],
 ['bmi-calculator','bmi',{w:'-70',h:'175'},/positive/],
 ['bmi-calculator','bmi',{w:'70',h:'175'},/22.9/],
 ['age-calculator','age',{},/birth/],
 ['percentage-calculator','pct',{mode:'iswhat',a:'5',b:'0'},/zero/],
 ['loan-calculator','emi',{p:'100',r:'5',n:'0'},/loan/],
 ['password-generator','pw',{len:'0'},/length/],
 ['unit-converter','uc',{},/number/],
 ['weather-converter','wx',{val:'-300'},/absolute/],
 ['meta-tag-generator','mt',{title:'Sample',desc:'desc',url:'javascript:alert(1)'},/HTTP/],
 ['robots-generator','rb',{sitemap:'javascript:alert(1)'},/HTTP/],
 ['image-downloader','idl',{url:'http://127.0.0.1/logo.png'},/public/],
 ['scam-checker','sc',{url:'not-a-url'},/public/],
 ['youtube-thumbnail','yt',{url:'https://evil-youtube.com/watch?v=dQw4w9WgXcQ'},/valid|paste|enter/i],
 ['youtube-tag-generator','ytt',{topic:'a'.repeat(800)},/500/],
 ['hashtag-generator','ht',{topic:'!!!'},/topic/],
 ['whois-lookup','wh',{name:'a'.repeat(70)+'.com'},/domain/,'go'],
 ['json-csv-converter','jc',{in:'[{"x":"=2+2"}]'},/'=2/,'j2c']
]
let errors=0
async function run(name,fn){try{await fn();console.log('PASS',name)}catch(e){errors++;console.log('FAIL',name,e.message.slice(0,140))}}
for(const [slug,id,data,match,action='btn'] of cases)await run(slug,async()=>{
 await visit(slug)
 for(const [key,value] of Object.entries(data)){
  const el=p.locator('#'+id+'-'+key)
  if(key==='mode')await el.selectOption(value);else await el.fill(value)
 }
 await p.click('#'+id+'-'+action)
 const out=p.locator('#'+id+'-out')
 assert.match(await out.innerText(),match)
 if(id==='ytt')assert((await out.locator('textarea').inputValue()).length<=500)
 await p.locator('.tk-reset').first().click()
 assert(!(await out.isVisible()))
})
await run('unicode',async()=>{
 await visit('word-counter')
 await p.fill('#wc-input','!!! ??? سلام 👨‍👦')
 assert.equal(await p.innerText('#wc-words'),'1')
 await p.reload();await p.waitForSelector('.tk-reset')
 assert((await p.inputValue('#wc-input')).includes('سلام'))
 await p.click('#wc-clear')
 await p.locator('.tk-reset').first().click()
 assert.equal(await p.inputValue('#wc-input'),'')
})
for(const [slug,id] of [['cv-builder','cv'],['auto-job-apply','ja']])await run(slug,async()=>{
 await visit(slug);await p.fill('#'+id+'-name','Test User')
 await p.reload();await p.waitForSelector('.tk-reset',{state:'attached'})
 assert.equal(await p.inputValue('#'+id+'-name'),'Test User')
})
await run('duplicate filenames',async()=>{
 await visit('files-to-zip')
 const sample={name:'item.txt',mimeType:'text/plain',buffer:Buffer.from('a')}
 await p.setInputFiles('#fz-file',[sample,sample])
 await p.click('#fz-btn')
 assert.match(await p.innerText('#fz-out'),/duplicate/)
})
await run('zip twice',async()=>{
 await visit('unzip-files')
 const zip=new (require('../public/vendor/jszip.min.js'))()
 zip.file('example.txt','abc')
 const buffer=await zip.generateAsync({type:'nodebuffer'})
 for(let i=0;i<2;i++){
 await p.setInputFiles('#uz-file',{name:'test.zip',mimeType:'application/zip',buffer})
 await p.waitForFunction(()=>document.querySelector('#uz-list')?.textContent.includes('example.txt'))
 await p.click('.tk-reset')
 }
})
await run('image',async()=>{
 await visit('image-resizer')
 await p.setInputFiles('#ir-file','public/logo.png')
 await p.waitForFunction(()=>document.querySelector('#ir-w').value!=='')
 await p.fill('#ir-w','0');await p.click('#ir-btn')
 await p.waitForSelector('#ir-out.show');assert.match(await p.innerText('#ir-out'),/positive/)
 await p.fill('#ir-w','50');await p.click('#ir-btn')
 await p.waitForSelector('#ir-out a')
 await p.click('.tk-reset');assert(!(await p.isVisible('#ir-out')))
})
await run('meta encoding',async()=>{
 await visit('meta-tag-generator')
 await p.fill('#mt-title','<script>"Example"</script>');await p.fill('#mt-desc','a & b')
 await p.click('#mt-btn')
 assert.match(await p.inputValue('#mt-out textarea'),/&lt;script&gt;/)
})
await run('handwriting',async()=>{
 await visit('text-to-handwriting')
 await p.fill('#hw-text','Hello');await p.click('#hw-go')
 await p.waitForSelector('#hw-out.show')
 assert(await p.evaluate(()=>document.fonts.check('34px Caveat')))
})
await run('help',async()=>{
 await visit('bmi-calculator')
 await p.click('.tk-chat-btn');await p.waitForSelector('.tk-chat-panel.open')
 await p.keyboard.press('Escape');assert(await p.locator('.tk-chat-btn').evaluate(el=>el===document.activeElement))
})
await run('analytics',async()=>{
 assert(!(await p.isChecked('#analytics-opt-in')))
 await p.check('#analytics-opt-in')
 assert(await p.locator('#tk-analytics-script').count())
 await p.uncheck('#analytics-opt-in')
 await p.reload()
 assert(!(await p.locator('#tk-analytics-script').count()))
})
const {PDFDocument}=require('../public/vendor/pdf-lib.min.js')
const pdf=await PDFDocument.create()
pdf.addPage([400,400]).drawText('Alpha',{x:40,y:300})
pdf.addPage([400,400]).drawText('Delta',{x:40,y:300})
const file={name:'test.pdf',mimeType:'application/pdf',buffer:Buffer.from(await pdf.save())}
const output=p.locator('#tk-out')
async function loadPdf(slug,id){
 await visit(slug)
 await p.setInputFiles('#'+id+'-file',file)
 await output.getByText(/Loaded/).first().waitFor()
}
await run('edit page bounds',async()=>{
 await loadPdf('edit-pdf','ep')
 await p.fill('#ep-page','999')
 await p.fill('#ep-text','Test')
 await p.click('#tk-process')
 assert.match(await output.innerText(),/1 to 2/)
})
await run('metadata disclosure',async()=>{
 await loadPdf('pdf-metadata-editor','pa')
 await p.click('#tk-process')
 await output.locator('a[download="test-metadata.pdf"]').waitFor()
 assert.match(await output.innerText(),/does not certify/)
})
await run('redaction file change',async()=>{
 await loadPdf('redact-pdf','rd')
 await p.fill('#rd-words','Alpha')

 await p.evaluate(()=>{
   document.querySelector('#tk-process').click()
   setTimeout(()=>document.querySelector('#rd-file').dispatchEvent(new Event('change')),0)
 })
 await p.waitForTimeout(900)
 assert.equal(await output.locator('a').count(),0)
 assert.match(await output.innerText(),/Loaded/)
 await p.click('#tk-process')
 await output.locator('a[download="redacted.pdf"]').waitFor()
})
await visit('bmi-calculator')
for(const w of [320,360,390,430,768,1024,1280,1440,1920])await run('width '+w,async()=>{
 await p.setViewportSize({width:w,height:800})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(process.env.SCREENSHOTS && [390,768,1280].includes(w))await p.screenshot({path:'qa-'+w+'.png'})
})
process.exitCode=errors?1:0
}finally{await b.close()}})()
