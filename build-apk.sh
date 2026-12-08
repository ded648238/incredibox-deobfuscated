#!/bin/bash
# Пересборка APK с правильной подписью (v1+v2+v3) через apksigner.
# Шаги: распаковка -> замена script.min.js -> удаление META-INF ->
#        пересборка -> zipalign -> apksigner sign -> verify.
# Требования: JDK 17, python3, unzip, build-tools (apksigner, zipalign).
#
# Использование:
#   BUILD_TOOLS=/path/to/build-tools bash build-apk.sh <оригинал.apk> [выход.apk]
set -euo pipefail

ORIG="${1:-/tmp/opencode/wildroid_port1754.apk}"
OUT="${2:-/tmp/opencode/apkbuild/incredibox-deobfuscated.apk}"
ENGINE="$(dirname "$0")/incredibox-engine.js"
WORK="$(mktemp -d /tmp/apkbuild.XXXXXX)"
KEYSTORE="${KEYSTORE:-$WORK/release.jks}"
STORE_PASS="incred12345"
KEY_ALIAS="incred"
KEY_DNAME="CN=Incredibox Restored, O=Restore, C=US"

# пути к build-tools
BT="${BUILD_TOOLS:-}"
if [ -z "$BT" ] || [ ! -x "$BT/apksigner" ]; then
  BT="$(dirname "$0")/deploy/build-tools"
fi
APKSIGNER="${BT}/apksigner"
ZIPALIGN="${BT}/zipalign"
if [ ! -x "$APKSIGNER" ] || [ ! -x "$ZIPALIGN" ]; then
  echo "Не найдены apksigner/zipalign. Укажите BUILD_TOOLS=<папка build-tools>."
  exit 1
fi

echo "== 1. распаковка =="
mkdir -p "$WORK/apk"
unzip -q "$ORIG" -d "$WORK/apk"

echo "== 2. замена движка =="
cp "$ENGINE" "$WORK/apk/assets/www/js/script.min.js"

echo "== 3. удаление старой подписи =="
rm -rf "$WORK/apk/META-INF"

echo "== 4. пересборка (python zipfile) =="
python3 - "$WORK/apk" "$WORK/unsigned.apk" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
if os.path.exists(dst):
    os.remove(dst)
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for root, dirs, files in os.walk(src):
        for f in files:
            full = os.path.join(root, f)
            z.write(full, os.path.relpath(full, src))
PY

echo "== 5. генерация ключа (если нет) =="
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$STORE_PASS" -keypass "$STORE_PASS" -dname "$KEY_DNAME"
fi

echo "== 6. zipalign =="
"$ZIPALIGN" -f 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"

echo "== 7. подпись (v1+v2+v3) =="
"$APKSIGNER" sign --ks "$KEYSTORE" --ks-pass "pass:$STORE_PASS" \
  --key-pass "pass:$STORE_PASS" --ks-key-alias "$KEY_ALIAS" \
  --out "$OUT" "$WORK/aligned.apk"

echo "== 8. проверка =="
"$APKSIGNER" verify --print-certs "$OUT" | head -15

echo
echo "Готово: $OUT ($(du -h "$OUT" | cut -f1))"
rm -rf "$WORK"
