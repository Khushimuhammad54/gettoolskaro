const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {chromium}=require(process.env.PW||"playwright");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CH,args:["--disable-gpu"]});
 try{
  const page=await browser.newPage({serviceWorkers:"block"}),errors=[];
  await page.addInitScript(()=>{
   window.copiedText=null;
   Object.defineProperty(navigator,"clipboard",{value:{writeText:async text=>{window.copiedText=text;}}});
  });
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",async route=>{
   const u=new URL(route.request().url());
   if(u.hostname==="api.dictionaryapi.dev")return route.fulfill({json:[{word:"<img src=x>",phonetics:[{text:"<b>phonetic</b>",audio:"javascript:alert(1)"}],meanings:[{partOfSpeech:"<i>noun</i>",definitions:[{definition:"<img src=x>"}],synonyms:["<b>word</b>"]}]}]});
   if(u.hostname!=="gtk.test")return route.abort();
   const root=path.resolve("out"),f=path.resolve(root,"."+decodeURIComponent(u.pathname)+(u.pathname.endsWith("/")?"index.html":""));
   if(!f.startsWith(root+"/")||!fs.existsSync(f)||!fs.statSync(f).isFile())return route.fulfill({status:404});
   return route.fulfill({path:f,contentType:{".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json"}[path.extname(f)]||"application/octet-stream"});
  });
  const visit=slug=>page.goto("http://gtk.test/tools/"+slug+"/");
  await visit("unit-converter");
  await page.locator("#uc-val").fill("0");
  await page.locator("#uc-cat").selectOption("temp");
  assert(await page.locator("#uc-temp-row").isVisible());
  assert(!(await page.locator("#uc-main-row").isVisible()));
  await page.locator("#uc-tto").selectOption("Fahrenheit");
  await page.locator("#uc-btn").click();assert.match(await page.locator("#uc-out").innerText(),/32.00 Fahrenheit/);
  await page.locator("#uc-val").fill("-300");await page.locator("#uc-btn").click();
  assert.match(await page.locator("#uc-out").innerText(),/absolute zero/);
  for(const cat of ["length","weight","area","volume","speed","time","data","temp","length"]){
   await page.locator("#uc-cat").selectOption(cat);
   assert.equal(await page.locator("#uc-temp-row").isVisible(),cat==="temp");
   assert.equal(await page.locator("#uc-main-row").isVisible(),cat!=="temp");
   await page.locator("#uc-val").fill("1");await page.locator("#uc-btn").click();
   assert(await page.locator("#uc-out").isVisible());
   assert.doesNotMatch(await page.locator("#uc-out").innerText(),/NaN|undefined/);
  }
  console.log("PASS unit categories and temperature validation");
  await visit("worldwide-dictionary");
  await page.locator("#dict-word").fill("test");await page.locator("#dict-btn").click();
  await page.locator("#dict-out.show").waitFor();
  assert.equal(await page.locator("#dict-out img, #dict-out audio, #dict-out i").count(),0);
  assert.match(await page.locator("#dict-out").innerText(),/<img src=x>/);
  console.log("PASS untrusted dictionary content");
  await visit("pdf-merger");
  const bad={name:"<img src=x onerror=alert(1)>.pdf",mimeType:"application/pdf",buffer:Buffer.from("invalid")};
  await page.locator("#pm-file").setInputFiles([bad,{name:"other.pdf",mimeType:"application/pdf",buffer:Buffer.from("invalid")}]);
  await page.locator("#pm-btn").click();await page.locator("#pm-out.show").waitFor();
  assert.equal(await page.locator("#pm-out img").count(),0);
  assert.match(await page.locator("#pm-out").innerText(),/onerror/);
  console.log("PASS untrusted filename");
  await visit("url-encoder");
  await page.locator("#ue-in").fill("hello world");await page.locator("#ue-enc").click();
  await page.locator("#ue-copy").click();
  await page.waitForFunction(()=>window.copiedText==="hello%20world");
  assert.match(await page.locator("#ue-copy").innerText(),/Copied/);
  console.log("PASS copy result and feedback");
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
