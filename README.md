# gettoolskaro

**GetToolsKaro** — 60 free daily-use online tools (calculators, converters, image & PDF tools, SEO utilities, job tools and a professional CV Builder). This is the React + **Next.js** version of the GetToolsKaro website: every page is statically exported, all tools run entirely in the visitor's browser, and no data is uploaded.

## Run locally

```bash
npm install
npm run dev        # development server
npm run build      # static export into out/
```

## Structure

- `pages/` — one React page per route (home, dashboard, about, contact, blog, and `pages/tools/` for all 60 tools)
- `public/` — shared assets: `tools.js` (site-wide search, AI Help, ratings & comments, language selector, PWA registration), `style.css`, `sitemap.xml`, `manifest.webmanifest`, `sw.js`
- Tool engines are unchanged from the original site — each page runs its original script on mount.

## Notes

- Ratings & comments use Supabase (public client key in `public/tools.js`, protected by row-level security).
- The contact form was built for Netlify Forms.
- Live site: https://teal-puffpuff-d8ef0b.netlify.app
