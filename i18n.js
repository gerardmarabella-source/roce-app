/* ROCE · Pide: idioma (ES/EN) compartido con roce.es. Los textos de la app están en cada script; aquí solo se recuerda cuál toca. */
(function () {
  var STORAGE_KEY = 'roce_lang';
  var currentLang = 'es';

  /* El idioma se comparte entre roce.es y app.roce.es con una cookie técnica de preferencia en .roce.es (el almacenamiento local no se comparte entre dominios).
     La última elección, hecha en cualquiera de las dos, manda. */
  function readLangCookie() { var m = (document.cookie || '').match(/(?:^|;\s*)roce_lang=(es|en)/); return m ? m[1] : null; }
  function writeLangCookie(l) {
    try {
      var dom = /(^|\.)roce\.es$/.test(location.hostname) ? '; domain=.roce.es' : '';
      document.cookie = 'roce_lang=' + l + dom + '; path=/; max-age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) {}
  }
  function detectLang() {
    var saved = null;
    var ck = readLangCookie();
    if (ck) { try { localStorage.setItem(STORAGE_KEY, ck); } catch (e) {} return ck; }
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved === 'en' || saved === 'es') { writeLangCookie(saved); return saved; }
    var nav = (navigator.language || (navigator.languages && navigator.languages[0]) || 'es').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'es';
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    document.documentElement.lang = currentLang;
    document.dispatchEvent(new Event('roce:lang'));   // la carta y los paneles se repintan
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    writeLangCookie(lang);
    applyLang(lang);
  }

  /* Se aplica cuando ya están cargados los demás scripts, para que ninguno se pierda el aviso. */
  function init() { applyLang(detectLang()); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.ROCE_I18N = { setLang: setLang, getLang: function () { return currentLang; } };
})();
