# Сборка APK (переупаковка)

Документация по пересборке APK с деобфусцированным движком.

## Что делает скрипт `build-apk.sh`

1. Распаковывает оригинальный APK.
2. Заменяет `assets/www/js/script.min.js` на `incredibox-engine.js`
   (деобфусцированный движок).
3. Удаляет старую подпись (`META-INF`).
4. Пересобирает архив (zip, deflate).
5. Генерирует новый ключ (RSA-2048, самоподписанный).
6. **zipalign** (выравнивание 4 байта).
7. **apksigner** подписывает: сразу v1+v2+v3 (обязательно для Android 7+/11+).
8. Проверяет подпись (`apksigner verify --print-certs`).

## Требования

- JDK 17 (содержит `keytool`)
- Android **build-tools** (нужны `apksigner` и `zipalign`)
  - скачать: `https://dl.google.com/android/repository/build-tools_r34-linux.zip`
  - распаковать: `unzip build-tools_r34-linux.zip -d build-tools`
- `python3` и `unzip`
- Оригинальный APK

## Использование

```bash
# указать папку build-tools
BUILD_TOOLS=/path/to/build-tools/android-14 \
  bash build-apk.sh /tmp/opencode/wildroid_port1754.apk \
  /tmp/opencode/apkbuild/incredibox-deobfuscated.apk
```

Результат: `incredibox-deobfuscated.apk` + файл ключа `release.jks`
(сохраните его, чтобы переподписывать будущие версии тем же ключом).

## Почему важно подписывать apksigner'ом

- `jarsigner` создаёт только подпись **v1**. Android 11+ (targetSdk 30+)
  отклоняет такие APK — возникает ошибка «Приложение не установлено».
- `apksigner` создаёт v1+v2+v3 — совместимо с Android 7+ и новее.
- `zipalign` выравнивает ресурсы (требование для корректной установки).

## Проверка подписи

```bash
apksigner verify --print-certs app.apk
```

## Важно

- Подпись — **новая** (не оригинальная APKVISION). Android при установке
  предупредит о неизвестном издателе; включите «Установка из неизвестных
  источников».
- Логика установки/прав в движке в APK не менялась — только JS.
