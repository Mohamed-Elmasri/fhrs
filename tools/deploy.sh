#!/bin/bash
# نشر موقع fhrs.mdarej.com من cPanel Git (يستدعيه .cpanel.yml).
#   main    → /home4/mmelmasri/fhrs.mdarej.com/          (الموقع العام)
#   staging → /home4/mmelmasri/fhrs.mdarej.com/staging/  (نسخة المراجعة: بكلمة سر، لا تؤرشف، وفيها زر «نسخة المطور»)
set -e
SITE=/home4/mmelmasri/fhrs.mdarej.com/
BRANCH=$(git rev-parse --abbrev-ref HEAD)
FILES="index.html data_core.js data_full.js dabt.js data_mk.js map.js himg.js app.js data_mk2.js mk2.js pilot_pre.js pilot_ed.js pilot.js feedback.php"

# ملفات JS مضغوطة مسبقاً بجانب الأصل (يرسلها .htaccess للمتصفح الذي يقبلها): gzip -9 دائماً، وbrotli إن وُجدت أداته.
# تُكتب في ملف مؤقت ثم تُنقل، فلا يُرسل ملف ناقص؛ وإن فشل الضغط بقي الأصل وحده ويُرسل كما كان.
compress_js() {
  local d=$1; shift
  local br=""
  if command -v brotli >/dev/null 2>&1; then br=cli
  elif command -v python3 >/dev/null 2>&1 && python3 -c 'import brotli' 2>/dev/null; then br=py; fi
  for f in "$@"; do
    if gzip -9 -n -c "$f" > "$d$f.gz.tmp"; then mv -f "$d$f.gz.tmp" "$d$f.gz"; else rm -f "$d$f.gz.tmp"; fi
    case $br in
      cli) brotli -q 10 -w 24 -c "$f" > "$d$f.br.tmp" || rm -f "$d$f.br.tmp" ;;
      py) python3 -c 'import sys,brotli;sys.stdout.buffer.write(brotli.compress(open(sys.argv[1],"rb").read(),quality=10,lgwin=24))' "$f" > "$d$f.br.tmp" || rm -f "$d$f.br.tmp" ;;
      *) continue ;;
    esac
    if [ -s "$d$f.br.tmp" ]; then mv -f "$d$f.br.tmp" "$d$f.br"; else rm -f "$d$f.br.tmp"; fi
  done
}

if [ "$BRANCH" = "staging" ]; then
  DEPLOYPATH=${SITE}staging/
else
  DEPLOYPATH=$SITE
fi
JS=$(printf '%s\n' $FILES | grep '\.js$')
mkdir -p "${DEPLOYPATH}fonts"
# النسخ المضغوطة القديمة تُحذف قبل نسخ الملفات الجديدة حتى لا تُرسل نسخة لا تطابق الأصل
for f in $JS; do rm -f "${DEPLOYPATH}$f.gz" "${DEPLOYPATH}$f.br"; done
cp $FILES "$DEPLOYPATH"
compress_js "$DEPLOYPATH" $JS
cp fonts/*.ttf fonts/site-fonts.css "${DEPLOYPATH}fonts/"

if [ "$BRANCH" = "staging" ]; then
  # إعدادات الفولدر: كلمة السر (ملفها تكتبه cPanel من Directory Privacy) ومنع الأرشفة
  # يبقى قسم cPanel (Directory Privacy) كما هو، وإن لم يوجد بعد تُضاف حماية بنفس ملف كلمات السر
  PPD=$(awk '/Section managed by cPanel: Password Protected/{f=1;print prev} f{print} /End section managed by cPanel: Password Protected/{getline;print;exit} {prev=$0}' "${DEPLOYPATH}.htaccess" 2>/dev/null || true)
  if [ -z "$PPD" ]; then
    PPD='AuthType Basic
AuthName "fhrs staging"
AuthUserFile "/home4/mmelmasri/.htpasswds/fhrs.mdarej.com/staging/passwd"
Require valid-user'
  fi
  { cat tools/staging/htaccess; echo; echo "$PPD"; } > "${DEPLOYPATH}.htaccess.new"
  mv "${DEPLOYPATH}.htaccess.new" "${DEPLOYPATH}.htaccess"
  printf 'User-agent: *\nDisallow: /\n' > "${DEPLOYPATH}robots.txt"
  rm -f "${DEPLOYPATH}staging.js".gz "${DEPLOYPATH}staging.js".br "${DEPLOYPATH}books_pilot.js".gz "${DEPLOYPATH}books_pilot.js".br
  cp tools/staging/staging.js tools/staging/notes.php tools/staging/books_pilot.js "$DEPLOYPATH"
  (cd tools/staging && compress_js "$DEPLOYPATH" staging.js books_pilot.js)
  # أيقونات الموقع وصورة المشاركة موجودة في جذر الموقع فقط
  for f in "$SITE"favicon* "$SITE"apple-touch-icon.png "$SITE"og.jpg; do
    [ -f "$f" ] && cp "$f" "$DEPLOYPATH"
  done
  # index.html: noindex وعلامة Staging في الرأس، وزر نسخة المطور في آخر الصفحة
  V=$(md5sum tools/staging/staging.js | cut -c1-8)
  sed -i '0,/<meta charset="utf-8">/s//<meta charset="utf-8">\n<meta name="robots" content="noindex,nofollow">\n<script>window.FHRS_STAGING=true<\/script>/' "${DEPLOYPATH}index.html"
  printf '<script src="staging.js?v=%s"></script>\n' "$V" >> "${DEPLOYPATH}index.html"
  printf '<script src="books_pilot.js?v=%s"></script>\n' "$(md5sum tools/staging/books_pilot.js | cut -c1-8)" >> "${DEPLOYPATH}index.html"
else
  cp .htaccess "$DEPLOYPATH"
fi
