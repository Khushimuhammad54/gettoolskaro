// GetToolsKaro SEO Checker API (Vercel serverless function).
// Fetches a public web page server-side and returns on-page SEO checks.
// Security: http/https only, private/local addresses blocked (SSRF guard),
// redirect limit, timeout and response-size limit on every fetch.
const dns = require('dns').promises;
const net = require('net');

const UA = 'GetToolsKaro-SEO-Checker/1.0 (+https://gettoolskaro.com/tools/seo-checker/)';
const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 10000;

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const p = ip.split('.').map(Number);
    return p[0] === 10 || p[0] === 127 || p[0] === 0 ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) ||
      (p[0] === 169 && p[1] === 254) ||
      (p[0] === 100 && p[1] >= 64 && p[1] <= 127) ||
      p[0] >= 224;
  }
  const v = ip.toLowerCase();
  return v === '::1' || v === '::' || v.startsWith('fe8') || v.startsWith('fe9') ||
    v.startsWith('fea') || v.startsWith('feb') || v.startsWith('fc') || v.startsWith('fd') ||
    v.startsWith('::ffff:127.') || v.startsWith('::ffff:10.') || v.startsWith('::ffff:192.168.');
}

async function assertPublicUrl(u) {
  if (!['http:', 'https:'].includes(u.protocol)) throw new Error('Only http and https URLs can be checked.');
  const host = u.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('That address is not a public website.');
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) throw new Error('Private or local IP addresses cannot be checked.');
    return;
  }
  let addrs;
  try { addrs = await dns.lookup(host, { all: true }); }
  catch (e) { throw new Error('Could not find that domain. Check the spelling and try again.'); }
  if (!addrs.length || addrs.some(a => isPrivateIp(a.address))) {
    throw new Error('That domain points to a private or local address and cannot be checked.');
  }
}

