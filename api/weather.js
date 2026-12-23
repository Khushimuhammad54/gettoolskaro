// GetToolsKaro Weather API (Vercel serverless function).
// Server-side proxy so the Weather tool works even when a visitor's
// network/DNS/ad-blocker blocks the weather API from the browser, and
// even when Open-Meteo's free daily limit is exhausted on a shared IP:
// falls back to wttr.in and reshapes it to the same format.
// Only fixed weather hosts are fetched; input is a place name or
// validated coordinates (no SSRF).
const UA = 'GetToolsKaro-Weather/1.0 (+https://gettoolskaro.com/tools/weather-converter/)';

async function getJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'User-Agent': UA, 'Accept': 'application/json' } });
    const d = await r.json().catch(() => null);
    if (!r.ok || !d || d.error) throw new Error((d && d.reason) || 'Weather service busy');
    return d;
  } finally { clearTimeout(timer); }
}

// wttr.in (World Weather Online) codes -> approximate WMO codes the page renders
function wmo(code) {
  code = Number(code);
  if (code === 113) return 0;
  if (code === 116) return 2;
  if (code === 119 || code === 122) return 3;
  if ([143, 248, 260].indexOf(code) >= 0) return 45;
  if ([176, 263, 266, 293, 296, 353].indexOf(code) >= 0) return 61;
  if ([299, 302, 356].indexOf(code) >= 0) return 63;
  if ([305, 308, 359].indexOf(code) >= 0) return 65;
  if ([179, 227, 323, 326, 368].indexOf(code) >= 0) return 71;
  if ([230, 329, 332, 335, 338, 371].indexOf(code) >= 0) return 73;
  if ([182, 185, 281, 284, 311, 314, 317, 320, 350, 362, 365, 374, 377].indexOf(code) >= 0) return 51;
  if ([200, 386, 389, 392, 395].indexOf(code) >= 0) return 95;
  return 3;
}
function compassDeg(dir) {
  const dirs = { N: 0, NNE: 22, NE: 45, ENE: 67, E: 90, ESE: 112, SE: 135, SSE: 157, S: 180, SSW: 202, SW: 225, WSW: 247, W: 270, WNW: 292, NW: 315, NNW: 337 };
  return dirs[String(dir || 'N').toUpperCase()] || 0;
}
function to24(t) { // "06:51 AM" -> "06:51"
  const m = String(t || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!m) return '';
  let h = Number(m[1]);
  if (/PM/i.test(m[3] || '') && h < 12) h += 12;
  if (/AM/i.test(m[3] || '') && h === 12) h = 0;
  return String(h).padStart(2, '0') + ':' + m[2];
}

async function wttrFallback(lat, lon) {
  const d = await getJson('https://wttr.in/' + lat + ',' + lon + '?format=j1');
  const c = (d.current_condition || [])[0];
  if (!c) throw new Error('Weather service busy');
  const days = d.weather || [];
  const today = days[0] || {};
  const astro = (today.astronomy || [])[0] || {};
  const date = today.date || new Date().toISOString().slice(0, 10);
  return {
    timezone: '',
    current: {
      time: date + 'T' + (to24(c.observation_time) || '12:00'),
      temperature_2m: Number(c.temp_C),
      relative_humidity_2m: Number(c.humidity),
      apparent_temperature: Number(c.FeelsLikeC),
      is_day: 1,
      precipitation: Number(c.precipMM || 0),
      weather_code: wmo(c.weatherCode),
      surface_pressure: Number(c.pressure),
      wind_speed_10m: Number(c.windspeedKmph),
      wind_direction_10m: compassDeg(c.winddir16Point)
    },
    daily: {
      time: days.map(x => x.date),
      weather_code: days.map(x => wmo(((x.hourly || [])[4] || (x.hourly || [])[0] || {}).weatherCode)),
      temperature_2m_max: days.map(x => Number(x.maxtempC)),
      temperature_2m_min: days.map(x => Number(x.mintempC)),
      precipitation_probability_max: days.map(x =>
        Math.max.apply(null, (x.hourly || []).map(h => Number(h.chanceofrain || 0)).concat([0]))),
      sunrise: days.map(x => x.date + 'T' + to24(((x.astronomy || [])[0] || {}).sunrise)),
      sunset: days.map(x => x.date + 'T' + to24(((x.astronomy || [])[0] || {}).sunset)),
      uv_index_max: days.map(x => Number(x.uvIndex || 0))
    }
  };
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const q = req.query || {};
  try {
    if (q.search != null) {
      const name = String(Array.isArray(q.search) ? q.search[0] : q.search).trim().slice(0, 80);
      if (name.length < 2) { res.status(400).json({ error: 'Type at least 2 letters.' }); return; }
      const d = await getJson('https://geocoding-api.open-meteo.com/v1/search?name=' +
        encodeURIComponent(name) + '&count=6&language=en&format=json');
      res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
      res.status(200).json({ results: d.results || [] });
      return;
    }
    const lat = Number(q.lat), lon = Number(q.lon);
    if (!isFinite(lat) || !isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({ error: 'Invalid coordinates.' }); return;
    }
    let d;
    try {
      d = await getJson('https://api.open-meteo.com/v1/forecast?latitude=' + lat +
        '&longitude=' + lon +
        '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max' +
        '&timezone=auto&forecast_days=7');
    } catch (e) {
      d = await wttrFallback(lat, lon);
    }
    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    res.status(200).json(d);
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'Weather service busy. Please try again in a moment.' });
  }
};
