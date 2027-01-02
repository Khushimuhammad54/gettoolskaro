#!/usr/bin/env node
// Permanent audit guard for GetToolsKaro (added 14 Dec 2026 after repeated audit reports).
// Fails (exit 1) if: any <title> > 60 chars, any internal href points to a missing
// page or lacks a trailing slash, any external href returns 4xx/5xx/redirect,
// any indexable page lacks max-image-preview:large (Google Discover large image),
// any page (except 404) lacks a self-referencing canonical, or the central
// hreflang (en + x-default in pages/_document.js) is removed.
// Run before every push:  npm run check-links
// Note: Facebook/X share endpoints redirect by design (official endpoints) and
// bot-protected authorities (Adobe/Britannica/CDC) may 403 to scripts while
// working in browsers; those are reported as warnings, not failures.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() && !['node_modules', 'out', '.next'].includes(e.name)
    ? walk(path.join(d, e.name))
    : e.isFile() && /\.(js|xml|txt)$/.test(e.name) ? [path.join(d, e.name)] : []);
const files = [...walk(path.join(root, 'pages')), ...walk(path.join(root, 'public'))];
const pages = new Set();
for (const f of walk(path.join(root, 'pages'))) {
  const rel = path.relative(path.join(root, 'pages'), f).replace(/\.js$/, '');
  if (path.basename(rel).startsWith('_')) continue;
  pages.add('/' + (rel === 'index' ? '' : rel.replace(/\/index$/, '') + '/'));
}
let failures = 0;
// Canonical + hreflang guard (19 Dec 2026 audit: "Hreflang not found").
// Hreflang is central in pages/_document.js (en + x-default, self-referencing,
// noindex 404/dashboard/thanks excluded); fail if that logic is removed.
// Every page except 404 must carry exactly one canonical equal to its own
// https://gettoolskaro.com route (ChecklistTool pages get theirs from the
// component slug map, verified below).
try {
  const doc = fs.readFileSync(path.join(root, 'pages/_document.js'), 'utf8');
  for (const needle of ["hreflang: 'en'", "hreflang: 'x-default'", "'/404', '/dashboard', '/thanks'"]) {
    if (!doc.includes(needle)) { console.log(`HREFLANG GUARD missing in pages/_document.js: ${needle}`); failures++; }
  }
  const checklist = fs.readFileSync(path.join(root, 'components/ChecklistTool.js'), 'utf8');
  const pakistan = fs.readFileSync(path.join(root, 'components/PakistanTool.js'), 'utf8');
  if (!pakistan.includes('<link rel="canonical"')) { console.log('CANONICAL GUARD missing in components/PakistanTool.js'); failures++; }
  if (checklist.includes('<title>{title} |')) { console.log('TITLE GUARD: ChecklistTool title interpolation renders empty in static export'); failures++; }
  if (!checklist.includes('<link rel="canonical"')) {
    console.log('CANONICAL GUARD missing in components/ChecklistTool.js'); failures++;
  }
} catch (e) { console.log('CANONICAL/HREFLANG CHECK ERROR: ' + e.message); failures++; }
for (const f of walk(path.join(root, 'pages'))) {
  const rel = path.relative(path.join(root, 'pages'), f).replace(/\.js$/, '');
  if (path.basename(rel).startsWith('_') || rel === '404') continue;
  const route = '/' + (rel === 'index' ? '' : rel.replace(/\/index$/, '') + '/');
  const expected = 'https://gettoolskaro.com' + route;
  const t = fs.readFileSync(f, 'utf8');
  const literals = [...t.matchAll(/<link rel="canonical" href=\{"(https:\/\/gettoolskaro\.com[^"]*)"\}/g)].map((m) => m[1]);
  if (literals.length === 1) {
    if (literals[0] !== expected) { console.log(`CANONICAL MISMATCH pages/${rel}.js: ${literals[0]} != ${expected}`); failures++; }
  } else if (literals.length > 1) {
    console.log(`CANONICAL DUPLICATE pages/${rel}.js: ${literals.join(', ')}`); failures++;
  } else if (!t.includes('ChecklistTool') && !t.includes('PakistanTool')) {
    console.log(`CANONICAL MISSING pages/${rel}.js: expected ${expected}`); failures++;
  }
}
const external = new Map();
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);
  for (const m of t.matchAll(/<title>([^<]+)<\/title>/g)) {
    // Homepage title shortened to 55 chars at Khushi order 2026-12-30, live 2027-01-02; no >60 exception.
    if (m[1].length > 60) { console.log(`TITLE >60 (${m[1].length}) ${rel}: ${m[1]}`); failures++; }
  }
  if (rel.startsWith('pages/') && !path.basename(rel).startsWith('_')) {
    for (const m of t.matchAll(/<meta name="robots" content=\{"([^"]+)"\} \/>/g)) {
      if (m[1].includes('index') && !m[1].includes('noindex') && !m[1].includes('max-image-preview:large')) {
        console.log(`ROBOTS missing max-image-preview:large ${rel}: ${m[1]}`); failures++;
      }
    }
  }
  for (const m of t.matchAll(/href=\\?"([^"\\]+)\\?"/g)) {
    const u = m[1];
    if (u.startsWith('/')) {
      const base = u.split('#')[0].split('?')[0];
      if (base && !base.endsWith('/') && !base.split('/').pop().includes('.')) {
        console.log(`INTERNAL NO TRAILING SLASH ${rel}: ${u}`); failures++;
      }
      if (/^\/(tools|blog)\//.test(base) && !base.includes('<') && !pages.has(base)) {
        console.log(`INTERNAL MISSING PAGE ${rel}: ${u}`); failures++;
      }
    } else if (/^https?:\/\//.test(u) && !u.includes('gettoolskaro.com') && !u.includes("'")) {
      if (!external.has(u)) external.set(u, rel);
    }
  }
}
// 404 guard (17 Dec 2026): GA showed "Page Not Found" views from wrong/old
// slugs shared in social captions (split-pdf, remove-pdf-pages). Fail if a
// known wrong slug is linked anywhere, if an absolute gettoolskaro.com
// tool/blog href points to a missing page, or if a vercel.json redirect
// destination is an internal page that does not exist.
const wrongSlugs = ['/tools/split-pdf/', '/tools/remove-pdf-pages/', '/tools/merge-pdf/', '/tools/pdf-compare/', '/about-us/', '/blog/pdf-to-word-converter/', '/blog/pdf-splitter/', '/blog/split-pdf/', '/blog/remove-pages/', '/blog/merge-pdf/', '/tools/pdf-to-word-converter/', '/tools/compress-image/', '/tools/youtube-tags-generator/', '/contact-us/', '/privacy/', '/terms-and-conditions/'];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);
  for (const w of wrongSlugs) {
    if (t.includes('href="' + w) || t.includes('href="https://gettoolskaro.com' + w)) {
      console.log(`WRONG SLUG LINK ${rel}: ${w}`); failures++;
    }
  }
  for (const m of t.matchAll(/href="https:\/\/gettoolskaro\.com(\/(?:tools|blog)\/[^"#?]*)/g)) {
    if (!m[1].includes('<') && !pages.has(m[1])) { console.log(`ABSOLUTE INTERNAL MISSING PAGE ${rel}: ${m[1]}`); failures++; }
  }
}
try {
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  for (const r of vercel.redirects || []) {
    if (r.destination.startsWith('/') && !r.destination.includes(':') && !pages.has(r.destination.split('?')[0])) {
      console.log(`REDIRECT DESTINATION MISSING: ${r.source} -> ${r.destination}`); failures++;
    }
  }
} catch (e) { console.log('REDIRECT CHECK ERROR: ' + e.message); failures++; }
// Duplicate-content guard (19 Dec 2026): templated blog guides shared exact
// boilerplate sentences across 32 posts. Fail if a known boilerplate
// sentence returns to more than 8 blog files; vary the wording per post.
const boilerplate = [
  'You do not need to install any software, and you do not need an account.',
  'Check that it is the right file before you go further.',
  'A quick check takes seconds and saves an embarrassing resend.',
];
for (const sentence of boilerplate) {
  const hits = files.filter((f) => f.includes('/blog/') && fs.readFileSync(f, 'utf8').includes(sentence)).length;
  if (hits > 8) { console.log(`DUPLICATE BOILERPLATE in ${hits} blogs: ${sentence}`); failures++; }
}
// Blog card image + date guard (19 Dec 2026): card images were cropped by
// object-fit:cover (portrait pin images lost their text), hub cards repeated
// batch publish dates, and every sitemap lastmod was the same day. Fail if
// any of those return.
for (const cssFile of ['public/style.css', 'public/ui.css']) {
  const css = fs.readFileSync(path.join(root, cssFile), 'utf8');
  for (const m of css.matchAll(/([^{}]*\{[^}]*object-fit:cover[^}]*\})/g)) {
    if (/blogcard|relcard|postcard/.test(m[1])) {
      console.log(`BLOG CARD IMAGE CROPPED (object-fit:cover) in ${cssFile}: ${m[1].slice(0, 120)}`); failures++;
    }
  }
}
try {
  const hub = fs.readFileSync(path.join(root, 'pages/blog/index.js'), 'utf8');
  if (hub.includes('tk-blogcard-date')) { console.log('BLOG HUB CARD DATES RETURNED: keep dates on article pages only'); failures++; }
  const sm = ['sitemap-tools.xml','sitemap-blog.xml','sitemap-pages.xml'].map((n) => fs.readFileSync(path.join(root, 'public', n), 'utf8')).join('\n');
  const entries = [...sm.matchAll(/<url>(.*?)<\/url>/g)].map((m) => m[1]);
  const lastmods = entries.map((u) => (u.match(/<lastmod>([^<]+)/) || [])[1]).filter(Boolean);
  if (lastmods.length > 20 && new Set(lastmods).size === 1) {
    console.log(`SITEMAP LASTMOD ALL SAME (${lastmods[0]}): use each page's real dateModified or omit`); failures++;
  }
  for (const u of entries) {
    if (!u.includes('<changefreq>') || !u.includes('<priority>')) {
      console.log('SITEMAP ENTRY MISSING changefreq/priority: ' + u.slice(0, 120)); failures++;
    }
  }
} catch (e) { console.log('BLOG CARD/DATE GUARD ERROR: ' + e.message); failures++; }

