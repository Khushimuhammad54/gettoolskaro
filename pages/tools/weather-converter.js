import Head from 'next/head';

const BODY = `<div class="wrap">
<div class="crumbs"><a href="/">Home</a> › <a href="/tools/">Tools</a> › Weather Converter</div>
<h1 class="page">Weather Converter &amp; Live Weather Today</h1>
<p class="lede">Check live weather for any city or country in the world, see the 7-day forecast, and convert temperature, wind, pressure and rainfall units — free, no sign-up.</p>

<h2>Live Weather — Search Any City or Country</h2>
<div class="toolbox">
<label for="wx-place">City or country name</label>
<input type="text" id="wx-place" placeholder="e.g. Faisalabad, London, New York, Pakistan" autocomplete="off">
<div id="wx-suggest" style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0"></div>
<div style="display:flex;flex-wrap:wrap;gap:8px">
<button class="btn" id="wx-live-btn" type="button">Check Weather</button>
<button class="btn" id="wx-geo-btn" type="button">Use My Location</button>
<button class="btn" id="wx-unit-btn" type="button">Show °F</button>
</div>
<div class="result" id="wx-live-out" aria-live="polite" style="white-space:normal;word-break:break-word"></div>
</div>
<p style="font-size:14px">Live weather data by <a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>. Search a city for its exact weather, or a country name for its overall weather. Times shown are local to the place you searched.</p>

<h2>Weather Unit Converter</h2>
<div class="toolbox">
<label for="wx-cat">What are you converting?</label>
<select id="wx-cat"><option value="temperature">Temperature</option><option value="wind">Wind speed</option><option value="pressure">Air pressure</option><option value="rain">Rainfall</option></select>
<label for="wx-val">Value</label>
<input type="number" id="wx-val" placeholder="e.g. 30" step="any">
<div class="row2"><div><label for="wx-from">From</label><select id="wx-from"></select></div>
<div><label for="wx-to">To</label><select id="wx-to"></select></div></div>
<button class="btn" id="wx-btn" type="button">Convert</button>
<div class="result" id="wx-out"></div>
</div>

<details class="guide-panel"><summary>How to Check Live Weather</summary>
<ol>
<li>Type a city name, for example Faisalabad, London or New York — or type a country name like Pakistan.</li>
<li>Tap the matching place from the suggestions, or press Check Weather.</li>
<li>See today's temperature, feels-like, humidity, wind, pressure, rain chance, sunrise and sunset, plus the next 7 days.</li>
<li>Press Show °F to switch between Celsius and Fahrenheit.</li>
</ol></details>

<details class="guide-panel"><summary>How the Weather Converter Works</summary>
<p>Weather is reported in different units around the world, and travellers, pilots, sailors and storm-watchers constantly translate between them. Pick a category, enter the value, and convert instantly. As a quick feel guide for temperature: below 0°C is freezing, 10°C is cold, 20°C is mild and pleasant, 30°C is warm to hot, and 38°C and above is very hot. For wind: 20 km/h is a fresh breeze, 50 km/h is a strong wind, and 90 km/h and above is storm force. Standard sea-level air pressure is 1013 hPa (29.92 inHg). Falling pressure usually means unsettled weather is coming.</p>
<p><a href="/blog/how-to-convert-temperature-wind-and-pressure/">Read the guide: how to convert temperature wind and pressure</a></p></details>

<details class="guide-panel"><summary>Common Weather Conversions</summary>
<ul>
<li><b>0°C = 32°F</b> and <b>100°C = 212°F</b>. A warm day at 30°C is 86°F.</li>
<li><b>100 km/h = 62 mph</b> for wind speed. Divide km/h by 1.609 to get mph.</li>
<li><b>1013 hPa = 29.92 inHg</b>, the standard sea-level air pressure.</li>
<li><b>25.4 mm of rain = 1 inch</b> of rainfall.</li>
</ul>
<p>Type any value above and the converter does the rest. It is free and needs no sign-up.</p>
<h2>Weather FAQs</h2>
<div class="faq"><h3>How do I check the weather in my city?</h3><p>Type your city name in the live weather search above and tap the matching suggestion. You will see today's temperature, feels-like temperature, humidity, wind speed, air pressure, rain chance and a 7-day forecast, all free with no sign-up.</p></div>
<div class="faq"><h3>Can I check weather for a whole country?</h3><p>Yes. Type a country name like Pakistan, United Kingdom or United States and pick it from the suggestions. For exact weather, a city name is better because weather changes from city to city inside one country.</p></div>
<div class="faq"><h3>What does a Weather Converter do?</h3><p>It converts the units weather is reported in: temperature (Celsius, Fahrenheit, Kelvin), wind speed (km/h, mph, m/s, knots), air pressure (hPa, inHg, mmHg) and rainfall (mm, inches).</p></div>
<div class="faq"><h3>Why do forecasts use different units?</h3><p>The US reports temperature in Fahrenheit and wind in mph, most of the world uses Celsius and km/h, aviation and sea weather use knots, and pressure appears as hPa, inHg or mmHg depending on the source.</p></div>
<div class="faq"><h3>What is 100°F in Celsius?</h3><p>100°F is 37.8°C — a very hot day, and the famous crossover point: −40° is the same in both scales.</p></div>
</details>
<div class="share"></div>

<section class="block"><h2>Celsius to Fahrenheit Table (°C to °F)</h2><p>Quick reference for common temperatures. For any other value, use the converter above: °F = °C × 9 ÷ 5 + 32.</p><table><thead><tr><th>Celsius (°C)</th><th>Fahrenheit (°F)</th></tr></thead><tbody><tr><td>-40 °C</td><td>-40 °F</td></tr><tr><td>-20 °C</td><td>-4 °F</td></tr><tr><td>0 °C</td><td>32 °F</td></tr><tr><td>10 °C</td><td>50 °F</td></tr><tr><td>20 °C</td><td>68 °F</td></tr><tr><td>25 °C</td><td>77 °F</td></tr><tr><td>30 °C</td><td>86 °F</td></tr><tr><td>37 °C</td><td>98.6 °F</td></tr><tr><td>40 °C</td><td>104 °F</td></tr><tr><td>100 °C</td><td>212 °F</td></tr></tbody></table></section>
<section class="block"><h2>Weather Units: What You Can Convert</h2><p>Enter a value and pick the unit pair. Temperature converts between Celsius, Fahrenheit and Kelvin. Wind speed, air pressure and rainfall units convert the same way.</p><p>Example: 30 °C is 86 °F, a hot day. 0 °C is 32 °F, the freezing point of water.</p></section>
<section class="block"><h2>Related Tools</h2>
<div class="related"><a href="/tools/unit-converter/">Unit Converter</a><a href="/tools/days-calculator/">Days Calculator</a><a href="/tools/currency-converter/">Currency Converter</a><a href="/tools/percentage-calculator/">Percentage Calculator</a></div>
</section>
</div>`;

