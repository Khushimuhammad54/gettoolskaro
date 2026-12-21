const SCRIPT = "(function(){document.querySelectorAll('.tk-newsletter-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var msg=f.querySelector('.tk-newsletter-msg');var email=(f.querySelector('input[type=email]').value||'').trim();var bot=f.querySelector('[name=bot-field]');if(bot&&bot.value){msg.style.color='#137333';msg.textContent='Thanks for subscribing!';return;}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){msg.style.color='#b3261e';msg.textContent='Please enter a valid email address.';return;}var btn=f.querySelector('[type=submit]');btn.disabled=true;btn.textContent='Subscribing...';var key='sb_publishable_plMgewd9paO9ofTAh707GA_Sdn9Bgqa';fetch('https://widqpvpdwnaibbglbhgx.supabase.co/rest/v1/contact_messages',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:'Newsletter Subscriber',email:email,subject:'Newsletter Signup GetToolsKaro',message:'Newsletter signup from the GetToolsKaro website.'})}).then(function(r){if(!r.ok)throw new Error('x');msg.style.color='#137333';msg.textContent='Thanks for subscribing! You will get one free tools email each week.';f.reset();btn.textContent='Subscribed';}).catch(function(){btn.disabled=false;btn.textContent='Subscribe';msg.style.color='#b3261e';msg.textContent='Sorry, signup could not be saved. Please try again in a moment.';});});});})();";

export default function NewsletterSignup() {
  return (
    <section className="block" aria-label="GetToolsKaro newsletter signup">
      <h2>Get Free Tools in Your Inbox</h2>
      <p>One email each week with new free tools and useful guides from GetToolsKaro. No spam. Unsubscribe anytime.</p>
      <form className="tk-newsletter-form" noValidate>
        <p style={{ display: 'none' }}><label>Do not fill this in: <input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem', maxWidth: '560px' }}>
          <label className="sr-only" htmlFor="tk-newsletter-email">Your email address</label>
          <input id="tk-newsletter-email" type="email" name="email" required placeholder="Your email address" autoComplete="email" style={{ flex: '1 1 220px', minWidth: 0 }} />
          <button className="btn" type="submit" style={{ flex: '0 1 auto' }}>Subscribe</button>
        </div>
        <p className="tk-newsletter-msg" role="status" style={{ marginTop: '.6rem' }}></p>
      </form>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </section>
  );
}
