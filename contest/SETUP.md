# مسابقة «كل اثنين أمنية» — طريقة التشغيل

## الملفات
| الملف | الوظيفة |
|---|---|
| `index.html` | رابط المشاركة للعملاء (الاسم، المدينة، الجوال، الأمنية) |
| `draw.html` | رابط السحب للإدارة (محمي بكلمة سر) |
| `config.js` | رابط الخادم + قائمة الأمنيات والمدن (عدّلها بحرية) |
| `apps-script.gs` | الكود الذي يحفظ البيانات في Google Sheet |

## التشغيل (مرة واحدة، حوالي 5 دقائق)
1. افتح [sheets.new](https://sheets.new) وسمّ الملف مثلاً: «مسابقة كل اثنين أمنية».
2. من القائمة: **Extensions ← Apps Script**، احذف الكود الموجود والصق محتوى `apps-script.gs` كاملاً، ثم احفظ.
3. من الشريط الجانبي: **Project Settings ← Script Properties ← Add script property**
   - Property: `ADMIN_KEY`
   - Value: كلمة سر قوية (هي التي ستُدخلها في صفحة السحب)
4. **Deploy ← New deployment ← Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - اضغط Deploy ووافق على الصلاحيات.
5. انسخ رابط **Web app URL** (ينتهي بـ `/exec`) وضعه في `config.js` مكان `PASTE_APPS_SCRIPT_URL_HERE`.

## الروابط بعد النشر على GitHub Pages
- المشاركة: `https://artemclinicsa.github.io/website/contest/`
- السحب: `https://artemclinicsa.github.io/website/contest/draw.html`

## كيف يعمل
- كل مشاركة تُحفظ في ورقة «المشاركات» مع تاريخ سحب الاثنين الذي تدخله.
- الأسبوع = من الاثنين إلى الأحد، والسحب يوم الاثنين التالي. من يسجّل يوم الاثنين يدخل سحب الاثنين الذي يليه.
- يقدر نفس رقم الجوال يشارك مرة أخرى بعد 7 أيام من آخر تسجيل مقبول له.
- السحب عشوائي (crypto.getRandomValues)، وعند «اعتماد الفائز» يُحفظ في ورقة «الفائزون».
- خيار «استبعاد من فاز سابقاً» مفعّل افتراضياً.

## ملاحظة عند تعديل كود Apps Script
بعد أي تعديل: **Deploy ← Manage deployments ← Edit ← Version: New version** حتى يبقى الرابط نفسه.
