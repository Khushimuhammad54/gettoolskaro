const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PW||'playwright');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CH,args:['--disable-gpu']});
try{
const page=await browser.newPage({viewport:{width:390,height:800},reducedMotion:'reduce'});
const root=path.resolve('out'), errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',r=>{
 const u=new URL(r.request().url());
 if(u.hostname!=='gtk.test')return r.abort();
 const f=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:'Not found'});
 return r.fulfill({path:f,contentType:({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream'});
});
const visit=slug=>page.goto('http://gtk.test/tools/'+slug+'/');
await visit('discount-calculator');
await page.locator('#price').fill('100');await page.locator('#percent').fill('25');
await page.getByRole('button',{name:'Calculate'}).click();
assert.match(await page.locator('.toolbox [role=status]').innerText(),/75.00.*25.00/);
await page.locator('#percent').fill('101');await page.getByRole('button',{name:'Calculate'}).click();
assert.match(await page.locator('.toolbox [role=status]').innerText(),/0 to 100/);
await page.locator('.toolbox').getByRole('button',{name:'Reset'}).first().click();assert.equal(await page.locator('#price').inputValue(),'');
console.log('PASS discount calculation, validation and reset');
await visit('qr-code-generator');
await page.locator('#qr-text').fill('https://example.com/سلام');
await page.getByRole('button',{name:'Generate QR code'}).click();
assert.match(await page.locator('.toolbox [role=status]').innerText(),/ready/);
assert(await page.locator('canvas').evaluate(c=>c.width>0));
const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Download'}).click();
assert.equal((await dl).suggestedFilename(),'qr-code.png');
console.log('PASS QR generation and download');
const sample=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=32;c.height=32;const x=c.getContext('2d');x.fillStyle='red';x.fillRect(0,0,32,32);return c.toDataURL('image/webp').split(',')[1]});
for(const slug of ['webp-to-jpg','compress-image-to-100kb']){
 await visit(slug);
 await page.locator('#image-file').setInputFiles({name:'sample.webp',mimeType:'image/webp',buffer:Buffer.from(sample,'base64')});
 await page.getByRole('button',{name:'Convert image'}).click();
 await page.waitForFunction(()=>/ready|compressed|Could not/.test(document.querySelector('.toolbox [role=status]').textContent));
 assert.match(await page.locator('.toolbox [role=status]').innerText(),/ready|compressed/);
 console.log('PASS',slug);
}
await visit('heic-to-jpg');
await page.locator('#image-file').setInputFiles({name:'bad.heic',mimeType:'image/heic',buffer:Buffer.from('invalid')});
await page.getByRole('button',{name:'Convert image'}).click();
await page.waitForFunction(()=>/Could not decode/.test(document.querySelector('.toolbox [role=status]').textContent));
assert.match(await page.locator('.toolbox [role=status]').innerText(),/Could not decode/);
if(process.env.HEIC_FIXTURE){
 await page.locator('#image-file').setInputFiles(process.env.HEIC_FIXTURE);
 await page.getByRole('button',{name:'Convert image'}).click();
 await page.waitForFunction(()=>/ready|Could not/.test(document.querySelector('.toolbox [role=status]').textContent),null,{timeout:60000});
 assert.match(await page.locator('.toolbox [role=status]').innerText(),/ready/);
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download'}).click();
 assert.equal((await download).suggestedFilename(),'converted.jpg');
 await page.locator('#image-file').setInputFiles({name:'other.heic',mimeType:'image/heic',buffer:Buffer.from('invalid')});
 assert.equal(await page.getByRole('button',{name:'Download'}).count(),0);
 console.log('PASS valid HEIC conversion, download and stale output clearing');
}
await visit('job-finder');
await page.route('https://www.arbeitnow.com/**',r=>r.fulfill({json:{data:[]}}));
await page.locator('#jf-q').fill('developer');await page.locator('#jf-go').click();
await page.locator('#jf-out.show').waitFor();
assert.match(await page.locator('#jf-out').innerText(),/jobs|listings/i);
await visit('log-calculator');
await page.locator('#lg-base').selectOption('custom');
assert.equal(await page.locator('#lg-custom').getAttribute('aria-label'),'Custom logarithm base');
await page.locator('#lg-num').fill('125');await page.locator('#lg-custom').fill('5');
await page.locator('#lg-go').click();assert.match(await page.locator('#lg-out').innerText(),/3/);
await visit('cv-builder');
await page.locator('#cv-add-job').click();
assert(await page.locator('#cv-jobs input').first().getAttribute('aria-label'));
assert.deepEqual(errors,[]);console.log('PASS HEIC failure and runtime errors');
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
