// GetToolsKaro Worldwide Translator backup (Vercel serverless function).
// The browser first tries the free MyMemory service directly. When its daily
// free quota is used up, the page calls this endpoint, which tries other free
// public translation services in turn. No API key, no paid service.
// Text is only forwarded to the translation service; nothing is stored.
const LANG = /^[a-z]{2,3}(-[a-zA-Z]{2,4})?$/;

async function viaGoogle(text, from, to) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' +
    encodeURIComponent(from) + '&tl=' + encodeURIComponent(to) + '&dt=t&q=' + encodeURIComponent(text);
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error('google ' + r.status);
  const data = await r.json();
  const out = (data && data[0] ? data[0] : []).map((part) => (part && part[0]) || '').join('');
  if (!out) throw new Error('google empty');
  return out;
}

async function viaLingva(text, from, to) {
  const url = 'https://lingva.ml/api/v1/' + encodeURIComponent(from) + '/' +
    encodeURIComponent(to) + '/' + encodeURIComponent(text);
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error('lingva ' + r.status);
  const data = await r.json();
  if (!data || !data.translation) throw new Error('lingva empty');
  return data.translation;
}

async function viaMyMemory(text, from, to) {
  const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) +
    '&langpair=' + encodeURIComponent(from + '|' + to);
  const r = await fetch(url);
  const data = await r.json();
  const out = data && data.responseData && data.responseData.translatedText;
  if (!out || /MYMEMORY WARNING|QUOTA/i.test(out)) throw new Error('mymemory limit');
  return out;
}

module.exports = async (req, res) => {
  const url = new URL(req.url, 'https://gettoolskaro.com');
  const from = url.searchParams.get('from') || '';
  const to = url.searchParams.get('to') || '';
  const q = (url.searchParams.get('q') || '').slice(0, 500);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!q || !LANG.test(from) || !LANG.test(to) || from === to) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'bad request' }));
    return;
  }
  for (const attempt of [viaGoogle, viaLingva, viaMyMemory]) {
    try {
      const text = await attempt(q, from, to);
      res.statusCode = 200;
      res.end(JSON.stringify({ text }));
      return;
    } catch (e) { /* try the next free service */ }
  }
  res.statusCode = 502;
  res.end(JSON.stringify({ error: 'all free translation services are at their limit' }));
};
