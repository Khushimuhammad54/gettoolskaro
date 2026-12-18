// Local functional checks with deterministic inputs. Run after building.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.env.PW||'playwright');
const cases=[
 ['days-calculator',{'days-a':'2026-01-01','days-b':'2026-01-08'},'days-btn','days-out',/7 days/],
 ['root-calculator',{'rt-num':'81','rt-deg':'4'},'rt-go','rt-out',/is 3/],
 ['root-calculator',{'rt-num':'-16','rt-deg':'2'},'rt-go','rt-out',/not a real number/],
 ['log-calculator',{'lg-num':'100'},'lg-go','lg-out',/2/],
 ['log-calculator',{'lg-num':'0'},'lg-go','lg-out',/positive number/],
 ['bmi-calculator',{'bmi-w':'70','bmi-h':'175'},'bmi-btn','bmi-out',/22\.9/],
 ['house-budget',{'hb-income':'100000','hb-rent':'30000'},'hb-btn','hb-out',/70,000/],
 ['building-estimator',{'bld-len':'10','bld-wid':'10','bld-floors':'1','bld-cover':'100','bld-rate':'1000'},'bld-btn','bld-out',/100,000/],
 ['profit-calculator',{'pf-cost':'100','pf-price':'150','pf-qty':'2','pf-extra':'0'},'pf-btn','pf-out',/100/],
 ['text-to-bytes',{'tb-in':'A'},'tb-enc','tb-out',/65/],
 ['url-encoder',{'ue-in':'a b'},'ue-enc','ue-out',/a%20b/],
 ['line-break-remover',{'lb-in':'hello\nworld'},'lb-go','lb-out',/hello world/],
 ['bionic-reading',{'br-in':'Hello world'},'br-go','br-out',/Hello world/],
 ['morse-code',{'mc-in':'SOS'},'mc-enc','mc-out',/\.\.\. --- \.\.\./],
 ['youtube-description-generator',{'yd-title':'Sample','yd-about':'Example description'},'yd-btn','yd-out',/Sample/],
 ['word-counter',{'wc-input':'one two three'},null,'wc-words',/^3$/],
];
(async()=>{
const b=await chromium.launch({executablePath:process.env.CH,args:['--disable-gpu']});
const results=[];
try{
const p=await b.newPage({reducedMotion:'reduce',serviceWorkers:'block'}),root=path.resolve('out');
p.setDefaultTimeout(4000);
await p.route('**/*',r=>{
 const u=new URL(r.request().url());if(u.hostname!=='gtk.test')return r.abort();
 const f=path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:'Not found'});
 return r.fulfill({path:f,contentType:({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream'});
});
for(const [slug,fields,button,out,expected] of cases){
 try{
 await p.goto('http://gtk.test/tools/'+slug+'/');
 for(const [id,value] of Object.entries(fields)){
  const el=p.locator('#'+id);
  if(await el.evaluate(e=>e.tagName==='SELECT'))await el.selectOption(value);else await el.fill(value);
 }
 if(button)await p.locator('#'+button).click();
 const result=p.locator('#'+out);
 const text=(await result.innerText()+' '+(await result.locator('textarea').count()?await result.locator('textarea').first().inputValue():'')).trim();assert.match(text,expected);
 results.push({slug,status:'Pass',expected:String(expected),output:text.slice(0,160)});
 console.log('PASS',slug);
 }catch(e){results.push({slug,status:'Fail',error:e.message.slice(0,200)});console.log('FAIL',slug,e.message.slice(0,110));}
}
}finally{await b.close();fs.writeFileSync('qa/functional-results.json',JSON.stringify(results,null,2));}
process.exitCode=results.some(r=>r.status==='Fail')?1:0;
})().catch(e=>{console.error(e);process.exitCode=1});
