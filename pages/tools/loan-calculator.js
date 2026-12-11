import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › <a href=\"/tools/#tools\">Tools</a> › Loan EMI Calculator</div>\n<h1 class=\"page\">Loan Calculator — Calculate Your Monthly EMI</h1>\n<p class=\"lede\">Work out your monthly loan payment before you sign anything. Enter the loan amount, interest rate and tenure to see your EMI, total payment and total interest. For the full method, read our guides: <a href=\"/blog/how-to-calculate-home-loan-emi/\">How to Calculate Home Loan EMI</a> and <a href=\"/blog/how-to-calculate-loan-emi/\">Loan EMI Calculator: How to Calculate EMI</a>.</p>\n<p>For the next step, try the free <a href=\"/tools/percentage-calculator/\">Percentage Calculator</a> or the <a href=\"/tools/days-calculator/\">Days Calculator</a>, and read our guide <a href=\"/blog/how-to-calculate-home-loan-emi/\">How to Calculate Home Loan EMI</a> for the method behind it.</p>\n<div class=\"toolbox\">\n<div class=\"row\">\n<div><label for=\"emi-p\">Loan amount</label><input type=\"number\" id=\"emi-p\" placeholder=\"e.g. 500000\" min=\"0\" step=\"any\"></div>\n<div><label for=\"emi-r\">Annual interest rate (%)</label><input type=\"number\" id=\"emi-r\" placeholder=\"e.g. 12\" min=\"0\" step=\"any\"></div>\n</div>\n<label for=\"emi-n\">Tenure (months)</label>\n<input type=\"number\" id=\"emi-n\" placeholder=\"e.g. 60\" min=\"1\" step=\"1\">\n<button class=\"btn\" id=\"emi-btn\" type=\"button\">Calculate EMI</button>\n<div class=\"result\" id=\"emi-out\"></div>\n</div>\n<section class=\"block\">\n<h2>How to Use the EMI Calculator</h2>\n<ol>\n<li>Enter the total loan amount you plan to borrow.</li>\n<li>Enter the annual interest rate the lender quoted.</li>\n<li>Enter the repayment period in months, then click “Calculate EMI”.</li>\n</ol>\n</section>\n<section class=\"block\">\n<h2>Plan Before You Borrow</h2>\n<p>A loan's monthly payment is only half the story — the total interest is where loans get expensive. On a 500,000 loan at 12% over 5 years, you would pay roughly 167,000 in interest on top of the principal. Stretch the same loan to 7 years and the EMI falls, but the interest climbs much higher. Trying two or three tenures in this calculator takes seconds and can save you a lot of money.</p>\n<p>Compare offers from different lenders by entering each one's rate: even a 1% lower rate makes a real difference over a long tenure. Use the <a href=\"/tools/percentage-calculator/\">Percentage Calculator</a> alongside this tool to compare down payments and discounts. Results here are estimates using the standard EMI formula — your lender's final schedule may differ slightly due to fees and rounding.</p>\n</section>\n<section class=\"block\">\n<h2>Loan EMI Calculator FAQs</h2>\n<div class=\"faq\"><h3>What is EMI?</h3><p>EMI (Equated Monthly Instalment) is the fixed amount you pay the lender every month until the loan is repaid. Each EMI covers part of the principal and part of the interest.</p></div>\n<div class=\"faq\"><h3>How is EMI calculated?</h3><p>EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly payments.</p></div>\n<div class=\"faq\"><h3>Does a longer loan tenure reduce total cost?</h3><p>A longer tenure lowers the monthly EMI but increases the total interest you pay over the life of the loan. A shorter tenure costs more per month but less overall.</p></div>\n<div class=\"faq\"><h3>Can I use this as a car loan calculator or auto loan calculator?</h3><p>Yes — this loan calculator works as a car loan calculator and auto loan calculator too. Enter the car price as the loan amount, the interest rate and the tenure, and it shows your monthly EMI, total payment and total interest.</p></div>\n</section>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/percentage-calculator/\">Percentage Calculator</a><a href=\"/tools/days-calculator/\">Days Calculator</a><a href=\"/tools/unit-converter/\">Unit Converter</a><a href=\"/tools/age-calculator/\">Age Calculator</a>\n</div></section>\n</div>";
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
        <title>Loan Calculator — EMI & Monthly Payments | GetToolKaro</title>
        <meta name="description" content={"Free loan EMI calculator: enter amount, interest rate and tenure to get your monthly EMI, total payment and total interest. Plan before you borrow."} />
        <meta name="keywords" content={"emi calculator, loan calculator, monthly payment calculator, loan emi calculator, interest calculator, car loan calculator, home loan emi, loan emi calculator online, free loan emi calculator online"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/tools/loan-calculator/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Loan Calculator — EMI & Monthly Payments"} />
        <meta property="og:description" content={"Calculate EMI, total payment and total interest for any loan in seconds."} />
        <meta property="og:url" content={"https://gettoolskaro.com/tools/loan-calculator/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Loan Calculator — EMI & Monthly Payments"} />
        <meta name="twitter:description" content={"Calculate EMI, total payment and total interest for any loan in seconds."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebApplication\",\"name\":\"Loan EMI Calculator\",\"url\":\"https://gettoolskaro.com/tools/loan-calculator/\",\"applicationCategory\":\"FinanceApplication\",\"operatingSystem\":\"Any\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0\",\"priceCurrency\":\"USD\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"What is EMI?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"EMI (Equated Monthly Instalment) is the fixed amount you pay the lender every month until the loan is repaid. Each EMI covers part of the principal and part of the interest.\"}},{\"@type\":\"Question\",\"name\":\"How is EMI calculated?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly payments.\"}},{\"@type\":\"Question\",\"name\":\"Does a longer loan tenure reduce total cost?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A longer tenure lowers the monthly EMI but increases the total interest you pay over the life of the loan. A shorter tenure costs more per month but less overall.\"}},{\"@type\":\"Question\",\"name\":\"Can I use this as a car loan calculator or auto loan calculator?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes — this loan calculator works as a car loan calculator and auto loan calculator too. Enter the car price as the loan amount, the interest rate and the tenure, and it shows your monthly EMI, total payment and total interest.\"}}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Tools Dashboard\",\"item\":\"https://gettoolskaro.com/dashboard/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Loan EMI Calculator\",\"item\":\"https://gettoolskaro.com/tools/loan-calculator/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
