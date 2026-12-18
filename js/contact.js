/**
 * مركز التواصل المباشر ونظام التذاكر والردود داخل الموقع الرسمي لمُحَاسَبَتِي
 * - يعمل 100% داخل الموقع عبر Google Apps Script Web App دون كشف بريد المطوّر.
 * - يتحقق تلقائياً من الردود الجديدة فور فتح الموقع وفي الخلفية ويُظهر تنبيهاً فورياً + إشعار متصفح.
 * - يتيح للمستخدم أرشفة التذاكر القديمة أو استعادتها أو حذفها من جهازه.
 */
(function () {
  const SUPPORT_API_URL = 'https://script.google.com/macros/s/AKfycbzLacmn5AefvNbrEVZvaL5YGFZBsp4PSHImoUf0wZl-TMYFkXkRUToIwTIIIE5Ujw9oEA/exec';
  const STORAGE_KEY = 'muhasabati_web_tickets_v1';
  const REPO_RELEASES_URL = 'https://github.com/amralimokhtar-creator/Muhasabati-Releases/releases';
  const OFFICIAL_SITE_URL = 'https://amralimokhtar-creator.github.io/muhasabati/';

  let activeSubFilter = 'active'; // 'active' | 'archived'
  let autoPollTimer = null;

  function isApiConfigured() {
    return typeof SUPPORT_API_URL === 'string' && SUPPORT_API_URL.startsWith('https://script.google.com/');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return 'الآن';
    try {
      return new Date(iso).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    } catch (_) {
      return String(iso).slice(0, 16);
    }
  }

  function toArabicDigits(val) {
    return String(val).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  }

  function loadStoredTickets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveStoredTickets(tickets) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets.slice(0, 40)));
    } catch (_) {}
  }

  function upsertStoredTicket(ticket) {
    const list = loadStoredTickets();
    const id = String(ticket.ticket_id || '').toUpperCase();
    if (!id) return list;
    const idx = list.findIndex((t) => String(t.ticket_id || '').toUpperCase() === id);
    const prev = idx >= 0 ? list[idx] : {};
    const hasReplyNow = Boolean(ticket.admin_reply) && (ticket.status === 'replied' || ticket.status === 'archived');
    const prevReply = String(prev.admin_reply || '');
    const replyChanged = hasReplyNow && ticket.admin_reply !== prevReply;

    const merged = {
      ...prev,
      ...ticket,
      archived: Boolean(prev.archived),
      seenReply: replyChanged ? false : Boolean(prev.seenReply),
      notifiedWeb: replyChanged ? false : Boolean(prev.notifiedWeb)
    };
    if (idx >= 0) list[idx] = merged;
    else list.unshift(merged);
    saveStoredTickets(list);
    return list;
  }

  function setTicketArchived(ticketId, archived) {
    const id = String(ticketId || '').toUpperCase();
    const list = loadStoredTickets().map((t) =>
      String(t.ticket_id || '').toUpperCase() === id ? { ...t, archived: Boolean(archived) } : t
    );
    saveStoredTickets(list);
    return list;
  }

  function deleteLocalTicket(ticketId) {
    const id = String(ticketId || '').toUpperCase();
    const list = loadStoredTickets().filter((t) => String(t.ticket_id || '').toUpperCase() !== id);
    saveStoredTickets(list);
    return list;
  }

  function markAllWebRepliesSeen() {
    const list = loadStoredTickets().map((t) =>
      t.admin_reply ? { ...t, seenReply: true, notifiedWeb: true } : t
    );
    saveStoredTickets(list);
    removeFloatingReplyBanner();
  }

  function generateLocalTicketId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'MH-';
    for (let i = 0; i < 6; i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }

  function showStatus(boxId, type, htmlContent) {
    const box = document.getElementById(boxId);
    if (!box) return;
    box.className = `form-status-box form-status-${type}`;
    box.innerHTML = htmlContent;
    box.style.display = 'block';
  }

  function removeFloatingReplyBanner() {
    const existing = document.getElementById('webReplyAlertBanner');
    if (existing) existing.remove();
  }

  function showFloatingReplyBanner(unseenTickets) {
    if (!unseenTickets.length) {
      removeFloatingReplyBanner();
      return;
    }
    const latest = unseenTickets[0];
    let banner = document.getElementById('webReplyAlertBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'webReplyAlertBanner';
      banner.className = 'web-reply-toast';
      document.body.appendChild(banner);
    }

    const countText =
      unseenTickets.length > 1
        ? `وصلت ${toArabicDigits(unseenTickets.length)} ردود جديدة من مطوّر مُحَاسَبَتِي`
        : `ردّ مطوّر مُحَاسَبَتِي على رسالتك (${escapeHtml(latest.ticket_id)})`;

    banner.innerHTML = `
      <div class="web-reply-toast-body">
        <strong>🔔 ${countText}</strong>
        <p>${escapeHtml(String(latest.admin_reply || '').slice(0, 110))}${String(latest.admin_reply || '').length > 110 ? '...' : ''}</p>
      </div>
      <div class="web-reply-toast-actions">
        <button type="button" class="btn btn-primary btn-sm" id="toastOpenRepliesBtn">عرض الرد</button>
        <button type="button" class="web-reply-toast-close" id="toastDismissBtn" aria-label="إغلاق">✕</button>
      </div>
    `;

    const openBtn = document.getElementById('toastOpenRepliesBtn');
    const closeBtn = document.getElementById('toastDismissBtn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        markAllWebRepliesSeen();
        switchSupportTab('track');
        renderTicketsList();
        const contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => removeFloatingReplyBanner());
    }
  }

  function fireBrowserNotificationsIfAllowed(tickets) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const list = loadStoredTickets();
    let changed = false;
    tickets.forEach((t) => {
      if (t.admin_reply && !t.notifiedWeb) {
        try {
          const notif = new Notification(`ردّ مطوّر مُحَاسَبَتِي (${t.ticket_id})`, {
            body: String(t.admin_reply).slice(0, 140),
            icon: 'assets/logo.png'
          });
          notif.onclick = () => {
            window.focus();
            switchSupportTab('track');
            const sec = document.getElementById('contact');
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          };
        } catch (_) {}
        const idx = list.findIndex((x) => x.ticket_id === t.ticket_id);
        if (idx >= 0) {
          list[idx].notifiedWeb = true;
          changed = true;
        }
      }
    });
    if (changed) saveStoredTickets(list);
  }

  async function syncTicketsFromServer(idsToCheck, triggerAlerts = false) {
    if (!isApiConfigured() || !idsToCheck.length) return [];
    const uniqueIds = Array.from(new Set(idsToCheck.map((x) => String(x || '').trim().toUpperCase()).filter(Boolean)));
    if (!uniqueIds.length) return [];
    const url = `${SUPPORT_API_URL}?action=check&ids=${encodeURIComponent(uniqueIds.join(','))}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.tickets)) {
      throw new Error(data.error || 'تعذر التحقق من التذاكر');
    }
    data.tickets.forEach((srvTicket) => upsertStoredTicket(srvTicket));

    if (triggerAlerts) {
      const stored = loadStoredTickets();
      const unseen = stored.filter((t) => t.admin_reply && !t.seenReply && !t.archived);
      if (unseen.length) {
        showFloatingReplyBanner(unseen);
        fireBrowserNotificationsIfAllowed(unseen);
      }
    }
    return data.tickets;
  }

  function renderTicketsList() {
    const listEl = document.getElementById('webTicketsList');
    const countBadge = document.getElementById('webRepliesBadge');
    const activeCountEl = document.getElementById('webActiveTicketsCount');
    const archivedCountEl = document.getElementById('webArchivedTicketsCount');
    if (!listEl) return;

    const allTickets = loadStoredTickets();
    const activeTickets = allTickets.filter((t) => !t.archived);
    const archivedTickets = allTickets.filter((t) => t.archived);
    const unseenCount = activeTickets.filter((t) => t.admin_reply && !t.seenReply).length;
    const totalRepliedActive = activeTickets.filter((t) => t.admin_reply).length;

    if (countBadge) {
      const badgeVal = unseenCount > 0 ? unseenCount : totalRepliedActive;
      countBadge.textContent = toArabicDigits(badgeVal);
      countBadge.style.display = badgeVal > 0 ? 'inline-flex' : 'none';
    }
    if (activeCountEl) activeCountEl.textContent = toArabicDigits(activeTickets.length);
    if (archivedCountEl) archivedCountEl.textContent = toArabicDigits(archivedTickets.length);

    const visibleTickets = activeSubFilter === 'archived' ? archivedTickets : activeTickets;

    if (!visibleTickets.length) {
      listEl.innerHTML =
        activeSubFilter === 'archived'
          ? '<div class="ticket-empty-state">لا توجد رسائل في الأرشيف حالياً.</div>'
          : `<div class="ticket-empty-state">لا توجد رسائل حالية هنا؛ يمكنك إرسال رسالة جديدة أو استيراد تذكرة سابقة برقمها بالأعلى (مثل <code>MH-XXXXXX</code>).</div>`;
      return;
    }

    listEl.innerHTML = visibleTickets
      .map((t) => {
        const isReplied = Boolean(t.admin_reply) && (t.status === 'replied' || t.status === 'archived');
        return `
          <article class="ticket-item">
            <div class="ticket-head">
              <div class="ticket-id-wrap">
                <code class="ticket-code">${escapeHtml(t.ticket_id)}</code>
                <span class="ticket-status-badge ${isReplied ? 'status-replied' : 'status-open'}">
                  ${isReplied ? 'تم الرد من المطوّر ✓' : 'قيد المراجعة'}
                </span>
                ${t.archived ? '<span class="ticket-source-pill">مؤرشفة</span>' : ''}
              </div>
              <span class="ticket-date">${escapeHtml(formatDate(t.created_at))}</span>
            </div>

            <div class="ticket-meta-row">
              <strong>${escapeHtml(t.name)}</strong>
              <span>• ${escapeHtml(t.category || 'استفسار عام')}</span>
              ${t.app_version ? `<span>• الإصدار: ${escapeHtml(t.app_version)}</span>` : ''}
            </div>

            <p class="ticket-message-text">${escapeHtml(t.message)}</p>

            ${
              isReplied
                ? `
              <div class="ticket-reply-box">
                <div class="ticket-reply-head">
                  <strong>ردّ مطوّر مُحَاسَبَتِي</strong>
                  <span>${escapeHtml(formatDate(t.replied_at))}</span>
                </div>
                <p>${escapeHtml(t.admin_reply)}</p>
              </div>
            `
                : `
              <div class="ticket-waiting-note">
                سيظهر رد المطوّر هنا ويصلك تنبيه فوري عند فتح الموقع أو التطبيق.
              </div>
            `
            }

            <div class="ticket-actions-bar">
              <button type="button" class="btn btn-outline btn-sm web-archive-btn" data-ticket-id="${escapeHtml(t.ticket_id)}" data-next-archived="${!t.archived}">
                ${t.archived ? 'استعادة من الأرشيف' : 'أرشفة'}
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm web-delete-btn" data-ticket-id="${escapeHtml(t.ticket_id)}">
                حذف
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    listEl.querySelectorAll('.web-archive-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-ticket-id');
        const nextArchived = btn.getAttribute('data-next-archived') === 'true';
        setTicketArchived(tid, nextArchived);
        renderTicketsList();
      });
    });

    listEl.querySelectorAll('.web-delete-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-ticket-id');
        if (!window.confirm(`هل تريد حذف الرسالة ${tid} من هذا المتصفح؟`)) return;
        deleteLocalTicket(tid);
        renderTicketsList();
      });
    });
  }

  function switchSupportTab(tabName) {
    const newPanel = document.getElementById('supportTabNew');
    const trackPanel = document.getElementById('supportTabTrack');
    const btns = document.querySelectorAll('.support-tab-btn');

    btns.forEach((b) => {
      const active = b.getAttribute('data-support-tab') === tabName;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    if (newPanel) newPanel.style.display = tabName === 'new' ? 'block' : 'none';
    if (trackPanel) trackPanel.style.display = tabName === 'track' ? 'block' : 'none';

    if (tabName === 'track') {
      markAllWebRepliesSeen();
      renderTicketsList();
      const storedIds = loadStoredTickets().filter((t) => !t.local_only).map((t) => t.ticket_id);
      if (storedIds.length && isApiConfigured()) {
        syncTicketsFromServer(storedIds, false)
          .then(() => {
            markAllWebRepliesSeen();
            renderTicketsList();
          })
          .catch(() => {});
      }
    }
  }

  function mountContactSection() {
    const container = document.getElementById('contactContainer');
    if (!container) return;

    container.className = 'contact-grid';
    container.innerHTML = `
      <div class="contact-form-card">
        <div class="support-tabs" role="tablist" aria-label="مركز التواصل والتذاكر">
          <button type="button" class="support-tab-btn active" role="tab" aria-selected="true" data-support-tab="new">
            ✉ إرسال رسالة جديدة
          </button>
          <button type="button" class="support-tab-btn" role="tab" aria-selected="false" data-support-tab="track">
            💬 متابعة ردود المطوّر
            <span class="tab-reply-count" id="webRepliesBadge" style="display:none;">٠</span>
          </button>
        </div>

        <div id="supportTabNew" role="tabpanel">
          <div class="contact-card-head">
            <h3>أرسل رسالتك مباشرة من داخل الموقع</h3>
            <p>تصل رسالتك للمطوّر فوراً برقم متابعة خاص بك، ويظهر الرد هنا مع تنبيه فوري بمجرد ردّ المطوّر دون الحاجة لمغادرة الموقع.</p>
          </div>

          <form id="muhasabatiContactForm" class="contact-form" novalidate>
            <input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">

            <div class="form-row-2">
              <div class="form-field">
                <label for="contactName">الاسم *</label>
                <input type="text" id="contactName" name="name" placeholder="مثال: أحمد محمد" required autocomplete="name">
              </div>

              <div class="form-field">
                <label for="contactType">نوع الرسالة *</label>
                <select id="contactType" name="category">
                  <option value="اقتراح ميزة جديدة">✨ اقتراح ميزة جديدة</option>
                  <option value="الإبلاغ عن مشكلة تقنية">🐞 الإبلاغ عن مشكلة تقنية</option>
                  <option value="استفسار عام">💬 استفسار عام</option>
                  <option value="تقييم وكلمة تشجيع">🌟 تقييم وكلمة تشجيع</option>
                </select>
              </div>
            </div>

            <div class="form-field">
              <div class="contact-method-header">
                <label for="contactChannelInput" id="contactChannelLabel">البريد الإلكتروني للرد *</label>
                <div class="contact-method-toggle" role="group" aria-label="اختر وسيلة التواصل للرد">
                  <button type="button" class="contact-method-btn active" data-contact-method="email">✉ البريد الإلكتروني</button>
                  <button type="button" class="contact-method-btn" data-contact-method="phone">📱 رقم الهاتف</button>
                </div>
              </div>
              <input type="email" id="contactChannelInput" name="contact_value" placeholder="name@example.com" dir="ltr" autocomplete="email" required>
            </div>

            <div class="form-field">
              <label for="contactVersion">إصدار التطبيق (اختياري)</label>
              <input type="text" id="contactVersion" name="app_version" placeholder="مثال: Muhasabati-v1.4.4" dir="ltr" value="Muhasabati-v1.4.4">
            </div>

            <div class="form-field">
              <label for="contactMessage">تفاصيل الرسالة *</label>
              <textarea id="contactMessage" name="message" rows="5" placeholder="اكتب اقتراحك أو تفاصيل المشكلة بوضوح..." required></textarea>
            </div>

            <div id="contactFormStatus" class="form-status-box" role="status" aria-live="polite" style="display:none;"></div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-lg" id="contactSubmitBtn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                <span>إرسال الرسالة الآن</span>
              </button>
              <span class="form-privacy-note">🔒 يتم الإرسال والتواصل بالكامل داخل الموقع بدون بريد خارجي.</span>
            </div>
          </form>
        </div>

        <div id="supportTabTrack" role="tabpanel" style="display:none;">
          <div class="contact-card-head">
            <h3>تذاكرك ومتابعة ردود المطوّر</h3>
            <p>تُحدَّث الردود تلقائياً فور فتح الموقع؛ كما يمكنك البحث برقم تذكرة من هاتفك أو أرشفة وحذف الرسائل القديمة.</p>
          </div>

          <form id="ticketLookupForm" class="ticket-lookup-row">
            <input type="text" id="ticketLookupInput" placeholder="أدخل رقم التذكرة مثال: MH-8K2P9Q" dir="ltr" required>
            <button type="submit" class="btn btn-primary btn-sm" id="ticketLookupBtn">بحث وإضافة</button>
          </form>

          <div class="ticket-subtabs" role="tablist" aria-label="تصفية رسائلي">
            <button type="button" class="ticket-subtab active" data-sub-filter="active">
              الرسائل الحالية (<span id="webActiveTicketsCount">٠</span>)
            </button>
            <button type="button" class="ticket-subtab" data-sub-filter="archived">
              الأرشيف (<span id="webArchivedTicketsCount">٠</span>)
            </button>
          </div>

          <div id="ticketTrackStatus" class="form-status-box" style="display:none; margin-bottom:14px;"></div>
          <div id="webTicketsList" class="ticket-list"></div>
        </div>
      </div>

      <aside class="contact-side-col">
        <div class="contact-channel-card">
          <div class="channel-icon" aria-hidden="true">💬</div>
          <div class="channel-body">
            <h4>نظام متابعة مباشر ثنائي الاتجاه</h4>
            <p>كل رسالة تمنحك رقم متابعة خاصاً <code>MH-XXXXXX</code>، ويصلك إشعار فوري فور ردّ المطوّر عند فتح الموقع أو داخل تطبيق الأندرويد.</p>
            <div class="channel-actions">
              <button type="button" class="btn btn-outline btn-sm" data-open-support-tab="track">افتح متابعة الردود</button>
            </div>
          </div>
        </div>

        <div class="contact-channel-card">
          <div class="channel-icon" aria-hidden="true">⚙</div>
          <div class="channel-body">
            <h4>مستودع الإصدارات الرسمية</h4>
            <p>تابع جميع إصدارات التطبيق وتحديثاته وتفاصيل كل نسخة مباشرة عبر مستودع الإصدارات الرسمي.</p>
            <div class="channel-actions">
              <a href="${REPO_RELEASES_URL}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">عرض الإصدارات</a>
            </div>
          </div>
        </div>

        <div class="contact-channel-card contact-dua-card">
          <h4>صدقة جارية ودعوة بظهر الغيب</h4>
          <p>تطبيق «مُحَاسَبَتِي» عمل خيري مجاني بالكامل؛ مشاركتك للتطبيق مع أهلك وأصدقائك ومقترحاتك البنّاءة تساهم في وصوله لكل مسلم ومسلمة.</p>
          <button type="button" class="btn btn-primary btn-sm" id="shareWebsiteBtn">مشاركة رابط الموقع الرسمي</button>
        </div>
      </aside>
    `;

    container.querySelectorAll('[data-support-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchSupportTab(btn.getAttribute('data-support-tab') || 'new');
      });
    });

    container.querySelectorAll('[data-sub-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubFilter = btn.getAttribute('data-sub-filter') || 'active';
        container.querySelectorAll('[data-sub-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTicketsList();
      });
    });

    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-open-support-tab]');
      if (opener) {
        switchSupportTab(opener.getAttribute('data-open-support-tab') || 'track');
      }
      const suggestBtn = e.target.closest('#roadmapSuggestBtn');
      if (suggestBtn) {
        switchSupportTab('new');
        const selectEl = document.getElementById('contactType');
        if (selectEl) selectEl.value = 'اقتراح ميزة جديدة';
      }
    });

    const verInput = document.getElementById('contactVersion');
    if (verInput) {
      verInput.addEventListener('input', () => {
        verInput.dataset.userEdited = '1';
      });
    }

    const shareBtn = document.getElementById('shareWebsiteBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareText = 'جرّب تطبيق «مُحَاسَبَتِي» — تطبيق إسلامي شامل ومجاني ١٠٠٪ بدون إعلانات ويعمل أوفلاين بالكامل:';
        if (navigator.share) {
          try {
            await navigator.share({ title: 'تطبيق مُحَاسَبَتِي', text: shareText, url: OFFICIAL_SITE_URL });
            return;
          } catch (_) {}
        }
        try {
          await navigator.clipboard.writeText(`${shareText}\n${OFFICIAL_SITE_URL}`);
          const orig = shareBtn.textContent;
          shareBtn.textContent = 'تم نسخ رابط الموقع ✓';
          setTimeout(() => {
            shareBtn.textContent = orig;
          }, 2200);
        } catch (_) {}
      });
    }

    let selectedContactMethod = 'email';
    const methodLabel = document.getElementById('contactChannelLabel');
    const methodInput = document.getElementById('contactChannelInput');
    container.querySelectorAll('[data-contact-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedContactMethod = btn.getAttribute('data-contact-method') || 'email';
        container.querySelectorAll('[data-contact-method]').forEach((b) => b.classList.toggle('active', b === btn));
        if (methodLabel && methodInput) {
          if (selectedContactMethod === 'phone') {
            methodLabel.textContent = 'رقم الهاتف / واتساب للرد *';
            methodInput.type = 'tel';
            methodInput.placeholder = '+2010XXXXXXXX';
            methodInput.autocomplete = 'tel';
          } else {
            methodLabel.textContent = 'البريد الإلكتروني للرد *';
            methodInput.type = 'email';
            methodInput.placeholder = 'name@example.com';
            methodInput.autocomplete = 'email';
          }
          methodInput.value = '';
          methodInput.focus();
        }
      });
    });

    const form = document.getElementById('muhasabatiContactForm');
    const submitBtn = document.getElementById('contactSubmitBtn');
    if (form) {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const botCheck = form.querySelector('input[name="botcheck"]')?.checked;
        if (botCheck) return;

        const name = (document.getElementById('contactName')?.value || '').trim();
        const category = document.getElementById('contactType')?.value || 'استفسار عام';
        const channelVal = (methodInput?.value || '').trim();
        const contactEmail = selectedContactMethod === 'email' ? channelVal : '';
        const contactPhone = selectedContactMethod === 'phone' ? channelVal : '';
        const appVersion = (document.getElementById('contactVersion')?.value || '').trim();
        const message = (document.getElementById('contactMessage')?.value || '').trim();

        if (!name || !message || !channelVal) {
          showStatus(
            'contactFormStatus',
            'error',
            selectedContactMethod === 'phone'
              ? 'يرجى كتابة الاسم ورقم الهاتف وتفاصيل الرسالة قبل الإرسال.'
              : 'يرجى كتابة الاسم والبريد الإلكتروني وتفاصيل الرسالة قبل الإرسال.'
          );
          return;
        }
        if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
          showStatus('contactFormStatus', 'error', 'يرجى إدخال بريد إلكتروني صحيح.');
          return;
        }
        if (contactPhone && contactPhone.replace(/[^0-9]/g, '').length < 7) {
          showStatus('contactFormStatus', 'error', 'يرجى إدخال رقم هاتف صحيح (لا يقل عن ٧ أرقام).');
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.querySelector('span').textContent = 'جارٍ الإرسال...';
        }

        try {
          const res = await fetch(SUPPORT_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'submit',
              source: 'website',
              name,
              category,
              contact_email: contactEmail,
              contact_phone: contactPhone,
              app_version: appVersion || 'غير محدد',
              device_info: navigator.userAgent.slice(0, 120),
              message
            })
          });
          const result = await res.json();
          if (!result.ok || !result.ticket_id) {
            throw new Error(result.error || 'تعذر الإرسال');
          }

          upsertStoredTicket({
            ticket_id: result.ticket_id,
            created_at: result.created_at || new Date().toISOString(),
            source: 'website',
            name,
            category,
            app_version: appVersion,
            message,
            status: 'open',
            admin_reply: '',
            replied_at: ''
          });
          renderTicketsList();

          const canNotifyPrompt = 'Notification' in window && Notification.permission === 'default';
          const notifyBtnHtml = canNotifyPrompt
            ? `<div style="margin-top:10px;"><button type="button" class="btn btn-outline btn-sm" id="enableWebNotifBtn">🔔 تفعيل إشعار المتصفح الفوري عند الرد</button></div>`
            : '';

          showStatus(
            'contactFormStatus',
            'success',
            `تم إرسال رسالتك بنجاح إلى مطوّر مُحَاسَبَتِي! رقم متابعة التذكرة: <code class="inline-ticket-code">${escapeHtml(result.ticket_id)}</code> — ستتلقى إشعاراً تلقائياً فور الرد.${notifyBtnHtml}`
          );

          const notifBtn = document.getElementById('enableWebNotifBtn');
          if (notifBtn) {
            notifBtn.addEventListener('click', async () => {
              try {
                const perm = await Notification.requestPermission();
                notifBtn.textContent = perm === 'granted' ? '✓ تم تفعيل إشعارات المتصفح' : 'لم يُمنح إذن الإشعارات';
                notifBtn.disabled = true;
              } catch (_) {}
            });
          }

          form.reset();
          if (verInput && appVersion) verInput.value = appVersion;
        } catch (_) {
          showStatus(
            'contactFormStatus',
            'error',
            'تعذر الاتصال بخادم التذاكر مؤقتاً؛ يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.'
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.querySelector('span').textContent = 'إرسال الرسالة الآن';
          }
        }
      });
    }

    const lookupForm = document.getElementById('ticketLookupForm');
    if (lookupForm) {
      lookupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawCode = (document.getElementById('ticketLookupInput')?.value || '').trim().toUpperCase();
        if (!rawCode) return;
        try {
          const found = await syncTicketsFromServer([rawCode], false);
          renderTicketsList();
          if (found.length) {
            showStatus('ticketTrackStatus', 'success', `تم العثور على التذكرة <strong>${escapeHtml(rawCode)}</strong> وتحديث حالتها.`);
          } else {
            showStatus('ticketTrackStatus', 'error', `لم يُعثر على تذكرة بالرقم ${escapeHtml(rawCode)}.`);
          }
        } catch (_) {
          showStatus('ticketTrackStatus', 'error', 'تعذر التحقق من التذكرة حالياً.');
        }
      });
    }

    renderTicketsList();

    // فحص تلقائي فوري عند فتح الموقع + استطلاع دوري كل 30 ثانية بدون تدخل المستخدم
    const runAutoSync = () => {
      const ids = loadStoredTickets().filter((t) => !t.local_only).map((t) => t.ticket_id);
      if (!ids.length || !isApiConfigured()) return;
      syncTicketsFromServer(ids, true)
        .then(() => renderTicketsList())
        .catch(() => {});
    };

    const existingUnseen = loadStoredTickets().filter((t) => t.admin_reply && !t.seenReply && !t.archived);
    if (existingUnseen.length) {
      showFloatingReplyBanner(existingUnseen);
    }
    runAutoSync();

    if (autoPollTimer) clearInterval(autoPollTimer);
    autoPollTimer = setInterval(() => {
      if (!document.hidden) runAutoSync();
    }, 30000);
  }

  document.addEventListener('DOMContentLoaded', mountContactSection);
})();
