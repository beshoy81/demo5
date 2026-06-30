/**
 * مثال على كيفية استخدام useSEO Hook في صفحة تسجيل الدخول
 * 
 * هذا الملف يوضح الطريقة الصحيحة لاستخدام الـ Hook
 * يمكنك نسخ هذا النمط إلى أي صفحة أخرى
 */

// import React from 'react';
// import { useSEO } from '../hooks/useSEO';
// import SEO_CONFIG from '../config/seoConfig';

// const Login = () => {
//   // استخدام useS EO Hook لتحديث meta tags الصفحة
//   useSEO(SEO_CONFIG.login);

//   return (
//     <div className="login-container">
//       {/* محتوى صفحة تسجيل الدخول */}
//       <h1>تسجيل الدخول</h1>
//       {/* ... باقي المحتوى ... */}
//     </div>
//   );
// };

// export default Login;

/**
 * 
 * أمثلة على الاستخدام في صفحات أخرى:
 * 
 * ============================================
 * 1. في صفحة الشقق (BrowseProperties):
 * ============================================
 * 
 * import { useSEO } from '../hooks/useSEO';
 * import SEO_CONFIG from '../config/seoConfig';
 * 
 * const BrowseProperties = () => {
 *   useSEO(SEO_CONFIG.browseProperties);
 *   return <div>محتوى الصفحة</div>;
 * };
 * 
 * 
 * ============================================
 * 2. في صفحة ديناميكية (PropertyDetails):
 * ============================================
 * 
 * import { useSEO } from '../hooks/useSEO';
 * import { useParams } from 'react-router-dom';
 * import { useEffect, useState } from 'react';
 * 
 * const PropertyDetails = () => {
 *   const { id } = useParams();
 *   const [property, setProperty] = useState(null);
 * 
 *   useEffect(() => {
 *     // جلب بيانات العقار من API
 *     fetchProperty(id);
 *   }, [id]);
 * 
 *   // تحديث SEO بناءً على بيانات العقار الديناميكية
 *   useSEO({
 *     title: `${property?.name} - للإيجار في ${property?.city} | منصة الشقق`,
 *     description: `شقة رائعة للإيجار في ${property?.city}، ${property?.government}. 
 *                    ${property?.numberOfBedrooms} غرفة، مساحة ${property?.size} متر مربع، 
 *                    السعر: ${property?.monthlyRent} جنيه/شهر. اعرض الصور والمرافق الآن!`,
 *     keywords: `شقة للإيجار, ${property?.city}, ${property?.government}, عقار, إيجار منخفض`,
 *     url: `https://yoursite.com/property/${id}`,
 *     image: property?.coverImageUrl,
 *     type: 'article'
 *   });
 * 
 *   return (
 *     <div>
 *       <h1>{property?.name}</h1>
 *       {/* محتوى التفاصيل */}
 *     </div>
 *   );
 * };
 * 
 * 
 * ============================================
 * 3. في صفحة تصفح الغرف (ViewBrowseRooms):
 * ============================================
 * 
 * import { useSEO } from '../hooks/useSEO';
 * import SEO_CONFIG from '../config/seoConfig';
 * 
 * const ViewBrowseRooms = () => {
 *   useSEO(SEO_CONFIG.browseRooms);
 *   return <div>قائمة الغرف المتاحة</div>;
 * };
 * 
 * 
 * ============================================
 * 4. في الصفحة الرئيسية (Home):
 * ============================================
 * 
 * import { useSEO } from '../hooks/useSEO';
 * import SEO_CONFIG from '../config/seoConfig';
 * 
 * const Home = () => {
 *   useSEO(SEO_CONFIG.home);
 *   return (
 *     <div>
 *       {/* محتوى الصفحة الرئيسية */}
 *     </div>
 *   );
 * };
 * 
 */

// ============================================
// ملاحظات مهمة:
// ============================================
// 
// 1. استيراد الـ Hook والـ Config في بداية الملف
// 2. استخدام useSEO في أعلى مكون الـ Component
// 3. تمرير معلومات SEO المناسبة للصفحة
// 4. للصفحات الديناميكية، تحديث SEO بناءً على البيانات المجلوبة
// 5. تأكد من تحديث الروابط (URLs) بشكل صحيح
// 6. استخدم صور عالية الجودة للـ Open Graph
//
// ============================================
