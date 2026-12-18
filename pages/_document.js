import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }) {
  const page = (__NEXT_DATA__ && __NEXT_DATA__.page) || '';
  const bodyClass = page === '/' ? 'home' : /^\/blog\/.+/.test(page) ? 'blog-post' : undefined;
  return (
    <Html lang="en">
      <Head>
        
        
        
        
        <link rel="preconnect" href="https://cdn.woopsocial.com" />
        <link rel="preload" href="/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/style.css?v=20261236" as="style" />
        <link rel="stylesheet" href="/style.css?v=20261236" />
        <link rel="preload" href="/ui.css?v=20261236" as="style" />
        <link rel="stylesheet" href="/ui.css?v=20261236" />
        <link rel="icon" type="image/png" sizes="64x64" href="/logo.png?v=20261224" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#d42a24" />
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
