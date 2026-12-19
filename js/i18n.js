/**
 * محرك ثنائية اللغة الخفيف لموقع مُحَاسَبَتِي (العربية افتراضية ⇄ الإنجليزية عند الطلب)
 * - لا يُحمّل قاموس الإنجليزية (i18n-en.min.js) إطلاقاً عند التصفح بالعربية (0 KB overhead).
 * - يدعم الرابط المباشر ?lang=en وحفظ التفضيل في localStorage والتبديل اللحظي بدون إعادة تحميل.
 */
(function () {
  const STORAGE_KEY = 'muhasabati_web_lang';
  const EN_SCRIPT_SRC = 'js/i18n-en.min.js?v=31';
  const DEFAULT_LANG = 'ar';

  let currentLang = DEFAULT_LANG;
  let enLoadPromise = null;
  let arDomCache = null;

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase();
      if (urlLang === 'en' || urlLang === 'ar') {
        try {
          localStorage.setItem(STORAGE_KEY, urlLang);
        } catch (_) {}
        return urlLang;
      }
    } catch (_) {}
    try {
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (saved === 'en' || saved === 'ar') return saved;
    } catch (_) {}
    return DEFAULT_LANG;
  }

  function getEnData() {
    return window.MUHASABATI_EN || null;
  }

  function loadEnDictionary() {
    if (getEnData()) return Promise.resolve(getEnData());
    if (enLoadPromise) return enLoadPromise;
    enLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-i18n-en-loader]');
      if (existing) {
        existing.addEventListener('load', () => resolve(getEnData()), { once: true });
        existing.addEventListener('error', () => reject(new Error('Failed to load English dictionary')), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = EN_SCRIPT_SRC;
      script.async = true;
      script.setAttribute('data-i18n-en-loader', '1');
      script.onload = () => resolve(getEnData());
      script.onerror = () => {
        enLoadPromise = null;
        reject(new Error('Failed to load English dictionary'));
      };
      document.head.appendChild(script);
    });
    return enLoadPromise;
  }

  function captureArabicCache() {
    if (arDomCache) return;
    arDomCache = {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      text: new Map(),
      html: new Map(),
      placeholder: new Map(),
      titleAttr: new Map(),
      aria: new Map(),
      term: new Map()
    };
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      arDomCache.text.set(el, el.textContent);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      arDomCache.html.set(el, el.innerHTML);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      arDomCache.placeholder.set(el, el.getAttribute('placeholder') || '');
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      arDomCache.titleAttr.set(el, el.getAttribute('title') || '');
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      arDomCache.aria.set(el, el.getAttribute('aria-label') || '');
    });
    document.querySelectorAll('[data-i18n-term]').forEach((el) => {
      arDomCache.term.set(el, el.getAttribute('data-search-term') || '');
    });
  }

  function getPageKey() {
    const path = (window.location && window.location.pathname) || '';
    if (/\/privacy\.html$/i.test(path)) return 'privacy';
    if (/\/admin\.html$/i.test(path)) return 'admin';
    return 'index';
  }

  function syncLangButtons() {
    document.querySelectorAll('[data-lang-toggle], #langToggleBtn').forEach((btn) => {
      if (currentLang === 'en') {
        btn.textContent = 'عربي';
        btn.setAttribute('aria-label', 'التبديل إلى اللغة العربية');
        btn.setAttribute('title', 'التبديل إلى اللغة العربية');
        btn.setAttribute('lang', 'ar');
      } else {
        btn.textContent = 'EN';
        btn.setAttribute('aria-label', 'Switch language to English');
        btn.setAttribute('title', 'Switch language to English');
        btn.setAttribute('lang', 'en');
      }
    });
  }

  function applyDomTranslations() {
    const isEn = currentLang === 'en';
    document.documentElement.setAttribute('lang', isEn ? 'en' : 'ar');
    document.documentElement.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    syncLangButtons();

    if (!arDomCache) captureArabicCache();
    const en = getEnData();
    const metaDescEl = document.querySelector('meta[name="description"]');

    if (isEn && en) {
      const pageKey = getPageKey();
      const pageMeta = (en.meta && en.meta[pageKey]) || null;
      if (pageMeta) {
        if (pageMeta.title) document.title = pageMeta.title;
        if (metaDescEl && pageMeta.description) metaDescEl.setAttribute('content', pageMeta.description);
      }

      const dom = en.dom || {};
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.textContent = dom[key];
        }
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.innerHTML = dom[key];
        }
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.setAttribute('placeholder', dom[key]);
        }
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.setAttribute('title', dom[key]);
        }
      });
      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.setAttribute('aria-label', dom[key]);
        }
      });
      document.querySelectorAll('[data-i18n-term]').forEach((el) => {
        const key = el.getAttribute('data-i18n-term');
        if (key && Object.prototype.hasOwnProperty.call(dom, key)) {
          el.setAttribute('data-search-term', dom[key]);
        }
      });
    } else if (arDomCache) {
      document.title = arDomCache.title;
      if (metaDescEl && arDomCache.description) {
        metaDescEl.setAttribute('content', arDomCache.description);
      }
      arDomCache.text.forEach((val, el) => {
        if (el.isConnected) el.textContent = val;
      });
      arDomCache.html.forEach((val, el) => {
        if (el.isConnected) el.innerHTML = val;
      });
      arDomCache.placeholder.forEach((val, el) => {
        if (el.isConnected) el.setAttribute('placeholder', val);
      });
      arDomCache.titleAttr.forEach((val, el) => {
        if (el.isConnected) el.setAttribute('title', val);
      });
      arDomCache.aria.forEach((val, el) => {
        if (el.isConnected) el.setAttribute('aria-label', val);
      });
      arDomCache.term.forEach((val, el) => {
        if (el.isConnected) el.setAttribute('data-search-term', val);
      });
    }
  }

  function interpolate(str, vars) {
    if (!vars || typeof str !== 'string') return str;
    return str.replace(/\{(\w+)\}/g, (_, k) => (Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : `{${k}}`));
  }

  function t(key, arFallback, vars) {
    const en = getEnData();
    if (currentLang === 'en' && en) {
      if (en.ui && Object.prototype.hasOwnProperty.call(en.ui, key)) {
        return interpolate(en.ui[key], vars);
      }
      if (en.dom && Object.prototype.hasOwnProperty.call(en.dom, key)) {
        return interpolate(en.dom[key], vars);
      }
    }
    return interpolate(arFallback, vars);
  }

  function formatNumber(val, opts) {
    const num = Number(val);
    if (Number.isNaN(num)) return String(val ?? '');
    try {
      return num.toLocaleString(currentLang === 'en' ? 'en-US' : 'ar-EG', opts);
    } catch (_) {
      return String(num);
    }
  }

  function formatDate(iso, opts) {
    if (!iso) return currentLang === 'en' ? 'Recently' : 'حديثاً';
    try {
      const date = new Date(iso);
      return date.toLocaleDateString(
        currentLang === 'en' ? 'en-US' : 'ar-EG',
        opts || { year: 'numeric', month: 'long', day: 'numeric' }
      );
    } catch (_) {
      return String(iso).slice(0, 10);
    }
  }

  function formatDateTime(iso) {
    if (!iso) return currentLang === 'en' ? 'Just now' : 'الآن';
    try {
      return new Date(iso).toLocaleString(currentLang === 'en' ? 'en-US' : 'ar-EG', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
    } catch (_) {
      return String(iso).slice(0, 16);
    }
  }

  function updateUrlLangParam(lang) {
    try {
      const url = new URL(window.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  async function setLang(nextLang, options = {}) {
    const normalized = nextLang === 'en' ? 'en' : 'ar';
    if (normalized === 'en' && !getEnData()) {
      try {
        await loadEnDictionary();
      } catch (_) {
        return currentLang;
      }
    }
    currentLang = normalized;
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}
    if (options.updateUrl !== false) {
      updateUrlLangParam(currentLang);
    }
    applyDomTranslations();
    window.dispatchEvent(new CustomEvent('muhasabati:langchange', { detail: { lang: currentLang } }));
    return currentLang;
  }

  function toggleLang() {
    return setLang(currentLang === 'en' ? 'ar' : 'en');
  }

  currentLang = resolveInitialLang();
  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.setAttribute('dir', currentLang === 'en' ? 'ltr' : 'rtl');

  function initOnReady() {
    captureArabicCache();
    syncLangButtons();
    document.querySelectorAll('[data-lang-toggle], #langToggleBtn').forEach((btn) => {
      if (btn.dataset.langBound === '1') return;
      btn.dataset.langBound = '1';
      btn.addEventListener('click', () => {
        toggleLang();
      });
    });

    if (currentLang === 'en') {
      if (getEnData()) {
        applyDomTranslations();
        window.dispatchEvent(new CustomEvent('muhasabati:langchange', { detail: { lang: 'en' } }));
      } else {
        loadEnDictionary()
          .then(() => {
            applyDomTranslations();
            window.dispatchEvent(new CustomEvent('muhasabati:langchange', { detail: { lang: 'en' } }));
          })
          .catch(() => {
            currentLang = 'ar';
            applyDomTranslations();
          });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOnReady, { once: true });
  } else {
    initOnReady();
  }

  window.MuhasabatiI18n = {
    getLang: () => currentLang,
    isEn: () => currentLang === 'en',
    t,
    formatNumber,
    formatDate,
    formatDateTime,
    setLang,
    toggleLang,
    applyDomTranslations,
    getEnData,
    loadEnDictionary
  };
})();
