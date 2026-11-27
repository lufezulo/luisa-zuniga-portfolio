/* ============================================================
   main.js — Luisa Portfolio
   ============================================================ */

/* ── LOTTIE ──────────────────────────────────────────────── */

// Solo corre el loader si existe el contenedor (index.html)
if (document.getElementById('floresContainer')) {
  var floresAnimation = bodymovin.loadAnimation({
    container: document.querySelector('#floresContainer'),
    path: 'assets/icons/flores.json',
    renderer: 'svg',
    loop: false,
    autoplay: true,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid meet',
    },
  });
  floresAnimation.addEventListener('complete', startProgress);
  var fallbackTimer = setTimeout(startProgress, 4000);
}




/* ── LOADING BAR ─────────────────────────────────────────── */

const bar    = document.getElementById('bar');
const loader = document.getElementById('loader');
const site   = document.getElementById('site');
let progress = 0;
let iv       = null;   // 👈 esto es lo que faltaba

function startProgress() {
  clearTimeout(fallbackTimer);
  if (iv) return; // evita que corra dos veces

  iv = setInterval(() => {
    progress += Math.random() * 12;
    if (progress >= 100) {
      progress = 100;
      bar.style.width = '100%';
      clearInterval(iv);
      setTimeout(() => {
        loader.classList.add('hide');
        site.style.display = 'block';
        requestAnimationFrame(() =>
          requestAnimationFrame(() => site.classList.add('show'))
        );
        setTimeout(() => loader.remove(), 900);
      }, 400);
    } else {
      bar.style.width = progress + '%';
    }
  }, 120);
}

// Presiona D para saltar el loader en desarrollo
document.addEventListener('keydown', (e) => {
  if (e.key === 'd' || e.key === 'D') {
    document.getElementById('loader')?.remove();
    const site = document.getElementById('site');
    if (site) { site.style.display = 'block'; site.style.opacity = '1'; }
  }
});

// Evita la pantalla de carga al volver desde subpáginas
if (sessionStorage.getItem('visited')) {
  const loader = document.getElementById('loader');
  if (loader) loader.remove();
  const site = document.getElementById('site');
  if (site) { site.style.display = 'block'; site.style.opacity = '1'; }
} else {
  sessionStorage.setItem('visited', 'true');
}

/* ── HAMBURGER TOGGLE ────────────────────────────────────── */

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  if (open) {
    mobileMenu.style.display = 'flex';
    requestAnimationFrame(() => mobileMenu.classList.add('open'));
  } else {
    mobileMenu.classList.remove('open');
    setTimeout(() => mobileMenu.style.display = 'none', 260);
  }
});


/* ── ACTIVE NAV LINKS ────────────────────────────────────── */

['.sidebar-nav a', '.mobile-menu a'].forEach(sel => {
  document.querySelectorAll(sel).forEach(link => {
    link.addEventListener('click', e => {
      document.querySelectorAll(sel).forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      if (sel.includes('mobile') && mobileMenu.classList.contains('open')) {
        hamburger.click();
      }
    });
  });
});