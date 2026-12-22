import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/\">Tools</a> › Jobs & Career Tools</div>\n<h1 class=\"page\">Jobs and career</h1>\n\n<section class=\"block\"><h2 class=\"sr-only\">Choose a tool</h2><div class=\"related\"><a href=\"/tools/cv-builder/\">CV Builder</a><a href=\"/tools/job-finder/\">Job Finder</a><a href=\"/tools/auto-job-apply/\">Auto Job Apply Assistant</a></div></section>\n<details class=\"guide-panel\"><summary>Who Uses These Tools?</summary><p>A clear one-page CV gets read; a messy three-page one gets skipped. Build yours here, download a print-ready PDF, then search current openings and tailor each application to the job.</p><p>Every tool is free, needs no sign-up, and runs in your browser. Read the matching how-to guides on the <a href=\"/blog/\">GetToolsKaro blog</a>, or browse <a href=\"/tools/\">all 113 free tools</a>.</p></details>\n<details class=\"guide-panel\"><summary>Jobs & Career Tools — Common Questions</summary><h3>Is the CV builder free?</h3><p>Yes. Build, preview and download your CV as a PDF with no sign-up.</p><h3>Where do job listings come from?</h3><p>The Job Finder searches live public job listings for your keyword and city.</p><h3>Should I auto-apply to every job?</h3><p>No. Apply to jobs that fit you and tailor your CV. Quality beats quantity.</p></details>\n<section class=\"block\"><h2>From CV to Application: A Simple Order</h2><p>Build the CV first, then search live jobs, then write the application letter for the job you picked. Keep one master CV and adjust the top lines for each post.</p><p>Example: a fresh graduate makes a one-page CV, finds three internships, and sends a short letter for each. Limit: job listings change daily. Apply on the employer page and never pay anyone for a job offer.</p></section>\n<section class=\"block\"><h2>Browse Other Categories</h2><p><a href=\"/tools/pdf-tools/\">PDF Tools</a> · <a href=\"/tools/calculators/\">Calculators</a> · <a href=\"/tools/converters/\">Converters & Text Tools</a> · <a href=\"/tools/image-tools/\">Image Tools</a> · <a href=\"/tools/file-tools/\">File Tools</a> · <a href=\"/tools/seo-web-tools/\">SEO & Web Tools</a> · <a href=\"/tools/youtube-social/\">YouTube & Social Tools</a> · <a href=\"/tools/safety-downloads/\">Safety Tools</a> · <a href=\"/tools/jobs-career/\">Jobs & Career Tools</a></p></section>\n<section class=\"block\"><h2>Start your job search</h2><p>Build a clean CV first, then search live jobs with the Job Finder. Use the Auto Job Apply Assistant to draft a cover letter for each job. Tip: change a few lines for every job instead of sending the same letter everywhere.</p></section>\n</div>";
const SCRIPTS = [];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Jobs & Career Tools Free — CV, Salary & Tax | GetToolsKaro</title>
        <meta name="description" content={"Free jobs and career tools online: build a clean CV with live preview, search live jobs and prepare applications faster. No sign-up needed."} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/jobs-career/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Jobs & Career Tools"} />
        <meta property="og:description" content={"Free jobs and career tools online: build a clean CV with live preview, search live jobs and prepare applications faster. No sign-up needed."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/jobs-career/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
        <meta property="og:image:alt" content={"Free Jobs & Career Tools — CV & Job Search"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Jobs & Career Tools"} />
        <meta name="twitter:description" content={"Free jobs and career tools online: build a clean CV with live preview, search live jobs and prepare applications faster. No sign-up needed."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/api/og?tool=home"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Privacy Policy\",\"item\":\"https://gettoolskaro.com/tools/jobs-career/\"}]}" }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"ItemList\", \"name\": \"Jobs & Career Tools\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"CV Builder\", \"item\": \"https://gettoolskaro.com/tools/cv-builder/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Job Finder\", \"item\": \"https://gettoolskaro.com/tools/job-finder/\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Auto Job Apply Assistant\", \"item\": \"https://gettoolskaro.com/tools/auto-job-apply/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
