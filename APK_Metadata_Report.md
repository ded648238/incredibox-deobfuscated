# Отчёт по верификации метаданных APK

**Объект:** `/tmp/opencode/wildroid_port1754.apk`
**Размер:** 149 276 649 байт (~142,4 МБ)
**Записей в ZIP:** 1516 (распакованный объём 155 958 962 байт)
**Формат:** Android package (APK), с `classes.dex`

---

## 1. Подпись и сертификат

### 1.1 JAR-подпись (v1): `META-INF/CERT.RSA`

| Параметр | Значение |
|---|---|
| Формат | PKCS#7 SignedData (DER) |
| Алгоритм дайджеста | SHA-256 (2.16.840.1.101.3.4.2.1) |
| Алгоритм подписи | SHA256withRSAEncryption (1.2.840.113549.1.1.11) |
| Ключ | RSA, 2048 бит |
| Серийный номер | `0x080C9C62` (135 044 194) |
| Издатель (issuer) | `CN=APKVISION.ORG, O=APKVISION.ORG, OU=APKVISION.ORG, L=APKVISION.ORG, ST=APKVISION.ORG, C=APKVISION.ORG` |
| Владелец (subject) | То же, что issuer (самоподписанный) |
| Действителен с | **2024-07-16 15:25:44 GMT** |
| Действителен по | **3023-11-17 15:25:44 GMT** (срок ~999 лет — нестандартно долгий) |
| Отпечаток SHA-256 | `A5:4B:28:D5:67:59:41:C1:D3:9D:69:37:B4:F8:E4:C6:99:66:DE:DE:41:7A:CA:27:85:BD:8D:C8:40:C8:D1:D8` |
| Расширения | X509v3 Private Key Usage Period (совпадает со сроком действия), Subject Key Identifier |

### 1.2 Манифесты

| Файл | Записей `Name:` | Примечание |
|---|---|---|
| `META-INF/MANIFEST.MF` | **1513** | `Manifest-Version: 1.0`, `Built-By: Signflinger`, `Created-By: Android Gradle 8.0.2`; у всех записей `SHA-256-Digest` |
| `META-INF/CERT.SF` | **1513** | Совпадает с MANIFEST.MF 1:1; содержит `SHA-256-Digest-Manifest` и `X-Android-APK-Signed: 2,3` |

### 1.3 Схемы v2/v3 (APK Signature Scheme)

- В ZIP найден блок `APK Sig Block 42` (4096 байт перед центральным каталогом):
  - ID `0x7109871A` — блок **v2** (1662 байт);
  - ID `0x682` — блок **v3**;
  - ID `0x42726577` — блок выравнивания (padding).
- В блоках v2 и v3 встроен тот же сертификат, что и в `CERT.RSA` (тот же серийный номер и отпечаток) → все схемы подписаны одним ключом.

### 1.4 Содержимое `META-INF/` — подозрительных файлов нет

- ~100 файлов `androidx.*.version`, `kotlinx_coroutines_*.version`, `version-control-info.textproto` — стандартные артефакты Android Gradle Plugin;
- `com/android/build/gradle/app-metadata.properties` — `androidGradlePluginVersion=8.7.3` (сборка AGP 8.7.3; в манифесте указано 8.0.2 — расхождение версий сборки/инструмента);
- `services/kotlinx.coroutines.CoroutineExceptionHandler` и `services/kotlinx.coroutines.internal.MainDispatcherFactory` — стандартные kotlinx.coroutines.

---

## 2. Время и «неправдоподобные» даты

### 2.1 Распределение дат внутри ZIP

| Дата в ZIP | Кол-во файлов | Пояснение |
|---|---|---|
| **1981-01-01 01:01** | **1510** (99,6%) | «Нулевая»/placeholder дата (типичный артефакт сборки — фактическое время не сохранено) |
| 2025-12-11 12:55 | 1 | `AndroidManifest.xml` |
| 2025-12-12 00:32 | 4 | `META-INF/CERT.RSA`, `CERT.SF`, `MANIFEST.MF`, `classes.dex` |
| 2024-08-05 17:43 | 1 | `assets/apkvision.config` |

### 2.2 Целевые файлы

| Файл | Дата ZIP | Примечание |
|---|---|---|
| `AndroidManifest.xml` | 2025-12-11 12:55 | единственный файл со «свежей» датой дня, предшествующего сборке |
| `classes.dex` | 2025-12-12 00:32 | совпадает с временем подписи (CERT.*) |
| `assets/www/js/script.min.js` (870 633 Б) | **1981-01-01 01:01** | placeholder-дата — в метаданных отсутствует реальное время сборки |

---

## 3. Крупные файлы (топ-20, >1 МБ)

Всего файлов >1 МБ: **31**. Почти все — видео-«бонусы» игры в `assets/www/asset-v*/bonus/`.

