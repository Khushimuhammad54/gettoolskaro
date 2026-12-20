import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }) {
  const page = (__NEXT_DATA__ && __NEXT_DATA__.page) || '';
  const bodyClass = page === '/' ? 'home' : /^\/blog\/.+/.test(page) ? 'blog-post' : undefined;
  // English-only site: self-referencing hreflang (en + x-default) on every
  // indexable page so audit tools / search engines see the language signal.
  // Noindex pages (404, dashboard, thanks) are excluded.
  const normalizedPage = page === '/' ? '/' : page.replace(/\/$/, '');
  const showHreflang = Boolean(page) && !['/404', '/dashboard', '/thanks'].includes(normalizedPage);
  const canonicalUrl = `https://gettoolskaro.com${normalizedPage === '/' ? '/' : `${normalizedPage}/`}`;
  return (
    <Html lang="en">
      <Head>
        {showHreflang && <link rel="alternate" {...{ hreflang: 'en' }} href={canonicalUrl} />}
        {showHreflang && <link rel="alternate" {...{ hreflang: 'x-default' }} href={canonicalUrl} />}
        <link rel="preconnect" href="https://cdn.woopsocial.com" />
        <link rel="preload" href="/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/style.css?v=20261238" as="style" />
        <link rel="stylesheet" href="/style.css?v=20261238" />
        <link rel="preload" href="/ui.css?v=20261244" as="style" />
        <link rel="stylesheet" href="/ui.css?v=20261244" />
        <link rel="stylesheet" href="/blog-card-fix.css?v=20261238" />
        {/* Favicon set (Khushi, 20 Dec 2026): stable URLs, no query version,
            so Google Search picks up the current red-toolbox icon. */}
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icons/icon-512.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#d42a24" />
        <meta property="og:site_name" content="GetToolsKaro" />
        <meta name="p:domain_verify" content="3773a44ebacaba073a7302e29fe969b0" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </Head>
      <body className={bodyClass}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
