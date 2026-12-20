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
        <link rel="icon" type="image/png" sizes="64x64" href="/logo.png?v=20261224" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#d42a24" />
        <meta property="og:site_name" content="GetToolsKaro" />
        <meta name="p:domain_verify" content="3773a44ebacaba073a7302e29fe969b0" />
        <link rel="apple-touch-icon" href="/logo.png?v=20261224" />
      </Head>
      <body className={bodyClass}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