async function fetchLimited(url, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'manual', signal: ctrl.signal,
      headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,text/plain,*/*' }
    });
    let text = '';
    if (res.body) {
      const reader = res.body.getReader();
      const dec = new TextDecoder('utf-8', { fatal: false });
      let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.length;
        if (total > MAX_BYTES) { try { await reader.cancel(); } catch (e) {} break; }
        text += dec.decode(value, { stream: true });
      }
      text += dec.decode();
    }
    return { status: res.status, headers: res.headers, text, bytes: Buffer.byteLength(text) };
  } finally { clearTimeout(timer); }
}

async function fetchPage(startUrl) {
  let url = startUrl;
  const started = Date.now();
  for (let hop = 0; hop <= 5; hop++) {
    await assertPublicUrl(url);
    const r = await fetchLimited(url.toString(), TIMEOUT_MS);
    if ([301, 302, 303, 307, 308].includes(r.status)) {
      const loc = r.headers.get('location');
      if (!loc) return { ...r, finalUrl: url.toString(), ms: Date.now() - started, redirects: hop };
      if (hop === 5) throw new Error('That page redirects too many times.');
      url = new URL(loc, url);
      continue;
    }
    return { ...r, finalUrl: url.toString(), ms: Date.now() - started, redirects: hop };
  }
  throw new Error('That page redirects too many times.');
}

async function existsAtRoot(origin, path) {
  try {
    const u = new URL(path, origin);
    await assertPublicUrl(u);
    const r = await fetchLimited(u.toString(), 5000);
    return r.status >= 200 && r.status < 300 && r.text.trim().length > 0;
  } catch (e) { return false; }
}

function decode(s) {
  return String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').trim();
}
function metaContent(html, key, attr) {
  const re = new RegExp('<meta[^>]+' + attr + '=["\']' + key + '["\'][^>]*>', 'i');
  const tag = (html.match(re) || [])[0] || '';
  const m = tag.match(/content=["']([^"']*)["']/i);
  return m ? decode(m[1]) : '';
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  let raw = (req.query && req.query.url) || '';
  if (Array.isArray(raw)) raw = raw[0];
  raw = String(raw || '').trim();
  if (!raw) { res.status(400).json({ error: 'Please enter a website URL, for example example.com.' }); return; }
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
  let url;
  try { url = new URL(raw); } catch (e) {
    res.status(400).json({ error: 'That does not look like a valid URL. Try something like example.com or https://example.com/page.' });
    return;
  }
  let page;
  try { page = await fetchPage(url); }
  catch (e) {
    const msg = e && e.name === 'AbortError'
      ? 'That website took too long to respond (over 10 seconds). Please try again.'
      : (e && e.message) || 'Could not load that website.';
    res.status(422).json({ error: msg });
    return;
  }
  const html = page.text || '';
  const finalUrl = new URL(page.finalUrl);
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const desc = metaContent(html, 'description', 'name');
  const robotsMeta = metaContent(html, 'robots', 'name');
  const viewport = metaContent(html, 'viewport', 'name');
  const lang = (html.match(/<html[^>]+lang=["']([^"']+)["']/i) || [])[1] || '';
  const charset = (html.match(/<meta[^>]+charset=["']?([\w-]+)/i) || [])[1] || '';
  const canonTag = (html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i) || [])[0] || '';
  const canonical = decode((canonTag.match(/href=["']([^"']+)["']/i) || [])[1] || '');
  const favicon = /<link[^>]+rel=["'][^"']*icon[^"']*["']/i.test(html);
  const og = ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']
    .filter(k => metaContent(html, k, 'property'));
  const twitter = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']
    .filter(k => metaContent(html, k, 'name'));
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  const h2 = (html.match(/<h2[\s>]/gi) || []).length;
  const ldBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const ldTypes = [];
  for (const b of ldBlocks) {
    try {
      const data = JSON.parse(b[1]);
      const items = Array.isArray(data) ? data : (data['@graph'] || [data]);
      for (const it of items) if (it && it['@type']) ldTypes.push([].concat(it['@type']).join(', '));
    } catch (e) { ldTypes.push('invalid JSON'); }
  }
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  const imgsAlt = imgs.filter(t => /alt=["'][^"']+["']/i.test(t)).length;
  const hrefs = [...html.matchAll(/<a\b[^>]+href=["']([^"']+)["']/gi)].map(m => m[1]);
  let internal = 0, external = 0;
  for (const h of hrefs) {
    if (/^(#|mailto:|tel:|javascript:)/i.test(h)) continue;
    try {
      const u = new URL(h, finalUrl);
      if (u.hostname === finalUrl.hostname) internal++; else external++;
    } catch (e) {}
  }
  const textOnly = decode(html.replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));
  const words = textOnly ? textOnly.split(/\s+/).filter(Boolean).length : 0;
  const [hasRobots, hasSitemap] = await Promise.all([
    existsAtRoot(finalUrl.origin, '/robots.txt'),
    existsAtRoot(finalUrl.origin, '/sitemap.xml')
  ]);

  const checks = [];
  const add = (cat, label, status, detail, fix, pts, max) =>
    checks.push({ category: cat, label, status, detail, fix, points: pts, max });
  // Basics
  if (!title) add('Basics', 'Title tag', 'fail', 'No title tag found.', 'Add a unique title of about 30–60 characters with your main keyword first.', 0, 10);
  else if (title.length < 15 || title.length > 65) add('Basics', 'Title tag', 'warn', '"' + title + '" (' + title.length + ' characters).', 'Aim for about 30–60 characters so Google does not cut it off.', 6, 10);
  else add('Basics', 'Title tag', 'pass', '"' + title + '" (' + title.length + ' characters).', '', 10, 10);
  if (!desc) add('Basics', 'Meta description', 'fail', 'No meta description found.', 'Add a meta description of about 120–160 characters that invites the click.', 0, 10);
  else if (desc.length < 70 || desc.length > 170) add('Basics', 'Meta description', 'warn', desc.length + ' characters.', 'Aim for about 120–160 characters.', 6, 10);
  else add('Basics', 'Meta description', 'pass', desc.length + ' characters.', '', 10, 10);
  if (h1 === 1) add('Basics', 'H1 heading', 'pass', 'Exactly one H1 found.', '', 8, 8);
  else if (h1 === 0) add('Basics', 'H1 heading', 'fail', 'No H1 heading found.', 'Add one clear H1 that says what the page is about.', 0, 8);
  else add('Basics', 'H1 heading', 'warn', h1 + ' H1 headings found.', 'Use one main H1 and H2 for sections.', 4, 8);
  if (h2 >= 2) add('Basics', 'H2 headings', 'pass', h2 + ' H2 headings found.', '', 5, 5);
  else if (h2 === 1) add('Basics', 'H2 headings', 'warn', 'Only one H2 heading.', 'Break the page into sections with H2 headings.', 3, 5);
  else add('Basics', 'H2 headings', 'warn', 'No H2 headings found.', 'Break the page into sections with H2 headings.', 1, 5);
  // Technical
  add('Technical', 'HTTPS', finalUrl.protocol === 'https:' ? 'pass' : 'fail',
    finalUrl.protocol === 'https:' ? 'The page loads over HTTPS.' : 'The page loads over plain HTTP.',
    finalUrl.protocol === 'https:' ? '' : 'Install an SSL certificate and redirect HTTP to HTTPS.',
    finalUrl.protocol === 'https:' ? 8 : 0, 8);
  add('Technical', 'Status code', page.status === 200 ? 'pass' : 'warn',
    'The page returned status ' + page.status + (page.redirects ? ' after ' + page.redirects + ' redirect(s)' : '') + '.',
    page.status === 200 ? '' : 'Important pages should return 200 directly.', page.status === 200 ? 6 : 2, 6);
  add('Technical', 'Canonical URL', canonical ? 'pass' : 'warn',
    canonical ? canonical : 'No canonical link found.',
    canonical ? '' : 'Add a canonical link so Google knows the main version of the page.', canonical ? 6 : 2, 6);
  const noindex = /noindex/i.test(robotsMeta);
  add('Technical', 'Robots meta', noindex ? 'fail' : 'pass',
    robotsMeta ? 'Robots meta: ' + robotsMeta : 'No robots meta, so the page can be indexed.',
    noindex ? 'Remove noindex if this page should appear on Google.' : '', noindex ? 0 : 6, 6);
  add('Technical', 'Mobile viewport', viewport ? 'pass' : 'fail',
    viewport ? 'Viewport meta found.' : 'No viewport meta found.',
    viewport ? '' : 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.', viewport ? 6 : 0, 6);
  add('Technical', 'Language & charset', (lang && charset) ? 'pass' : 'warn',
    'lang=' + (lang || 'missing') + ', charset=' + (charset || 'missing') + '.',
    (lang && charset) ? '' : 'Set <html lang="en"> and a UTF-8 charset meta.', (lang && charset) ? 4 : 2, 4);
  add('Technical', 'Response time', page.ms < 1500 ? 'pass' : (page.ms < 3000 ? 'warn' : 'fail'),
    'Server responded and downloaded in about ' + page.ms + ' ms.',
    page.ms < 1500 ? '' : 'Speed up hosting, caching and heavy scripts.', page.ms < 1500 ? 5 : (page.ms < 3000 ? 3 : 1), 5);
  const kb = Math.round(page.bytes / 1024);
  add('Technical', 'Page size (HTML)', kb < 200 ? 'pass' : (kb < 500 ? 'warn' : 'fail'),
    'HTML size is about ' + kb + ' KB.',
    kb < 200 ? '' : 'Trim inline scripts/styles and compress images.', kb < 200 ? 4 : (kb < 500 ? 2 : 1), 4);
  // Social & schema
  add('Social & Schema', 'Open Graph tags', og.length >= 4 ? 'pass' : (og.length ? 'warn' : 'fail'),
    og.length + ' of 5 key Open Graph tags found' + (og.length ? ' (' + og.join(', ') + ')' : '') + '.',
    og.length >= 4 ? '' : 'Add og:title, og:description, og:image, og:url and og:type for nice social shares.',
    og.length >= 4 ? 6 : (og.length ? 3 : 0), 6);
  add('Social & Schema', 'Twitter card', twitter.length >= 2 ? 'pass' : (twitter.length ? 'warn' : 'fail'),
    twitter.length + ' Twitter card tags found.',
    twitter.length >= 2 ? '' : 'Add twitter:card, twitter:title and twitter:image.',
    twitter.length >= 2 ? 4 : (twitter.length ? 2 : 0), 4);
  add('Social & Schema', 'Favicon', favicon ? 'pass' : 'warn',
    favicon ? 'Favicon link found.' : 'No favicon link found.',
    favicon ? '' : 'Add a favicon so your icon shows in tabs and Google results.', favicon ? 3 : 1, 3);
  add('Social & Schema', 'Structured data (schema)', ldTypes.length ? 'pass' : 'warn',
    ldTypes.length ? 'JSON-LD found: ' + [...new Set(ldTypes)].join(', ') + '.' : 'No JSON-LD structured data found.',
    ldTypes.length ? '' : 'Add JSON-LD schema (for example WebPage, Article or FAQPage). Never add fake ratings.',
    ldTypes.length ? 6 : 2, 6);
  // Content
  add('Content', 'Word count', words >= 300 ? 'pass' : (words >= 120 ? 'warn' : 'fail'),
    'About ' + words + ' words of visible text.',
    words >= 300 ? '' : 'Add useful, original text that answers the search properly.', words >= 300 ? 6 : (words >= 120 ? 3 : 1), 6);
  if (!imgs.length) add('Content', 'Image alt text', 'warn', 'No images found on the page.', 'Add relevant images with descriptive alt text.', 2, 6);
  else {
    const pct = Math.round(imgsAlt / imgs.length * 100);
    add('Content', 'Image alt text', pct >= 90 ? 'pass' : (pct >= 50 ? 'warn' : 'fail'),
      imgsAlt + ' of ' + imgs.length + ' images have alt text (' + pct + '%).',
      pct >= 90 ? '' : 'Write short alt text for every meaningful image.', pct >= 90 ? 6 : (pct >= 50 ? 3 : 1), 6);
  }
  add('Content', 'Internal links', internal >= 3 ? 'pass' : (internal ? 'warn' : 'fail'),
    internal + ' internal links found.',
    internal >= 3 ? '' : 'Link to your related pages so Google and visitors can find them.',
    internal >= 3 ? 5 : (internal ? 3 : 0), 5);
  add('Content', 'External links', external ? 'pass' : 'warn',
    external + ' external links found.',
    external ? '' : 'Linking to trusted sources can help; only where it truly fits.', external ? 3 : 2, 3);
  // Site files
  add('Site Files', 'robots.txt', hasRobots ? 'pass' : 'fail',
    hasRobots ? 'robots.txt found at the site root.' : 'No robots.txt found at the site root.',
    hasRobots ? '' : 'Add a robots.txt that allows crawling and points to your sitemap.', hasRobots ? 5 : 0, 5);
  add('Site Files', 'sitemap.xml', hasSitemap ? 'pass' : 'fail',
    hasSitemap ? 'sitemap.xml found at the site root.' : 'No sitemap.xml found at the site root.',
    hasSitemap ? '' : 'Add a sitemap.xml and submit it in Google Search Console.', hasSitemap ? 5 : 0, 5);

  const got = checks.reduce((s, c) => s + c.points, 0);
  const max = checks.reduce((s, c) => s + c.max, 0);
  const score = Math.round(got / max * 100);
  const cats = {};
  for (const c of checks) {
    cats[c.category] = cats[c.category] || { got: 0, max: 0 };
    cats[c.category].got += c.points; cats[c.category].max += c.max;
  }
  const categories = Object.entries(cats).map(([name, v]) =>
    ({ name, score: Math.round(v.got / v.max * 100) }));
  res.status(200).json({
    url: page.finalUrl, status: page.status, score, categories, checks,
    summary: { title, words, images: imgs.length, imagesWithAlt: imgsAlt,
      internalLinks: internal, externalLinks: external, responseMs: page.ms, htmlKb: kb }
  });
};
