# تحسين SEO للمشروع - دليل الاستخدام

## 📋 تم تحسين SEO للمشروع بالطرق التالية:

### 1️⃣ **تحسينات ملف index.html**
- ✅ تحديث الـ Title الأساسي
- ✅ إضافة Meta Description محسّن
- ✅ إضافة Meta Keywords المناسبة
- ✅ إضافة Open Graph Tags (للمشاركة على وسائل التواصل)
- ✅ إضافة Twitter Card Tags
- ✅ إضافة Canonical URL
- ✅ إضافة Structured Data (Schema.org)

### 2️⃣ **إنشاء SEO Hook**
✅ ملف: `src/hooks/useSEO.js`
- Hook مخصص لتحديث meta tags ديناميكياً
- يدعم تحديث الـ title و meta description و keywords
- يدعم Open Graph و Twitter tags
- يحدّث canonical URL تلقائياً

### 3️⃣ **ملف SEO Config المركزي**
✅ ملف: `src/config/seoConfig.js`
- يحتوي على معلومات SEO لكل صفحة
- معايير موحدة وسهلة التحديث
- يتضمن title و description و keywords لكل صفحة

### 4️⃣ **ملفات محركات البحث**
- ✅ `robots.txt`: لتوجيه محركات البحث
- ✅ `sitemap.xml`: خريطة الموقع

---

## 🚀 **كيفية الاستخدام**

### **في أي صفحة، أضف الكود التالي:**

```jsx
import { useSEO } from '../hooks/useSEO';
import SEO_CONFIG from '../config/seoConfig';

const YourPage = () => {
  // تحديث SEO للصفحة
  useSEO(SEO_CONFIG.browseProperties);

  return (
    <div>
      {/* محتوى الصفحة */}
    </div>
  );
};
```

### **لصفحات ديناميكية (مثل تفاصيل العقار):**

```jsx
import { useSEO } from '../hooks/useSEO';
import { useParams } from 'react-router-dom';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    // جلب بيانات العقار
  }, []);

  // تحديث SEO بناءً على بيانات العقار
  useSEO({
    title: `${property?.name} - للإيجار | منصة الشقق`,
    description: `شقة رائعة للإيجار في ${property?.city} بسعر ${property?.monthlyRent} جنيه. شاهد الصور والمرافق والتفاصيل الكاملة`,
    keywords: `شقة للإيجار, ${property?.city}, ${property?.government}, إيجار`,
    url: `https://yoursite.com/property/${id}`,
    image: property?.coverImageUrl,
    type: 'article'
  });

  return (
    <div>{/* محتوى الصفحة */}</div>
  );
};
```

---

## ✨ **أفضل الممارسات**

### **للعناوين (Titles):**
- الحد الأقصى: 60 حرف
- يجب أن تكون وصفية وتحتوي على الكلمة المفتاحية الرئيسية
- مثال: "شقق للإيجار في القاهرة - أفضل الأسعار | منصة الشقق"

### **للأوصاف (Descriptions):**
- الحد الأقصى: 160 حرف
- يجب أن تشجع على النقر
- تحتوي على Call-to-Action

### **للكلمات المفتاحية:**
- 5-10 كلمات مفتاحية فقط
- يجب أن تكون ذات صلة بالمحتوى
- تجنب الحشو الزائد

---

## 🔍 **الكلمات المفتاحية الرئيسية للمشروع:**

### **الكلمات الرئيسية:**
- شقق للإيجار
- غرف للطلاب
- سكن طلابي
- شقق مفروشة
- إيجار الشقق
- بحث شقق أونلاين
- أرخص الشقق
- عقارات مصر

### **كلمات محددة حسب المدينة:**
- شقق للإيجار في القاهرة
- غرف للطلاب في الإسكندرية
- عزبة طلابية بأسعار منخفضة
- شقق مفروشة جاهزة للسكن

---

## 📊 **معلومات Structured Data المدرجة**

تم إضافة Schema.org البيانات المنظمة من نوع:
- `RealEstateAgent` للمنصة الرئيسية
- يمكن إضافة `Apartment` و `Room` لكل عقار

---

## 🔧 **تحديث الروابط المهمة**

تأكد من تحديث الروابط التالية في الملفات:
- استبدل `https://yoursite.com` برابطك الفعلي
- حدّث روابط وسائل التواصل الاجتماعي
- تأكد من تحديث صور OG الصحيحة

---

## 📱 **التحسينات المضافة**

✅ Meta tags كاملة ومحسّنة
✅ Open Graph tags للمشاركة الاجتماعية
✅ Twitter Card tags
✅ Structured Data (Schema.org)
✅ Canonical URLs
✅ robots.txt و sitemap.xml
✅ Hook مخصص لتحديث SEO ديناميكياً
✅ ملف config مركزي لسهولة التحديث
✅ دعم اللغة العربية الكامل

---

## 🎯 **الخطوات التالية**

1. ✅ تحديث روابط الموقع في SEO config
2. ✅ تحديث صور Open Graph
3. ✅ إضافة useSEO hook في الصفحات الرئيسية
4. ✅ اختبار باستخدام:
   - [Google Search Console](https://search.google.com/search-console)
   - [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
   - [Twitter Card Validator](https://cards-dev.twitter.com/validator)

---

**تم تحسين SEO المشروع بنجاح! 🎉**
