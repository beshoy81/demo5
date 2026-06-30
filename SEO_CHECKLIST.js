/**
 * قائمة فحص SEO - SEO Checklist
 * استخدم هذا الملف للتأكد من تحسينات SEO في المشروع
 */

const SEO_CHECKLIST = {
  // ============= تحسينات Meta Tags =============
  metaTags: [
    {
      item: 'Title Tag',
      status: '✅ تم',
      description: 'عنوان الصفحة محسّن وعمومي و يحتوي على كلمات مفتاحية',
      bestPractice: 'الحد الأقصى 60 حرف، يجب أن يكون وصفياً'
    },
    {
      item: 'Meta Description',
      status: '✅ تم',
      description: 'وصف الصفحة محسّن ويحفز النقر',
      bestPractice: 'الحد الأقصى 160 حرف، يجب أن يكون جاذباً'
    },
    {
      item: 'Meta Keywords',
      status: '✅ تم',
      description: 'تم إضافة كلمات مفتاحية مناسبة',
      bestPractice: '5-10 كلمات، ذات صلة بالمحتوى'
    },
    {
      item: 'Canonical URL',
      status: '✅ تم',
      description: 'تم إضافة canonical URL لتجنب المحتوى المكرر',
      bestPractice: 'يجب تحديثه في كل صفحة ديناميكية'
    }
  ],

  // ============= تحسينات Open Graph =============
  openGraph: [
    {
      item: 'og:title',
      status: '✅ تم',
      description: 'عنوان عند مشاركة الصفحة على وسائل التواصل',
      format: '<meta property="og:title" content="...">'
    },
    {
      item: 'og:description',
      status: '✅ تم',
      description: 'وصف عند مشاركة الصفحة',
      format: '<meta property="og:description" content="...">'
    },
    {
      item: 'og:image',
      status: '✅ تم',
      description: 'صورة مصغرة عند المشاركة',
      format: '<meta property="og:image" content="...">'
    },
    {
      item: 'og:url',
      status: '✅ تم',
      description: 'رابط الصفحة الأساسي',
      format: '<meta property="og:url" content="...">'
    },
    {
      item: 'og:type',
      status: '✅ تم',
      description: 'نوع الصفحة (website, article, etc)',
      format: '<meta property="og:type" content="website">'
    }
  ],

  // ============= تحسينات Twitter Card =============
  twitterCard: [
    {
      item: 'twitter:title',
      status: '✅ تم',
      description: 'عنوان في بطاقة Twitter',
      maxLength: '70 حرف'
    },
    {
      item: 'twitter:description',
      status: '✅ تم',
      description: 'وصف في بطاقة Twitter',
      maxLength: '200 حرف'
    },
    {
      item: 'twitter:image',
      status: '✅ تم',
      description: 'صورة في بطاقة Twitter',
      size: '1200x630 بكسل'
    }
  ],

  // ============= Structured Data =============
  structuredData: [
    {
      item: 'Schema.org JSON-LD',
      status: '✅ تم',
      description: 'تم إضافة RealEstateAgent schema',
      location: '<script type="application/ld+json">...organization...</script>'
    },
    {
      item: 'Organization Schema',
      status: '✅ تم',
      description: 'معلومات الشركة المنظمة',
      includes: 'اسم, وصف, شعار, روابط وسائل التواصل'
    }
  ],

  // ============= ملفات SEO الأساسية =============
  seoFiles: [
    {
      file: 'robots.txt',
      status: '✅ تم',
      description: 'ملف لتوجيه محركات البحث',
      location: '/public/robots.txt',
      content: 'User-agent, Allow/Disallow, Sitemap'
    },
    {
      file: 'sitemap.xml',
      status: '✅ تم',
      description: 'خريطة الموقع',
      location: '/public/sitemap.xml',
      content: 'قائمة جميع صفحات الموقع'
    }
  ],

  // ============= Hooks وتكوينات =============
  hooks: [
    {
      name: 'useSEO',
      file: 'src/hooks/useSEO.js',
      status: '✅ تم',
      description: 'Hook لتحديث meta tags ديناميكياً',
      usage: 'useSEO(SEO_CONFIG.pageKey)'
    }
  ],

  // ============= ملفات التكوين =============
  configs: [
    {
      name: 'seoConfig',
      file: 'src/config/seoConfig.js',
      status: '✅ تم',
      description: 'تكوين SEO مركزي لجميع الصفحات',
      format: 'JavaScript Object'
    }
  ]
};

/**
 * نصائح اختبار SEO
 */
