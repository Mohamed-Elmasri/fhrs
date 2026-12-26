"""يبني ملفات موقع fhrs.mdarej.com من ملفات «موسوعة الحنابلة» المنشورة (النسخة المقسّمة).

الاستعمال:
    python3 tools/build_site.py [مجلد_المصدر]

المصدر الافتراضي: src/ وفيه ملفات المنشور كما هي:
index.html data.js data_mk.js map.js himg.js app.js data_mk2.js mk2.js

الفروق بين نسخة المشاركة ونسخة الموقع:
- خطوط ثمانية وأرقام MDig من fonts/site-fonts.css (رخصتها لا تسمح بنشرها برابط مشاركة).
- خطوط طباعة البطاقة من fonts/*.ttf بدل أصول الـ artifact (/_blob/<id>).
- رأس الصفحة: viewport وأيقونة الموقع وصورة المشاركة.
"""
import os, re, sys, shutil, hashlib, gzip
try:
    import brotli
except ImportError:
    brotli = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, 'src')
JS = ['data.js', 'dabt.js', 'data_mk.js', 'map.js', 'himg.js', 'app.js', 'data_mk2.js', 'mk2.js', 'pilot_pre.js', 'pilot_ed.js', 'pilot.js']
FONT_IDS = {
    '23542bfd6f9abdc630bb58fb2ea3b1bc': 'Amiri-Regular.ttf',
    '298a622411821fd2c17633875851c0b5': 'Amiri-Bold.ttf',
    '2137d035b3917d9d6e238b65d0268692': 'IBMPlexSansArabic-Regular.ttf',
    '803a68fe28582580560cf91879d84fdb': 'IBMPlexSansArabic-SemiBold.ttf',
    '3d0157a77770add0f4209029284c6579': 'IBMPlexSansArabic-Bold.ttf',
}
HEAD = '''<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="موسوعة الحنابلة: أعلام المذهب الحنبلي وكتبه وشجرة متونه وفهارسه.">
<meta property="og:title" content="موسوعة الحنابلة">
<meta property="og:image" content="og.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="fonts/site-fonts.css">
'''

def main():
    for f in ['index.html'] + JS:
        if not os.path.exists(os.path.join(SRC, f)) and f not in ('data_mk2.js', 'mk2.js', 'pilot_pre.js', 'pilot_ed.js', 'pilot.js'):
            sys.exit('ناقص: ' + f)
    html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
    if '<meta charset' not in html[:300]:
        html = '<!DOCTYPE html>\n<meta charset="utf-8">\n' + html
    if 'fonts/site-fonts.css' not in html:
        i = html.find('</title>')
        html = html[:i + 8] + '\n' + HEAD + html[i + 8:]
    for f in JS:
        p = os.path.join(SRC, f)
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        if f == 'app.js':
            s = s.replace('CPF={libs:null,fonts:null,base:"/_blob/"}', 'CPF={libs:null,fonts:null,base:"fonts/"}')
            for k, v in FONT_IDS.items(): s = s.replace('"%s"' % k, '"%s"' % v)
            assert 'base:"fonts/"' in s, 'لم يُستبدل مسار الخطوط'
        if p != os.path.join(ROOT, f):
            open(os.path.join(ROOT, f), 'w', encoding='utf-8').write(s)
    # رقم إصدار لكل ملف (من بصمة محتواه) حتى لا يعرض المتصفح نسخة قديمة بعد التحديث
    for f in JS:
        p = os.path.join(ROOT, f)
        if os.path.exists(p):
            h = hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
            html = re.sub(r'src="%s(\?v=\w+)?"' % re.escape(f), 'src="%s?v=%s"' % (f, h), html)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(html)
    compress()
    print('تم بناء الموقع في', ROOT)

def compress():
    """نسخ مضغوطة مسبقاً من ملفات JS (f.js.gz دائماً، وf.js.br إن وُجدت وحدة brotli) يرسلها .htaccess بدل الأصل
    للمتصفح الذي يقبلها. للمعاينة المحلية فقط: هي في .gitignore، ويولّدها tools/deploy.sh على الخادم عند النشر."""
    for f in JS:
        p = os.path.join(ROOT, f)
        if not os.path.exists(p): continue
        raw = open(p, 'rb').read()
        with open(p + '.gz', 'wb') as o:
            o.write(gzip.compress(raw, 9, mtime=0))
        if brotli:
            # جودة ٩ سريعة للمعاينة (ثوانٍ)؛ الخادم يضغط بجودة ١٠ إن وُجدت أداة brotli فيه
            open(p + '.br', 'wb').write(brotli.compress(raw, quality=9, lgwin=24))
        elif os.path.exists(p + '.br'):
            os.remove(p + '.br')  # لا تبقى نسخة قديمة تخالف الأصل

if __name__ == '__main__':
    main()
