import Head from 'next/head';

const BODY = "<div class=\"wrap\">\n<div class=\"crumbs\"><a href=\"/\">Home</a> › Contact Us</div>\n<h1 class=\"page\">Contact us</h1>\n<p class=\"lede\">Report a problem or suggest a tool. We usually reply within two working days.</p>\n\n<section class=\"block\">\n<h2>Reach Us Directly</h2>\n<p><b>Phone:</b> <a href=\"tel:+923002278056\">+92300-2278056</a><br><b>Email:</b> <a href=\"mailto:gettoolskaro@gmail.com\">gettoolskaro@gmail.com</a><br><b>Address:</b> Punjab, Lahore, Pakistan</p>\n</section>\n\n<section class=\"block\">\n<h2>Find Us on the Map</h2>\n<p>GetToolKaro is based in Lahore, Punjab, Pakistan.</p>\n<iframe title=\"Map — GetToolKaro in Lahore, Punjab, Pakistan\" src=\"https://www.google.com/maps?q=Lahore%2C+Punjab%2C+Pakistan&amp;output=embed\" width=\"100%\" height=\"300\" style=\"border:0\" loading=\"lazy\" allowfullscreen></iframe>\n</section>\n\n<div class=\"toolbox\">\n<form id=\"tk-contact-form\">\n\n<p style=\"display:none\"><label>Do not fill this in: <input name=\"bot-field\"></label></p>\n<label for=\"ct-name\">Your name</label>\n<input type=\"text\" id=\"ct-name\" name=\"name\" required placeholder=\"e.g. Ahmed Khan\">\n<label for=\"ct-email\">Your email</label>\n<input type=\"email\" id=\"ct-email\" name=\"email\" required placeholder=\"Your email address\">\n<label for=\"ct-subject\">Subject</label>\n<select id=\"ct-subject\" name=\"subject\">\n<option>Help with a tool</option>\n<option>Report a problem</option>\n<option>Suggest a new tool</option>\n<option>Business / advertising</option>\n<option>Something else</option>\n</select>\n<label for=\"ct-msg\">Your message</label>\n<textarea id=\"ct-msg\" name=\"message\" rows=\"6\" required placeholder=\"Write your message here…\"></textarea>\n<button class=\"btn\" type=\"submit\">Send Message</button>\n<p id=\"tk-form-msg\" style=\"color:#b3261e;margin-top:.6rem\"></p>\n</form>\n</div>\n\n<section class=\"block\">\n<h2>Before You Write</h2>\n<p>Many questions are answered instantly by the <b>AI Help assistant</b> — tap the “💬 AI Help” button in the corner of any page and ask about any tool. Tool-specific questions are also answered in the FAQ section at the bottom of each tool page, and the <a href=\"/blog/\">blog</a> explains the popular tools in depth.</p>\n<p>Please never send passwords, OTP codes, bank details or private documents in this form — we will never ask for them. And a reminder: everything you type into the tools stays in your own browser. So we cannot see or recover anything you processed there.</p>\n</section>\n\n<section class=\"block\">\n<h2>Suggest a Tool</h2>\n<p>GetToolKaro grows by requests. If there is a small everyday tool you wish existed — a calculator, a converter, a file helper — choose “Suggest a new tool” above and describe it. The most-requested ideas get built first, free for everyone.</p>\n</section>\n</div>";
const SCRIPTS = [{ code: "(function(){var f=document.getElementById('tk-contact-form');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var bot=f.querySelector('[name=\"bot-field\"]');if(bot&&bot.value){window.location.href='/thanks/';return;}var btn=f.querySelector('[type=\"submit\"]');var msg=document.getElementById('tk-form-msg');if(btn){btn.disabled=true;btn.textContent='Sending...';}var data={name:document.getElementById('ct-name').value.trim(),email:document.getElementById('ct-email').value.trim(),subject:document.getElementById('ct-subject').value,message:document.getElementById('ct-msg').value.trim()};var ctrl=(window.AbortController?new AbortController():null);var timer=ctrl?setTimeout(function(){ctrl.abort();},15000):null;fetch('https://formsubmit.co/ajax/gettoolskaro@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:ctrl?ctrl.signal:undefined,body:JSON.stringify({name:data.name,email:data.email,subject:data.subject,message:data.message,_subject:'GetToolKaro Contact: '+data.subject,_template:'table',_captcha:'false'})}).then(function(r){if(timer)clearTimeout(timer);return r.json().then(function(j){if(r.ok&&(j.success===true||j.success==='true')){window.location.href='/thanks/';}else{throw new Error(j.message||'x');}});}).catch(function(){if(timer)clearTimeout(timer);if(btn){btn.disabled=false;btn.textContent='Send Message';}var mail='mailto:gettoolskaro@gmail.com?subject='+encodeURIComponent('GetToolKaro Contact: '+data.subject)+'&body='+encodeURIComponent('Name: '+data.name+'\\nEmail: '+data.email+'\\n\\n'+data.message);if(msg)msg.innerHTML='Opening your email app to send this message to <a href=\"'+mail+'\">gettoolskaro@gmail.com</a> — just press Send there.';window.location.href=mail;});});})();" }];
const BODY_CLASS = "";

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>Contact Us — GetToolKaro</title>
        <meta name="description" content={"Contact the GetToolKaro team: ask for help with a tool, report a problem, or suggest a new free tool. We usually reply within two working days."} />
        <meta name="keywords" content={"contact toolkaro, toolkaro support, suggest a tool, report a problem"} />
        <meta name="robots" content={"index, follow, max-image-preview:large"} />
        <link rel="canonical" href={"https://gettoolskaro.com/contact/"} />
        <meta property="og:type" content={"website"} />
        <meta property="og:title" content={"Contact Us — GetToolKaro"} />
        <meta property="og:description" content={"Ask for help, report a problem or suggest a new tool."} />
        <meta property="og:url" content={"https://gettoolskaro.com/contact/"} />
        <meta property="og:image" content={"https://gettoolskaro.com/og-image.png"} />
        <meta property="og:image:alt" content={"Contact Us — GetToolKaro — GetToolKaro"} />
        <meta property="og:image:width" content={"1200"} />
        <meta property="og:image:height" content={"630"} />
        <meta name="twitter:card" content={"summary_large_image"} />
        <meta name="twitter:title" content={"Contact Us — GetToolKaro"} />
        <meta name="twitter:description" content={"Ask for help, report a problem or suggest a new tool."} />
        <meta name="twitter:image" content={"https://gettoolskaro.com/og-image.png"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://gettoolskaro.com/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Contact Us\",\"item\":\"https://gettoolskaro.com/contact/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Contact Us \\u2014 GetToolKaro\", \"url\": \"https://gettoolskaro.com/contact/\", \"dateModified\": \"2026-12-17\", \"isPartOf\": {\"@type\": \"WebSite\", \"name\": \"GetToolKaro\", \"url\": \"https://gettoolskaro.com/\"}}" }} />
</Head>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
      {SCRIPTS.map((item, i) => item.src ? <script key={i} src={item.src} defer /> : <script key={i} dangerouslySetInnerHTML={{ __html: item.code }} />)}
    </>
  );
}
