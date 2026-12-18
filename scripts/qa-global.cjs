const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PW||'playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CH,args:['--disable-gpu']});
const evidence={};let failures=0;
try{
const p=await b.newPage({viewport:{width:390,height:800},reducedMotion:'reduce',serviceWorkers:'block'});
const root=path.resolve('out'),errors=[];
p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>{
 const u=new URL(r.request().url());if(u.hostname!=='gtk.test')return r.abort();
 const f=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:'Not found'});
 return r.fulfill({path:f,contentType:({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream'});
});
async function run(id,fn){try{evidence[id]=await fn()||'Assertions passed';console.log('PASS',id)}catch(e){failures++;evidence[id]='FAIL '+e.message.slice(0,180);console.log('FAIL',id,e.message.slice(0,150))}}
await p.goto('http://gtk.test/tools/');
await run('G08',async()=>{
 const q=p.locator('#tool-query');
 for(const term of ['BMI Calculator','bmi','  BMI  ']){
  await q.fill(term);assert(await p.locator('#tk-grid .card:not([hidden])').count()>0);
  assert((await p.locator('#tk-grid .card:not([hidden])').allTextContents()).every(t=>t.toLowerCase().includes('bmi')));
 }
 await q.fill('zzzz-no-tool-match');assert(await p.locator('#tool-empty').isVisible());
 await p.locator('#tool-empty button').click();assert.equal(await q.inputValue(),'');
});
await run('G09',async()=>{
 const q=p.locator('#tool-query'),select=p.locator('.directory-select');
 for(const value of await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value))){
  await select.selectOption(value);await q.fill('calculator');
  const cats=await p.locator('#tk-grid .card:not([hidden])').evaluateAll(els=>els.map(e=>e.dataset.cat));
  if(value!=='all')assert(cats.every(c=>c===value));
 }
 await q.fill('');await select.selectOption('all');
 assert.equal(await p.locator('#tk-grid .card:not([hidden])').count(),95);
});
await run('G07',async()=>{
 for(const width of [360,390]){
  await p.setViewportSize({width,height:800});const burger=p.locator('#tk-burger');
  await burger.click();assert.equal(await burger.getAttribute('aria-expanded'),'true');
  await p.keyboard.press('Escape');assert.equal(await burger.getAttribute('aria-expanded'),'false');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
});
await run('G20',async()=>{
 for(const route of ['/','/tools/','/tools/discount-calculator/']){
  await p.goto('http://gtk.test'+route);
  for(const width of [320,360,390,430,768,1024,1280,1440,1920]){
   await p.setViewportSize({width,height:800});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+' '+width);
  }
 }
 return 'No horizontal overflow on home, directory and discount tool at nine widths. Representative coverage.';
});
await run('G40',async()=>{
 for(const route of ['/','/tools/','/tools/discount-calculator/']){
  await p.goto('http://gtk.test'+route);
  assert(await p.title());assert(await p.locator('meta[name=description]').count());
  assert(await p.locator('link[rel=canonical]').count());
 }
 return 'Title, description and canonical present on three representative pages.';
});
console.log('Runtime errors:',errors.length);
fs.writeFileSync('qa/global-results.json',JSON.stringify(evidence,null,2));
process.exitCode=failures?1:0;
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
