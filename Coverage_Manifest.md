# Манифест статуса деобфускации — Wildroid Incredibox (id_port=1754)

**Объект:** `/tmp/opencode/wildroid_port1754.apk` (1516 записей в APK; текстовых файлов — 451)
**Дата аудита:** 2026-12-07

**Исходные данные:**
- Список текстовых файлов: `/tmp/opencode/apk_text_files.txt` (451 шт.)
- Зеркало извлечённых файлов (prettier): `/tmp/opencode/deobfuscated/`
- Декомпилированные Java-исходники (jadx 1.5.7 `--deobf`): `/tmp/opencode/jadx_out/sources/` (2373 класса)
- Восстановленный JS-движок: `/tmp/opencode/restored/game-engine/incredibox-engine.js` (финал) и `incredibox-engine.strings-resolved.js` (строки раскрыты, до ренейминга)
- Отчёт этапа: `/tmp/opencode/restored/.deobfuscate-javascript/script.min/stage1-report.json`; символы: `symbols.json` (4154 биндинга)

---

## 1. Сводная таблица по категориям

| Категория | Файлов | Исходное состояние | Статус обработки |
|---|---|---|---|
| **app JS** | 1 | минифицирован, полная обфускация (javascript-obfuscator: hex/unicode-экраны, string-array, control-flow-flattening, opaque-предикаты, анти-дебаг, bootstrap-декодер) | деобфусцирован полностью: строки раскрыты, ~5408 биндингов переименованы осмысленно, контрольные структуры развёрнуты (30/30), предикаты удалены, хелперы инлайннуты, hex/`["prop"]` нормализованы, анти-дебаг и bootstrap удалены, smoke-тест пройден |
| **vendor JS** | 48 | 46 чистых/минифицированных библиотек и плагинов + 2 с hex/unicode-экранами (jquery.js, purify.min.js) | все отформатированы (prettier); экраны в 2-х файлах декодированы в-place |
| **HTML** | 4 | 2 минифицированных (app.html, index.html) + 2 чистых (allowlist) | без изменений |
| **CSS** | 1 | минифицирован (style.min.css) | без изменений |
| **JSON/lang** | 20 | валидный JSON, single-line (20 локализаций) | без изменений |
| **JSON/etc** | 182 | 181 файл анимаций + AVConfig.json (бинарный контейнер) | без изменений |
| **XML/конфиги** | 195 | 194 бинарных AXML + 1 текстовый properties | без изменений (извлечены как есть) |
| **Итого** | **451** | | |

> Проверка фактов: 402 файла побайтово совпадают с размером в APK (без изменений); размер изменился только у **49** файлов JS (48 vendor JS — prettier, 1 app JS — prettier). Из 49 JS-файлов detect-скрипт скила выявил полную обфускацию только в `script.min.js`; `jquery.js` и `purify.min.js` содержат hex/unicode-экраны; остальные чистые.

---

## 2. app JS — script.min.js (игровой код)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/www/js/script.min.js | app JS | обфусцирован → деобфусцирован полностью (стр. массив JS-obfuscator, сдвиг 461; 10 040 подстановок) | оригинал: 870 КБ одной строкой; все строки раскрыты в `restored/game-engine/incredibox-engine.strings-resolved.js`; ренейминг ~4329 биндингов в `incredibox-engine.js`; 30 контрольных while/switch-автоматов развёрнуты; 55 opaque-предикатов удалены; 237 хелпер-обёрток инлайннуты; 1568 hex → десятичные; 6004 `["prop"]` → `.prop`; node --check пройден |

---

