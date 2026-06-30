/**
 * نماذج Structured Data - JSON-LD
 * تستخدم schema.org للبيانات المنظمة
 * 
 * يمكن دمج هذه البيانات في الصفحات الديناميكية
 */

/**
 * نموذج Apartment (شقة)
 * استخدم هذا للعقارات الكاملة
 */
export const apartmentSchema = (property) => ({
  "@context": "https://schema.org",
  "@type": "Apartment",
  "name": property.name || "شقة للإيجار",
  "description": property.description || "شقة مفروشة متكاملة",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": property.street || "",
    "addressLocality": property.city || "القاهرة",
    "addressRegion": property.government || "مصر",
    "postalCode": property.postalCode || "",
    "addressCountry": "EG"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": property.latitude || "30.0444",
    "longitude": property.longitude || "31.2357"
  },
  "image": property.coverImageUrl || "",
  "priceRange": `${property.monthlyRent || "1000"}`,
  "priceCurrency": "EGP",
  "amenityFeature": [
    property.wifi && { "@type": "Text", "name": "WiFi" },
    property.furnished && { "@type": "Text", "name": "Furnished" },
    property.parking && { "@type": "Text", "name": "Parking" },
    property.airConditioning && { "@type": "Text", "name": "Air Conditioning" }
  ].filter(Boolean),
  "numberOfRooms": property.numberOfBedrooms || 1,
  "numberOfBathroomsUnitComplete": property.numberOfGuestBathrooms || 1,
  "floorSize": {
    "@type": "QuantitativeValue",
    "unitCode": "MTK",
    "value": property.size || "120"
  },
  "availableFrom": property.availableFrom || new Date().toISOString(),
  "url": `https://yoursite.com/property/${property.id}`,
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": property.rating || "4.5",
    "ratingCount": property.ratingCount || "10"
  },
  "review": property.reviews?.map(review => ({
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating
    },
    "reviewBody": review.comment,
    "author": {
      "@type": "Person",
      "name": review.authorName
    },
    "datePublished": review.date
  })) || []
});

/**
 * نموذج Room (غرفة في شقة مشتركة)
 * استخدم هذا للغرف الفردية
 */
export const roomSchema = (room, property) => ({
  "@context": "https://schema.org",
  "@type": "Room",
  "name": room.roomName || "غرفة للإيجار",
  "description": room.description || "غرفة مفروشة في شقة مشتركة",
  "image": room.coverImageUrl || property.coverImageUrl || "",
  "containedInPlace": {
    "@type": "Apartment",
    "name": property.name,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": property.street || "",
      "addressLocality": property.city || "القاهرة",
      "addressRegion": property.government || "مصر",
      "addressCountry": "EG"
    }
  },
  "offers": {
    "@type": "Offer",
    "price": room.month_rent || "1000",
    "priceCurrency": "EGP",
    "availability": "https://schema.org/InStock",
    "url": `https://yoursite.com/room/${room.id}`,
    "priceValidUntil": new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  "amenityFeature": [
    room.hasWifi && { "@type": "Text", "name": "WiFi" },
    room.furnished && { "@type": "Text", "name": "Furnished" },
    room.ac && { "@type": "Text", "name": "Air Conditioning" }
  ].filter(Boolean),
  "floorSize": {
    "@type": "QuantitativeValue",
    "unitCode": "MTK",
    "value": room.size || "20"
  },
  "url": `https://yoursite.com/room/${room.id}`,
  "aggregateRating": room.rating ? {
    "@type": "AggregateRating",
    "ratingValue": room.rating,
    "ratingCount": room.ratingCount || "5"
  } : undefined
});

/**
 * نموذج LocalBusiness (عقار محلي)
 * استخدم هذا للعقارات التي لها معلومات الاتصال
 */
export const localBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "منصة الشقق",
  "image": "/logo.png",
  "description": "منصة البحث الرائدة عن شقق وغرف للإيجار للطلاب والموظفين",
  "telephone": "+201234567890",
  "email": "support@staymatch.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "شارع الجمهورية",
    "addressLocality": "القاهرة",
    "addressRegion": "مصر",
    "postalCode": "11111",
    "addressCountry": "EG"
  },
  "url": "https://yoursite.com",
  "sameAs": [
    "https://www.facebook.com/staymatch",
    "https://www.instagram.com/staymatch",
    "https://www.twitter.com/staymatch"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "250"
  }
});

/**
 * نموذج SearchAction (إجراء بحث)
 * يسمح لمحركات البحث بالبحث مباشرة من صفحة النتائج
 */
export const searchActionSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://yoursite.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://yoursite.com/search?query={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
});

/**
 * نموذج BreadcrumbList (مسار التنقل)
 * يظهر في نتائج البحث
 */
export const breadcrumbSchema = (breadcrumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

/**
 * نموذج Organization (الشركة)
 * معلومات عامة عن الشركة
 */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "منصة الشقق",
  "description": "منصة البحث عن شقق وغرف للإيجار للطلاب",
  "url": "https://yoursite.com",
  "logo": "https://yoursite.com/logo.png",
  "sameAs": [
    "https://www.facebook.com/staymatch",
    "https://www.instagram.com/staymatch",
    "https://www.twitter.com/staymatch",
    "https://www.linkedin.com/company/staymatch"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "telephone": "+201234567890",
    "email": "support@staymatch.com",
    "availableLanguage": ["ar", "en"]
  },
  "foundingDate": "2023-01-01",
  "foundingLocation": "القاهرة، مصر",
  "numberOfEmployees": "50-100"
});

/**
 * دالة مساعدة لتحويل Schema إلى JSON-LD
 * @param {Object} schema - الـ schema object
 * @returns {string} JSON-LD string
 */
export const schemaToJSONLD = (schema) => {
  return JSON.stringify(schema, (key, value) => {
    // إزالة قيم undefined
    if (value === undefined) {
      return undefined;
    }
    return value;
  }, 2);
};

/**
 * دالة لإدراج schema في رأس الصفحة
 * استخدمها في useEffect للصفحات الديناميكية
 * 
 * @example
 * useEffect(() => {
 *   insertSchemaInHead(apartmentSchema(propertyData));
 * }, [propertyData]);
 */
export const insertSchemaInHead = (schema) => {
  // إزالة أي script سابق
  const existingScript = document.querySelector('script[type="application/ld+json"]');
  if (existingScript) {
    existingScript.remove();
  }

  // إنشاء script جديد
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.innerHTML = schemaToJSONLD(schema);
  document.head.appendChild(script);
};

/**
 * مثال على الاستخدام:
 * 
 * import { apartmentSchema, insertSchemaInHead } from '../config/structuredData';
 * 
 * const PropertyDetails = () => {
 *   const [property, setProperty] = useState(null);
 * 
 *   useEffect(() => {
 *     // جلب البيانات...
 *     if (property) {
 *       insertSchemaInHead(apartmentSchema(property));
 *     }
 *   }, [property]);
 * 
 *   return <div>...</div>;
 * };
 */
