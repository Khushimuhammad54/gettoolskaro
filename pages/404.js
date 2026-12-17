import Head from 'next/head';

export const config = { unstable_runtimeJS: false };

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page Not Found | GetToolKaro</title>
        <meta name="robots" content="noindex" />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Page Not Found — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      </Head>
      <div className="wrap">
        <div className="nf">
          <img src="/images/astronaut.webp" alt="Astronaut floating in space" width="640" height="427" />
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>The page you are looking for doesn't exist or has been moved.</p>
          <a className="btn big" href="/">Go Back Home →</a>
        </div>
      </div>
    </>
  );
}
