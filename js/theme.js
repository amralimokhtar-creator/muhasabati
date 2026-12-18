/**
 * محرك السمات الأربعة لتطبيق محاسبتي (راحة العين، الفاتح، الليلي الكحلي، AMOLED)
 */
(function () {
  const STORAGE_KEY = 'muhasabati_web_theme';
  const DEFAULT_THEME = 'light';

  const THEME_META = {
    'eye-comfort': { label: 'راحة العين', metaColor: '#F4ECD8' },
    'light': { label: 'الفاتح النهاري', metaColor: '#F8F9FA' },
    'dark': { label: 'الليلي الكحلي', metaColor: '#0B192C' },
    'amoled': { label: 'AMOLED النقي', metaColor: '#000000' }
  };

  function applyTheme(themeKey) {
    const validKey = THEME_META[themeKey] ? themeKey : DEFAULT_THEME;
    document.documentElement.setAttribute('data-theme', validKey);

    try {
      localStorage.setItem(STORAGE_KEY, validKey);
    } catch (_) {}

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_META[validKey].metaColor);
    }

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      const isActive = btn.getAttribute('data-set-theme') === validKey;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const activeLabel = document.getElementById('activeThemeLabel');
    if (activeLabel) {
      activeLabel.textContent = THEME_META[validKey].label;
    }
  }

  // تطبيق فوري قبل اكتمال الرسم لمنع أي وميض لوني + منع ظهور النص أو اللقطات قبل جاهزية الخطوط والصورة الأولى
  let initialTheme = DEFAULT_THEME;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && THEME_META[saved]) {
      initialTheme = saved;
    }
  } catch (_) {}
  document.documentElement.setAttribute('data-theme', initialTheme);

  const pathName = (location && location.pathname) || '';
  const isHomePage = !/\/(?:admin|privacy)\.html$/i.test(pathName);

  if (isHomePage && document.head) {
    const preloadHero = document.createElement('link');
    preloadHero.rel = 'preload';
    preloadHero.as = 'image';
    preloadHero.href = `assets/screenshots/01-dashboard-top-${initialTheme}.webp`;
    preloadHero.fetchPriority = 'high';
    document.head.appendChild(preloadHero);
  }

  document.documentElement.classList.add('is-hydrating');
  let hydrationDone = false;
  const finishHydration = () => {
    if (hydrationDone) return;
    hydrationDone = true;
    document.documentElement.classList.remove('is-hydrating');
  };
  setTimeout(finishHydration, 950);

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(initialTheme);
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.getAttribute('data-set-theme'));
      });
    });

    const waitImg = (img) => {
      if (!img) return Promise.resolve();
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 850);
      });
    };

    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    const logoImg = document.querySelector('.brand-logo');
    const heroShot = isHomePage ? document.getElementById('heroRealShotImg') : null;

    Promise.all([fontsReady, waitImg(logoImg), waitImg(heroShot)]).then(() => {
      requestAnimationFrame(finishHydration);
    });
  });

  window.MuhasabatiTheme = { applyTheme };
})();
