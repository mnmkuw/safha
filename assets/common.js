// Shared by every page: language (ar/en) and theme (light/dark), kept in the URL
// (?lang=en&theme=dark) like the design, and carried to the site's own links.
(function () {
  var q = new URLSearchParams(location.search);
  var state = {
    lang: q.get('lang') === 'en' ? 'en' : 'ar',
    theme: q.get('theme') === 'dark' ? 'dark' : 'light'
  };
  var listeners = [];

  function query() {
    var p = [];
    if (state.lang === 'en') p.push('lang=en');
    if (state.theme === 'dark') p.push('theme=dark');
    return p.length ? '?' + p.join('&') : '';
  }

  function apply() {
    var T = (window.SAFHA_T || {})[state.lang] || {};
    var root = document.documentElement;
    root.lang = state.lang;
    root.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('dark', state.theme === 'dark');
    document.querySelectorAll('[data-t]').forEach(function (el) {
      var v = T[el.getAttribute('data-t')];
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-dir]').forEach(function (el) { el.dir = root.dir; });
    document.querySelectorAll('a[data-keep]').forEach(function (a) {
      var base = a.getAttribute('data-base') || a.getAttribute('href').split('?')[0];
      a.setAttribute('data-base', base);
      a.setAttribute('href', base + query());
    });
    if (T.title) document.title = T.title;
    history.replaceState(null, '', location.pathname + query() + location.hash);
    listeners.forEach(function (f) { f(state, T); });
  }

  window.Safha = {
    state: state,
    onChange: function (f) { listeners.push(f); },
    apply: apply
  };

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-toggle-lang]')) { state.lang = state.lang === 'ar' ? 'en' : 'ar'; apply(); }
    if (e.target.closest('[data-toggle-theme]')) { state.theme = state.theme === 'dark' ? 'light' : 'dark'; apply(); }
  });
})();
