// إعدادات موقع عيادات أرتيم. كل ما يتغير في الموقع موجود هنا.
window.ARTEM = {
  whatsapp: '966920012479',      // رقم العيادة الذي تصله طلبات الحجز (بدون + أو أصفار)
  phone: '920012479',
  instagram: 'artemclinic',

  // الحملات: رقم البكسل فقط، واتركه فارغاً لإيقافه
  metaPixel: '444699901522324',
  tiktokPixel: 'DCOEUL3C77U2560AQ1H0',

  // تقييمات خرائط قوقل: مفتاح Maps JavaScript API مقيّد بنطاق الموقع + معرّف المكان
  mapLink: 'https://maps.app.goo.gl/3RuqJNzXAnJbV9Js8', // صفحة العيادة على الخرائط
  mapsKey: '',
  placeId: 'ChIJ6xOpHoPtgRURipvzCPy09Dw',
  showReviewText: true,          // true يعرض نصوص تعليقات المراجعين، false يعرض التقييم العام فقط

  caresUrl: 'https://script.google.com/macros/s/AKfycbynCy87oyUBUgxiBMA7SZjBXvri-aJhu-jwAsXskehKrGxMOrPbSSCkyfpmFnFLT0DRDA/exec', // رابط Artem Cares، ومنه تُقرأ التعليقات المعتمدة

  services: [
    { name: 'الأسنان', items: ['تنظيف الأسنان', 'تقويم الأسنان', 'التقويم الشفاف', 'علاج العصب', 'استشارة أسنان'] },
    { name: 'الجلدية', items: ['استشارة جلدية', 'تنظيف البشرة', 'التقشير البارد', 'الفراكشنال', 'الليزر', 'إزالة التاتو'] },
    { name: 'التجميل', items: ['استشارة تجميل', 'الفيلر', 'البوتكس', 'إبر النضارة', 'الشد المائي', 'التشقير'] }
  ]
};
