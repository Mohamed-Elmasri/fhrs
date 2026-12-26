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
import os, re, sys, shutil, hashlib, gzip, json
try:
    import brotli
except ImportError:
    brotli = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, 'src')
# data.js يبقى أصل البيانات في المستودع (تكتبه أدوات أخرى)، ومنه يُولَّد data_core.js وdata_full.js (انظر split_data)
JS = ['data_core.js', 'data_full.js', 'dabt.js', 'data_mk.js', 'map.js', 'himg.js', 'app.js', 'data_mk2.js', 'mk2.js', 'pilot_pre.js', 'pilot_ed.js', 'pilot.js']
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
    for f in ['index.html', 'data.js'] + JS[2:]:
        if not os.path.exists(os.path.join(SRC, f)) and f not in ('data_mk2.js', 'mk2.js', 'pilot_pre.js', 'pilot_ed.js', 'pilot.js'):
            sys.exit('ناقص: ' + f)
    html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()
    if '<meta charset' not in html[:300]:
        html = '<!DOCTYPE html>\n<meta charset="utf-8">\n' + html
    if 'fonts/site-fonts.css' not in html:
        i = html.find('</title>')
        html = html[:i + 8] + '\n' + HEAD + html[i + 8:]
    for f in ['data.js'] + JS[2:]:
        p = os.path.join(SRC, f)
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        if f == 'app.js':
            s = s.replace('CPF={libs:null,fonts:null,base:"/_blob/"}', 'CPF={libs:null,fonts:null,base:"fonts/"}')
            for k, v in FONT_IDS.items(): s = s.replace('"%s"' % k, '"%s"' % v)
            assert 'base:"fonts/"' in s, 'لم يُستبدل مسار الخطوط'
        if p != os.path.join(ROOT, f):
            open(os.path.join(ROOT, f), 'w', encoding='utf-8').write(s)
    split_data()
    # الصفحة تحمّل data_core.js أولاً، وهو يحمّل data_full.js (المذكور في data-full) بعد ظهور القوائم
    html = re.sub(r'<script src="data\.js(\?v=\w+)?"></script>', '<script src="data_core.js" data-full="data_full.js"></script>', html)
    assert 'src="data_core.js' in html and 'data-full="data_full.js' in html, 'لا يوجد وسم data_core.js في index.html'
    # رقم إصدار لكل ملف (من بصمة محتواه) حتى لا يعرض المتصفح نسخة قديمة بعد التحديث
    for f in JS:
        p = os.path.join(ROOT, f)
        if os.path.exists(p):
            h = hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
            html = re.sub(r'(src|data-full)="%s(\?v=\w+)?"' % re.escape(f), r'\1="%s?v=%s"' % (f, h), html)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(html)
    compress()
    print('تم بناء الموقع في', ROOT)

# ===== تقسيم البيانات: نواة صغيرة تُعرض بها القوائم، وبقية التراجم والترجمة الجامعة تُحمَّل بعدها =====
# ما تقرؤه الصفحة من BIO عند البدء وفي القوائم والتصفية والبحث (app.js): fn، ومعرّفات الشيوخ والتلاميذ t[].r وst[].r،
# وبلد المولد والوفاة x.bi وx.de (place_norm أو place)، والكنية x.kn، ووجود الترجمة الموسّعة x،
# والخلاف في سنة الوفاة (x.df[].field فيه «وفا»)، والأسرة العلمية (x.fam[].sc). كل ما سواه في data_full.js.
FULL_PART = 2000000  # حجم تقريبي لكل جزء JSON في data_full.js (يُقرأ كل جزء في مهمة مستقلة)

def _js_str(s):
    """نص JSON داخل سلسلة JS بين علامتي ' (يقرؤها JSON.parse)."""
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\u2028', '\\u2028').replace('\u2029', '\\u2029') + "'"

def _jd(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))

def _place(o):
    """ما يقرؤه cityOf من x.bi أو x.de: place_norm وإلا place."""
    if not isinstance(o, dict): return None
    if o.get('place_norm'): return {'place_norm': o['place_norm']}
    if o.get('place'): return {'place': o['place']}
    return None

def _slim(e):
    o = {}
    if 'fn' in e: o['fn'] = e['fn']
    for k in ('t', 'st'):
        r = [{'r': t['r']} for t in (e.get(k) or []) if isinstance(t, dict) and t.get('r')]
        if r: o[k] = r
    x = e.get('x')
    if x is not None and x is not False and x != 0 and x != '':
        sx = {}
        if isinstance(x, dict):
            for k in ('bi', 'de'):
                p = _place(x.get(k))
                if p: sx[k] = p
            df = [d for d in (x.get('df') or []) if isinstance(d, dict) and 'وفا' in str(d.get('field') or '')]
            if df: sx['df'] = [{'field': df[0]['field']}]
            fam = [f for f in (x.get('fam') or []) if isinstance(f, dict) and f.get('sc')]
            if fam: sx['fam'] = [{'sc': fam[0]['sc']}]
            if 'kn' in x: sx['kn'] = x['kn']
        o['x'] = sx
    return o

