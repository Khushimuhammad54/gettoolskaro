import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<h1 class=\"page\" style=\"margin-top:34px\">Thank You — Message Sent ✅</h1>\n<p class=\"lede\">Your message is on its way to the GetToolKaro team. We usually reply within two working days. Meanwhile, feel free to keep using the tools:</p>\n<p><a class=\"btn\" href=\"/dashboard/\" style=\"display:inline-block;color:#fff\">Open the Tools Dashboard</a></p>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export default function Page() {
  useEffect(() => {
    if (BODY_CLASS) document.body.classList.add(...BODY_CLASS.split(' '));
    const added = [];
    for (const item of SCRIPTS) {
      const s = document.createElement('script');
      if (item.src) { s.src = item.src; s.async = false; }
      else { s.textContent = item.code; }
      document.body.appendChild(s);
      added.push(s);
    }
    return () => {
      if (BODY_CLASS) document.body.classList.remove(...BODY_CLASS.split(' '));
      added.forEach(s => s.remove());
    };
  }, []);
  return (
    <>
      <Head>
        <title>Message Sent — Thank You | GetToolKaro</title>
        <meta name="description" content={"Thank you — your message has been sent to the GetToolKaro team. Free, no sign-up, and it works on phone and computer. Free, no sign-up, and it works on phone and computer."} />
        <meta name="robots" content={"noindex, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/thanks/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Message Sent — Thank You — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
