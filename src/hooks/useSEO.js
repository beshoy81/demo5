import { useEffect } from 'react';

/**
 * Hook لتحديث SEO meta tags والـ title ديناميكياً
 * @param {Object} config - إعدادات SEO
 * @param {string} config.title - عنوان الصفحة
 * @param {string} config.description - وصف الصفحة
 * @param {string} config.keywords - كلمات مفتاحية
 * @param {string} config.url - رابط الصفحة
 * @param {string} config.image - صورة الصفحة
 * @param {string} config.type - نوع الصفحة (website, article, etc)
 */
export const useSEO = ({
  title = 'منصة الشقق - ابحث عن شقق وغرف للإيجار',
  description = 'منصة البحث عن شقق وغرف للإيجار للطلاب والموظفين بأسعار منخفضة',
  keywords = 'شقق للإيجار, غرف للطلاب, شقق مفروشة',
  url = 'https://yoursite.com',
  image = '/og-image.png',
  type = 'website'
}) => {
  useEffect(() => {
    // تحديث title
    document.title = title;

    // تحديث أو إنشاء meta description
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords);

    // تحديث Open Graph tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:url', url);
    updateMetaTag('property', 'og:image', image);
    updateMetaTag('property', 'og:type', type);

    // تحديث Twitter Card tags
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', image);

    // تحديث canonical URL
    updateCanonicalURL(url);

    // Scroll to top عند تغيير الصفحة
    window.scrollTo(0, 0);
  }, [title, description, keywords, url, image, type]);
};

/**
 * دالة مساعدة لتحديث meta tag
 */
const updateMetaTag = (type, attribute, value) => {
  let tag = document.querySelector(`meta[${type}="${attribute}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(type, attribute);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
};


const updateCanonicalURL = (url) => {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
};