## 3. Детальная таблица по файлам — vendor JS (48)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/www/cordova.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/cordova_plugins.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | переформатирован (генерируемый список плагинов, −785 Б) |
| assets/www/js/libs/EasePack.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | минифицирован |
| assets/www/js/libs/ScrollToPlugin.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | минифицирован |
| assets/www/js/libs/SocialSharing.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/js/libs/TweenMax.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | минифицирован |
| assets/www/js/libs/convert-worker.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/js/libs/jquery.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | hex/unicode-экраны → декодированы в-place |
| assets/www/js/libs/jszip.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | минифицирован |
| assets/www/js/libs/lame.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | минифицирован |
| assets/www/js/libs/purify.min.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | hex/unicode-экраны → декодированы в-place |
| assets/www/plugins/cordova-clipboard/www/clipboard.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-app-exit/www/ExitApp.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-audioroute/www/audioroute.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-device/www/device.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/DirectoryEntry.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/DirectoryReader.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/Entry.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/File.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileEntry.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileError.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileReader.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileSystem.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileUploadOptions.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileUploadResult.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/FileWriter.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/Flags.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/LocalFileSystem.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/Metadata.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/ProgressEvent.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/android/Entry.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/android/FileSystem.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/browser/isChrome.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/fileSystemPaths.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/fileSystems-roots.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/fileSystems.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/requestFileSystem.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-file/www/resolveLocalFileSystemURI.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-icloudkv/www/iCloudKV.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-inappbrowser/www/inappbrowser.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-insomnia/www/Insomnia.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-save-dialog/www/android/BlobKeeper.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-save-dialog/www/android/SaveDialog.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-screen-edges/www/screenEdges_android.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-plugin-x-socialsharing/www/SocialSharing.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/cordova-silent-mode/www/silent-mode.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/es6-promise-plugin/www/promise.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |
| assets/www/plugins/ionic-plugin-keyboard/www/android/keyboard.js | vendor JS | минифицирован/чистый → отформатирован (prettier) | чистый исходник |

## 3. Детальная таблица по файлам — HTML (4)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/www/app.html | HTML | без изменений | минифицирован, 1 строка |
| assets/www/index.html | HTML | без изменений | минифицирован, 1 строка |
| org/apache/cordova/allowlist/index.html | HTML | без изменений | чистая страница |
| org/apache/cordova/allowlist/index2.html | HTML | без изменений | чистая страница |

## 3. Детальная таблица по файлам — CSS (1)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/www/css/style.min.css | CSS | без изменений | минифицирован, 1 строка |

## 3. Детальная таблица по файлам — JSON/lang (20)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/www/lang/ar.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/de.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/en-US.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/es.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/fr.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/hi-IN.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/id.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/it.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/ja.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/ko.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/no.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/pl.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/pt-BR.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/ru.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/th.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/tr.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/uk.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/vi.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/zh-CN.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |
| assets/www/lang/zh-TW.json | JSON/lang | без изменений | валидный JSON (UTF-8), 1 строка |

