#!/bin/bash
# Пересборка APK: замена assets/www/js/script.min.js на деобфусцированный движок,
# удаление старой подписи, пересборка и подпись новым ключом.
# Требования: java (JDK 17), keytool, jarsigner, python3, unzip.
#
# Использование:
#   bash build-apk.sh <оригинальный.apk> [выходной.apk]
set -euo pipefail

ORIG="${1:-/tmp/opencode/wildroid_port1754.apk}"
OUT="${2:-/tmp/opencode/apkbuild/incredibox-deobfuscated.apk}"
ENGINE="$(dirname "$0")/incredibox-engine.js"   # деобфусцированный движок
WORK="$(mktemp -d /tmp/apkbuild.XXXXXX)"
KEYSTORE="$WORK/release.jks"
STORE_PASS="incred12345"
KEY_ALIAS="incred"
KEY_DNAME="CN=Incredibox Restored, O=Restore, C=US"

echo "== 1. распаковка APK =="
mkdir -p "$WORK/apk"
unzip -q "$ORIG" -d "$WORK/apk"

echo "== 2. замена движка =="
cp "$ENGINE" "$WORK/apk/assets/www/js/script.min.js"
ls -la "$WORK/apk/assets/www/js/script.min.js"

echo "== 3. удаление старой подписи =="
rm -rf "$WORK/apk/META-INF"

echo "== 4. пересборка APK =="
python3 - "$WORK/apk" "$OUT" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
if os.path.exists(dst):
    os.remove(dst)
n = 0
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for root, dirs, files in os.walk(src):
        for f in files:
            full = os.path.join(root, f)
            arc = os.path.relpath(full, src)
            z.write(full, arc)
            n += 1
print(f'записано файлов: {n}')
PY

echo "== 5. генерация ключа =="
keytool -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "$STORE_PASS" -keypass "$STORE_PASS" -dname "$KEY_DNAME"

echo "== 6. подпись =="
jarsigner -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore "$KEYSTORE" -storepass "$STORE_PASS" -keypass "$STORE_PASS" \
  "$OUT" "$KEY_ALIAS"

echo "== 7. проверка =="
jarsigner -verify -keystore "$KEYSTORE" "$OUT"
echo
echo "Готово: $OUT ($(du -h "$OUT" | cut -f1))"
echo "Ключ подписи: $KEYSTORE (сохраните его для будущих обновлений)"
echo "Внимание: APK подписан новым ключом (не оригинальным)."
