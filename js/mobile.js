/**
 * مُحَاسَبَتِي — محرك واجهة الهاتف المخصّصة (App-Like Bottom-Nav Shell)
 * يعيد استخدام نفس بيانات المميزات والإصدارات والتذاكر والترجمة دون أي تكرار.
 */
(function () {
  const i18n = () => window.MuhasabatiI18n;
  const enc = () => window.MuhasabatiEncyclopedia;
  const t = (key, fallback, vars) => (i18n() ? i18n().t(key, fallback, vars) : fallback);
  const fmtNum = (val) => (i18n() ? i18n().formatNumber(val) : Number(val).toLocaleString('ar-EG'));
  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const VALID_TABS = ['home', 'features', 'releases', 'faq', 'contact'];
  let activeTab = 'home';
  let activePillarIdx = -1;
  let activeSheetSubTab = 'screens';
  let activeShotIdx = 0;

  function syncHeroThemePhone() {
    const img = document.getElementById('mHeroPhoneImg');
    if (!img) return;
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextSrc = `assets/screenshots/thumbs/01-dashboard-top-${theme}.webp`;
    if (img.getAttribute('src') !== nextSrc) {
      img.src = nextSrc;
    }
  }

  function switchTab(tab, updateHash = true) {
    const target = VALID_TABS.includes(tab) ? tab : 'home';
    activeTab = target;
    document.querySelectorAll('.m-tab-view').forEach((sec) => {
      sec.classList.toggle('active', sec.getAttribute('data-tab-panel') === target);
    });
    document.querySelectorAll('.m-nav-item').forEach((btn) => {
      const isAct = btn.getAttribute('data-tab-target') === target;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    const vp = document.getElementById('mViewport');
    if (vp) vp.scrollTop = 0;
    if (updateHash) {
      try {
        history.replaceState(null, '', target === 'home' ? location.pathname + location.search : `#${target}`);
      } catch (_) {}
    }
  }

  // ── شبكة بطاقات المميزات 3×4 (12 محوراً) ──
  function renderPillarsGrid() {
    const grid = document.getElementById('mPillarsGrid');
    if (!grid || !enc()) return;
    const pillars = enc().getLocalizedPillars();
    const icons = enc().icons || {};
    grid.innerHTML = pillars
      .map(
        (p, idx) => `
        <button type="button" class="m-pillar-tile${p.id === 'qadaa' || p.id === 'quran' || p.id === 'accountability' ? ' is-highlight' : ''}" data-open-pillar="${idx}">
          <span class="m-tile-count">${fmtNum((p.screenshots || []).length)}</span>
          <span class="m-tile-icon" aria-hidden="true">${icons[p.id] || ''}</span>
          <span class="m-tile-label">${esc(p.tabLabel)}</span>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('[data-open-pillar]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-open-pillar') || 0);
      btn.addEventListener('click', () => openPillarSheet(idx, 'screens'));
      btn.addEventListener('touchstart', () => prefetchPillar(idx), { passive: true });
    });
  }

  const prefetched = new Set();
  function prefetchPillar(idx) {
    if (prefetched.has(idx) || !enc()) return;
    prefetched.add(idx);
    const p = enc().pillars[idx];
    if (!p || !p.screenshots) return;
    p.screenshots.slice(0, 2).forEach((s) => {
      const src = enc().getThumbPath ? enc().getThumbPath(s.file) : s.file;
      if (!src) return;
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
    });
  }

  // ── نافذة تفاصيل المحور الكاملة ──
  function renderPillarSheetContent() {
    const sheet = document.getElementById('mPillarSheet');
    if (!sheet || activePillarIdx < 0 || !enc()) return;
    const pillars = enc().getLocalizedPillars();
    const p = pillars[activePillarIdx];
    if (!p) return;

    const prevIdx = (activePillarIdx - 1 + pillars.length) % pillars.length;
    const nextIdx = (activePillarIdx + 1) % pillars.length;
    const shots = p.screenshots || [];
    const features = p.features || [];

    document.getElementById('mSheetBadge').textContent = p.badge;
    document.getElementById('mSheetTitle').textContent = p.title;
    document.getElementById('mSheetSub').textContent = p.subtitle;

    const tabScreens = document.getElementById('mSheetTabScreens');
    const tabDetails = document.getElementById('mSheetTabDetails');
    if (tabScreens) {
      tabScreens.classList.toggle('active', activeSheetSubTab === 'screens');
      tabScreens.textContent = `${t('mobile.tab_screens', 'الصور')} (${fmtNum(shots.length)})`;
    }
    if (tabDetails) {
      tabDetails.classList.toggle('active', activeSheetSubTab === 'details');
      tabDetails.textContent = `${t('mobile.tab_details', 'الشرح')} (${fmtNum(features.length)})`;
    }

    const body = document.getElementById('mSheetStage');
    if (!body) return;

    if (activeSheetSubTab === 'screens') {
      activeShotIdx = 0;
      body.innerHTML = `
        <div class="m-shots-stage">
          <div class="m-shot-meta-row">
            <span id="mShotCounter">${fmtNum(1)} / ${fmtNum(Math.max(1, shots.length))}</span>
            <span>${esc(t('mobile.zoom_hint', 'اضغط على الصورة للتكبير'))}</span>
          </div>
          <div class="m-shots-track" id="mShotsTrack">
            ${shots
              .map((s, i) => {
                const thumb = enc().getThumbPath ? enc().getThumbPath(s.file) : s.file;
                return `
                  <figure class="m-shot-slide" data-shot-i="${i}">
                    <div class="m-shot-frame" data-zoom-src="${esc(s.file)}" data-zoom-title="${esc(s.title)}" data-zoom-caption="${esc(s.caption)}">
                      <img src="${esc(thumb)}" alt="${esc(s.title)}" loading="eager" decoding="async" fetchpriority="${i === 0 ? 'high' : 'auto'}">
                    </div>
                    <figcaption class="m-shot-caption">
                      <strong>${esc(s.title)}</strong>
                      <span>${esc(s.caption)}</span>
                    </figcaption>
                  </figure>
                `;
              })
              .join('')}
          </div>
          ${
            shots.length > 1
              ? `<div class="m-verse-dots" id="mShotDots">
                  ${shots.map((_, i) => `<button type="button" class="m-dot${i === 0 ? ' active' : ''}" data-dot-i="${i}" aria-label="${fmtNum(i + 1)}"></button>`).join('')}
                </div>`
              : ''
          }
        </div>
      `;

      body.querySelectorAll('.m-shot-frame').forEach((frame) => {
        const img = frame.querySelector('img');
        if (img) {
          if (img.complete && img.naturalWidth > 0) frame.classList.add('loaded');
          else {
            img.addEventListener('load', () => frame.classList.add('loaded'), { once: true });
            img.addEventListener('error', () => {
              const full = frame.getAttribute('data-zoom-src');
              if (full && img.getAttribute('src') !== full) img.src = full;
            }, { once: true });
          }
        }
        frame.addEventListener('click', () => {
          openZoomModal(
            frame.getAttribute('data-zoom-src'),
            frame.getAttribute('data-zoom-title'),
            frame.getAttribute('data-zoom-caption')
          );
        });
      });

      const track = document.getElementById('mShotsTrack');
      const dots = Array.from(body.querySelectorAll('#mShotDots .m-dot'));
      const counter = document.getElementById('mShotCounter');
      if (track && shots.length > 1) {
        let raf = 0;
        const setDot = (idx) => {
          activeShotIdx = idx;
          dots.forEach((d, i) => d.classList.toggle('active', i === idx));
          if (counter) counter.textContent = `${fmtNum(idx + 1)} / ${fmtNum(shots.length)}`;
        };
        track.addEventListener(
          'scroll',
          () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
              raf = 0;
              const r = track.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              let best = 0;
              let dist = Infinity;
              track.querySelectorAll('.m-shot-slide').forEach((el, i) => {
                const er = el.getBoundingClientRect();
                const d = Math.abs(er.left + er.width / 2 - cx);
                if (d < dist) {
                  dist = d;
                  best = i;
                }
              });
              setDot(best);
            });
          },
          { passive: true }
        );
        dots.forEach((dot) => {
          dot.addEventListener('click', () => {
            const idx = Number(dot.getAttribute('data-dot-i') || 0);
            const slide = track.querySelector(`.m-shot-slide[data-shot-i="${idx}"]`);
            if (slide) slide.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          });
        });
      }
    } else {
      let ranksHtml = '';
      if (p.showRanksShowcase && enc().getLocalizedRanks) {
        const ranks = enc().getLocalizedRanks();
        const def = ranks[4] || ranks[0];
        ranksHtml = `
          <div class="m-ranks-mini">
            <strong style="font-size:0.86rem;">${esc(t('mobile.ranks_title', 'سُلّم المقامات الإيمانية العشرة'))}</strong>
            <div style="font-size:0.7rem;color:var(--text-secondary);margin-top:2px;">${esc(t('mobile.ranks_hint', 'اضغط على أي شارة لعرض تفاصيل المقام'))}</div>
            <div class="m-ranks-mini-grid" id="mRanksGrid">
              ${ranks
                .map(
                  (r, i) => `
                  <button type="button" class="m-rank-btn${i === 4 ? ' active' : ''}" data-mr="${i}">
                    <img src="${esc(r.img)}" alt="${esc(r.name)}" loading="lazy" decoding="async">
                    <span>${esc(r.name)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
            <div class="m-rank-info" id="mRankInfo">
              <strong>${esc(def.level)}. ${esc(def.name)} / ${esc(def.female)}</strong> — ${esc(def.stepPts)}<br>${esc(def.desc)}
            </div>
          </div>
        `;
      }

      body.innerHTML = `
        <div class="m-details-list">
          ${features
            .map(
              (f, i) => `
              <article class="m-detail-card">
                <div class="m-detail-card-head">
                  <span class="m-detail-num">${fmtNum(i + 1)}</span>
                  <h4>${esc(f.title)}</h4>
                </div>
                <p>${esc(f.desc)}</p>
              </article>
            `
            )
            .join('')}
        </div>
        ${ranksHtml}
      `;

      const ranksGrid = document.getElementById('mRanksGrid');
      const rankInfo = document.getElementById('mRankInfo');
      if (ranksGrid && rankInfo && enc().getLocalizedRanks) {
        const ranks = enc().getLocalizedRanks();
        ranksGrid.querySelectorAll('[data-mr]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-mr') || 0);
            const r = ranks[idx];
            if (!r) return;
            ranksGrid.querySelectorAll('.m-rank-btn').forEach((b) => b.classList.toggle('active', b === btn));
            rankInfo.innerHTML = `<strong>${esc(r.level)}. ${esc(r.name)} / ${esc(r.female)}</strong> — ${esc(r.stepPts)}<br>${esc(r.desc)}`;
          });
        });
      }
    }

    const prevBtn = document.getElementById('mSheetPrevPillar');
    const nextBtn = document.getElementById('mSheetNextPillar');
    if (prevBtn) {
      prevBtn.textContent = `→ ${pillars[prevIdx].tabLabel}`;
      prevBtn.onclick = () => openPillarSheet(prevIdx, activeSheetSubTab);
    }
    if (nextBtn) {
      nextBtn.textContent = `${pillars[nextIdx].tabLabel} ←`;
      nextBtn.onclick = () => openPillarSheet(nextIdx, activeSheetSubTab);
    }
  }

  function openPillarSheet(idx, subTab = 'screens') {
    activePillarIdx = idx;
    activeSheetSubTab = subTab;
    const sheet = document.getElementById('mPillarSheet');
    if (!sheet) return;
    renderPillarSheetContent();
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    const sb = document.getElementById('mSheetBody');
    if (sb) sb.scrollTop = 0;
  }

  function closePillarSheet() {
    const sheet = document.getElementById('mPillarSheet');
    if (!sheet) return;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
  }

  // ── عارض التكبير الكامل ──
  function openZoomModal(src, title, caption) {
    const modal = document.getElementById('mZoomModal');
    const img = document.getElementById('mZoomImg');
    const titleEl = document.getElementById('mZoomTitle');
    const capEl = document.getElementById('mZoomCaption');
    if (!modal || !img || !src) return;
    img.src = src;
    img.alt = title || '';
    if (titleEl) titleEl.textContent = title || '';
    if (capEl) capEl.textContent = caption || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeZoomModal() {
    const modal = document.getElementById('mZoomModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ── بحث سريع فوري ──
  function renderQuickSearch(query) {
    const out = document.getElementById('mSearchResults');
    if (!out || !enc()) return;
    const q = String(query || '').trim().toLowerCase();
    const hits = [];
    enc().getLocalizedPillars().forEach((p, pIdx) => {
      if (!q || p.tabLabel.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) {
        hits.push({ type: 'pillar', pIdx, title: p.title, desc: p.tabLabel });
      }
      (p.features || []).forEach((f) => {
        if (q && (f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q))) {
          hits.push({ type: 'feature', pIdx, title: f.title, desc: `${p.tabLabel} • ${f.desc.slice(0, 72)}...` });
        }
      });
    });
    document.querySelectorAll('#mFaqList .faq-item').forEach((item, fIdx) => {
      const sum = item.querySelector('summary')?.textContent || '';
      const ans = item.querySelector('.faq-answer')?.textContent || '';
      if (q && (sum.toLowerCase().includes(q) || ans.toLowerCase().includes(q))) {
        hits.push({ type: 'faq', fIdx, title: sum, desc: t('main.search_faq_badge', 'الأسئلة الشائعة') });
      }
    });

    if (!hits.length) {
      out.innerHTML = `<p style="text-align:center;font-size:0.8rem;color:var(--text-secondary);padding:16px;">${esc(t('mobile.faq_empty', 'لا توجد نتائج مطابقة.'))}</p>`;
      return;
    }

    out.innerHTML = hits
      .slice(0, 14)
      .map(
        (h, i) => `
        <button type="button" class="m-search-item" data-hit="${i}">
          <strong>${esc(h.title)}</strong>
          <span>${esc(h.desc)}</span>
        </button>
      `
      )
      .join('');

    out.querySelectorAll('[data-hit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = hits[Number(btn.getAttribute('data-hit') || 0)];
        document.getElementById('mSearchSheet')?.classList.remove('open');
        if (!h) return;
        if (h.type === 'faq') {
          switchTab('faq');
          const el = document.querySelectorAll('#mFaqList .faq-item')[h.fIdx];
          if (el) el.open = true;
        } else {
          switchTab('features');
          openPillarSheet(h.pIdx, h.type === 'feature' ? 'details' : 'screens');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncHeroThemePhone();
    renderPillarsGrid();

    // التنقل السفلي
    document.querySelectorAll('.m-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab-target')));
    });

    document.querySelectorAll('[data-go-tab]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        switchTab(el.getAttribute('data-go-tab'));
      });
    });

    // Hash routing
    const initHash = (location.hash || '').replace('#', '').toLowerCase();
    if (VALID_TABS.includes(initHash)) switchTab(initHash, false);

    // Theme preview phone sync
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => setTimeout(syncHeroThemePhone, 0));
    });

    // Verses dots sync
    const vTrack = document.getElementById('mVersesTrack');
    const vDots = Array.from(document.querySelectorAll('#mVersesDots .m-dot'));
    if (vTrack && vDots.length) {
      vTrack.addEventListener(
        'scroll',
        () => {
          const r = vTrack.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          let best = 0;
          let dist = Infinity;
          vTrack.querySelectorAll('.m-verse-card').forEach((c, i) => {
            const cr = c.getBoundingClientRect();
            const d = Math.abs(cr.left + cr.width / 2 - cx);
            if (d < dist) {
              dist = d;
              best = i;
            }
          });
          vDots.forEach((d, i) => d.classList.toggle('active', i === best));
        },
        { passive: true }
      );
      vDots.forEach((d, i) => {
        d.addEventListener('click', () => {
          const c = vTrack.querySelectorAll('.m-verse-card')[i];
          if (c) c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });
      });
    }

    // Pillar sheet controls
    document.getElementById('mSheetCloseBtn')?.addEventListener('click', closePillarSheet);
    document.getElementById('mSheetTabScreens')?.addEventListener('click', () => {
      activeSheetSubTab = 'screens';
      renderPillarSheetContent();
    });
    document.getElementById('mSheetTabDetails')?.addEventListener('click', () => {
      activeSheetSubTab = 'details';
      renderPillarSheetContent();
    });

    // Lightbox controls
    document.getElementById('mZoomCloseBtn')?.addEventListener('click', closeZoomModal);
    document.getElementById('mZoomModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'mZoomModal') closeZoomModal();
    });

    // Quick search controls
    const searchSheet = document.getElementById('mSearchSheet');
    const searchInput = document.getElementById('mSearchInput');
    document.getElementById('mOpenSearchBtn')?.addEventListener('click', () => {
      searchSheet?.classList.add('open');
      renderQuickSearch('');
      setTimeout(() => searchInput?.focus(), 80);
    });
    document.getElementById('mCloseSearchBtn')?.addEventListener('click', () => {
      searchSheet?.classList.remove('open');
    });
    searchSheet?.addEventListener('click', (e) => {
      if (e.target === searchSheet) searchSheet.classList.remove('open');
    });
    searchInput?.addEventListener('input', () => renderQuickSearch(searchInput.value));

    // FAQ live filter
    const faqFilter = document.getElementById('mFaqFilter');
    const faqEmpty = document.getElementById('mFaqEmpty');
    if (faqFilter) {
      faqFilter.addEventListener('input', () => {
        const q = faqFilter.value.trim().toLowerCase();
        let shown = 0;
        document.querySelectorAll('#mFaqList .faq-item').forEach((item) => {
          const match = !q || item.textContent.toLowerCase().includes(q);
          item.hidden = !match;
          if (match) shown++;
        });
        if (faqEmpty) faqEmpty.hidden = shown > 0;
      });
    }

    // Share & copy link
    const OFFICIAL_URL = 'https://amralimokhtar-creator.github.io/muhasabati/';
    document.getElementById('mShareNativeBtn')?.addEventListener('click', async () => {
      const shareText = t('main.share_msg', 'تطبيق مُحَاسَبَتِي — رفيق المسلم اليومي الشامل (مجاني ١٠٠٪ بدون إعلانات ويعمل أوفلاين): {url}', { url: OFFICIAL_URL });
      if (navigator.share) {
        try {
          await navigator.share({ title: t('main.share_title', 'مُحَاسَبَتِي — رفيق المسلم اليومي'), text: shareText, url: OFFICIAL_URL });
        } catch (_) {}
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText).catch(() => {});
      }
    });
    document.getElementById('mCopyLinkBtn')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(OFFICIAL_URL);
        const old = btn.textContent;
        btn.textContent = t('mobile.copied', 'تم النسخ ✓');
        setTimeout(() => (btn.textContent = old), 1800);
      } catch (_) {}
    });

    // Manual switch to Desktop version
    document.querySelectorAll('[data-switch-view="desktop"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        try {
          localStorage.setItem('muhasabati_view_mode', 'desktop');
        } catch (_) {}
        const lang = document.documentElement.lang === 'en' ? '&lang=en' : '';
        window.location.href = `index.html?view=desktop${lang}`;
      });
    });

    // إخفاء الشريط السفلي تلقائياً عند الكتابة (حتى لا يزاحم لوحة مفاتيح الهاتف)
    document.addEventListener('focusin', (e) => {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
        document.body.classList.add('m-kb-open');
      }
    });
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        const a = document.activeElement;
        if (!a || !/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) {
          document.body.classList.remove('m-kb-open');
        }
      }, 120);
    });

    // Language switch re-render
    window.addEventListener('muhasabati:langchange', () => {
      renderPillarsGrid();
      if (document.getElementById('mPillarSheet')?.classList.contains('open')) {
        renderPillarSheetContent();
      }
    });

    // Service Worker
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  });
})();
