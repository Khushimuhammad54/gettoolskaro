import Head from 'next/head';
import NewsletterSignup from '../components/NewsletterSignup';

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Free Tools Newsletter | GetToolsKaro</title>
        <meta name="description" content={"Join the free GetToolsKaro newsletter: one weekly email with new free online tools, PDF tips and guides. No spam, unsubscribe anytime."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/newsletter/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Free Tools Newsletter | GetToolsKaro"} />
        <meta property="og:description" content={"One weekly email with new free online tools and guides. No spam, unsubscribe anytime."} />
        <meta property="og:url" content={"https://gettoolskaro.com/newsletter/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <meta property="og:image:alt" content={"GetToolsKaro free tools newsletter"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Free Tools Newsletter | GetToolsKaro"} />
        <meta name="twitter:description" content={"One weekly email with new free online tools and guides. No spam."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Free Tools Newsletter\",\"url\":\"https://gettoolskaro.com/newsletter/\",\"description\":\"Free weekly GetToolsKaro newsletter with new free online tools and guides.\",\"dateModified\":\"2026-12-21\",\"publisher\":{\"@type\":\"Organization\",\"name\":\"GetToolsKaro\",\"url\":\"https://gettoolskaro.com/\"}}" }} />
      </Head>
      <div className="wrap">
        <div className="crumbs"><a href="/">Home</a> › Newsletter</div>
        <h1 className="page">Free Tools Newsletter</h1>
        <p className="lede">Get one short email each week with new free tools and guides. No spam, and you can unsubscribe anytime.</p>

        <NewsletterSignup />

        <section className="block">
          <h2>What You Will Get</h2>
          <p>Each week we share the newest free tools on GetToolsKaro, plus simple guides that save time. Recent examples include the <a href="/tools/seo-checker/">SEO Checker</a>, <a href="/tools/compress-pdf/">Compress PDF</a>, <a href="/tools/image-compressor/">Image Compressor</a> and <a href="/tools/qr-code-generator/">QR Code Generator</a>.</p>
          <p>One email a week. Short, useful, and free, just like our <a href="/tools/">114 free online tools</a> and <a href="/blog/">blog guides</a>.</p>
        </section>

        <section className="block">
          <h2>Your Email Stays Private</h2>
          <p>Your email address is used only to send this newsletter. We do not sell it, and we do not share it for advertising. Every email will include a way to unsubscribe.</p>
        </section>

        <section className="block">
          <h2>Free Tools, No Sign-Up</h2>
          <p>The tools themselves need no account. Open a tool, use it in your browser, and download your result. The newsletter is only a reminder when something new and useful is added.</p>
        </section>
      </div>
    </>
  );
}
