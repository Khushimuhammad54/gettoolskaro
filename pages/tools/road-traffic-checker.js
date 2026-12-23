import Head from 'next/head';

const BODY = `<div class="wrap">
<div class="crumbs"><a href="/">Home</a> › <a href="/tools/">Tools</a> › Road Traffic Checker</div>
<h1 class="page">Road Traffic Checker — Distance, Travel Time &amp; Live Traffic</h1>
<p class="lede">Check the road distance and estimated travel time between any two cities in the world, see fuel use, find petrol pumps and ATMs near you, and open live traffic on the map — free, no sign-up.</p>

<h2>Check Road Distance and Travel Time</h2>
<div class="toolbox">
<label for="rt-from">From city</label>
<input type="text" id="rt-from" placeholder="e.g. Faisalabad" autocomplete="off">
<label for="rt-to">To city</label>
<input type="text" id="rt-to" placeholder="e.g. Lahore" autocomplete="off">
<div class="row2"><div><label for="rt-mode">Travel by</label><select id="rt-mode"><option value="car">Car</option><option value="bus">Bus</option><option value="walk">Walking</option></select></div>
<div><label for="rt-depart">Leaving at (optional)</label><input type="time" id="rt-depart"></div></div>
<div class="row2"><div><label for="rt-mileage">Fuel average (km per litre)</label><input type="number" id="rt-mileage" placeholder="e.g. 14" step="any" min="1"></div>
<div><label for="rt-price">Fuel price per litre (optional)</label><input type="number" id="rt-price" placeholder="e.g. 280" step="any" min="0"></div></div>
<button class="btn" id="rt-btn" type="button">Check Route</button>
<div class="result" id="rt-out" aria-live="polite" style="white-space:normal;word-break:break-word"></div>
</div>
<p style="font-size:14px"><b>Honest note:</b> distance and time here are a road estimate. Live road closures, road work and traffic lines change minute by minute — tap the live traffic map link in your result to see the real road condition right now before you leave.</p>

<h2>Petrol Pump and ATM Near Me</h2>
<div class="toolbox">
<label for="rt-place">Your city or area</label>
<input type="text" id="rt-place" placeholder="e.g. Faisalabad" autocomplete="off">
<div style="display:flex;flex-wrap:wrap;gap:8px">
<button class="btn" id="rt-fuel-btn" type="button">Petrol Pumps Near Me</button>
<button class="btn" id="rt-atm-btn" type="button">ATMs Near Me</button>
<button class="btn" id="rt-geo-btn" type="button">Use My Location</button>
</div>
<div class="result" id="rt-near-out" aria-live="polite" style="white-space:normal;word-break:break-word"></div>
</div>
<p style="font-size:14px">Petrol pump and ATM locations come from <a href="https://www.openstreetmap.org/" rel="noopener">OpenStreetMap</a>. In small towns some pumps or ATMs may be missing from the map, so also check the map link in the result.</p>

<details class="guide-panel"><summary>How to Use the Road Traffic Checker</summary>
<ol>
<li>Type your starting city in From and your destination city in To, for example Faisalabad to Lahore.</li>
<li>Pick car, bus or walking, and add your leaving time if you want an arrival time.</li>
<li>Add your fuel average and fuel price to see litres needed and estimated fuel cost.</li>
<li>Press Check Route for distance in km and miles, estimated time and arrival time.</li>
<li>Tap the live traffic link to see road closures, road work and traffic lines on the map right now.</li>
</ol></details>

<details class="guide-panel"><summary>Example: Faisalabad to Lahore</summary>
<p>Faisalabad to Lahore is about 140 km by road (about 87 miles). By car it usually takes around 2 hours, so leaving at 9:00 AM means arriving at about 11:00 AM if the road is clear. A car giving 14 km per litre would use about 10 litres of fuel for this trip. Always open the live traffic link before leaving, because a closed road or heavy traffic can add a lot of time.</p></details>

<h2>Road Traffic Checker FAQs</h2>
<div class="faq"><h3>Can this tool tell me if a road is closed right now?</h3><p>Not by itself. Road closures, road work and traffic lines change every minute and only live map services and local traffic authorities hold that data. This tool gives you distance and estimated time, plus a live traffic map link where you can see the real road condition right now.</p></div>
<div class="faq"><h3>How accurate is the travel time?</h3><p>It is an estimate based on road distance and normal driving speed. Bus travel is estimated slower than car, and walking uses about 5 km/h. Heavy traffic, weather, toll stops and rest breaks will make the real trip longer.</p></div>
<div class="faq"><h3>How do I find a petrol pump or ATM near me?</h3><p>Type your city or area above and press Petrol Pumps Near Me or ATMs Near Me, or press Use My Location. You will see nearby places from OpenStreetMap with a map link for each one. Some places in small towns may not be on the map yet.</p></div>
<div class="faq"><h3>Does it work for cities outside Pakistan?</h3><p>Yes. It works worldwide — type any two cities, for example London to Manchester or New York to Boston, and you will get distance, estimated time and a live traffic link.</p></div>
<div class="faq"><h3>How is fuel cost calculated?</h3><p>Fuel needed equals distance divided by your fuel average in km per litre. Fuel cost equals litres needed multiplied by your fuel price per litre. Leave the price empty if you only want litres.</p></div>
<div class="share"></div>

<section class="block"><h2>Related Tools</h2>
<div class="related"><a href="/tools/weather-converter/">Weather Converter &amp; Live Weather</a><a href="/tools/unit-converter/">Unit Converter</a><a href="/tools/currency-converter/">Currency Converter</a><a href="/tools/days-calculator/">Days Calculator</a></div>
</section>
</div>`;

