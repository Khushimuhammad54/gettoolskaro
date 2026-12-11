import Head from 'next/head';

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page Not Found | GetToolKaro</title>
        <meta name="robots" content="noindex" />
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
