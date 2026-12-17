import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }) {
  const page = (__NEXT_DATA__ && __NEXT_DATA__.page) || '';
  const bodyClass = page === '/' ? 'home' : /^\/blog\/.+/.test(page) ? 'blog-post' : undefined;
  return (
    <Html lang="en">
      <Head>
        
        
        
        
        <link rel="preconnect" href="https://cdn.woopsocial.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preload" href="/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/style.css?v=20261218b" />
        <link rel="icon" type="image/webp" href="/logo.webp" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="p:domain_verify" content="3773a44ebacaba073a7302e29fe969b0" />
        <link rel="apple-touch-icon" href="/logo.webp" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-HYYRKF9ZKZ');window.addEventListener('load',function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-HYYRKF9ZKZ';document.head.appendChild(s);});" }} />
      </Head>
      <body className={bodyClass}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
