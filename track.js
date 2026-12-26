// ربط الموقع بحملات ميتا وتيك توك. لا يُرسل الاسم أو الجوال أو الخدمة إلى أي منصة إعلانية.
(function () {
  var c = window.ARTEM || {}, w = window, d = document;
  if (c.metaPixel) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(w, d, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('set', 'autoConfig', false, c.metaPixel);   // يمنع القراءة التلقائية للأزرار والحقول
    w.fbq('init', c.metaPixel);
    w.fbq('trackSingle', c.metaPixel, 'PageView');
  }
  if (c.tiktokPixel) {
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var q = w[t] = w[t] || [];
      q.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      q.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
      for (var i = 0; i < q.methods.length; i++) q.setAndDefer(q, q.methods[i]);
      q.instance = function (t) { for (var e = q._i[t] || [], n = 0; n < q.methods.length; n++) q.setAndDefer(e, q.methods[n]); return e };
      q.load = function (e, n) { var r = 'https://analytics.tiktok.com/i18n/pixel/events.js'; q._i = q._i || {}; q._i[e] = []; q._i[e]._u = r; q._t = q._t || {}; q._t[e] = +new Date; q._o = q._o || {}; q._o[e] = n || {};
        var s = d.createElement('script'); s.type = 'text/javascript'; s.async = !0; s.src = r + '?sdkid=' + e + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(s, a) };
      q.load(c.tiktokPixel); q.page() }(w, d, 'ttq');
  }

  // مصدر الزيارة: يُحفظ أثناء الجلسة حتى يظهر مع طلب الحجز
  var q = new URLSearchParams(location.search), u = (q.get('utm_source') || '').toLowerCase(), src = '';
  if (q.has('ttclid') || /tik/.test(u)) src = 'تيك توك';
  else if (q.has('fbclid') || /facebook|instagram|meta|^(fb|ig)$/.test(u)) src = 'ميتا';
  else if (/snap/.test(u)) src = 'سناب شات';
  else if (q.has('gclid') || /google/.test(u)) src = 'قوقل';
  try { if (src) sessionStorage.setItem('artem_src', src); else src = sessionStorage.getItem('artem_src') || '' } catch (e) {}
  w.artemSource = src;

  var TT = { Lead: 'SubmitForm', Contact: 'Contact', CompleteRegistration: 'CompleteRegistration' };
  w.artemTrack = function (name, place) {
    (w.dataLayer = w.dataLayer || []).push({ event: 'artem_' + name.toLowerCase(), place: place });
    if (c.metaPixel && w.fbq) w.fbq('trackSingle', c.metaPixel, name);
    if (c.tiktokPixel && w.ttq) w.ttq.track(TT[name]);
  };
})();
