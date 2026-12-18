/**
 * Muhasabati Official Website — Lazy-loaded English Dictionary (i18n-en.js)
 * Only fetched when English is active or selected by the visitor (0 KB overhead for Arabic visitors).
 * Quranic verses and Umar ibn al-Khattab's narration retain their original Arabic script;
 * English Saheeh International meanings appear underneath in English mode.
 */
window.MUHASABATI_EN = {
  meta: {
    index: {
      title: 'Muhasabati — The Muslim’s Daily Companion | Official Website',
      description: 'Muhasabati: A comprehensive Islamic app for daily self-accountability (Muhasabah) across 6 time periods, the complete Quran with multiple recitations and tafsirs, daily Awrad, Sahih al-Bukhari & Muslim, the Seerah, Adhkar & Hisn al-Muslim, Tasbeeh, prayer times & Qibla, challenges & spiritual ranks, and Zakat. 100% free, ad-free, and offline-ready.'
    },
    privacy: {
      title: 'Privacy Policy — Muhasabati App',
      description: 'Official privacy policy for Muhasabati: your data stays 100% local on your device, with zero ads or tracking, optional Google Drive backup, and a secure support ticket system.'
    },
    admin: {
      title: 'Developer Ticket Portal — Muhasabati',
      description: 'Private developer portal for viewing and replying to Muhasabati support tickets.'
    }
  },

  dom: {
    // ── Header & Brand ──
    'brand.aria': 'Muhasabati — Home',
    'brand.tagline': 'The Muslim’s Daily Companion',
    'brand.admin_tagline': 'Private Developer Portal',
    'nav.aria': 'Main navigation',
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.releases': 'Releases',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.search_title': 'Quick search across features and FAQ (Ctrl+K)',
    'nav.search_aria': 'Quick search',
    'nav.theme_group_aria': 'Choose website theme',
    'nav.theme_eye': 'Eye Comfort theme',
    'nav.theme_light': 'Daylight Light theme',
    'nav.theme_dark': 'Midnight Navy theme',
    'nav.theme_amoled': 'Pure AMOLED theme',
    'nav.download_cta': 'Free Download',
    'nav.menu_aria': 'Open menu',
    'nav.back_home': '← Back to Home',
    'nav.back_site': 'Back to Website',

    // ── Hero Section ──
    'hero.pill': '100% Free • Ad-Free • Works Completely Offline',
    'hero.subtitle': 'The Muslim’s Daily Companion',
    'hero.athar_author': '— Umar ibn al-Khattab (may Allah be pleased with him)',
    'hero.desc': 'An all-in-one Islamic app bringing together daily self-accountability (Muhasabah) across 6 time periods, the Noble Quran with multiple scripts, recitations, and tafsirs, daily Awrad, Sahih al-Bukhari & Muslim, the Prophetic Seerah, Adhkar & Hisn al-Muslim, Tasbeeh, prayer times & Qibla, challenges & spiritual ranks, and Zakat — in a calm, ultra-smooth, privacy-first experience.',
    'hero.cta_download': 'Download Latest Free Release (Muhasabati-v1.4.4)',
    'hero.cta_explore': 'Explore All Features',
    'hero.meta_android': 'Android 7.0 or later',
    'hero.meta_version': 'Current version: Muhasabati-v1.4.4 • 55.4 MB',
    'hero.meta_local': '100% local data',
    'hero.downloads_count': '210',
    'hero.downloads_label': 'Total Official Downloads',
    'hero.qr_aria': 'QR code to download Muhasabati',
    'hero.qr_title': 'Browsing on desktop?',
    'hero.qr_sub': 'Scan to download on your phone',
    'hero.phone_aria': 'Real screenshot from the Muhasabati app',
    'hero.awaiting_badge': '📸 Real App Screenshot',
    'hero.awaiting_title': 'Muhasabati Home Screen',
    'hero.awaiting_desc': 'The real screenshot matching the app appears here once placed in the screenshots folder.',
    'hero.theme_bar_aria': 'Preview the four app themes on the phone',
    'hero.theme_preview_label': 'Theme preview:',
    'hero.theme_active_light': 'Daylight Light',
    'hero.theme_pill_eye': 'Eye Comfort',
    'hero.theme_pill_light': 'Light',
    'hero.theme_pill_dark': 'Midnight Navy',
    'hero.theme_pill_amoled': 'AMOLED',

    // ── Scripture Motivation Section ──
    'verses.aria': 'Quranic verses inspiring self-accountability',
    'verses.eyebrow': '✦ The Spiritual Inspiration Behind Muhasabati ✦',
    'verses.heading': 'Verses That Awaken the Heart to Self-Accountability',
    'verses.subheading': 'Three noble verses that capture the app’s mission — guiding you to make each day a blessed record of prayer, Quran, and spiritual growth before the Day of Reckoning.',
    'verses.v1_surah': 'Surah Al-Isra • Ayah 14',
    'verses.v1_tag': 'In Muhasabati: Your Daily Record',
    'verses.v1_desc': 'Track your obligatory prayers, Sunnah prayers, and daily Wird across 6 daily periods — so you can review your day’s record before it ends.',
    'verses.v2_surah': 'Surah Al-Hashr • Ayah 18',
    'verses.v2_tag': 'In Muhasabati: Analytics & Quran',
    'verses.v2_desc': 'Reflect on what you have put forth for tomorrow through daily, weekly, monthly, and yearly worship indicators alongside a complete Mushaf for reading and reflection.',
    'verses.v3_surah': 'Surah An-Nazi’at • Ayat 40–41',
    'verses.v3_tag': 'In Muhasabati: Ranks & Challenges',
    'verses.v3_desc': 'Strive against your lower desires with consistency in prayer and faith challenges, and rise day by day through the ladder of spiritual ranks (Maqamat).',

    // ── Stats Strip ──
    'stats.aria': 'App highlights by the numbers',
    'stats.s1_num': '14,736',
    'stats.s1_label': 'Offline hadiths from the two Sahihs',
    'stats.s2_num': '3',
    'stats.s2_label': 'Mushafs (Madinah • Shamarli • Warsh)',
    'stats.s3_num': '21',
    'stats.s3_label': 'Prayer types with step-by-step guides',
    'stats.s4_num': '10',
    'stats.s4_label': 'Spiritual ranks & motivation ladder',
    'stats.s5_num': '4',
    'stats.s5_label': 'Refined, eye-friendly visual themes',
    'stats.s6_num': '0',
    'stats.s6_label': 'Ads or privacy trackers',

    // ── Highlights / Pillars ──
    'highlights.kicker': 'Why Muhasabati?',
    'highlights.title': 'One serene faith space replacing dozens of apps',
    'highlights.subtitle': 'Designed to be your calm, organized companion from Fajr to night prayer — rooted in authentic Islamic design with ultra-smooth offline performance.',
    'highlights.c1_title': 'Daily Muhasabah & Accurate Indicators',
    'highlights.c1_desc': 'Structured tracking across 6 daily periods, 6 prayer statuses, a gradual habit-building path, and daily, weekly, monthly, and yearly analytics.',
    'highlights.c1_t1': '6 daily periods',
    'highlights.c1_t2': 'Gradual growth',
    'highlights.c1_t3': 'Valid excuse (Rukhsah)',
    'highlights.c2_title': 'Complete Mushaf & Daily Awrad',
    'highlights.c2_desc': 'Madinah, Shamarli, and Warsh Mushafs featuring Tajweed, Mutashabihat, thematic coloring, Arabic grammar (I’rab), the Ten Qira’at, a tafsir library, and sequential tafsir Khatmah.',
    'highlights.c2_t1': 'Hafs, Warsh & Shamarli',
    'highlights.c2_t2': 'Tafsir library',
    'highlights.c2_t3': 'Tafsir Khatmah',
    'highlights.c3_title': 'Prayer, Hadith, Adhkar, Zakat & Widgets',
    'highlights.c3_desc': 'Sahih al-Bukhari & Muslim and the Seerah, complete Hisn al-Muslim, Focus-mode Tasbeeh, Qibla & missed prayers (Qadaa), challenges & ranks, secret charity, and 4 smart home-screen widgets.',
    'highlights.c3_t1': 'Two Sahihs & Seerah',
    'highlights.c3_t2': '4 smart widgets',
    'highlights.c3_t3': 'Drive backup',

    // ── Features Section ──
    'features.kicker': 'Complete Encyclopedia • 12 Pillars',
    'features.title': 'Explore every feature in Muhasabati in detail',
    'features.subtitle': 'Browse every section of the app with interactive real-device screenshot carousels and full-resolution preview zoom.',
    'features.loading': 'Loading complete features encyclopedia...',

    // ── Releases Section ──
    'releases.kicker': 'Auto-Synced Live from GitHub',
    'releases.title': 'Releases & Changelog',
    'releases.subtitle': 'Updates automatically whenever a new version is published to the releases repository, showing live download counts and full release notes.',
    'releases.loading_title': 'Fetching the latest release and download count from GitHub...',
    'releases.loading_desc': 'Connecting directly to the Muhasabati-Releases repository.',

    // ── FAQ Section ──
    'faq.kicker': 'Clear & Helpful Answers',
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Everything you need to know about installation, updates, privacy, prayer-time accuracy, and backups.',
    'faq.q1': 'Is Muhasabati completely free? Are there any ads or subscriptions?',
    'faq.a1': 'Yes. Muhasabati is 100% free across all sections and features now and in the future, with zero ads, paid subscriptions, or behavioral tracking. We ask Allah to make it a sincere benefit for every Muslim.',
    'faq.q2': 'Does the app work offline? Which features require internet?',
    'faq.a2': 'Muhasabati works completely offline — daily Muhasabah, the Hafs Mushaf, full Sahih al-Bukhari and Sahih Muslim, the Seerah, Adhkar & Hisn al-Muslim, Tasbeeh, prayer times, Qibla, Awrad, challenges, and Zakat. Internet is only optional to download extra audio recitations, additional tafsir books, Warsh/Shamarli Mushafs, or Google Drive cloud backups.',
    'faq.q3': 'Will I lose my prayers, records, or Khatmahs when installing an update?',
    'faq.a3': 'Not at all. Every official release is signed with the same digital key. Installing a new APK over your existing version updates smoothly while keeping all your records, rank, badges, Khatmahs, and Awrad intact.',
    'faq.q4': 'How does the app ensure accurate prayer times in my city?',
    'faq.a4': 'The app supports precise GPS detection or manual city selection from an offline database, automatically matching your country’s recognized calculation method (Egyptian General Authority, Umm al-Qura, Muslim World League, and more), Asr juristic school (Standard or Hanafi), high-latitude adjustments, safety minute offsets, and Hijri date adjustment.',
    'faq.q5': 'How does the “Valid Excuse (Rukhsah)” feature work for Muslim sisters?',
    'faq.a5': 'When choosing “Sister (Muslimah)” during initial setup, the “Valid Excuse (Rukhsah)” toggle appears in Settings. Enabling it automatically pauses prayer and fasting tasks while fully preserving your active streak, spiritual rank points, and challenges without any penalty.',
    'faq.q6': 'How do I transfer my data to a new phone?',
    'faq.a6': 'Go to Settings → Backup & Sync. You can export a local backup file on your device or sync directly to your personal Google Drive account, then restore it on your new phone with one tap.',
    'faq.q7': 'Why does Android show an “unknown source” warning when installing?',
    'faq.a7': 'That is a standard Android security notice for any APK installed directly outside Google Play. As long as you download from this official website or the official GitHub repository, the file is completely safe and digitally signed.',
    'faq.q8': 'How do I add the Clock, Prayer, Ayah, and Hadith home-screen widgets?',
    'faq.a8': 'Long-press an empty area on your home screen → choose Widgets → search for “Muhasabati” and drag the widget you want (Clock, Five Prayers, Ayah & Reflection, or Daily Hadith). You can customize transparency and theme from the widget’s settings icon.',

    // ── Share Section ──
    'share.aria': 'Share the app as ongoing charity',
    'share.eyebrow': '✦ Whoever guides to good receives a reward like its doer ✦',
    'share.title': 'Share Muhasabati as Sadaqah Jariyah',
    'share.desc': 'Sharing the app link with family, friends, or community groups may help someone stay consistent with their prayers and daily Wird — and earn you reward, God willing.',
    'share.preview': '“Muhasabati — The complete Muslim’s daily companion (daily self-accountability, full Quran with multiple scripts & tafsirs, offline Bukhari & Muslim, Awrad, Adhkar, Tasbeeh, prayer times, and secret charity) • 100% free & ad-free”',
    'share.dock_label': 'Share directly via',
    'share.wa_title': 'Share on WhatsApp',
    'share.tg_title': 'Share on Telegram',
    'share.x_title': 'Share on X',
    'share.native_title': 'Share via device apps',
    'share.copy_btn': 'Copy Invite Message & Link',

    // ── Contact Section ──
    'contact.kicker': 'We’re always listening',
    'contact.title': 'Contact the Developer',
    'contact.subtitle': 'Share suggestions, feature ideas, or report any issue to receive a direct response inside the website or app.',
    'contact.loading': 'Loading direct contact form...',

    // ── Footer ──
    'footer.desc': 'A completely free, ad-free Islamic app that works offline with total privacy. We ask Allah to make it an ongoing charity and benefit for every Muslim.',
    'footer.col1_title': 'Sections',
    'footer.col1_home': 'Home',
    'footer.col1_highlights': 'Core Pillars',
    'footer.col1_features': 'All Features',
    'footer.col1_releases': 'Releases & Download',
    'footer.col2_title': 'Help & Trust',
    'footer.col2_privacy': 'Privacy Policy',
    'footer.col2_github': 'GitHub Releases',
    'footer.col2_report': 'Report an Issue',
    'footer.col3_title': 'Developer Contact',
    'footer.col3_ticket': 'Send a Message / Ticket',
    'footer.col3_track': 'Track Developer Replies',
    'footer.col3_repo': 'Releases Repository',
    'footer.copyright_html': '© <span id="footerYear">2026</span> Muhasabati App — All rights reserved.',
    'footer.made_with': 'Crafted with care to serve every Muslim daily • Ad-free forever',
    'footer.back_home_link': 'Return to Main Website',

    // ── Floating / Modals ──
    'top.aria': 'Back to top',
    'search.aria': 'Quick search',
    'search.placeholder': 'Search features or FAQs: Warsh, Rukhsah, Bukhari, Qadaa, Zakat...',
    'search.close_aria': 'Close search',
    'search.chip_warsh': 'Warsh & Shamarli',
    'search.chip_warsh_term': 'Warsh',
    'search.chip_rukhsa': 'Valid Excuse',
    'search.chip_rukhsa_term': 'Rukhsah',
    'search.chip_tafsir': 'Tafsir Library',
    'search.chip_tafsir_term': 'Tafsir',
    'search.chip_bukhari': 'Bukhari & Muslim',
    'search.chip_bukhari_term': 'Bukhari',
    'search.chip_qadaa': 'Missed Prayers',
    'search.chip_qadaa_term': 'Qadaa',
    'search.chip_zakat': 'Secret Charity & Zakat',
    'search.chip_zakat_term': 'Zakat',
    'lightbox.aria': 'Screenshot preview',
    'lightbox.close_aria': 'Close preview',
    'lightbox.prev_aria': 'Previous screenshot',
    'lightbox.next_aria': 'Next screenshot',

    // ── Privacy Policy Page ──
    'privacy.kicker': 'Privacy is a trust before it is technology',
    'privacy.title': 'Privacy Policy — Muhasabati App',
    'privacy.updated': 'Last updated: December 2026 • Applies to Muhasabati for Android (v1.4.4 and later) and the official website.',
    'privacy.s1_h': '1. Core Principle: Your data belongs solely to you and stays on your device',
    'privacy.s1_p': '<strong>Muhasabati</strong> is built as a sincere, completely free Islamic app with zero ads, zero tracking tools, and zero data selling. All your spiritual records — including prayers, 6-period daily Muhasabah, gradual worship progression, Valid Excuse (Rukhsah), secret charity & Zakat, Awrad & Khatmahs, Quranic reflections, Tasbeeh, challenges, and ranks — are stored <strong>locally on your device only</strong> and are never sent to any external server.',
    'privacy.s2_h': '2. Permissions the app requests and why',
    'privacy.s2_l1': '<strong>Location (Optional):</strong> Used exclusively on-device to compute accurate prayer times and Qibla direction for your city. You can always pick your city manually offline without granting GPS permission.',
    'privacy.s2_l2': '<strong>Notifications & Exact Alarms:</strong> Used to deliver Adhan, Iqamah, Adhkar, daily Wird, and Muhasabah reminders according to your own settings — and to notify you when the developer replies to a support ticket you submitted.',
    'privacy.s2_l3': '<strong>Internet (Only when needed):</strong> The app works completely offline and only uses internet when you choose to download audio recitations, extra tafsir books, or app updates, use Google Drive backup, enable optional “Companions of Paradise” sync, or send a support ticket.',
    'privacy.s3_h': '3. “Companions of Paradise” (Optional Cloud Companionship)',
    'privacy.s3_p': '“Companions of Paradise” is completely optional. When you link with a companion using a private pairing code, cloud sharing is strictly limited to the five daily prayer statuses, the companionship garden progress, and private supplication/reminder requests between you and your companion — never your Muhasabah notes, Awrad, charity, or other app sections.',
    'privacy.s4_h': '4. Google Drive Cloud Backup',
    'privacy.s4_p': 'If you voluntarily enable cloud backup in Settings, the app uploads your backup directly to <strong>your personal Google Drive account only</strong>. The developer has zero access to your account or backup files, and you may disable sync or delete the backup at any time.',
    'privacy.s5_h': '5. Developer Support & Ticket System',
    'privacy.s5_p': 'When contacting us from inside the app or through the website’s contact form, a ticket with a tracking ID (such as <code>MH-XXXXXX</code>) is created so you can receive replies and alerts securely without exposing unnecessary personal data. On the website, one contact method (phone number or email) is requested solely so we can follow up if the ticket cannot be reached, and you may archive or delete past messages anytime.',
    'privacy.s6_h': '6. No Ads & No Behavioral Tracking',
    'privacy.s6_p': 'Neither the app nor the website contains any ad SDKs or behavioral tracking, never collects advertising IDs, and never shares personal or religious data with third parties. The Charity & Zakat section also hides monetary amounts by default to protect your privacy.',
    'privacy.s7_h': '7. Updates & Data Preservation',
    'privacy.s7_p': 'When installing any new release from the official website, <strong>GitHub Releases</strong>, or the in-app updater, the app updates safely over your existing installation while keeping your entire database, history, and settings completely intact.',
    'privacy.s8_h': '8. Inquiries & Deletion Requests',
    'privacy.s8_p': 'For any question about privacy or security, or to request deletion of a message you sent, contact us directly via the in-app ticket system (About → Contact Developer) or through the <a href="index.html#contact" style="color: var(--primary); font-weight: 700;">official website contact page</a>.',

    // ── Admin Portal Page ──
    'admin.auth_title': 'User Ticket Reply Portal',
    'admin.auth_desc': 'Enter your Apps Script secret password (<code>ADMIN_SECRET</code>) to view and reply to all website and Android app tickets directly.',
    'admin.secret_label': 'Secret Password *',
    'admin.secret_placeholder': 'Enter ADMIN_SECRET...',
    'admin.login_btn': 'Sign In & Load Tickets',
    'admin.filter_aria': 'Filter tickets',
    'admin.filter_open_html': 'Pending (<span id="countOpen">0</span>)',
    'admin.filter_replied_html': 'Replied (<span id="countReplied">0</span>)',
    'admin.filter_archived_html': 'Archived (<span id="countArchived">0</span>)',
    'admin.filter_all_html': 'All (<span id="countAll">0</span>)',
    'admin.refresh_btn': 'Refresh List',
    'admin.logout_btn': 'Sign Out'
  },

  ranks: [
    { name: 'Al-Mujahid', female: 'Al-Mujahidah', stepPts: '100 pts per stage', desc: 'The beginning of resolve — striving to stay consistent in the five daily prayers and your daily Wird.' },
    { name: 'Al-Abid', female: 'Al-Abidah', stepPts: '150 pts per stage', desc: 'Maintaining steady devotion and turning daily worship into a lasting way of life.' },
    { name: 'Al-Qanit', female: 'Al-Qanitah', stepPts: '200 pts per stage', desc: 'Standing devotedly before Allah in obligatory prayers, Sunnah prayers, and night prayer.' },
    { name: 'Adh-Dhakir', female: 'Adh-Dhakirah', stepPts: '300 pts per stage', desc: 'Keeping the tongue moist with remembrance of Allah morning, evening, after prayer, and in Tasbeeh.' },
    { name: 'Al-Khashi’', female: 'Al-Khashi’ah', stepPts: '400 pts per stage', desc: 'Presence of heart and tranquility in prayer, alongside deep reflection upon the Quran.' },
    { name: 'As-Sadiq', female: 'As-Sadiqah', stepPts: '500 pts per stage', desc: 'Sincere intention, integrity in solitude, and honoring commitments in challenges and Awrad.' },
    { name: 'Al-Mukhlis', female: 'Al-Mukhlisah', stepPts: '700 pts per stage', desc: 'Purifying deeds solely for Allah in private and public, especially secret charity and hidden good works.' },
    { name: 'Al-Muttaqi', female: 'Al-Muttaqiyah', stepPts: '1,000 pts per stage', desc: 'Awakened conscience and mindfulness of Allah across all six daily periods over months.' },
    { name: 'Al-Muhsin', female: 'Al-Muhsinah', stepPts: '1,500 pts per stage', desc: 'The rank of Ihsan: worshipping Allah as though you see Him while hastening to good deeds.' },
    { name: 'Al-Muqarrab', female: 'Al-Muqarrabah', stepPts: 'Highest rank on the ladder', desc: 'The summit of the spiritual ladder — firm steadfastness, lasting consistency, and motivating companions in goodness.' }
  ],

  pillars: {
    dashboard: {
      tabLabel: 'Home & Clock',
      badge: 'Pillar 1 of 12',
      title: 'Home Screen & Smart Astronomical Clock',
      subtitle: 'Your daily gateway of faith: next prayer countdown, midnight & last third of the night, Ramadan crescent/lantern, Daily Compass, and Daily Qabas on one calm screen.',
      features: [
        { title: 'Astronomical Clock & Live Progress Ring', desc: 'A precise radial clock displaying the Hijri date, current time, next prayer, and remaining countdown — with automatic alerts for prohibited prayer times and approaching Adhan.' },
        { title: 'Ramadan Crescent, Mamluk Lantern & Eid Medal', desc: 'A Ramadan countdown that transforms throughout the blessed month into a Mamluk lantern glowing warmly after Maghrib and settling calmly by day, then into an Eid medal in Shawwal with Iftar/Suhoor counters.' },
        { title: 'Midnight, Qibla & Last Third Strip', desc: 'Accurate astronomical calculation of Islamic midnight and the last third of the night for Qiyam, with a direct Kaaba shortcut to the Qibla compass.' },
        { title: 'Prayer Times & Daily Compass', desc: 'The five daily prayers and sunrise with automatic Jumu’ah highlighting. Tap any prayer to log it in Muhasabah, followed by the 4-card Daily Compass for Quran, Awrad, Muhasabah, and Challenges.' },
        { title: 'Daily Qabas (Refreshed at Midnight)', desc: 'A curated card pairing a daily Quranic verse in Uthmani script with reflection and a prophetic hadith highlighting the Prophet’s ﷺ words in a distinct color — with copy, share, and quick-open actions.' },
        { title: 'Compact Rank Emblem & Onboarding Tour', desc: 'A circular top emblem showing your current rank and progress toward the next, plus an interactive rank modal and gentle first-time guided tour.' }
      ],
      shots: {
        '01-dashboard-top': { title: 'Home Screen & Astronomical Clock', caption: 'Radial clock, Ramadan crescent, midnight/Qibla/last-third strip, quick shortcuts, and prayer times.' },
        '02-dashboard-hub': { title: 'Daily Compass & Rank Card', caption: 'Four Daily Compass cards tracking Quran, Awrad, Muhasabah, and Challenges alongside your spiritual rank card.' },
        '02b-dashboard-qabas': { title: 'Daily Qabas Card (Ayah & Reflection)', caption: 'Progress toward your next rank and the Daily Qabas card featuring the Ayah, reflection, and hadith of the day.' },
        '02c-rank-modal': { title: 'Spiritual Rank Modal & Ladder', caption: 'Top 3 actions to reach your next rank with previous and upcoming ranks on the spiritual ladder.' },
        '02d-calendar-hijri': { title: 'Hijri & Gregorian Calendar', caption: 'Dual calendar highlighting key Islamic occasions throughout the month.' }
      }
    },
    accountability: {
      tabLabel: 'Muhasabah & Stats',
      badge: 'Pillar 2 of 12',
      title: 'Daily Self-Accountability & Worship Analytics',
      subtitle: 'A structured, gradual self-accountability system across 6 daily periods from midnight to sleep, paired with accurate daily, weekly, monthly, and yearly indicators.',
      features: [
        { title: 'Structured Schedule Across 6 Daily Periods', desc: 'Smartly organizes obligatory prayers, Sunnah prayers, Duha, Ishraq, Qiyam, Witr, Adhkar, daily Quran Wird, and Surah Al-Mulk / Al-Kahf without clutter.' },
        { title: '6 Accurate Statuses for the Five Daily Prayers', desc: 'Log every obligatory prayer precisely: In Mosque • Congregation at Work • On Time • Late • Qadaa (Made Up) • Missed — with a quick five-prayer pulse bar at the top.' },
        { title: 'Gradual Worship Path & Full Mode', desc: 'Start gently with progressive levels (7 to 90 days) to build lasting habits with automatic upgrade prompts, or switch directly to Full Mode with all acts of worship.' },
        { title: 'Worship Indicators & Yearly Report', desc: 'Visual breakdowns of obligatory prayers (mosque, work congregation, on time, late, Qadaa), Sunnahs, Adhkar, and Quran across day, week, month, and year with an interactive calendar.' },
        { title: 'Valid Excuse (Rukhsah) & Personalization', desc: 'Thoughtful support for Muslim sisters: enabling “Valid Excuse (Rukhsah)” pauses prayer and fasting tasks automatically while preserving streaks, points, and active challenges.' },
        { title: 'Unlogged Prayers & Virtue of Each Deed', desc: 'Instant review of unlogged prayers to complete or make up, with a dedicated card highlighting the Quranic and prophetic virtues of every act of worship.' }
      ],
      shots: {
        '03-accountability-daily': { title: 'Daily Muhasabah & Five Prayers', caption: 'Hijri/Gregorian date strip, daily completion rate, progression level, five-prayer pulse bar, and daily periods.' },
        '04-accountability-analytics': { title: 'Worship Indicators & Prayer Quality', caption: 'Track consistency in obligatory prayers, congregation, Sunnahs, Adhkar, and Quran across day, week, month, and year.' },
        '04b-accountability-pulse': { title: 'Weekly Commitment Pulse Chart', caption: 'Line chart tracking daily consistency throughout the week to monitor stability and growth.' },
        '04c-tasbeeh-pulse': { title: 'Tasbeeh Pulse & Monthly Report', caption: 'Daily and monthly Tasbeeh activity graph, daily average, peak day, and full history log.' }
      }
    },
    quran: {
      tabLabel: 'Noble Quran',
      badge: 'Pillar 3 of 12',
      title: 'Complete Mushaf, Recitations & Tafsir Library',
      subtitle: 'A rich digital Mushaf crafted in Muhasabati’s identity — supporting 3 Mushafs/narrations, Hafs & Warsh audio, I’rab, the Ten Qira’at, and a full tafsir library.',
      features: [
        { title: '3 Authentic Mushafs (Hafs • Shamarli • Warsh)', desc: 'Madinah Mushaf (Hafs) bundled offline, the classic Shamarli print, and the Madinah Warsh ‘an Nafi’ Mushaf with its authentic script, Surah titles, and automatic Warsh reciter filtering.' },
        { title: '12 Surah Frames, Ayah Markers & Paper Themes', desc: 'Multiple classic Islamic designs for Surah headers, page frames, and Ayah markers with live preview and mix-and-match control, plus eye-friendly paper colors, card view, and auto-scroll.' },
        { title: 'Long-Press: Meaning, I’rab, Ten Qira’at & Occurrences', desc: 'Long-press any word or verse to inspect word meanings, simplified Arabic grammar (I’rab), documented Ten Qira’at variations, verse occurrences, Mutashabihat, highlights, copy, and personal reflections.' },
        { title: 'Downloadable & Reorderable Tafsir Library', desc: 'Rich library including Al-Mukhtasar, Al-Muyassar, Al-Siraj, Ibn Kathir, As-Sa’di, At-Tabari, Al-Qurtubi, Al-Baghawi, Ibn Ashur, Al-Wasit, Al-Jalalayn, Asbab al-Nuzul, and Ash-Sha’rawi.' },
        { title: 'Tajweed, Mutashabihat & Thematic Coloring', desc: 'Optional toggles to color-code Tajweed rules, highlight similar verses (Mutashabihat) across the Quran, and display thematic page topics clearly.' },
        { title: 'Offline Audio, Khatmahs, Bookmarks & Search', desc: 'Curated reciters for Hafs and Warsh with offline Surah downloads and repeat controls, multiple parallel Khatmahs, color-coded bookmarks, Surah/Juz index, and instant full-Quran search.' }
      ],
      shots: {
        '05-quran-mushaf': { title: 'Mushaf Page in Muhasabati Identity', caption: 'Crisp royal Uthmani script with golden Surah frame, Ayah markers, and matching page ornament.' },
        '06-quran-word-analysis': { title: 'Word Meaning, I’rab, Qira’at & Audio', caption: 'Long-press sheet to listen to a word or Ayah and view meaning, grammar (I’rab), Ten Qira’at, occurrences, and bookmarks.' },
        '06b-quran-tafsir': { title: 'Multi-Book Tafsir Library', caption: 'Browse verses alongside multiple reorderable tafsir books (Al-Muyassar, Ash-Sha’rawi, Al-Mukhtasar, and more).' },
        '07-quran-surah-info': { title: 'Surah Info & Themes Card', caption: 'Revelation type, verse/word/letter counts, reason for naming, main objective, and Surah themes.' },
        '07b-quran-khatmat': { title: 'Khatmah Manager & Wird Tracking', caption: 'Track multiple parallel Khatmahs (recitation Khatmah and tafsir Khatmah) with remaining pages and streak stats.' },
        '07c-quran-tajweed-topics': { title: 'Tajweed, Mutashabihat & Thematic View', caption: 'Optional Tajweed colors, similar verses explorer, and thematic interpretation of each page.' },
        '07d-quran-settings': { title: 'Mushaf Settings & Live Preview', caption: 'Pick narration, paper tone, page or reflection view, numeral style, and preview changes immediately.' },
        '07e-quran-frames': { title: 'Surah & Page Frames (12 Styles)', caption: 'Apply a unified set or mix Surah headers and page numbers independently from 12 Islamic designs.' },
        '07f-quran-ayah-styles': { title: 'Ayah Marker Styles (12 Designs)', caption: 'Heritage Ayah number badges designed to harmonize with your chosen Mushaf frame.' },
        '07g-quran-audio-downloads': { title: 'Offline Audio Recitation Manager', caption: 'Download the current page, a full Surah, or the entire Quran for offline listening with storage management.' }
      }
    },
    awrad: {
      tabLabel: 'Daily Awrad',
      badge: 'Pillar 4 of 12',
      title: 'Comprehensive Awrad & Sequential Tafsir Khatmah',
      subtitle: 'Build your personal daily litany (Quran, tafsir & reflection, hadith, dhikr, dua) and complete it smoothly in a guided step-by-step session.',
      features: [
        { title: 'Custom Wird Builder & Ready Templates', desc: 'Build your own Wird from scratch or start from ready-made templates, adjust each step and daily reminder time, and track completed steps clearly.' },
        { title: 'Smart Guided Wird Session', desc: 'One tap launches your Wird from the first incomplete step and flows smoothly through recitation, reflection, hadith, Tasbeeh (synced to your main Tasbeeh counter), and dua.' },
        { title: 'Quran Wird Linked to Your Mushaf Bookmark', desc: 'Set your goal by pages, quarters (Arba’), Hizbs, or Juzs to show today’s exact range and automatically advance your Khatmah bookmark upon completion.' },
        { title: 'Sequential or Daily Random Tafsir Khatmah', desc: 'Choose daily random verses or a complete sequential Tafsir Khatmah measured by verses, pages, quarters, or Juzs — complete with estimated finish date and reflection notes.' },
        { title: 'Recommended Daily & Weekly Surahs', desc: 'Organized list of recommended Surahs and verses (Al-Mulk, Al-Kahf, Ayat al-Kursi, Al-Mu’awwidhat, Al-Kafirun, last verses of Al-Baqarah) with direct reading and tracking.' },
        { title: 'Comprehensive Duas & Personal Dua Journal', desc: '6 categories of authentic prophetic and Quranic supplications with favorites, plus a private journal to write and organize your own personal duas.' }
      ],
      shots: {
        '08-awrad-today': { title: 'Comprehensive Awrad & Today’s Wird', caption: 'Overview card tracking steps, ready templates, active Wird summary, and Khatmah-linked Quran range.' },
        '09-awrad-session': { title: 'Guided Wird Session & Key Surahs', caption: 'Daily recitation tracking by quarters, pages, or Juzs with direct Mushaf jump and recommended Surahs.' },
        '09b-awrad-builder': { title: 'Custom Personal Wird Builder', caption: 'Name your Wird, pick its 5 components and daily Quran target, and auto-calculate estimated completion time.' }
      }
    },
    hadith: {
      tabLabel: 'Hadith & Seerah',
      badge: 'Pillar 5 of 12',
      title: 'Prophetic Hadith & Seerah Encyclopedia',
      subtitle: 'Complete offline Sahih al-Bukhari and Sahih Muslim (14,736 hadiths, zero extra downloads), alongside the 40 Nawawi, Jawami’ al-Kalim, and the Seerah journey.',
      features: [
        { title: 'Sahih al-Bukhari (7,277) & Sahih Muslim (7,459)', desc: 'Both collections are fully built into the app for instant offline opening — indexed by book and chapter with favorites, copy, and share.' },
        { title: 'Instant Search Across 14,736 Hadiths', desc: 'Blazing-fast search across both Sahihs together or individually using plain words (no diacritics needed) or exact hadith numbers.' },
        { title: 'Distinct Highlighting of the Prophet’s ﷺ Words', desc: 'Unique typography separates the speech of the Prophet ﷺ in Thuluth script and a distinct color from the narrator chain for clearer reflection.' },
        { title: '40 Nawawi, Jawami’ al-Kalim & Daily Hadith', desc: 'Daily refreshed hadith with explanation and takeaways, plus the full 40 Nawawi collection and selected treasures of prophetic wisdom and ethics.' },
        { title: 'Prophetic Seerah Journey (7 Eras, 32 Milestones)', desc: 'Interactive storytelling journey from the Prophet’s birth to the Farewell Pilgrimage, with reading progress tracking and a refreshing Seerah quiz.' }
      ],
      shots: {
        '10-hadith-hub': { title: 'Hadith & Seerah Encyclopedia', caption: 'Hadith of the day highlighting prophetic speech, Seerah card, Sahih al-Bukhari & Muslim, and 40 Nawawi.' },
        '11-hadith-search': { title: 'Instant Search in the Two Sahihs (14,736)', caption: 'Offline keyword or number search across Sahih al-Bukhari and Sahih Muslim with zero loading lag.' },
        '11b-seerah-journey': { title: 'Prophetic Seerah Journey (32 Milestones)', caption: 'Explore eras with lessons from every milestone, noble lineage, characteristics, and an interactive quiz.' }
      }
    },
    athkar: {
      tabLabel: 'Adhkar & Hisn',
      badge: 'Pillar 6 of 12',
      title: 'Daily Adhkar & Complete Hisn al-Muslim',
      subtitle: 'Organized remembrances that adapt automatically to the time of day, paired with a smooth tactile counter and the complete Fortress of the Muslim.',
      features: [
        { title: 'Smart “Dhikr for Right Now” Card', desc: 'Switches automatically according to the time of day (Morning, Evening, Sleep, or Waking Up) and resets cleanly at the start of every new day.' },
        { title: 'Daily & Situational Adhkar Cards', desc: 'Balanced cards for morning, evening, sleep, waking, and post-prayer Adhkar, plus a quick bar for specific situations (Ruqyah, distress, travel, entering the mosque, and more).' },
        { title: 'Complete Hisn al-Muslim with Instant Search', desc: 'Direct top access to all chapters of Hisn al-Muslim with a built-in search button to find any remembrance or supplication in seconds.' },
        { title: 'Interactive Counter & Smooth Navigation', desc: 'Track repetitions for every dhikr with subtle haptic feedback and automatic advance to the next item once completed.' }
      ],
      shots: {
        '12-athkar-hub': { title: 'Adhkar & Hisn al-Muslim Hub', caption: 'Opening Quranic verse, automatic time-aware dhikr card, structured Adhkar cards, and Hisn al-Muslim search.' }
      }
    },
    tasbeeh: {
      tabLabel: 'Tasbeeh',
      badge: 'Pillar 7 of 12',
      title: 'Digital Tasbeeh & Focus Mode (Khushu’)',
      subtitle: 'A serene design crafted for presence of heart — combining a rich classic counter with a distraction-free Focus Mode.',
      features: [
        { title: 'Two Modes: Classic & Focus (Khushu’)', desc: 'Toggle between the full stats/phrases layout or distraction-free Focus Mode that centers only the bead ring and target on screen.' },
        { title: 'Custom Dhikr, Targets & Haptics', desc: 'Authentic preset remembrances plus custom entries, flexible targets (33, 100, 1,000, or open), and gentle haptic feedback on each tap and goal completion.' },
        { title: 'Daily & Total Counter Synced with Awrad', desc: 'Every count completed in Tasbeeh or inside a guided Wird session automatically updates your daily total, lifetime total, and spiritual points.' }
      ],
      shots: {
        '14-tasbeeh': { title: 'Digital Tasbeeh (Ring & Beads)', caption: 'Calm interface with daily counter, virtue of each dhikr, font switcher, and distraction-free Focus Mode.' },
        '04c-tasbeeh-pulse': { title: 'Tasbeeh Pulse & Monthly Stats', caption: 'Visual monthly graph comparing against last month, daily average, and highest-activity day.' }
      }
    },
    prayer: {
      tabLabel: 'Prayer & Qibla',
      badge: 'Pillar 8 of 12',
      title: 'Prayer Times, Adhan & Qibla',
      subtitle: 'Everything related to Salah in one hub: high-precision astronomical times & Adhan, Qibla compass, Imsakiyah, and purification & prayer guides.',
      features: [
        { title: 'High-Precision Astronomical Times & Adhan', desc: 'GPS or offline city selection, major calculation authorities, Standard & Hanafi Asr schools, high-latitude handling, safety minute offsets, and Hijri adjustment.' },
        { title: 'Haramain Adhan Library & Per-Prayer Rules', desc: 'Authentic muezzins from Masjid al-Haram and Masjid an-Nabawi, dedicated Fajr Adhan separation, custom pre-Adhan/Iqamah alerts, and silent-mode override per prayer.' },
        { title: 'Purification & 21-Prayer Illustrated Guide', desc: 'Step-by-step guides for Wudu, Ghusl, Tayammum, prayer posture, and common mistakes — plus 21 prayer types (Fard, Sunnah, Duha, Ishraq, Qiyam, Witr, Istikhara, Eclipse, Janazah).' },
        { title: 'Qibla Compass, Imsakiyah & Travel Calculator', desc: 'Accurate compass locating the Kaaba direction, weekly/monthly Hijri & Gregorian timetables, and a smart travel calculator for combining and shortening prayers.' }
      ],
      shots: {
        '15-prayer-hub': { title: 'Prayer Hub & Learning Guides', caption: 'Compact clock, prayer timetable strip, purification & prayer lessons, and guide to 21 prayer types.' },
        '15b-prayer-tools': { title: 'Prayer Tools, Calendar & Imsakiyah', caption: 'Quick access to Adhan settings, post-prayer Adhkar, travel calculator, Istikhara, and Imsakiyah timetable.' },
        '16-qibla-compass': { title: 'Accurate Qibla Compass', caption: 'Find the Kaaba via compass, camera AR, shadow, sun, and moon with exact bearing angle and distance to Makkah.' }
      }
    },
    qadaa: {
      tabLabel: 'Missed Prayers (Qadaa)',
      badge: 'Pillar 9 of 12',
      title: 'Missed Prayers (Qadaa) Journey',
      subtitle: 'A structured 4-step guided wizard to calculate missed prayers accurately, choose your juristic methodology and daily pace, and track progress until your obligation is cleared.',
      features: [
        { title: '3 Accurate Ways to Calculate Missed Prayers', desc: 'By Dates (auto-calculates age of maturity at 15 up to your commitment date), Manual Entry, or automatically pulling unlogged prayers from your Muhasabah record.' },
        { title: 'Choose Your Juristic Methodology Clearly', desc: 'View estimated missed prayers and duration while choosing between the Majority of Scholars (the Four Imams: making up missed prayers until cleared) or the view of scholars such as Ibn Hazm and Ibn Taymiyyah (sincere repentance, strict observance of obligatory prayers, and abundant voluntary acts).' },
        { title: '4 Flexible Daily Plans with Completion Date', desc: 'Pick your pace: Moderate (day-for-day, 5 prayers/day), Double (10/day), Intensive (15/day), or Flexible with no fixed quota — with automatic Hijri and Gregorian completion dates.' },
        { title: 'One-Tap Logging & Motivational Milestones', desc: 'A live tracker showing remaining count, completion percentage, milestone markers (10%, 25%, 50%, 75%, 100%), +1 buttons per prayer, a Full Day (+5) button, and custom logging.' },
        { title: 'Undo Support & “Debt Cleared” Badge', desc: 'Full flexibility to adjust your plan or undo any mistaken entry, rewarded with the permanent “Debt Cleared” emblem in your Badge Vault upon completion.' }
      ],
      shots: {
        '16b-qadaa-calc': { title: 'Step 1: Accurate Qadaa Calculation', caption: 'Choose calculation by dates (auto maturity age 15), manual entry, or unlogged prayers from Muhasabah.' },
        '16c-qadaa-fiqh': { title: 'Step 2: Estimate & Juristic Methodology', caption: 'Estimated missed prayers and duration alongside a clear choice of juristic methodology.' },
        '16d-qadaa-plan': { title: 'Step 4: Daily Repayment Plan', caption: 'Moderate (5/day), Double (10/day), Intensive (15/day), or Flexible with expected Hijri and Gregorian completion dates.' },
        '16e-qadaa-tracker': { title: 'Active Qadaa Journey Tracker Card', caption: 'Remaining prayers, completion rate, progress milestones (10%–100%), and one-tap logging (+1, +5, or custom).' }
      }
    },
    challenges: {
      tabLabel: 'Challenges & Ranks',
      badge: 'Pillar 10 of 12',
      title: 'Faith Challenges, Rank Ladder & Companions',
      subtitle: 'An uplifting motivation system combining 10 spiritual ranks (Maqamat), customizable challenges with a Lifeline, a Badge Vault, and Companions of Paradise.',
      features: [
        { title: '10 Spiritual Ranks Ladder (Maqamat)', desc: 'Progress across 10 meaningful ranks (from Al-Mujahid to Al-Muqarrab) with tailored masculine/feminine titles, automatic points from every deed, and luxury emblems.' },
        { title: 'Ready Challenge Library & Custom Challenges', desc: 'Choose from curated challenges (Obligatory Prayers, Sunnahs, Adhkar & Quran, Self-Discipline) or create your own with custom duration, title, and reward badge.' },
        { title: 'Lifeline System & Permanent Badge Vault', desc: 'The “Lifeline” grants realistic grace during emergencies, while the Badge Vault safeguards permanent milestones (active & record streak, best month, Mosque Crown).' },
        { title: 'Companions of Paradise (Faith Companionship)', desc: 'Encourage a friend or family member in a noble race of ranks, view daily prayer progress together, and share private “Arrow of the Unseen” dua reminders.' }
      ],
      showRanksShowcase: true,
      shots: {
        '17-challenges-ranks': { title: 'Active Challenges & Rank Card', caption: 'Current spiritual rank and points, longest streak, Companions of Paradise card, and active challenge manager.' },
        '18-challenges-vault': { title: 'Permanent Badge Vault & Crown', caption: 'Your current rank as “Vault Crown”, active and best streaks, best month, and Mosque Crown badge.' },
        '18b-ranks-record': { title: 'Ranks Record & Highest Rank “Al-Muqarrab”', caption: 'Gallery showcasing all 10 spiritual rank emblems up to the summit: Al-Muqarrab.' }
      }
    },
    zakat: {
      tabLabel: 'Charity & Zakat',
      badge: 'Pillar 11 of 12',
      title: 'Secret Charity, Zakat Calculator & Hawl Tracker',
      subtitle: 'A private financial space that protects the modesty of your charity while simplifying cash/gold/Fitr Zakat calculations and lunar Hawl tracking.',
      features: [
        { title: 'Secret Charity with Masked Amounts by Default', desc: 'Opens with privacy masking enabled automatically (••••) so bystanders cannot see amounts, paired with a monthly charity goal and quick log button.' },
        { title: 'Comprehensive Zakat & Zakat al-Fitr Calculator', desc: 'Calculate Zakat on cash, gold, silver, stocks, and trade goods in your preferred currency with automatic Nisab check — plus a dedicated Zakat al-Fitr calculator.' },
        { title: 'Hijri Hawl Tracker & Auto Reminders', desc: 'Send calculator results directly to the Hawl tracker to monitor elapsed and remaining Hijri days and any remaining balance to give.' },
        { title: 'Zakat Jurisprudence & The Eight Categories', desc: 'Concise reference explaining eligibility conditions, Nisab thresholds, and the eight Quranic categories of Zakat recipients.' }
      ],
      shots: {
        '19-zakat-sadaqah': { title: 'Secret Charity & Amount Privacy', caption: 'Opens masked by default to preserve modesty while tracking monthly Hijri and Gregorian goals.' },
        '19b-zakat-rulings': { title: 'Zakat Rulings & Eight Categories', caption: 'Clear guide to Zakat conditions, Nisab, and the eight eligible recipient categories with a quick calculator button.' }
      }
    },
    widgets: {
      tabLabel: 'Widgets & Themes',
      badge: 'Pillar 12 of 12',
      title: 'Smart Widgets, Four Themes & Cloud Backup',
      subtitle: 'A flexible personal experience extending to your home screen, with full control over themes, navigation bar layout, and secure backups.',
      features: [
        { title: '4 Refined Home-Screen Widgets', desc: 'Astronomical Clock (2×2), Five Daily Prayers, Daily Ayah & Reflection in Uthmani script, and Daily Hadith — featuring clean glass design, resizing, scrolling, and custom settings.' },
        { title: 'Four Themes & Navigation Bar Customization', desc: 'Switch between Eye Comfort, Daylight Light, Midnight Navy, and Pure AMOLED, adjust font/numeral/diacritic preferences, and arrange the bottom bar in 2-page or pinned mode.' },
        { title: 'Local & Google Drive Cloud Backup', desc: 'Export a complete backup of your records, Khatmahs, and challenges locally or sync securely to your personal Google Drive for anytime restore.' },
        { title: 'Interactive Guided Tour — Free Forever', desc: 'Gentle contextual tips introduce each section on your first visit (replayable anytime from Settings), backed by our permanent pledge: 100% free and ad-free.' }
      ],
      shots: {
        '01-dashboard-top-eye-comfort': { title: 'Warm Eye Comfort Theme', caption: 'Cream paper backdrop that reduces eye strain and brings calm warmth throughout the day.' },
        '01-dashboard-top-light': { title: 'Daylight Light Theme', caption: 'Crisp, clean daylight brightness with comfortable contrast for outdoor reading.' },
        '01-dashboard-top-dark': { title: 'Midnight Navy Dark Theme', caption: 'Deep navy harmonized with golden accents for serene night reading without harsh glare.' },
        '01-dashboard-top-amoled': { title: 'Pure AMOLED Black Theme', caption: 'True pitch-black pixels saving OLED battery and offering ultra-calm night prayer focus.' }
      }
    }
  },

  ui: {
    // ── Themes ──
    'theme.eye-comfort': 'Eye Comfort',
    'theme.light': 'Daylight Light',
    'theme.dark': 'Midnight Navy',
    'theme.amoled': 'Pure AMOLED',

    // ── Features & Ranks ──
    'features.sidebar_title': 'App Sections',
    'features.sidebar_count': '{n} Pillars',
    'features.sidebar_aria': 'Muhasabati feature sections',
    'features.shot_count_aria': 'Number of screenshots',
    'features.shot_1': '1 screenshot',
    'features.shot_n': '{n} screenshots',
    'features.preview_title': '📱 Real App Preview ({label})',
    'features.preview_hint': 'Use arrows or click any screen to zoom',
    'features.prev_screen': 'Previous screen',
    'features.next_screen': 'Next screen',
    'features.dots_aria': 'Screenshot indicator',
    'features.zoom_label': '🔍 Zoom preview',
    'features.zoom_aria': 'Zoom screenshot: {title}',
    'features.placeholder_badge': '📸 Sample Data Screenshot',
    'features.lightbox_ready_badge': '📸 Ready to Add',
    'features.prev_pillar': '← Previous',
    'features.next_pillar': 'Next: {label} →',
    'features.prev_pillar_title': 'Previous pillar: {label}',
    'features.next_pillar_title': 'Next pillar: {label}',
    'features.subtabs_aria': 'Switch between screenshots and feature details',
    'features.tab_screens': '📱 App Screenshots',
    'features.tab_details': '✨ Feature Details',
    'features.ranks_title': 'The Ten Spiritual Ranks (Maqamat) in Muhasabati',
    'features.ranks_hint': 'Hover or click any emblem to inspect rank details',
    'features.rank_badge_alt': 'Rank emblem: {name}',
    'features.rank_inspector_title': 'Rank {level}: {name} / {female}',

    // ── Releases ──
    'releases.hero_cta': 'Download Latest Free Release ({tag})',
    'releases.hero_meta': 'Current version: {tag}{size}',
    'releases.available_now': 'Available now',
    'releases.live_connected': 'Auto-sync connected',
    'releases.size_mb': '{n} MB',
    'releases.recently': 'Recently',
    'releases.empty_title': 'No public releases published yet',
    'releases.empty_desc_html': 'Follow updates directly on <a href="https://github.com/{repo}/releases" target="_blank" rel="noopener" style="color: var(--primary); font-weight: 700;">GitHub Releases</a>.',
    'releases.sync_live': 'Connected live to GitHub Releases',
    'releases.sync_action': 'Auto-synced via GitHub Actions',
    'releases.sync_fallback': 'Local preview mode',
    'releases.latest_badge': '★ Latest Stable Release',
    'releases.total_downloads_label': 'Total App Downloads',
    'releases.version_fallback': 'Release {tag}',
    'releases.published_label': 'Published:',
    'releases.size_label': 'Size:',
    'releases.compat_label': 'Compatibility:',
    'releases.compat_val': 'Android 7.0+',
    'releases.release_dl_label': 'Downloads (this release):',
    'releases.trust_1': '🛡️ Digitally signed official APK',
    'releases.trust_2': '🔄 Updating preserves all records & Khatmahs',
    'releases.trust_3': '🔒 100% ad-free & tracker-free',
    'releases.whats_new': 'What’s new in this update:',
    'releases.changelog_empty': 'General performance and stability improvements in this release.',
    'releases.download_direct': 'Direct Download ({name})',
    'releases.view_github': 'View on GitHub',
    'releases.guide_title': 'Safe Install & Update Guide (Zero Data Loss)',
    'releases.guide_sub': 'Installing any new update over your current app automatically keeps your entire Muhasabah history, Khatmahs, Awrad, and spiritual rank.',
    'releases.guide_badge': '✓ Digitally signed & 100% safe',
    'releases.step1_title': 'Download the APK',
    'releases.step1_desc': 'Tap the direct download button above to get the latest official file from GitHub.',
    'releases.step2_title': 'Allow Installation',
    'releases.step2_desc': 'On first install, enable “Allow from this source” for your browser or file manager.',
    'releases.step3_title': 'Install or Update',
    'releases.step3_desc': 'Tap Install / Update. Any Android Play Protect notice is routine for direct APKs — tap Continue.',
    'releases.step4_title': 'Start or Continue',
    'releases.step4_desc': 'Open Muhasabati immediately; all data stays 100% local with optional Google Drive backup.',
    'releases.archive_title': 'Previous Releases Archive ({n})',
    'releases.archive_sub': 'All earlier versions and release notes remain available to browse and download.',
    'releases.downloads_inline': '{n} downloads',
    'releases.mini_dl': 'Download APK',
    'releases.dl_this_ver': 'Download ({tag})',
    'releases.show_all_older': 'Show all previous releases ({n})',
    'releases.show_fewer_older': 'Show latest 4 releases only',

    // ── Contact & Tickets ──
    'contact.tabs_aria': 'Support & Ticket Center',
    'contact.tab_new': '✉ Send New Message',
    'contact.tab_track': '💬 Track Developer Replies',
    'contact.card_new_title': 'Send a message directly inside the website',
    'contact.card_new_sub': 'Your message reaches the developer immediately with a private tracking ID, and replies appear right here with an instant alert — no external email needed.',
    'contact.name_label': 'Name *',
    'contact.name_placeholder': 'e.g., Ahmad Muhammad',
    'contact.type_label': 'Message Type *',
    'contact.cat_feature': '✨ Feature Suggestion',
    'contact.cat_bug': '🐞 Bug Report',
    'contact.cat_general': '💬 General Inquiry',
    'contact.cat_review': '🌟 Review & Feedback',
    'contact.method_group_aria': 'Choose reply contact method',
    'contact.method_email_btn': '✉ Email',
    'contact.method_phone_btn': '📱 Phone Number',
    'contact.channel_email_label': 'Email address for reply *',
    'contact.channel_phone_label': 'Phone / WhatsApp number for reply *',
    'contact.ver_label': 'App Version (optional)',
    'contact.ver_placeholder': 'e.g., Muhasabati-v1.4.4',
    'contact.msg_label': 'Message Details *',
    'contact.msg_placeholder': 'Describe your suggestion or issue clearly...',
    'contact.submit_btn': 'Send Message Now',
    'contact.sending': 'Sending...',
    'contact.privacy_note': '🔒 Sent and replied to entirely inside the site — no external email revealed.',
    'contact.track_title': 'Your Tickets & Developer Replies',
    'contact.track_sub': 'Replies refresh automatically when you open the site. You can also import a ticket ID from your phone, or archive and delete old messages.',
    'contact.lookup_placeholder': 'Enter ticket ID, e.g., MH-8K2P9Q',
    'contact.lookup_btn': 'Lookup & Add',
    'contact.subtabs_aria': 'Filter my tickets',
    'contact.subtab_active_html': 'Active Messages (<span id="webActiveTicketsCount">{n}</span>)',
    'contact.subtab_archived_html': 'Archived (<span id="webArchivedTicketsCount">{n}</span>)',
    'contact.side1_title': 'Direct Two-Way Tracking',
    'contact.side1_desc': 'Every message gives you a private tracking ID <code>MH-XXXXXX</code>, and you receive an instant alert as soon as the developer replies on the site or inside the Android app.',
    'contact.side1_btn': 'Open Reply Tracker',
    'contact.side2_title': 'Official Releases Repository',
    'contact.side2_desc': 'Follow all app versions, updates, and release details directly on the official GitHub repository.',
    'contact.side2_btn': 'View Releases',
    'contact.side3_title': 'Sadaqah Jariyah & Sincere Dua',
    'contact.side3_desc': 'Muhasabati is a completely free charity project. Sharing it with family and friends and sending thoughtful feedback helps it reach more Muslims.',
    'contact.side3_btn': 'Share Official Website Link',
    'contact.side3_copied': 'Website link copied ✓',
    'contact.empty_archived': 'No archived messages yet.',
    'contact.empty_active': 'No active messages here yet — send a new message or import a previous ticket ID above (e.g., <code>MH-XXXXXX</code>).',
    'contact.status_replied': 'Developer replied ✓',
    'contact.status_open': 'Under review',
    'contact.status_archived': 'Archived',
    'contact.ver_inline': 'Version: {ver}',
    'contact.reply_head': 'Muhasabati Developer Reply',
    'contact.waiting_note': 'The developer’s reply will appear here with an instant alert when you visit the website or app.',
    'contact.btn_archive': 'Archive',
    'contact.btn_restore': 'Restore',
    'contact.btn_delete': 'Delete',
    'contact.confirm_delete': 'Delete ticket {id} from this browser?',
    'contact.err_missing_phone': 'Please enter your name, phone number, and message before sending.',
    'contact.err_missing_email': 'Please enter your name, email address, and message before sending.',
    'contact.err_bad_email': 'Please enter a valid email address.',
    'contact.err_bad_phone': 'Please enter a valid phone number (at least 7 digits).',
    'contact.err_server': 'Unable to reach the ticket server right now. Please check your connection and try again.',
    'contact.err_lookup': 'Unable to look up that ticket right now.',
    'contact.lookup_found': 'Ticket <strong>{id}</strong> found and refreshed.',
    'contact.lookup_not_found': 'No ticket found with ID {id}.',
    'contact.success_sent': 'Your message has been sent to the Muhasabati developer! Tracking ID: <code class="inline-ticket-code">{id}</code> — you will be alerted as soon as a reply arrives.{extra}',
    'contact.notif_prompt': '🔔 Enable browser alerts for replies',
    'contact.notif_enabled': '✓ Browser alerts enabled',
    'contact.notif_denied': 'Notification permission not granted',
    'contact.banner_multi': '{n} new replies from the Muhasabati developer',
    'contact.banner_single': 'Muhasabati developer replied to ({id})',
    'contact.banner_open': 'View Reply',
    'contact.banner_close': 'Close',
    'contact.notif_title': 'Muhasabati Developer Reply ({id})',
    'contact.share_site_text': 'Check out Muhasabati — a complete, 100% free, ad-free, offline-ready Islamic daily companion:',

    // ── Main / Search / Share ──
    'main.android_hint': '📱 Browsing on Android — tap above to download and install directly',
    'main.search_faq_badge': 'FAQ',
    'main.search_empty': 'No matching results for “{q}” — try another word like: Warsh, Tafsir, Bukhari, or Zakat.',
    'main.share_msg': 'Muhasabati — The complete Muslim’s daily companion (6-period self-accountability, full Quran with multiple scripts & tafsirs, offline Bukhari & Muslim, Awrad, Adhkar, Tasbeeh, prayer times, and secret charity) • 100% free & ad-free: {url}',
    'main.share_title': 'Muhasabati — The Muslim’s Daily Companion',
    'main.share_copied': '✓ Invite message & link copied — thank you for sharing!',
    'main.share_copied_short': '✓ Invite message & link copied',

    // ── Admin Portal ──
    'admin.err_unconfigured': 'SUPPORT_API_URL is not configured in admin.html yet.',
    'admin.err_unauthorized': 'Incorrect secret password.',
    'admin.err_load': 'Unable to load tickets.',
    'admin.err_reply': 'Unable to save reply.',
    'admin.err_archive': 'Unable to update archive status.',
    'admin.err_delete': 'Unable to delete ticket.',
    'admin.err_action': 'Unable to complete action.',
    'admin.empty': 'No tickets in this filter right now.',
    'admin.src_android': 'Android App',
    'admin.src_web': 'Official Website',
    'admin.badge_archived': 'Archived',
    'admin.badge_replied': 'Replied ✓',
    'admin.badge_open': 'Pending',
    'admin.sender': 'From: {name}',
    'admin.version': 'Version: {ver}',
    'admin.device': 'Device: {dev}',
    'admin.mailto_btn': '✉ Reply via Email',
    'admin.wa_btn': '📱 Message on WhatsApp',
    'admin.mailto_subj': 'Reply to your Muhasabati message ({id})',
    'admin.wa_text': 'Assalamu Alaikum {name}, regarding your Muhasabati message ({id}):\n{reply}',
    'admin.prev_reply': 'Your previous reply',
    'admin.reply_placeholder': 'Write your reply here (or update your previous reply)...',
    'admin.btn_archive': 'Archive',
    'admin.btn_restore': 'Restore from Archive',
    'admin.btn_delete': 'Delete Permanently',
    'admin.btn_save': 'Save & Send Reply',
    'admin.btn_saving': 'Saving...',
    'admin.btn_verifying': 'Verifying...',
    'admin.msg_archived': 'Ticket {id} moved to archive.',
    'admin.msg_restored': 'Ticket {id} restored from archive.',
    'admin.msg_deleted': 'Ticket {id} permanently deleted.',
    'admin.msg_replied': 'Reply saved for {id}. The user will see it on the website and receive an alert in the app.',
    'admin.msg_refreshed': 'Ticket list refreshed.',
    'admin.confirm_delete': 'Permanently delete ticket {id} from the spreadsheet?'
  }
};