def _parts(d):
    """أجزاء من قاموس بترتيب مفاتيحه، كل جزء نحو FULL_PART."""
    out, cur, n = [], {}, 0
    for k, v in d.items():
        cur[k] = v; n += len(_jd(v))
        if n >= FULL_PART: out.append(cur); cur, n = {}, 0
    if cur: out.append(cur)
    return out

LOADER = r"""
/* ===== تحميل البيانات الكاملة (data_full.js) بعد ظهور القوائم =====
   fhrsFull وعد يتحقق حين تكتمل BIO وJAM. fhrsFull.start() يبدأ التحميل مرة واحدة ويعيد وعد هذه المحاولة
   (يُرفض إن تعذّر التحميل، ويعيد start() بعدها المحاولة). مكان الملف في data-full بوسم هذا الملف، وإلا data_full.js بجانبه. */
let JAM;
window.fhrsFull=(function(){
  const me=document.currentScript,src=new URL((me&&me.dataset.full)||"data_full.js",(me&&me.src)||location.href).href;
  let run=null,ok;const P=new Promise(a=>{ok=a});P.done=false;
  const parts=[];window.fhrsFullAdd=(k,s)=>{parts.push([k,s])};
  /* كل جزء يُقرأ في مهمة مستقلة حتى لا تتجمد الصفحة */
  const ch=new MessageChannel(),q=[];ch.port1.onmessage=()=>{const f=q.shift();if(f)f()};const next=f=>{q.push(f);ch.port2.postMessage(0)};
  function apply(){const J={};let i=0;
    const step=()=>{if(i>=parts.length){parts.length=0;JAM=J;P.done=true;ok();return}
      const [k,s]=parts[i];parts[i]=null;i++;const o=JSON.parse(s);
      if(k==="BIO"){for(const id in o)BIO[id]=o[id]}else Object.assign(J,o);next(step)};
    next(step)}
  P.start=function(){if(P.done)return P;if(run)return run.p;
    const s=run=document.createElement("script");s.src=src;s.async=true;
    s.p=new Promise((a,b)=>{const fail=()=>{s.remove();if(run===s)run=null;parts.length=0;b(new Error("data_full.js"))};
      s.onload=()=>{if(!parts.length)return fail();P.then(a);apply()};s.onerror=fail});
    s.p.catch(()=>{});document.head.appendChild(s);return s.p};
  return P})();
"""

def split_data():
    """يولّد data_core.js وdata_full.js من data.js (أصل البيانات في المستودع)."""
    V = {}
    for ln in open(os.path.join(ROOT, 'data.js'), encoding='utf-8'):
        if not ln.strip(): continue
        m = re.match(r'const (\w+)=(.*?);?\s*$', ln, re.S)
        assert m, 'سطر غير متوقع في data.js: ' + ln[:60]
        V[m.group(1)] = json.loads(m.group(2))
    assert set(V) == {'DATA', 'EX', 'BIO', 'JAM', 'TMAPX'}, 'متغيرات data.js: %s' % sorted(V)
    core = ['/* يولّده tools/build_site.py من data.js: لا تحرّره يدوياً. نواة البيانات: تكفي لعرض القوائم والتصفية والبحث */',
            'const DATA=JSON.parse(%s);' % _js_str(_jd(V['DATA'])),
            'const EX=%s;' % _jd(V['EX']),
            '/* BIO مختصرة: ما تقرؤه القوائم فقط؛ تُستبدل كل ترجمة بنصها الكامل حين يصل data_full.js */',
            'const BIO=JSON.parse(%s);' % _js_str(_jd({k: _slim(e) for k, e in V['BIO'].items()})),
            'const TMAPX=%s;' % _jd(V['TMAPX']),
            '/* عدد الترجمات الجامعة (يظهر في «عن الموسوعة» قبل وصول JAM) */',
            'const JAM_N=%d;' % len(V['JAM'])]
    open(os.path.join(ROOT, 'data_core.js'), 'w', encoding='utf-8').write('\n'.join(core) + '\n' + LOADER)
    full = ['/* يولّده tools/build_site.py من data.js: لا تحرّره يدوياً. بقية البيانات: BIO كاملة وJAM، يحمّلها data_core.js */']
    for k in ('BIO', 'JAM'):
        for part in _parts(V[k]):
            full.append('fhrsFullAdd("%s",%s);' % (k, _js_str(_jd(part))))
    open(os.path.join(ROOT, 'data_full.js'), 'w', encoding='utf-8').write('\n'.join(full) + '\n')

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