const SEO_TESTING_TIPS = {
  // ============= الأدوات المستخدمة =============
  tools: [
    {
      name: 'Google Search Console',
      url: 'https://search.google.com/search-console',
      purpose: 'مراقبة أداء الموقع في بحث Google',
      tests: ['فحص الفهرسة', 'تقارير الأخطاء', 'اختبار الصفحات']
    },
    {
      name: 'Google PageSpeed Insights',
      url: 'https://pagespeed.web.dev/',
      purpose: 'اختبار سرعة التحميل والأداء',
      tests: ['سرعة التحميل', 'تحسينات الأداء', 'استجابة الجوال']
    },
    {
      name: 'Facebook Sharing Debugger',
      url: 'https://developers.facebook.com/tools/debug/',
      purpose: 'اختبار بطاقات Open Graph',
      tests: ['اختبار المشاركة', 'عرض معاينة']
    },
    {
      name: 'Twitter Card Validator',
      url: 'https://cards-dev.twitter.com/validator',
      purpose: 'اختبار بطاقات Twitter',
      tests: ['صحة البطاقة', 'المعاينة']
    },
    {
      name: 'SEMrush',
      url: 'https://www.semrush.com/seo-audit/',
      purpose: 'تحليل شامل لـ SEO',
      tests: ['تحليل الكلمات المفتاحية', 'فحص الروابط']
    }
  ],

  // ============= اختبارات يدوية =============
  manualTests: [
    {
      test: 'فحص Title Tag',
      steps: [
        'افتح صفحة في المتصفح',
        'انقر على كل صفحة',
        'تحقق من عنوان البريق في علامة التبويب',
        'تأكد من أنه وصفي وقصير'
      ]
    },
    {
      test: 'فحص Meta Description',
      steps: [
        'افتح أداة المطور (F12)',
        'انقر على Elements',
        'ابحث عن <meta name="description">',
        'تأكد من أنها موجودة وذات صلة'
      ]
    },
    {
      test: 'فحص Open Graph',
      steps: [
        'نسخ رابط الصفحة',
        'الذهاب إلى Facebook Sharing Debugger',
        'لصق الرابط واختبار',
        'تحقق من الصورة والعنوان والوصف'
      ]
    },
    {
      test: 'فحص Structured Data',
      steps: [
        'استخدم Google Rich Results Test',
        'اختبر رابط الصفحة',
        'تحقق من صحة Schema.org'
      ]
    }
  ],

  // ============= مؤشرات الأداء =============
  performanceMetrics: [
    {
      metric: 'Core Web Vitals',
      target: 'Good',
      checks: ['LCP', 'FID', 'CLS']
    },
    {
      metric: 'Page Speed',
      target: '> 90',
      checks: ['Desktop', 'Mobile']
    },
    {
      metric: 'SEO Score',
      target: '> 90',
      checks: ['Lighthouse', 'Chrome DevTools']
    }
  ]
};

/**
 * الخطوات التالية المقترحة
 */
const NEXT_STEPS = [
  {
    priority: 'عالية جداً',
    task: 'تحديث جميع الصفحات بـ useSEO Hook',
    deadline: 'فوري',
    pages: [
      'BrowseProperties.jsx',
      'BrowseRooms.jsx',
      'PropertyDetails.jsx',
      'RoomDetails.jsx',
      'Login.jsx',
      'Register.jsx'
    ]
  },
  {
    priority: 'عالية',
    task: 'إضافة schema.org منفصل لكل عقار (Apartment Schema)',
    deadline: 'أسبوع',
    resources: 'https://schema.org/Apartment'
  },
  {
    priority: 'عالية',
    task: 'إضافة صور Open Graph عالية الجودة',
    deadline: 'أسبوعين',
    size: '1200x630 بكسل',
    format: 'JPG أو PNG'
  },
  {
    priority: 'متوسطة',
    task: 'اختبار شامل باستخدام أدوات SEO',
    deadline: 'ثلاثة أسابيع',
    tools: ['Google Console', 'PageSpeed', 'Facebook Debugger']
  },
  {
    priority: 'متوسطة',
    task: 'تحسين سرعة التحميل',
    deadline: 'شهر',
    optimizations: ['Lazy Loading', 'Code Splitting', 'Image Optimization']
  },
  {
    priority: 'منخفضة',
    task: 'إضافة Blog أو معلومات إضافية',
    deadline: 'بعد شهر',
    benefit: 'محتوى طويل الذيل و backlinks'
  }
];

/**
 * موارد إضافية مهمة
 */
const ADDITIONAL_RESOURCES = {
  documentation: [
    'https://moz.com/beginners-guide-to-seo',
    'https://developers.google.com/search/docs',
    'https://schema.org/docs/schemas.html'
  ],
  tools: {
    analytics: 'Google Analytics 4',
    searchConsole: 'Google Search Console',
    monitoring: 'Bing Webmaster Tools'
  }
};

export default SEO_CHECKLIST;
export { SEO_TESTING_TIPS, NEXT_STEPS, ADDITIONAL_RESOURCES };
