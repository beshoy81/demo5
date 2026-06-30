/**
 * ملف تكوين SEO المركزي
 * يحتوي على معلومات SEO لكل صفحة في التطبيق
 */

const SEO_CONFIG = {
  // الصفحة الرئيسية
  home: {
    title: 'منصة الشقق - ابحث عن شقق وغرف للإيجار للطلاب والموظفين',
    description: 'منصة البحث الأولى عن شقق وغرف للإيجار للطلاب والموظفين. اعثر على الشقة المثالية بأسعار منخفضة وسهلة التأجير. احصل على أفضل العروض اليوم!',
    keywords: 'شقق للإيجار, غرف للطلاب, شقق مفروشة, سكن طلابي, إيجار شقق, أرخص الشقق, بحث شقق أونلاين',
    url: 'https://yoursite.com/home',
    image: '/og-image-home.png',
    type: 'website'
  },

  // صفحة الشقق
  browseProperties: {
    title: 'جميع الشقق المتاحة للإيجار - منصة الشقق',
    description: 'تصفح آلاف الشقق المتاحة للإيجار في جميع المدن. فلتر حسب السعر والموقع والمرافق. ابحث عن شقتك المثالية الآن!',
    keywords: 'شقق للإيجار, بحث شقق, أرخص الشقق, شقق مفروشة, شقق للطلاب, إيجار شقق',
    url: 'https://yoursite.com/BrowseProperties',
    image: '/og-image-properties.png',
    type: 'website'
  },

  // صفحة الغرف
  browseRooms: {
    title: 'غرف للإيجار - ابحث عن غرفة مثالية للطلاب والموظفين',
    description: 'اعثر على الغرفة المثالية في شقة مشتركة. غرف مفروشة بأسعار منخفضة آمنة وموثوقة. بحث سهل عن غرفتك المثالية!',
    keywords: 'غرف للإيجار, غرف للطلاب, غرف مشتركة, غرف مفروشة, سكن طلابي, إيجار غرفة',
    url: 'https://yoursite.com/ViewBrowseRooms',
    image: '/og-image-rooms.png',
    type: 'website'
  },

  // صفحة تفاصيل الشقة
  propertyDetails: {
    title: 'تفاصيل الشقة - منصة الشقق',
    description: 'شقة للإيجار مع جميع المرافق والتفاصيل الكاملة. اعرض الصور والسعر والموقع والمراجعات',
    keywords: 'شقة للإيجار, تفاصيل العقار, صور الشقة, سعر الإيجار, المرافق',
    url: 'https://yoursite.com/property-details',
    image: '/og-image-property.png',
    type: 'article'
  },

  // صفحة تفاصيل الغرفة
  roomDetails: {
    title: 'تفاصيل الغرفة - منصة الشقق',
    description: 'غرفة للإيجار مع جميع المعلومات والتفاصيل الكاملة. اعرض الصور والسعر والموقع والمراجعات',
    keywords: 'غرفة للإيجار, تفاصيل الغرفة, صور الغرفة, سعر الإيجار',
    url: 'https://yoursite.com/room-details',
    image: '/og-image-room.png',
    type: 'article'
  },

  // صفحة تسجيل الدخول
  login: {
    title: 'تسجيل الدخول - منصة الشقق',
    description: 'سجّل الدخول إلى حسابك في منصة الشقق. احصل على إمكانية البحث المتقدمة والحفظ المفضل',
    keywords: 'تسجيل دخول, حساب شخصي, منصة الشقق',
    url: 'https://yoursite.com/login',
    image: '/og-image.png',
    type: 'website'
  },

  // صفحة التسجيل
  register: {
    title: 'إنشاء حساب جديد - منصة الشقق',
    description: 'انضم إلينا الآن وابدأ البحث عن شقتك المثالية. تسجيل مجاني وسهل في دقائق معدودة',
    keywords: 'تسجيل جديد, إنشاء حساب, منصة الشقق, التسجيل المجاني',
    url: 'https://yoursite.com/register',
    image: '/og-image.png',
    type: 'website'
  },

  // صفحة الملف الشخصي
  profile: {
    title: 'الملف الشخصي - منصة الشقق',
    description: 'عرض وتحرير معلومات حسابك الشخصي. إدارة حفظاتك والمفضلات الخاصة بك',
    keywords: 'ملف شخصي, حسابي, معلومات شخصية, تفضيلاتي',
    url: 'https://yoursite.com/profile',
    image: '/og-image.png',
    type: 'website'
  },

  // صفحة إضافة عقار جديد
  addProperty: {
    title: 'أضف عقارك - منصة الشقق',
    description: 'أضف شقتك أو غرفتك على منصة الشقق وابدأ الحصول على استفسارات من المستأجرين',
    keywords: 'أضف عقار, نشر شقة, إضافة غرفة, تأجير عقار',
    url: 'https://yoursite.com/add-property',
    image: '/og-image.png',
    type: 'website'
  },

  // صفحة المفضلات
  saved: {
    title: 'الشقق المحفوظة - منصة الشقق',
    description: 'شاهد الشقق والغرف التي حفظتها. احفظ الوحدات التي تعجبك وقارنها بسهولة',
    keywords: 'المفضلات, الشقق المحفوظة, عروضي المفضلة',
    url: 'https://yoursite.com/saved',
    image: '/og-image.png',
    type: 'website'
  }
};

export default SEO_CONFIG;