const SCRIPTS = [{ code: `
(function(){
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
async function geocode(q){
  var r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=1&language=en&format=json');
  var d=await r.json();
  if(!d.results||!d.results.length)throw new Error('notfound:'+q);
  return d.results[0];
}
function fmtTime(mins){
  if(mins<60)return Math.round(mins)+' minutes';
  var h=Math.floor(mins/60),m=Math.round(mins%60);
  return h+' hr'+(h>1?'s':'')+(m?' '+m+' min':'');
}
var btn=document.getElementById('rt-btn'),out=document.getElementById('rt-out');
if(btn&&out)btn.addEventListener('click',async function(){
  var from=document.getElementById('rt-from').value.trim(),to=document.getElementById('rt-to').value.trim();
  if(!from||!to){out.innerHTML='<p style="color:#b91c1c">Please type both cities, for example Faisalabad and Lahore.</p>';out.classList.add('show');return;}
  btn.disabled=true;out.innerHTML='<p>Checking route …</p>';out.classList.add('show');
  try{
    var a=await geocode(from),b=await geocode(to);
    var km=null,mins=null,estimated=false;
    try{
      var rr=await fetch('https://router.project-osrm.org/route/v1/driving/'+a.longitude+','+a.latitude+';'+b.longitude+','+b.latitude+'?overview=false');
      var rd=await rr.json();
      if(rd.code==='Ok'&&rd.routes&&rd.routes.length){km=rd.routes[0].distance/1000;mins=rd.routes[0].duration/60;}
    }catch(e){}
    if(km===null){
      var R=6371,dLa=(b.latitude-a.latitude)*Math.PI/180,dLo=(b.longitude-a.longitude)*Math.PI/180;
      var s=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(a.latitude*Math.PI/180)*Math.cos(b.latitude*Math.PI/180)*Math.sin(dLo/2)*Math.sin(dLo/2);
      km=2*R*Math.asin(Math.sqrt(s))*1.25;mins=km/60*60;estimated=true;
    }
    var mode=document.getElementById('rt-mode').value;
    if(mode==='bus')mins=mins*1.35;
    if(mode==='walk')mins=km/5*60;
    var miles=km*0.621371;
    var h='<div style="text-align:center;margin:6px 0"><div style="font-size:20px;font-weight:700">'+esc(a.name)+' → '+esc(b.name)+'</div>';
    h+='<div style="font-size:40px;font-weight:800;line-height:1.15">'+km.toFixed(1)+' km</div>';
    h+='<div>'+miles.toFixed(1)+' miles · Estimated time: <b>'+fmtTime(mins)+'</b>'+(estimated?' (straight-line estimate)':'')+'</div></div>';
    var dep=document.getElementById('rt-depart').value;
    if(dep){
      var parts=dep.split(':'),arr=new Date();arr.setHours(+parts[0],+parts[1],0,0);
      arr=new Date(arr.getTime()+mins*60000);
      h+='<p style="text-align:center">Leaving at <b>'+esc(dep)+'</b> → arrive about <b>'+arr.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'</b></p>';
    }
    var mileage=parseFloat(document.getElementById('rt-mileage').value),price=parseFloat(document.getElementById('rt-price').value);
    if(mileage>0){
      var litres=km/mileage;
      h+='<p style="text-align:center">Fuel needed: <b>'+litres.toFixed(1)+' litres</b>';
      if(price>0)h+=' · Estimated fuel cost: <b>'+Math.round(litres*price).toLocaleString()+'</b>';
      h+='</p>';
    }
    var maps='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a.name+(a.country?', '+a.country:''))+'&destination='+encodeURIComponent(b.name+(b.country?', '+b.country:''))+'&travelmode=driving';
    h+='<p style="text-align:center"><a class="btn" style="display:inline-block;text-decoration:none" href="'+maps+'" target="_blank" rel="noopener">See Live Traffic, Road Closures &amp; Route on Map</a></p>';
    h+='<p style="text-align:center"><a href="/tools/weather-converter/">Check weather in '+esc(b.name)+' before you leave</a></p>';
    out.innerHTML=h;
  }catch(e){
    var msg=String(e.message||'');
    out.innerHTML='<p style="color:#b91c1c">'+(msg.indexOf('notfound:')===0?'City not found: '+esc(msg.slice(9))+'. Check the spelling and try again.':'Could not check the route right now. Please check your connection and try again.')+'</p>';
  }finally{btn.disabled=false;}
});
var nearOut=document.getElementById('rt-near-out'),myPos=null;
async function near(kind){
  var place=document.getElementById('rt-place').value.trim();
  var lat,lon,label;
  nearOut.innerHTML='<p>Searching nearby …</p>';nearOut.classList.add('show');
  try{
    if(myPos&&!place){lat=myPos.lat;lon=myPos.lon;label='your location';}
    else{
      if(!place){nearOut.innerHTML='<p style="color:#b91c1c">Type your city or area first, or press Use My Location.</p>';return;}
      var p=await geocode(place);lat=p.latitude;lon=p.longitude;label=p.name;
    }
    var what=kind==='fuel'?'petrol station':'atm';
    var vb=(lon-0.09)+','+(lat+0.07)+','+(lon+0.09)+','+(lat-0.07);
    var r=await fetch('https://nominatim.openstreetmap.org/search?q='+encodeURIComponent(what+' near '+label)+'&format=json&limit=12&viewbox='+vb+'&bounded=1');
    var d=await r.json();
    var items=(Array.isArray(d)?d:[]).map(function(el){
      var la=parseFloat(el.lat),lo=parseFloat(el.lon);
      var dLa=(la-lat)*111,dLo=(lo-lon)*111*Math.cos(lat*Math.PI/180);
      return {name:el.name||(kind==='fuel'?'Petrol pump':'ATM'),lat:la,lon:lo,dist:Math.sqrt(dLa*dLa+dLo*dLo)};
    }).filter(function(x){return x.lat&&x.lon;}).sort(function(x,y){return x.dist-y.dist;}).slice(0,10);
    var title=kind==='fuel'?'Petrol pumps':'ATMs';
    if(!items.length){
      nearOut.innerHTML='<p>No '+title.toLowerCase()+' found on the map near '+esc(label)+' yet. <a href="https://www.google.com/maps/search/'+encodeURIComponent(title+' near '+label)+'" target="_blank" rel="noopener">Search on Google Maps</a></p>';
      return;
    }
    var h='<h3 style="margin:6px 0">'+title+' near '+esc(label)+'</h3><ul style="text-align:left">';
    items.forEach(function(x){
      h+='<li><b>'+esc(x.name)+'</b> — about '+x.dist.toFixed(1)+' km · <a href="https://www.google.com/maps/search/?api=1&query='+x.lat+','+x.lon+'" target="_blank" rel="noopener">Open in Maps</a></li>';
    });
    h+='</ul><p style="font-size:13px">Locations from OpenStreetMap; some places may be missing in small towns.</p>';
    nearOut.innerHTML=h;
  }catch(e){
    var msg=String(e.message||'');
    nearOut.innerHTML='<p style="color:#b91c1c">'+(msg.indexOf('notfound:')===0?'Place not found: '+esc(msg.slice(9))+'. Check the spelling.':'Could not load nearby places right now. Please try again in a minute.')+'</p>';
  }
}
var fb=document.getElementById('rt-fuel-btn'),ab=document.getElementById('rt-atm-btn'),gb=document.getElementById('rt-geo-btn');
if(fb)fb.addEventListener('click',function(){near('fuel');});
if(ab)ab.addEventListener('click',function(){near('atm');});
if(gb)gb.addEventListener('click',function(){
  if(!navigator.geolocation){nearOut.innerHTML='<p style="color:#b91c1c">Location is not supported in this browser. Type your city instead.</p>';nearOut.classList.add('show');return;}
  nearOut.innerHTML='<p>Finding your location …</p>';nearOut.classList.add('show');
  navigator.geolocation.getCurrentPosition(function(pos){
    myPos={lat:pos.coords.latitude,lon:pos.coords.longitude};
    document.getElementById('rt-place').value='';
    nearOut.innerHTML='<p>Location found. Now press Petrol Pumps Near Me or ATMs Near Me.</p>';
  },function(){nearOut.innerHTML='<p style="color:#b91c1c">Location permission was not given. Type your city instead.</p>';});
});
})();
` }];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Road Traffic Checker Free — Distance &amp; Travel Time</title>
        <meta name="description" content={"Check road distance, estimated travel time, arrival time and fuel cost between any two cities free, find petrol pumps and ATMs near you, and open live traffic."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/road-traffic-checker/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Road Traffic Checker — Distance, Travel Time & Live Traffic"} />
        <meta property="og:description" content={"Road distance in km and miles, estimated travel time, fuel cost, petrol pumps and ATMs near you, plus a live traffic map link. Free, no sign-up."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/road-traffic-checker/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=road-traffic-checker"} />
        <meta property="og:image:alt" content={"Road Traffic Checker — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Road Traffic Checker — Distance, Travel Time & Live Traffic"} />
        <meta name="twitter:description" content={"Road distance in km and miles, estimated travel time, fuel cost, petrol pumps and ATMs near you, plus a live traffic map link. Free, no sign-up."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=road-traffic-checker"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-23\", \"name\": \"Road Traffic Checker\", \"url\": \"https://gettoolskaro.com/tools/road-traffic-checker/\", \"description\": \"Check road distance, estimated travel time, arrival time and fuel cost between any two cities free, find petrol pumps and ATMs near you, and open live traffic.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can this tool tell me if a road is closed right now?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not by itself. Road closures, road work and traffic lines change every minute and only live map services and local traffic authorities hold that data. This tool gives distance and estimated time, plus a live traffic map link where you can see the real road condition right now.\"}}, {\"@type\": \"Question\", \"name\": \"How accurate is the travel time?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It is an estimate based on road distance and normal driving speed. Bus travel is estimated slower than car, and walking uses about 5 km/h. Heavy traffic, weather, toll stops and rest breaks will make the real trip longer.\"}}, {\"@type\": \"Question\", \"name\": \"How do I find a petrol pump or ATM near me?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Type your city or area and press Petrol Pumps Near Me or ATMs Near Me, or press Use My Location. You will see nearby places from OpenStreetMap with a map link for each one.\"}}, {\"@type\": \"Question\", \"name\": \"Does it work for cities outside Pakistan?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. It works worldwide, for example London to Manchester or New York to Boston.\"}}, {\"@type\": \"Question\", \"name\": \"How is fuel cost calculated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Fuel needed equals distance divided by your fuel average in km per litre. Fuel cost equals litres needed multiplied by your fuel price per litre.\"}}]}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools\",\"item\":\"https://gettoolskaro.com/tools/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Road Traffic Checker\",\"item\":\"https://gettoolskaro.com/tools/road-traffic-checker/\"}]}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"SoftwareApplication\", \"name\": \"Road Traffic Checker\", \"url\": \"https://gettoolskaro.com/tools/road-traffic-checker/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Web browser\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"publisher\": {\"@id\": \"https://gettoolskaro.com/#organization\"}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
