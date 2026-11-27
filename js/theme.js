/* theme.js — light / dark mode with a sun / moon toggle */
(function () {
  var KEY = 'luisa-theme';
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function system() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function apply(t) { root.setAttribute('data-theme', t); }
  apply(saved() || 'light'); // light by default; dark only if the visitor chose it

  var MOON = '<svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>';

  function label() { return root.getAttribute('data-theme') === 'dark' ? 'Light mode' : 'Dark mode'; }
  function makeBtn() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-toggle';
    b.innerHTML = MOON + SUN + '<span></span>';
    sync(b);
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.classList.add('theme-anim');
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      document.querySelectorAll('.theme-toggle').forEach(sync);
      setTimeout(function () { root.classList.remove('theme-anim'); }, 400);
    });
    return b;
  }
  function sync(b) {
    b.querySelector('span').textContent = label();
    b.setAttribute('aria-label', 'Switch to ' + label().toLowerCase());
  }
  function mount() {
    var nav = document.querySelector('.sidebar-nav');
    if (nav && !nav.querySelector('.theme-toggle')) nav.appendChild(makeBtn());
    var bar = document.querySelector('.topbar');
    var ham = bar && bar.querySelector('.hamburger');
    if (bar && ham && !bar.querySelector('.theme-toggle')) bar.insertBefore(makeBtn(), ham);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