## 3. Детальная таблица по файлам — JSON/etc (182): анимации asset-v1…v9 (181) + AVConfig.json (1)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| assets/AVConfig.json | JSON/etc | без изменений | особый: бинарный контейнер (TTF-шрифты + данные), не чистый JSON |
| assets/www/asset-v1/anime/10_uh.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/11_nugu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/12_guit.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/13_tromp.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/14_pouin.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/15_tung.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/16_aoun.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/17_hum.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/18_get.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/19_tellme.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/1_lead.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/20_make.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/2_deux.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/3_kosh.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/4_shpok.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/5_tom.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/6_nouana.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/7_scratch.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/8_trill.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v1/anime/9_bass.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/beat1_boom.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/beat2_kashi.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/beat3_paomeu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/beat4_ptttpeu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/beat5_slupttt.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/coeur1_oaaah.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/coeur2_cougou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/coeur3_porticoeur.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/effet1_poulll.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/effet2_tucati.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/effet3_tuilopta.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/effet4_tululou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/effet5_tumttt.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/melo1_nananana.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/melo2_pelulu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/melo3_siffle.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/melo4_tatouti.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/melo5_tvutvutvu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/voix1_isit.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v2/anime/voix2_uare.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/drum1_ballet.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/drum2_kick.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/drum3_snare.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/drum4_lead.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/drum5_charley.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/effet1_long.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/effet2_daft1.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/effet3_tududu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/effet4_daft2.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/effet5_rythme.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/melo1_tuu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/melo2_indien.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/melo3_armo.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/melo4_clav.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/melo5_siffle.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/voix1_waya.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/voix2_ride.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/voix3_over.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/voix4_colors.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v3/anime/voix5_sunrise.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/drum1_kick.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/drum2_snare.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/drum3_touti.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/drum4_charley.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/drum5_chatom.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/effect1_bass.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/effect2_enigmatic.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/effect3_cry.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/effect4_odoyouno.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/effect5_oua.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/melo1_toun.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/melo2_flute.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/melo3_neou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/melo4_hu.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/melo5_ah.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/voice1_feel.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/voice2_chillin.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/voice3_yeah.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/voice4_filback.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v4/anime/voice5_teylo.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/10_kougou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/11_parimba.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/12_coloko.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/13_clav.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/14_tromp.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/15_trompolo.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/16_bass.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/17_wa.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/18_ya.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/19_palapa.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/1_poum.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/20_oh.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/2_creuki.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/3_shaka.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/4_chouk.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/5_kaliak.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/6_tek.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/7_tuk.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/8_teung.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v5/anime/9_ting.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/10_shower.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/11_basse.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/12_hou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/13_clav.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/14_synth.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/15_yah.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/16_hurry.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/17_good.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/18_mind.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/19_haha.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/1_kick.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/20_wow.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/2_snare.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/3_kanye.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/4_tuctuc.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/5_break.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/6_cribasse.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/7_distotut.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/8_screw.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v6/anime/9_shaolin.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/10_string.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/11_citar.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/12_guit.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/13_tromp.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/14_taoung.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/15_sifle.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/16_djindr.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/17_djinga.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/18_djinta.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/19_jeevan.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/1_lead.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/20_yaha.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/2_pouin.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/3_tung.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/4_tabla.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/5_tuduki.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/6_bass.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/7_bourdon.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/8_campan.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v7/anime/9_kum.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/10_epifle.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/11_arpeg.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/12_tromp.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/13_pizzi.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/14_organ.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/15_synth.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/16_follow.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/17_choir.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/18_houhou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/19_reach.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/1_atlanta.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/20_believe.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/2_tuctom.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/3_foubreak.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/4_koukaki.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/5_koungou.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/6_bass.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/7_monk.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/8_sonar.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v8/anime/9_souffle.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/01_boo_9.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/02_kevin.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/03_double_k.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/04_blue_gt.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/05_mj_182.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/06_boom_fuzz.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/07_asap_bee.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/08_m_o_g.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/09_arashi.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/10_big_duke.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/11_swingy.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/12_d_invaders.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/13_doo_doo.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/14_8_bit.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/15_kc_glow-B.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/15_kc_glow.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/16_el_cool_p.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/17_memphis.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/18_jogg_d.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/19_scooter.json | JSON/etc | без изменений | валидный JSON, 1 строка |
| assets/www/asset-v9/anime/20_lil_blaze.json | JSON/etc | без изменений | валидный JSON, 1 строка |

## 3. Детальная таблица по файлам — XML/конфиги (195)