const SCRIPTS = [{ code: `
(function(){
var inp=document.getElementById('wx-place'),btn=document.getElementById('wx-live-btn'),geo=document.getElementById('wx-geo-btn'),unitBtn=document.getElementById('wx-unit-btn'),out=document.getElementById('wx-live-out'),sug=document.getElementById('wx-suggest');
if(!inp||!btn||!out)return;
var useF=false,last=null,timer=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function temp(c){return useF?Math.round(c*9/5+32)+'°F':Math.round(c)+'°C';}
var CODES={0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Fog',51:'Light drizzle',53:'Drizzle',55:'Dense drizzle',56:'Freezing drizzle',57:'Freezing drizzle',61:'Light rain',63:'Rain',65:'Heavy rain',66:'Freezing rain',67:'Freezing rain',71:'Light snow',73:'Snow',75:'Heavy snow',77:'Snow grains',80:'Light showers',81:'Showers',82:'Heavy showers',85:'Snow showers',86:'Snow showers',95:'Thunderstorm',96:'Thunderstorm with hail',99:'Thunderstorm with hail'};
function compass(d){var dirs=['N','NE','E','SE','S','SW','W','NW'];return dirs[Math.round(d/45)%8];}
function dayName(iso){try{return new Date(iso+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});}catch(e){return iso;}}
function timeOnly(iso){return iso?String(iso).slice(11,16):'—';}
function render(){
  if(!last)return;
  var p=last.place,d=last.data,c=d.current,dy=d.daily;
  var h='<div style="text-align:center;margin:6px 0">';
  h+='<div style="font-size:20px;font-weight:700">'+esc(p.name)+(p.admin1?', '+esc(p.admin1):'')+(p.country?', '+esc(p.country):'')+'</div>';
  h+='<div style="font-size:52px;font-weight:800;line-height:1.1">'+temp(c.temperature_2m)+'</div>';
  h+='<div style="font-size:16px">'+esc(CODES[c.weather_code]||'Weather')+' · Feels like '+temp(c.apparent_temperature)+'</div>';
  h+='<div style="font-size:13px;opacity:.8">Local time '+esc(timeOnly(c.time))+' · '+esc(d.timezone||'')+'</div></div>';
  var rain=(dy.precipitation_probability_max&&dy.precipitation_probability_max[0]!=null)?dy.precipitation_probability_max[0]+'%':'—';
  var cards=[['Humidity',c.relative_humidity_2m+'%'],['Wind',Math.round(c.wind_speed_10m)+' km/h '+compass(c.wind_direction_10m)],['Pressure',Math.round(c.surface_pressure)+' hPa'],['Rain chance today',rain],['Rain now',(c.precipitation||0)+' mm'],['UV index max',dy.uv_index_max?Math.round(dy.uv_index_max[0]):'—'],['Sunrise',timeOnly(dy.sunrise&&dy.sunrise[0])],['Sunset',timeOnly(dy.sunset&&dy.sunset[0])]];
  h+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0">';
  cards.forEach(function(x){h+='<div style="border:1px solid #cbd5e1;border-radius:10px;padding:10px;text-align:center"><div style="font-size:12px;opacity:.75">'+x[0]+'</div><div style="font-size:17px;font-weight:700">'+x[1]+'</div></div>';});
  h+='</div><h3 style="margin:12px 0 6px">'+dy.time.length+'-Day Forecast</h3>';
  h+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px">';
  for(var i=0;i<dy.time.length;i++){
    h+='<div style="border:1px solid #cbd5e1;border-radius:10px;padding:10px;text-align:center"><div style="font-weight:700;font-size:13px">'+(i===0?'Today':dayName(dy.time[i]))+'</div><div style="font-size:12px;min-height:28px">'+esc(CODES[dy.weather_code[i]]||'')+'</div><div style="font-weight:800">'+temp(dy.temperature_2m_max[i])+'</div><div style="opacity:.75">'+temp(dy.temperature_2m_min[i])+'</div><div style="font-size:12px">Rain '+((dy.precipitation_probability_max[i]==null)?'—':dy.precipitation_probability_max[i]+'%')+'</div></div>';
  }
  h+='</div>';
  out.innerHTML=h;out.classList.add('show');
}
async function loadWeather(place){
  out.innerHTML='<p>Loading weather for '+esc(place.name)+' …</p>';out.classList.add('show');
  var direct='https://api.open-meteo.com/v1/forecast?latitude='+place.latitude+'&longitude='+place.longitude+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max&timezone=auto&forecast_days=7';
  var d=null;
  try{var r0=await fetch('/api/weather/?lat='+place.latitude+'&lon='+place.longitude);d=await r0.json();if(!r0.ok||!d||d.error||!d.current)d=null;}catch(e){d=null;}
  if(!d){var r=await fetch(direct);d=await r.json();if(!r.ok||d.error||!d.current)throw new Error(d.reason||'Weather service busy');}
  last={place:place,data:d};render();
}
async function search(q){
  try{var r0=await fetch('/api/weather/?search='+encodeURIComponent(q));var d0=await r0.json();if(r0.ok&&d0&&d0.results)return d0.results;}catch(e){}
  var r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=6&language=en&format=json');
  var d=await r.json();return d.results||[];
}
async function run(){
  var q=inp.value.trim();
  if(!q){out.innerHTML='<p style="color:#b91c1c">Please type a city or country name first, for example Faisalabad or Pakistan.</p>';out.classList.add('show');inp.focus();return;}
  btn.disabled=true;
  try{
    var res=await search(q);
    if(!res.length){out.innerHTML='<p style="color:#b91c1c">No place found for “'+esc(q)+'”. Check the spelling and try again.</p>';out.classList.add('show');return;}
    await loadWeather(res[0]);
  }catch(e){out.innerHTML='<p style="color:#b91c1c">Could not load weather right now. Please check your connection and try again.</p>';out.classList.add('show');}
  finally{btn.disabled=false;}
}
inp.addEventListener('input',function(){
  clearTimeout(timer);var q=inp.value.trim();
  if(q.length<2){sug.innerHTML='';return;}
  timer=setTimeout(async function(){
    try{
      var res=await search(q);sug.innerHTML='';
      res.forEach(function(p){
        var b=document.createElement('button');b.type='button';b.className='btn';
        b.textContent=p.name+(p.admin1?', '+p.admin1:'')+(p.country?', '+p.country:'');
        b.addEventListener('click',function(){inp.value=p.name;sug.innerHTML='';loadWeather(p).catch(function(){out.innerHTML='<p style="color:#b91c1c">Could not load weather right now. Please try again.</p>';out.classList.add('show');});});
        sug.appendChild(b);
      });
    }catch(e){}
  },350);
});
btn.addEventListener('click',run);
inp.addEventListener('keydown',function(e){if(e.key==='Enter')run();});
unitBtn.addEventListener('click',function(){useF=!useF;unitBtn.textContent=useF?'Show °C':'Show °F';render();});
geo.addEventListener('click',function(){
  if(!navigator.geolocation){out.innerHTML='<p style="color:#b91c1c">Location is not supported in this browser. Type your city name instead.</p>';out.classList.add('show');return;}
  out.innerHTML='<p>Finding your location …</p>';out.classList.add('show');
  navigator.geolocation.getCurrentPosition(function(pos){
    loadWeather({name:'My Location',latitude:pos.coords.latitude,longitude:pos.coords.longitude}).catch(function(){out.innerHTML='<p style="color:#b91c1c">Could not load weather for your location. Type your city name instead.</p>';out.classList.add('show');});
  },function(){out.innerHTML='<p style="color:#b91c1c">Location permission was not given. Type your city name instead.</p>';out.classList.add('show');});
});
})();
` }];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Weather Today &amp; Converter Free — Live City Weather</title>
        <meta name="description" content={"Check live weather today for any city or country free: temperature, feels like, humidity, wind, rain chance and 7-day forecast, plus weather unit converter."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/weather-converter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Live Weather Today & Weather Converter — GetToolsKaro"} />
        <meta property="og:description" content={"Check live weather for any city or country: temperature, humidity, wind, rain chance and 7-day forecast. Plus convert Celsius, Fahrenheit, wind and pressure units free."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/weather-converter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=weather-converter"} />
        <meta property="og:image:alt" content={"Weather Converter and Live Weather Today — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Live Weather Today & Weather Converter — GetToolsKaro"} />
        <meta name="twitter:description" content={"Check live weather for any city or country: temperature, humidity, wind, rain chance and 7-day forecast. Plus convert Celsius, Fahrenheit, wind and pressure units free."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=weather-converter"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"dateModified\": \"2026-12-23\", \"name\": \"Weather Converter and Live Weather Today\", \"url\": \"https://gettoolskaro.com/tools/weather-converter/\", \"description\": \"Check live weather today for any city or country free: temperature, feels like, humidity, wind, rain chance and 7-day forecast, plus weather unit converter.\"}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I check the weather in my city?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Type your city name in the live weather search and tap the matching suggestion. You will see today's temperature, feels-like temperature, humidity, wind speed, air pressure, rain chance and a 7-day forecast, all free with no sign-up.\"}}, {\"@type\": \"Question\", \"name\": \"Can I check weather for a whole country?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Type a country name like Pakistan, United Kingdom or United States and pick it from the suggestions. For exact weather, a city name is better because weather changes from city to city inside one country.\"}}, {\"@type\": \"Question\", \"name\": \"What does a Weather Converter do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It converts the units weather is reported in: temperature (Celsius, Fahrenheit, Kelvin), wind speed (km/h, mph, m/s, knots), air pressure (hPa, inHg, mmHg) and rainfall (mm, inches).\"}}, {\"@type\": \"Question\", \"name\": \"Why do forecasts use different units?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The US reports temperature in Fahrenheit and wind in mph, most of the world uses Celsius and km/h, aviation and sea weather use knots, and pressure appears as hPa, inHg or mmHg depending on the source.\"}}, {\"@type\": \"Question\", \"name\": \"What is 100°F in Celsius?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"100°F is 37.8°C, a very hot day.\"}}]}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools\",\"item\":\"https://gettoolskaro.com/tools/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Weather Converter\",\"item\":\"https://gettoolskaro.com/tools/weather-converter/\"}]}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"SoftwareApplication\", \"name\": \"Weather Converter and Live Weather Today\", \"url\": \"https://gettoolskaro.com/tools/weather-converter/\", \"applicationCategory\": \"UtilitiesApplication\", \"operatingSystem\": \"Web browser\", \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"USD\"}, \"publisher\": {\"@id\": \"https://gettoolskaro.com/#organization\"}}" }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
