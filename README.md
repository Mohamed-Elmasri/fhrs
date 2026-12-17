# موسوعة الحنابلة: موقع fhrs.mdarej.com

ملفات الموقع المنشور على https://fhrs.mdarej.com، مبنية من النسخة المقسّمة للموسوعة على Claude.

## التحديث
1. ضع ملفات المنشور الجديدة في `src/`.
   الملفات: index.html، data.js، data_mk.js، map.js، himg.js، app.js، data_mk2.js، mk2.js، pilot_pre.js، pilot_ed.js، pilot.js.
2. شغّل `python3 tools/build_site.py`، فيكتب ملفات الموقع في جذر المستودع.
3. اعمل commit وpush إلى `main`.
4. النشر تلقائي: مهمة Cron على السيرفر تشغّل `~/fhrs-autodeploy.sh` كل ١٠ دقائق (وStaging عند الدقائق ٥، ١٥، ٢٥…)، فتسحب main إن جدّ فيه commit وتنفّذ `.cpanel.yml`، وتكتب ما تفعله في `~/fhrs-autodeploy.log`.
   وللنشر اليدوي: في cPanel، افتح Git Version Control، ثم المستودع fhrs، ثم Pull or Deploy. اضغط Update from Remote، ثم Deploy HEAD Commit.
   ملف `.cpanel.yml` ينسخ الملفات إلى `/home4/mmelmasri/fhrs.mdarej.com`.

## الربط
- **مستودع cPanel:** `/home4/mmelmasri/repositories/fhrs`، مستنسخ من `git@github-fhrs:Mohamed-Elmasri/fhrs.git`.
- **مفتاح النشر:** `~/.ssh/fhrs_deploy` على السيرفر، ومضاف Deploy key للقراءة فقط في GitHub.
- **ما لا يُرفع إلى المستودع:** ملفات `favicon*` و`apple-touch-icon.png` و`og.jpg` موجودة على السيرفر من قبل، ولا تمسّها عملية النشر.