| Путь | Категория | Статус обработки | Примечание |
|---|---|---|---|
| AndroidManifest.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML |
| META-INF/com/android/build/gradle/app-metadata.properties | XML/конфиги | без изменений (извлечён как есть) | текстовый properties |
| res/anim-v21/fragment_fast_out_extra_slow_in.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_fade_in.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_fade_out.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_grow_fade_in_from_bottom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_popup_enter.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_popup_exit.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_shrink_fade_out_from_bottom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_slide_in_bottom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_slide_in_top.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_slide_out_bottom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_slide_out_top.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_tooltip_enter.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/abc_tooltip_exit.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_checked_box_inner_merged_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_checked_box_outer_merged_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_checked_icon_null_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_unchecked_box_inner_merged_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_unchecked_check_path_merged_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_checkbox_to_unchecked_icon_null_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_off_mtrl_dot_group_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_off_mtrl_ring_outer_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_off_mtrl_ring_outer_path_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_on_mtrl_dot_group_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_on_mtrl_ring_outer_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/anim/btn_radio_to_on_mtrl_ring_outer_path_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_close_enter.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_close_exit.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_fade_enter.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_fade_exit.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_open_enter.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/animator/fragment_open_exit.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_btn_colored_borderless_text_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_btn_colored_text_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_color_highlight_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_btn_checkable.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_default.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_edittext.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_seek_thumb.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_spinner.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color-v23/abc_tint_switch_track.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_background_cache_hint_selector_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_background_cache_hint_selector_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_hint_foreground_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_hint_foreground_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_primary_text_disable_only_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_primary_text_disable_only_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_primary_text_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_primary_text_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_search_url_text.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_secondary_text_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/abc_secondary_text_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/switch_thumb_material_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/color/switch_thumb_material_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_answer.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_answer_low.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_answer_video.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_answer_video_low.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_decline.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-anydpi-v21/ic_call_decline_low.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/abc_action_bar_item_background_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/abc_btn_colored_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/abc_dialog_material_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/abc_edit_text_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/abc_list_divider_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v21/notification_action_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v23/abc_control_background_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v23/compat_splash_screen.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-v23/compat_splash_screen_no_icon_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable-watch-v20/abc_dialog_material_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_borderless_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_check_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_check_material_anim.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_default_mtrl_shape.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_radio_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_btn_radio_material_anim.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_cab_background_internal_bg.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_cab_background_top_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_ab_back_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_arrow_drop_right_black_24dp.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_clear_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_go_search_api_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_copy_mtrl_am_alpha.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_cut_mtrl_alpha.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_overflow_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_paste_mtrl_am_alpha.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_selectall_mtrl_alpha.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_menu_share_mtrl_alpha.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_search_api_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ic_voice_search_api_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_item_background_holo_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_item_background_holo_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_list_selector_background_transition_holo_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_list_selector_background_transition_holo_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_list_selector_holo_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_list_selector_holo_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ratingbar_indicator_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ratingbar_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_ratingbar_small_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_seekbar_thumb_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_seekbar_tick_mark_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_seekbar_track_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_spinner_textfield_background_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_star_black_48dp.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_star_half_black_48dp.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_switch_thumb_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_tab_indicator_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_text_cursor_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_textfield_search_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/abc_vector_test.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_checkbox_checked_mtrl.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_checkbox_checked_to_unchecked_mtrl_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_checkbox_unchecked_mtrl.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_checkbox_unchecked_to_checked_mtrl_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_radio_off_mtrl.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_radio_off_to_on_mtrl_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_radio_on_mtrl.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/btn_radio_on_to_off_mtrl_animation.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/icon_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/monochrome_icon_original.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/notification_bg.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/notification_bg_low.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/notification_icon_background.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/notification_tile_bg.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/test_level_drawable.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/tooltip_frame_dark.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/drawable/tooltip_frame_light.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_checkbox_checked_mtrl_animation_interpolator_0.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_checkbox_checked_mtrl_animation_interpolator_1.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_checkbox_unchecked_mtrl_animation_interpolator_0.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_checkbox_unchecked_mtrl_animation_interpolator_1.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_radio_to_off_mtrl_animation_interpolator_0.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/btn_radio_to_on_mtrl_animation_interpolator_0.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/interpolator/fast_out_slow_in.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-v21/notification_action.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-v21/notification_action_tombstone.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-v21/notification_template_custom_big.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-v21/notification_template_icon_group.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-v26/abc_screen_toolbar.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-watch-v20/abc_alert_dialog_button_bar_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout-watch-v20/abc_alert_dialog_title_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_bar_title_item.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_bar_up_container.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_menu_item_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_menu_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_mode_bar.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_action_mode_close_item_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_activity_chooser_view.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_activity_chooser_view_list_item.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_alert_dialog_button_bar_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_alert_dialog_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_alert_dialog_title_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_cascading_menu_item_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_dialog_title_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_expanded_menu_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_list_menu_item_checkbox.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_list_menu_item_icon.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_list_menu_item_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_list_menu_item_radio.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_popup_menu_header_item_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_popup_menu_item_layout.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_screen_content_include.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_screen_simple.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_screen_simple_overlay_action_mode.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_screen_toolbar.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_search_dropdown_item_icons_2line.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_search_view.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_select_dialog_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/abc_tooltip.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/custom_dialog.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/ime_base_split_test_activity.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/ime_secondary_split_test_activity.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_media_action.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_media_cancel_action.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_big_media.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_big_media_custom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_big_media_narrow.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_big_media_narrow_custom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_lines_media.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_media.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_media_custom.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_part_chronometer.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/notification_template_part_time.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/select_dialog_item_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/select_dialog_multichoice_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/select_dialog_singlechoice_material.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/splash_screen_view.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/layout/support_simple_spinner_dropdown_item.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/mipmap-anydpi-v26/ic_launcher.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/mipmap-anydpi-v26/ic_launcher_round.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/xml/cdv_core_file_provider_paths.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/xml/config.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/xml/sharing_paths.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |
| res/xml/splits0.xml | XML/конфиги | без изменений (извлечён как есть) | бинарный AXML (ресурс) |