| № | Файл | Размер, байт |
|---|---|---|
| 1 | `assets/www/asset-v9/bonus/v9-b3-bdb.mp4` | 8 742 492 |
| 2 | `assets/www/asset-v8/bonus/v8-b2-zemetekile.mp4` | 7 115 396 |
| 3 | `classes.dex` | 6 285 724 |
| 4 | `assets/www/asset-v9/bonus/v9-b2-urfo.mp4` | 4 800 176 |
| 5 | `assets/www/asset-v8/bonus/v8-b1-riviera.mp4` | 4 682 302 |
| 6 | `assets/www/asset-v9/bonus/v9-b1-flow.mp4` | 3 528 697 |
| 7 | `assets/www/asset-v8/bonus/v8-b3-cumulor.mp4` | 3 436 443 |
| 8 | `assets/www/asset-v6/bonus/v6-b3-vr.mp4` | 3 158 356 |
| 9 | `assets/www/asset-v9/bonus/v9-b3-bdb-ld.mp4` | 2 992 448 |
| 10 | `assets/www/asset-v8/bonus/v8-b2-zemetekile-ld.mp4` | 2 866 745 |
| 11 | `assets/www/asset-v7/bonus/v7-b2-sapna.mp4` | 2 753 044 |
| 12 | `assets/www/asset-v6/bonus/v6-b2-busta.mp4` | 2 747 935 |
| 13 | `assets/www/asset-v6/bonus/v6-b1-alive.mp4` | 2 604 377 |
| 14 | `assets/www/asset-v7/bonus/v7-b3-kabikabi.mp4` | 2 407 429 |
| 15 | `assets/www/asset-v7/bonus/v7-b1-kofitez.mp4` | 2 243 804 |
| 16 | `assets/www/asset-v2/bonus/v2-b1-satisfy.mp4` | 1 995 570 |
| 17 | `assets/www/asset-v1/bonus/v1-b3-santa.mp4` | 1 932 157 |
| 18 | `assets/www/asset-v8/bonus/v8-b1-riviera-ld.mp4` | 1 859 106 |
| 19 | `assets/www/asset-v3/bonus/v3-b3-sunrise.mp4` | 1 747 617 |
| 20 | `assets/www/asset-v9/bonus/v9-b2-urfo-ld.mp4` | 1 729 558 |

---

## 4. Аномалии

### 4.1 `assets/AVConfig.json` (176 220 Б) — не JSON, а TrueType-шрифт

- Сигнатура: байты `00 01 00 00` (sfnt version 1.0), 20 таблиц.
- Это **TrueType (variable) шрифт Lexend Regular v1.007**:
  - Таблицы: `glyf` (37 660 Б), `cmap` (2 070 Б), `gvar` (82 670 Б), `GPOS`/`GSUB`/`HVAR`/`STAT`/`fvar`/`avar` — подтверждает переменный шрифт;
  - `name`: Microsoft platform 3, язык en-US (0x409); семейство **«Lexend»**, подсемейство «Regular», полное имя «Lexend Regular», PostScript «Lexend-Regular»;
  - Авторы: Bonnie Shaver-Troup, Thomas Jockin (проект Lexend, Google Fonts);
  - Лицензия: **SIL Open Font License 1.1** (`https://scripts.sil.org/OFL`).

### 4.2 `assets/apkvision.config` (782 169 Б) — на самом деле PNG

- Сигнатура: `89 50 4E 47 0D 0A 1A 0A` — PNG.
- **Размеры (IHDR): 1500 × 1500 px**, 8-bit colormap (palette, colortype 3), non-interlaced; sRGB, gAMA.
- Содержимое (анализ пикселей):
  - Фон — тёмно-бордовый/вишнёвый (`#8B141D`, `#8D161F` и близкие оттенки доминируют);
  - В верхней центральной части — крупный **круглый светлый эмблема/логотип** (кольцо-знак, «печать»/бейдж);
  - Ниже — **две строки текста** на латинице (заголовок и подзаголовок) светлым/кремовым цветом (`#D4BDB2` и др., ~270К пикселей);
  - Акценты: красный `#C91A1C`, золотой `#D0AE25`, бирюзовый `#8CA5A0`/`#8BBBB8`, фиолетовый `#821DA8`.
  - Вывод: это **промо-постер бренда APKVISION** (совпадает с издателем сертификата `APKVISION.ORG`). Копия сохранена: `/tmp/opencode/work_apk/apkvision.png`.

### 4.3 Расширения в `assets/www/`

| Расширение | Кол-во | | Расширение | Кол-во |
|---|---:|---:|---:|---:|
| `.png` | 388 | | `.jpg` | 19 |
| `.mp3` | 290 | | `.woff2` / `.woff` | 4 / 4 |
| `.json` | 201 | | `.svg` | 2 |
| `.mp4` | 54 | | `.html` | 2 (index/app + cordova.js) |
| `.js` | 49 | | `.ico` / `.css` | 1 / 1 |

Необычных, маскирующих или двусмысленных расширений не найдено (все соответствует реальному содержимому).

---

## 5. Итоговые выводы

- Подпись: v1 (JAR, SHA256withRSA, RSA-2048) + v2/v3 (APK Sig Block), единый самоподписанный сертификат **APKVISION.ORG**, серийный `0x080C9C62`, срок 2024-07-16 → 3023-11-17; Cертификат и манифесты согласованы (1513 записей в MANIFEST.MF / CERT.SF).
- 1510 из 1516 файлов имеют placeholder-дату 1981-01-01 (включая `assets/www/js/script.min.js`); реальные даты: сборка/подпись 2025-12-11/12, `apkvision.config` — 2024-08-05.
- Крупнейшие файлы — mp4-видео бонусов; `classes.dex` — 6,3 МБ.
- `AVConfig.json` = шрифт Lexend (TrueType variable, OFL 1.1); `apkvision.config` = PNG-постер 1500×1500 бренда APKVISION.
- Структура и манифесты выглядят штатно; подозрительных/скрытых файлов в META-INF и assets/www не обнаружено.
