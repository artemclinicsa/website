/**
 * مسابقة "اثنين أرتيم" — عيادات أرتيم
 * Google Apps Script backend: يحفظ المشاركات في Google Sheet ويخدم صفحة السحب.
 *
 * التركيب (مرة واحدة):
 * 1) أنشئ Google Sheet جديد ← Extensions ← Apps Script ← الصق هذا الملف كاملاً.
 * 2) Project Settings ← Script Properties ← أضف خاصية:  ADMIN_KEY = كلمة سر قوية لصفحة السحب.
 * 3) Deploy ← New deployment ← Web app:
 *      Execute as: Me   |   Who has access: Anyone
 * 4) انسخ رابط الـ Web app (ينتهي بـ /exec) وضعه في contest/config.js
 */

var TZ = 'Asia/Riyadh';
var ENTRIES = 'المشاركات';
var WINNERS = 'الفائزون';
var REPEAT_DAYS = 7; // يقدر نفس الرقم يشارك مرة أخرى بعد هذا العدد من الأيام

function adminKey_() {
  return PropertiesService.getScriptProperties().getProperty('ADMIN_KEY') || '';
}

function sheet_(name, header) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange('A:Z').setNumberFormat('@'); // نص، حتى لا يحذف الصفر من رقم الجوال
  }
  return sh;
}
function entriesSheet_() {
  return sheet_(ENTRIES, ['وقت التسجيل', 'سحب يوم الاثنين', 'الاسم', 'المدينة', 'الجوال', 'الأمنية', 'موافقة التواصل']);
}
function winnersSheet_() {
  return sheet_(WINNERS, ['وقت الاعتماد', 'سحب يوم الاثنين', 'الاسم', 'المدينة', 'الجوال', 'الأمنية']);
}

/** المشاركة تدخل سحب يوم الاثنين القادم (مشاركات يوم الاثنين تذهب للاثنين الذي يليه). */
function drawKey_(d) {
  var dow = Number(Utilities.formatDate(d, TZ, 'u')); // 1 = الاثنين ... 7 = الأحد
  var next = new Date(d.getTime() + (8 - dow) * 86400000);
  return Utilities.formatDate(next, TZ, 'yyyy-MM-dd');
}

/** أول يوم يقدر فيه الرقم يشارك مرة أخرى، من تاريخ تسجيله. */
function nextAllowed_(time) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(time);
  return m ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3] + REPEAT_DAYS)).toISOString().slice(0, 10) : '';
}

function normPhone_(p) {
  p = String(p || '')
    .replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); })
    .replace(/[۰-۹]/g, function (c) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c); })
    .replace(/\D/g, '');
  if (p.indexOf('00966') === 0) p = p.slice(5);
  else if (p.indexOf('966') === 0) p = p.slice(3);
  if (p.length === 9 && p.charAt(0) === '5') p = '0' + p;
  return /^05\d{8}$/.test(p) ? p : '';
}

function clean_(s, max) {
  // يمنع حقن الصيغ في الشيت ويقص الطول
  s = String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function rows_(sh) {
  var v = sh.getDataRange().getValues();
  v.shift();
  return v;
}

// نكتب القيم كنص ثابت (الصفر في الجوال يبقى، والتاريخ لا يتحوّل)
function txt_(v) { return "'" + v; }

// نقرأ الصف بشكل موحّد حتى لو حوّل Google Sheets القيم لتاريخ أو رقم
function cell_(v, fmt) { return v instanceof Date ? Utilities.formatDate(v, TZ, fmt) : String(v); }
function row_(r) {
  return {
    time: cell_(r[0], 'yyyy-MM-dd HH:mm:ss'), draw: cell_(r[1], 'yyyy-MM-dd'),
    name: String(r[2]), city: String(r[3]), phone: normPhone_(r[4]) || String(r[4]), wish: String(r[5])
  };
}

function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_request' }); }

  if (body.action === 'winner') return saveWinner_(body);

  var name = clean_(body.name, 80);
  var city = clean_(body.city, 60);
  var wish = clean_(body.wish, 120);
  var phone = normPhone_(body.phone);
  if (body.website) return json_({ ok: true }); // حقل فخ للبوتات
  if (name.length < 2 || !city || !wish) return json_({ ok: false, error: 'missing' });
  if (!phone) return json_({ ok: false, error: 'phone' });
  if (body.consent !== true) return json_({ ok: false, error: 'consent' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var now = new Date();
    var key = drawKey_(now);
    var today = Utilities.formatDate(now, TZ, 'yyyy-MM-dd');
    var sh = entriesSheet_();
    var next = '';
    rows_(sh).map(row_).forEach(function (x) {
      if (x.phone !== phone) return;
      var d = nextAllowed_(x.time) || (x.draw === key ? key : '');
      if (d > next) next = d;
    });
    if (today < next) return json_({ ok: false, error: 'duplicate', draw: key, next: next });
    sh.appendRow([txt_(Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm:ss')), txt_(key), name, city, txt_(phone), wish, 'نعم']);
    return json_({ ok: true, draw: key });
  } finally {
    lock.releaseLock();
  }
}

function saveWinner_(b) {
  if (!adminKey_() || b.key !== adminKey_()) return json_({ ok: false, error: 'unauthorized' });
  var w = b.winner || {};
  winnersSheet_().appendRow([
    txt_(Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss')),
    txt_(clean_(b.draw, 10)), clean_(w.name, 80), clean_(w.city, 60), txt_(normPhone_(w.phone)), clean_(w.wish, 120)
  ]);
  return json_({ ok: true });
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action !== 'entries') return json_({ ok: true, service: 'artem-wish-contest' });
  if (!adminKey_() || p.key !== adminKey_()) return json_({ ok: false, error: 'unauthorized' });

  var entries = rows_(entriesSheet_()).map(row_);
  var winners = rows_(winnersSheet_()).map(row_);
  return json_({ ok: true, today: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), entries: entries, winners: winners });
}