---

## 4. Java-часть (jadx)

- Пакет приложения: `com.sofarsogood.incredibox` (Incredibox / So Far So Good, модификация Wildroid.ru) — `MainActivity.java` (наследует `org.apache.cordova.CordovaActivity`), `BuildConfig.java`, `C0471R.java`, `p011Kt/vJsmdn.java`.
- Вставка репакэджера: пакет `apkvision` (9 классов: `C0895`–`C0899`, `YnLbgyrEk`, `sVMbOPAtE` и др.) — подключается из `MainActivity`.
- Плагины: `com.verso.cordova.clipboard` (Clipboard).
- Разбивка декомпилированных классов (2373 всего): androidx — 1061, kotlin — 661, kotlinx — 481, org — 116, android — 32, apkvision — 9, com — 7, io — 2, nl — 4.

---

## 5. Осталось сделать

1. ~~Развернуть контрольные структуры~~ ✅ выполнено: 30/30 `while-switch`-автоматов развёрнуты (плюс 1 split-dispatch обработан); остались только bootstrap-декодер (анти-тамипер) и обычные циклы.
2. ~~Завершить ренейминг~~ ✅ выполнено: ~5408 биндингов переименованы осмысленно; удалён анти-дебаг (ReDoS verifyFn + antiDebugging) и весь bootstrap-декодер; smoke-тест пройден (done-ok). Остаётся 136 уникальных коротких имён (из них `$` — jQuery, `a/b/x/y` — арифметика) — полировочный этап.
3. **Верификация**: прогнать восстановленный движок (JSDOM/браузер) и сравнить поведение с оригиналом (smoke-тест, звуковые/визуальные сцены).
4. **Опционально**: beautify `app.html`/`index.html` и `style.min.css` (сейчас 1 строка); декомпилировать бинарный AXML (`AndroidManifest.xml`, `res/*.xml`) через apktool/axmlprinter; разобрать `AVConfig.json` (извлечь TTF-шрифты, понять формат контейнера).
5. ✅ **Локальный API-бэкенд создан** (`restored/game-engine/backend/`): статика assets/www + все эндпоинты `ph4/api.php` (live/top/mix-search/mix-stat/mix-restore/modio/mix-save/delete-mix/mix-save-stat/mail) + `js/apps.js`; HTTP 8090, HTTPS 8443. Движок реально обращается к нему (проверено).
