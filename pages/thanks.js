import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<h1 class=\"page\" style=\"margin-top:34px\">Message sent</h1>\n<p class=\"lede\">Thanks for getting in touch. We usually reply within two working days.</p>\n<p><a class=\"btn\" href=\"/dashboard/\" style=\"display:inline-block;color:#fff\">Open the Tools Dashboard</a></p>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Message Sent — Thank You | GetToolsKaro</title>
        <meta name="description" content={"Thank you. Your message has been sent to the GetToolsKaro team. We read every message and reply when a reply is needed soon."} />
        <meta name="robots" content={"noindex, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/thanks/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Thank You — GetToolsKaro"} />
        <meta property="og:description" content={"Thank you for contacting GetToolsKaro."} />
        <meta property="og:url" content={"https://gettoolskaro.com/thanks/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <meta property="og:image:alt" content={"Message Sent — Thank You — GetToolsKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
