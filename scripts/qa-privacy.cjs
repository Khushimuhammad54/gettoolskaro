const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {chromium}=require(process.env.PW||"playwright");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CH,args:["--disable-gpu"]});
 try{
  const page=await browser.newPage({serviceWorkers:"block"}), calls=[];
  await page.route("**/*",async route=>{
   const req=route.request(),url=new URL(req.url());
   if(url.hostname.endsWith(".supabase.co")){
    calls.push({url:url.href,method:req.method(),body:req.postData()});
    if(req.method()==="OPTIONS")return route.fulfill({status:204});
    return route.fulfill({status:200,contentType:"application/json",body:"[]"});
   }
   if(url.hostname!=="gtk.test")return route.abort();
   const root=path.resolve("out"),f=path.resolve(root,"."+decodeURIComponent(url.pathname)+(url.pathname.endsWith("/")?"index.html":""));
   if(!f.startsWith(root+"/")||!fs.existsSync(f)||!fs.statSync(f).isFile())return route.fulfill({status:404});
   return route.fulfill({path:f,contentType:{".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml"}[path.extname(f)]||"application/octet-stream"});
  });
  await page.goto("http://gtk.test/tools/bmi-calculator/");
  await page.waitForSelector(".tk-fb");
  assert.equal(calls.length,0,"Feedback must not contact Supabase before opt-in");
  await page.locator("#tkFbLoad").click();
  await page.waitForFunction(()=>document.querySelector("#tkFbAvg").textContent.includes("No ratings"));
  assert.equal(calls.length,2);
  await page.locator("#tkFbStars button[data-star=\"4\"]").click();
  await page.waitForFunction(()=>document.querySelector("#tkFbMsg").textContent.includes("Thanks"));
  assert(calls.some(c=>c.method==="POST"&&JSON.parse(c.body).stars===4));
  await page.locator("#tkFbName").fill("Test");
  await page.locator("#tkFbBody").fill("<script>synthetic</script>");
  await page.locator("#tkFbForm button").click();
  await page.waitForFunction(()=>document.querySelector("#tkFbMsg").textContent.includes("Comment posted"));
  assert(calls.some(c=>c.method==="POST"&&c.body.includes("synthetic")));
  console.log("PASS feedback opt-in and submission");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
