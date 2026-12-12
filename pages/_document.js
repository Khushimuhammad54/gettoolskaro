import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }) {
  const isHome = __NEXT_DATA__ && __NEXT_DATA__.page === '/';
  return (
    <Html lang="en">
      <Head>
        
        
        
        
        <link rel="stylesheet" href="/style.css" />
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="p:domain_verify" content="3773a44ebacaba073a7302e29fe969b0" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-HYYRKF9ZKZ');window.addEventListener('load',function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-HYYRKF9ZKZ';document.head.appendChild(s);});" }} />
        {/* Adsterra site-wide ads */}
        <script data-cfasync="false" src="https://abscloud.org/1/82d8e177ae0d11f3152d264f302e2d46"></script>
        <script data-cfasync="false" src="https://bauval.org/14/be77ac34ec15d8e0b213f1b6b6fcec6a"></script>
      </Head>
      <body className={isHome ? 'home' : undefined}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