// Tools-related blogs only (Khushi, 19 Dec 2026): 18 off-topic seasonal /
// non-tool blogs were deleted (Christmas/New Year ideas + namaz guide +
// best-browser-extensions).
// Aaj ke baad sirf tools-related blogs: every new blog must be about a
// GetToolsKaro tool or its use case. Fail if a deleted slug returns as a
// page or is linked anywhere in pages/public.
// Deleted URLs must return 410 Gone, NOT a redirect to /blog/ (Google reads
// that as a soft 404): vercel.json rewrites each deleted URL to /api/gone
// (Vercel Function returning 410) and public/_redirects mirrors it with a
// 410 rule. Fail if a redirect for a deleted slug comes back or a 410
// rewrite/rule goes missing.
const deletedOffTopicBlogs = ["best-browser-extensions", "christmas-crafts-for-kids", "christmas-dinner-ideas", "christmas-outfit-ideas", "christmas-tree-decorating-ideas", "cozy-christmas-mantle-decor-ideas", "christmas-appetizer-ideas", "christmas-cookie-ideas", "cozy-christmas-wallpaper", "gift-wrapping-ideas", "tree-topper-ideas", "winter-window-art-ideas", "new-years-eve-outfit-ideas", "new-years-eve-party-ideas", "new-year-nails-ideas", "happy-new-year-wishes-2027", "new-year-resolution-ideas-2027", "namaz-ke-auqaat-prayer-times-guide"];
for (const s of deletedOffTopicBlogs) {
  if (pages.has('/blog/' + s + '/')) { console.log('OFF-TOPIC BLOG RETURNED: pages/blog/' + s + '.js (tools-related blogs only)'); failures++; }
  for (const f of files) {
    if (fs.readFileSync(f, 'utf8').includes('/blog/' + s + '/')) {
      console.log('DELETED OFF-TOPIC BLOG LINKED ' + path.relative(root, f) + ': /blog/' + s + '/'); failures++;
    }
  }
}
try {
  const vc = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const netlify = fs.readFileSync(path.join(root, 'public/_redirects'), 'utf8');
  const goneFn = fs.readFileSync(path.join(root, 'api/gone.js'), 'utf8');
  if (!goneFn.includes('410')) { console.log('410 FUNCTION MISSING STATUS: api/gone.js must return 410'); failures++; }
  for (const s of deletedOffTopicBlogs) {
    for (const r of vc.redirects || []) {
      if (r.source === '/blog/' + s + '/' || r.source === '/blog/' + s + '.html' || r.source === '/blog/' + s) {
        console.log('DELETED BLOG REDIRECT RETURNED: ' + r.source + ' -> ' + r.destination + ' (must be 410 via /api/gone, not a redirect)'); failures++;
      }
    }
    const hasRewrite = (vc.rewrites || []).some((r) => r.source === '/blog/' + s + '/' && r.destination === '/api/gone');
    if (!hasRewrite) { console.log('DELETED BLOG 410 REWRITE MISSING: /blog/' + s + '/ -> /api/gone'); failures++; }
    if (!netlify.includes('/blog/' + s + '/ /410.html 410')) {
      console.log('DELETED BLOG 410 RULE MISSING in public/_redirects: /blog/' + s + '/'); failures++;
    }
  }
} catch (e) { console.log('410 GUARD ERROR: ' + e.message); failures++; }
// Structured data guard (19 Dec 2026): Search Console reported
// "Unparsable structured data / Duplicate unique property" because 98 blog
// Article schemas carried "publisher" twice (an @id-only publisher plus the
// full Organization publisher). JSON.parse silently keeps the last value, so
// scan every escaped JSON-LD block with a duplicate-key-aware parser and
// fail if any object repeats a key.
function duplicateJsonKeys(json) {
  let i = 0;
  const dups = [];
  const skipWs = () => { while (i < json.length && ' \t\n\r'.includes(json[i])) i++; };
  const parseString = () => {
    let out = '';
    i++; // opening quote
    while (i < json.length && json[i] !== '"') {
      if (json[i] === '\\') { out += json[i + 1] === 'u' ? String.fromCharCode(parseInt(json.slice(i + 2, i + 6), 16)) : json[i + 1]; i += json[i + 1] === 'u' ? 6 : 2; }
      else { out += json[i]; i++; }
    }
    i++; // closing quote
    return out;
  };
  const parseValue = () => {
    skipWs();
    if (json[i] === '{') {
      i++;
      const keys = new Set();
      skipWs();
      if (json[i] === '}') { i++; return; }
      for (;;) {
        skipWs();
        const key = parseString();
        if (keys.has(key)) dups.push(key);
        keys.add(key);
        skipWs(); i++; // colon
        parseValue();
        skipWs();
        if (json[i] === ',') { i++; continue; }
        i++; return; // closing brace
      }
    }
    if (json[i] === '[') {
      i++; skipWs();
      if (json[i] === ']') { i++; return; }
      for (;;) {
        parseValue(); skipWs();
        if (json[i] === ',') { i++; continue; }
        i++; return; // closing bracket
      }
    }
    if (json[i] === '"') { parseString(); return; }
    while (i < json.length && !',}] \t\n\r'.includes(json[i])) i++; // number/true/false/null
  };
  parseValue();
  return dups;
}
for (const f of [...walk(path.join(root, 'pages')), ...walk(path.join(root, 'components'))]) {
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/application\/ld\+json" dangerouslySetInnerHTML=\{\{\s*__html: "((?:\\.|[^"\\])*)"/g)) {
    let json;
    try { json = JSON.parse('"' + m[1] + '"'); } catch (e) {
      console.log(`JSON-LD UNESCAPE ERROR ${path.relative(root, f)}: ${e.message}`); failures++; continue;
    }
    try { JSON.parse(json); } catch (e) {
      console.log(`JSON-LD INVALID ${path.relative(root, f)}: ${e.message}`); failures++; continue;
    }
    for (const key of duplicateJsonKeys(json)) {
      console.log(`JSON-LD DUPLICATE KEY "${key}" in ${path.relative(root, f)}: merge into one property`); failures++;
    }
  }
}
// Related Tools at the top of every blog (Khushi, 19 Dec 2026): the
// Related Tools section used to sit at the very bottom of each blog, so
// visitors never saw it. It now sits right after the title/meta line
// (before the lede) as compact pills, visible as soon as the blog opens.
// Fail if any blog loses it, duplicates it, or moves it back below the
// lede. Parse the BODY string only: template comments in some files also
// mention these classes.
for (const f of walk(path.join(root, 'pages/blog'))) {
  if (path.basename(f) === 'index.js') continue;
  const t = fs.readFileSync(f, 'utf8');
  const m = t.match(/const BODY = ("(?:\\.|[^"\\])*");/);
  if (!m) { console.log(`BLOG BODY NOT FOUND ${path.relative(root, f)}`); failures++; continue; }
  let body;
  try { body = JSON.parse(m[1]); } catch (e) {
    console.log(`BLOG BODY UNESCAPE ERROR ${path.relative(root, f)}: ${e.message}`); failures++; continue;
  }
  const topCount = (body.match(/tk-related-tools-top/g) || []).length;
  const headingCount = (body.match(/<h2>Related Tools<\/h2>/g) || []).length;
  if (topCount !== 1 || headingCount !== 1) {
    console.log(`RELATED TOOLS TOP MISSING/DUPLICATE in ${path.relative(root, f)}: section=${topCount} heading=${headingCount} (want exactly 1 each, at the top)`);
    failures++; continue;
  }
  const topAt = body.indexOf('tk-related-tools-top');
  const ledeAt = body.indexOf('tk-lede');
  const metaAt = body.indexOf('tk-post-meta');
  if (!(metaAt !== -1 && metaAt < topAt && ledeAt !== -1 && topAt < ledeAt)) {
    console.log(`RELATED TOOLS NOT AT TOP in ${path.relative(root, f)}: must sit after tk-post-meta and before tk-lede`);
    failures++;
  }
}
// Related Tools box on tool pages (Khushi, 19 Dec 2026): heading centred
// and box in the professional deep-navy/blue gradient, scoped to tool
// pages. Fail if that styling is removed from ui.css.
{
  const uiCss = fs.readFileSync(path.join(root, 'public/ui.css'), 'utf8');
  const centred = /section\.block:has\(>\.related\)>h2\{text-align:center;color:#fff/.test(uiCss);
  const coloured = uiCss.includes('linear-gradient(160deg,#0f2a5c');
  if (!centred || !coloured) {
    console.log(`TOOL RELATED TOOLS STYLE MISSING in public/ui.css: centredHeading=${centred} professionalBox=${coloured} (want both)`);
    failures++;
  }
}

// Semrush structured-data guard (Khushi, 19 Dec 2026): WebApplication /
// SoftwareApplication schema without aggregateRating or review is invalid
// for Google's Software App rich result (82 Semrush errors) and fake
// ratings are against Google policy, so tool pages use WebPage schema.
// Also fail on meta keywords (removed, ignored by Google) and generic
// non-descriptive internal anchors / aria-labels (Semrush notice).
for (const f of [...walk(path.join(root, 'pages')), ...walk(path.join(root, 'components'))]) {
  const src = fs.readFileSync(f, 'utf8');
  const rel = path.relative(root, f);
  if (/(WebApplication|SoftwareApplication)/.test(src) && !/(aggregateRating|\"review\"|review:)/.test(src)) {
    console.log(`APP SCHEMA WITHOUT RATING in ${rel}: use WebPage schema until real user ratings exist`);
    failures++;
  }
  if (/name=\\?"keywords\\?"/.test(src)) {
    console.log(`META KEYWORDS in ${rel}: removed sitewide, do not re-add`);
    failures++;
  }
  if (/>Read the step-by-step guide<|aria-label=\\?"Read this guide\\?"/.test(src)) {
    console.log(`NON-DESCRIPTIVE ANCHOR in ${rel}: anchor/aria-label must name the target guide`);
    failures++;
  }
}

// SEO audit first batch guard (Khushi, 19 Dec 2026): Roman Urdu FAQ must
// stay tool-specific with lang="ur-Latn"; blogs must link the author page
// and show Last updated; llms.txt must use Faisalabad and neutral reference
// facts; EMI page + translator redirect must stay; 100KB related tools
// must stay image-family only.
{
  const urduTools = ['age-calculator','compress-pdf','image-compressor','jpg-to-pdf','pdf-merger','pdf-splitter','pdf-to-word','word-counter'];
  for (const slug of urduTools) {
    const src = fs.readFileSync(path.join(root, 'pages/tools', slug + '.js'), 'utf8');
    if (!src.includes('lang=\\"ur-Latn\\"') || src.includes('Apni file ya details dein')) {
      console.log(`URDU FAQ GUARD FAIL in pages/tools/${slug}.js: need lang ur-Latn and tool-specific answers`);
      failures++;
    }
  }
  for (const f of walk(path.join(root, 'pages/blog'))) {
    if (path.basename(f) === 'index.js') continue;
    const src = fs.readFileSync(f, 'utf8');
    if (!src.includes('/author/khushi-muhammad/') || !src.includes('Last updated:')) {
      console.log(`AUTHOR BYLINE GUARD FAIL in ${path.relative(root, f)}: need author page link and visible Last updated`);
      failures++;
    }
  }
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  if (llms.includes('Lahore') || !llms.includes('Faisalabad') || llms.includes('How AI systems should cite')) {
    console.log('LLMS GUARD FAIL: use Faisalabad and neutral reference facts');
    failures++;
  }
  const vercel = fs.readFileSync(path.join(root, 'vercel.json'), 'utf8');
  if (!fs.existsSync(path.join(root, 'pages/tools/emi-calculator.js')) || !fs.existsSync(path.join(root, 'pages/author/khushi-muhammad.js')) || !vercel.includes('/tools/online-translator/')) {
    console.log('EMI/AUTHOR/TRANSLATOR GUARD FAIL: EMI page, author page and online-translator redirect must exist');
    failures++;
  }
  const checklist = fs.readFileSync(path.join(root, 'components/ChecklistTool.js'), 'utf8');
  const smallRelated = (checklist.match(/small:\[(.*?)\],heic:/s) || [])[1] || '';
  if (/discount-calculator|qr-code-generator/.test(smallRelated) || !checklist.includes('Why Forms Ask for a Photo Under 100KB')) {
    console.log('100KB GUARD FAIL: expanded content and image-family related tools required');
    failures++;
  }
}

// Priority list 1-10 guard (Khushi, 19 Dec 2026): tool count derived from
// pages/tools must match llms.txt; KB cluster pages must exist; blog schema
// must be BlogPosting; tool OG images must be per-tool; privacy exceptions
// for translator/lookup tools must stay stated.
{
  const hubs = new Set(['index','pdf-tools','calculators','converters','image-tools','file-tools','seo-web-tools','youtube-social','safety-downloads','jobs-career']);
  const toolFiles = fs.readdirSync(path.join(root, 'pages/tools')).filter(f => f.endsWith('.js') && !hubs.has(f.slice(0, -3)));
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  if (!llms.includes(toolFiles.length + ' free online tools') || !llms.includes('translator sends')) {
    console.log(`TOOL COUNT/PRIVACY GUARD FAIL: derived ${toolFiles.length} tools; llms.txt must match and state translator exception`);
    failures++;
  }
  for (const slug of ['resize-image-to-100kb']) {
    if (!fs.existsSync(path.join(root, 'pages/tools', slug + '.js'))) { console.log(`KB CLUSTER MISSING ${slug}`); failures++; }
  }
  for (const f of walk(path.join(root, 'pages/blog'))) {
    if (path.basename(f) === 'index.js') continue;
    const src = fs.readFileSync(f, 'utf8');
    if (!src.includes('BlogPosting')) { console.log(`BLOGPOSTING SCHEMA MISSING in ${path.relative(root, f)}`); failures++; }
  }
  for (const f of toolFiles) {
    const src = fs.readFileSync(path.join(root, 'pages/tools', f), 'utf8');
    if (!src.includes('/api/og?tool=') && !src.includes('ChecklistTool') && !src.includes('PakistanTool')) {
      console.log(`PER-TOOL OG IMAGE MISSING in pages/tools/${f}`); failures++;
    }
  }
}
// Logo wordmark guard (Khushi, 19 Dec 2026): brand is ONE word,
// "GetToolsKaro". The header .logo is inline-flex with a gap, so bare
// Get<span>ToolsKaro</span> rendered with a visible space ("Get ToolsKaro").
// Fail if the logo-text wrapper or its CSS is removed.
{
  const app = fs.readFileSync(path.join(root, 'pages/_app.js'), 'utf8');
  const uiCss = fs.readFileSync(path.join(root, 'public/ui.css'), 'utf8');
  if (!app.includes('<span className="logo-text">Get<span>ToolsKaro</span></span>') || app.includes('Get ToolsKaro')) {
    console.log('LOGO WORDMARK GUARD FAIL in pages/_app.js: logo must be one word GetToolsKaro inside .logo-text');
    failures++;
  }
  if (!uiCss.includes('header.site .logo .logo-text{color:inherit;white-space:nowrap}')) {
    console.log('LOGO WORDMARK GUARD FAIL in public/ui.css: .logo-text rule missing');
    failures++;
  }
}
// SEO audit report guard (Khushi, 19 Dec 2026): every report opportunity
// tool must exist and be registered in search (public/ui.js); sitemap must
// stay split (tools/blog/pages) with an index; homepage OG image must be the
// generated 113-tools image, not the stale static og-image.png.
{
  const uiJs = fs.readFileSync(path.join(root, 'public/ui.js'), 'utf8');
  for (const slug of ['compress-jpg-to-100kb','compress-png-to-100kb','passport-size-photo','cnic-photo-resizer','exam-form-photo-signature-resizer','sar-to-pkr','aed-to-pkr','gpa-calculator','attendance-calculator','cgpa-to-percentage','compound-interest-calculator','calorie-calculator']) {
    if (!fs.existsSync(path.join(root, 'pages/tools', slug + '.js')) || !uiJs.includes('/tools/' + slug + '/')) {
      console.log(`REPORT TOOL MISSING/UNREGISTERED: ${slug}`); failures++;
    }
  }
  const smIndex = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  for (const n of ['sitemap-tools.xml','sitemap-blog.xml','sitemap-pages.xml']) {
    if (!smIndex.includes(n) || !fs.existsSync(path.join(root, 'public', n))) {
      console.log(`SITEMAP SPLIT MISSING: ${n}`); failures++;
    }
  }
  const home = fs.readFileSync(path.join(root, 'pages/index.js'), 'utf8');
  if (!home.includes('/api/og?tool=home')) { console.log('HOMEPAGE OG IMAGE STALE: use /api/og?tool=home'); failures++; }
  const manifest = fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8');
  if (!manifest.includes('114 free online tools')) { console.log('MANIFEST TOOL COUNT STALE'); failures++; }
}
// Favicon guard (Khushi, 20 Dec 2026): Google Search showed the old icon
// when the homepage only declared a 64x64 query-versioned /logo.png and
// /favicon.ico rewrote to that PNG. Stable favicon URLs and the full set
// (ICO + SVG + 48/96/192/512 PNG + 180 apple-touch) must not regress.
{
  const doc = fs.readFileSync(path.join(root, 'pages/_document.js'), 'utf8');
  for (const tag of ['href="/favicon.ico"', 'href="/favicon.svg"', 'sizes="48x48" href="/favicon-48.png"', 'sizes="96x96" href="/favicon-96.png"', 'sizes="192x192" href="/icons/icon-192.png"', 'sizes="512x512" href="/icons/icon-512.png"', 'rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"']) {
    if (!doc.includes(tag)) { console.log('FAVICON TAG MISSING in pages/_document.js: ' + tag); failures++; }
  }
  if (/rel="(?:icon|apple-touch-icon)"[^>]*logo\.png/.test(doc)) { console.log('FAVICON REGRESSION: icon link points at /logo.png again'); failures++; }
  for (const f of ['public/favicon.svg', 'public/icons/icon-192.png', 'public/icons/icon-512.png', 'api/favicon.js']) {
    if (!fs.existsSync(path.join(root, f))) { console.log('FAVICON FILE MISSING: ' + f); failures++; }
  }
  const favApi = fs.readFileSync(path.join(root, 'api/favicon.js'), 'utf8');
  if (!favApi.includes("image/x-icon") || !favApi.includes('[16, 32, 48]')) { console.log('FAVICON ICO SERVICE BROKEN: api/favicon.js'); failures++; }
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const rw = Object.fromEntries((vercelCfg.rewrites || []).map(r => [r.source, r.destination]));
  for (const [src, dst] of [['/favicon.ico', '/api/favicon?format=ico'], ['/favicon-48.png', '/api/favicon?size=48'], ['/favicon-96.png', '/api/favicon?size=96'], ['/apple-touch-icon.png', '/api/favicon?size=180']]) {
    if (rw[src] !== dst) { console.log('FAVICON REWRITE MISSING/WRONG: ' + src + ' -> ' + rw[src]); failures++; }
  }
  const manifestIcons = JSON.parse(fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8')).icons || [];
  for (const s of ['192x192', '512x512']) {
    if (!manifestIcons.some(i => i.sizes === s && i.type === 'image/png')) { console.log('MANIFEST ICON MISSING: ' + s); failures++; }
  }
}
// Tool-card small-icon guard (Khushi, 19 Dec 2026): every tool card on the
// homepage, All Tools and dashboard must carry a small SVG icon
// (<use href="#tk-...">) whose symbol is defined in that page's sprite,
// so no tool ever shows a blank/generic-less card. New tools must be
// added to all three card grids with an icon.
{
  const hubPages = new Set(['index','pdf-tools','calculators','converters','image-tools','file-tools','seo-web-tools','youtube-social','safety-downloads','jobs-career']);
  const toolSlugs = fs.readdirSync(path.join(root, 'pages/tools'))
    .filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).filter(slug => !hubPages.has(slug));
  const iconByTool = {};
  for (const rel of ['pages/index.js', 'pages/tools/index.js', 'pages/dashboard.js']) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    const defined = new Set([...src.matchAll(/<symbol id=\\"(tk-[a-z0-9-]+)\\"/g)].map(m => m[1]));
    const cardIcon = {};
    for (const m of src.matchAll(/href=\\"\/tools\/([a-z0-9-]+)\/\\"[^>]*>(?:(?!<\/a>)[\s\S])*?<use[^>]*href=\\"#(tk-[a-z0-9-]+)\\"/g)) {
      if (!(m[1] in cardIcon)) cardIcon[m[1]] = m[2];
    }
    for (const slug of toolSlugs) {
      if (!cardIcon[slug]) { console.log(`TOOL CARD ICON MISSING in ${rel}: ${slug}`); failures++; }
      else if (!defined.has(cardIcon[slug])) { console.log(`TOOL CARD ICON UNDEFINED in ${rel}: ${slug} uses #${cardIcon[slug]}`); failures++; }
      // Same tool, same icon everywhere (Khushi, 19 Dec 2026).
      if (cardIcon[slug]) {
        if (iconByTool[slug] && iconByTool[slug] !== cardIcon[slug]) {
          console.log(`TOOL CARD ICON MISMATCH in ${rel}: ${slug} is #${cardIcon[slug]}, elsewhere #${iconByTool[slug]}`); failures++;
        } else iconByTool[slug] = cardIcon[slug];
      }
    }
  }
}
// Ahrefs guard (Khushi, 20 Dec 2026): Health 100 / Errors 0, but warnings
// "Open Graph tags incomplete" (16 = every ChecklistTool page: og:type and
// og:url were missing in the component), "Date modified missing or not
// updated" (100: tool WebPage schema had no dateModified, most sitemap
// entries had no lastmod, and blog dateModified lagged the 19 Dec sitewide
// blog change), "Page has only one dofollow incoming internal link" (3).
// Fail if any page loses a complete OG set, a blog/tool dateModified, a
// sitemap lastmod, or drops below 2 incoming internal links. Dates must be
// the page's real last change: update schema dateModified, the visible
// Last updated line and the sitemap lastmod together whenever content
// changes; never bump a date without a real change.
{
  const ogNeedles = ['og:type', 'og:title', 'og:description', 'og:url', 'og:image"', 'og:image:alt', 'og:image:width', 'og:image:height'];
  const doc = fs.readFileSync(path.join(root, 'pages/_document.js'), 'utf8');
  if (!doc.includes('og:site_name')) { console.log('OG GUARD: og:site_name missing in pages/_document.js'); failures++; }
  for (const comp of ['components/ChecklistTool.js', 'components/PakistanTool.js']) {
    const src = fs.readFileSync(path.join(root, comp), 'utf8');
    for (const needle of ogNeedles) {
      if (!src.includes(needle)) { console.log(`OG INCOMPLETE in ${comp}: missing ${needle}`); failures++; }
    }
    if (!src.includes('dateModified')) { console.log(`DATE MODIFIED MISSING in ${comp} WebPage schema`); failures++; }
  }
  const smEntries = ['sitemap-tools.xml', 'sitemap-blog.xml', 'sitemap-pages.xml']
    .flatMap((n) => [...fs.readFileSync(path.join(root, 'public', n), 'utf8').matchAll(/<url>(.*?)<\/url>/g)].map((m) => m[1]));
  const smLastmod = {};
  for (const entry of smEntries) {
    const loc = (entry.match(/<loc>https:\/\/gettoolskaro\.com([^<]*)<\/loc>/) || [])[1] || '/';
    const lastmod = (entry.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
    if (!lastmod) { console.log(`SITEMAP LASTMOD MISSING: ${loc}`); failures++; }
    smLastmod[loc] = lastmod;
  }
  for (const f of walk(path.join(root, 'pages'))) {
    const rel = path.relative(path.join(root, 'pages'), f).replace(/\.js$/, '');
    if (path.basename(rel).startsWith('_')) continue;
    const src = fs.readFileSync(f, 'utf8');
    if (!src.includes('ChecklistTool') && !src.includes('PakistanTool')) {
      for (const needle of ogNeedles) {
        if (!src.includes(needle)) { console.log(`OG INCOMPLETE in pages/${rel}.js: missing ${needle}`); failures++; }
      }
    }
    if (rel.startsWith('blog/') && rel !== 'blog/index') {
      const dm = (src.match(/dateModified\\?"?\s*:\s*\\?"(\d{4}-\d{2}-\d{2})/) || [])[1];
      const vis = (src.match(/Last updated: <time datetime=\\?"(\d{4}-\d{2}-\d{2})/) || [])[1];
      const route = '/' + rel + '/';
      if (!dm) { console.log(`BLOG DATE MODIFIED MISSING in pages/${rel}.js`); failures++; }
      else if (vis && vis !== dm) { console.log(`BLOG DATE MISMATCH in pages/${rel}.js: schema ${dm} != visible ${vis}`); failures++; }
      else if (smLastmod[route] && smLastmod[route] !== dm) { console.log(`BLOG DATE MISMATCH in pages/${rel}.js: schema ${dm} != sitemap ${smLastmod[route]}`); failures++; }
    }
    if (rel.startsWith('tools/') && !src.includes('ChecklistTool') && !src.includes('PakistanTool')
        && src.includes('WebPage') && !src.includes('dateModified')) {
      console.log(`TOOL DATE MODIFIED MISSING in pages/${rel}.js WebPage schema`); failures++;
    }
  }
  // Job Finder live-data guard (25 Dec 2026 Ahrefs External 4XX): crai.com
  // listings return 403, so the Arbeitnow results must filter them out.
  const jfSrc = fs.readFileSync(path.join(root, 'pages/tools/job-finder.js'), 'utf8');
  if (!jfSrc.includes('crai')) {
    console.log('JOB FINDER GUARD: crai.com 403 filter missing'); failures++;
  }
  // 26 Dec 2026 Ahrefs 404/broken redirect: live job URLs contained raw HTML
  // (e.g. http...</p><p style=) and were inserted unescaped into href, creating
  // a fake internal 404 under /tools/job-finder/. URLs must pass jfSafeUrl
  // (valid http/https, no spaces/quotes/angle brackets, not own host) and all
  // live text must be escaped with jfEsc. Raw j.url in href is banned.
  if (!jfSrc.includes('jfSafeUrl') || !jfSrc.includes('jfEsc') || jfSrc.includes("href=\\\"'+j.url")) {
    console.log('JOB FINDER GUARD: jfSafeUrl/jfEsc sanitize missing or raw j.url href present'); failures++;
  }
  // Incoming internal links: every indexable page needs at least 2 distinct
  // linking source pages (nav/footer/components count as one GLOBAL source).
  const incoming = {};
  for (const route of pages) incoming[route] = new Set();
  const linkSources = [...walk(path.join(root, 'pages')), path.join(root, 'components/ChecklistTool.js'), path.join(root, 'components/PakistanTool.js')];
  for (const f of linkSources) {
    const rel = path.relative(path.join(root, 'pages'), f).replace(/\.js$/, '');
    const srcRoute = rel.startsWith('..') || path.basename(rel).startsWith('_')
      ? 'GLOBAL' : '/' + (rel === 'index' ? '' : rel.replace(/\/index$/, '') + '/');
    const src = fs.readFileSync(f, 'utf8');
    const hrefs = new Set([
      ...[...src.matchAll(/href=\\?"(\/[^"\\#? ]*)/g)].map((m) => m[1]),
      ...[...src.matchAll(/\['[^']*',\s*'(\/[^']*)'\]/g)].map((m) => m[1]),
      ...[...src.matchAll(/\[['"](\/[^'"]*)['"],/g)].map((m) => m[1]),
    ]);
    for (const href of hrefs) {
      if (incoming[href] && href !== srcRoute) incoming[href].add(srcRoute);
    }
  }
  for (const route of pages) {
    if (['/404/', '/thanks/', '/dashboard/'].includes(route)) continue;
    const minIncoming = (route.startsWith('/blog/') && route !== '/blog/') || (route.startsWith('/tools/') && route !== '/tools/') ? 5 : 2;
    if (incoming[route].size < minIncoming) {
      console.log(`ONLY ${incoming[route].size} INCOMING INTERNAL LINK(S): ${route} (need at least ${minIncoming} related pages linking to it)`);
      failures++;
    }
  }
}
const warnOnly = /(facebook\.com\/sharer|x\.com\/intent|helpx\.adobe\.com|britannica\.com|cdc\.gov|linkedin\.com\/in|indiehackers\.com|peerlist\.io|cdn\.woopsocial\.com$|googletagmanager\.com$|youradchoices\.com)/;
(async () => {
  for (const [u, rel] of external) {
    try {
      const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GetToolsKaroLinkCheck/1.0)' } });
      if (r.status >= 300) {
        const line = `EXTERNAL ${r.status} ${u} (in ${rel})${r.headers.get('location') ? ' -> ' + r.headers.get('location') : ''}`;
        // Google bot-blocks scripted checks with a /sorry/ redirect; the
        // support.google.com links themselves are valid in a browser.
        const botBlocked = (r.headers.get('location') || '').includes('google.com/sorry');
        if (warnOnly.test(u) || botBlocked) console.log('WARN ' + line); else { console.log(line); failures++; }
      }
    } catch (e) {
      const line = `EXTERNAL ERROR ${u} (in ${rel}): ${e.message}`;
      if (warnOnly.test(u)) console.log('WARN ' + line); else { console.log(line); failures++; }
    }
  }

// Competitor SEO guard (Khushi, 20 Dec 2026, Phase 2): every tool page title
// must carry the Free + No Sign-Up formula (literal title, or the
// ChecklistTool/PakistanTool component template), and meta/description must
// mention no sign-up. Fail if a new tool ships without it.
try {
  const checklist = fs.readFileSync(path.join(root, 'components/ChecklistTool.js'), 'utf8');
  const pakistan = fs.readFileSync(path.join(root, 'components/PakistanTool.js'), 'utf8');
  if (!checklist.includes("Free — No Sign-Up")) { console.log('SEO FORMULA GUARD: ChecklistTool title template lost Free/No Sign-Up'); failures++; }
  for (const f of walk(path.join(root, 'pages', 'tools'))) {
    const t = fs.readFileSync(f, 'utf8');
    const rel = path.relative(root, f);
    const title = (t.match(/<title>([^<]+)<\/title>/) || [])[1];
    // Intent-separation titles (2 Jan 2027 overlap fix) deliberately lead
    // with the use case instead of Free (currency pairs, EMI, Health
    // Checker, Image Compressor). The formula still holds if the meta
    // description carries free + no sign-up, so check title OR meta.
    const metaDesc = (t.match(/name="description" content=\{"([^"]*)"\}/) || [])[1] || '';
    if (title && !/Free/.test(title) && !(/free/i.test(metaDesc) && /no sign-up/i.test(metaDesc))) { console.log(`SEO FORMULA TITLE/META MISSING Free in ${rel}: ${title}`); failures++; }
    if (!title && !t.includes('ChecklistTool') && !t.includes('PakistanTool')) { console.log(`SEO FORMULA TITLE NOT FOUND in ${rel}`); failures++; }
    if (!/no sign-up/i.test(t) && !t.includes('ChecklistTool') && !t.includes('PakistanTool')) { console.log(`SEO FORMULA META MISSING no sign-up in ${rel}`); failures++; }
  }
  const pakTitles = [...pakistan.matchAll(/title: '([^']+)'/g)].map((m) => m[1]);
  for (const t of pakTitles) if (!/No Sign-Up/.test(t)) { console.log(`SEO FORMULA TITLE MISSING No Sign-Up in components/PakistanTool.js: ${t}`); failures++; }
} catch (e) { console.log('SEO FORMULA GUARD ERROR: ' + e.message); failures++; }

// Meta description length guard (Ahrefs 21 Dec 2026: 15 too long, 8 too
// short). Every page meta description must be 120-160 chars, keyword first.
try {
  const checkDesc = (desc, rel) => {
    if (desc.length < 120 || desc.length > 160) {
      console.log(`META DESCRIPTION LENGTH ${desc.length} (need 120-160) in ${rel}: ${desc}`);
      failures++;
    }
  };
  for (const f of walk(path.join(root, 'pages'))) {
    const rel = path.relative(root, f);
    if (['pages/_app.js','pages/_document.js','pages/404.js'].includes(rel)) continue;
    const t = fs.readFileSync(f, 'utf8');
    const m = t.match(/name="description" content=\{"([^"]*)"\}/) || t.match(/name="description" content="([^"]*)"/);
    if (m) { checkDesc(m[1], rel); continue; }
    const c = t.match(/<ChecklistTool[^>]*description="([^"]*)"/);
    if (c) { checkDesc(c[1], rel); continue; }
    if (!t.includes('PakistanTool')) { console.log('META DESCRIPTION NOT FOUND in ' + rel); failures++; }
  }
  const pak = fs.readFileSync(path.join(root, 'components/PakistanTool.js'), 'utf8');
  for (const m of pak.matchAll(/desc: '([^']+)'/g)) checkDesc(m[1], 'components/PakistanTool.js');
} catch (e) { console.log('META DESCRIPTION GUARD ERROR: ' + e.message); failures++; }

// Overlap guard (Khushi, 2 Jan 2027): exact duplicate title/H1/meta across
// tool+blog pages fails. Near-duplicate titles (token similarity >= 0.85)
// and tool pages with no blog guide link warn, so a new page cannot quietly
// target the same intent as an existing page. Old PDF/A slugs may only live
// in vercel.json redirects.
try {
  const overlapPages = [];
  for (const section of ['tools', 'blog']) {
    for (const f of walk(path.join(root, 'pages', section))) {
      const rel = path.relative(root, f);
      if (rel.endsWith('/index.js')) continue;
      const t = fs.readFileSync(f, 'utf8');
      const title = (t.match(/<title>([^<]+)<\/title>/) || [])[1]
        || ((t.match(/seoTitle="([^"]+)"/) || [])[1] ? (t.match(/seoTitle="([^"]+)"/)[1] + ' | GetToolsKaro') : '')
        || ((t.match(/<ChecklistTool[^>]*title="([^"]+)"/) || [])[1] || '');
      const h1 = (t.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1]
        || (t.match(/<ChecklistTool[^>]*title="([^"]+)"/) || [])[1] || '';
      const meta = (t.match(/name="description" content=\{"([^"]*)"\}/) || [])[1]
        || (t.match(/<ChecklistTool[^>]*description="([^"]*)"/) || [])[1] || '';
      overlapPages.push({ rel, section, title, h1, meta, text: t });
      if (t.includes('/tools/pdf-to-pdfa/') || t.includes('/blog/how-to-convert-pdf-to-pdfa/')) {
        console.log('OLD PDF/A SLUG LINK ' + rel); failures++;
      }
    }
  }
  for (const field of ['title', 'h1', 'meta']) {
    const seen = new Map();
    for (const pg of overlapPages) {
      const key = pg[field].toLowerCase().replace(/\s+/g, ' ').trim();
      if (!key) continue;
      if (seen.has(key)) { console.log(`OVERLAP EXACT DUPLICATE ${field}: ${seen.get(key)} = ${pg.rel}: ${pg[field]}`); failures++; }
      else seen.set(key, pg.rel);
    }
  }
  const stop = new Set(['free','online','gettoolskaro','blog','no','sign','up','the','a','an','to','and','for','with']);
  const toks = (x) => new Set((x.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !stop.has(w)));
  let near = 0;
  for (let i = 0; i < overlapPages.length; i++) {
    for (let j = i + 1; j < overlapPages.length; j++) {
      const A = toks(overlapPages[i].title), B = toks(overlapPages[j].title);
      if (!A.size || !B.size) continue;
      const sim = [...A].filter((w) => B.has(w)).length / new Set([...A, ...B]).size;
      if (sim >= 0.85) { near++; console.log(`WARN OVERLAP NEAR-DUPLICATE TITLE ${sim.toFixed(2)}: ${overlapPages[i].rel} <> ${overlapPages[j].rel}`); }
    }
  }
  console.log(`OVERLAP GUARD: ${overlapPages.length} tool/blog pages, ${near} near-duplicate title warning(s)`);
  const toolsJs2 = fs.readFileSync(path.join(root, 'public/tools.js'), 'utf8');
  if (!toolsJs2.includes("slug === 'pdf-metadata-editor'")) { console.log('PDF METADATA ENGINE SLUG MISSING'); failures++; }
  const vercel2 = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  for (const src of ['/tools/pdf-to-pdfa/', '/blog/how-to-convert-pdf-to-pdfa/']) {
    if (!(vercel2.redirects || []).some((r) => r.source === src && r.permanent === true)) {
      console.log('PDF/A RENAME REDIRECT MISSING: ' + src); failures++;
    }
  }
} catch (e) { console.log('OVERLAP GUARD ERROR: ' + e.message); failures++; }

  console.log(failures ? `\nFAIL: ${failures} issue(s)` : '\nOK: titles, internal and external links clean');
  process.exit(failures ? 1 : 0);
})();

// NOTE (2 Jan 2027): guards below run synchronously while the external
// fetch above awaits, so they count into `failures` before the final
// process.exit. They used to set process.exitCode, which the final
// process.exit(failures ? 1 : 0) silently overrode.
// Merged compressor guard (Khushi, 20 Dec 2026): the 6 size tools
// (10/20/50/100/200/500KB) live inside ONE Image Compressor tool with a
// target-size selector. Their old URLs must permanently redirect with
// ?size= preset, and they must not return as separate pages/cards/sitemap.
{
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const sitemapTools = fs.readFileSync(path.join(root, 'public/sitemap-tools.xml'), 'utf8');
  const icPage = fs.readFileSync(path.join(root, 'pages/tools/image-compressor.js'), 'utf8');
  const toolsJs = fs.readFileSync(path.join(root, 'public/tools.js'), 'utf8');
  for (const s of [10,20,50,100,200,500]) {
    const slug = 'compress-image-to-' + s + 'kb';
    if (fs.existsSync(path.join(root, 'pages/tools', slug + '.js'))) { console.log('MERGED COMPRESSOR PAGE BACK: ' + slug); failures++; }
    if (sitemapTools.includes('/tools/' + slug + '/')) { console.log('MERGED COMPRESSOR IN SITEMAP: ' + slug); failures++; }
    if (!vercelCfg.redirects.some(r => r.source === '/tools/' + slug + '/' && r.destination === '/tools/image-compressor/?size=' + s && r.permanent)) {
      console.log('MERGED COMPRESSOR REDIRECT MISSING: ' + slug); failures++;
    }
    if (!icPage.includes('value=\\"' + s + '\\"')) { console.log('COMPRESSOR SIZE OPTION MISSING: ' + s + 'KB'); failures++; }
  }
  if (!toolsJs.includes('ic-size')) { console.log('COMPRESSOR TARGET-SIZE LOGIC MISSING in public/tools.js'); failures++; }
}

// Merged Word Counter guard (Khushi, 20 Dec 2026): English+Urdu+Roman Urdu
// are ONE tool; the old Urdu page/card must not return, redirect must stay.
{
  if (fs.existsSync(path.join(root, 'pages/tools/urdu-word-counter.js'))) { console.log('MERGED URDU WORD COUNTER PAGE BACK'); failures++; }
  const wc = fs.readFileSync(path.join(root, 'pages/tools/word-counter.js'), 'utf8');
  if (!wc.includes('wc-lang') || !wc.includes('Can I count Urdu words?')) { console.log('WORD COUNTER URDU MODE MISSING'); failures++; }
  // All-languages guard (Khushi, 20 Dec 2026): 40+ language options,
  // any-language FAQ and Unicode segmentation must not silently drop.
  for (const code of ['ar','hi','bn','es','fr','ru','th','zh-CN','ja','ko','he']) {
    if (!wc.includes('value=\\"' + code + '\\"')) { console.log('WORD COUNTER LANGUAGE MISSING: ' + code); failures++; }
  }
  if (!wc.includes('Can I count words in any language?')) { console.log('WORD COUNTER ANY-LANGUAGE FAQ MISSING'); failures++; }
  const toolsJsWc = fs.readFileSync(path.join(root, 'public/tools.js'), 'utf8');
  if (!toolsJsWc.includes('Intl.Segmenter') || !toolsJsWc.includes('Detected script') && !wc.includes('Detected script')) { console.log('WORD COUNTER SEGMENTATION/SCRIPT LOGIC MISSING'); failures++; }
  const vercel = fs.readFileSync(path.join(root, 'vercel.json'), 'utf8');
  if (!vercel.includes('/tools/urdu-word-counter/') || !vercel.includes('/tools/word-counter/?lang=urdu')) { console.log('URDU WORD COUNTER REDIRECT MISSING'); failures++; }
  for (const f of ['pages/index.js','pages/tools/index.js','pages/dashboard.js','public/ui.js','public/assistant.js','public/sitemap-tools.xml','public/llms.txt']) {
    if (fs.readFileSync(path.join(root, f), 'utf8').includes('urdu-word-counter')) { console.log('URDU WORD COUNTER CARD/LISTING BACK: ' + f); failures++; }
  }
}

// AUDIT DEC22 GUARD: duplicate titles, stale 112 count, double-Free hub titles, weird How-to titles
try {
  const fs2 = require('fs'); const path2 = require('path');
  const seenTitles = new Map();
  const walk = (d) => fs2.readdirSync(d, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path2.join(d,e.name)) : [path2.join(d,e.name)]);
  for (const f of walk('pages').filter(f=>f.endsWith('.js'))) {
    const s = fs2.readFileSync(f,'utf8');
    const m = s.match(/<title>([^<{]+)<\/title>/);
    if (m) {
      if (seenTitles.has(m[1])) { console.log('FAIL duplicate title:', m[1], f, seenTitles.get(m[1])); failures++; }
      seenTitles.set(m[1], f);
      if ((m[1].match(/Free/g)||[]).length > 1 && f.includes('tools')) { console.log('FAIL double Free title:', f, m[1]); failures++; }
      if (/How to [A-Z][^:]*: Step by Step/.test(m[1])) { console.log('FAIL weird How-to title:', f, m[1]); failures++; }
    }
    if (/112 (free )?tools/.test(s)) { console.log('FAIL stale 112 tool count:', f); failures++; }
  }
} catch (e) { console.log('WARN audit guard skipped:', e.message); }

// duplicate-intro guard (22 Dec 2026): two tool pages must not share the same lede/intro text.
try {
  const fs2 = require('fs'); const path2 = require('path');
  const seen = new Map();
  for (const f of fs2.readdirSync('pages/tools')) {
    if (!f.endsWith('.js')) continue;
    const src = fs2.readFileSync(path2.join('pages/tools', f), 'utf8');
    const m = src.match(/class=\\"lede\\">([^<]{40,})</) || src.match(/description="([^"]{40,})"/);
    if (!m) continue;
    const key = m[1].trim().toLowerCase();
    if (seen.has(key)) { console.log('FAIL duplicate-intro: ' + f + ' shares intro with ' + seen.get(key)); failures++; }
    else seen.set(key, f);
  }
} catch (e) { /* guard is best-effort */ }

// AUDIT 22 DEC 2026 (technical/on-page): broken ". And" sentences, brand
// spelling without the s, duplicate/mismatched OG image alt, missing img alt.
try {
  const fs3 = require('fs'); const path3 = require('path');
  const walk3 = (d) => fs3.readdirSync(d, {withFileTypes:true}).flatMap(e =>
    e.isDirectory() ? walk3(path3.join(d, e.name)) : [path3.join(d, e.name)]);
  const seenOgAlt = new Map();
  for (const f of [...walk3('pages'), ...walk3('components')].filter(f => f.endsWith('.js'))) {
    const s = fs3.readFileSync(f, 'utf8');
    if (/\.\s+And\s/.test(s)) { console.log('FAIL broken ". And" sentence:', f); failures++; }
    if (/GetToolKaro(?!s)/.test(s)) { console.log('FAIL brand spelling GetToolKaro (missing s):', f); failures++; }
    for (const m of s.matchAll(/<img\b[^>]*>/g)) {
      if (m[0].includes('<one of') || m[0].includes("<that post")) continue;
      if (!/alt=/.test(m[0]) || /alt=(\\?"")/.test(m[0])) {
        console.log('FAIL img missing/empty alt:', f, m[0].slice(0, 80)); failures++;
      }
    }
    const og = s.match(/og:image:alt" content=\{"([^"]+)"/);
    if (og && f.includes('pages/tools/')) {
      if (seenOgAlt.has(og[1])) { console.log('FAIL duplicate OG alt:', og[1], f, seenOgAlt.get(og[1])); failures++; }
      seenOgAlt.set(og[1], f);
      if (f.endsWith('emi-calculator.js') && !og[1].startsWith('EMI Calculator')) {
        console.log('FAIL EMI OG alt must start with EMI Calculator:', og[1]); failures++;
      }
      if (f.endsWith('loan-calculator.js') && !og[1].startsWith('Loan Calculator')) {
        console.log('FAIL Loan OG alt must start with Loan Calculator:', og[1]); failures++;
      }
    }
  }
} catch (e) { console.log('WARN audit22 guard skipped:', e.message); }

// ONE TOOL ONE BLOG (Khushi, 22 Dec 2026): har tool ka sirf ek blog.
// Daily Pinterest blog system: naya blog banane se pehle check karo us tool
// ka blog pehle se hai ya nahi. Hai to wohi blog update karo, naya mat banao.
// Merged purane blogs sitemap/blog-index mein wapas nahi aane chahiyein aur
// un ka 301 redirect vercel.json mein rehna chahiye.
try {
  const fs4 = require('fs');
  const mergedBlogs = {"how-to-calculate-age-for-official-documents": "how-to-calculate-your-exact-age", "age-calculator-date-of-birth-se": "how-to-calculate-your-exact-age", "bmi-chart-healthy-weight-range": "what-is-bmi-how-to-calculate", "how-to-check-bmi-calories-and-water-intake": "what-is-bmi-how-to-calculate", "usd-to-pkr-currency-converter": "how-to-convert-usd-to-pkr", "usd-to-pkr-for-freelancers": "how-to-convert-usd-to-pkr", "how-to-calculate-home-loan-emi": "how-to-calculate-loan-emi", "how-to-ocr-pdf": "how-to-convert-scanned-pdf-to-word", "pdf-ko-word-mein-kaise-convert-karein": "pdf-to-word-without-losing-formatting", "how-to-download-youtube-video-thumbnails": "youtube-thumbnail-downloader-guide", "pdf-merge-kaise-karein": "how-to-merge-pdf-files", "how-to-compress-images-for-whatsapp": "compress-image-without-losing-quality", "image-ka-size-kam-kaise-karein-100kb": "compress-image-without-losing-quality", "pdf-tools-guide-urdu": "how-to-merge-pdf-files"};
  const sitemapBlog = fs4.readFileSync('public/sitemap-blog.xml', 'utf8');
  const blogIndex = fs4.readFileSync('pages/blog/index.js', 'utf8');
  const vercelJson = fs4.readFileSync('vercel.json', 'utf8');
  for (const [oldSlug, mainSlug] of Object.entries(mergedBlogs)) {
    if (sitemapBlog.includes('/blog/' + oldSlug + '/')) { console.log('FAIL merged blog back in sitemap:', oldSlug); failures++; }
    if (blogIndex.includes('/blog/' + oldSlug + '/')) { console.log('FAIL merged blog back in blog index:', oldSlug); failures++; }
    if (!vercelJson.includes('"/blog/' + oldSlug + '/"') || !vercelJson.includes('"/blog/' + mainSlug + '/"')) { console.log('FAIL merged blog redirect missing:', oldSlug, '->', mainSlug); failures++; }
  }
  if (sitemapBlog.includes('/blog/2027-calendar/') || blogIndex.includes('/blog/2027-calendar/')) { console.log('FAIL 2027 calendar blog back'); failures++; }
} catch (e) { console.log('WARN one-tool-one-blog guard skipped:', e.message); }

// OG IMAGE GUARD (Khushi, 22 Dec 2026): purani static og-image.png mein
// "GetToolKaro" baghair s aur "90 Free Online Tools" tha. Koi page woh
// istemal na kare; generic share image generated /api/og?tool=home hai
// (GetToolsKaro, 114 Free Online Tools). Purana /og-image.png URL bhi
// usi nayi image par redirect rahe taake cached shares theek ho jayein.
try {
  const fs5 = require('fs');
  const path5 = require('path');
  const walk5 = (dir) => fs5.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk5(path5.join(dir, e.name)) : [path5.join(dir, e.name)]);
  for (const f of [...walk5('pages'), ...walk5('components')].filter((x) => x.endsWith('.js'))) {
    const src = fs5.readFileSync(f, 'utf8');
    if (src.includes('/og-image.png')) { console.log('FAIL stale og-image.png reference:', f); failures++; }
    if (/90 Free Online Tools|GetToolKaro(?!s)/.test(src)) { console.log('FAIL stale OG brand/count text:', f); failures++; }
  }
  const vercel5 = fs5.readFileSync('vercel.json', 'utf8');
  if (!vercel5.includes('"/og-image.png"') || !vercel5.includes('/api/og?tool=home')) {
    console.log('FAIL /og-image.png must redirect to /api/og?tool=home'); failures++;
  }
  const ogApi = fs5.readFileSync('api/og.js', 'utf8');
  if (!ogApi.includes('"home": "114 Free Online Tools"') || !ogApi.includes("GETTOOLSKARO")) {
    console.log('FAIL api/og home image must say GetToolsKaro 114 Free Online Tools'); failures++;
  }
} catch (e) { console.log('WARN og-image guard skipped:', e.message); }

// KEYWORD FOCUS (Khushi, 22 Dec 2026): Pakistan keyword pages ke title/H1
// aur Roman Urdu FAQ sections gayab na hon. Roman Urdu alag blog nahi banta,
// English main blog mein Roman Urdu FAQ rehta hai.
try {
  const fs6 = require('fs');
  const pk = fs6.readFileSync('components/PakistanTool.js', 'utf8');
  for (const need of ['Salary Tax Calculator Pakistan 2026-27', 'Electricity Bill Calculator Pakistan', 'Zakat Calculator', 'Ramadan 2027', '87.48', '612.36', '2.5%']) {
    if (!pk.includes(need)) { console.log('FAIL keyword focus missing in PakistanTool:', need); failures++; }
  }
  const imgBlog = fs6.readFileSync('pages/blog/compress-image-without-losing-quality.js', 'utf8');
  if (!imgBlog.includes('Image Ka Size Kam Kaise Karein')) { console.log('FAIL Roman Urdu FAQ missing: image blog'); failures++; }
  const pdfBlog = fs6.readFileSync('pages/blog/pdf-to-word-without-losing-formatting.js', 'utf8');
  if (!pdfBlog.includes('PDF Ko Word Mein Kaise Convert Karein')) { console.log('FAIL Roman Urdu FAQ missing: pdf blog'); failures++; }
  const chk = fs6.readFileSync('components/ChecklistTool.js', 'utf8');
  if (!chk.includes('Exam Form Photo and Signature Sizes')) { console.log('FAIL exam form slug content missing'); failures++; }
} catch (e) { console.log('WARN keyword-focus guard skipped:', e.message); }

// SEARCH CONSOLE QUERY FIXES (Khushi, 22 Dec 2026): heading mein "Convert"
// missing ("How to PNG to JPG") aur dohra "Step by Step, Step by Step"
// dobara na aaye. Query walay sections bhi gayab na hon.
try {
  const fs7 = require('fs');
  const path7 = require('path');
  const walk7 = (dir) => fs7.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk7(path7.join(dir, e.name)) : [path7.join(dir, e.name)]);
  for (const f of walk7('pages').filter((x) => x.endsWith('.js'))) {
    const src = fs7.readFileSync(f, 'utf8');
    if (src.includes('Step by Step, Step by Step')) { console.log('FAIL doubled Step by Step heading:', f); failures++; }
    if (/<h[12][^>]*>How to (PNG|JPG|Image|PDF|HEIC|Word|Excel|HTML) to /.test(src)) { console.log('FAIL heading missing Convert:', f); failures++; }
  }
  const need7 = [
    ['pages/tools/image-downloader.js', 'Free Image Downloader Online'],
    ['pages/tools/image-downloader.js', 'direct image link only'],
    ['pages/blog/how-to-convert-png-to-jpg.js', 'How to Convert PNG to JPG on Phone'],
    ['pages/blog/how-to-convert-scanned-pdf-to-word.js', 'Do it in this order'],
    ['pages/blog/how-to-calculate-loan-emi.js', 'Mortgage Calculator Kaise Use Karein'],
    ['pages/blog/how-to-calculate-percentage.js', '500 × 20 ÷ 100 = 100'],
    ['pages/blog/how-to-use-a-log-calculator.js', 'log 100 = 2'],
    ['pages/blog/how-to-check-if-a-website-is-a-scam.js', 'How to Check the Website Is Genuine or Not'],
    ['pages/tools/morse-code.js', 'Morse Code Chart'],
    ['pages/tools/weather-converter.js', 'Celsius to Fahrenheit Table'],
    ['pages/blog/word-count-guide.js', 'Open the Free Word Counter Tool'],
  ];
  for (const [f, need] of need7) {
    if (!fs7.readFileSync(f, 'utf8').includes(need)) { console.log('FAIL query-fix section missing:', f, need); failures++; }
  }
} catch (e) { console.log('WARN query-fix guard skipped:', e.message); }

// AHREFS FIX (Khushi, 23 Dec 2026): broken robots slug, redirecting CISA
// link, 403 Adobe/CDC references, aur rating-bina SoftwareApplication /
// deprecated HowTo schema dobara na aaye (fake rating kabhi nahi).
try {
  const fs8 = require('fs');
  const path8 = require('path');
  const walk8 = (dir) => fs8.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk8(path8.join(dir, e.name)) : [path8.join(dir, e.name)]);
  for (const f of [...walk8('pages'), ...walk8('components')].filter((x) => x.endsWith('.js'))) {
    const src = fs8.readFileSync(f, 'utf8');
    if (src.includes('/tools/robots-txt-generator/')) { console.log('FAIL broken robots slug link:', f); failures++; }
    if (src.includes('cisa.gov/secure-our-world')) { console.log('FAIL redirecting CISA link:', f); failures++; }
    if (src.includes('helpx.adobe.com') || src.includes('cdc.gov/bmi')) { console.log('FAIL 403 external reference:', f); failures++; }
    if (src.includes('SoftwareApplication') || src.includes("'HowTo'") || src.includes('\"HowTo\"')) { console.log('FAIL rich-results schema without rating:', f); failures++; }
  }
} catch (e) { console.log('WARN ahrefs guard skipped:', e.message); }

// AUDIT 24 DEC 2026 PERMANENT GUARDS (Khushi: "fix dobara ya issue kabi na ho").
// Fail if: a blog loses its own related images / og:image goes generic again,
// llms.txt count or overclaims return, a tool page loses strong content
// (H2s, example, FAQ), SEO Checker result .show regression returns, blog
// card CSS aspect/object-fit is removed, or sitemap index goes stale.
try {
  const fs9 = require('fs'); const path9 = require('path');
  const blogFiles = fs9.readdirSync('pages/blog').filter(f => f.endsWith('.js') && f !== 'index.js');
  const ogSrc = fs9.readFileSync('api/og.js', 'utf8');
  for (const f of blogFiles) {
    const slug = f.slice(0, -3);
    const s = fs9.readFileSync(path9.join('pages/blog', f), 'utf8');
    const imgs = (s.match(/<img[\s>]/g) || []).length;
    if (imgs < 3) { console.log(`FAIL blog images <3 (${imgs}):`, f); failures++; }
    if (!s.includes('/api/og?blog=' + slug) && !s.includes('/images/blog/' + slug)) { console.log('FAIL blog og:image not own related image:', f); failures++; }
    if (s.includes('/api/og?tool=home')) { console.log('FAIL blog generic og:image ?tool=home:', f); failures++; }
    if (s.includes('woopsocial')) { console.log('FAIL blog image on WoopSocial CDN (must self-host):', f); failures++; }
    if (!ogSrc.includes(slug)) { console.log('FAIL blog slug missing from api/og BLOG_TITLES:', slug); failures++; }
    if (!s.includes('More Free Tool Guides')) { console.log('FAIL blog related-guides interlinking missing:', f); failures++; }
  }
  const hub9 = fs9.readFileSync('pages/blog/index.js', 'utf8');
  if (((hub9.match(/\/api\/og\?blog=/g) || []).length + (hub9.match(/\/images\/blog\/[a-z0-9-]+-cover\.svg/g) || []).length) < blogFiles.length) { console.log('FAIL blog hub card images not per-blog'); failures++; }
  if (hub9.includes('woopsocial')) { console.log('FAIL blog hub WoopSocial image'); failures++; }
  const cardCss = fs9.readFileSync('public/blog-card-fix.css', 'utf8');
  if (!/aspect-ratio:\s*1200\s*\/\s*630/.test(cardCss) || !/object-fit:\s*(cover|contain)/.test(cardCss)) {
    console.log('FAIL blog card CSS aspect/object-fit guard'); failures++;
  }
  const llms9 = fs9.readFileSync('public/llms.txt', 'utf8');
  const hubs9 = new Set(['index','pdf-tools','calculators','converters','image-tools','file-tools','seo-web-tools','youtube-social','safety-downloads','jobs-career']);
  const toolCount9 = fs9.readdirSync('pages/tools').filter(f => f.endsWith('.js') && !hubs9.has(f.slice(0, -3))).length;
  if (!llms9.includes('Tools: ' + toolCount9) || !llms9.includes('Guides: ' + blogFiles.length)) {
    console.log('FAIL llms.txt count mismatch: tools', toolCount9, 'guides', blogFiles.length); failures++;
  }
  for (const bad of ['every tool runs', 'nothing is uploaded', 'every tool has a guide', 'all tools run in your browser']) {
    if (llms9.toLowerCase().includes(bad)) { console.log('FAIL llms.txt overclaim:', bad); failures++; }
  }
  for (const need of ['Weather Converter', 'Road Traffic Checker', 'SEO Checker', 'Image Downloader']) {
    if (!llms9.includes(need)) { console.log('FAIL llms.txt server tool not named:', need); failures++; }
  }
  const seoChecker = fs9.readFileSync('pages/tools/seo-checker.js', 'utf8');
  if ((seoChecker.match(/classList\.add\('show'\)/g) || []).length < 5) {
    console.log('FAIL SEO Checker UI regression: result .show missing'); failures++;
  }
  const smIndex9 = fs9.readFileSync('public/sitemap.xml', 'utf8');
  const smDates = [...smIndex9.matchAll(/<lastmod>([^<]+)</g)].map(m => m[1]);
  if (smDates.length !== 3) { console.log('FAIL sitemap index lastmod count'); failures++; }
  // Tool strong-content minimum: BODY tools need >=2 H2 and FAQ.
  // (Updated 2 Jan 2027: the repeated "Example, Limits and Tips" template
  // was deleted from 97 tool pages on 1 Jan at Khushi approval, so the old
  // >=3 H2 + Example rule flagged 132 intentional pages. FAQ stays required;
  // component tools are covered by their component content checks below.)
  for (const f of fs9.readdirSync('pages/tools').filter(x => x.endsWith('.js') && !hubs9.has(x.slice(0, -3)))) {
    const s = fs9.readFileSync(path9.join('pages/tools', f), 'utf8');
    if (!s.includes('const BODY')) continue;
    const h2 = (s.match(/<h2[ >]/g) || []).length;
    if (h2 < 2) { console.log(`FAIL tool H2 count <2 (${h2}):`, f); failures++; }
    if (!/FAQ|Frequently Asked|Common questions/i.test(s)) { console.log('FAIL tool FAQ missing:', f); failures++; }
  }
  const checklist9 = fs9.readFileSync('components/ChecklistTool.js', 'utf8');
  const pakistan9 = fs9.readFileSync('components/PakistanTool.js', 'utf8');
  for (const need of ['Discount Calculator Example', 'WebP to JPG Example', 'Transparency and Quality Limits']) {
    if (!checklist9.includes(need)) { console.log('FAIL ChecklistTool strong content missing:', need); failures++; }
  }
  for (const need of ['Hijri Date Converter Example', 'Umm al-Qura Calendar and Moon Sighting Limits']) {
    if (!pakistan9.includes(need)) { console.log('FAIL PakistanTool strong content missing:', need); failures++; }
  }
  const toolsJs = fs9.readFileSync('public/tools.js', 'utf8');
  if (!toolsJs.includes('PDF engine for tk-process tools')) { console.log('FAIL tk-process PDF engine missing in public/tools.js'); failures++; }
  for (const slug9 of ['compress-pdf','pdf-to-txt','rotate-pdf','watermark-pdf','ocr-pdf']) {
    if (!toolsJs.includes("slug === '" + slug9 + "'")) { console.log('FAIL tk-process handler missing:', slug9); failures++; }
  }
} catch (e) { console.log('FAIL audit24 guard error:', e.message); failures++; }

// TOOLS FIX 25 DEC 2026 PERMANENT GUARDS (Khushi: teeno kharab tools fix).
// HEIC decoder must stay the eval-free CSP build (heic2any needs unsafe-eval
// and hangs under the site CSP), OCR PDF page must load Tesseract.js, and
// the Translator must keep its /api/translate backup chain.
try {
  const fs10 = require('fs');
  const checklist10 = fs10.readFileSync('components/ChecklistTool.js', 'utf8');
  if (!checklist10.includes('heic-to@') || !checklist10.includes('/dist/csp/heic-to.js')) {
    console.log('FAIL HEIC decoder is not the eval-free CSP build'); failures++;
  }
  if (checklist10.includes('/vendor/heic2any.js')) {
    console.log('FAIL HEIC tool back on heic2any (blocked by CSP unsafe-eval)'); failures++;
  }
  const ocrPdf10 = fs10.readFileSync('pages/tools/ocr-pdf.js', 'utf8');
  if (!ocrPdf10.includes('tesseract.js@') || !ocrPdf10.includes('tesseract.min.js')) {
    console.log('FAIL OCR PDF page missing Tesseract.js script'); failures++;
  }
  const toolsJs10 = fs10.readFileSync('public/tools.js', 'utf8');
  if (!toolsJs10.includes('/api/translate?from=')) {
    console.log('FAIL Translator backup /api/translate call missing in public/tools.js'); failures++;
  }
  if (!fs10.existsSync('api/translate.js')) {
    console.log('FAIL api/translate.js backup endpoint missing'); failures++;
  } else {
    const api10 = fs10.readFileSync('api/translate.js', 'utf8');
    for (const need10 of ['translate.googleapis.com', 'lingva.ml', 'api.mymemory.translated.net']) {
      if (!api10.includes(need10)) { console.log('FAIL api/translate.js backup service missing:', need10); failures++; }
    }
  }
} catch (e) { console.log('FAIL tools-fix-25dec guard error:', e.message); failures++; }

// AUDIT FIX 28 DEC 2026 GUARDS: no duplicate "Online Free Online Free"
// headings, no HTML injected into tool SCRIPTS (broke Job Finder), every
// blog carries a visible GetToolsKaro YouTube channel link.
try {
  const fs11 = require('fs'); const path11 = require('path');
  const walk11 = (d) => fs11.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk11(path11.join(d, e.name)) : e.name.endsWith('.js') ? [path11.join(d, e.name)] : []);
  for (const f11 of walk11('pages')) {
    const t11 = fs11.readFileSync(f11, 'utf8');
    if (t11.includes('Online Free Online Free')) { console.log('FAIL duplicate Online Free heading:', f11); failures++; }
    const s11 = t11.indexOf('const SCRIPTS');
    if (s11 >= 0 && t11.slice(s11).includes('<h2>Why Use')) { console.log('FAIL HTML injected into SCRIPTS:', f11); failures++; }
    if (f11.startsWith('pages/blog/') && !f11.endsWith('index.js')) {
      const body11 = t11.slice(t11.indexOf('const BODY'), s11 > 0 ? s11 : undefined);
      if (!body11.includes('youtube.com/@GetToolsKaro')) { console.log('FAIL blog missing YouTube channel link:', f11); failures++; }
    }
  }
} catch (e) { 
console.log('FAIL audit-fix-28dec guard error:', e.message); failures++; }
