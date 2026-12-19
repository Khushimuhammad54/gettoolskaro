// 410 Gone for blog posts that were permanently deleted on 19 Dec 2026
// (off-topic seasonal / non-tool blogs; GetToolsKaro is tools-only now).
// vercel.json rewrites those exact URLs here so Google gets a real 410
// instead of a redirect to /blog/ (which reads as a soft 404).
// This is a Vercel Function (root api/ folder), separate from the Next.js
// static export, so it runs even though the site itself is static.
module.exports = (req, res) => {
  res.statusCode = 410;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page Removed | GetToolsKaro</title>
</head>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:64px auto;padding:0 20px;line-height:1.6;color:#1a1a1a">
<h1>This page has been removed</h1>
<p>This blog post was permanently deleted. GetToolsKaro now publishes only guides about its free online tools.</p>
<p><a href="/blog/">Browse tool guides</a> &middot; <a href="/tools/">Use free online tools</a> &middot; <a href="/">Go to homepage</a></p>
</body>
</html>`);
};
