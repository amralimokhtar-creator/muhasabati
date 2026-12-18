/**
 * موسوعة مميزات تطبيق محاسبتي الشاملة (١١ محوراً تغطي كل ميزة حرفياً)
 * + سُلّم المقامات العشرة بالشارات الحقيقية + معرض لقطات الشاشة والعارض المكبّر (Lightbox)
 */
(function () {
  const RANKS = [
    { name: 'الْمُجَاهِد', female: 'الْمُجَاهِدَة', img: 'assets/ranks/iron_rank.webp', level: '١', stepPts: '١٠٠ نقطة لكل مرحلة', desc: 'بداية العزيمة ومجاهدة النفس على الثبات في الصلوات الخمس والورد اليومي.' },
    { name: 'الْعَابِد', female: 'الْعَابِدَة', img: 'assets/ranks/bronze_rank.webp', level: '٢', stepPts: '١٥٠ نقطة لكل مرحلة', desc: 'المداومة على العبادة بانتظام وتحويل الطاعة اليومية إلى أسلوب حياة.' },
    { name: 'الْقَانِت', female: 'الْقَانِتَة', img: 'assets/ranks/silver_rank.webp', level: '٣', stepPts: '٢٠٠ نقطة لكل مرحلة', desc: 'طول الوقوف بين يدي الله في الفرائض والنوافل وقيام الليل.' },
    { name: 'الذَّاكِر', female: 'الذَّاكِرَة', img: 'assets/ranks/gold_rank.webp', level: '٤', stepPts: '٣٠٠ نقطة لكل مرحلة', desc: 'لسان رطب بذكر الله في الصباح والمساء وبعد كل صلاة وفي السبحة.' },
    { name: 'الْخَاشِع', female: 'الْخَاشِعَة', img: 'assets/ranks/platnium_rank.webp', level: '٥', stepPts: '٤٠٠ نقطة لكل مرحلة', desc: 'حضور القلب والسكينة في الصلاة وتدبّر آيات القرآن الكريم.' },
    { name: 'الصَّادِق', female: 'الصَّادِقَة', img: 'assets/ranks/emerald_rank.webp', level: '٦', stepPts: '٥٠٠ نقطة لكل مرحلة', desc: 'صدق النية ومجاهدة الخلوات وإتمام العهد في التحديات والأوراد.' },
    { name: 'الْمُخْلِص', female: 'الْمُخْلِصَة', img: 'assets/ranks/diamond_rank.webp', level: '٧', stepPts: '٧٠٠ نقطة لكل مرحلة', desc: 'تجريد العمل لله وحده في السر والعلن وفي الصدقات والطاعات الخفية.' },
    { name: 'الْمُتَّقِي', female: 'الْمُتَّقِيَة', img: 'assets/ranks/master_rank.webp', level: '٨', stepPts: '١,٠٠٠ نقطة لكل مرحلة', desc: 'يقظة الضمير ومراقبة الله في كل فترات اليوم الست على مدار الأشهر.' },
    { name: 'الْمُحْسِن', female: 'الْمُحْسِنَة', img: 'assets/ranks/grandmaster_rank.webp', level: '٩', stepPts: '١,٥٠٠ نقطة لكل مرحلة', desc: 'مرتبة الإحسان أن تعبد الله كأنك تراه مع المسارعة في الخيرات.' },
    { name: 'الْمُقَرَّب', female: 'الْمُقَرَّبَة', img: 'assets/ranks/challenger_rank.webp', level: '١٠', stepPts: 'أعلى مقام في السُلّم', desc: 'قمة السُلّم الإيماني؛ ثبات راسخ وتوفيق متواصل ومنافسة رفقاء الجنة على الطاعات.' }
  ];

  const PILLAR_ICONS = {
    dashboard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    accountability: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    quran: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    awrad: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.7 5.8 21 7 14 2 9.3 9 8.5 12 2"/></svg>',
    hadith: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    athkar: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    tasbeeh: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="4" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
    prayer: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    challenges: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.5 5 5.5 1.2-3.8 4.4.7 5.9L12 16l-5.9 2.5.7-5.9L3 8.2 8.5 7 12 2z"/></svg>',
    zakat: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    widgets: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
  };

  const PILLARS = [
    {
      id: 'dashboard',
      tabLabel: 'الرئيسية والساعة',
      badge: 'المحور ١ من ١١',
      title: 'الشاشة الرئيسية والساعة الفلكية الذكية',
      subtitle: 'بوابة يومك الإيماني؛ تجمع وقت الصلاة القادمة، منتصف الليل والثلث الأخير، هلال وفانوس رمضان، بوصلة يومك، وقبس اليوم في شاشة واحدة هادئة.',
      features: [
        {
          title: 'الساعة الفلكية ومؤشر التقدّم الحي',
          desc: 'حلقة فلكية دقيقة تعرض التاريخ الهجري، الوقت الحالي، الصلاة القادمة، والعد التنازلي المتبقي، مع تنبيه تلقائي بأوقات النهي عن الصلاة والانتقال لوضع التنبيه عند اقتراب الأذان.'
        },
        {
          title: 'هلال رمضان والفانوس المملوكي وميدالية العيد',
          desc: 'عداد تنازلي لأيام رمضان يتحول تلقائياً طوال الشهر الفضيل إلى فانوس مملوكي يضيء بوهج دافئ بعد المغرب وليلاً ويهدأ نهاراً، ثم إلى ميدالية العيد في شوال مع نافذة لعداد الإفطار والسحور.'
        },
        {
          title: 'شريط منتصف الليل، القبلة، والثلث الأخير',
          desc: 'حساب فلكي دقيق لمنتصف الليل الشرعي والثلث الأخير لقيام الليل مع زر الكعبة المباشر لفتح بوصلة القبلة.'
        },
        {
          title: 'مواقيت الصلاة وبوصلة يومك',
          desc: 'شريط مواقيت الصلاة الخمس والشروق مع التمييز التلقائي لصلاة الجمعة، والضغط على أي صلاة ينقلك لتسجيلها مباشرة في محاسبتي، تليه شبكة «بوصلة يومك» لمتابعة المصحف والأوراد ومحاسبتي والتحديات.'
        },
        {
          title: 'قبس اليوم المتجدد عند منتصف الليل',
          desc: 'بطاقة تجمع آية يومية بخط المصحف العثماني مع تدبّرها، وحديثاً نبوياً يومياً يميّز قول النبي ﷺ بلون مستقل، مع أزرار النسخ والمشاركة والفتح المباشر وأيقونة علوية سريعة.'
        },
        {
          title: 'شارة مقامك المصغّرة وبطاقة المقامات',
          desc: 'أيقونة دائرية بالأعلى تعرض رتبتك ونسبة اقترابك من المقام التالي، مع بطاقة المقامات التفاعلية والجولة التعريفية الذكية لأول استخدام.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/01-dashboard-top.webp',
          code: '01-dashboard-top',
          title: 'الواجهة الرئيسية والساعة الفلكية',
          caption: 'الساعة الدائرية، هلال رمضان، شريط منتصف الليل والقبلة والثلث الأخير، اختصارات الأقسام، ومواقيت الصلاة.'
        },
        {
          file: 'assets/screenshots/02-dashboard-hub.webp',
          code: '02-dashboard-hub',
          title: 'بوصلة يومك وبطاقة المقام',
          caption: 'بطاقات بوصلة يومك الأربع لمتابعة المصحف والأوراد ومحاسبتي والتحديات، وبطاقة مقامك الإيماني.'
        },
        {
          file: 'assets/screenshots/02b-dashboard-qabas.webp',
          code: '02b-dashboard-qabas',
          title: 'بطاقة قبس اليوم (آية وتدبّر)',
          caption: 'التقدّم نحو المقام التالي، وبطاقة قبس اليوم لعرض الآية بخط المصحف وتدبّرها وحديث اليوم.'
        },
        {
          file: 'assets/screenshots/02c-rank-modal.webp',
          code: '02c-rank-modal',
          title: 'نافذة مقامك الإيماني وسُلّم المقامات',
          caption: 'أقرب ٣ أعمال ترفعك للمقام التالي مع عرض المقامات السابقة واللاحقة في السلّم الإيماني.'
        },
        {
          file: 'assets/screenshots/02d-calendar-hijri.webp',
          code: '02d-calendar-hijri',
          title: 'التقويم الهجري والميلادي والمناسبات',
          caption: 'التقويم المزدوج بالهجري والميلادي مع إبراز المناسبات الإسلامية خلال الشهر.'
        }
      ]
    },
    {
      id: 'accountability',
      tabLabel: 'محاسبتي والمؤشرات',
      badge: 'المحور ٢ من ١١',
      title: 'محاسبة النفس اليومية ومؤشرات العبادة',
      subtitle: 'نظام محاسبة متدرّج ومنظّم على ٦ فترات يومية من منتصف الليل حتى النوم، مع إحصائيات دقيقة لليوم والأسبوع والشهر والسنة.',
      features: [
        {
          title: 'جدول يومي منظم عبر ٦ فترات',
          desc: 'توزيع ذكي للفرائض والسنن الرواتب والضحى والإشراق وقيام الليل والوتر والأذكار والورد القرآني وسور الملك والكهف على مدار اليوم بدون تشتيت.'
        },
        {
          title: '٦ حالات دقيقة لتسجيل الصلوات الخمس',
          desc: 'سجّل كل فريضة بدقة: في المسجد • جماعة في العمل • في وقتها • متأخر • قضاء • لم أصلِّ، مع شريط نبض الصلوات الخمس السريع بالأعلى.'
        },
        {
          title: 'رحلة التدرّج الإيماني والوضع الشامل',
          desc: 'يمكنك البدء تدريجياً بمستويات متصاعدة حتى تبني عادتك بثبات، مع تنبيه الترقية للمستوى التالي، أو اختيار الوضع الشامل مباشرة بكل الطاعات.'
        },
        {
          title: 'مؤشرات العبادة والتقرير السنوي',
          desc: 'متابعة مرئية لنسب الإنجاز في الفرائض (الجماعة بالمسجد والعمل، في وقتها، متأخر، قضاء)، الرواتب، النوافل، الأذكار، والقرآن عبر اليوم، الأسبوع، الشهر، والسنة مع تقويم تفاعلي وزر عودة فورية لليوم.'
        },
        {
          title: 'رخصة العذر الشرعي وتخصيص التجربة',
          desc: 'دعم كامل للأخت المسلمة مع «رخصة العذر الشرعي» التي تُوقف مهام الصلاة والصيام مؤقتاً مع الحفاظ على السلسلة ونقاط المقامات وتحدياتك.'
        },
        {
          title: 'الصلوات الفائتة وفضل كل عبادة',
          desc: 'مراجعة فورية للصلوات غير المسجّلة لإكمالها أو قضائها، مع نافذة توضّح الفضل النبوي والقرآني لكل عبادة وطاعة.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/03-accountability-daily.webp',
          code: '03-accountability-daily',
          title: 'جدول محاسبتي والصلوات الخمس',
          caption: 'شريط التاريخ الهجري والميلادي، نسبة إنجاز اليوم، مستوى التدرّج، نبض الفروض الخمسة، والفترات اليومية.'
        },
        {
          file: 'assets/screenshots/04-accountability-analytics.webp',
          code: '04-accountability-analytics',
          title: 'مؤشرات العبادة وجودة الفرائض',
          caption: 'تحليل التزام الفرائض والجماعة والرواتب والنوافل والأذكار والقرآن عبر اليوم والأسبوع والشهر والسنة.'
        },
        {
          file: 'assets/screenshots/04b-accountability-pulse.webp',
          code: '04b-accountability-pulse',
          title: 'نبض الالتزام البياني الأسبوعي',
          caption: 'منحنى بياني يوضح تدرّج الالتزام اليومي على مدار الأسبوع لمتابعة الثبات والتطوّر.'
        },
        {
          file: 'assets/screenshots/04c-tasbeeh-pulse.webp',
          code: '04c-tasbeeh-pulse',
          title: 'نبض السبحة والإحصاء الشهري',
          caption: 'مخطط نشاط التسبيح اليومي والشهري، المتوسط اليومي، أعلى يوم، وسجل الأيام بالكامل.'
        }
      ]
    },
    {
      id: 'quran',
      tabLabel: 'المصحف الشريف',
      badge: 'المحور ٣ من ١١',
      title: 'المصحف الشريف المتكامل والروايات والتفاسير',
      subtitle: 'تجربة مصحف رقمي متكاملة بهوية محاسبتي؛ تدعم ٣ مصاحف وروايات، التلاوة بقراء حفص وورش، الإعراب، القراءات العشر، وموسوعة التفاسير.',
      features: [
        {
          title: '٣ مصاحف معتمدة (حفص • الشمرلي • ورش)',
          desc: 'مصحف المدينة المنورة (برواية حفص) مدمج أوفلاين، ومصحف الشمرلي بطبعته المعهودة، ومصحف المدينة برواية ورش عن نافع بخطه الخاص وأسماء سوره مع تصفية القراء تلقائياً لقراء ورش.'
        },
        {
          title: 'تشكيلة براويز السور والآيات وأوضاع الورق',
          desc: 'تصاميم إسلامية متعددة لبرواز السورة ورقم الصفحة وشكل فواصل الآيات مع إمكانية الدمج المستقل والمعاينة الفورية، وألوان ورق مريحة للعين ووضع البطاقات والتمرير التلقائي.'
        },
        {
          title: 'الضغط المطوّل: المعنى، الإعراب، القراءات العشر، والمواضع',
          desc: 'اضغط مطوّلاً على أي كلمة أو آية لعرض معاني المفردات، الإعراب الميسّر، اختلافات القراءات العشر الموثّقة، مواضع الآية، المتشابهات، التظليل، النسخ، وكتابة خواطرك وملاحظاتك.'
        },
        {
          title: 'موسوعة كتب التفاسير القابلة للتحميل والترتيب',
          desc: 'مكتبة تفاسير ثرية (المختصر، الميسر، السراج في غريب القرآن، ابن كثير، السعدي، الطبري، القرطبي، البغوي، ابن عاشور، الوسيط، الجلالين، أسباب النزول، وخواطر الشعراوي) مع تحميل اختياري وإعادة ترتيب ظهورها.'
        },
        {
          title: 'التجويد والمتشابهات والتفصيل الموضوعي',
          desc: 'خيارات اختيارية لتلوين أحكام التجويد، وإبراز الآيات المتشابهة في القرآن، والتفصيل الموضوعي الذي يلوّن محاور الصفحة ويكتب موضوعها بوضوح.'
        },
        {
          title: 'الاستماع المتواصل، الختمات، الفواصل، والبحث الشامل',
          desc: 'قائمة ثرية لأشهر القراء برواية حفص وورش مع تحميل السور أوفلاين والتكرار، وإدارة عدة ختمات وفواصل بألوان مميزة، وفهرس السور والأجزاء وبحث فوري في كامل القرآن.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/05-quran-mushaf.webp',
          code: '05-quran-mushaf',
          title: 'صفحة المصحف الشريف بهوية محاسبتي',
          caption: 'عرض صفحة المصحف بالرسم العثماني الملكي مع برواز السورة وفواصل الآيات ورقم الصفحة بالهوية الذهبية للتطبيق.'
        },
        {
          file: 'assets/screenshots/06-quran-word-analysis.webp',
          code: '06-quran-word-analysis',
          title: 'المعنى والإعراب والقراءات والتلاوة',
          caption: 'نافذة الضغط المطوّل لاستماع الكلمة أو الآية، واستعراض المعنى، الإعراب، القراءات العشر، المواضع، والفواصل.'
        },
        {
          file: 'assets/screenshots/06b-quran-tafsir.webp',
          code: '06b-quran-tafsir',
          title: 'موسوعة التفاسير المتعددة',
          caption: 'التنقل بين الآيات وعرض عدة كتب تفسير مرتّبة حسب اختيارك (الميسر، الشعراوي، المختصر، وغيرها).'
        },
        {
          file: 'assets/screenshots/07-quran-surah-info.webp',
          code: '07-quran-surah-info',
          title: 'بطاقة معلومات ومحاور السورة',
          caption: 'نوع السورة، عدد الآيات والكلمات والحروف، سبب التسمية، والمقصد العام ومحاور السورة.'
        },
        {
          file: 'assets/screenshots/07b-quran-khatmat.webp',
          code: '07b-quran-khatmat',
          title: 'إدارة الختمات ومتابعة الورد',
          caption: 'متابعة عدة ختمات بالتوازي (ختمة ورد قرآني وختمة تفسير) مع رصد الصفحات المتبقية والالتزام.'
        },
        {
          file: 'assets/screenshots/07c-quran-tajweed-topics.webp',
          code: '07c-quran-tajweed-topics',
          title: 'التجويد والمتشابهات والتفصيل الموضوعي',
          caption: 'تفعيل اختياري لألوان التجويد، استعراض متشابهات الصفحة، ومحاور التفسير الموضوعي للسورة.'
        },
        {
          file: 'assets/screenshots/07d-quran-settings.webp',
          code: '07d-quran-settings',
          title: 'إعدادات المصحف والمعاينة الفورية',
          caption: 'اختيار الروايات، لون خلفية الورق، نمط العرض الورقي أو التدبّر، لغة الأرقام، والمعاينة المباشرة.'
        },
        {
          file: 'assets/screenshots/07e-quran-frames.webp',
          code: '07e-quran-frames',
          title: 'تشكيلة براويز السور والصفحات (١٢ طرازاً)',
          caption: 'تخصيص الطقم كاملاً أو اختيار برواز السورة ورقم الصفحة بشكل مستقل من بين ١٢ تصميماً إسلامياً.'
        },
        {
          file: 'assets/screenshots/07f-quran-ayah-styles.webp',
          code: '07f-quran-ayah-styles',
          title: 'أشكال فواصل الآيات (١٢ تصميماً)',
          caption: 'تصاميم تراثية متنوعة لشارة رقم الآية تتناغم مع براويز المصحف المختارة.'
        },
        {
          file: 'assets/screenshots/07g-quran-audio-downloads.webp',
          code: '07g-quran-audio-downloads',
          title: 'إدارة الختمة وتحميلات التلاوة أوفلاين',
          caption: 'تحميل صفحة حالية أو سورة كاملة أو المصحف كاملاً بالصوت للاستماع بدون إنترنت مع إدارة المساحة.'
        }
      ]
    },
    {
      id: 'awrad',
      tabLabel: 'الأوراد الشاملة',
      badge: 'المحور ٤ من ١١',
      title: 'الأوراد الشاملة وختمة التفسير المتسلسلة',
      subtitle: 'صمّم وردك اليومي الخاص (قرآن، تفسير وتدبّر، حديث، ذكر، دعاء) وأنجزه في جلسة إرشادية مترابطة خطوة بخطوة.',
      features: [
        {
          title: 'منشئ الورد الشخصي والقوالب الجاهزة',
          desc: 'أنشئ وردك المخصص من الصفر أو اختر من القوالب الجاهزة وعدّل فقراته ووقت التذكير اليومي، مع تتبع شفاف لخطوات اليوم المنجزة.'
        },
        {
          title: 'جلسة الورد الإرشادية الذكية',
          desc: 'زر واحد يبدأ وردك من أول خطوة لم تتمها بعد، وينقلك بانسيابية بين التلاوة والتدبّر والحديث والتسبيح (بمزامنة تلقائية مع العداد الكلي للسبحة) والدعاء.'
        },
        {
          title: 'ورد التلاوة المربوط تلقائياً بفاصل المصحف',
          desc: 'حدّد هدفك بالصفحات أو الأرباع أو الأحزاب أو الأجزاء ليعرض نطاق آيات اليوم بدقة ويحرّك فاصل الختمة في المصحف تلقائياً فور الإتمام.'
        },
        {
          title: 'ختمة التفسير الكاملة أو العشوائية',
          desc: 'وضعان لورد التفسير: آيات يومية عشوائية، أو «ختمة تفسير متسلسلة» للقرآن كاملاً بالآيات أو الصفحات أو الأرباع أو الأجزاء مع حساب مدة وتاريخ الختم المتوقع بدقة وتصفحها آيةً آية مع تدوين خواطرك.'
        },
        {
          title: 'السور المأثورة اليومية والأسبوعية',
          desc: 'قائمة منظّمة للسور والآيات المأثورة (الملك، الكهف، آية الكرسي، المعوذات، الكافرون، خواتيم البقرة) مع القراءة المباشرة وتتبع الإنجاز.'
        },
        {
          title: 'جوامع الدعاء ودفتر دعائي الخاص',
          desc: '٦ أبواب من جوامع الأدعية النبوية والقرآنية مع المفضلة، بالإضافة لدفتر خاص تكتب وتحفظ فيه أدعيتك الشخصية مصنّفة حسب أوقاتها.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/08-awrad-today.webp',
          code: '08-awrad-today',
          title: 'الأوراد الشاملة ووردي اليوم',
          caption: 'البطاقة القيادية لمتابعة الخطوات، القوالب الجاهزة، وملخص الورد المفعّل ونطاق القرآن المربوط بالختمة.'
        },
        {
          file: 'assets/screenshots/09-awrad-session.webp',
          code: '09-awrad-session',
          title: 'جلسة الورد الإرشادية والسور المأثورة',
          caption: 'تتبع ورد التلاوة اليومي بالأرباع أو الصفحات أو الأجزاء مع الفتح المباشر في المصحف والسور المأثورة.'
        },
        {
          file: 'assets/screenshots/09b-awrad-builder.webp',
          code: '09b-awrad-builder',
          title: 'منشئ الورد الشخصي المخصّص',
          caption: 'تسمية الورد واختيار أركانه الخمسة وهدف القرآن اليومي مع حساب المدة المتوقعة للختم تلقائياً.'
        }
      ]
    },
    {
      id: 'hadith',
      tabLabel: 'الحديث والسيرة',
      badge: 'المحور ٥ من ١١',
      title: 'موسوعة الحديث النبوي والسيرة الشريفة',
      subtitle: 'صحيح البخاري وصحيح مسلم كاملين أوفلاين بدون تحميل إضافي (١٤,٧٣٦ حديثاً) إلى جانب الأربعين النووية وجوامع الكلم ورحلة السيرة.',
      features: [
        {
          title: 'صحيح البخاري (٧,٢٧٧ حديثاً) وصحيح مسلم (٧,٤٥٩ حديثاً)',
          desc: 'الكتابان كاملان مدمجان بالكامل داخل التطبيق بفتح فوري بدون انتظار تحميل، ومفهرسان بكل الكتب والأبواب مع إمكانية التفضيل والنسخ والمشاركة.'
        },
        {
          title: 'بحث فوري في ١٤,٧٣٦ حديثاً بدون تشكيل',
          desc: 'محرك بحث فائق السرعة في البخاري ومسلم معاً أو في أحدهما بالكلمات (بدون الحاجة للتشكيل) أو برقم الحديث مباشرة.'
        },
        {
          title: 'تلوين قول النبي ﷺ عن كلام الراوي',
          desc: 'تنسيق فريد يبرز كلام النبي ﷺ بخط الثلث ولون متميز واضح عن السند وكلام الراوي لسهولة القراءة والتأمل.'
        },
        {
          title: 'الأربعون النووية وجوامع الكلم وحديث اليوم',
          desc: 'حديث متجدد يومياً مع الشرح والفوائد، ومكتبة الأربعين النووية ومختارات جوامع الكلم والرقائق والأخلاق كاملة بالشروح.'
        },
        {
          title: 'رحلة السيرة النبوية الشريفة (٧ حِقب و٣٢ محطة)',
          desc: 'عرض قصصي وتفاعلي لمحطات السيرة النبوية من المولد حتى حجة الوداع مع تتبع تقدمك في القراءة ومسابقة سيرة متجددة.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/10-hadith-hub.webp',
          code: '10-hadith-hub',
          title: 'موسوعة الحديث والسيرة النبوية',
          caption: 'حديث اليوم بتلوين كلام النبي ﷺ، بطاقة السيرة النبوية، صحيح البخاري ومسلم، والأربعون النووية.'
        },
        {
          file: 'assets/screenshots/11-hadith-search.webp',
          code: '11-hadith-search',
          title: 'البحث الفوري في الصحيحين (١٤,٧٣٦ حديثاً)',
          caption: 'بحث مباشر في صحيحي البخاري ومسلم بالكلمات أو أرقام الأحاديث والكتب أوفلاين بالكامل.'
        },
        {
          file: 'assets/screenshots/11b-seerah-journey.webp',
          code: '11b-seerah-journey',
          title: 'رحلة السيرة النبوية الشريفة (٣٢ محطة)',
          caption: 'تتبّع محطات السيرة عبر الحِقب مع فوائد كل محطة، النسب والشمائل، ومسابقة السيرة المتجددة.'
        }
      ]
    },
    {
      id: 'athkar',
      tabLabel: 'الأذكار وحصن المسلم',
      badge: 'المحور ٦ من ١١',
      title: 'الأذكار اليومية وحصن المسلم الكامل',
      subtitle: 'أذكار منظّمة تتكيّف تلقائياً مع وقتك الحالي، مع عداد لمسي سلس وواجهة افتتاحية روحانية وحصن المسلم الكامل.',
      features: [
        {
          title: 'بطاقة «ذكرُ وقتك الآن» الذكية',
          desc: 'تتغير تلقائياً حسب وقت اليوم (أذكار الصباح، أذكار المساء، أذكار النوم، أو أذكار الاستيقاظ) وتتجدد وتتصفر تلقائياً مع بداية كل يوم جديد.'
        },
        {
          title: 'أذكار اليوم والليلة والمواقف السريعة',
          desc: 'بطاقات متناسقة لأذكار الصباح والمساء والنوم والاستيقاظ وبعد الصلاة، مع شريط للمواقف السريعة (الرقية والعافية، الكرب والهم، السفر، دخول المسجد، وغيرها).'
        },
        {
          title: 'حصن المسلم الكامل مع بحث فوري',
          desc: 'وصول مباشر من أعلى الشاشة إلى كامل أبواب حصن المسلم وأيقونة بحث علوية مدمجة للعثور على أي ذكر أو دعاء في لحظة.'
        },
        {
          title: 'عداد أذكار تفاعلي وتنقل انسيابي',
          desc: 'تتبع عدد المرات لكل ذكر مع استجابة لمسية واهتزاز لطيف وانتقال تلقائي للذكر التالي فور اكتمال العدد المطلوب.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/12-athkar-hub.webp',
          code: '12-athkar-hub',
          title: 'قسم الأذكار وحصن المسلم',
          caption: 'الآية الكريمة بخط المصحف، ذكر وقتك الآن التلقائي، بطاقات الأذكار المتناسقة، وزر حصن المسلم والبحث.'
        }
      ]
    },
    {
      id: 'tasbeeh',
      tabLabel: 'السبحة الإلكترونية',
      badge: 'المحور ٧ من ١١',
      title: 'السبحة الإلكترونية ووضع الخشوع',
      subtitle: 'تصميم هادئ يُعين على استحضار القلب؛ يجمع الوضع الكلاسيكي الغني ووضع الخشوع الخالي من المشتّتات.',
      features: [
        {
          title: 'وضعان: السبحة الكلاسيكية ووضع الخشوع',
          desc: 'اختر بين العرض الكامل بإحصائياته وأذكاره، أو وضع الخشوع الذي يُخفي كل العناصر الجانبية ويجعل السبحة والهدف في منتصف الشاشة بصفاء تام.'
        },
        {
          title: 'تخصيص الأذكار والأهداف والاهتزاز',
          desc: 'مجموعة أذكار مأثورة وإمكانية إضافة أذكارك الخاصة، مع تحديد الهدف (٣٣، ١٠٠، ١٠٠٠، أو مفتوح) واهتزاز لطيف عند كل تسبيحة وإتمام الهدف.'
        },
        {
          title: 'عداد يومي وكلي متكامل مع الأوراد',
          desc: 'كل تسبيحة تُنجزها في السبحة أو في جلسة الورد اليومي تُحتسب تلقائياً في العداد اليومي والعداد الكلي وتُضاف لنقاطك الإيمانية.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/14-tasbeeh.webp',
          code: '14-tasbeeh',
          title: 'السبحة الإلكترونية (الحلقة والخرز)',
          caption: 'واجهة التسبيح الهادئة مع العداد اليومي، فضل الذكر، تغيير الخط، ووضع الخشوع الخالي من المشتّتات.'
        },
        {
          file: 'assets/screenshots/04c-tasbeeh-pulse.webp',
          code: '04c-tasbeeh-pulse',
          title: 'نبض السبحة والإحصاء الشهري',
          caption: 'تقرير بياني لتسبيحات الشهر، مقارنة بالشهر السابق، المتوسط اليومي، وأعلى يوم نشاطاً.'
        }
      ]
    },
    {
      id: 'prayer',
      tabLabel: 'الصلاة والقبلة والقضاء',
      badge: 'المحور ٨ من ١١',
      title: 'الصلاة والمواقيت والقبلة وقضاء الفوائت',
      subtitle: 'مركز متكامل لكل ما يخص الصلاة: حساب فلكي دقيق للمواقيت والأذان، بوصلة القبلة، الإمساكية، تعليم الصلاة، ورحلة قضاء الفوائت.',
      features: [
        {
          title: 'حساب فلكي عالي الدقة للمواقيت والأذان',
          desc: 'تحديد تلقائي عبر GPS أو اختيار يدوي للمدينة، دعم هيئات الحساب المعتمدة والمذهبين (الجمهور والحنفي)، ضبط خطوط العرض العليا، دقائق التمكين والاحتياط، وتصحيح التاريخ الهجري.'
        },
        {
          title: 'مكتبة أصوات أذان الحرمين وتخصيص كل صلاة',
          desc: 'مؤذنون من المسجد الحرام والمسجد النبوي، فصل ذكي لأذان الفجر، تخصيص تنبيه الاقتراب والإقامة وتجاوز الوضع الصامت لكل صلاة على حدة.'
        },
        {
          title: 'تعليم الطهارة ودليل ٢١ نوع صلاة',
          desc: 'أدلة مصوّرة وميسّرة للوضوء والغُسل والتيمم وصفة الصلاة والأخطاء الشائعة، مع دليل شامل لـ ٢١ نوع صلاة (الفرائض، السنن، الضحى، الإشراق، القيام، الوتر، الاستخارة، الكسوف، الجنازة).'
        },
        {
          title: 'بوصلة القبلة، الإمساكية، وحاسبة السفر والقصر',
          desc: 'بوصلة فلكية دقيقة لتحديد اتجاه الكعبة، إمساكية أسبوعية وشهرية بالتقويم الهجري والميلادي، وحاسبة ذكية لأحكام السفر والجمع والقصر مع تذكير تلقائي.'
        },
        {
          title: 'رحلة قضاء الفوائت المنظّمة',
          desc: 'حاسبة دقيقة لما فاتك من الصلوات، جدولة يومية ميسّرة لبراءة الذمة مع تسجيل فوري وإمكانية التراجع، ومكافأة بوسام «إبراء الذمة» عند الإتمام.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/15-prayer-hub.webp',
          code: '15-prayer-hub',
          title: 'قسم الصلاة والمواقيت والتعليم',
          caption: 'الساعة المصغرة، شريط المواقيت، تعليم الطهارة والصلاة، ودليل ٢١ نوع صلاة.'
        },
        {
          file: 'assets/screenshots/15b-prayer-tools.webp',
          code: '15b-prayer-tools',
          title: 'أدوات الصلاة والتقويم والإمساكية',
          caption: 'الوصول السريع لإعدادات الأذان، أذكار بعد الصلاة، حاسبة السفر والقصر، الاستخارة، والإمساكية.'
        },
        {
          file: 'assets/screenshots/16-qibla-compass.webp',
          code: '16-qibla-compass',
          title: 'بوصلة القبلة الشريفة الدقيقة',
          caption: 'تحديد اتجاه الكعبة بالبوصلة والكاميرا والظل والشمس والقمر مع عرض الزاوية والمسافة إلى مكة.'
        },
        {
          file: 'assets/screenshots/16b-prayer-qadaa.webp',
          code: '16b-prayer-qadaa',
          title: 'رحلة قضاء الفوائت المنظّمة',
          caption: 'معالج من ٤ خطوات لحساب الفوائت بدقة وبناء خطة يومية ميسّرة لبراءة الذمة.'
        }
      ]
    },
    {
      id: 'challenges',
      tabLabel: 'التحديات والمقامات',
      badge: 'المحور ٩ من ١١',
      title: 'التحديات الإيمانية، سُلّم المقامات، ورفقاء الجنة',
      subtitle: 'نظام تحفيز راقٍ يجمع سُلّم المقامات الإيمانية العشرة، التحديات المتنوعة مع طوق النجاة، خزانة الأوسمة، ورفقاء الجنة.',
      features: [
        {
          title: 'سُلّم المقامات الإيمانية العشرة',
          desc: 'تدرّج محفّز عبر ١٠ مقامات (من المُجاهد حتى المُقرَّب) مع صيغة مخصصة للمسلم والمسلمة، احتساب تلقائي للنقاط من كل طاعة، وشارات بصرية فاخرة لكل مقام.'
        },
        {
          title: 'مكتبة التحديات الجاهزة والتحديات المخصصة',
          desc: 'اختر من مكتبة تحديات مصنّفة (الفرائض، السنن، الأذكار والقرآن، الجوارح) أو صمّم تحديك الخاص بالمدة والاسم والوسام الذي تريده مع إمكانية الترتيب والتعديل.'
        },
        {
          title: 'نظام طوق النجاة وخزانة الأوسمة',
          desc: 'يمنحك «طوق النجاة» مرونة واقعية عند الأعذار الطارئة، بينما تحفظ «خزانة الأوسمة» أوسمتك الدائمة (السلسلة الحالية والقياسية، أفضل شهر، تاج المساجد) وأوسمة التحديات المكتملة.'
        },
        {
          title: 'رفقاء الجنة والمؤاخاة في الطاعة',
          desc: 'تعاون مع صديقك أو أحد أفراد أسرتك على الطاعة بسباق المقامات الشريف، متابعة صلوات اليوم معاً، وطلبات «سهم الغيب» و«ركعة النجدة» بمركز إشعارات مستقل.'
        }
      ],
      showRanksShowcase: true,
      screenshots: [
        {
          file: 'assets/screenshots/17-challenges-ranks.webp',
          code: '17-challenges-ranks',
          title: 'التحديات الحالية وبطاقة المقام',
          caption: 'بطاقة مقامك الإيماني ونقاطك، أطول سلسلة، بطاقة رفقاء الجنة، وإدارة التحديات الجارية.'
        },
        {
          file: 'assets/screenshots/18-challenges-vault.webp',
          code: '18-challenges-vault',
          title: 'خزانة الأوسمة الدائمة وتاج الخزانة',
          caption: 'مقامك الحالي كـ«تاج الخزانة»، السلسلة الحالية والقياسية، أفضل شهر، ووسام تاج المساجد.'
        },
        {
          file: 'assets/screenshots/18b-ranks-record.webp',
          code: '18b-ranks-record',
          title: 'سجل المقامات والمقام الأعلى «الْمُقَرَّب»',
          caption: 'معرض استعراض شارات المقامات الإيمانية العشرة وصولاً إلى أعلى مقام: الْمُقَرَّب.'
        }
      ]
    },
    {
      id: 'zakat',
      tabLabel: 'الصدقات والزكاة',
      badge: 'المحور ١٠ من ١١',
      title: 'صدقة السر، حاسبة الزكاة، ومتتبع الحول الهجري',
      subtitle: 'مساحة مالية إسلامية تحفظ خصوصية صدقتك وتُيسّر حساب زكاة مالك وذهبك وفطرك وتتبع حولك الهجري بدقة.',
      features: [
        {
          title: 'صدقة السر مع إخفاء الأرقام افتراضياً',
          desc: 'تُفتح الشاشة بعيون الخصوصية مفعّلة تلقائياً لإخفاء المبالغ بعلامات (••••) حتى لا يطلع عليها أحد بجانبك، مع هدف شهري لصدقة السر وزر تسجيل فوري.'
        },
        {
          title: 'حاسبة الزكاة الشاملة وزكاة الفطر',
          desc: 'احسب زكاة النقود والذهب والفضة والأسهم والتجارة بالعملة التي تختارها ومقارنة النصاب تلقائياً، مع حاسبة مستقلة لزكاة الفطر.'
        },
        {
          title: 'متتبع الحول الهجري والتذكير التلقائي',
          desc: 'انقل ناتج الحاسبة لمتتبع الحول ليحسب الأيام المنقضية والمتبقية بالتقويم الهجري والمبلغ المتبقي لإخراجه.'
        },
        {
          title: 'فقه الزكاة والمصارف الثمانية',
          desc: 'مرجع ميسّر لأحكام الزكاة وشروط وجوبها ومصارفها الشرعية الثمانية لتُخرج زكاتك على بصيرة.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/19-zakat-sadaqah.webp',
          code: '19-zakat-sadaqah',
          title: 'صدقة السر وخصوصية الأرقام',
          caption: 'تُفتح الشاشة بوضع إخفاء المبالغ تلقائياً لحفظ سرّية صدقتك مع متابعة الهدف الشهري بالهجري والميلادي.'
        },
        {
          file: 'assets/screenshots/19b-zakat-rulings.webp',
          code: '19b-zakat-rulings',
          title: 'أحكام الزكاة والمصارف الثمانية',
          caption: 'مرجع واضح لشروط وجوب الزكاة ومقدار النصاب والمصارف الشرعية الثمانية مع زر حساب نصابك فوراً.'
        }
      ]
    },
    {
      id: 'widgets',
      tabLabel: 'الويدجتس والتخصيص',
      badge: 'المحور ١١ من ١١',
      title: 'الويدجتس الذكية، السمات الأربعة، والنسخ الاحتياطي',
      subtitle: 'تجربة شخصية مرنة تمتد لشاشة هاتفك الرئيسية، مع تحكم كامل في المظهر والشريط السفلي وحفظ بياناتك بأمان.',
      features: [
        {
          title: '٤ ويدجتس فاخرة لشاشة الهاتف الرئيسية',
          desc: 'ويدجت الساعة الفلكية (2×2)، ويدجت الصلوات الخمس، ويدجت آية اليوم وتدبّرها بخط المصحف، وويدجت الحديث النبوي — بتصميم زجاجي نظيف وأحجام مرنة وتمرير داخلي وإعدادات مخصصة.'
        },
        {
          title: 'السمات الأربعة وتخصيص الشريط السفلي',
          desc: 'بدّل بين «راحة العين»، «الفاتح»، «الليلي الكحلي»، و«AMOLED» مع التحكم في حجم الخط والأرقام والتشكيل، واختر ترتيب أقسام الشريط السفلي بنمط الصفحتين أو الشريط الثابت.'
        },
        {
          title: 'النسخ الاحتياطي المحلي والسحابي (Google Drive)',
          desc: 'احفظ نسخة كاملة من سجلاتك وختماتك وتحدياتك محلياً على جهازك أو زامنها سحابياً على حسابك الخاص في Google Drive لاستعادتها في أي وقت.'
        },
        {
          title: 'جولة تعريفية تفاعلية ومجانية كاملة بدون إعلانات',
          desc: 'تلميحات ذكية تشرح مميزات كل قسم عند زيارته لأول مرة ويمكن إعادتها من الإعدادات، مع التزام دائم: مجاني ١٠٠٪ وبلا أي إعلانات أو تتبّع.'
        }
      ],
      screenshots: [
        {
          file: 'assets/screenshots/01-dashboard-top-eye-comfort.webp',
          code: '01-dashboard-top-eye-comfort',
          title: 'سمة راحة العين الدافئة',
          caption: 'خلفية ورقية كريمية مريحة للعين تقلّل الإجهاد وتمنح دفئاً روحانياً طوال اليوم.'
        },
        {
          file: 'assets/screenshots/01-dashboard-top-light.webp',
          code: '01-dashboard-top-light',
          title: 'السمة الفاتحة النهارية',
          caption: 'إشراقة نهارية نقية بوضوح عالٍ وتباين مريح للقراءة في الإضاءة القوية.'
        },
        {
          file: 'assets/screenshots/01-dashboard-top-dark.webp',
          code: '01-dashboard-top-dark',
          title: 'السمة الليلية الكحلية الهادئة',
          caption: 'كحلي ليلي عميق متناغم مع اللمسات الذهبية للقراءة والعبادة ليلاً دون سطوع مزعج.'
        },
        {
          file: 'assets/screenshots/01-dashboard-top-amoled.webp',
          code: '01-dashboard-top-amoled',
          title: 'سمة AMOLED السوداء الخالصة',
          caption: 'سواد حقيقي نقي يوفر طاقة شاشات OLED ويمنح تجربة قيام ليل فائقة الهدوء.'
        }
      ]
    }
  ];

  let activePillarIndex = 0;
  let activeSubTab = 'screens';
  let allScreenshotsFlat = [];
  let lightboxIndex = 0;
  let lightboxBound = false;

  const i18n = () => window.MuhasabatiI18n;
  const t = (key, arFallback, vars) => (i18n() ? i18n().t(key, arFallback, vars) : arFallback);
  const fmtNum = (n) => (i18n() ? i18n().formatNumber(n) : Number(n).toLocaleString('ar-EG'));

  function getLocalizedRanks() {
    const en = i18n() && i18n().isEn() ? i18n().getEnData() : null;
    if (!en || !Array.isArray(en.ranks)) return RANKS;
    return RANKS.map((r, i) => {
      const tr = en.ranks[i];
      if (!tr) return r;
      return {
        ...r,
        name: tr.name || r.name,
        female: tr.female || r.female,
        level: String(i + 1),
        stepPts: tr.stepPts || r.stepPts,
        desc: tr.desc || r.desc
      };
    });
  }

  function getLocalizedPillars() {
    const en = i18n() && i18n().isEn() ? i18n().getEnData() : null;
    if (!en || !en.pillars) return PILLARS;
    return PILLARS.map((p) => {
      const tr = en.pillars[p.id];
      if (!tr) return p;
      return {
        ...p,
        tabLabel: tr.tabLabel || p.tabLabel,
        badge: tr.badge || p.badge,
        title: tr.title || p.title,
        subtitle: tr.subtitle || p.subtitle,
        features: (p.features || []).map((f, i) => {
          const tf = tr.features && tr.features[i];
          return tf ? { title: tf.title || f.title, desc: tf.desc || f.desc } : f;
        }),
        screenshots: (p.screenshots || []).map((s) => {
          const ts = tr.shots && tr.shots[s.code];
          return ts ? { ...s, title: ts.title || s.title, caption: ts.caption || s.caption } : s;
        })
      };
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildFlatScreenshots() {
    allScreenshotsFlat = [];
    getLocalizedPillars().forEach((p, pIdx) => {
      (p.screenshots || []).forEach((s) => {
        allScreenshotsFlat.push({
          ...s,
          pillarTitle: p.title,
          pillarIndex: pIdx
        });
      });
    });
  }

  function renderRanksStrip() {
    const ranks = getLocalizedRanks();
    const defaultRank = ranks[4];
    const inspTitle = t('features.rank_inspector_title', `المقام ${defaultRank.level}: ${defaultRank.name} / ${defaultRank.female}`, {
      level: defaultRank.level,
      name: defaultRank.name,
      female: defaultRank.female
    });
    return `
      <div class="ranks-showcase-box">
        <div class="ranks-showcase-head">
          <h4>${escapeHtml(t('features.ranks_title', 'سُلّم المقامات الإيمانية العشرة في تطبيق محاسبتي'))}</h4>
          <span>${escapeHtml(t('features.ranks_hint', 'حرّك المؤشر أو اضغط على أي شارة لاستعراض تفاصيل المقام'))}</span>
        </div>
        <div class="ranks-grid" id="ranksInteractiveGrid">
          ${ranks.map(
            (r, idx) => `
            <button
              type="button"
              class="rank-showcase-item${idx === 4 ? ' active' : ''}"
              data-rank-idx="${idx}"
              aria-pressed="${idx === 4}"
            >
              <span class="rank-step-num">${escapeHtml(r.level)}</span>
              <span class="rank-emblem-wrap">
                <img src="${r.img}" alt="${escapeHtml(t('features.rank_badge_alt', `شارة مقام ${r.name}`, { name: r.name }))}" loading="lazy" decoding="async">
              </span>
              <strong>${escapeHtml(r.name)}</strong>
              <small>${escapeHtml(r.female)}</small>
            </button>
          `
          ).join('')}
        </div>

        <div class="rank-inspector-banner" id="rankInspectorBanner" aria-live="polite">
          <img src="${defaultRank.img}" alt="${escapeHtml(t('features.rank_badge_alt', `شارة ${defaultRank.name}`, { name: defaultRank.name }))}" class="rank-inspector-img" id="rankInspectorImg" loading="lazy" decoding="async">
          <div class="rank-inspector-info">
            <div class="rank-inspector-top">
              <strong id="rankInspectorTitle">${escapeHtml(inspTitle)}</strong>
              <span class="rank-inspector-pts" id="rankInspectorPts">${escapeHtml(defaultRank.stepPts)}</span>
            </div>
            <p id="rankInspectorDesc">${escapeHtml(defaultRank.desc)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function bindRanks3DAndInspector(panel) {
    const grid = panel.querySelector('#ranksInteractiveGrid');
    if (!grid) return;

    const ranks = getLocalizedRanks();
    const imgEl = panel.querySelector('#rankInspectorImg');
    const titleEl = panel.querySelector('#rankInspectorTitle');
    const ptsEl = panel.querySelector('#rankInspectorPts');
    const descEl = panel.querySelector('#rankInspectorDesc');
    const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    grid.querySelectorAll('.rank-showcase-item').forEach((card) => {
      const idx = Number(card.getAttribute('data-rank-idx') || 0);
      card.addEventListener('click', () => {
        const r = ranks[idx];
        if (!r) return;
        grid.querySelectorAll('.rank-showcase-item').forEach((el) => {
          const isSel = el === card;
          el.classList.toggle('active', isSel);
          el.setAttribute('aria-pressed', String(isSel));
        });
        if (imgEl) {
          imgEl.src = r.img;
          imgEl.alt = t('features.rank_badge_alt', `شارة ${r.name}`, { name: r.name });
        }
        if (titleEl) {
          titleEl.textContent = t('features.rank_inspector_title', `المقام ${r.level}: ${r.name} / ${r.female}`, {
            level: r.level,
            name: r.name,
            female: r.female
          });
        }
        if (ptsEl) ptsEl.textContent = r.stepPts;
        if (descEl) descEl.textContent = r.desc;
      });

      if (canHover && !reduced) {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = ((0.5 - py) * 18).toFixed(2);
          const ry = ((px - 0.5) * 18).toFixed(2);
          card.style.setProperty('--tilt-x', `${rx}deg`);
          card.style.setProperty('--tilt-y', `${ry}deg`);
          card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        });
      }
    });
  }

  const SCREENSHOT_EXTS = ['webp', 'png', 'jpg', 'jpeg'];

  function getThumbPath(filePath) {
    if (!filePath || !filePath.startsWith('assets/screenshots/')) return filePath;
    if (filePath.includes('/thumbs/')) return filePath;
    return filePath.replace('assets/screenshots/', 'assets/screenshots/thumbs/');
  }

  function attachScreenshotLoader(imgEl, shotOrCode, onSuccess, onAllFailed, preferThumb = false) {
    const filePath = typeof shotOrCode === 'string' ? null : shotOrCode.file;
    const code = typeof shotOrCode === 'string' ? shotOrCode : shotOrCode.code;
    const thumbPath = preferThumb && filePath ? getThumbPath(filePath) : null;
    const candidates = [];
    if (thumbPath) candidates.push(thumbPath);
    if (filePath && !candidates.includes(filePath)) candidates.push(filePath);
    SCREENSHOT_EXTS.forEach((ext) => {
      const candidate = `assets/screenshots/${code}.${ext}`;
      if (!candidates.includes(candidate)) candidates.push(candidate);
    });

    imgEl.decoding = 'async';
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        if (onAllFailed) onAllFailed();
        return;
      }
      imgEl.src = candidates[idx++];
    };
    imgEl.onload = () => {
      if (onSuccess) onSuccess(imgEl.src);
    };
    imgEl.onerror = tryNext;
    const initialSrc = imgEl.getAttribute('src');
    const matchedIdx = initialSrc ? candidates.indexOf(initialSrc) : -1;
    if (matchedIdx !== -1) {
      idx = matchedIdx + 1;
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        if (onSuccess) onSuccess(imgEl.src);
      }
      return;
    }
    tryNext();
  }

  function renderScreenshotCard(shot, flatIdx, cardIdx) {
    const displaySrc = getThumbPath(shot.file) || shot.file || '';
    return `
      <figure class="shot-card${cardIdx === 0 ? ' is-spotlight' : ''}" data-shot-index="${flatIdx}" data-carousel-idx="${cardIdx}" style="animation-delay:${Math.min(cardIdx * 40, 200)}ms">
        <div class="shot-phone-frame">
          <div class="shot-screen-area">
            <img
              src="${escapeHtml(displaySrc)}"
              data-shot-file="${escapeHtml(shot.file || '')}"
              data-shot-code="${escapeHtml(shot.code)}"
              alt="${escapeHtml(shot.title)}"
              class="shot-img"
              loading="eager"
              decoding="async"
            >
            <div class="shot-placeholder">
              <div class="shot-placeholder-badge">${escapeHtml(t('features.placeholder_badge', '📸 لقطة شاشة ببيانات نموذجية'))}</div>
              <strong>${escapeHtml(shot.title)}</strong>
              <p>${escapeHtml(shot.caption)}</p>
              <code class="shot-file-hint">${escapeHtml(shot.code)}.webp</code>
            </div>
            <button type="button" class="shot-zoom-btn" data-open-lightbox="${flatIdx}" aria-label="${escapeHtml(t('features.zoom_aria', `تكبير لقطة ${shot.title}`, { title: shot.title }))}">
              <span>${escapeHtml(t('features.zoom_label', '🔍 تكبير المعاينة'))}</span>
            </button>
          </div>
        </div>
        <figcaption class="shot-caption">
          <strong>${escapeHtml(shot.title)}</strong>
          <span>${escapeHtml(shot.caption)}</span>
        </figcaption>
      </figure>
    `;
  }

  function renderActivePillar() {
    const panel = document.getElementById('featurePillarPanel');
    const tabsWrap = document.getElementById('featureTabsBar');
    if (!panel || !tabsWrap) return;

    const locPillars = getLocalizedPillars();
    const pillar = locPillars[activePillarIndex];
    tabsWrap.querySelectorAll('.feature-tab-btn').forEach((btn, idx) => {
      const active = idx === activePillarIndex;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const prevIdx = (activePillarIndex - 1 + locPillars.length) % locPillars.length;
    const nextIdx = (activePillarIndex + 1) % locPillars.length;
    const shots = pillar.screenshots || [];
    const shotsCount = shots.length;

    const shotsHtml = shots
      .map((shot, cardIdx) => {
        const flatIdx = allScreenshotsFlat.findIndex((x) => x.code === shot.code);
        return renderScreenshotCard(shot, flatIdx >= 0 ? flatIdx : 0, cardIdx);
      })
      .join('');

    const shotsCountLabel = i18n() && i18n().isEn()
      ? (shotsCount === 1
          ? t('features.shot_1', '1 screenshot')
          : t('features.shot_n', `${shotsCount} screenshots`, { n: shotsCount }))
      : (shotsCount === 1
          ? 'لقطة واحدة'
          : shotsCount === 2
            ? 'لقطتان'
            : shotsCount <= 10
              ? `${fmtNum(shotsCount)} لقطات`
              : `${fmtNum(shotsCount)} لقطة`);

    const dotsHtml = shotsCount > 1
      ? `
        <div class="shots-carousel-dots" id="shotsCarouselDots" aria-label="${escapeHtml(t('features.dots_aria', 'مؤشر الشاشات'))}">
          ${shots
            .map(
              (s, i) =>
                `<button type="button" class="carousel-dot${i === 0 ? ' active' : ''}" data-carousel-dot="${i}" aria-label="${escapeHtml(s.title)}"></button>`
            )
            .join('')}
        </div>
      `
      : '';

    panel.classList.remove('pillar-animate-in');
    const pillarIcon = PILLAR_ICONS[pillar.id] || '';
    const featuresCount = (pillar.features || []).length;
    const isScreens = activeSubTab === 'screens';

    const screensPaneHtml = `
      <div class="pillar-tab-pane tab-pane-fade">
        <div class="pillar-shots-section shots-studio-stage">
          <div class="pillar-shots-head">
            <span class="pillar-shots-title">${escapeHtml(t('features.preview_title', `📱 معاينة حقيقية من التطبيق (${shotsCountLabel})`, { label: shotsCountLabel }))}</span>
            <div class="pillar-shots-meta">
              ${shotsCount > 1 ? `<span class="shots-pos-badge" id="shotsPosBadge">${fmtNum(1)} / ${fmtNum(shotsCount)}</span>` : ''}
              <span class="pillar-shots-hint">${escapeHtml(t('features.preview_hint', 'حرّك بالأسهم أو اضغط لتكبير أي شاشة'))}</span>
            </div>
          </div>

          <div class="shots-carousel-shell${shotsCount === 1 ? ' is-single' : ''}">
            ${
              shotsCount > 1
                ? `<button type="button" class="carousel-arrow carousel-arrow-prev" id="carouselPrevBtn" aria-label="${escapeHtml(t('features.prev_screen', 'الشاشة السابقة'))}" title="${escapeHtml(t('features.prev_screen', 'الشاشة السابقة'))}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>`
                : ''
            }

            <div class="shots-carousel-track${shotsCount <= 3 ? ' few-shots' : ' has-edge-fade'}" id="shotsCarouselTrack">
              ${shotsHtml}
            </div>

            ${
              shotsCount > 1
                ? `<button type="button" class="carousel-arrow carousel-arrow-next" id="carouselNextBtn" aria-label="${escapeHtml(t('features.next_screen', 'الشاشة التالية'))}" title="${escapeHtml(t('features.next_screen', 'الشاشة التالية'))}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>`
                : ''
            }
          </div>

          ${dotsHtml}
        </div>
      </div>
    `;

    const detailsPaneHtml = `
      <div class="pillar-tab-pane tab-pane-fade">
        <div class="pillar-features-list">
          ${pillar.features
            .map(
              (f, i) => `
            <article class="detail-feature-card" data-feature-idx="${i}" style="animation-delay:${Math.min(i * 55, 330)}ms">
              <div class="detail-feature-head">
                <div class="detail-feature-num">${fmtNum(i + 1)}</div>
                <h4>${escapeHtml(f.title)}</h4>
              </div>
              <p>${escapeHtml(f.desc)}</p>
            </article>
          `
            )
            .join('')}
        </div>
        ${pillar.showRanksShowcase ? renderRanksStrip() : ''}
      </div>
    `;

    panel.innerHTML = `
      <div class="pillar-panel-header">
        <div class="pillar-header-top-row">
          <div class="pillar-badge-group">
            <span class="pillar-header-icon" aria-hidden="true">${pillarIcon}</span>
            <span class="pillar-panel-badge">${escapeHtml(pillar.badge)}</span>
          </div>
          <div class="pillar-panel-nav">
            <button type="button" class="btn btn-outline btn-sm" id="prevPillarBtn" title="${escapeHtml(t('features.prev_pillar_title', `المحور السابق: ${locPillars[prevIdx].tabLabel}`, { label: locPillars[prevIdx].tabLabel }))}">${escapeHtml(t('features.prev_pillar', '→ السابق'))}</button>
            <button type="button" class="btn btn-primary btn-sm" id="nextPillarBtn" title="${escapeHtml(t('features.next_pillar_title', `المحور التالي: ${locPillars[nextIdx].tabLabel}`, { label: locPillars[nextIdx].tabLabel }))}">${escapeHtml(t('features.next_pillar', `التالي: ${locPillars[nextIdx].tabLabel} ←`, { label: locPillars[nextIdx].tabLabel }))}</button>
          </div>
        </div>
        <h3 class="pillar-panel-title">${escapeHtml(pillar.title)}</h3>
        <p class="pillar-panel-subtitle">${escapeHtml(pillar.subtitle)}</p>

        <div class="pillar-subtabs-bar" id="pillarSubtabsBar" role="tablist" aria-label="${escapeHtml(t('features.subtabs_aria', 'عرض شاشات أو تفاصيل المحور'))}">
          <span class="subtab-sliding-pill" aria-hidden="true"></span>
          <button type="button" class="pillar-subtab-btn${isScreens ? ' active' : ''}" data-subtab="screens" role="tab" aria-selected="${isScreens}">
            <span>${escapeHtml(t('features.tab_screens', '📱 شاشات التطبيق'))}</span>
            <span class="subtab-count">${fmtNum(shotsCount)}</span>
          </button>
          <button type="button" class="pillar-subtab-btn${!isScreens ? ' active' : ''}" data-subtab="details" role="tab" aria-selected="${!isScreens}">
            <span>${escapeHtml(t('features.tab_details', '✨ تفاصيل المميزات'))}</span>
            <span class="subtab-count">${fmtNum(featuresCount)}</span>
          </button>
        </div>
      </div>

      <div class="pillar-detail-layout" id="pillarDetailLayout">
        ${isScreens ? screensPaneHtml : detailsPaneHtml}
      </div>
    `;

    const syncSubtabPill = (animate) => {
      const bar = document.getElementById('pillarSubtabsBar');
      if (!bar) return;
      const activeBtn = bar.querySelector('.pillar-subtab-btn.active');
      if (!activeBtn) return;
      const barRect = bar.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      if (!btnRect.width) return;
      if (!animate) {
        bar.classList.remove('is-subpill-ready');
      }
      bar.style.setProperty('--subpill-x', `${(btnRect.left - barRect.left).toFixed(1)}px`);
      bar.style.setProperty('--subpill-w', `${btnRect.width.toFixed(1)}px`);
      bar.classList.add('has-subpill');
      if (!animate) {
        requestAnimationFrame(() => bar.classList.add('is-subpill-ready'));
      }
    };

    const hydrateDetailLayout = () => {
      const layoutEl = document.getElementById('pillarDetailLayout');
      if (!layoutEl) return;
      const showScreens = activeSubTab === 'screens';
      if (!showScreens && pillar.showRanksShowcase) {
        bindRanks3DAndInspector(panel);
      }

      const track = document.getElementById('shotsCarouselTrack');
      const cPrevBtn = document.getElementById('carouselPrevBtn');
      const cNextBtn = document.getElementById('carouselNextBtn');
      const dotsWrap = document.getElementById('shotsCarouselDots');
      const posBadge = document.getElementById('shotsPosBadge');
      let carouselIdx = 0;
      let isDragging = false;
      let movedPx = 0;

      if (track && shotsCount > 0) {
        const cards = Array.from(track.querySelectorAll('.shot-card'));

        const setSpotlight = (idx) => {
          carouselIdx = Math.max(0, Math.min(shotsCount - 1, idx));
          cards.forEach((c, i) => c.classList.toggle('is-spotlight', i === carouselIdx));
          if (dotsWrap) {
            dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === carouselIdx));
          }
          if (posBadge) {
            posBadge.textContent = `${fmtNum(carouselIdx + 1)} / ${fmtNum(shotsCount)}`;
          }
        };

        const goToCarouselShot = (idx) => {
          setSpotlight(idx);
          const target = cards[carouselIdx];
          if (!target) return;
          const trackRect = track.getBoundingClientRect();
          const cardRect = target.getBoundingClientRect();
          const delta = (cardRect.left + cardRect.width / 2) - (trackRect.left + trackRect.width / 2);
          if (Math.abs(delta) > 2) {
            track.scrollBy({ left: delta, behavior: 'smooth' });
          }
        };

        if (cPrevBtn) {
          cPrevBtn.addEventListener('click', () => {
            goToCarouselShot((carouselIdx - 1 + shotsCount) % shotsCount);
          });
        }
        if (cNextBtn) {
          cNextBtn.addEventListener('click', () => {
            goToCarouselShot((carouselIdx + 1) % shotsCount);
          });
        }
        if (dotsWrap) {
          dotsWrap.querySelectorAll('[data-carousel-dot]').forEach((dot) => {
            dot.addEventListener('click', () => {
              goToCarouselShot(Number(dot.getAttribute('data-carousel-dot') || 0));
            });
          });
        }

        let scrollRaf = 0;
        track.addEventListener('scroll', () => {
          if (scrollRaf) return;
          scrollRaf = requestAnimationFrame(() => {
            scrollRaf = 0;
            const trackRect = track.getBoundingClientRect();
            const center = trackRect.left + trackRect.width / 2;
            let bestIdx = carouselIdx;
            let bestDist = Infinity;
            cards.forEach((c, i) => {
              const r = c.getBoundingClientRect();
              const d = Math.abs((r.left + r.width / 2) - center);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
              }
            });
            setSpotlight(bestIdx);
          });
        }, { passive: true });

        let startX = 0;
        let startScroll = 0;
        track.addEventListener('pointerdown', (e) => {
          if (e.pointerType !== 'mouse' || e.button !== 0) return;
          isDragging = true;
          movedPx = 0;
          startX = e.clientX;
          startScroll = track.scrollLeft;
          track.classList.add('is-dragging');
        });
        window.addEventListener('pointermove', (e) => {
          if (!isDragging) return;
          const dx = e.clientX - startX;
          movedPx = Math.max(movedPx, Math.abs(dx));
          track.scrollLeft = startScroll - dx;
        });
        window.addEventListener('pointerup', () => {
          if (!isDragging) return;
          isDragging = false;
          track.classList.remove('is-dragging');
          setTimeout(() => { movedPx = 0; }, 40);
        });
      }

      layoutEl.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openLightbox(Number(btn.getAttribute('data-open-lightbox') || 0));
        });
      });

      const loadShotImg = (img) => {
        if (img.dataset.loadedStarted === '1') return;
        img.dataset.loadedStarted = '1';
        const code = img.getAttribute('data-shot-code');
        const file = img.getAttribute('data-shot-file');
        const wrap = img.parentElement;
        if (!code || !wrap) return;
        attachScreenshotLoader(
          img,
          { code, file },
          () => {
            img.style.display = 'block';
            wrap.classList.remove('is-error');
            wrap.classList.add('has-real-image');
          },
          () => {
            img.style.display = 'none';
            wrap.classList.remove('has-real-image');
            wrap.classList.add('is-error');
          },
          true
        );
      };

      layoutEl.querySelectorAll('.shot-img').forEach((img) => {
        loadShotImg(img);
        img.addEventListener('click', () => {
          if (movedPx > 8) return;
          const fig = img.closest('[data-shot-index]');
          if (fig) openLightbox(Number(fig.getAttribute('data-shot-index') || 0));
        });
      });
    };

    panel.querySelectorAll('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-subtab') || 'screens';
        if (nextTab === activeSubTab) return;
        activeSubTab = nextTab;
        const showScreens = activeSubTab === 'screens';
        panel.querySelectorAll('[data-subtab]').forEach((b) => {
          const active = (b.getAttribute('data-subtab') || 'screens') === activeSubTab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        syncSubtabPill(true);
        const layoutEl = document.getElementById('pillarDetailLayout');
        if (layoutEl) {
          layoutEl.innerHTML = showScreens ? screensPaneHtml : detailsPaneHtml;
          hydrateDetailLayout();
        }
      });
    });

    hydrateDetailLayout();
    syncSubtabPill(false);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncSubtabPill(false)).catch(() => {});
    }

    void panel.offsetWidth;
    panel.classList.add('pillar-animate-in');

    const prevBtn = document.getElementById('prevPillarBtn');
    const nextBtn = document.getElementById('nextPillarBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => selectPillar(prevIdx, true));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => selectPillar(nextIdx, true));
    }
  }

  function selectPillar(index, scrollPanelIntoView = false, forcedSubTab = null) {
    activePillarIndex = Math.max(0, Math.min(PILLARS.length - 1, index));
    if (forcedSubTab === 'screens' || forcedSubTab === 'details') {
      activeSubTab = forcedSubTab;
    }
    renderActivePillar();

    const tabsBar = document.getElementById('featureTabsBar');
    const activeBtn = document.querySelector(`.feature-tab-btn[data-pillar-idx="${activePillarIndex}"]`);
    if (tabsBar && activeBtn && tabsBar.scrollWidth > tabsBar.clientWidth) {
      const barRect = tabsBar.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      const delta = (btnRect.left + btnRect.width / 2) - (barRect.left + barRect.width / 2);
      if (Math.abs(delta) > 2) {
        tabsBar.scrollBy({ left: delta, behavior: 'smooth' });
      }
    }

    if (scrollPanelIntoView) {
      const panel = document.getElementById('featurePillarPanel');
      if (panel) {
        const rect = panel.getBoundingClientRect();
        if (rect.top < 90 || rect.top > window.innerHeight * 0.65) {
          const y = Math.max(0, window.scrollY + rect.top - 98);
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }
  }

  // ── عارض اللقطات المكبّر (Lightbox) ──
  function updateLightboxView(dir = 0) {
    const modal = document.getElementById('screenshotLightbox');
    if (!modal || !allScreenshotsFlat.length) return;
    const item = allScreenshotsFlat[lightboxIndex];
    const imgEl = document.getElementById('lightboxImg');
    const placeholderEl = document.getElementById('lightboxPlaceholder');
    const titleEl = document.getElementById('lightboxTitle');
    const captionEl = document.getElementById('lightboxCaption');
    const counterEl = document.getElementById('lightboxCounter');

    if (titleEl) titleEl.textContent = `${item.pillarTitle} — ${item.title}`;
    if (captionEl) captionEl.textContent = item.caption;
    if (counterEl) {
      counterEl.textContent = `${fmtNum(lightboxIndex + 1)} / ${fmtNum(allScreenshotsFlat.length)}`;
    }

    if (imgEl && placeholderEl) {
      imgEl.classList.remove('slide-next', 'slide-prev');
      imgEl.style.display = 'none';
      imgEl.removeAttribute('src');
      placeholderEl.style.display = 'none';
      imgEl.alt = item.title;
      attachScreenshotLoader(
        imgEl,
        item,
        () => {
          imgEl.style.display = 'block';
          placeholderEl.style.display = 'none';
          if (dir > 0) {
            void imgEl.offsetWidth;
            imgEl.classList.add('slide-next');
          } else if (dir < 0) {
            void imgEl.offsetWidth;
            imgEl.classList.add('slide-prev');
          }
        },
        () => {
          imgEl.style.display = 'none';
          placeholderEl.style.display = 'flex';
          placeholderEl.innerHTML = `
            <div class="shot-placeholder-badge">${escapeHtml(t('features.lightbox_ready_badge', '📸 لقطة جاهزة للإضافة'))}</div>
            <strong>${escapeHtml(item.title)}</strong>
            <p>${escapeHtml(item.caption)}</p>
            <code class="shot-file-hint">${escapeHtml(item.code)}.webp</code>
          `;
        }
      );
    }
  }

  function openLightbox(index) {
    const modal = document.getElementById('screenshotLightbox');
    if (!modal) return;
    lightboxIndex = (index + allScreenshotsFlat.length) % allScreenshotsFlat.length;
    updateLightboxView();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('screenshotLightbox');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function bindLightboxOnce() {
    if (lightboxBound) return;
    lightboxBound = true;
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');
    const modal = document.getElementById('screenshotLightbox');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + allScreenshotsFlat.length) % allScreenshotsFlat.length;
        updateLightboxView(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % allScreenshotsFlat.length;
        updateLightboxView(1);
      });
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('open')) return;
      const isLtr = document.documentElement.getAttribute('dir') === 'ltr';
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === (isLtr ? 'ArrowRight' : 'ArrowLeft')) {
        lightboxIndex = (lightboxIndex + 1) % allScreenshotsFlat.length;
        updateLightboxView(1);
      } else if (e.key === (isLtr ? 'ArrowLeft' : 'ArrowRight')) {
        lightboxIndex = (lightboxIndex - 1 + allScreenshotsFlat.length) % allScreenshotsFlat.length;
        updateLightboxView(-1);
      }
    });
  }

  function mountFeaturesEncyclopedia() {
    const container = document.getElementById('featuresContainer');
    if (!container) return;

    const locPillars = getLocalizedPillars();
    buildFlatScreenshots();
    container.className = 'features-encyclopedia';
    container.innerHTML = `
      <div class="features-workspace">
        <aside class="feature-sidebar" aria-label="${escapeHtml(t('features.sidebar_aria', 'قائمة أقسام ومميزات تطبيق محاسبتي'))}">
          <div class="feature-sidebar-head">
            <strong>${escapeHtml(t('features.sidebar_title', 'أقسام التطبيق'))}</strong>
            <span>${escapeHtml(t('features.sidebar_count', `${fmtNum(locPillars.length)} محوراً`, { n: fmtNum(locPillars.length) }))}</span>
          </div>
          <div class="feature-tabs-bar" id="featureTabsBar" role="tablist" aria-label="${escapeHtml(t('features.sidebar_aria', 'أقسام مميزات محاسبتي'))}">
            ${locPillars.map(
              (p, idx) => `
              <button
                type="button"
                class="feature-tab-btn${idx === activePillarIndex ? ' active' : ''}"
                role="tab"
                aria-selected="${idx === activePillarIndex}"
                data-pillar-idx="${idx}"
              >
                <span class="tab-icon-box" aria-hidden="true">${PILLAR_ICONS[p.id] || ''}</span>
                <span class="tab-label-text">${escapeHtml(p.tabLabel)}</span>
                <span class="tab-count-pill" title="${escapeHtml(t('features.shot_count_aria', 'عدد اللقطات'))}">${fmtNum((p.screenshots || []).length)}</span>
              </button>
            `
            ).join('')}
          </div>
        </aside>

        <div class="feature-pillar-panel" id="featurePillarPanel" role="tabpanel"></div>
      </div>
    `;

    const prefetchedPillars = new Set();
    const prefetchPillarThumbs = (pIdx) => {
      if (prefetchedPillars.has(pIdx)) return;
      prefetchedPillars.add(pIdx);
      const p = PILLARS[pIdx];
      if (!p || !p.screenshots) return;
      p.screenshots.forEach((s) => {
        const src = getThumbPath(s.file);
        if (!src) return;
        const im = new Image();
        im.decoding = 'async';
        im.src = src;
      });
    };

    container.querySelectorAll('.feature-tab-btn').forEach((btn) => {
      const pIdx = Number(btn.getAttribute('data-pillar-idx') || 0);
      btn.addEventListener('click', () => {
        selectPillar(pIdx, true);
      });
      btn.addEventListener('mouseenter', () => prefetchPillarThumbs(pIdx), { passive: true });
      btn.addEventListener('focus', () => prefetchPillarThumbs(pIdx), { passive: true });
    });

    renderActivePillar();
    bindLightboxOnce();
  }

  function highlightFeature(pillarIdx, featureIdx) {
    selectPillar(pillarIdx, true, 'details');
    setTimeout(() => {
      const card = document.querySelector(`.detail-feature-card[data-feature-idx="${featureIdx}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('search-flash');
        void card.offsetWidth;
        card.classList.add('search-flash');
      }
    }, 120);
  }

  window.MuhasabatiEncyclopedia = {
    pillars: PILLARS,
    getLocalizedPillars,
    selectPillar,
    highlightFeature
  };

  window.addEventListener('muhasabati:langchange', () => {
    mountFeaturesEncyclopedia();
    const modal = document.getElementById('screenshotLightbox');
    if (modal && modal.classList.contains('open')) {
      updateLightboxView(0);
    }
  });

  function scheduleRemainingScreenshotsWarmup() {
    const queue = [];
    const seen = new Set();
    PILLARS.forEach((p) => {
      (p.screenshots || []).forEach((s) => {
        const thumb = getThumbPath(s.file);
        if (thumb && !seen.has(thumb)) {
          seen.add(thumb);
          queue.push(thumb);
        }
      });
    });
    if (!queue.length) return;

    const pumpBatch = () => {
      const batch = queue.splice(0, 4);
      if (!batch.length) return;
      let pending = batch.length;
      const next = () => {
        pending--;
        if (pending <= 0 && queue.length) setTimeout(pumpBatch, 60);
      };
      batch.forEach((src) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = next;
        im.onerror = next;
        im.src = src;
      });
    };

    setTimeout(pumpBatch, 300);
  }

  document.addEventListener('DOMContentLoaded', mountFeaturesEncyclopedia);
  if (document.readyState === 'complete') {
    scheduleRemainingScreenshotsWarmup();
  } else {
    window.addEventListener('load', scheduleRemainingScreenshotsWarmup, { once: true });
  }
})();
