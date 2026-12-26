#!/bin/bash
# نشر موقع fhrs.mdarej.com من cPanel Git (يستدعيه .cpanel.yml).
#   main    → /home4/mmelmasri/fhrs.mdarej.com/          (الموقع العام)
#   staging → /home4/mmelmasri/fhrs.mdarej.com/staging/  (نسخة المراجعة: بكلمة سر، لا تؤرشف، وفيها زر «نسخة المطور»)
set -e
SITE=/home4/mmelmasri/fhrs.mdarej.com/
BRANCH=$(git rev-parse --abbrev-ref HEAD)
FILES="index.html data.js dabt.js data_mk.js map.js himg.js app.js data_mk2.js mk2.js pilot_pre.js pilot_ed.js pilot.js feedback.php"

if [ "$BRANCH" = "staging" ]; then
  DEPLOYPATH=${SITE}staging/
else
  DEPLOYPATH=$SITE
fi
mkdir -p "${DEPLOYPATH}fonts"
cp $FILES "$DEPLOYPATH"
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
  cp tools/staging/staging.js tools/staging/notes.php tools/staging/books_pilot.js "$DEPLOYPATH"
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
