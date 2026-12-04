import Head from 'next/head';
import { useEffect } from 'react';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/blog/\">Home</a> › <a href=\"/blog/\">Blog</a> › BMI Calculator</div>\n<article class=\"post\">\n<h1>BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab</h1>\n<img class=\"post-img\" src=\"/images/blog-health.webp\" alt=\"BMI kaise calculate karein — sehat aur wazan ki illustration\" width=\"720\" height=\"480\">\n<p>BMI kaise calculate karein? Bohat asan hai — aap ko sirf apna wazan (kg mein) aur height (metre mein) chahiye. Formula ye hai: wazan ko height ke square se divide kar dein. ToolKaro ka free <a href=\"/tools/bmi-calculator/\">BMI Calculator</a> ye hisab foran kar deta hai aur batata hai ke aap ka BMI healthy range mein hai ya nahi. Koi sign-up nahi.</p>\n<h2>BMI Kaise Calculate Karein? Step by Step</h2>\n<p>BMI kaise calculate karein, ye samajhne ke liye neeche diye gaye steps follow karein:</p>\n<ul>\n<li><b>Wazan napein:</b> apna wazan kilogram (kg) mein napein, aur behtar hai ke subah khaali pait napein.</li>\n<li><b>Height napein:</b> apni height metre mein napein. Agar height feet mein hai, to use metre mein badal lein — 1 foot taqreeban 0.3048 metre hota hai.</li>\n<li><b>Formula lagayein:</b> BMI = wazan (kg) ÷ height (metre) × height (metre). Misaal ke tor par, height ko khud se multiply karein, phir wazan ko us se divide kar dein.</li>\n<li><b>Result check karein:</b> jo number aaye, use neeche diye gaye healthy range se milayein.</li>\n</ul>\n<h2>BMI Ka Formula Aur Healthy Range</h2>\n<p>BMI ki value se andaza lagaya jata hai ke wazan height ke hisab se theek hai ya nahi. Aam tor par ye range use hoti hai:</p>\n<ul>\n<li><b>18.5 se kam:</b> underweight — wazan height ke hisab se kam hai.</li>\n<li><b>18.5 se 24.9 tak:</b> healthy range — wazan theek hai.</li>\n<li><b>25 se 29.9 tak:</b> overweight — wazan thoda zyada hai.</li>\n<li><b>30 ya is se zyada:</b> obese — wazan bohat zyada hai, doctor se mashwara behtar hai.</li>\n</ul>\n<p>Yaad rakhein, ye range baron (adults) ke liye hai. Bachon ke liye BMI ka andaza umar aur gender ke hisab se lagaya jata hai, is liye bachon ka BMI is range se na napein.</p>\n<h2>Misaal: BMI Kaise Calculate Karein</h2>\n<p>Maan lein kisi ka wazan 70 kg hai aur height 1.75 metre hai. Pehle height ka square nikaalein: 1.75 × 1.75 = <b>3.0625</b>. Phir wazan ko is se divide karein: 70 ÷ 3.0625 = <b>22.9</b>. To BMI hua 22.9, jo healthy range (18.5 se 24.9) ke andar hai. Is ka matlab hai ke is shakhs ka wazan us ki height ke hisab se theek hai.</p>\n<div class=\"example\"><b>Worked example:</b> Wazan 70 kg aur height 1.75 metre ho to BMI 22.9 banta hai — ye healthy range mein hai. Agar wahi shakhs 85 kg ka ho jaye to BMI 27.8 ban jayega, jo overweight range mein aata hai. Chhota sa wazan badalna bhi BMI ko kaafi badal deta hai.</div>\n<h2>BMI Kab Ghalat Ho Sakta Hai?</h2>\n<p>BMI aik asan andaza hai, lekin ye har kisi ke liye poori kahani nahi batata. Jin logon ke muscles bohat zyada hote hain, misaal ke tor par athletes, un ka BMI zyada aa sakta hai jabke un mein charbi kam hoti hai — kyunke muscles ka wazan bhi charbi jitna hi hota hai. Pregnant khawateen aur buzurg logon ke liye bhi BMI ka matlab alag ho sakta hai. Isi liye BMI ko sirf aik shuruaati andaza samjhein, aur agar aap ko apni sehat ki fikar hai to doctor se mashwara karein. Wazan ke saath saath neend, khana aur rozana ki harkat bhi sehat mein bohat ahem hain.</p>\n<h2>BMI Ke Saath Umar Ka Kya Taaluq Hai?</h2>\n<p>Umar ke saath wazan aur sehat ki zarooratein badal jati hain, is liye apni umar jaanna bhi kaam aata hai. Agar aap ko apni exact umar nahi pata, to ye parhein ke <a href=\"/blog/umar-kaise-nikalein-age-calculator/\">umar kaise nikalein</a> — date of birth se saal, mahine aur din mein umar nikaalne ka asan tarika. English mein BMI ki tafseel ke liye <a href=\"/blog/what-is-bmi-how-to-calculate/\">What Is BMI and How Do You Calculate It?</a> wali guide bhi dekh sakte hain. Aur apni sehat ka mukammal andaza lagane ke liye <a href=\"/tools/health-checker/\">Health Checker</a> bhi try karein.</p>\n<h2>Aam Sawalat (FAQ)</h2>\n<p><b>BMI kaise calculate karein, kya is ke liye koi app chahiye?</b> Nahi, koi app nahi chahiye. Sirf wazan aur height daalein, calculator foran BMI nikaal deta hai.</p>\n<p><b>Healthy BMI kitna hota hai?</b> Aam tor par 18.5 se 24.9 tak healthy mana jata hai. Is se kam underweight aur is se zyada overweight hota hai.</p>\n<p><b>Kya BMI se poori sehat ka pata chal jata hai?</b> Nahi, BMI sirf aik andaza hai. Ye muscles, haddiyan aur jism ki banawat ko alag nahi karta, is liye is ko akela faisla na samjhein.</p>\n<div class=\"cta\"><b>Try it now:</b> <a href=\"/tools/bmi-calculator/\">Open the free BMI Calculator →</a></div>\n</article>\n<div class=\"share\"></div>\n<section class=\"block\"><h2>Related Tools</h2><div class=\"related\">\n<a href=\"/tools/bmi-calculator/\">BMI Calculator</a><a href=\"/tools/age-calculator/\">Age Calculator</a><a href=\"/tools/health-checker/\">Health Checker</a>\n</div></section>\n<section class=\"block\"><h2>Related Guides</h2><div class=\"related\">\n<a href=\"/blog/umar-kaise-nikalein-age-calculator/\">Umar Kaise Nikalein? Age Calculator Ka Asan Tarika</a><a href=\"/blog/what-is-bmi-how-to-calculate/\">What Is BMI and How Do You Calculate It?</a>\n</div></section>\n</div>";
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
        <title>BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab | ToolKaro Blog</title>
        <meta name="description" content={"BMI kaise calculate karein? Wazan aur height se BMI nikaalne ka asan formula, healthy range aur misaal — free BMI calculator ke saath, sehat ka hisab."} />
        <meta name="keywords" content={"bmi kaise calculate karein, bmi calculator, bmi formula, healthy bmi range, wazan ka hisab"} />
        <meta name="robots" content={"index, follow"} />
        <link rel="canonical" href={"https://gettoolskaro.com/blog/bmi-kaise-calculate-karein/"} />
        <meta property="og:type" content={"article"} />
        <meta property="og:title" content={"BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab"} />
        <meta property="og:description" content={"Apna BMI nikaalein aur jaanein ke aap ka wazan healthy range mein hai ya nahi."} />
        <meta property="og:url" content={"https://gettoolskaro.com/blog/bmi-kaise-calculate-karein/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/logo.png"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab"} />
        <meta name="twitter:description" content={"Apna BMI nikaalein aur jaanein ke aap ka wazan healthy range mein hai ya nahi."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/logo.png"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab\",\"author\":{\"@type\":\"Organization\",\"name\":\"ToolKaro\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"ToolKaro\"},\"datePublished\":\"2026-12-04\",\"dateModified\":\"2026-12-04\",\"mainEntityOfPage\":\"https://gettoolskaro.com/blog/bmi-kaise-calculate-karein.html\"}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Blog\",\"item\":\"https://gettoolskaro.com/blog/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"BMI Kaise Calculate Karein? Wazan Aur Sehat Ka Hisab\",\"item\":\"https://gettoolskaro.com/blog/bmi-kaise-calculate-karein/\"}]}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  );
}
