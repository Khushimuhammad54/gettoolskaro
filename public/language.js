(function () {
  var sel = document.getElementById('tk-lang');
  if (!sel) return;
  function currentLang() {
    var m = document.cookie.match(/googtrans=\/en\/([a-z-]+)/);
    return m ? m[1] : 'en';
  }
  sel.value = currentLang();
  var loaded = false;
  function loadTranslate(cb) {
    if (window.google && window.google.translate) { cb(); return; }
    window.googleTranslateElementInit = function () {
      new window.google.translate.TranslateElement({
        pageLanguage: 'en',
        autoDisplay: false
      }, 'google_translate_element');
      cb();
    };
    if (!loaded) {
      loaded = true;
      var s = document.createElement('script');
      s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(s);
    }
  }
  if (currentLang() !== 'en') loadTranslate(function () {});
  sel.addEventListener('change', function () {
    var lang = sel.value;
    if (lang === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + location.hostname;
      location.reload();
      return;
    }
    document.cookie = 'googtrans=/en/' + lang + '; path=/;';
    document.cookie = 'googtrans=/en/' + lang + '; path=/; domain=.' + location.hostname;
    loadTranslate(function () {
      var tries = 0;
      var iv = setInterval(function () {
        var combo = document.querySelector('.goog-te-combo');
        if (combo) {
          combo.value = lang;
          combo.dispatchEvent(new Event('change'));
          clearInterval(iv);
        } else if (++tries > 40) {
          clearInterval(iv);
          location.reload();
        }
      }, 250);
    });
  });
})();
