// ===========================================================================
// Incredibox RUS (Wildroid.ru, id_port=1754) — JS игровой движок (deobfuscated)
// Источник: wildroid_port1754.apk (com.sofarsogood.incredibox, 149 276 649 Б,
// SHA-256 6a9071ca4aebf8b743ff095bb5edd1c4230073c313f29892bcd30de5089ba9e3)
// Статус: ПОЛНАЯ деобфускация + осмысленный ренейминг.
// - строки раскрыты (10 040 подстановок, сдвиг массива строк = 461);
// - 30 while/switch-автоматов развёрнуты; 55 opaque-предикатов удалены;
// - 237 хелпер-обёрток инлайннуты; 1568 hex -> десятичные; 6004 ["prop"] -> .prop;
// - удалён анти-дебаг (ReDoS verifyFn + antiDebugging) и весь bootstrap-декодер
//   (stringTable удалён; lookup/legacyDecoder заменены пустыми заглушками);
// - ренейминг: ~5278 + 130 финальных ≈ ~5408 биндингов переименованы;
// - остаточные короткие имена: 136 уникальных (из них $ = jQuery, a/b/x/y = арифметика);
// - prettier; node --check OK; smoke-тест (Node vm) пройден: done-ok.
// ===========================================================================

// ===========================================================================
// Incredibox RUS (Wildroid.ru, id_port=1754) — JS игровой движок (deobfuscated)
// Источник: wildroid_port1754.apk (com.sofarsogood.incredibox, 149 276 649 Б,
// SHA-256 6a9071ca4aebf8b743ff095bb5edd1c4230073c313f29892bcd30de5089ba9e3)
// Статус: ПОЛНАЯ деобфускация + осмысленный ренейминг.
// - строки раскрыты (10 040 подстановок, сдвиг массива строк = 461);
// - 30 while/switch-автоматов развёрнуты; 55 opaque-предикатов удалены;
// - 237 хелпер-обёрток инлайннуты; 1568 hex -> десятичные; 6004 ["prop"] -> .prop;
// - мёртвые алиасы декодера удалены (362);
// - ренейминг: ~4329 (база+секции+глобальные) + 871 (батчи 00-48)
//   + 78 (финальный батч) ~ ~5278 биндингов переименованы осмысленно;
// - остаточные короткие имена: 188 уникальных (из них $ = jQuery, x/y/a/b = арифметика);
// - prettier; node --check OK.
// ===========================================================================

// ===========================================================================
// Incredibox RUS (Wildroid.ru, id_port=1754) — JS игровой движок (deobfuscated)
// Источник: wildroid_port1754.apk (com.sofarsogood.incredibox, 149 276 649 Б,
// SHA-256 6a9071ca4aebf8b743ff095bb5edd1c4230073c313f29892bcd30de5089ba9e3)
// Статус: полная деобфускация + осмысленный ренейминг.
// - строки раскрыты (10 040 подстановок, сдвиг массива строк = 461);
// - 30 while/switch-автоматов развёрнуты; 55 opaque-предикатов удалены;
// - 237 хелпер-обёрток инлайннуты; 1568 hex-литералов -> десятичные;
// - 6004 ["prop"] -> .prop; мёртвые алиасы декодера удалены (362);
// - ренейминг: ~3897 (база) + 382 (секции) + 45 (глобальные) + 5 (доп.)
//   = ~4329 биндингов переименованы осмысленно;
// - prettier; node --check OK.
// ===========================================================================

// ===========================================================================
// Incredibox RUS (Wildroid.ru, id_port=1754) — JS игровой движок (deobfuscated)
// Источник: wildroid_port1754.apk (com.sofarsogood.incredibox, 149 276 649 Б,
// SHA-256 6a9071ca4aebf8b743ff095bb5edd1c4230073c313f29892bcd30de5089ba9e3)
// Статус: все строки раскрыты (10 040 подстановок, сдвиг массива строк = 461);
// идентификаторы переименованы scope-aware (~3897 биндингов); контрольные структуры:
// 30 while/switch-автоматов развёрнуты; 55 opaque-предикатов удалены (~2 нейтрализованы);
// 237 хелпер-обёрток инлайннуты; мёртвые переменные удалены; prettier; node --check OK.
// ===========================================================================

var legacyDecoder = function () {};
var lookup = function () {};
var onceWrapper = (function () {
    var value = true;
    return function (_value, paramValue) {
      var __value = value
        ? function () {
            {
              if (paramValue) {
                var soundParam = paramValue.apply(_value, arguments);
                return ((paramValue = null), soundParam);
              }
            }
          }
        : function () {};
      return ((value = false), __value);
    };
  })(),
  once = (function () {
    var value = {
        sJSRA: "ofJns",
      },
      _value = true;
    return function (paramValue, __value) {
      if ("ofJns" !== value.sJSRA) return _value;
      else {
        var soundParam = _value
          ? function () {
              if (__value) {
                var unusedParam = __value.apply(paramValue, arguments);
                return ((__value = null), unusedParam);
              }
            }
          : function () {};
        return ((_value = false), soundParam);
      }
    };
  })(),
  versionsData = {};
function initVersion() {
  var lookupRef = lookup,
    value = {
      rXCgU: ".json",
      ZMKWq: function (_value, paramValue) {
        return _value * paramValue;
      },
      qblvw: "init versions",
    };
  if (versionsData["v" + versionIndex]) {
    (appConfig = versionsData["v" + versionIndex]).colors.every(
      (_value) => _value === appConfig.colors[0],
    ) && (appConfig.colors = versionsData.v4.colors);
    appConfig.animearray.forEach(function (_value, paramValue) {
      var moduleRef = lookupRef;
      _value.soundA = _value.name + "_a";
      _value.soundB = _value.uniqsnd ? _value.name + "_a" : _value.name + "_b";
      _value.anime = _value.name + ".png";
      _value.animeData = _value.name + value.rXCgU;
    });
    appConfig.bonusarray = appConfig.bonusarray || [];
    appConfig.recmaxloop = Math.round(180 / (appConfig.looptime / 1000));
    appConfig.recminloop = Math.round(20 / (appConfig.looptime / 1000));
    appConfig.recmintime = Math.round(
      value.ZMKWq(appConfig.recminloop, appConfig.looptime / 1000),
    );
    appConfig.recminloop = hasVersionParam ? 0 : appConfig.recminloop;
  } else
    showError({
      error: value.qblvw,
      action: "kill",
    });
}
versionsData.v1 = {
  name: "Alpha",
  version: 1,
  date: "2009",
  folder: "asset-v1/",
  looptime: 5333,
  bpm: 90,
  totalframe: 260,
  bonusloopA: false,
  bonusendloopA: false,
  colors: ["#919191", "#5f5f5f", "#4b4b4b", "#373737", "#232323", "#121212"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "1_lead",
      color: "#828282",
      uniqsnd: true,
      bat: true,
    },
    {
      name: "2_deux",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "3_kosh",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "4_shpok",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "5_tom",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "6_nouana",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "7_scratch",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "8_trill",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "9_bass",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "10_uh",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "11_nugu",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "12_guit",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "13_tromp",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "14_pouin",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "15_tung",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "16_aoun",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "17_hum",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "18_get",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "19_tellme",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "20_make",
      color: "#828282",
      uniqsnd: true,
    },
  ],
  bonusarray: [
    {
      title: "The Choir",
      name: "v1-b1-choir",
      code: [2, 4, 8, 11, 15],
      sound: "bonus-choir",
      loop: 2,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m32.92 42.22c-3.19-3.74-3.2-8.43-1.45-11.1 2.59-3.96 4.38-6.05 4.38-6.05s4.28 2.52 4.43 8.48c.06 2.28-.3 5.78-3.2 8.67 3.36-.6 6.69-2.55 8.53-5.39 2.66-4.11 2.98-9.81.48-14.12-4.33-7.47-13.17-11.29-13.17-11.29s.61 5.59-7.67 13.22c-3.73 3.43-3.36 9.32-.08 12.72 2.02 2.1 4.62 3.91 7.76 4.87z"/><path fill="#ffffff" d="m45.09 46.81h-20.18c-1.21 0-2.19.93-2.19 2.07v6.49h24.56v-6.49c0-1.15-.98-2.07-2.19-2.07z"/></svg>',
    },
    {
      title: "The Sailor",
      name: "v1-b2-sailor",
      code: [10, 11, 14, 15, 20],
      sound: "bonus-sailor",
      predrop: "predrop-sailor",
      loop: 2,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m49.71 41.97c-3.61 3.07-7.83 5.1-11.61 5.85v-19.95h10.71c.97 0 1.75-.78 1.75-1.75s-.78-1.75-1.75-1.75h-10.32c1.67-1.12 2.76-3.03 2.76-5.19 0-3.45-2.8-6.25-6.25-6.25s-6.25 2.8-6.25 6.25c0 2.16 1.1 4.06 2.76 5.19h-10.32c-.97 0-1.75.78-1.75 1.75s.78 1.75 1.75 1.75h10.71v19.95c-3.78-.76-8-2.78-11.61-5.85l-5.32 1.4c5.32 7.08 14.58 11.68 20.03 12 5.44-.33 14.7-4.93 20.03-12zm-14.72-25.53c1.52 0 2.75 1.22 2.76 2.74 0 1.52-1.23 2.75-2.74 2.76-1.52 0-2.75-1.22-2.76-2.74 0-1.52 1.22-2.75 2.74-2.76z"/></svg>',
    },
    {
      title: "Santa",
      name: "v1-b3-santa",
      code: [1, 9, 13, 14, 16],
      sound: "bonus-santa",
      predrop: "predrop-santa",
      loop: 2,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m15.77 43.6h38.46c-6.92-3.31-11.83-8.45-11.83-9.37h7.28c-5.61-3.12-10.31-8.08-10.31-9.05h7.17c-7.57-4.18-11.08-11.98-11.53-12.25-.45.27-3.96 8.07-11.53 12.25h7.17c0 .96-4.7 5.93-10.31 9.05h7.28c0 .92-4.92 6.06-11.83 9.37z"/><path fill="#ffffff" d="m32.28 48.1h5.44v6.46h-5.44z"/></svg>',
    },
  ],
};
versionsData.v2 = {
  name: "Little Miss",
  version: 2,
  date: "2012",
  folder: "asset-v2/",
  looptime: 4800,
  bpm: 100,
  totalframe: 232,
  bonusloopA: true,
  bonusendloopA: false,
  colors: ["#EB4B4B", "#C32D2D", "#9B2323", "#691E1E", "#371919", "#1c0d0d"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "beat1_boom",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "beat2_kashi",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "beat3_paomeu",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "beat4_ptttpeu",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "beat5_slupttt",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "effet1_poulll",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "effet2_tucati",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "effet3_tuilopta",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "effet4_tululou",
      color: "#828282",
      uniqsnd: true,
    },
    {
      name: "effet5_tumttt",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "melo1_nananana",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "melo2_pelulu",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "melo3_siffle",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "melo4_tatouti",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "melo5_tvutvutvu",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "coeur1_oaaah",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "coeur2_cougou",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "coeur3_porticoeur",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "voix1_isit",
      color: "#828282",
      uniqsnd: false,
    },
    {
      name: "voix2_uare",
      color: "#828282",
      uniqsnd: false,
    },
  ],
  bonusarray: [
    {
      title: "Satisfied",
      name: "v2-b1-satisfy",
      code: [1, 4, 6, 9, 12],
      sound: "bonus-satisfy",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m50.22 34.18-11.84-2.56-2.56-11.86c-.19-.88-1.44-.88-1.63 0l-2.56 11.86-11.84 2.56c-.88.19-.88 1.44 0 1.63l11.84 2.56 2.56 11.86c.19.88 1.44.88 1.63 0l2.56-11.86 11.84-2.56c.88-.19.88-1.44 0-1.63z"/><path fill="#ffffff" d="m43.66 28.13c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m50.41 22.15c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m19.07 47.13c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m25.82 41.15c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m43.65 41.15c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m50.4 47.13c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m25.84 28.13c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m19.09 22.15c1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24-2.25 1.01-2.24 2.26c0 1.24 1.01 2.25 2.26 2.24z"/></svg>',
    },
    {
      title: "Little Miss",
      name: "v2-b2-miss",
      code: [5, 6, 7, 13, 15],
      sound: "bonus-miss",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m16 32.5 19 23 19-23z"/><path fill="#ffffff" d="m28.25 18 6.75 10 6.75-10z"/><path fill="#ffffff" d="m54 28-6.75-10-6.75 10z"/><path fill="#ffffff" d="m29.5 28-6.75-10-6.75 10z"/></svg>',
    },
    {
      title: "Why this world",
      name: "v2-b3-world",
      code: [6, 8, 9, 14, 18],
      sound: "bonus-world",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m53.68 36.92s2.05-9.42.3-13.65c-1.75-4.22-7.57-8.83-7.57-8.83l-6.18 2.17 2.61 4.69-26.77 4.68c-.42.07-.7.47-.63.9l.45 2.55c.07.42.47.7.89.63l15.9-2.67-10.73 24.33c-.39.88.01 1.92.89 2.31s1.92-.01 2.31-.9l9.81-22.26 9.91 22.47c.39.88 1.42 1.29 2.31.9.88-.39 1.28-1.42.89-2.31l-11.14-25.26 8.51-1.43 8.24 11.67z"/></svg>',
    },
  ],
};
versionsData.v3 = {
  name: "Sunrise",
  version: "3",
  date: "2013",
  folder: "asset-v3/",
  looptime: 8000,
  bpm: 120,
  totalframe: 384,
  bonusloopA: true,
  bonusendloopA: true,
  colors: ["#6E96A0", "#3C646E", "#28505A", "#143C46", "#002832", "#01141A"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "drum1_ballet",
      color: "#1EB482",
      uniqsnd: true,
    },
    {
      name: "drum2_kick",
      color: "#1EB482",
      uniqsnd: true,
    },
    {
      name: "drum3_snare",
      color: "#1EB482",
      uniqsnd: true,
    },
    {
      name: "drum4_lead",
      color: "#1EB482",
      uniqsnd: true,
    },
    {
      name: "drum5_charley",
      color: "#1EB482",
      uniqsnd: true,
    },
    {
      name: "effet1_long",
      color: "#50B4E6",
      uniqsnd: false,
    },
    {
      name: "effet2_daft1",
      color: "#50B4E6",
      uniqsnd: true,
    },
    {
      name: "effet3_tududu",
      color: "#50B4E6",
      uniqsnd: true,
    },
    {
      name: "effet4_daft2",
      color: "#50B4E6",
      uniqsnd: true,
    },
    {
      name: "effet5_rythme",
      color: "#50B4E6",
      uniqsnd: false,
    },
    {
      name: "melo1_tuu",
      color: "#FA5050",
      uniqsnd: true,
    },
    {
      name: "melo2_indien",
      color: "#FA5050",
      uniqsnd: true,
    },
    {
      name: "melo3_armo",
      color: "#FA5050",
      uniqsnd: true,
    },
    {
      name: "melo4_clav",
      color: "#FA5050",
      uniqsnd: false,
    },
    {
      name: "melo5_siffle",
      color: "#FA5050",
      uniqsnd: true,
    },
    {
      name: "voix1_waya",
      color: "#E6C832",
      uniqsnd: true,
    },
    {
      name: "voix2_ride",
      color: "#E6C832",
      uniqsnd: false,
    },
    {
      name: "voix3_over",
      color: "#E6C832",
      uniqsnd: false,
    },
    {
      name: "voix4_colors",
      color: "#E6C832",
      uniqsnd: true,
    },
    {
      name: "voix5_sunrise",
      color: "#E6C832",
      uniqsnd: false,
    },
  ],
  bonusarray: [
    {
      title: "Lill Child",
      name: "v3-b1-child",
      code: [2, 4, 9, 14, 16],
      sound: "bonus-child",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m48.5 35.75c-1.8-1.84-1.36-4.24-.98-5.44.1-.3-.18-.6-.49-.52-1.22.29-3.63.75-4.91-.98-1.6-2.16-.58-4.2.16-5.19.19-.25.05-.6-.26-.65-1.03-.18-2.88-.66-3.85-1.93-1.27-1.65-.75-3.49-.31-4.79-1.99-.3-4.08-.29-6.23.1-8.34 1.51-14.78 8.57-15.48 17.02-.94 11.21 7.88 20.6 18.89 20.6 9.99 0 18.17-7.73 18.9-17.53-1.38.38-3.97.81-5.43-.68zm-13.47 5.74c-3.58 0-6.49-2.91-6.49-6.49s2.91-6.49 6.49-6.49 6.49 2.91 6.49 6.49-2.91 6.49-6.49 6.49z"/><path fill="#ffffff" d="m44.79 16.11c.33.1.63.14.77-.13s1.93-3.98 2.1-4.35-.79-1.2-1.76-1.44c-1.17-.29-2.04-.28-2.29.23-.15.3-.24 4.31-.21 4.62.04.3 1.05.98 1.38 1.08z"/><path fill="#ffffff" d="m49.02 23.62c.93.25 3.01-.24 3.27-.79.25-.55.98-6.72-1.08-6.21-1.6.4-2.82 1.05-3.34 2.7-.42 1.34-.16 3.94 1.15 4.3z"/></svg>',
    },
    {
      title: "Dance",
      name: "v3-b2-dance",
      code: [2, 3, 5, 6, 14],
      sound: "bonus-dance",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m19.24 40.25c-2.4 2.4-4.5 8.4-4.5 8.4s6-2.1 8.4-4.5z"/><path fill="#ffffff" d="m25.97 46.98c-2.4 2.4-4.5 8.4-4.5 8.4s6-2.1 8.4-4.5z"/><path fill="#ffffff" d="m46.11 37.37 6.67-11.07c1.63-2.7 1.38-8.12.26-9.23s-6.52-1.36-9.23.26l-11.07 6.67-12.18-.23-5.71 5.71 12.89 12.89 12.89 12.89 5.71-5.71zm-10.82-10.82 11.07-6.67 3.87 3.87-6.69 11.05z"/></svg>',
    },
    {
      title: "Sunrise",
      name: "v3-b3-sunrise",
      code: [6, 11, 13, 16, 18],
      sound: "bonus-sunrise",
      predrop: "predrop",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m47 27h-12-12l-3 9.5h15 15z"/><path fill="#ffffff" d="m53 41h-18-18l-3 10h21 21z"/><path fill="#ffffff" d="m27 13.5v9h4.75v-4.5h6.5v4.5h4.75v-9z"/></svg>',
    },
  ],
};
versionsData.v4 = {
  name: "The Love",
  version: "4",
  date: "2014",
  folder: "asset-v4/",
  looptime: 8000,
  bpm: 120,
  totalframe: 384,
  bonusloopA: true,
  bonusendloopA: false,
  colors: ["#D8A365", "#BA7B3D", "#A16224", "#6A3501", "#422101", "#201200"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "drum1_kick",
      color: "#E5A90E",
      uniqsnd: false,
    },
    {
      name: "drum2_snare",
      color: "#E5A90E",
      uniqsnd: false,
    },
    {
      name: "drum3_touti",
      color: "#E5A90E",
      uniqsnd: true,
    },
    {
      name: "drum4_charley",
      color: "#E5A90E",
      uniqsnd: true,
    },
    {
      name: "drum5_chatom",
      color: "#E5A90E",
      uniqsnd: false,
    },
    {
      name: "effect1_bass",
      color: "#0CB6CB",
      uniqsnd: false,
    },
    {
      name: "effect2_enigmatic",
      color: "#0CB6CB",
      uniqsnd: true,
    },
    {
      name: "effect3_cry",
      color: "#0CB6CB",
      uniqsnd: true,
    },
    {
      name: "effect4_odoyouno",
      color: "#0CB6CB",
      uniqsnd: true,
    },
    {
      name: "effect5_oua",
      color: "#0CB6CB",
      uniqsnd: true,
    },
    {
      name: "melo1_toun",
      color: "#F42828",
      uniqsnd: false,
    },
    {
      name: "melo2_flute",
      color: "#F42828",
      uniqsnd: false,
    },
    {
      name: "melo3_neou",
      color: "#F42828",
      uniqsnd: false,
    },
    {
      name: "melo4_hu",
      color: "#F42828",
      uniqsnd: true,
    },
    {
      name: "melo5_ah",
      color: "#F42828",
      uniqsnd: true,
    },
    {
      name: "voice1_feel",
      color: "#787DFF",
      uniqsnd: false,
    },
    {
      name: "voice2_chillin",
      color: "#787DFF",
      uniqsnd: true,
    },
    {
      name: "voice3_yeah",
      color: "#787DFF",
      uniqsnd: true,
    },
    {
      name: "voice4_filback",
      color: "#787DFF",
      uniqsnd: false,
    },
    {
      name: "voice5_teylo",
      color: "#787DFF",
      uniqsnd: true,
    },
  ],
  bonusarray: [
    {
      title: "Love",
      name: "v4-b1-love",
      code: [1, 2, 6, 11, 17],
      sound: "bonus1_love",
      predrop: "bonus_predrop",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><circle fill="#ffffff" cx="35" cy="35" r="2.25"/><path fill="#ffffff" d="m49.41 41.33c-1.91 3.57-5.95 7.03-6.12 7.17-.43.37-.96.55-1.49.55-.65 0-1.3-.27-1.75-.81-.82-.97-.71-2.42.26-3.25.04-.03 3.55-3.05 5.05-5.84.99-1.84 3.58-9.91 5.63-16.61-3.71-4.75-9.48-7.8-15.97-7.8-11.19 0-20.26 9.07-20.26 20.26s9.07 20.26 20.26 20.26 20.26-9.07 20.26-20.26c0-2.41-.42-4.72-1.2-6.87-1.64 5.21-3.64 11.29-4.66 13.2zm-22.24-6.33c0-4.32 3.5-7.83 7.83-7.83s7.83 3.51 7.83 7.83-3.51 7.83-7.83 7.83-7.83-3.5-7.83-7.83z"/></svg>',
    },
    {
      title: "Follow",
      name: "v4-b2-follow",
      code: [1, 6, 8, 12, 18],
      sound: "bonus2_follow",
      predrop: "bonus_predrop",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m58.79 27.62c-.72-1.84-11.67.73-24.46 5.74s-22.57 10.57-21.84 12.41c.35.9 3.16.74 7.43-.24 0 0-.01.01-.02.02 4.77 6.81 13.72 9.76 21.8 6.59s12.64-11.41 11.51-19.65c0 0-.02 0-.03 0 3.8-2.18 5.97-3.98 5.62-4.88z"/><path fill="#ffffff" d="m32.65 29.08c6.1-2.39 12-4.32 16.73-5.47-4.89-6.2-13.4-8.78-21.13-5.75s-12.21 10.71-11.59 18.58c4.25-2.36 9.89-4.96 15.99-7.35z"/></svg>',
    },
    {
      title: "Eagle",
      name: "v4-b3-eagle",
      code: [1, 3, 6, 13, 16],
      sound: "bonus3_eagle",
      predrop: "bonus_predrop",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m47.05 31.66c1.89-.04 3.9-.14 4.59-.14 2.39 0 2.47-3.98.08-3.98h-25.78l-11.56 21.73h42.25z"/><path fill="#ffffff" d="m38.48 14.41c-.17-.26-1.36.4-2.24.3-.41-.05-1.37-.28-1.84-.42s-1.89-.29-2.31.08c-.14.12-1.55 3.06-2.27 4.69-2.55.02-7.28 0-8.06 0-2.39 0-2.47 3.98-.08 3.98h20.46l-3.67-8.63z"/></svg>',
    },
  ],
};
versionsData.v5 = {
  name: "Brazil",
  version: "5",
  date: "2016",
  folder: "asset-v5/",
  looptime: 8000,
  bpm: 120,
  totalframe: 384,
  bonusloopA: true,
  bonusendloopA: false,
  colors: ["#6EB950", "#41A032", "#2D7D28", "#235023", "#14321E", "#0A1910"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "1_poum",
      color: "#FAB405",
      uniqsnd: true,
    },
    {
      name: "2_creuki",
      color: "#FAB405",
      uniqsnd: true,
    },
    {
      name: "3_shaka",
      color: "#FAB405",
      uniqsnd: true,
    },
    {
      name: "4_chouk",
      color: "#FAB405",
      uniqsnd: true,
    },
    {
      name: "5_kaliak",
      color: "#FAB405",
      uniqsnd: true,
    },
    {
      name: "6_tek",
      color: "#23BEE1",
      uniqsnd: true,
    },
    {
      name: "7_tuk",
      color: "#23BEE1",
      uniqsnd: true,
    },
    {
      name: "8_teung",
      color: "#23BEE1",
      uniqsnd: true,
    },
    {
      name: "9_ting",
      color: "#23BEE1",
      uniqsnd: true,
    },
    {
      name: "10_kougou",
      color: "#23BEE1",
      uniqsnd: true,
    },
    {
      name: "11_parimba",
      color: "#64B92D",
      uniqsnd: true,
    },
    {
      name: "12_coloko",
      color: "#64B92D",
      uniqsnd: true,
    },
    {
      name: "13_clav",
      color: "#64B92D",
      uniqsnd: true,
    },
    {
      name: "14_tromp",
      color: "#64B92D",
      uniqsnd: true,
    },
    {
      name: "15_trompolo",
      color: "#64B92D",
      uniqsnd: true,
    },
    {
      name: "16_bass",
      color: "#E63C14",
      uniqsnd: true,
    },
    {
      name: "17_wa",
      color: "#E63C14",
      uniqsnd: true,
    },
    {
      name: "18_ya",
      color: "#E63C14",
      uniqsnd: true,
    },
    {
      name: "19_palapa",
      color: "#E63C14",
      uniqsnd: true,
    },
    {
      name: "20_oh",
      color: "#E63C14",
      uniqsnd: true,
    },
  ],
  bonusarray: [
    {
      title: "Felicidade",
      name: "v5-b1-felicidade",
      code: [1, 3, 6, 10, 16],
      sound: "bonus-felicidade",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m58.32 46.84c-1.36-1.94-3.77-4.93-8.05-8.46-4.58-3.78-8.07-5.17-8.07-5.17s2.01-3.72 2.76-5.12c.76-1.4 1.93-3.95 1.42-4.46s-3.05.66-4.46 1.42c-1.4.75-5.12 2.76-5.12 2.76s-1.39-3.49-5.17-8.07c-3.53-4.28-6.52-6.69-8.47-8.05-1.01-.71-1.63 1.03-2.12 3.95-.95 5.65-1.51 12.75 4.61 22.96 0 0-6.55 4.59-8.19 5.64-1 .64-.81 1.43-.44 1.85.38.43 3.03 3.18 3.39 3.52.33.37 3.09 3.02 3.52 3.39.42.37 1.21.56 1.85-.44 1.05-1.65 5.64-8.19 5.64-8.19 10.21 6.11 17.31 5.56 22.96 4.61 2.91-.49 4.65-1.11 3.95-2.12z"/></svg>',
    },
    {
      title: "Chegou",
      name: "v5-b2-chegou",
      code: [1, 4, 9, 13, 17],
      sound: "bonus-chegou",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m52.1 28.64c-2.59-4.15-7.97-8.13-7.97-8.13s.59-2.22.44-2.88c-.09-.36-1.13-.93-1.13-.93s-1.08-.49-1.42-.34c-.63.28-2.03 2.09-2.03 2.09s-6.42-1.88-11.29-1.42c-4.88.45-10.79 3.01-10.79 3.01s-1.59 3.22-1.79 3.61c1.28 1.53 5.55 4.32 6.24 4.74.78-1.1 2.09-2.66 2.52-3.02.72-.6 1.31-.65 2-.2.9.59-.13 2.8-1.44 5.11 1.94 1.27 5.75 3.25 7.03 3.89 1.1-2.22 2.78-4.64 4.26-3.91s.56 3.54-.53 5.76c1.28.63 5.17 2.46 7.35 3.24 1.05-2.44 2.19-4.6 3.19-4.24.78.28 1.1.78 1.05 1.71-.03.56-.47 2.55-.88 3.84.76.3 5.56 2.01 7.55 2.1.2-.4 1.79-3.61 1.79-3.61s-1.55-6.26-4.14-10.41z"/><path fill="#ffffff" d="m19.81 45.46h16.5v4.5h-16.5z" transform="matrix(.44416612 -.89594445 .89594445 .44416612 -27.15 51.67)"/></svg>',
    },
    {
      title: "Musica",
      name: "v5-b3-musica",
      code: [1, 5, 7, 14, 19],
      sound: "bonus-musica",
      loop: 1,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m47.78 26.87-6.14 4.09-6.14-4.09-6.14 4.09v-9.21l-6.14-8.19-6.14 8.19v30.7h13.81v-6.9c0-2.54 2.06-4.6 4.6-4.6s4.6 2.06 4.6 4.6v6.9h13.81v-21.49l-6.14-4.09z"/></svg>',
    },
  ],
};
versionsData.v6 = {
  name: "Alive",
  version: "6",
  date: "2018",
  folder: "asset-v6/",
  looptime: 7111,
  bpm: 135,
  totalframe: 342,
  bonusloopA: false,
  bonusendloopA: false,
  colors: ["#A07DFA", "#825FD2", "#5F3CA0", "#371464", "#230A41", "#110521"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "1_kick",
      color: "#1e96be",
      uniqsnd: true,
    },
    {
      name: "2_snare",
      color: "#1e96be",
      uniqsnd: true,
    },
    {
      name: "3_kanye",
      color: "#1e96be",
      uniqsnd: true,
    },
    {
      name: "4_tuctuc",
      color: "#1e96be",
      uniqsnd: true,
    },
    {
      name: "5_break",
      color: "#1e96be",
      uniqsnd: true,
    },
    {
      name: "6_cribasse",
      color: "#825fd2",
      uniqsnd: true,
    },
    {
      name: "7_distotut",
      color: "#825fd2",
      uniqsnd: true,
    },
    {
      name: "8_screw",
      color: "#825fd2",
      uniqsnd: true,
    },
    {
      name: "9_shaolin",
      color: "#825fd2",
      uniqsnd: true,
    },
    {
      name: "10_shower",
      color: "#825fd2",
      uniqsnd: true,
    },
    {
      name: "11_basse",
      color: "#e11419",
      uniqsnd: true,
    },
    {
      name: "12_hou",
      color: "#e11419",
      uniqsnd: true,
    },
    {
      name: "13_clav",
      color: "#e11419",
      uniqsnd: true,
    },
    {
      name: "14_synth",
      color: "#e11419",
      uniqsnd: true,
    },
    {
      name: "15_yah",
      color: "#e11419",
      uniqsnd: true,
    },
    {
      name: "16_hurry",
      color: "#f06400",
      uniqsnd: true,
    },
    {
      name: "17_good",
      color: "#f06400",
      uniqsnd: true,
    },
    {
      name: "18_mind",
      color: "#f06400",
      uniqsnd: true,
    },
    {
      name: "19_haha",
      color: "#f06400",
      uniqsnd: true,
    },
    {
      name: "20_wow",
      color: "#f06400",
      uniqsnd: true,
    },
  ],
  bonusarray: [
    {
      title: "Alive",
      name: "v6-b1-alive",
      code: [4, 6, 9, 14, 18],
      sound: "bonus-alive",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m19.8 38.4c-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24 1.24 0 2.25-1.01 2.24-2.26s-1.01-2.25-2.26-2.24z"/><path fill="#ffffff" d="m26.02 16.14c1.24 0 2.25-1.01 2.24-2.26 0-1.24-1.01-2.25-2.26-2.24-1.24 0-2.25 1.01-2.24 2.26 0 1.24 1.01 2.25 2.26 2.24z"/><path fill="#ffffff" d="m51.58 35.81c-.59-.59-1.23-1.1-1.9-1.53s-24.11-15.33-24.11-15.33l6.54 12.33-17.93-12.01 19.52 30.69c.46.73 1 1.43 1.64 2.08 4.48 4.48 11.75 4.48 16.23 0s4.48-11.75 0-16.23zm-3.12 13.1c-2.76 2.76-7.22 2.76-9.98 0s-2.76-7.22 0-9.98 7.22-2.76 9.98 0 2.76 7.22 0 9.98z"/></svg>',
    },
    {
      title: "Busta",
      name: "v6-b2-busta",
      code: [1, 2, 8, 11, 16],
      sound: "bonus-busta",
      predrop: "predrop-busta",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m38.29 29.94c-9.04-3.6-17.12-1.7-26.01 2.5 3.57 9.16 8.13 16.09 17.18 19.69 9.04 3.6 17.12 1.7 26.01-2.5-3.57-9.16-8.14-16.09-17.18-19.69zm2.14 13.71c-1.44 3.62-5.54 5.39-9.16 3.94-3.62-1.44-5.39-5.54-3.94-9.16 1.44-3.62 5.54-5.39 9.16-3.94 3.62 1.44 5.39 5.54 3.94 9.16z"/><path fill="#ffffff" d="m56 33.26c.24.53.22.92-.19 1.16-.63.37-.54.31-.97.55-.35.2-.66.09-1.05-.49-4.28-6.24-7.45-9.17-13.95-11.7-6.46-2.51-11.59-2.25-17.21-1.37-3.23.51-3.44-.35-2.62-1.29s2.71-1.09 2.5-2.05c-.22-1.01-2.94.6-3.94-.1-1.18-.83 1.5-2.7 5.61-3.57 9.65-2.04 24.06 1.68 31.82 18.85z"/></svg>',
    },
    {
      title: "VR",
      name: "v6-b3-vr",
      code: [3, 8, 12, 11, 20],
      sound: "bonus-vr",
      predrop: "predrop-vr",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m34.92 13.89-20.84 35.33h41.83zm.08 23.88c-2.33 0-4.22-1.89-4.22-4.22s1.89-4.22 4.22-4.22 4.22 1.89 4.22 4.22-1.89 4.22-4.22 4.22z"/></svg>',
    },
  ],
};
versionsData.v7 = {
  name: "Jeevan",
  version: "7",
  date: "2019",
  folder: "asset-v7/",
  looptime: 6857,
  bpm: 140,
  totalframe: 342,
  bonusloopA: true,
  bonusendloopA: true,
  colors: ["#FE6E23", "#D65A1E", "#AE4619", "#863214", "#551E05", "#2B0F02"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "1_lead",
      color: "#ff6419",
      uniqsnd: true,
    },
    {
      name: "2_pouin",
      color: "#ff6419",
      uniqsnd: false,
    },
    {
      name: "3_tung",
      color: "#ff6419",
      uniqsnd: true,
    },
    {
      name: "4_tabla",
      color: "#ff6419",
      uniqsnd: true,
    },
    {
      name: "5_tuduki",
      color: "#ff6419",
      uniqsnd: true,
    },
    {
      name: "6_bass",
      color: "#e11923",
      uniqsnd: false,
    },
    {
      name: "7_bourdon",
      color: "#e11923",
      uniqsnd: true,
    },
    {
      name: "8_campan",
      color: "#e11923",
      uniqsnd: true,
    },
    {
      name: "9_kum",
      color: "#e11923",
      uniqsnd: false,
    },
    {
      name: "10_string",
      color: "#e11923",
      uniqsnd: false,
    },
    {
      name: "11_citar",
      color: "#328cd2",
      uniqsnd: true,
    },
    {
      name: "12_guit",
      color: "#328cd2",
      uniqsnd: true,
    },
    {
      name: "13_tromp",
      color: "#328cd2",
      uniqsnd: false,
    },
    {
      name: "14_taoung",
      color: "#328cd2",
      uniqsnd: true,
    },
    {
      name: "15_sifle",
      color: "#328cd2",
      uniqsnd: false,
    },
    {
      name: "16_djindr",
      color: "#32b441",
      uniqsnd: true,
    },
    {
      name: "17_djinga",
      color: "#32b441",
      uniqsnd: true,
    },
    {
      name: "18_djinta",
      color: "#32b441",
      uniqsnd: true,
    },
    {
      name: "19_jeevan",
      color: "#32b441",
      uniqsnd: false,
    },
    {
      name: "20_yaha",
      color: "#32b441",
      uniqsnd: false,
    },
  ],
  bonusarray: [
    {
      title: "Kofitez",
      name: "v7-b1-kofitez",
      code: [1, 2, 4, 16, 17],
      sound: "bonus_kofitez",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m56.95 28.37s-5.09.87-10.15 4.4c.05.72.09 1.45.09 2.2 0 8.65-3.47 15.01-6.07 18.57 3.68-.51 8.5-2.15 12.26-7.09 5.66-7.44 3.87-18.08 3.87-18.08z"/><path fill="#ffffff" d="m25.48 23.01c-2.95-2.79-5.39-3.91-5.39-3.91s-.95 2.45-1.25 6.31c1.52.59 3.27 1.39 5.08 2.47.41-1.77.95-3.4 1.56-4.87z"/><path fill="#ffffff" d="m35 16.46s-7.39 6.82-7.39 18.5 7.39 18.5 7.39 18.5 7.39-6.82 7.39-18.5-7.39-18.5-7.39-18.5z"/><path fill="#ffffff" d="m51.16 25.42c-.3-3.86-1.25-6.31-1.25-6.31s-2.44 1.12-5.39 3.9c.61 1.48 1.15 3.1 1.56 4.87 1.81-1.08 3.55-1.88 5.08-2.47z"/><path fill="#ffffff" d="m13.05 28.37s5.09.87 10.15 4.4c-.05.72-.09 1.45-.09 2.2 0 8.65 3.47 15.01 6.07 18.57-3.68-.51-8.5-2.15-12.26-7.09-5.66-7.44-3.87-18.08-3.87-18.08z"/></svg>',
    },
    {
      title: "Sapna",
      name: "v7-b2-sapna",
      code: [1, 3, 6, 14, 15],
      sound: "bonus_sapna",
      predrop: "predrop_sapna",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m16 24.5 1 4v25.5h11.26v-18.75c0-3.72 3.02-6.74 6.74-6.74s6.74 3.02 6.74 6.74v18.75h11.26v-25.5l1-4z"/><path fill="#ffffff" d="m51 16h-9.82l-6.18-4-6.18 4h-9.82l-1 4h34z"/></svg>',
    },
    {
      title: "Kabikabi",
      name: "v7-b3-kabikabi",
      code: [7, 8, 10, 11, 19],
      sound: "bonus_kabikabi",
      loop: 3,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m53.97 23.77c-2.74-2.04-6.34-2.55-9.82-2.84.3-1.43.85-3.46 1.31-4.65.94-2.43-.61-1.91-1.54-.83-.6.71-2.21 3.01-2.91 4.32-.57 1.06-1.88.69-1.74-.35.28-2.05 1.02-4.43 2.12-6.98.72-1.66-.71-1.53-1.43-.77-1.67 1.77-4.08 6.08-4.68 7.28-.65 1.29-2.1.72-1.91-.4.42-2.55 2.62-7.76 2.87-8.37.38-.93-.51-1.64-1.78-.42-.66.64-3.61 4.08-5.93 9.1-3.74-.65-7.51-.75-11.02 1.54-6.26 4.09-6.28 13.27-2 18 3.14 3.47 4.88 4.96 6.19 9.84 1.55 5.8 5.26 9.94 11.12 10.6 5.31.59 9.18-3.3 11.57-7.58 2.06-3.69 4.63-6.02 9.94-9.78 6.12-4.33 5.07-13.65-.35-17.69zm-30.33 12.83c-3.42-.41-5.86-3.51-5.45-6.93s3.51-5.86 6.93-5.45 5.86 3.51 5.45 6.93-3.51 5.86-6.93 5.45zm12.16 6.98c-.17.85-1.24 1.53-3.81 1.02-2.5-.5-2.68-1.49-2.44-2.49.26-1.1 3.08-5.22 4.12-5.02 1.09.21 2.4 5.14 2.14 6.5zm15.83-9.89c-.42 3.54-3.64 6.07-7.18 5.65s-6.07-3.64-5.65-7.18 3.64-6.07 7.18-5.65 6.07 3.64 5.65 7.18z"/></svg>',
    },
  ],
};
versionsData.v8 = {
  name: "Dystopia",
  version: "8",
  date: "2020",
  folder: "asset-v8/",
  looptime: 6857,
  bpm: 140,
  totalframe: 328,
  bonusloopA: true,
  bonusendloopA: false,
  colors: ["#779295", "#5F7E7B", "#476761", "#304D47", "#1B312F", "#0F1918"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "1_atlanta",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "2_tuctom",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "3_foubreak",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "4_koukaki",
      color: "#5f7e7b",
      uniqsnd: true,
    },
    {
      name: "5_koungou",
      color: "#5f7e7b",
      uniqsnd: true,
    },
    {
      name: "6_bass",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "7_monk",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "8_sonar",
      color: "#5f7e7b",
      uniqsnd: true,
    },
    {
      name: "9_souffle",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "10_epifle",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "11_arpeg",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "12_tromp",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "13_pizzi",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "14_organ",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "15_synth",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "16_follow",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "17_choir",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "18_houhou",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "19_reach",
      color: "#5f7e7b",
      uniqsnd: false,
    },
    {
      name: "20_believe",
      color: "#5f7e7b",
      uniqsnd: false,
    },
  ],
  bonusarray: [
    {
      title: "Riveria",
      name: "v8-b1-riviera",
      code: [1, 6, 7, 11, 19],
      sound: "21_bonus_riviera",
      loop: 6,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m24.51 22.76-.24-9.01c-.02-.69-.58-1.25-1.29-1.27-.7.02-1.27.58-1.29 1.27l-.24 9.01-5.22 5.22v24.54h13.5v-24.54z"/><path fill="#ffffff" d="m47.91 12.48h-13.68s0 40.04 0 40.04h19.54s0-21.52 0-21.52l-5.86-5.86s0-12.66 0-12.66zm-3.42 10.13h-6.84v-6.84h6.84z"/></svg>',
    },
    {
      title: "Zemetekile",
      name: "v8-b2-zemetekile",
      code: [1, 2, 3, 4, 10],
      sound: "22_bonus_zemetekile",
      loop: 6,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m60.46 31.04s-8.45-2.14-17.42-.64c-7.45 1.25-15.17 2.5-17.79 2.93-3.69-3.92-10.63-11.11-11.2-11.75-.87-.96-2.06-.69-1.8.56l4.05 16.5c-1.22.26-4.09 1.1-5.44 3.49 2.3 1.54 5.28 1.02 6.47.72l.88 3.57 8.14-.98-1.73 6.87c.13.44.38.71.57.66l10.94-2.38c.46-.1.81-.47.88-.93l2.87-6.35s4.89-1.12 10.45-3.05c8.21-2.85 10.81-6.39 10.81-6.39l-.68-2.84z"/><path fill="#ffffff" d="m34.44 21.58c-4.07 0-7.21 3.12-7.92 6.98l15.41-2.53c-1.42-2.54-4.37-4.45-7.48-4.45z"/></svg>',
    },
    {
      title: "Cumulor",
      name: "v8-b3-cumulor",
      code: [4, 5, 14, 16, 18],
      sound: "23_bonus_cumulor",
      loop: 6,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m33.91 13.73-22.42 33.54h34.69z"/><path fill="#ffffff" d="m40.85 19.38 10.14 27.89h7.52z"/></svg>',
    },
  ],
};
versionsData.v9 = {
  name: "Wekiddy",
  version: "9",
  date: "2023",
  folder: "asset-v9/",
  looptime: 5053,
  bpm: 95,
  totalframe: 242,
  bonusloopA: true,
  bonusendloopA: false,
  colors: ["#008EFF", "#005CFA", "#0048C3", "#00348C", "#002055", "#00102B"],
  format: ["mp3", "mp4", "ld", "hd"],
  animearray: [
    {
      name: "01_boo_9",
      color: "#9448ff",
      uniqsnd: false,
    },
    {
      name: "02_kevin",
      color: "#fa340f",
      uniqsnd: false,
    },
    {
      name: "03_double_k",
      color: "#19d428",
      uniqsnd: false,
    },
    {
      name: "04_blue_gt",
      color: "#2c86fe",
      uniqsnd: true,
    },
    {
      name: "05_mj_182",
      color: "#19d428",
      uniqsnd: true,
    },
    {
      name: "06_boom_fuzz",
      color: "#2c86fe",
      uniqsnd: false,
    },
    {
      name: "07_asap_bee",
      color: "#19d428",
      uniqsnd: false,
    },
    {
      name: "08_m_o_g",
      color: "#ffca06",
      uniqsnd: false,
    },
    {
      name: "09_arashi",
      color: "#2c86fe",
      uniqsnd: false,
    },
    {
      name: "10_big_duke",
      color: "#fa340f",
      uniqsnd: false,
    },
    {
      name: "11_swingy",
      color: "#2c86fe",
      uniqsnd: false,
    },
    {
      name: "12_d_invaders",
      color: "#19d428",
      uniqsnd: false,
    },
    {
      name: "13_doo_doo",
      color: "#2c86fe",
      uniqsnd: true,
    },
    {
      name: "14_8_bit",
      color: "#19d428",
      uniqsnd: false,
    },
    {
      name: "15_kc_glow",
      color: "#9448ff",
      uniqsnd: false,
    },
    {
      name: "16_el_cool_p",
      color: "#fa340f",
      uniqsnd: false,
    },
    {
      name: "17_memphis",
      color: "#2c86fe",
      uniqsnd: false,
    },
    {
      name: "18_jogg_d",
      color: "#ffca06",
      uniqsnd: false,
    },
    {
      name: "19_scooter",
      color: "#19d428",
      uniqsnd: false,
    },
    {
      name: "20_lil_blaze",
      color: "#2c86fe",
      uniqsnd: false,
    },
  ],
  bonusarray: [
    {
      title: "Flow",
      name: "v9-b1-flow",
      code: [1, 2, 5, 8, 17],
      sound: "21_bonus_flow",
      predrop: "predrop_flow",
      loop: 2,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m51.39 25.73c1.77-3.71 1.13-8.29-1.95-11.37-3.07-3.08-7.65-3.72-11.37-1.95.64 3.18 2.19 6.21 4.65 8.67s5.49 4.01 8.67 4.65z"/><path fill="#ffffff" d="m48.87 29.02c-3.42-.55-6.7-2.12-9.33-4.76-2.63-2.63-4.21-5.92-4.76-9.33-3.37 3.93-3.21 9.85.51 13.57s9.64 3.89 13.57.51z"/><path fill="#ffffff" d="m52.91 54.15c-1.5-6.44-7.38-8.8-12.2-8.27-3.58.39-5.96 2.02-8.27 3.6-2.47 1.69-4.8 3.28-8.72 3.28-1.8 0-3.42-.98-4.03-2.45-.69-1.66.03-3.68 2.03-5.68l.06-.06c.43.37.86.71 1.15.89.62.38 1.42.32 1.99-.13l12.63-10.24c-1.98-.7-3.85-1.82-5.43-3.4s-2.71-3.45-3.4-5.43l-10.24 12.63c-.45.57-.52 1.37-.13 1.99.18.29.52.72.89 1.15l-.06.06c-3.05 3.05-4.08 6.55-2.81 9.6 1.16 2.79 4.11 4.67 7.35 4.67 5.04 0 8.08-2.08 10.75-3.91 2.12-1.45 3.94-2.7 6.63-2.99 2.35-.26 7.14.56 8.3 5.51.19.83.93 1.39 1.75 1.39.14 0 .27-.02.41-.05.97-.23 1.57-1.19 1.34-2.16z"/></svg>',
    },
    {
      title: "URFO",
      name: "v9-b2-urfo",
      code: [1, 2, 3, 16, 20],
      sound: "22_bonus_urfo",
      predrop: "predrop_urfo",
      loop: 4,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m55.03 14.71h-3.13l-.77 6.93h-32.26l-.77-6.93h-3.13l-1.08 21.12c-.06 1.08.55 2.08 1.52 2.55l19.59 9.97 19.59-9.97c.98-.46 1.58-1.47 1.52-2.55zm-5.13 18.02-14.9 7.08-14.9-7.08-.6-5.45h31.01l-.6 5.45z"/><path fill="#ffffff" d="m19.65 45.73c.72 4.62 3.62 8.61 7.78 10.74l7.41 3.78 7.41-3.78c4.17-2.13 7.06-6.12 7.78-10.74l-15.19 7.85z"/></svg>',
    },
    {
      title: "BDB",
      name: "v9-b3-bdb",
      code: [1, 2, 4, 9, 13],
      sound: "23_bonus_bdb",
      loop: 6,
      svg: '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#ffffff" d="m44.44 27.15v-8.81c0-2.97-4.04-7.19-9.44-7.19s-9.44 4.22-9.44 7.19v8.81h18.87z"/><path fill="#ffffff" d="m38.14 51.91h-6.27c-2.56 4.89 3.14 8.35 3.14 8.35s5.7-3.46 3.14-8.35z"/><path fill="#ffffff" d="m49.15 31.65h-28.29c-4.14 2.03-7.75 7.47-9.54 12.01h9.85l3.01 3.75h21.66l3.01-3.75h9.85c-1.79-4.54-5.4-9.98-9.54-12.01z"/></svg>',
    },
  ],
};
function noop() {}
var isLocked = false;
function runOnce(value) {
  var _value = {
    HVEwP: function (paramValue) {
      return paramValue();
    },
  };
  !isLocked &&
    ((isLocked = true),
    value(),
    setTimeout(function () {
      isLocked = false;
    }, 0.25));
}
function callIfFunction(value) {
  var _value = {
    jnmqv: "function",
    lXXBr: function (paramValue) {
      return paramValue();
    },
  };
  isDefined(value) && _value.jnmqv === (typeof value).toLowerCase() && value();
}
function isInIframe() {
  var value = {
    eLMwk: function (_value, paramValue) {
      return _value !== paramValue;
    },
  };
  try {
    return value.eLMwk(window, window.top);
  } catch (_value) {
    return true;
  }
}
function dispatchAppEvent(value, _value) {
  isEmbedded &&
    (isDefined(window.top) && isDefined(window.top.appEvent)
      ? window.top.appEvent(value, _value)
      : setTimeout(function () {
          dispatchAppEvent(value, _value);
        }, 200));
}
var regexMap = {
  allchar: /[*]/,
  classic: /[^A-Za-z0-9\u00C0-\u017F '-]/,
  search: /[^A-Za-z0-9\u00C0-\u017F\u0025 '-]/,
  max3letters: /[*]|(.)(?=\1\1\1)/gi,
  strict: /[^A-Za-z0-9 '-]/,
  custom: /[^A-Za-z0-9àâçèéêîôùûÀÂÇÈÉÊÎÔÙÛ '-]/,
  email:
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  allsafe:
    /[^A-Za-z0-9\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\s]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE83\uDE86-\uDE89\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]/,
};
function unique(value, _value) {
  var paramValue = [];
  for (var __value of value)
    listContains(paramValue, __value, _value) || paramValue.push(__value);
  return paramValue;
}
function symmetricDifference(value, _value, paramValue) {
  var __value,
    soundParam = [];
  for (__value of value)
    listContains(_value, __value, paramValue) || soundParam.push(__value);
  for (__value of _value)
    listContains(value, __value, paramValue) || soundParam.push(__value);
  return soundParam;
}
function listContains(value, _value, paramValue) {
  for (
    var __value = !isDefined(paramValue) || paramValue,
      soundParam = false,
      event = 0,
      unusedParam = value.length;
    event < unusedParam;
    event++
  )
    if (__value) {
      if (value[event] === _value) {
        soundParam = true;
        break;
      }
    } else {
      if (value[event].toLowerCase() === _value.toLowerCase()) {
        soundParam = true;
        break;
      }
    }
  return soundParam;
}
function openPopup(value, _value) {
  var paramValue = {
    MYfRJ: function (event, unusedParam) {
      return event === unusedParam;
    },
  };
  for (
    var __value = 0, soundParam = _value.length;
    __value < soundParam;
    __value++
  )
    if (paramValue.MYfRJ(_value[__value], value)) {
      _value.splice(__value, 1);
      break;
    }
  return _value;
}
function containsItem(value, _value, paramValue) {
  for (
    var __value = 0, soundParam = paramValue.length;
    __value < soundParam;
    __value++
  )
    if (paramValue[__value][_value] === value) return true;
  return false;
}
function toIntArray(value) {
  for (var _value = 0, paramValue = value.length; _value < paramValue; _value++)
    value[_value] = 0 | value[_value];
  return value;
}
function maybeAddLdSuffix(value) {
  var _value = {
    fGUAi: function (paramValue, __value) {
      return paramValue(__value);
    },
  };
  return 1 == animeDensity ? addLdSuffix(value) : value;
}
function addLdSuffix(value) {
  const _value = value.lastIndexOf(".");
  if (_value > 0)
    return value.substring(0, _value) + "-ld" + value.substring(_value);
  return value + "-ld";
}
function navigateTo(value) {
  var _value = isNil(value) ? (isBrowser ? "" : "index.html") : value;
  window.location.href = _value;
}
function reloadPage() {
  isBrowser
    ? window.top.location.reload()
    : useInlineAssets
      ? goToIndex(true)
      : window.location.reload();
}
function goToIndex(value) {
  window.location.href = "index.html" + (value ? "?skipintro=1" : "");
}
function openExternalUrl(value, _value) {
  var paramValue = {
      omMqO: function (event, unusedParam) {
        return event(unusedParam);
      },
    },
    __value = isEmbedded ? window.top : window,
    soundParam = isNil(_value) ? "_blank" : _value;
  soundParam = useSelfSound && isIOs ? "_self" : soundParam;
  window.electron
    ? electron.ipc.openURL(value)
    : window.cordova
      ? cordova.InAppBrowser.open(value, "_system", "hidden=yes,location=no")
      : __value.open(value, soundParam);
}
function openSocialLink(value) {
  var _value = baseUrl + "url/" + value;
  _value = _value;
  window.cordova &&
    (_value =
      {
        facebook: "https://www.facebook.com/incredibox",
        twitter: "https://twitter.com/incredibox_",
        instagram: "https://www.instagram.com/incredibox.official/",
        youtube: "https://www.youtube.com/incredibox",
      }[value] || _value);
  openExternalUrl(_value);
}
function openPopupWindow(value, _value, paramValue, __value) {
  var soundParam = {
      QJOXw: ",left=",
    },
    event = __value ? screen.height / 2 - paramValue / 2 : 0,
    unusedParam = __value ? screen.width / 2 - _value / 2 : 0;
  window.open(
    value,
    "",
    "menubar=no,toolbar=no,resizable=yes,scrollbars=yes,width=" +
      _value +
      ",height=" +
      paramValue +
      ",top=" +
      event +
      soundParam.QJOXw +
      unusedParam,
  );
}
function getQueryValue(value) {
  var _value = {};
  window.location.href.replace(
    /[?&]+([^=&]+)=([^&]*)/gi,
    function (__value, soundParam, event) {
      _value[soundParam] = event;
    },
  );
  var paramValue = null;
  return (value in _value && (paramValue = _value[value]), paramValue);
}
function getStartPage() {
  return -1 != window.location.href.indexOf("app.html")
    ? "app.html?v=" + getUrlParam("v")
    : "index.html";
}
function getUrlParam(value) {
  return new URL(window.location.href).searchParams.get(value);
}
function formatTime(value) {
  var _value = {
      ONzfs: function (event, unusedParam) {
        return event / unusedParam;
      },
      gxhNF: function (event, unusedParam) {
        return event % unusedParam;
      },
      HZQEH: function (event, unusedParam) {
        return event + unusedParam;
      },
    },
    paramValue = parseInt(_value.ONzfs(value, 1000) % 60),
    __value = parseInt(_value.gxhNF(value / 60000, 60)),
    soundParam = parseInt((value / 3600000) % 24);
  return (
    (soundParam = soundParam < 10 ? "0" + soundParam : soundParam),
    _value.HZQEH((__value = __value < 10 ? "0" + __value : __value), ":") +
      (paramValue = paramValue < 10 ? "0" + paramValue : paramValue)
  );
}
function getTimestamp() {
  return new Date().getTime();
}
function formatRelativeDate(value) {
  var _value = value,
    paramValue = getUtcTimestamp();
  const __value = new Date(_value),
    soundParam = formatElapsedTime(
      new Date(paramValue).getTime() - __value.getTime(),
    );
  return false === soundParam ? formatDateTime(_value) : soundParam;
}
function getUtcTimestamp() {
  var value = {
    vyQiZ: function (paramValue, __value) {
      return paramValue(__value);
    },
  };
  const _value = new Date();
  return (
    _value.getUTCFullYear() +
    "-" +
    String(_value.getUTCMonth() + 1).padStart(2, "0") +
    "-" +
    String(_value.getUTCDate()).padStart(2, "0") +
    " " +
    String(_value.getUTCHours()).padStart(2, "0") +
    ":" +
    String(_value.getUTCMinutes()).padStart(2, "0") +
    ":" +
    String(_value.getUTCSeconds()).padStart(2, "0")
  );
}
function formatElapsedTime(value) {
  var _value = {
      GWvNz: function (_paramValue, ___value) {
        return _paramValue / ___value;
      },
      xkwvr: "txt.time.tMin.one",
      AkaAH: function (_paramValue, ___value) {
        return _paramValue(___value);
      },
      VePFz: "txt.time.tHou.one",
      sISxL: "txt.time.tHou.other",
      GLjqK: "txt.time.tDay.one",
    },
    paramValue = (value / 1000).toFixed(1),
    __value = (value / 60000).toFixed(1),
    soundParam = (value / 3600000).toFixed(1),
    event = _value.GWvNz(value, 86400000).toFixed(1),
    unusedParam = "";
  if (paramValue < 60) {
    var _unusedParam = Math.round(paramValue);
    unusedParam =
      _unusedParam.toString() +
      " " +
      (_unusedParam < 2 && isDefined(translateText("txt.time.tSec.one"))
        ? translateText("txt.time.tSec.one")
        : translateText("txt.time.tSec.other"));
  } else {
    if (__value < 60) {
      var __unusedParam = Math.round(__value);
      unusedParam =
        __unusedParam.toString() +
        " " +
        (__unusedParam < 2 && isDefined(translateText("txt.time.tMin.one"))
          ? translateText(_value.xkwvr)
          : translateText("txt.time.tMin.other"));
    } else {
      if (soundParam < 23) {
        var exitParam = Math.round(soundParam);
        unusedParam =
          exitParam.toString() +
          " " +
          (exitParam < 2 && isDefined(translateText(_value.VePFz))
            ? translateText("txt.time.tHou.one")
            : translateText(_value.sISxL));
      } else {
        if (!(event < 10)) return false;
        var error = Math.round(event);
        unusedParam =
          error.toString() +
          " " +
          (error < 2 && isDefined(translateText(_value.GLjqK))
            ? translateText("txt.time.tDay.one")
            : translateText("txt.time.tDay.other"));
      }
    }
  }
  return translateText("txt.ago").split("%{date_time}").join(unusedParam);
}
function getDateTimeString() {
  var value = {
      Jsvxk: function (__unusedParam, exitParam) {
        return __unusedParam < exitParam;
      },
      Sizvf: function (__unusedParam, exitParam) {
        return __unusedParam(exitParam);
      },
      xNipw: function (__unusedParam, exitParam) {
        return __unusedParam + exitParam;
      },
    },
    _value = new Date(),
    paramValue = _value.getDate(),
    __value = _value.getMonth() + 1,
    soundParam = _value.getFullYear(),
    event = _value.getHours(),
    unusedParam = _value.getMinutes(),
    _unusedParam = _value.getSeconds();
  return (
    (paramValue = String(
      value.Jsvxk(paramValue, 10) ? "0" + paramValue : paramValue,
    )),
    (__value = String(__value < 10 ? "0" + __value : __value)),
    (event = event < 10 ? (event = String("0" + event)) : String(event)),
    (unusedParam =
      unusedParam < 10
        ? (unusedParam = String("0" + unusedParam))
        : String(unusedParam)),
    (_unusedParam =
      _unusedParam < 10
        ? (_unusedParam = String("0" + _unusedParam))
        : String(_unusedParam)),
    String(
      value.xNipw(
        value.xNipw(soundParam + "-" + __value + "-" + paramValue, " ") +
          event +
          ":",
        unusedParam,
      ) +
        ":" +
        _unusedParam,
    )
  );
}
function formatDateShort(value) {
  const _value = new Date(1000 * value);
  return (
    _value.getFullYear() +
    "-" +
    String(_value.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(_value.getDate()).padStart(2, "0")
  );
}
function jsonByteLength(value) {
  const _value = JSON.stringify(value);
  return new TextEncoder().encode(_value).length;
}
function formatBytes(value) {
  var _value = {
    BHjcK: function (soundParam, event) {
      return soundParam + event;
    },
  };
  if (0 === value) return "0 octet";
  const paramValue = Math.floor(Math.log(value) / Math.log(1024)),
    __value = value / Math.pow(1024, paramValue);
  return (
    _value.BHjcK(Math.ceil(__value), " ") +
    ["o", "Ko", "Mo", "Go", "To"][paramValue]
  );
}
function parseJson(value) {
  if (isNil(value)) return null;
  var _value = value.split("\t").join("").split("\n").join("");
  return JSON.parse(_value);
}
function jsonStringify(value) {
  return isNil(value) ? null : JSON.stringify(value);
}
function isValidJson(value) {
  try {
    return (JSON.parse(value), true);
  } catch (_value) {
    return false;
  }
}
function _formatBytes(value) {
  const _value = ["o", "Ko", "Mo", "Go", "To"];
  let paramValue = 0;
  for (; value >= 1024 && paramValue < _value.length - 1;) {
    value /= 1024;
    paramValue++;
  }
  return value.toFixed(1) + " " + _value[paramValue];
}
function getMimeType(value) {
  var _value = {
    NNMur: "image/jpeg",
    gUlOv: "video/mp4",
  };
  return (
    {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: _value.NNMur,
      gif: "image/gif",
      mp3: "audio/mpeg",
      ogg: "audio/ogg",
      mp4: _value.gUlOv,
      webm: "video/webm",
      svg: "image/svg+xml",
      json: "application/json",
      js: "application/javascript",
    }[value.toLowerCase().split(".").pop()] || "application/octet-stream"
  );
}
function encodeBase64(value) {
  const _value = new TextEncoder().encode(value),
    paramValue = Array.from(_value, (__value) =>
      String.fromCharCode(__value),
    ).join("");
  return btoa(paramValue);
}
function decodeBase64(value) {
  const _value = atob(value),
    paramValue = Uint8Array.from(_value, (__value) => __value.charCodeAt(0));
  return new TextDecoder().decode(paramValue);
}
String.prototype.replaceAt = function (value, _value) {
  return this.substr(0, value) + _value + this.substr(value + _value.length);
};
function randomInt(value) {
  return Math.round(Math.random() * value);
}
function randomInRange(value, _value) {
  return (
    (value = Math.ceil(value)),
    (_value = Math.floor(_value)),
    Math.floor(Math.random() * (_value - value + 1)) + value
  );
}
function roundToDecimals(value, _value) {
  _value = isNil(_value) ? 2 : _value;
  var paramValue = Math.pow(10, _value);
  return Math.round(value * paramValue) / paramValue;
}
function formatThousands(value) {
  if (value) {
    var _value = value.toString(),
      paramValue = _value.indexOf(".");
    return _value.replace(
      /\d(?=(?:\d{3})+(?:\.|$))/g,
      function (__value, soundParam) {
        return paramValue < 0 || soundParam < paramValue
          ? __value + " "
          : __value;
      },
    );
  }
  return 0;
}
function cleanText(value) {
  return isNil(value)
    ? ""
    : (value = (value = (value = (value = value.split("\t").join(""))
        .split("\n")
        .join(""))
        .split("\r")
        .join("")).replace(/^\s+|\s+$|\s+(?=\s)/g, ""));
}
function normalizeDashes(value, _value) {
  return (value = (value = value.replace(_value, "-")).replace(/-+/g, "-"));
}
function sanitizeName(value) {
  return (value = (value = cleanText((value = capitalizeFirst(value)))).replace(
    regexMap.max3letters,
    "",
  ));
}
function slugify(value) {
  return value
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/&/g, "-and-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "");
}
function capitalizeFirst(value) {
  return (value = value.toLowerCase()).charAt(0).toUpperCase() + value.slice(1);
}
function randomId(value) {
  var _value = {
      BXted: function (soundParam, event) {
        return soundParam + event;
      },
      xEWmO: function (soundParam) {
        return soundParam();
      },
    },
    paramValue = value || "";
  function __value() {
    return Math.floor(65536 * (1 + Math.random()))
      .toString(16)
      .substring(1);
  }
  return (
    _value.BXted(__value() + paramValue, __value()) +
    paramValue +
    __value() +
    paramValue +
    __value() +
    paramValue +
    __value()
  );
}
function generateRandomToken() {
  var value = {
    RiDlb: function (paramValue, __value) {
      return paramValue + __value;
    },
    EUkzY: function (paramValue, __value) {
      return paramValue + __value;
    },
    AEZzV: function (paramValue) {
      return paramValue();
    },
  };
  function _value() {
    return Math.floor(65536 * (1 + Math.random())).toString(16);
  }
  return (
    value.RiDlb(value.EUkzY(_value(), _value()) + _value(), _value()) +
    _value() +
    _value()
  );
}
function randomHexToken() {
  var value = {
    ongOT: function (paramValue, __value) {
      return paramValue + __value;
    },
  };
  function _value() {
    return Math.floor(65536 * (1 + Math.random())).toString(16);
  }
  return value.ongOT(_value() + _value() + _value(), _value());
}
function randomString() {
  let value = "abcdefghijklmnopqrstuvwxyz",
    _value = "";
  for (let paramValue = 0; paramValue < 10; paramValue++) {
    let __value = Math.floor(26 * Math.random());
    _value += value.charAt(__value);
  }
  return _value;
}
function isNil(value) {
  return null == value || "undefined" === value;
}
function isDefined(value) {
  return null != value && "undefined" !== value;
}
function copyToClipboard(value) {
  var _value = document.createElement("textarea");
  _value.value = value;
  _value.setAttribute("readonly", "");
  _value.style = {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
  };
  document.body.appendChild(_value);
  _value.select();
  document.execCommand("copy");
  document.body.removeChild(_value);
}
function restartAnimation(value) {
  getComputedStyle(value);
  value.offsetHeight;
  value.style.animation = "none";
  value.style.transition = "none";
  value.offsetHeight;
  value.style.animation = "";
  value.style.transition = "";
}
function getTransitionEndEvent() {
  var value = {
      oteCh: "transitionend",
    },
    _value,
    paramValue = document.createElement("div"),
    __value = {
      transition: "transitionend",
      OTransition: "oTransitionEnd",
      MozTransition: value.oteCh,
      WebkitTransition: "webkitTransitionEnd",
    };
  for (_value in __value)
    if (
      __value.hasOwnProperty(_value) &&
      undefined !== paramValue.style[_value]
    )
      return __value[_value];
  return null;
}
function getAnimationEndEvent() {
  var value = {
    HtygF: "webkitAnimationEnd",
  };
  const _value = document.createElement("div"),
    paramValue = {
      animation: "animationend",
      OAnimation: "oanimationend",
      MozAnimation: "animationend",
      WebkitAnimation: value.HtygF,
    };
  for (const __value in paramValue)
    if (
      paramValue.hasOwnProperty(__value) &&
      undefined !== _value.style[__value]
    )
      return paramValue[__value];
  return null;
}
function addClassAnimated(value, _value, paramValue, __value, soundParam) {
  soundParam = !!isDefined(soundParam) && soundParam;
  value.off(eventName).addClass(_value).on(
    eventName,
    {
      div: value,
      prop: paramValue,
      func: __value,
      log: soundParam,
    },
    onTransitionEnd,
  );
}
function removeClassAnimated(value, _value, paramValue, __value, soundParam) {
  soundParam = !!isDefined(soundParam) && soundParam;
  value.off(eventName).removeClass(_value).on(
    eventName,
    {
      div: value,
      prop: paramValue,
      func: __value,
      log: soundParam,
    },
    onTransitionEnd,
  );
}
function onTransitionEnd(value) {
  var _value = {
    ERZfd: function (paramValue, __value) {
      return paramValue(__value);
    },
  };
  isDefined(value.data) &&
    isDefined(value.data.func) &&
    value.originalEvent.propertyName.replace("-webkit-", "") ==
      value.data.prop &&
    value.data.div.attr("id") == value.target.id &&
    (isDefined(value.data.log),
    value.data.div.off(eventName),
    value.data.func());
}
function stopPropagation(value) {
  isDefined(value) && value.stopPropagation();
}
var poloTopY,
  poloHeight,
  maxRandomY,
  bounceHeight,
  poloWidth,
  _poloHeight,
  poloEyesW,
  poloEyesH,
  animWidth,
  topLevelVar,
  poloEyesTopY,
  spriteWidth,
  poloPup1X,
  poloPup1Y,
  poloPup2X,
  poloPup2Y,
  pupilMoveY,
  sprWidth,
  sprHeightPx,
  topLevelVar2,
  sprAnimH,
  sprEyesW,
  eyesHeightPx,
  eyesXPx,
  sprEyesY,
  eyelidX,
  sprEyelid1Y,
  sprEyelid2Y,
  sprEyelid3Y,
  sprEyelid4Y,
  pupYPx,
  pupilW,
  rect,
  spriteScale,
  _poloWidth,
  marginX,
  xSpacing,
  spriteConfig = {
    polo: {
      sprWidth: 164,
      sprHeight: 400,
      overlapW: 0,
      minTopY: 0,
      maxTopY: 360,
      maxRandomY: 30,
      maxBounceY: 25,
      sprAnimW: 164,
      sprAnimH: 380,
      eyesTopY: 97,
      sprEyesW: 164,
      sprEyesH: 40,
      sprEyesX: 492,
      sprEyesY: 0,
      sprEyelidX: 328,
      sprEyelid1Y: 0,
      sprEyelid2Y: 40,
      sprEyelid3Y: 80,
      sprEyelid4Y: 120,
      sprPupY: 450,
      sprPupW: 16,
      pup1X: 54,
      pup1Y: 110,
      pup2X: 95,
      pup2Y: 110,
      maxPupMove: 7,
    },
    canvas: {
      baseW: 1100,
      baseH: 430,
      marge: 200,
      maxOverflow: 20,
    },
    video: {
      baseW: 1000,
      baseH: 400,
    },
  },
  isBottomSlide = false;
function getWindowSize() {
  var value = document.body.clientWidth,
    _value = document.body.clientHeight;
  return (
    _value > value &&
      ((value = document.body.clientHeight),
      (_value = document.body.clientWidth)),
    {
      w: value,
      h: _value,
    }
  );
}
function setupLayout() {
  var decoderRef = legacyDecoder,
    value = {
      ZFRHJ: function (______value, b) {
        return ______value * b;
      },
      zAfSa: function (______value, b) {
        return ______value > b;
      },
      yKdsI: function (______value, b) {
        return ______value / b;
      },
      rWiFT: function (______value, b) {
        return ______value - b;
      },
      nKYlq: function (______value, b) {
        return ______value * b;
      },
      vfCKH: function (______value, b) {
        return ______value * b;
      },
      nVaNw: function (______value, b) {
        return ______value * b;
      },
      WwbqY: "#box-top",
      nWrdU: "#box-video",
      zrQwH: "#box-picto .pictoline.bot",
    };
  if (isAppMode) {
    sprWidth = spriteConfig.polo.sprWidth * animeDensity;
    sprHeightPx = spriteConfig.polo.sprHeight * animeDensity;
    topLevelVar2 = spriteConfig.polo.sprAnimW * animeDensity;
    sprAnimH = spriteConfig.polo.sprAnimH * animeDensity;
    sprEyesW = spriteConfig.polo.sprEyesW * animeDensity;
    eyesHeightPx = spriteConfig.polo.sprEyesH * animeDensity;
    eyesXPx = spriteConfig.polo.sprEyesX * animeDensity;
    sprEyesY = spriteConfig.polo.sprEyesY * animeDensity;
    eyelidX = spriteConfig.polo.sprEyelidX * animeDensity;
    sprEyelid1Y = spriteConfig.polo.sprEyelid1Y * animeDensity;
    sprEyelid2Y = spriteConfig.polo.sprEyelid2Y * animeDensity;
    sprEyelid3Y = spriteConfig.polo.sprEyelid3Y * animeDensity;
    sprEyelid4Y = spriteConfig.polo.sprEyelid4Y * animeDensity;
    pupYPx = spriteConfig.polo.sprPupY * animeDensity;
    pupilW = spriteConfig.polo.sprPupW * animeDensity;
    var _value,
      paramValue,
      __value,
      soundParam,
      event,
      unusedParam,
      _unusedParam,
      __unusedParam,
      exitParam,
      error,
      _paramValue,
      ___value,
      __paramValue = document.querySelector("#game"),
      topBoxEl = document.querySelector(value.WwbqY),
      ____value = document.querySelector("#box-stage"),
      _____value = ____value.querySelector("#cnv-stage"),
      poloBoxEl = ____value.querySelector("#box-polo"),
      options = document.querySelector("#box-loader-polo"),
      videoBoxEl = document.querySelector(value.nWrdU),
      _error = document.querySelector("#box-picto"),
      ___unusedParam = document.querySelector("#box-picto .pictoline.top"),
      pictoEls =
        (document.querySelector(value.zrQwH),
        document.querySelectorAll("#box-picto .picto")),
      videoEls = videoBoxEl.querySelectorAll(".video"),
      videoAspect = spriteConfig.video.baseW / spriteConfig.video.baseH;
    window.onresize = function () {
      var decoderModule = decoderRef;
      __unusedParam = spriteConfig.canvas.baseW / spriteConfig.canvas.baseH;
      exitParam = 6.8;
      error = hasMix ? 15 : spriteConfig.canvas.marge;
      _paramValue = 8;
      ___value = 72;
      __paramValue.clientWidth == document.body.clientWidth &&
        __paramValue.clientHeight == document.body.clientHeight &&
        ((__unusedParam = 1300 / spriteConfig.canvas.baseH),
        (exitParam = 6.3),
        (error = 25),
        (___value = hasHbi ? 65 : 75),
        (_paramValue = 7));
      videoEls &&
        (__paramValue.clientWidth / __paramValue.clientHeight < 1.6
          ? ((isBottomSlide = false),
            (_unusedParam = ____value.clientHeight),
            document.body.classList.contains("bottomSlide") &&
              document.body.classList.remove("bottomSlide"))
          : ((isBottomSlide = !hasMix),
            (_unusedParam =
              __paramValue.clientHeight -
              topBoxEl.clientHeight -
              topBoxEl.clientHeight / 2)),
        (__value = (soundParam = _unusedParam) * videoAspect) <
          __paramValue.clientWidth &&
          ((__value = Math.ceil(__paramValue.clientWidth)),
          (soundParam = Math.ceil(__value / videoAspect))),
        (event = Math.round((__value - videoBoxEl.clientWidth) / 2)),
        (unusedParam = Math.round((soundParam - _unusedParam) / 2)),
        videoEls.forEach((______value) => {
          ______value.style.width = __value + "px";
          ______value.style.height = soundParam + "px";
          ______value.style.transform =
            "translate(" + -event + "px, " + -unusedParam + "px)";
        }));
      _____value &&
        ((paramValue = ____value.clientHeight),
        (_value =
          (_value = value.zAfSa(
            (_value = paramValue * __unusedParam),
            spriteConfig.canvas.baseW,
          )
            ? spriteConfig.canvas.baseW
            : _value) > ____value.clientWidth
            ? ____value.clientWidth
            : _value),
        isBrowser &&
          _value > spriteConfig.canvas.baseW &&
          ((_value = spriteConfig.canvas.baseW),
          (paramValue = value.yKdsI(_value, __unusedParam))),
        (_____value.style.width = _value + "px"),
        (_____value.style.height = paramValue + "px"),
        (_____value.width = _____value.clientWidth * 2),
        (_____value.height = _____value.clientHeight * 2),
        (rect = _____value.getBoundingClientRect()),
        (poloBoxEl.style.width = _value + "px"),
        (poloBoxEl.style.height = paramValue + "px"),
        (options.style.width = _value + "px"),
        pictoEls.forEach((______value) => {
          ______value.style.width = value.ZFRHJ(___value, spriteScale) + "px";
          ______value.style.height = ______value.style.width;
          ______value.style.margin = _paramValue * spriteScale + "px";
        }),
        value.zAfSa(spriteImages?.["length"], 10) &&
          (_error.style.width =
            ___unusedParam.clientWidth +
            value.ZFRHJ(
              (___value * spriteScale + 2 * _paramValue * spriteScale) / 2,
              spriteImages.length % 2 == 1 ? -1 : 1,
            ) +
            "px"),
        (_poloWidth = rect.width / exitParam),
        (poloBlocGapX = error / 2),
        (xSpacing =
          value.rWiFT(rect.width - _poloWidth, poloBlocGapX) / (blocCount - 1)),
        (spriteScale = _poloWidth / spriteConfig.polo.sprWidth),
        (marginX = (_poloWidth - xSpacing) * 2),
        (poloHeight = rect.height * 2),
        (poloTopY = value.nKYlq(
          rect.height -
            (spriteConfig.polo.maxTopY - spriteConfig.polo.minTopY) *
              spriteScale,
          2,
        )),
        (maxRandomY = spriteConfig.polo.maxRandomY * 2),
        (bounceHeight = spriteConfig.polo.maxBounceY * 2),
        (poloWidth = spriteConfig.polo.sprWidth * spriteScale * 2),
        (_poloHeight = spriteConfig.polo.sprHeight * spriteScale * 2),
        (poloEyesW = spriteConfig.polo.sprEyesW * spriteScale * 2),
        (poloEyesH = spriteConfig.polo.sprEyesH * spriteScale * 2),
        (poloEyesTopY = spriteConfig.polo.eyesTopY * spriteScale * 2),
        (animWidth = spriteConfig.polo.sprAnimW * spriteScale * 2),
        (topLevelVar =
          value.vfCKH(spriteConfig.polo.sprAnimH, spriteScale) * 2),
        (spriteWidth = spriteConfig.polo.sprPupW * spriteScale * 2),
        (poloPup1X = value.nVaNw(
          value.nVaNw(spriteConfig.polo.pup1X, spriteScale),
          2,
        )),
        (poloPup1Y = spriteConfig.polo.pup1Y * spriteScale * 2),
        (poloPup2X = value.nVaNw(spriteConfig.polo.pup2X, spriteScale) * 2),
        (poloPup2Y = spriteConfig.polo.pup2Y * spriteScale * 2),
        (pupilMoveY = spriteConfig.polo.maxPupMove * spriteScale * 2));
      sliderControls &&
        sliderControls.length &&
        sliderControls.forEach((______value) => {
          ______value.resize();
          isPaused && ______value.draw();
        });
    };
    window.onresize();
  }
}
var routeName,
  isBrowser,
  eventName,
  animEndEvt,
  deviceVersion,
  verCode,
  isDetected1 = getUrlParam("mute") || false,
  isGame = getUrlParam("game") || false,
  isDetected2 = getUrlParam("bonus") || false,
  environment = {
    store: "playstore",
    platform: "mobile",
    os: "and",
    osMinimum: 24,
    storeURL:
      "https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox",
    version: "1.0.0",
    htmlExt: "html",
  },
  baseUrl = "http://176.53.37.240:8090/",
  stringBuffer = "",
  versionParam = getUrlParam("v"),
  hasVersionParam =
    versionParam && /[a-zA-Z]/.test(versionParam) && /[0-9]/.test(versionParam),
  useInlineAssets =
    versionParam && (hasVersionParam || parseInt(versionParam) > 1000),
  device = {},
  user = {},
  isOnline = false,
  audioFormat = "",
  fileExt = "",
  canPlayMp3 = true,
  canPlayOgg = true,
  canPlayBigMp4 = true,
  useSelfSound = false,
  isAfs = false,
  isFullMode = false,
  isHoverDevice = supportsHover(),
  isTouchDevice = supportsTouch(),
  isSmallScreen = false,
  isCordova = window.cordova || false,
  isEmbedded = isInIframe(),
  events = {},
  isIOs = false,
  isIOSOnMac = false,
  isMacOs = false,
  isEnabled = false,
  isAndroid = false,
  isIpod = false,
  isIphone = false,
  isIpad = false,
  isEnabled2 = false,
  hasHbi = false,
  animeDensity = 1;
window.devicePixelRatio = window.devicePixelRatio || 1;
async function initApp() {
  var value = {
    srhIp: "app.html",
    jqqNZ: function (__value) {
      return __value();
    },
    ocXTJ: "afs",
    pOtyx: function (__value, soundParam) {
      return __value(soundParam);
    },
    wloQz: "mod",
    VOZWt: "featureLocked",
    wcgFz: "pause",
  };
  isAppMode =
    window.location.href.includes(value.srhIp) ||
    window.location.href.includes("app.php") ||
    "1" == getUrlParam("afs");
  routeName = environment.htmlExt;
  isBrowser = "browser" == environment.platform;
  stringBuffer = "";
  useSelfSound = isStandalone();
  isAfs = !!isDefined(getUrlParam(value.ocXTJ));
  isFullMode = (isBrowser || useSelfSound) && !isAfs && !hasVersionParam;
  isOnline = _isOnline();
  device = detectDevice(true);
  !isAppMode && initSteamProfile();
  user = getUserProfile();
  isAndroid = /android/i.test(device.osName);
  isEnabled = /windows/i.test(device.osName);
  isMacOs = /mac os/i.test(device.osName);
  isIOs = /ios/i.test(device.osName);
  isIOSOnMac =
    !(!window.device || !window.device.isiOSAppOnMac) &&
    window.device.isiOSAppOnMac;
  if (
    (deviceVersion =
      window.device && window.device.version
        ? window.device.version
        : !(!device || !device.osVersion) && device.osVersion)
  ) {
    var _value = deviceVersion.split(".");
    verCode = Number(String(_value[0]) + String(_value[1])[0]);
  }
  isIpod = isIOs && /ipod/i.test(device.deviceModel);
  isIphone = isIOs && /iphone/i.test(device.deviceModel);
  isIpad = isIOs && /ipad/i.test(device.deviceModel);
  isEnabled2 = isIOs && /ipadpro/i.test(device.deviceModel);
  isRetina = isHighDpi();
  isSmallScreen = isCompactDevice();
  hasHbi = isIOs && hasHomeBarIndicator();
  events = getPointerEventMap();
  eventName = getTransitionEndEvent();
  animEndEvt = getAnimationEndEvent();
  window.cordova;
  window.electron;
  var paramValue = window.cordova ? document : window;
  paramValue.addEventListener("online", onOnline, false);
  paramValue.addEventListener("offline", onOffline, false);
  document.body.classList.remove("black");
  window.electron &&
    (document.body.classList.add("electron"),
    window.showDirectoryPicker && document.body.classList.add("dirpicker"));
  isAppMode ||
    window.electron ||
    document.getElementById("fade-all").classList.add("white");
  isAppMode &&
    (document.body.classList.add("v" + versionIndex),
    document.body.classList.add("darkback"));
  useInlineAssets && document.body.classList.add(value.wloQz);
  hasVersionParam && document.body.classList.add("modbox");
  !isBrowser ||
    useSelfSound ||
    isAfs ||
    document.body.classList.add("appBrowser");
  useSelfSound && document.body.classList.add("appBrowserDemo");
  isAfs && document.body.classList.add("afs");
  isFullMode && document.body.classList.add(value.VOZWt);
  hasHbi && document.body.classList.add("hasHBI");
  hasMix && document.body.classList.add("miniPlayer");
  window.cordova &&
    isAndroid &&
    document.addEventListener(
      "backbutton",
      function (__value) {
        var moduleRef = moduleRef;
        __value.preventDefault();
        handleBack();
      },
      false,
    );
  window.cordova &&
    isAppMode &&
    !isIOSOnMac &&
    !window.electron &&
    (document.addEventListener(value.wcgFz, suspendPlayback, false),
    document.addEventListener("resume", resumePlayback, false));
  window.cordova &&
    isAppMode &&
    isAndroid &&
    (window.addEventListener("native.keyboardshow", handleKeyboardShow),
    window.addEventListener("native.keyboardhide", handleKeyboardHide));
  isAppMode && !window.cordova && window.electron;
  validateEnvironment();
}
function applyHideDefault() {
  var value = {
    TQLPs: "param-hdef",
    toMPH: function (_value, paramValue) {
      return _value != paramValue;
    },
    cGHWP: "mp4",
    umPAb: "param-hdef-was-true",
    ADrco: function (_value) {
      return _value();
    },
  };
  animeDensity = isBrowser
    ? 1
    : null == storage.getItem(value.TQLPs)
      ? document.body.clientWidth >= 1024 && document.body.clientHeight >= 768
        ? 2
        : 1
      : "on" == storage.getItem("param-hdef")
        ? 2
        : 1;
  useInlineAssets &&
    appConfig &&
    (value.toMPH(2, animeDensity) || appConfig.format.includes("hd")
      ? 1 != animeDensity ||
        appConfig.format.includes("ld") ||
        (animeDensity = 2)
      : (animeDensity = 1),
    (appConfig.format.includes("hd") && appConfig.format.includes("ld")) ||
      enableSafeMode());
  appConfig.format.includes(value.cGHWP) &&
    !canPlayBigMp4 &&
    !appConfig.format.includes("webm") &&
    appConfig.format.includes("ld") &&
    ((animeDensity = 1), enableSafeMode());
  if (isIOs && appConfig) {
    if (
      !useInlineAssets &&
      storage.getItem(value.umPAb) &&
      appConfig.format.includes("hd")
    ) {
      storage.removeItem("param-hdef-was-true");
      animeDensity = 2;
    } else
      !hasVersionParam &&
        useInlineAssets &&
        appConfig.format.includes("ld") &&
        (2 == animeDensity && storage.setItem("param-hdef-was-true", 1),
        (animeDensity = 1),
        enableSafeMode());
  }
  1 == animeDensity ? disableHideDefault() : enableHideDefault();
}
function setMediaFormats() {
  var value = {
    KdCfG: "webm",
  };
  audioFormat = appConfig.format.includes("mp3")
    ? "mp3"
    : appConfig.format.includes("ogg")
      ? "ogg"
      : "";
  fileExt = appConfig.format.includes("mp4")
    ? "mp4"
    : appConfig.format.includes("webm")
      ? value.KdCfG
      : "";
}
async function detectMediaSupport() {
  var value;
  if (null == localStorage.getItem("media_supported")) {
    const _value = document.createElement("audio");
    document.createElement("video");
    canPlayMp3 = !!_value.canPlayType("audio/mpeg");
    canPlayOgg = !!_value.canPlayType("audio/ogg");
    canPlayBigMp4 = await canDecodeVideo(
      2000,
      800,
      5000000,
      'video/mp4; codecs="avc1.4D401F"',
    );
    value = {
      isMP3playable: canPlayMp3,
      isOGGplayable: canPlayOgg,
      isBIGMP4playable: canPlayBigMp4,
    };
    localStorage.setItem("media_supported", JSON.stringify(value));
  } else {
    value = JSON.parse(localStorage.getItem("media_supported"));
    canPlayMp3 = value.isMP3playable;
    canPlayOgg = value.isOGGplayable;
    canPlayBigMp4 = value.isBIGMP4playable;
  }
}
function hasHomeBarIndicator() {
  if (window.cordova) {
    var value = getComputedStyle(document.documentElement).getPropertyValue(
      "--sab",
    );
    if (value && "" != value && parseInt(value) > 0) return true;
  }
  return false;
}
function collectUuids() {
  var value = {
      SnAXq: function (event, unusedParam) {
        return event !== unusedParam;
      },
      zyNOp: "crKDI",
      fGuRt: function (event, unusedParam) {
        return event != unusedParam;
      },
    },
    _value = [];
  _value.push(device.uuid);
  var paramValue = storage.getAllItem();
  for (var __value in paramValue) {
    if (value.SnAXq("Nzegr", value.zyNOp)) {
      -1 != __value.indexOf("uuid-") &&
        ("" != __value.replace("uuid-", "")
          ? _value.push(__value.replace("uuid-", ""))
          : storage.removeItem(__value));
      if (value.fGuRt(-1, __value.indexOf("mix-"))) {
        var soundParam = JSON.parse(storage.getItem(__value));
        soundParam.uuid && _value.push(soundParam.uuid);
      }
    } else {
      paramValue.preventDefault();
      __value("privacy");
    }
  }
  return unique(_value, false).slice(0, 20);
}
function isStandalone() {
  return (
    !(!window.navigator || true !== window.navigator.standalone) ||
    !!window.matchMedia("(display-mode: standalone)").matches
  );
}
function isCompactDevice() {
  if (window.electron) return false;
  if (isIOSOnMac) return false;
  if (isIpad) return false;
  var value = getWindowSize();
  return !!(isIpod || isIphone || (value.h <= 500 && value.w <= 1000));
}
function isHighDpi() {
  if (window.matchMedia) {
    var value = window.matchMedia(
      "only screen and (min--moz-device-pixel-ratio: 1.3), only screen and (-o-min-device-pixel-ratio: 2.6/2), only screen and (-webkit-min-device-pixel-ratio: 1.3), only screen  and (min-device-pixel-ratio: 1.3), only screen and (min-resolution: 1.3dppx)",
    );
    return (value && value.matches) || window.devicePixelRatio > 1;
  }
  return false;
}
function supportsTouch() {
  var value = false;
  try {
    document.createEvent("TouchEvent");
    value = true;
  } catch (_value) {}
  return (
    (window.hasOwnProperty("ontouchstart") ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0) &&
      (value = true),
    window.matchMedia("(pointer: coarse)").matches && (value = true),
    value
  );
}
function supportsHover() {
  return (
    window.matchMedia("(hover: hover)").matches &&
    window.matchMedia("(pointer: fine)").matches
  );
}
function getEnvInfo() {
  return {
    build: environment,
    machine: device,
    user: user,
  };
}
function canPlayAudio(value) {
  var _value = {
    BVXup: function (__value, soundParam) {
      return __value + soundParam;
    },
  };
  value = value || "mp3";
  var paramValue = document.createElement("audio");
  return !(
    !paramValue.canPlayType ||
    !paramValue
      .canPlayType(_value.BVXup("audio/" + value, ";"))
      .replace(/no/, "")
  );
}
async function canDecodeVideo(value, _value, paramValue, __value) {
  if (!("mediaCapabilities" in navigator)) return true;
  const soundParam = {
    type: "file",
    video: {
      width: value,
      height: _value,
      bitrate: paramValue,
      framerate: 30,
      contentType: __value,
    },
  };
  try {
    const event = await navigator.mediaCapabilities.decodingInfo(soundParam);
    return event.supported && event.smooth;
  } catch (unusedParam) {
    return false;
  }
}
async function headRequestOk(value) {
  var _value = {
    XLaUe: function (paramValue, ___value) {
      return paramValue(___value);
    },
    xjLfw: function (paramValue, ___value, soundParam) {
      return paramValue(___value, soundParam);
    },
    VseLM: "HEAD",
  };
  try {
    return (
      await fetch(value, {
        method: _value.VseLM,
      })
    ).ok;
  } catch (___value) {
    return false;
  }
}
function checkCanPlayType(value, _value, paramValue = "") {
  const __value = paramValue
    ? _value + '; codecs="' + paramValue + '"'
    : _value;
  return !!document.createElement(value).canPlayType(__value);
}
async function detectAudioFormat(value, _value) {
  var paramValue = {
    dqYGN: "app.json",
    vsOQq: "audio/ogg",
    KJyMh: function (soundParam, event) {
      return soundParam && event;
    },
  };
  const __value = [
    {
      ext: "mp3",
      mime: "audio/mpeg",
    },
    {
      ext: "ogg",
      mime: paramValue.vsOQq,
      codecs: "vorbis",
    },
  ];
  for (const { ext: soundParam, mime: event, codecs: unusedParam } of __value) {
    {
      const _unusedParam =
          "" + value + soundParam + "/" + _value + "." + soundParam,
        __unusedParam = await headRequestOk(_unusedParam),
        exitParam = checkCanPlayType("audio", event, unusedParam);
      if (paramValue.KJyMh(__unusedParam, exitParam)) return soundParam;
    }
  }
  return null;
}
function testVideoPlayback(value) {
  var _value = {
    cCDNW: "video",
  };
  return new Promise((paramValue, __value) => {
    var moduleRef = moduleRef,
      soundParam = {
        pSnWn: function (__unusedParam, exitParam) {
          return __unusedParam(exitParam);
        },
        nMOkU: function (__unusedParam) {
          return __unusedParam();
        },
      };
    const event = document.createElement(_value.cCDNW);
    event.preload = "metadata";
    event.src = value;
    const unusedParam = setTimeout(() => {
      var moduleRefAlias = moduleRef;
      _unusedParam();
      __value(new Error("Timeout lors du test vidéo"));
    }, 500);
    function _unusedParam() {
      var moduleRefAlias = moduleRef;
      clearTimeout(unusedParam);
      event.removeAttribute("src");
      event.load();
      event.remove();
    }
    event.onloadeddata = () => {
      var moduleRefAlias = moduleRef;
      _unusedParam();
      paramValue(true);
    };
    event.onerror = (__unusedParam) => {
      var moduleRefAlias = moduleRef;
      _unusedParam();
      __value(__unusedParam || new Error("Erreur de lecture vidéo"));
    };
  });
}
function checkSupport() {
  var value = window.hasOwnProperty("HTMLCanvasElement"),
    _value = window.AudioContext || window.webkitAudioContext || false,
    paramValue =
      window.requestAnimationFrame ||
      window.webkitRequestAnimationFrame ||
      false,
    __value = "string" == typeof new XMLHttpRequest().responseType,
    soundParam = !isNil(eventName) && !isNil(animEndEvt);
  return (
    (window.AudioContext = _value),
    (window.requestAnimationFrame = paramValue),
    value
      ? _value
        ? __value
          ? soundParam
            ? paramValue
              ? "ok"
              : "RAF"
            : "CSS3"
          : "XHR"
        : "Audio API"
      : "Canvas"
  );
}
function setScreenEdges() {
  var value = {
    zWsOi: "top",
  };
  window.cordova &&
    "object" == typeof ScreenEdgesPlugin &&
    ScreenEdgesPlugin.setPreferredEdges(
      [value.zWsOi, "bottom"],
      function () {},
      function (_value) {},
    );
}
function clearScreenEdges() {
  window.cordova &&
    "object" == typeof ScreenEdgesPlugin &&
    ScreenEdgesPlugin.setPreferredEdges(
      [],
      function () {},
      function (value) {},
    );
}
function supportsWorker() {
  return "function" == typeof window.Worker;
}
function getPointerEventMap(value) {
  var _value = {
      vhbVr: "PointerEvent",
      rontG: "TouchEvent",
      WYpzR: "mouse",
      rfcOA: function (event, unusedParam) {
        return event !== unusedParam;
      },
      JNkUS: "mousemove",
    },
    paramValue = window.hasOwnProperty(_value.vhbVr)
      ? "pointer"
      : window.hasOwnProperty(_value.rontG)
        ? "touch"
        : _value.WYpzR,
    __value = value || paramValue,
    soundParam = {};
  if ("pointer" == __value)
    _value.rfcOA("Xlbzm", "Xlbzm")
      ? (bJ.checkState(),
        (bK = bL),
        (bM = bN.id),
        (bO = bP),
        (bQ = bR.imgData),
        (bS = bT.imgSprite),
        (bU = bV),
        (bW.height = 0 == bX.version ? 380 : bY.height),
        (bZ.cropH = c0.height * c1),
        (c2.cropW = c3.width * c4),
        (c5.cropH = c6.height * c7),
        (c8.drawW = c9.width * cb * cg),
        (ch.drawH = cj.height * ck * cq),
        (cv.cropGap = cw.gap * cx),
        (cy.headWidth = cz.width),
        (cA.drawHeadW = cB.headWidth),
        (cC.cropHeadW = cD.headWidth * cE),
        (cF.drawHeadH = cG.headHeight),
        (cH.cropHeadH = cI.headHeight * cJ),
        (cK = cL.color),
        (cM = cN.bat),
        (cO = cP.length),
        (cQ = true),
        cR.css({
          "background-color": cS,
        }),
        cT
          ? (d7 && d8.killTweensOf(d9), database.resize(), dg.mode("waiting"))
          : ((dh = true),
            dj.delayedCall(dk, function () {
              var moduleRef = moduleRef;
              dx.resize();
              dy.rebond(dz);
            })),
        d5.xmlAction("append", d6))
      : ((soundParam.down = "pointerdown"),
        (soundParam.up = "pointerup"),
        (soundParam.move = "pointermove"),
        (soundParam.cancel = "pointercancel"),
        (soundParam.leave = "pointerleave"));
  else {
    if ("touch" == __value) {
      soundParam.down = "touchstart";
      soundParam.up = "touchend";
      soundParam.move = "touchmove";
      soundParam.cancel = "touchcancel";
      soundParam.leave = "touchcancel";
    } else
      "mouse" == __value &&
        ((soundParam.down = "mousedown"),
        (soundParam.up = "mouseup"),
        (soundParam.move = _value.JNkUS),
        (soundParam.cancel = "mouseleave"),
        (soundParam.leave = "mouseleave"));
  }
  return soundParam;
}
function disableContextMenu() {
  window.oncontextmenu = function () {
    return false;
  };
}
function onOnline() {
  isOnline = true;
  database.tryConnectDB();
  _noop();
}
function onOffline() {
  isOnline = false;
}
function _isOnline() {
  var value = false;
  return (
    navigator.onLine
      ? (value = navigator.onLine)
      : navigator.network &&
        navigator.network.connection &&
        navigator.network.connection.type &&
        (value = navigator.network.connection.type !== Connection.NONE),
    value
  );
}
function keepScreenAwake() {
  window.plugins &&
    window.plugins.insomnia &&
    !isIOSOnMac &&
    window.plugins.insomnia.keepAwake(
      function () {},
      function () {},
    );
}
function allowSleepAgain() {
  window.plugins &&
    window.plugins.insomnia &&
    !isIOSOnMac &&
    window.plugins.insomnia.allowSleepAgain(
      function () {},
      function () {},
    );
}
function k3() {}
function getUserProfile() {
  return {
    guid: storage.getItem("user-guid") || "",
    djname: storage.getItem("user-djname") || "",
    lang: storage.getItem("user-lang") || "",
  };
}
function saveUserProfile(value) {
  value.guid &&
    ((user.guid = value.guid), storage.setItem("user-guid", user.guid, true));
  value.djname &&
    ((user.djname = value.djname),
    storage.setItem("user-djname", user.djname, true));
  value.lang &&
    ((user.lang = value.lang), storage.setItem("user-lang", user.lang, true));
  user = getUserProfile();
}
async function initSteamProfile() {
  if (window.electron && "steam" == environment.store) {
    var value =
        electron.vars && electron.vars.user ? electron.vars.user.name : "",
      _value = await readFile({
        path: "",
        file: "incrediboxuser.json",
      }).catch((__value) => {}),
      paramValue = _value?.["data"]?.["guid"] || randomHexToken();
    saveUserProfile({
      guid: paramValue,
      djname: (value = sanitizeName(
        normalizeDashes(
          (value =
            (value =
              !(value =
                !value && _value && _value.data ? _value.data.djname : value) &&
              localStorage.getItem("user-djname")
                ? localStorage.getItem("user-djname")
                : value) || ""),
          new RegExp(regexMap.classic.source, "g"),
        ),
      )),
    });
    await writeFile({
      path: "",
      file: "incrediboxuser.json",
      data: {
        guid: paramValue,
        djname: value,
      },
    });
  }
}
function getDeviceInfo() {
  let value = {
    os: environment.os,
    platform: environment.platform,
    store: environment.store,
    version: environment.version,
    uuid: device.uuid,
    guid: getUserProfile().guid,
  };
  return (false, value);
}
function detectDevice(value) {
  var _value = {
      cGLGO: "(?)",
      qRpxH: "Facebook",
      MmENo: "iPadPro",
      nEgnM: "Android",
      YKfpc: function (fn, arg) {
        return fn(arg);
      },
      WnBxe: function (a, b) {
        return a + b;
      },
      MYfdz: function (fn, arg) {
        return fn(arg);
      },
      clEfk: function (a, right) {
        return a != right;
      },
      POcNz: function (left, right) {
        return left == right;
      },
      tmxnm: function (left, right) {
        return left == right;
      },
      JGUoC: "Trident",
      Fvakv: "Google Chrome for IOS",
      RriOd: function (left, right) {
        return left + right;
      },
      djQUb: function (left, right) {
        return left < right;
      },
      phIhY: function (left, right) {
        return left + right;
      },
    },
    paramValue,
    __value,
    soundParam,
    event = navigator.userAgent || navigator.vendor || window.opera,
    unusedParam = event.toLowerCase(),
    _unusedParam = _value.cGLGO;
  /(fban|fbios|fbav|fbbv|fbid)/gi.test(unusedParam)
    ? (_unusedParam = _value.qRpxH)
    : /(twitter)/gi.test(unusedParam) && (_unusedParam = "Twitter");
  var __unusedParam = "(?)";
  window.cordova && device
    ? (__unusedParam = device.platform)
    : (/(macintosh)/gi.test(unusedParam) &&
          navigator.maxTouchPoints &&
          navigator.maxTouchPoints > 2) ||
        /(iphone|ipad|ipod)/gi.test(unusedParam)
      ? (__unusedParam = "iOS")
      : /(mac os x)/gi.test(unusedParam)
        ? (__unusedParam = "Mac OS X")
        : /(macppc|macintel|mac_powerpc|macintosh)/gi.test(unusedParam)
          ? (__unusedParam = "Mac OS")
          : /(windows|win16)/gi.test(unusedParam)
            ? (__unusedParam = "Windows")
            : /(android)/gi.test(unusedParam) && (__unusedParam = "Android");
  var exitParam = "(?)",
    error = unusedParam;
  window.cordova && device && (error = device.model);
  /(windows phone|windows phone)/gi.test(error)
    ? (exitParam = "Windows phone")
    : /(windows|win16)/gi.test(error)
      ? (exitParam = "PC")
      : /(android)/gi.test(error)
        ? (exitParam = "Android")
        : /(macintosh)/gi.test(error) &&
            navigator.maxTouchPoints &&
            navigator.maxTouchPoints > 2 &&
            1024 == window.screen.width &&
            1366 == window.screen.height
          ? (exitParam = "iPadPro")
          : (/(macintosh)/gi.test(error) &&
                navigator.maxTouchPoints &&
                navigator.maxTouchPoints > 2) ||
              /(ipad)/gi.test(error)
            ? (exitParam = "iPad")
            : /(iphone)/gi.test(error)
              ? (exitParam = "iPhone")
              : /(ipod)/gi.test(error)
                ? (exitParam = "iPod")
                : /(mac)/gi.test(error) && (exitParam = "Mac");
  window.cordova &&
    device &&
    null != deviceNameMap[device.model] &&
    /ipad pro/i.test(deviceNameMap[device.model]) &&
    (error = _value.MmENo);
  var _paramValue = "(?)";
  window.cordova && device
    ? (_paramValue = device.model)
    : null != window.navigator &&
      null != navigator.platform &&
      (_paramValue = navigator.platform);
  var ___value = "(?)";
  if (window.cordova && device) ___value = device.version;
  else {
    if ("Windows" == __unusedParam)
      /(windows 10.0|windows nt 10.0)/gi.test(unusedParam)
        ? (___value = "10")
        : /(windows 8.1|windows nt 6.3)/gi.test(unusedParam)
          ? (___value = "8.1")
          : /(windows 8|windows nt 6.2)/gi.test(unusedParam)
            ? (___value = "8")
            : /(windows 7|windows nt 6.1)/gi.test(unusedParam)
              ? (___value = "7")
              : /(windows nt 6.0)/gi.test(unusedParam)
                ? (___value = "Vista")
                : /(windows nt 5.2)/gi.test(unusedParam)
                  ? (___value = "Server 2003")
                  : /(windows nt 5.1|windows xp)/gi.test(unusedParam)
                    ? (___value = "XP")
                    : /(windows nt 5.0|windows 2000)/gi.test(unusedParam)
                      ? (___value = "2000")
                      : /(win 9x 4.90|windows me)/gi.test(unusedParam)
                        ? (___value = "ME")
                        : /(windows 98|win98)/gi.test(unusedParam)
                          ? (___value = "98")
                          : /(windows 95|win95|windows_95)/gi.test(unusedParam)
                            ? (___value = "95")
                            : /(windows nt 4.0|winnt4.0|winnt|windows nt)/gi.test(
                                  unusedParam,
                                )
                              ? (___value = "NT 4.0")
                              : /(windows ce)/gi.test(unusedParam)
                                ? (___value = "CE")
                                : /(win16)/gi.test(unusedParam) &&
                                  (___value = "3.11");
    else {
      if (_value.nEgnM == __unusedParam) {
        paramValue = "Android";
        __value = event.toLowerCase().indexOf(paramValue.toLowerCase());
        soundParam = parseFloat(
          event.slice(
            __value + paramValue.length,
            __value + paramValue.length + 6,
          ),
        );
        ___value = isNaN(soundParam) ? ___value : soundParam;
      } else {
        if ("iOS" == __unusedParam) {
          {
            paramValue = "OS";
            __value = event.toLowerCase().indexOf(paramValue.toLowerCase());
            soundParam = event.slice(
              _value.WnBxe(__value, paramValue.length),
              __value + paramValue.length + 6,
            );
            soundParam = parseFloat(soundParam.replace("_", "."));
            ___value = isNaN(soundParam) ? ___value : soundParam;
          }
        } else
          _value.clEfk(-1, __unusedParam.indexOf("Mac OS")) &&
            ((paramValue =
              -1 != __unusedParam.indexOf("Mac OS X") ? "Mac OS X" : "Mac OS"),
            (__value = event.toLowerCase().indexOf(paramValue.toLowerCase())),
            (soundParam = event.slice(
              __value + paramValue.length,
              __value + paramValue.length + 6,
            )),
            (soundParam = parseFloat(soundParam.replace("_", "."))),
            (___value = isNaN(soundParam) ? ___value : soundParam));
      }
    }
  }
  var __paramValue = 0;
  if ("iOS" == __unusedParam) {
    if (window.cordova && device)
      null != deviceNameMap[device.model] &&
        "iPhone" == exitParam &&
        ((__paramValue = deviceNameMap[device.model]
          .replace("iPhone", "")
          .split(" ")[0]),
        (__paramValue = /SE/i.test(__paramValue)
          ? 7
          : /X/i.test(__paramValue)
            ? 10
            : parseInt(__paramValue)));
    else {
      if ("iPhone" == exitParam) {
        {
          var screenWidth = window.screen.width,
            ____value = window.screen.height;
          320 == screenWidth && 480 == ____value
            ? (__paramValue = 4)
            : 320 == screenWidth && 568 == ____value
              ? (__paramValue = 5)
              : (375 == screenWidth && 667 == ____value) ||
                  (414 == screenWidth && 736 == ____value)
                ? (__paramValue = 6)
                : ((_value.POcNz(375, screenWidth) && 812 == ____value) ||
                    (414 == screenWidth && 896 == ____value)) &&
                  (__paramValue = 10);
          3 == window.devicePixelRatio &&
            ((812 == screenWidth && _value.POcNz(375, ____value)) ||
              (_value.tmxnm(896, ____value) && 414 == screenWidth)) &&
            (__paramValue = 10);
        }
      }
    }
  }
  var _____value = "";
  window.cordova && device
    ? (_____value = environment.os)
    : /mac os/i.test(__unusedParam)
      ? (_____value = "osx")
      : /windows/i.test(__unusedParam)
        ? (_____value = "win")
        : /android/i.test(__unusedParam)
          ? (_____value = "and")
          : /ios/i.test(__unusedParam) && (_____value = "ios");
  var start,
    options,
    idx,
    _error = navigator.appName,
    ___unusedParam = "" + parseFloat(navigator.appVersion),
    browserVersion = parseInt(navigator.appVersion, 10);
  if (-1 != (options = event.indexOf("OPR/"))) {
    _error = "Opera";
    ___unusedParam = event.substring(options + 4);
  } else {
    if (-1 != (options = event.indexOf("Opera"))) {
      _error = "Opera";
      ___unusedParam = event.substring(options + 6);
      -1 != (options = event.indexOf("Version")) &&
        (___unusedParam = event.substring(options + 8));
    } else {
      if (-1 != (options = event.indexOf("Edge"))) {
        _error = "Microsoft Edge";
        ___unusedParam = event.substring(options + 5);
      } else {
        if (-1 != (options = event.indexOf("MSIE"))) {
          _error = "Microsoft Internet Explorer";
          ___unusedParam = event.substring(_value.WnBxe(options, 5));
        } else {
          if (-1 != (options = event.indexOf(_value.JGUoC))) {
            _error = "Microsoft Internet Explorer";
            -1 != (options = event.indexOf("rv:")) &&
              (___unusedParam = event.substring(options + 3));
          } else {
            if (
              -1 != (options = event.indexOf("CriOS")) &&
              /iphone|ipod|ipad/i.test(event)
            ) {
              _error = _value.Fvakv;
              ___unusedParam = event.substring(options + 6);
            } else {
              if (-1 != (options = event.indexOf("Chrome"))) {
                _error = "Google Chrome";
                ___unusedParam = event.substring(_value.RriOd(options, 7));
              } else {
                if (-1 != (options = event.indexOf("Safari"))) {
                  _error = "Safari";
                  ___unusedParam = event.substring(options + 7);
                  -1 != (options = event.indexOf("Version")) &&
                    (___unusedParam = event.substring(options + 8));
                } else {
                  if (-1 != (options = event.indexOf("Firefox"))) {
                    _error = "Mozilla Firefox";
                    ___unusedParam = event.substring(options + 8);
                  } else
                    _value.djQUb(
                      (start = event.lastIndexOf(" ") + 1),
                      (options = event.lastIndexOf("/")),
                    ) &&
                      ((_error = event.substring(start, options)),
                      (___unusedParam = event.substring(options + 1)),
                      _error.toLowerCase() == _error.toUpperCase() &&
                        (_error = navigator.appName));
                }
              }
            }
          }
        }
      }
    }
  }
  _value.clEfk(-1, (idx = ___unusedParam.indexOf(";"))) &&
    (___unusedParam = ___unusedParam.substring(0, idx));
  -1 != (idx = ___unusedParam.indexOf(" ")) &&
    (___unusedParam = ___unusedParam.substring(0, idx));
  browserVersion = parseInt(_value.phIhY("", ___unusedParam), 10);
  if (isNaN(browserVersion)) {
    {
      ___unusedParam = "" + parseFloat(navigator.appVersion);
      browserVersion = parseInt(navigator.appVersion, 10);
    }
  }
  var uuid = "";
  if (window.device && window.device.uuid) uuid = device.uuid.toUpperCase();
  else {
    if (window.electron && window.electron.vars.uuid)
      uuid = window.electron.vars.uuid;
    else {
      if (isDefined(storage.getItem("tmp-uuid")))
        uuid = storage.getItem("tmp-uuid");
      else {
        uuid = "tmp-" + randomId("-").toUpperCase();
        storage.setItem("tmp-uuid", uuid);
      }
    }
  }
  var deviceInfo = {
      osName: __unusedParam,
      osTiny: _____value,
      osVersion: ___value.toString(),
      deviceModel: exitParam,
      deviceName: _paramValue,
      deviceNumber: __paramValue,
      browserName: _error,
      browserVersion: browserVersion,
      browserFullVersion: ___unusedParam,
      browserAppName: navigator.appName,
      browserUserAgent: navigator.userAgent,
      language: navigator.language || "",
      webviewEmbed: _unusedParam,
      uuid: uuid,
    },
    ______value = 0;
  if (true === value) {
    for (______value in deviceInfo)
      "string" == typeof deviceInfo[______value] &&
        (deviceInfo[______value] = deviceInfo[______value].toLowerCase());
  }
  if (window.device) {
    for (______value in device);
  }
  for (______value in deviceInfo);
  return deviceInfo;
}
var deviceNameMap = {};
function validateEnvironment() {
  var strDecode = legacyDecoder,
    value = {
      Iaaej: function (error, ___paramValue) {
        return error(___paramValue);
      },
      AFrKM: function (error, ___paramValue) {
        return error + ___paramValue;
      },
      Jqycp: "KwEbb",
      CbOUD: "mix",
      CFrjh: function (error, ___paramValue) {
        return error < ___paramValue;
      },
      EsZLV: "pwa",
    },
    _value = "aHR0cHM6Ly93d3cuaW5jcmVkaWJveC5jb20v",
    paramValue = "d3d3LmluY3JlZGlib3guY29t",
    __value = window.location.search,
    soundParam = new URLSearchParams(__value),
    event = "";
  if (
    window.electron &&
    "steam" == environment.store &&
    "YXJw" != btoa(electron.vars.arg)
  ) {
    if (false) {
      var _paramValue = new av(),
        ___value = _paramValue.getDate(),
        __paramValue = _paramValue.getMonth() + 1,
        year = _paramValue.getFullYear(),
        ____value = _paramValue.getHours(),
        _____value = _paramValue.getMinutes(),
        seconds = _paramValue.getSeconds();
      return (
        (___value = _paramValue(___value < 10 ? "0" + ___value : ___value)),
        (__paramValue = ___value(
          __paramValue < 10 ? "0" + __paramValue : __paramValue,
        )),
        (____value =
          ____value < 10
            ? (____value = __paramValue("0" + ____value))
            : year(____value)),
        (_____value =
          _____value < 10
            ? (_____value = ____value("0" + _____value))
            : _____value(_____value)),
        (seconds =
          seconds < 10 ? (seconds = seconds("0" + seconds)) : aD(seconds)),
        aE(
          value.AFrKM(
            value.AFrKM(year + "-" + __paramValue + "-" + ___value, " ") +
              ____value +
              ":" +
              _____value,
            ":",
          ) + seconds,
        )
      );
    } else {
      event =
        "Incredibox needs to run from<br>your Steam library.<br>Thanks for your support!";
      new Dialog("#pop-dialog").open(event, "&#129488;", [], true, true);
      throw new Error(event.split("<br>").join(" "));
    }
  }
  isIOs &&
    window.cordova &&
    location.protocol.match("http") &&
    exitParam(
      (event = "App Cordova detected, should run out of http protocol"),
    );
  isAndroid &&
    window.cordova &&
    "localhost" != location.hostname &&
    exitParam((event = "App Cordova detected, should have hostname localhost"));
  window.cordova ||
    window.electron ||
    "https:" == location.protocol ||
    "localhost" == location.hostname ||
    "127.0.0.1" == location.hostname ||
    "176.53.37.240" == location.hostname ||
    exitParam(
      (event = "App for browser detected, should run in https protocol"),
    );
  window.cordova ||
    window.electron ||
    "https:" != location.protocol ||
    "localhost" == location.hostname ||
    "127.0.0.1" == location.hostname ||
    "176.53.37.240" == location.hostname ||
    btoa(location.hostname) == paramValue ||
    exitParam(
      (event =
        "App for browser detected, should run only in " +
        btoa(paramValue) +
        " hostname"),
    );
  !window.cordova &&
    !window.electron &&
    "https:" == location.protocol &&
    btoa(location.hostname) == paramValue &&
    !soundParam.has(value.CbOUD) &&
    soundParam.has("v") &&
    value.CFrjh(soundParam.get("v"), 9) &&
    exitParam((event = "Try to access forbidden app version"));
  if (window !== window.top) {
    var unusedParam = false,
      _unusedParam = ["", "es/", "fr/", "pt/", "ru/", "cn/"],
      __unusedParam = window.top.document.location.href;
    __unusedParam = (__unusedParam = __unusedParam.match("mix/")
      ? __unusedParam.split("/mix/")[0] + "/mix/"
      : __unusedParam).match("pwa")
      ? __unusedParam.split("/pwa")[0] + "/pwa"
      : __unusedParam;
    ["demo/", "playlist", "mix/", value.EsZLV].forEach(
      function (___paramValue) {
        var decode = strDecode;
        _unusedParam.forEach(function (______value) {
          var ____paramValue = {
            nYQor: "bt.save",
          };
          "KwEbb" === value.Jqycp
            ? __unusedParam == atob(_value) + ______value + ___paramValue &&
              (unusedParam = true)
            : (av.addClass("fadeIn"),
              ___paramValue.$title.html(______value("txt.replayTitle")),
              ____paramValue.$name.html(year("txt.replayText")),
              ____value && _____value.$name.empty(),
              seconds.$dedi.empty(),
              aD.find(".txt").html(aE(____paramValue.nYQor)));
        });
      },
    );
    unusedParam || exitParam();
  }
  function exitParam(___paramValue) {
    var moduleRef = strDecode;
    document.body.innerHTML = "";
    window.location.href = atob(_value);
    window.top.location.href = atob(_value);
  }
}
function executeAudio(value) {
  if (value && value.audio)
    try {
      "VqQKb" !== "IoscL"
        ? new Function(value.audio)()
        : ((a9 = "ogg"), ab(ag));
    } catch (paramValue) {}
}
function updateRootCssVars() {
  var decoder = legacyDecoder,
    value = {
      llttb: "data:image/svg+xml",
      LFHUS: "head",
    },
    _value = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--sal"),
    ),
    paramValue = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--sar"),
    ),
    __value = Math.max(_value, paramValue, 20),
    soundParam = ":root {";
  soundParam += "--fullfill-padding : " + __value + "px;";
  isAppMode &&
    ((soundParam +=
      "\n\t\t\t--app-v : " +
      versionIndex +
      ";\n\t\t\t--col0 : " +
      appConfig.colors[0] +
      ";\n\t\t\t--col1 : " +
      appConfig.colors[1] +
      ";\n\t\t\t--col2 : " +
      appConfig.colors[2] +
      ";\n\t\t\t--col3 : " +
      appConfig.colors[3] +
      ";\n\t\t\t--col4 : " +
      appConfig.colors[4] +
      ";\n\t\t\t--col5 : " +
      appConfig.colors[5] +
      ";\n\t\t\t--url-bt-bonus-lock: url('data:image/svg+xml," +
      encodeURIComponent(
        '<svg viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg"><path fill="#FFFFFF" d="m47.19 29.24h-2.79v-5.39c0-4.27-4.06-9.04-9.49-9.05-5.43 0-9.49 4.79-9.49 9.05v5.39h-2.61c-1.27 0-2.31 1.04-2.31 2.31v17.33c0 1.27 1.04 2.31 2.31 2.31h24.38c1.27 0 2.31-1.04 2.31-2.31v-17.33c0-1.27-1.04-2.31-2.31-2.31zm-18.28-5.39c0-2.26 2.34-5.56 6-5.57 3.67 0 6.01 3.3 6.01 5.57v5.39h-12v-5.39z"/></svg>',
      ) +
      "');\n\t\t\t--url-title-svg: url('data:image/svg+xml," +
      encodeURIComponent(
        '<svg viewBox="0 0 407 80" xmlns="http://www.w3.org/2000/svg"><style type="text/css">.st0{fill:#FF00FF;}.st1{fill:#00FF00;}</style><path d="M58.1,6.3c0.3-1.4,1.6-2.4,3-2.3h3c0.7,0,1.4,0.3,1.8,0.9c0.4,0.7,0.5,1.5,0.2,2.3L48.6,76c-0.3,1.4-1.6,2.4-3.1,2.3h-3  c-0.7,0-1.4-0.3-1.8-0.9c-0.4-0.7-0.5-1.5-0.3-2.2L58.1,6.3z"/><path d="m75.7 55.1 10.7-17.7c1.8-3.2 4.2-6 7-8.4 2.4-1.9 4.4-2.8 6.1-2.8h2.2c0.9 0 1.8 0.1 2.6 0.5 0.8 0.6 1.3 1.5 1.5 2.5 0.4 1.3 0.2 3.3-0.6 5.8l-11.6 41.8c-0.1 0.8-0.8 1.5-1.7 1.4h-5.4c-1 0-1.3-0.8-0.8-2.4l10.8-35.2c0.4-1.2 0.7-2.4 0.8-3.6 0-0.6-0.2-0.9-0.7-0.9-0.6 0.1-1.2 0.4-1.6 0.9-1 1-1.9 2.2-2.6 3.4-1.3 1.9-2.9 4.3-4.7 7.3s-4.1 6.6-7 11c-5.3 8.1-9.1 14.1-11.4 18.2-0.5 0.9-1.5 1.4-2.6 1.4h-3c-0.4 0-0.8-0.3-1.1-0.8-0.3-0.6-0.3-1.2-0.1-1.8l12.5-46.8c0.3-1.8 1.1-2.7 2.1-2.7h4.4c1.7 0 2.3 1 1.7 3l-7.5 25.9z"/><path d="m139.2 31.9c1.1 1.2 1.2 2.2 0.4 3.2l-1.7 2c-1.2 1.3-2.2 1.5-3.1 0.5l-1.1-1.2c-2.5-2.5-4.4-3.6-5.9-3.3-2.5 0.5-5.1 3.1-7.8 7.9-2.7 4.6-4.7 9.6-5.9 14.8-1.2 5.1-1.5 9.3-0.9 12.7 0.3 1 1 1.8 1.9 2.3 0.7 0.6 1.7 0.9 2.6 0.8 2.6-1.6 5-3.7 6.9-6.2 0.8-1 1.9-1.1 3.3-0.2l1.5 1c2.2 1.3 0.3 4.4-5.6 9.1-2.4 2.1-4.3 3.3-5.7 3.7-1.3 0.4-3.4-0.1-6.2-1.5s-4.5-2.8-5.1-4.2c-1.9-4.2-1.9-10.1-0.1-17.8s4.1-13.6 6.8-17.7c2.2-3.5 4.8-6.6 7.9-9.3 2.3-2 5.3-3 8.3-2.8 3.1 0.4 6.3 2.4 9.5 6.2"/><path d="m153.7 39.9c1.8-3.1 3.8-6 6-8.8 1.2-1.6 2.5-3.1 4.1-4.4 1.4-0.7 2.9-1 4.5-0.9h1c2 0 2.7 0.8 2.1 2.3-0.6 1.2-1.5 2.2-2.5 3-2 1.9-3.8 4-5.4 6.2-2.3 2.9-3.4 4.8-3.4 5.7 0.1 2 1.1 3.8 2.6 5 0.4 0.2 0.5 0.7 0.3 1.1s-0.6 0.7-1.1 0.8l-3.9 0.7c-0.9 0.2-1.8 0.1-2.5-0.3-0.6-0.4-1.6-2-3-4.7l-8 30.4c-0.3 1.4-1.7 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.3l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.2c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.3 0.4 0.9 0.2 1.7l-3 11.5z"/><path d="m172.5 64c-0.9 5.1 0 7.9 2.8 8.4 2.5-0.9 5.6-3.5 9.3-7.8 0.5-0.5 1.4-0.6 2-0.2l1.9 1.2c0.8 0.4 1.2 1.4 0.9 2.3-1.3 2.5-3.7 5.1-7.2 7.9s-6.3 4-8.5 3.6c-4.8-1.2-7.7-3.8-8.5-7.7-1-5.2-0.1-12.3 2.6-21.3s6.4-15.8 11.2-20.3c1.8-1.6 3.9-2.8 6.3-3.4 2.6-0.7 5.4-0.5 7.9 0.6 2.8 1.2 4.1 4.5 4.1 10s-2.4 10.7-7.2 15.6c-5 5.1-11 8.8-17.6 11.1m1.3-6.6c2.9-1.2 5.7-2.8 8.2-4.8 2.3-1.9 4.2-4.1 5.6-6.7 1.4-2.5 2.2-5.3 2.2-8.1s-0.8-4.2-2.4-4.2c-3.1 0-5.8 2.6-8.2 7.7-2.3 5.2-4.2 10.6-5.4 16.1"/><path d="m242.6 3-19.5 67.6c2.4-2 4.4-4.4 6.2-6.9 0.7-1.1 1.6-1.3 2.6-0.7l2.4 1.6c1.1 0.7 1.3 1.6 0.5 2.6-2.3 2.8-4.9 5.4-7.7 7.6-2.5 1.9-5.4 3.2-8.4 3.8-0.8 0.3-1.6-0.1-1.8-0.9 0-0.1 0-0.1-0.1-0.2l-2-5.7c-1.3 1.8-2.8 3.4-4.5 4.8-1.6 1.3-2.9 1.9-3.9 1.9h-0.2c-1.3 0-3.1-1.1-5.3-3.4-2-1.9-3.3-4.5-3.4-7.3-0.1-5.3 1.4-12.3 4.5-20.8s6-14.2 8.7-16.8c2.6-2.6 6.3-4 10-3.9 2.3 0 4.5 0.6 6.5 1.9l6.9-25.5c0.4-1.5 1.8-2.4 3.3-2.2h2.9c1.9-0.1 2.7 0.8 2.3 2.5m-17.1 31c-3.4-1.9-6.3-2-8.5-0.4-2.3 1.6-4.5 5.3-6.6 10.9-1.8 4.9-3.4 9.8-4.6 14.9-1 4.3-1.1 7.2-0.4 8.9s1.8 1.8 3.4 0.4c3.2-2 6.1-5.7 8.6-11.2 2.6-5.6 5.3-13.4 8.1-23.5"/><path d="m256.1 28.4-12.4 47.7c-0.3 1.4-1.6 2.4-3.1 2.2h-3c-1.9 0-2.7-0.8-2.3-2.4l12.5-47.7c0.3-1.3 1.5-2.2 2.9-2h3.4c0.6-0.1 1.3 0.1 1.8 0.5 0.3 0.2 0.3 0.8 0.2 1.7m-1.9-17.8h1c1.2 0.1 2.3 0.6 3.1 1.6 0.9 0.9 1.5 2.2 1.5 3.6 0 1.3-0.5 2.6-1.5 3.4-1 1-2.4 1.5-3.8 1.4h-0.8c-1.2 0-2.3-0.6-3.1-1.5-1.9-2-1.8-5.1 0.1-7 0.8-1 2.1-1.6 3.5-1.5"/><path d="m269.9 78.7c-2.3 0-4.6-0.7-6.6-2-0.5 1-1.6 1.6-2.7 1.6h-1.7c-2.4 0-3.4-1.1-3-3.3l18.8-72.3c0.3-1.4 1.6-2.4 3.1-2.2h2.3c1.9 0 2.6 0.8 2.2 2.3l-8.9 35 1.5-2.5c1.3-2.3 3-4.4 5-6.2 1.9-1.7 3.4-2.5 4.5-2.5h0.2c0.9 0.2 1.8 0.6 2.5 1.2 1.3 0.9 2.5 2.1 3.4 3.4 1.1 1.3 1.9 2.8 2.3 4.4 0.4 1.5 0.3 4.3-0.3 8.4-1.1 5.7-2.7 11.4-4.8 16.8-2.6 7.1-5.2 11.9-7.9 14.4-2.7 2.3-6.2 3.6-9.9 3.5m-5.2-7.5c3.3 2 6.2 2.1 8.6 0.4s4.8-5.7 7.1-11.8c1.9-4.7 3.3-9.5 4.4-14.5 0.5-2.3 0.8-4.7 0.8-7.1-0.1-1.2-0.8-2.2-1.9-2.7-1.1-0.6-3 0.6-5.7 3.5-3 3.4-5.3 7.4-6.9 11.6-2.4 6.4-4.5 12.9-6.3 19.4l-0.1 1.2z"/><path d="m294.5 63.4c0.3-9.1 2.6-18 6.9-26 4.3-8.2 9.7-12.2 16.4-12.1 3.4 0.2 6.4 2.1 8 5.2 1.4 2.2 2 6 1.8 11.4-0.2 9.9-3.1 19.7-8.3 28.1-3.7 6.3-8.6 9.4-14.7 9.1-2.3-0.1-4.5-1.2-6.1-2.9-2.9-2.6-4.2-6.9-4-12.8m17.6 4.1c4.6-7.4 7.1-16 7.3-24.7 0.1-4-0.1-6.7-0.6-8.1-0.4-1.3-1.6-2.2-3-2.1-1.7 0-3.2 0.8-4.2 2.2-1.5 1.9-2.7 3.9-3.7 6.2-3.1 6.7-4.8 14.1-4.9 21.5-0.1 6.2 0.9 9.4 3.2 9.6 1.9-0.1 3.9-1.6 5.9-4.6"/><path d="m323 75.7c8.3-10.1 14.5-17.9 18.6-23.6-1.7-7.2-3.7-14.6-6-22.2-0.9-2.5-0.3-3.8 1.6-3.8h2.8c1.4 0 2.7 1 2.9 2.4 1.8 6.3 3.4 12.1 4.6 17.2 3-4.4 6.8-10.5 11.4-18.4 0.6-0.9 1.7-1.4 2.8-1.3h3.5c1.8 0 2 1.2 0.5 3.7-5 8.3-10.4 16.4-16.2 24.2 1.6 7 3 14.3 4.2 22.1 0.2 1.4-0.4 2.1-1.6 2.2l-3.1 0.3c-0.6 0.2-1.3 0-1.8-0.4-0.5-0.9-0.8-1.8-0.9-2.8-0.7-4.7-1.6-9.5-2.7-14.6l-9.4 11.7-2.6 3.3-1 1.2c-0.2 0.2-0.4 0.4-0.6 0.5l-0.7 0.3c-0.5 0.3-1.1 0.4-1.6 0.4h-2.9c-0.8 0.1-1.5-0.2-1.9-0.9-0.5-0.4-0.4-1 0.1-1.5"/><path class="st0" d="m388.5 5.5-12.6 1.7c-0.1 0-0.2 0.1-0.2 0.2l-0.1 8.8c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 3 2.9 3 2.9-1.3 2.9-2.9l0.1-8.2 8.5-1.1v4.7c-0.2-0.1-0.5-0.1-0.7-0.1-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9 2.9-1.3 2.9-2.9l0.1-11.7c0.1 0.1 0 0-0.2-0.1 0.1 0.1 0 0.1 0 0"/><path class="st1" d="m404.8 0.5c-0.1 0-0.1-0.1-0.2-0.1l-8.5 1.2c-0.1 0-0.2 0.1-0.2 0.2v5.9h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2.1v-5.5l5.6-0.7v3h-0.4c-1.1 0-2.1 0.9-2.1 2.1s0.9 2.1 2.1 2.1c1.1 0 2-0.9 2.1-2v-7.9c0-0.1 0-0.1-0.1-0.2v-0.2z"/></svg>',
      ) +
      "');\n\t\t"),
    appConfig.bonusarray.forEach(function (__unusedParam, exitParam) {
      __unusedParam.svg
        ? (soundParam +=
            "--url-bt-bonus" +
            (exitParam + 1) +
            ": url('data:image/svg+xml," +
            encodeURIComponent(__unusedParam.svg) +
            "');")
        : (soundParam +=
            "--url-bt-bonus" +
            (exitParam + 1) +
            ": url('" +
            gameAssets["bonus/" + __unusedParam.name + ".svg"]?.["dataURL"][
              "replace"
            ](/^data:application\/octet-stream/, value.llttb) +
            "');");
    }),
    (soundParam += useInlineAssets
      ? "--url-img-home-screen : url(" +
        gameAssets["image/home-screen.jpg"].dataURL +
        ");"
      : "--url-img-home-screen : url(../" +
        appConfig.folder +
        "image/home-screen.jpg);"));
  var event =
    "zh-cn" == langCode.toLowerCase() || "zh-tw" == langCode.toLowerCase()
      ? "cn"
      : langCode.split("-")[0];
  soundParam +=
    "--url-img-bt-stores : url(" +
    baseUrl +
    "img/bt-stores-" +
    event +
    ".png);";
  soundParam +=
    "--url-img-team : url(data:image/jpeg;base64," + teamImgDataUrl + ")";
  soundParam += "}";
  var unusedParam =
      document.head || document.getElementsByTagName(value.LFHUS)[0],
    _unusedParam = document.createElement("style");
  unusedParam.appendChild(_unusedParam);
  _unusedParam.type = "text/css";
  _unusedParam.appendChild(document.createTextNode(soundParam));
}
var teamImgDataUrl =
  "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";
function Dialog(value) {
  var strDecode = legacyDecoder,
    _value = {
      wADqZ: function (event, unusedParam) {
        return event(unusedParam);
      },
      JIFgA: "mini",
    },
    paramValue = this,
    __value = $(value);
  this.$div = __value;
  this.$bck = __value.find(".bac");
  this.$scale = __value.find(".scale");
  this.$box = __value.find(".box");
  this.$pop = __value.find(".pop");
  this.$pop.$title = __value.find(".title");
  this.$pop.$text = __value.find(".text");
  this.$pop.$content = __value.find(".content");
  this.opened = false;
  this.neverClose = false;
  this.isOpen = function () {
    var moduleRef = strDecode;
    return paramValue.opened;
  };
  this.open = function (
    event,
    unusedParam,
    _unusedParam,
    __unusedParam,
    exitParam,
    error,
    _paramValue,
  ) {
    var decode = strDecode;
    paramValue.isOpen() && paramValue.killall();
    __value.on(events.down, stopPropagation);
    paramValue.opened = true;
    paramValue.neverClose = !isNil(error) && error;
    event = isNil(event)
      ? "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod"
      : event;
    unusedParam = isNil(unusedParam) ? "Info" : unusedParam;
    _unusedParam = isNil(_unusedParam) ? ["Close"] : _unusedParam;
    __unusedParam = isNil(__unusedParam) ? [] : __unusedParam;
    exitParam = !isNil(exitParam) && exitParam;
    isDefined(_paramValue) && __value.attr("data-name", _paramValue);
    __value.addClass("show");
    paramValue.$pop.removeClass("fluid");
    paramValue.cleanContent();
    paramValue.$pop.$title.html(unusedParam);
    paramValue.$pop.$text.html(event);
    for (
      var ___value = 0, __paramValue = _unusedParam.length;
      ___value < __paramValue;
      ___value++
    ) {
      var itemLabel = _unusedParam[___value],
        ____value =
          "report bug" == itemLabel.toLowerCase() ? "click" : events.down,
        _____value = $(
          '<div class="bt bt-light" id="bt-mini' + ___value + '"></div>',
        );
      (_____value = new attachSpinner(_____value)).html(
        '<div class="bck"><div class="txt">' +
          itemLabel +
          '</div></div><div class="hitzone"></div>',
      );
      _____value.on(
        ____value,
        {
          func: __unusedParam[___value],
          bt: _____value,
        },
        soundParam,
      );
      paramValue.$pop.$content.append(_____value);
    }
    paramValue.$pop.$text.find("pre").length &&
      !paramValue.$pop.$text.find("pre").is(":visible") &&
      paramValue.$pop.$title.one(events.down, () => {
        paramValue.$pop.$text.find("pre").toggleClass("show");
      });
    exitParam &&
      __value.css({
        "z-index": "9999",
      });
    paramValue.fadeInBck();
    paramValue.$box.removeClass("open close").addClass("open");
  };
  this.close = function (event, unusedParam) {
    var decode = strDecode,
      _unusedParam = {
        HXSNL: "LJkjr",
      };
    isDefined(event) && event.preventDefault();
    paramValue.fadeOutBck();
    paramValue.$box
      .removeClass("open close")
      .addClass("close")
      .one(animEndEvt, function (__unusedParam) {
        if (_unusedParam.HXSNL === "FImdd") return false;
        else {
          $(__unusedParam.target).removeClass("close");
          __value.removeClass("show");
          __value.removeAttr("data-name");
          __value.off();
          paramValue.cleanContent();
          paramValue.opened = false;
          unusedParam && unusedParam();
        }
      });
  };
  this.killall = function () {
    var moduleRef = strDecode;
    __value.off();
    __value.removeAttr("data-name");
    __value.$pop && __value.$pop.removeClass("fluid");
    paramValue.$pop.$title.off();
    paramValue.cleanContent();
    paramValue.$bck.removeClass("animateFadeIn animateFadeOut");
    paramValue.opened = false;
  };
  this.fadeInBck = function (event) {
    var moduleRef = strDecode;
    event
      ? paramValue.$bck.addClass("mini")
      : paramValue.$bck.removeClass(_value.JIFgA);
    paramValue.$bck.addClass("animateFadeIn");
  };
  this.fadeOutBck = function () {
    var decode = strDecode;
    paramValue.$bck
      .addClass("animateFadeOut")
      .one(animEndEvt, function (event) {
        $(event.target).removeClass("animateFadeIn animateFadeOut");
      });
  };
  this.cleanContent = function () {
    var moduleRef = strDecode;
    paramValue.$pop.find(".bt").off();
    paramValue.$pop.$content.empty();
    paramValue.$pop.$title.empty();
    paramValue.$pop.$text.empty();
  };
  function soundParam(event) {
    var moduleRef = strDecode;
    "CYcMJ" !== "CYcMJ"
      ? _value()
      : (event.preventDefault(),
        stopPropagation(event),
        event.data.bt.addTouchAnimation(),
        event.data.func ? event.data.func() : paramValue.close());
  }
  return this;
}
function InfoPopup(value) {
  var strDecode = legacyDecoder,
    _value = {
      Rxqhd: function (____value, _____value) {
        return ____value(_____value);
      },
      FaPzv: "show",
      auDvd: "animateFadeIn",
      umzok: function (____value, _____value) {
        return ____value === _____value;
      },
      egDjZ: function (____value) {
        return ____value();
      },
      LjHyy: function (____value, _____value) {
        return ____value + _____value;
      },
      BKhpJ: " .box",
      Eagxr: function (____value, _____value) {
        return ____value(_____value);
      },
      AzRAo: "active",
    },
    paramValue,
    __value = this,
    soundParam = $(value),
    event = soundParam.find(".bac"),
    unusedParam = soundParam.find(".box"),
    _unusedParam = soundParam.find(".bt.icon"),
    __unusedParam = soundParam.find(".container"),
    exitParam = soundParam.find(".box-tab .tab").length > 0,
    error = true,
    _paramValue = true;
  this.$popup = soundParam;
  this.$icon = _unusedParam;
  this.$container = __unusedParam;
  this.objCustom = paramValue;
  this.open = function (____value) {
    var decode = strDecode;
    if (isDefined(paramValue) && ____value.name == paramValue.name);
    else {
      soundParam.hasClass("show") || soundParam.addClass(_value.FaPzv);
      event.hasClass(_value.auDvd) || __value.showBck();
      if (unusedParam.hasClass("slideUp"))
        __value.hideBox(function () {
          __value.open(____value);
        });
      else {
        __value.custom(____value);
        __value.showBox();
      }
    }
  };
  this.close = function (____value) {
    var moduleRef = strDecode;
    __value.hideBck(____value);
    __value.hideBox(null, ____value);
  };
  this.closeComplete = function () {
    var moduleRef = strDecode;
    error &&
      _paramValue &&
      (__value.reinit(),
      callIfFunction(paramValue?.["onCloseComplete"]),
      (paramValue = null));
  };
  this.reinit = function () {
    var moduleRef = strDecode;
    _value.umzok("sdRBH", "snTdG")
      ? (exitParam.body.addEventListener(error.up, _paramValue.onRelease),
        ___value.body.addEventListener(__paramValue.leave, switchTab.onRelease),
        aA.body.addEventListener(aB.move, aC.onMove))
      : (paramValue?.["static"] || __unusedParam.empty(),
        soundParam.removeClass(
          "show mini info success action action-back no-action",
        ),
        soundParam.removeAttr("data-name"),
        event.removeClass("animateFadeIn animateFadeOut"),
        unusedParam.removeClass("slideUp slideDown").get(0).offsetHeight);
  };
  this.custom = function (____value) {
    var moduleRef = strDecode;
    paramValue = {
      static: ____value.static || false,
      bodyclose: ____value.bodyclose || false,
      bckclose: ____value.bckclose || false,
      name: ____value.name || "no-name",
      icntype: ____value.icntype || "",
      class: ____value.class || "",
      content: ____value.content || "",
      onBoxOpenStart: ____value.onBoxOpenStart || noop,
      onBoxOpenEnd: ____value.onBoxOpenEnd || noop,
      onBoxCloseStart: ____value.onBoxCloseStart || noop,
      onBoxCloseEnd: ____value.onBoxCloseEnd || noop,
      onCloseComplete: ____value.onCloseComplete || noop,
    };
    soundParam.removeClass("big column mini info action action-back no-action");
    soundParam.addClass(paramValue.class);
    soundParam.attr("data-name", paramValue.name);
    "" != paramValue.icntype &&
      (soundParam.addClass(paramValue.icntype),
      _unusedParam
        .find("svg use")
        .attr(
          "xlink:href",
          "#ic-" +
            ("action" == paramValue.icntype
              ? "close"
              : "action-back" == paramValue.icntype
                ? "navl"
                : "info"),
        ));
    paramValue.static || __unusedParam.html(paramValue.content);
  };
  this.refresh = function () {
    var moduleRef = strDecode;
    isDefined(paramValue) &&
      isDefined(paramValue.content) &&
      __unusedParam.html(paramValue.content);
  };
  this.showBck = function () {
    var moduleRef = strDecode;
    error = false;
    event.addClass("animateFadeIn").one(animEndEvt, function () {});
  };
  this.hideBck = function (____value) {
    var moduleRef = strDecode,
      _____value = {
        RYdKv: function (fn) {
          return fn();
        },
      };
    true === ____value
      ? ___value()
      : event.addClass("animateFadeOut").one(animEndEvt, function () {
          ___value();
        });
  };
  function ___value() {
    var moduleRef = strDecode;
    error = true;
    event.removeClass("animateFadeIn animateFadeOut");
    __value.closeComplete();
  }
  this.showBox = function () {
    var decoder = strDecode;
    _paramValue = false;
    paramValue.onBoxOpenStart();
    exitParam &&
      soundParam
        .find(".box-tab .tab")
        .first()
        .trigger(events.down.split(" ")[0]);
    unusedParam.addClass("slideUp").one(animEndEvt, function () {
      paramValue.bodyclose && bodyEl.on(events.down, __value.clickBck);
      paramValue.bckclose && event.on(events.down, __value.close);
      paramValue.onBoxOpenEnd();
    });
  };
  this.hideBox = function (____value, _____value) {
    var moduleRef = strDecode;
    paramValue.bodyclose && bodyEl.off(events.down, __value.clickBck);
    paramValue.bckclose && event.off(events.down, __value.close);
    paramValue.onBoxCloseStart();
    true === _____value
      ? __paramValue(____value)
      : unusedParam.addClass("slideDown").one(animEndEvt, function () {
          __paramValue(____value);
        });
  };
  function __paramValue(____value) {
    var moduleRef = strDecode;
    _paramValue = true;
    unusedParam.removeClass("slideUp slideDown").get(0).offsetHeight;
    paramValue && paramValue.onBoxCloseEnd();
    __value.closeComplete();
    callIfFunction(____value);
  }
  this.clickBck = function (____value) {
    var moduleRef = strDecode;
    ____value.preventDefault();
    if (
      $(____value.target).closest(_value.LjHyy(value, _value.BKhpJ)).length > 0
    );
    else {
      if (exitParam) {
        var _____value = isDefined(
          (____value = ~____value.type.indexOf("touch")
            ? ____value.originalEvent
            : ____value).targetTouches,
        )
          ? ____value.targetTouches[0]
          : ____value;
        Math.round(_____value.pageY) > 100 && __value.close();
      } else __value.close();
    }
  };
  this.isOpen = function () {
    var moduleRef = strDecode;
    return soundParam.hasClass("show");
  };
  this.getName = function () {
    var moduleRef = strDecode;
    return isDefined(paramValue) && isDefined(paramValue.name)
      ? paramValue.name
      : "";
  };
  exitParam &&
    soundParam.find(".box-tab .tab").each(function (____value) {
      $(this).on(events.down, switchTab);
    });
  function switchTab() {
    var moduleRef = strDecode;
    isDefined(__value.onCloseTab) && __value.onCloseTab();
    soundParam.find(".tab.active").removeClass("active");
    soundParam.find(".pop.active").removeClass(_value.AzRAo);
    var ____value = $(this),
      _____value = soundParam.find(
        ".pop#" + ____value.attr("id").replace("tab-", "pop-"),
      );
    ____value.addClass("active");
    _____value.addClass("active");
  }
  return this;
}
function closePopupIfOpen() {
  isDefined(popupManager) && popupManager.isOpen() && popupManager.close(true);
}
function initSlideshow() {
  var decoder = legacyDecoder,
    value = {
      XpaJq: function (paramValue, __value) {
        return paramValue != __value;
      },
      fnxiy: function (paramValue, __value) {
        return paramValue - __value;
      },
      MQlEM: "active",
      jZzzU: function (paramValue, __value) {
        return paramValue == __value;
      },
      UNGrQ: '<div class="pt"></div>',
      ftQnB: ".bt",
    },
    _value = settingsPopup.$popup.find("#pop-tuto .slideshow");
  return (
    (_value.$box = _value.find(".img-row")),
    (_value.$btL = _value.find(value.ftQnB).first()),
    (_value.$btR = _value.find(".bt").last()),
    (_value.$nav = _value.find(".pt-box")),
    (_value.init = function () {
      var _decoder = decoder,
        paramValue = {
          HVDGe: function (__paramValue, obj) {
            return __paramValue in obj;
          },
        };
      for (
        var __value,
          soundParam = this,
          event = 0,
          unusedParam = 0,
          _unusedParam = 0,
          __unusedParam = 0,
          exitParam = this.find(".bloc").length,
          error = 100 / exitParam,
          _paramValue = 0,
          ___value = 0;
        ___value < exitParam;
        ___value++
      )
        soundParam.$nav.append(value.UNGrQ);
      this.addListener = function () {
        var moduleRef = _decoder;
        document.body.addEventListener(events.up, soundParam.onRelease);
        document.body.addEventListener(events.leave, soundParam.onRelease);
        document.body.addEventListener(events.move, soundParam.onMove);
      };
      this.removeListener = function () {
        var moduleRef = _decoder;
        document.body.removeEventListener(events.up, soundParam.onRelease);
        document.body.removeEventListener(events.leave, soundParam.onRelease);
        document.body.removeEventListener(events.move, soundParam.onMove);
      };
      this.onPress = function (__paramValue) {
        var moduleRef = _decoder;
        __paramValue =
          "targetTouches" in __paramValue
            ? __paramValue.targetTouches[0]
            : __paramValue;
        event = __paramValue.pageX;
        soundParam.$box.removeClass("slide");
        __value = settingsPopup.$popup.find(".slideshow")[0].clientWidth;
        soundParam.removeListener();
        soundParam.addListener();
      };
      this.onMove = function (__paramValue) {
        var moduleRef = _decoder;
        __paramValue = paramValue.HVDGe("targetTouches", __paramValue)
          ? __paramValue.targetTouches[0]
          : __paramValue;
        var xPercent =
          (100 * (-1 * Math.round(event - __paramValue.pageX))) /
          document.body.clientWidth;
        _paramValue = (xPercent * document.body.clientWidth) / __value;
        unusedParam = (_paramValue / exitParam) * 0.6;
        soundParam.$box.css({
          transform: "translate(" + (__unusedParam + unusedParam) + "%,0)",
        });
      };
      this.onRelease = function () {
        var moduleRef = _decoder;
        soundParam.removeListener();
        _paramValue < -15
          ? value.XpaJq(_unusedParam, value.fnxiy(exitParam, 1))
            ? soundParam.slide("left")
            : soundParam.slide()
          : _paramValue > 15 && 0 !== _unusedParam
            ? soundParam.slide("right")
            : soundParam.slide();
        event = 0;
        unusedParam = 0;
        _paramValue = 0;
      };
      this.slide = function (__paramValue) {
        var moduleRef = _decoder;
        soundParam.removeListener();
        soundParam.$box.addClass("slide");
        "left" === __paramValue
          ? _unusedParam++
          : "right" === __paramValue && _unusedParam--;
        __unusedParam = -_unusedParam * error;
        soundParam.$box.css({
          transform: "translate(" + String(__unusedParam) + "%,0)",
        });
        soundParam.lightup();
      };
      this.clickLeft = function (__paramValue) {
        var moduleRef = _decoder;
        0 !== _unusedParam && soundParam.slide("right");
      };
      this.clickRight = function (__paramValue) {
        var moduleRef = _decoder;
        _unusedParam != exitParam - 1 && soundParam.slide("left");
      };
      this.lightup = function () {
        var moduleRef = _decoder;
        soundParam.$nav.find(".pt").removeClass("active");
        soundParam.$nav.find(".pt").eq(_unusedParam).addClass(value.MQlEM);
        soundParam.$btL.removeClass("disable");
        soundParam.$btR.removeClass("disable");
        0 === _unusedParam && soundParam.$btL.addClass("disable");
        value.jZzzU(_unusedParam, exitParam - 1) &&
          soundParam.$btR.addClass("disable");
      };
      this.desactive = function () {
        var moduleRef = _decoder;
        soundParam.$box &&
          soundParam.$box[0] &&
          (_unusedParam > 0 &&
            ((event =
              unusedParam =
              _unusedParam =
              __unusedParam =
              _paramValue =
                0),
            soundParam.slide()),
          soundParam.$box[0].removeEventListener(
            events.down,
            soundParam.onPress,
          ),
          soundParam.$btL[0].removeEventListener(
            events.down,
            soundParam.clickLeft,
          ),
          soundParam.$btR[0].removeEventListener(
            events.down,
            soundParam.clickRight,
          ),
          soundParam.removeListener());
      };
      this.active = function () {
        var moduleRef = _decoder;
        soundParam.$box &&
          soundParam.$box[0] &&
          (soundParam.$box[0].addEventListener(events.down, soundParam.onPress),
          soundParam.$btL[0].addEventListener(
            events.down,
            soundParam.clickLeft,
          ),
          soundParam.$btR[0].addEventListener(
            events.down,
            soundParam.clickRight,
          ),
          soundParam.lightup());
      };
    }),
    _value.init(),
    _value
  );
}
function initPopups() {
  var strDecode = legacyDecoder,
    value = {
      jwikT: function (_value, paramValue) {
        return _value === paramValue;
      },
      othMs: function (_value, paramValue) {
        return _value(paramValue);
      },
      jethH: ".box-popup#pop-info",
      gcvAO: "click",
      qwvpM: function (_value, paramValue) {
        return _value(paramValue);
      },
      SyPUK: "#pop-merch #shop-apparel .bt",
      rLhta: "#pop-merch #shop-album .bt",
      CHRFd: function (_value, paramValue) {
        return _value(paramValue);
      },
    };
  infoPopup = new InfoPopup(value.jethH);
  (settingsPopup = new InfoPopup(".box-popup#pop-param")).$slide =
    initSlideshow();
  $("#pop-language .box-lang .bt").on(events.down, function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    runOnce(function () {
      onLangBtnClick(_value);
    });
  });
  $("#pop-follow .bt.color-facebook").on(value.gcvAO, function (_value) {
    var moduleRef = strDecode;
    value.jwikT("rBflK", "rBflK")
      ? (_value.preventDefault(), openSocialLink("facebook"))
      : (ab.pause(), ag.pauseAll(), ah && aj.pause());
  });
  $("#pop-follow .bt.color-twitter").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("twitter");
  });
  $("#pop-follow .bt.color-instagram").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("instagram");
  });
  $("#pop-follow .bt.color-youtube").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("youtube");
  });
  $("#pop-follow .bt.color-spotify").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("spotify");
  });
  $("#pop-follow .bt.color-tumblr").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("tumblr");
  });
  $("#pop-follow .bt.color-tiktok").on("click", function (_value) {
    var moduleRef = strDecode;
    "qQhep" !== "qQhep"
      ? ab.plugins &&
        ag.plugins.insomnia &&
        !ah &&
        aj.plugins.insomnia.keepAwake(
          function () {},
          function () {},
        )
      : (_value.preventDefault(), openSocialLink("tiktok"));
  });
  $("#pop-follow .bt.color-modio").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("modio");
  });
  $("#pop-merch #shop-apparel svg").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("shop");
  });
  $(value.SyPUK).on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("shop");
  });
  $("#pop-merch #shop-album svg").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("merch");
  });
  $(value.rLhta).on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("merch");
  });
  $("#pop-follow #bt-feedback").on("click", function (_value) {
    _value.preventDefault();
    runOnce(buildFeedbackEmail);
  });
  $("#pop-follow #bt-rating").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    var paramValue =
      isIOs || isMacOs ? environment.storeRateURL : environment.storeURL;
    runOnce(function () {
      openExternalUrl(paramValue);
    });
  });
  $("#pop-follow #bt-privacy").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("privacy");
  });
  $("#pop-follow #bt-faq").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("faq");
  });
  $("#pop-follow #bt-modders").on("click", function (_value) {
    var moduleRef = strDecode;
    _value.preventDefault();
    openSocialLink("mod");
  });
  $("#pop-credit .logo").on("click", function (_value) {
    _value.preventDefault();
    openExternalUrl(baseUrl);
  });
}
function promptLockedFeature(value, _value) {
  var paramValue = {
    BXutY: function (__value, soundParam) {
      return __value(soundParam);
    },
    UOdjk: function (__value, soundParam) {
      return __value(soundParam);
    },
  };
  isDefined(value) && value.preventDefault();
  useSelfSound
    ? showGetAppPopup(_value)
    : isBrowser
      ? showGetFullApp(_value)
      : messagePopup.open(
          "To access this feature you have to download the Incredibox app. Let's go? &#128273;",
          "&#128274; Locked",
          [translateText("bt.sure"), translateText("bt.later")],
          [],
          true,
        );
}
function showGetAppPopup(value) {
  var strDecode = legacyDecoder,
    _value = {
      ZlaSG:
        "<div class='bt-store' id='bt-getapp'><div class='bck appstore'></div></div>",
      psQbR: function (event, unusedParam) {
        return event(unusedParam);
      },
      cWCWj: "txt.catchyFeatures",
    },
    paramValue = true === value ? "action-back" : "action",
    __value =
      "<div class='bt with-icn' id='bt-getapp'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Get the app</div></div><div class='hitzone'></div></div>",
    soundParam = "store";
  __value = isIOs ? _value.ZlaSG : __value;
  soundParam = isIOs ? "appstore" : soundParam;
  __value = isAndroid
    ? "<div class='bt-store' id='bt-getapp'><div class='bck playstore'></div></div>"
    : __value;
  soundParam = isAndroid ? "playstore" : soundParam;
  popupManager.open({
    name: "get-full-app",
    icntype: paramValue,
    class: "big column",
    content:
      "\n\t\t\t<div class='left'>\n            <div class='img-box'></div>\n         </div>\n         <div class='right'>\n            <div class='title'>" +
      translateText("txt.lockedContent") +
      "</div>\n            <div class='text'>\n            \t" +
      translateText("txt.wantAllFeature") +
      " " +
      translateText("txt.easyDownload") +
      "<br><br>\n            \t" +
      translateText(_value.cWCWj).replace("%{emoji}", "&#129321") +
      "\n            </div>\n            " +
      __value +
      "\n         </div>",
    onBoxOpenEnd: function () {
      var moduleRef = strDecode;
      true === value
        ? popupManager.$icon.on(events.down, showRecordComplete)
        : popupManager.$icon.on(events.down, popupManager.close);
      popupManager.$popup
        .find(".img-box")
        .css({
          "background-image": "url(./img/popup-mobile.jpg)",
        })
        .addClass("fade");
      popupManager.$popup.find("#bt-getapp").on("click", function (event) {
        event.preventDefault();
        openSocialLink(soundParam);
      });
    },
    onBoxCloseStart: function () {
      var moduleRef = strDecode;
      {
        popupManager.$icon.off();
        popupManager.$popup.find("#bt-getapp").off();
      }
    },
  });
}
function showGetFullApp(value) {
  var strDecode = legacyDecoder,
    _value = {
      rKsFS: function (__unusedParam, exitParam) {
        return __unusedParam + exitParam;
      },
      MxrZu: function (__unusedParam, exitParam) {
        return __unusedParam != exitParam;
      },
      zwazy: "<br>",
    },
    paramValue = true === value ? "action-back" : "action",
    __value = "App exclusivity",
    soundParam =
      "This feature is only available in the Incredibox App.<br>Choose your store below and access the full experience!",
    event = "More info",
    unusedParam =
      null != getUrlParam("lang") && "en" != getUrlParam("lang")
        ? getUrlParam("lang") + "/"
        : "",
    _unusedParam = _value.rKsFS(baseUrl + unusedParam, "app");
  isEmbedded &&
    _value.MxrZu(null, window.top.i18n) &&
    ((__value = window.top.i18n.app_exclusivity),
    (soundParam =
      window.top.i18n.feature_only_inapp +
      _value.zwazy +
      window.top.i18n.access_full_xp),
    (event = window.top.i18n.bt_more_info));
  popupManager.open({
    name: "get-full-app-browser",
    icntype: paramValue,
    content:
      "\n\t\t\t<div class='title'>" +
      __value +
      " &#128521;</div>\n\t\t\t<div class='text'>" +
      soundParam +
      '</div>\n\t\t\t<div class=\'box-bt-store\'>\n\t\t\t\t<a href="https://apps.apple.com/app/incredibox/id1093131935" target="_blank" class="bt-store"><div class="bck appstore"></div></a>\n\t\t\t\t<a href="https://play.google.com/store/apps/details?id=com.sofarsogood.incredibox" target="_blank" class="bt-store"><div class="bck playstore"></div></a>\n\t\t\t\t<a href="https://www.amazon.fr/So-Far-Good-Incredibox/dp/B07BKZCDHT/" target="_blank" class="bt-store"><div class="bck amazonstore"></div></a>\n\t\t\t\t<a href="https://store.steampowered.com/app/1545450/Incredibox/" target="_blank" class="bt-store"><div class="bck steam"></div></a>\n\t\t\t\t<a href="https://apps.apple.com/app/id1437906083" target="_blank" class="bt-store"><div class="bck macappstore"></div></a>\n\t\t\t\t<a href="https://www.microsoft.com/fr-fr/p/incredibox/9pdjpp8scs9k?rtc=1&activetab=pivot:overviewtab" target="_blank" class="bt-store"><div class="bck windowsstore"></div></a>\n\t\t\t\t<a href="https://www.incredibox.com/schools" target="_blank" class="bt-store"><div class="bck schools"></div></a>\n\t\t\t</div>\n\t\t\t<div id="bt-more-info" class="bt bt-light with-icn"><div class="bck"><div class="icn"><svg class="svg-box"><use xlink:href="#ic-navr"></use></svg></div><div class="txt">' +
      event +
      '</div></div><div class="hitzone"></div></div>',
    onBoxOpenEnd: function () {
      var decoder = strDecode;
      true === value
        ? popupManager.$icon.on(events.down, showMixSaved)
        : popupManager.$icon.on(events.down, popupManager.close);
      popupManager.$popup
        .find("#bt-more-info")
        .on(events.down, function (__unusedParam) {
          __unusedParam.preventDefault();
          openExternalUrl(_unusedParam, "_self");
        });
    },
    onBoxCloseStart: function () {
      var moduleRef = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find("#bt-more-info").off();
    },
  });
}
function showError(value) {
  var decoder = legacyDecoder,
    _value = {
      MgOhF: "kill",
    },
    paramValue =
      translations && translations.trad
        ? translateText("pop.generalErrorText")
        : "Sorry, the app encountered a technical problem.",
    __value = translations && translations.trad ? translateText("bt.ok") : "Ok",
    soundParam = (value && value.error ? value.error.split("[%]") : []).filter(
      (error) => null != error && "" !== error,
    ),
    event = soundParam.length
      ? "<br><pre class='" +
        (value.showError ? "show" : "") +
        "'>" +
        soundParam.map((error) => "• " + error + "<br>").join("") +
        "</pre>"
      : "",
    unusedParam = value && value.action ? value.action : "",
    _unusedParam = value && value.txt ? value.txt + event : paramValue + event;
  soundParam.length && messagePopup.$pop.addClass("fluid");
  if (_value.MgOhF == unusedParam)
    messagePopup.open(_unusedParam, "&#128533;", [], [], true, true);
  else {
    if ("reload" == unusedParam)
      messagePopup.open(
        _unusedParam,
        "&#128533;",
        ["Reload"],
        [
          () => {
            goToIndex(true);
          },
        ],
        true,
      );
    else {
      var __unusedParam = [],
        exitParam = [];
      if (value && value.buttons)
        value.buttons.forEach(function (error) {
          __unusedParam.push(error.txt);
          exitParam.push(error.func);
        });
      else {
        __unusedParam = [__value];
        exitParam = [];
      }
      messagePopup.open(
        _unusedParam,
        "&#128533;",
        __unusedParam,
        exitParam,
        true,
      );
    }
  }
}
var coverLoaded = false,
  crewImgFailed = false;
function openModCreditPopup() {
  var strDecode = legacyDecoder,
    value = {
      sjYqY: ".info-box",
      imuaD: "https://mod.io/u/",
    },
    _value =
      gameAssets["image/crew.jpg"]?.["dataURL"] ||
      gameAssets["image/crew.png"]?.["dataURL"] ||
      "",
    paramValue = "img/nocrew.png",
    __value = crewImgFailed ? paramValue : _value,
    soundParam = getUrlParam("v"),
    event = modList.find((unusedParam) => unusedParam.version == soundParam);
  popupManager.open({
    name: "popup-modcredit",
    icntype: "action",
    bodyclose: true,
    class: "rollover",
    content:
      "\n      \t<div class='bck-box'>\n      \t\t<div class='img-box'></div>\n      \t\t" +
      (coverLoaded
        ? ""
        : "<div class='icn-box'><svg class='svg-box icn-gray spin'><use xlink:href='#ic-loader'></use></svg></div>") +
      "\n      \t</div>\n         <div class='info-box'>\n      \t\t<div class='title'>" +
      appConfig.name +
      "</div>\n            <div class='text'>\n      \t\t\t<div class='present'>An Incredimod by <span class='crewname'>" +
      appConfig.credit.crewname +
      "<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div></span></div>\n      \t\t\t<div class='date'>" +
      formatDateTime(appConfig.date) +
      "</div>\n      \t\t\t" +
      (event.modio
        ? "<div class='modurl'><span>" +
          event.modio.submitted_by.profile_url.replace(value.imuaD, "") +
          "</span><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div></div>"
        : "") +
      "\n      \t\t\t<br>\n      \t\t\t<hr><br>\n      \t\t\t<span class='modders-info'>\n\t            \t" +
      (appConfig.credit.process
        ? "<b>Process</b>: " + appConfig.credit.process.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (appConfig.credit.music
        ? "<b>Music</b>: " + appConfig.credit.music.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (appConfig.credit.design
        ? "<b>Design</b>: " + appConfig.credit.design.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (appConfig.credit.animation
        ? "<b>Animation</b>: " + appConfig.credit.animation.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (appConfig.credit.bonus
        ? "<b>Bonus</b>: " + appConfig.credit.bonus.join(", ") + "<br>"
        : "") +
      "\n\t            \t" +
      (appConfig.credit.thanks
        ? "<b>Thanks</b>: " + appConfig.credit.thanks + "<br>"
        : "") +
      "\n      \t\t\t</span>\n            </div>\n      \t</div>\n      ",
    onBoxOpenStart: function () {
      var touchSupport = strDecode;
      coverLoaded &&
        popupManager.$popup
          .find(".img-box")
          .css({
            "background-image": "url(" + __value + ")",
          })
          .addClass("directfade");
    },
    onBoxOpenEnd: function () {
      var decode = strDecode,
        unusedParam = {
          uunIe: function (__unusedParam, exitParam) {
            return __unusedParam !== exitParam;
          },
        };
      popupManager.$icon.on(events.down, popupManager.close);
      popupManager.$popup.removeClass("rollover");
      popupManager.$popup.find(".bck-box").on(events.down, function () {
        popupManager.$popup.hasClass("rollover") ||
          popupManager.$popup.addClass("rollover");
      });
      popupManager.$popup.find(value.sjYqY).on(events.down, function () {
        popupManager.$popup.hasClass("rollover") &&
          popupManager.$popup.removeClass("rollover");
      });
      popupManager.$popup.find(".text .crewname").on(events.down, function () {
        !hasVersionParam && (popupManager.close(), openModio());
      });
      popupManager.$popup.find(".text .modurl").on("click", function () {
        hasVersionParam ||
          openExternalUrl(
            "https://mod.io/u/" +
              popupManager.$popup.find(".modurl span").html(),
          );
      });
      if (!coverLoaded) {
        var _unusedParam = new Image();
        _unusedParam.src = __value;
        _unusedParam.onload = function () {
          unusedParam.uunIe("sZNrn", "GIYFl")
            ? ((coverLoaded = true),
              popupManager.$popup.find(".bck-box .icn-box").remove(),
              popupManager.$popup
                .find(".img-box")
                .css({
                  "background-image": "url(" + __value + ")",
                })
                .addClass("fade"))
            : ((paramValue.onDrag = false), __value.removeClass("drag"));
        };
        _unusedParam.onerror = function () {
          crewImgFailed = true;
          __value = paramValue;
          _unusedParam.onload();
        };
      }
    },
    onBoxCloseStart: function () {
      var appEventBindings = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bck-box").off();
      popupManager.$popup.find(value.sjYqY).off();
      popupManager.$popup.find("span.modurl").off();
    },
  });
}
function showStillHereDialog() {
  var decoder = legacyDecoder,
    value = {
      KxaDE: function (_value) {
        return _value();
      },
    };
  messagePopup.open(
    translateText("pop.stillHere"),
    "&#128564;",
    [translateText("bt.sure")],
    [
      function () {
        preloadAndResume();
        messagePopup.close();
      },
    ],
    true,
    false,
    "dialogStillHere",
  );
}
function showInfoPopup() {
  var value = {
    AQGoP: "big",
  };
  infoPopup.open({
    static: true,
    bckclose: true,
    name: "popup-info",
    class: value.AQGoP,
  });
}
function showSettingsPopup() {
  var strDecode = legacyDecoder;
  settingsPopup.open({
    static: true,
    bckclose: true,
    name: "popup-param",
    class: "big",
    onBoxOpenEnd: function () {
      var dragState = strDecode;
      settingsPopup.$slide.active();
    },
    onBoxCloseEnd: function () {
      var dragSeries = strDecode;
      settingsPopup.$slide.desactive();
    },
  });
}
function showSwitchPopup() {
  switchPopup.open({
    static: true,
    bckclose: true,
    name: "popup-switch",
  });
}
function showDragDrop() {
  var strDecode = legacyDecoder,
    value = {
      llBIo: "txt.tuto1",
    },
    _value = translateText(showDragDropText ? "pop.dragDropText" : value.llBIo);
  popupManager.open({
    name: "drag-and-drop",
    class: "mini",
    bodyclose: true,
    content:
      "<div class='title'>" +
      translateText("pop.dragDropTitle") +
      "</div><div class='text'>" +
      _value +
      "</div>",
    onBoxOpenStart: function () {
      var pointeBox = strDecode;
      popupManager.$popup
        .find(".pop")
        .append(
          "<div id='pointe-box' class='bottom'><div id='pointe'></div></div>",
        );
    },
    onBoxCloseEnd: function () {
      var indexPageState = strDecode;
      popupManager.$popup.find("#pointe-box").remove();
      showDragDropText || storage.setItem("popupDragViewed", "viewed");
    },
  });
}
function showTooShortPopup(value) {
  var decoder = legacyDecoder,
    _value = {
      ztyww: ".pop .box-bt .bt:last",
    };
  popupManager.open({
    name: "too-short",
    icntype: "info",
    class: "mini",
    bodyclose: !value,
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("pop.toShortTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      translateText("pop.toShortText")
        .split("%{minimum_time}")
        .join(appConfig.recmintime) +
      "</div>\n\t\t\t" +
      (value
        ? "\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Stop</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt'><div class='bck'><div class='txt'>Continue</div></div><div class='hitzone'></div>\n\t\t\t\t</div>"
        : "") +
      "\n\t\t\t</div>\n\t\t\t",
    onBoxOpenEnd: () => {
      var _decoder = decoder;
      value &&
        (popupManager.$popup
          .find(".pop .box-bt .bt:first")
          .one(events.down, () => {
            var popupClose = _decoder;
            stopRecording(true);
            popupManager.close();
          }),
        popupManager.$popup
          .find(_value.ztyww)
          .one(events.down, popupManager.close));
    },
  });
}
function showBonusPlayingPopup() {
  var value = {
    ChOwI: "pop.bonusPlayingTitle",
  };
  popupManager.open({
    name: "bonus-playing",
    icntype: "info",
    class: "mini",
    bodyclose: true,
    content:
      "\n\t\t\t<div class='title'>" +
      translateText(value.ChOwI) +
      "</div>\n\t\t\t<div class='text'>" +
      translateText("pop.bonusPlayingText") +
      "</div>",
  });
}
function showFindPrevBonusPopup() {
  var value = {
    KRlcL: "mini",
  };
  popupManager.open({
    name: "find-previous-bonus",
    icntype: "info",
    class: value.KRlcL,
    bodyclose: true,
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("pop.bonusFindPreviousTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      translateText("pop.bonusFindPreviousText") +
      "</div>",
  });
}
function showBonusUnlock(value) {
  var strDecode = legacyDecoder,
    _value = {
      wKkST: ".pop",
    };
  if ((!isReplay && !isRandomMode) || value) {
    var paramValue = "v" + appConfig.version + "-popup-bonus-unlock";
    (isNil(storage.getItem(paramValue)) || value) &&
      popupManager.open({
        name: "bonus-unlocked",
        class: "mini",
        bodyclose: true,
        content:
          "\n\t\t\t\t\t<div class='title'>" +
          translateText("pop.bonusUnlockTitle") +
          "</div>\n\t\t\t\t\t<div class='text'>" +
          translateText("pop.bonusUnlockText") +
          "</div>\n\t\t\t\t",
        onBoxOpenStart: function () {
          var touchTarget = strDecode;
          "OOwru" === "ZfRef"
            ? ((ab = "Google Chrome for IOS"), (ag = ah.substring(aj + 6)))
            : (popupManager.$popup
                .find(_value.wKkST)
                .append(
                  "<div id='pointe-box' class='top'><div id='pointe'></div></div>",
                ),
              positionPointer(1));
        },
        onBoxCloseEnd: function () {
          var sharePayload = strDecode;
          storage.setItem(paramValue, "ok");
          popupManager.$popup.find("#pointe-box").remove();
        },
      });
  }
}
function showBonusNext(value) {
  var strDecode = legacyDecoder;
  if ((!isReplay && !isRandomMode) || value) {
    var _value = "v" + appConfig.version + "-popup-bonus-next";
    (isNil(storage.getItem(_value)) || value) &&
      (toolMenuOpen && closeToolMenu(),
      popupManager.open({
        name: "find-next-bonus",
        class: "mini",
        bodyclose: true,
        content:
          "\n\t\t\t\t\t<div class='title'>" +
          translateText("pop.bonusFindNextTitle") +
          "</div>\n\t\t\t\t\t<div class='text'>" +
          translateText("pop.bonusFindNextText") +
          "</div>\n\t\t\t\t",
        onBoxOpenStart: function () {
          var popupContent = strDecode;
          popupManager.$popup
            .find(".pop")
            .append("<div id='pointe-box'><div id='pointe'></div></div>");
        },
        onBoxCloseEnd: function () {
          var shareEmailData = strDecode;
          storage.setItem(_value, "ok");
          popupManager.$popup.find("#pointe-box").remove();
        },
      }));
  }
}
function positionPointer(value) {
  var _value = {
      wjhnC: function (event, unusedParam) {
        return event / unusedParam;
      },
      cBYKn: "pointe",
    },
    paramValue = document
      .querySelector("#pop-popup .pop")
      .getBoundingClientRect(),
    __value = document
      .querySelector("#bt-bonus-" + value)
      .getBoundingClientRect(),
    soundParam =
      __value.left - paramValue.left + _value.wjhnC(__value.width, 2);
  soundParam =
    (soundParam = soundParam < 30 ? 30 : soundParam) > paramValue.width - 30
      ? paramValue.width - 30
      : soundParam;
  document.getElementById(_value.cBYKn).style.left = soundParam + "px";
}
function showModlistPreview() {
  var strDecode = legacyDecoder,
    value = {
      GljsJ: "DmfRj",
      mZuyJ: "txt.modlistInfo1",
    };
  popupManager.open({
    name: "popup-modlist-prez",
    icntype: "success",
    bodyclose: false,
    content:
      "\n\t\t\t<div class='text'>" +
      translateText(value.mZuyJ) +
      "</div>\n\t\t\t<div class='box-bt'>\n\t\t\t\t<div class='bt bt-light'><div class='bck'><div class='txt'>" +
      translateText("bt.gotit") +
      "</div></div><div class='hitzone'></div></div>\n\t\t\t</div>\n\t\t\t",
    onBoxOpenStart: () => {
      var strDecodeAlias = strDecode,
        _value = {
          peCTr: function (paramValue) {
            return paramValue();
          },
        };
      "aqZpc" === "cEiMz"
        ? (ag(), ah(aj, ak), aq())
        : (popupManager.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-mod-down"),
          popupManager.$popup
            .find(".box-bt .bt")
            .one(events.down, popupManager.close));
    },
    onBoxCloseEnd: () => {
      var strDecodeAlias = strDecode;
      "DmfRj" === value.GljsJ
        ? (popupManager.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-info"),
          popupManager.$popup.find(".box-bt .bt").off())
        : (a9.init(), (ab = true), ag.xmlOpen());
    },
  });
}
function showMixlistPreview() {
  var strDecode = legacyDecoder,
    value = {
      zawza: "popup-mixlist-prez",
    };
  popupManager.open({
    name: value.zawza,
    class: "info",
    icntype: "success",
    bodyclose: false,
    content:
      "\n\t\t\t<div class='text'>" +
      translateText("txt.latestMixInfo").replace(" 50", " ").split("<br>")[0] +
      "</div>\n\t\t\t<div class='box-bt'>\n\t\t\t\t<div class='bt bt-light'><div class='bck'><div class='txt'>" +
      translateText("bt.gotit") +
      "</div></div><div class='hitzone'></div></div>\n\t\t\t</div>\n\t\t\t",
    onBoxOpenStart: () => {
      var popupUpdate = strDecode;
      "RkbqR" === "RkbqR"
        ? (popupManager.$popup
            .find(".box .pop .icon .bck .svg-box use")
            .attr("xlink:href", "#ic-mixlist"),
          popupManager.$popup
            .find(".box-bt .bt")
            .one(events.down, popupManager.close))
        : ((this.xlink = this.$svg.attr("xlink:href")),
          this.$svg.attr("xlink:href", "#ic-loader"));
    },
    onBoxCloseEnd: () => {
      var converterItem = strDecode;
      popupManager.$popup
        .find(".box .pop .icon .bck .svg-box use")
        .attr("xlink:href", "#ic-mixlist");
      popupManager.$popup.find(".box-bt .bt").off();
    },
  });
}
function showRecordComplete() {
  var strDecode = legacyDecoder,
    value = {
      vNbQz: function (paramValue, __value) {
        return paramValue(__value);
      },
      ckZCD: "record-complete",
    };
  lastActionTime = getTimestamp();
  var _value =
    "\n\t\t<div class='bt bt-haut retry'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='txt'>" +
    translateText("bt.retry") +
    "</div><div class='hitzone'></div></div>\n\t\t<div class='bt bt-haut replay'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div><div class='txt'>" +
    translateText("bt.replay") +
    "</div><div class='hitzone'></div></div>";
  hasVersionParam ||
    (_value +=
      "<div class='bt bt-haut save'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-edit'></use></svg></div><div class='txt'>" +
      translateText("bt.save") +
      "</div><div class='hitzone'></div></div>");
  popupManager.open({
    name: value.ckZCD,
    icntype: "action",
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("pop.recOkTitle") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t" +
      _value +
      "\n\t\t\t\t</div>\t\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var decodeFn = strDecode,
        paramValue = {
          AhVFM: "%{modname}",
          EbOKg: "%{modcrew}",
          XZGeI: function (__value, _soundParam) {
            return __value(_soundParam);
          },
          sLnmW: function (__value, _soundParam) {
            return __value(_soundParam);
          },
        };
      {
        popupManager.$icon.on(events.down, popupManager.close);
        popupManager.$popup
          .find(".bt.replay")
          .on(events.down, function (_soundParam) {
            _soundParam.preventDefault();
            runOnce(handleReplayAction);
          });
        popupManager.$popup
          .find(".bt.share")
          .on(events.down, function (_soundParam) {
            _soundParam.preventDefault();
            runOnce(function () {
              showGetAppPopup(true);
            });
          });
        popupManager.$popup
          .find(".bt.download")
          .on(events.down, function (_soundParam) {
            var decoder = decodeFn;
            _soundParam.preventDefault();
            runOnce(function () {
              "tvWHk" !== "tvWHk"
                ? paramValue("mix", "delete_db_error", a9.id)
                : showGetAppPopup(true);
            });
          });
        popupManager.$popup
          .find(".bt.retry")
          .on(events.down, function (_soundParam) {
            _soundParam.preventDefault();
            runOnce(autoStartRecording);
          });
        popupManager.$popup
          .find(".bt.save")
          .on(events.down, function (_soundParam) {
            _soundParam.preventDefault();
            runOnce(openSaveForm);
          });
        hideLock();
      }
    },
    onBoxCloseStart: function () {
      var statsTarget = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
    },
    onBoxCloseEnd: function () {
      var resetEvents = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
    },
  });
}
var lastActionTime = 0;
function cooldownPassed() {
  var value = {
    dLWss: function (_value, paramValue) {
      return _value - paramValue;
    },
  };
  return value.dLWss(getTimestamp(), lastActionTime) > 600;
}
function autoStartRecording() {
  var decoder = legacyDecoder,
    value = {
      IPHdj: "oJvzN",
    };
  cooldownPassed() &&
    (popupManager.close(),
    invokeCallback("next", "retry-mix", function () {
      "oJvzN" !== value.IPHdj
        ? a8(a9.target).removeClass("animateFadeIn animateFadeOut")
        : TweenMax.delayedCall(0.2, startRecording);
    }));
}
function handleReplayAction() {
  var value = {
    ackdH: "replay",
  };
  cooldownPassed() &&
    (popupManager.close(),
    enterReplay(),
    initPlayer(),
    emitEvent("mix", value.ackdH));
}
function openSaveForm() {
  showSaveForm();
}
function showSaveForm() {
  var strDecode = legacyDecoder,
    value = {
      Slnio: function (_value, paramValue) {
        return _value(paramValue);
      },
      TkURW: "active",
      fNFqO: "#ic-lock",
      eazVl: "xlink:href",
      UYTrP: ".formline:not(.ic-private)",
      FZUjg: "form",
      FjDPe: "save-form",
    };
  popupManager.open({
    name: value.FjDPe,
    icntype: "action-back",
    content: function () {
      var labelText = strDecode,
        _value =
          "\n\t\t\t<div class='title'>" +
          translateText("pop.formTitle") +
          "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<form action='javascript:void(0)' method='post' target='_self' autocomplete='off'>\n\t\t\t\t\t<div class='formzone'>\n\t\t\t\t\t\t<div class='formline ic-name'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div><input type='text' id='input-name' placeholder='" +
          translateText("txt.inputName") +
          "' value='" +
          user.djname +
          "' maxlength='26' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t\t<div class='formline ic-title'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-note'></use></svg></div><input type='text' id='input-title' placeholder='" +
          translateText("txt.inputTitle") +
          "' value='' maxlength='26' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t\t<div class='formline ic-dedi'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div><input type='text' id='input-dedi' placeholder='" +
          translateText("txt.dedicatedTo").split("%{name}").join("...") +
          "' value='' maxlength='26' autocorrect='off' spellcheck='false'/></div>";
      return (
        isBrowser ||
          (_value +=
            "<div class='formline ic-private'>\n\t\t\t\t\t\t\t<div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div>\n\t\t\t\t\t\t\t<div class='bt-onofftext active'>\n\t\t\t\t\t\t\t\t<div class='slider'></div>\n\t\t\t\t\t\t\t\t<div class='txtbox'>\n\t\t\t\t\t\t\t\t\t<div class='label'>" +
            translateText("bt.private") +
            "</div>\n\t\t\t\t\t\t\t\t\t<div class='label'>" +
            translateText("bt.public") +
            "</div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>"),
        (_value +=
          "</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>"),
        isBrowser &&
          (_value +=
            "<div style='margin-top: 25px; color:#777; font-size:14px; line-height:20px;'>" +
            translateText("pop.dontUseName") +
            " &#128521;</div>"),
        _value
      );
    },
    onBoxOpenEnd: function () {
      var decodeFn = strDecode;
      popupManager.$icon.on(events.down, showRecordComplete);
      popupManager.$popup.find("form").on("submit", function (__value) {
        __value.preventDefault();
        runOnce(submitSaveForm);
      });
      popupManager.$popup.find(".bt.valid").on(events.down, function (__value) {
        __value.preventDefault();
        runOnce(submitSaveForm);
      });
      window.cordova &&
        !isIOSOnMac &&
        (popupManager.$popup
          .find(value.UYTrP)
          .on(events.down, function (__value) {
            popupManager.$popup.find(".formline").off(events.down);
            spinnerLoader.add($(this).find(".icn-box"));
          }),
        popupManager.$popup.find(".formline input").on("focus", function () {
          popupManager.$popup.find(".formline input").off("focus");
          spinnerLoader.reset();
        }));
      if (!isBrowser && !isSafeMode()) {
        var _value = popupManager.$popup.find(
            ".formline.ic-private .bt-onofftext",
          ),
          paramValue = popupManager.$popup.find(".formline.ic-private svg use");
        _value.on(events.down, function (__value) {
          __value.preventDefault();
          _value.hasClass(value.TkURW)
            ? (_value.removeClass("active"),
              paramValue.attr("xlink:href", value.fNFqO))
            : (_value.addClass("active"),
              paramValue.attr(value.eazVl, "#ic-eye"));
        });
      }
    },
    onBoxCloseStart: function () {
      var bindDownload = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
      popupManager.$popup.find(".bt-onofftext").off();
      popupManager.$popup.find(value.FZUjg).off();
      popupManager.$popup.find(".formline").off();
      popupManager.$popup.find(".formline input").off();
      popupManager.$popup.find("input").off();
      window.cordova && hideKeyboard();
    },
  });
}
var keyboardBackdrop,
  translations,
  defaultLang,
  langCode,
  isSaving = false;
function submitSaveForm() {
  performSaveForm();
}
function performSaveForm() {
  var strDecode = legacyDecoder,
    value = {
      sETNA: function (_____value, arg) {
        return _____value(arg);
      },
      fRBRA: function (_____value) {
        return _____value();
      },
      RfYNE: function (_____value, arg) {
        return _____value(arg);
      },
      qssQR: "bt.ok",
    };
  if (
    popupManager.$popup.find(".formzone .formline input").hasClass("focused")
  );
  else {
    if (!isSaving) {
      isSaving = true;
      showLock();
      var _value =
          isBrowser ||
          isSafeMode() ||
          !popupManager.$popup
            .find(".formzone .bt-onofftext")
            .hasClass("active"),
        paramValue = popupManager.$popup.find(".formzone #input-name"),
        __value = popupManager.$popup.find(".formzone #input-title"),
        soundParam = popupManager.$popup.find(".formzone #input-dedi"),
        event = paramValue.val().substr(0, 26),
        unusedParam = __value.val().substr(0, 26),
        _unusedParam = soundParam.val().substr(0, 26);
      event = sanitizeName(event);
      unusedParam = sanitizeName(unusedParam);
      _unusedParam = sanitizeName(_unusedParam);
      var __unusedParam = {},
        exitParam = regexMap.classic,
        error = event.replace(/ /g, ""),
        _paramValue = unusedParam.replace(/ /g, ""),
        ___value = _unusedParam.replace(/ /g, "");
      if (exitParam.test(error) || "" === error || error.length < 2)
        flagInputInvalid(paramValue);
      else {
        if (
          exitParam.test(_paramValue) ||
          "" === _paramValue ||
          _paramValue.length < 2
        )
          flagInputInvalid(__value);
        else {
          if (
            exitParam.test(___value) ||
            (___value.length > 0 && ___value.length < 2)
          )
            flagInputInvalid(soundParam);
          else {
            popupManager.$popup.find(".formzone input").blur();
            __unusedParam.id = randomString();
            __unusedParam.mymix = true;
            __unusedParam.online = false;
            __unusedParam.name = capitalizeFirst(event);
            __unusedParam.title = capitalizeFirst(unusedParam);
            __unusedParam.apptitle = appConfig.name;
            __unusedParam.dedi = capitalizeFirst(_unusedParam);
            __unusedParam.version = appConfig.version;
            __unusedParam.datedb = getDateTimeString();
            __unusedParam.private = _value ? 1 : 0;
            __unusedParam.nbview = 0;
            __unusedParam.nblike = 0;
            __unusedParam.xml = cleanText(soundEngine.getXML());
            if (useInlineAssets) {
              var __paramValue = getWorkshopMods().find(
                (_____value) => _____value.version == appConfig.version,
              );
              __unusedParam.ismod = true;
              __unusedParam.name_id = __paramValue?.["modio"]?.["name_id"];
            }
            var validBtnEl = popupManager.$popup.find(".bt.valid");
            spinnerLoader.add(validBtnEl);
            soundEngine.setData(__unusedParam);
            database.saveMix(__unusedParam);
            currentMix = __unusedParam;
            saveUserProfile({
              djname: capitalizeFirst(event),
            });
            delete savedDates.mymix;
            if (isOnline && !isSafeMode()) {
              invokeCallback("next", "save-mix");
              isBrowser
                ? saveMixOnline(__unusedParam, ____value, function () {
                    var audioLoader = strDecode;
                    messagePopup.open(
                      translateText("pop.noCoServerText"),
                      translateText("pop.noCoServerTitle"),
                      [translateText("bt.ok")],
                    );
                    spinnerLoader.reset();
                    isSaving = false;
                    hideLock();
                  })
                : saveMixOnline(__unusedParam, ____value);
            } else {
              if (isBrowser)
                "NcekA" === "JCrdX"
                  ? event == unusedParam.currentTime
                    ? _unusedParam(
                        new __unusedParam("audioCtx.currentTime is stuck"),
                      )
                    : exitParam()
                  : (spinnerLoader.reset(),
                    (isSaving = false),
                    hideLock(),
                    messagePopup.open(
                      translateText("pop.noNetworkText"),
                      translateText("pop.noNetworkTitle"),
                      [translateText(value.qssQR)],
                      [],
                    ));
              else ____value();
            }
          }
        }
      }
    }
  }
  function ____value() {
    var decoder = strDecode;
    TweenMax.delayedCall(1, function () {
      spinnerLoader.reset();
      showMixSaved();
    });
  }
}
function flagInputInvalid(value) {
  var decoder = legacyDecoder,
    _value = {
      rzcoD: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  value.addClass("invalid").one(animEndEvt, function (paramValue) {
    $(paramValue.target).removeClass("invalid");
  });
  isSaving = false;
  hideLock();
}
function handleKeyboardShow(value) {
  var _value = {
    hcKsR: "nGRJk",
  };
  if (
    window.cordova &&
    isAndroid &&
    popupManager.isOpen() &&
    "save-form" == popupManager.$popup.attr("data-name")
  ) {
    if (_value.hcKsR === "YTJxy") {
      ag();
      ah();
      aj();
      ak && aq();
    } else {
      var paramValue = value.keyboardHeight || 0.7 * document.body.clientHeight;
      (keyboardBackdrop = new formKeyboardHelper()).init(paramValue);
    }
  }
}
function handleKeyboardHide() {
  window.cordova &&
    isAndroid &&
    popupManager.isOpen() &&
    "save-form" == popupManager.$popup.attr("data-name") &&
    keyboardBackdrop &&
    (keyboardBackdrop.kill(), (keyboardBackdrop = null));
}
function formKeyboardHelper() {
  var strDecode = legacyDecoder,
    value = {
      xohmg: ".bac",
      BciMu: function (unusedParam, _unusedParam) {
        return unusedParam - _unusedParam;
      },
    },
    _value,
    paramValue,
    __value;
  this.init = function (unusedParam) {
    var decoder = strDecode;
    _value = unusedParam;
    paramValue = (document.body.clientHeight - _value) / 2;
    (__value = document.querySelectorAll(
      "#pop-popup[data-name=save-form] input[type=text]",
    )).forEach(function (_unusedParam) {
      _unusedParam.addEventListener("focus", soundParam);
      document.activeElement == _unusedParam && event(_unusedParam);
    });
    popupManager.$popup.addClass("VKBopen");
    popupManager.$popup.find(value.xohmg).css({
      height: "calc(100% + " + _value + "px)",
    });
    window.cordova;
  };
  this.kill = function () {
    var decoder = strDecode;
    __value.forEach(function (unusedParam) {
      unusedParam.removeEventListener("focus", soundParam);
    });
    TweenMax.to(popupManager.$popup, 0, {
      scrollTo: {
        y: 0,
      },
      overwrite: true,
    });
    popupManager.$popup.removeClass("VKBopen");
    popupManager.$popup.find(".bac").css({
      height: "100%",
    });
    window.cordova;
  };
  function soundParam(unusedParam) {
    var dispatchState = strDecode;
    event(unusedParam.target);
  }
  function event(unusedParam) {
    var parseState = strDecode,
      _unusedParam = unusedParam.getBoundingClientRect(),
      __unusedParam = _unusedParam.top,
      exitParam = _unusedParam.height,
      error = Math.round(
        value.BciMu(paramValue, __unusedParam + exitParam / 2),
      );
    TweenMax.to(popupManager.$popup, 0.3, {
      scrollTo: {
        y: "-=" + error,
      },
      ease: Quad.easeInOut,
      overwrite: true,
    });
  }
}
function showConvertMix() {
  var strDecode = legacyDecoder,
    value = {
      kkGEl: function (__value, soundParam) {
        return __value(soundParam);
      },
      KqiNG: function (__value, soundParam) {
        return __value(soundParam);
      },
    },
    _value = "action",
    paramValue = isAfs && hasMix ? selectedMix : currentMix;
  mixListPanel.hasClass("show") || isAfs || (_value = "action-back");
  popupManager.open({
    name: "convert-mix",
    icntype: _value,
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("pop.convertMixTitle") +
      "</div>\n\t\t\t<div class='text'>" +
      translateText("pop.convertMixText") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div id='convert-loader-box' class='progress-box'><div class='progress-bar'></div></div>\n\t\t\t\t<a class='bt with-icn color download' id='bt-save-file'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>" +
      translateText("bt.saveFile") +
      "</div></div><div class='hitzone'></div></a>\n\t\t\t\t<div class='spinner-box spin'><svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg></div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var decoder = strDecode;
      popupManager.$icon.on(events.down, function () {
        "action" == _value ? popupManager.close() : showMixSaved();
      });
      isDefined(paramValue) && supportsWorker()
        ? _stubFalse(paramValue, popupManager.$popup)
        : showError({
            error: "converter mix",
          });
    },
    onBoxCloseStart: function () {
      var bindIcon = strDecode;
      popupManager.$icon.off();
      stubFalse();
    },
  });
}
function showDownloadMod(value) {
  var decoder = legacyDecoder;
  popupManager.open({
    name: "download-mod",
    icntype: "action",
    content:
      "\n\t\t\t<div class='title'>" +
      (value ? "Mod update" : "Mod install") +
      "</div>\n\t\t\t<div class='text'>Downloading ZIP</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='modicon'></div>\n\t\t\t\t<div class='progress-box show'><div class='progress-bar'></div></div>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt with-icn color uninstallmod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg><div class='txt'>Remove</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color goplaymod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg><div class='txt'>Play</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt with-icn color gomodlist'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg><div class='txt'>Imported</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var _decoder = decoder;
      "YZuQw" !== "UuTus"
        ? popupManager.$icon.on(events.down, () => {
            var hidePopup = _decoder;
            popupManager.close();
            resetPendingState();
          })
        : ab && (ak.clear(), aq.context.putImageData(av, 0, 0));
    },
    onBoxCloseStart: function () {
      popupManager.$icon.off();
      resetPendingState();
    },
  });
}
function updateDownloadProgress(value, _value) {
  popupManager &&
    popupManager.isOpen() &&
    "download-mod" === popupManager.getName() &&
    (popupManager.$container.find(".text").html(value),
    popupManager.$container.find(".progress-bar").css({
      width: _value + "%",
    }));
}
function handleModDownloadSuccess(value, _value) {
  var strDecode = legacyDecoder,
    paramValue = {
      hcKcf: "modbox",
      bbCMg: function (_unusedParam, __unusedParam) {
        return _unusedParam(__unusedParam);
      },
      OHanB: "opacity",
      AHZHL: "visibility",
      dvcAS: ".content .bt.gomodlist",
    };
  if (
    popupManager &&
    popupManager.isOpen() &&
    "download-mod" === popupManager.getName()
  ) {
    var __value = value,
      soundParam = __value?.["icon"] || "",
      event = __value?.["name"] || "Default name";
    popupManager.$container.find(".title").html(event);
    popupManager.$container
      .find(".text")
      .html(
        (_value ? "Successfully updated" : "Successfully installed") +
          "&nbsp;🥳",
      );
    popupManager.$container
      .find(".content .modicon")
      .css({
        "background-image": "url(" + soundParam + ")",
      })
      .addClass("show");
    popupManager.$container.find(".content .progress-box").hide();
    settingsPopup.isOpen() &&
      (popupManager.$container.find(".content .bt.goplaymod").hide(),
      popupManager.$container
        .find(".content .bt.gomodlist")
        .addClass("enabled")
        .on(events.down, () => {
          var playBranch = strDecode;
          settingsPopup.close();
          popupManager.close();
          modListPopup.isOpen()
            ? showTabPage(paramValue.hcKcf)
            : openModbox("modbox");
        }),
      popupManager.$container
        .find(".content .bt.uninstallmod")
        .addClass("enabled")
        .on(events.down, async () => {
          var initAfter = strDecode,
            _unusedParam = {
              KMFvO: ".pagebox#box-modio .tab-filter #bt-filter-all",
            };
          try {
            showLock();
            spinnerLoader.add($(this));
            await removeMod(__value.version);
            modListPopup && modListPopup.isOpen() && renderModioList();
            spinnerLoader.reset();
            popupManager.close();
            hideLock();
          } catch (__unusedParam) {
            "KsqGc" !== "KsqGc"
              ? (event
                  .find(".pagebox#box-modio .tab-filter #bt-filter-best")
                  .show(),
                _unusedParam.find(_unusedParam.KMFvO).show(),
                __unusedParam
                  .find(".pagebox#box-modio .tab-filter #bt-filter-count")
                  .show(),
                ak
                  .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
                  .show(),
                aq
                  .find(".pagebox#box-modio .tab-filter .bt-back-to-list")
                  .hide())
              : (popupManager.close(),
                showError({
                  error:
                    __unusedParam.explainError ||
                    __unusedParam.message ||
                    __unusedParam,
                }));
          }
        }));
    if (modListPopup.isOpen()) {
      {
        popupManager.$container.find(".content .bt.uninstallmod").hide();
        popupManager.$container.find(paramValue.dvcAS).hide();
        popupManager.$container
          .find(".content .bt.goplaymod")
          .addClass("enabled")
          .on(events.down, () => {
            var decoder = strDecode,
              _unusedParam = {
                toRDj: function (___unusedParam, ____unusedParam) {
                  return ___unusedParam - ____unusedParam;
                },
                AsAiA: " svg",
              };
            {
              showLock();
              fadeAllEl.removeClass("white");
              addClassAnimated(fadeAllEl, "fadeIn", paramValue.OHanB, () => {
                navigateTo("app." + routeName + "?v=" + __value.version);
              });
            }
          });
      }
    }
  }
}
function showMixSaved() {
  var strDecode = legacyDecoder;
  isSaving = false;
  popupManager.open({
    name: "mix-saved",
    icntype: "action",
    content: function () {
      var animClass = strDecode,
        value = isBrowser
          ? translateText("pop.shareMixSaved")
          : translateText("pop.shareMixSavedPlaylist") +
            "<br>" +
            translateText("pop.shareShareTop50");
      value =
        1 == currentMix.private || useInlineAssets
          ? value.split("<br>")[0]
          : value;
      var _value = "";
      return (
        isAfs ||
          useInlineAssets ||
          (_value +=
            "<div class='bt bt-haut link'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>" +
            translateText("bt.link") +
            "</div><div class='hitzone'></div></div>"),
        isAfs ||
          useInlineAssets ||
          useSelfSound ||
          (_value +=
            "<div class='bt bt-haut share color-blue'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-share'></use></svg></div><div class='txt'>" +
            translateText("bt.share") +
            "</div><div class='hitzone'></div></div>"),
        supportsWorker() &&
          (_value +=
            "<div class='bt bt-haut download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='txt'>MP3</div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"),
        hasVersionParam ||
          (_value +=
            "<div class='bt bt-haut mixlist color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mixlist'></use></svg></div><div class='txt'>" +
            translateText("bt.myMix") +
            "</div><div class='hitzone'></div></div>"),
        "\n\t\t\t\t<div class='title'>" +
          translateText("pop.shareTitle") +
          "</div>\n\t\t\t\t<div class='text'>" +
          value +
          "</div>\n\t\t\t\t<div class='content'><div class='box-bt'>" +
          _value +
          "</div></div>"
      );
    },
    onBoxOpenEnd: function () {
      var decoder = strDecode;
      popupManager.$icon.on(events.down, popupManager.close);
      popupManager.$popup.find(".bt.link").length &&
        popupManager.$popup.find(".bt.link").on(events.down, function (value) {
          var _value = $(this);
          runOnce(function () {
            shareClipboardMix(_value);
          });
        });
      popupManager.$popup.find(".bt.mixlist").length &&
        (isBrowser && isAfs
          ? popupManager.$popup
              .find(".bt.mixlist")
              .on(events.down, function (value) {
                dispatchAppEvent("clickBtMixlist");
              })
          : popupManager.$popup
              .find(".bt.mixlist")
              .on(events.down, function (value) {
                runOnce(openMixlistHome);
              }));
      popupManager.$popup.find(".bt.download").length &&
        (isBrowser && !isAfs
          ? popupManager.$popup
              .find(".bt.download")
              .on(events.down, function (value) {
                promptLockedFeature(value, true);
              })
          : isBrowser && isAfs
            ? popupManager.$popup
                .find(".bt.download")
                .on(events.down, function () {
                  dispatchAppEvent("exportMP3");
                })
            : popupManager.$popup
                .find(".bt.download")
                .on(events.down, function () {
                  runOnce(showConvertMix);
                }));
      popupManager.$popup.find(".bt.share").on(events.down, function (value) {
        var _value = $(this);
        runOnce(function () {
          shareGlobalMix(_value);
        });
      });
      hideLock();
    },
    onBoxCloseStart: function () {
      var bindHud = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
    },
    onCloseComplete: function () {
      currentMix = {};
    },
  });
}
function showGlobalShare() {
  var strDecode = legacyDecoder,
    value = {
      REZeS: function (__value, soundParam, event) {
        return __value(soundParam, event);
      },
      MKWdt: function (__value, soundParam) {
        return __value == soundParam;
      },
    },
    _value = currentMod ? "mod" : "mix",
    paramValue =
      (mixListPanel && mixListPanel.isOpen()) || "mod" == _value
        ? "action"
        : "action-back";
  popupManager.open({
    name: "global-share",
    icntype: paramValue,
    class: hasMix ? "mini" : "",
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("bt.share") +
      "</div>\n\t\t\t<div class='content'>\n\t\t\t\t<div class='box-bt'>\n\t\t\t\t\t<div class='bt bt-haut mail'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mail'></use></svg></div><div class='txt'>Mail</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-facebook'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-facebook'></use></svg></div><div class='txt'>Facebook</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut color-twitter color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-twitter'></use></svg></div><div class='txt'>Twitter</div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-haut link color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='txt'>" +
      translateText("bt.link") +
      "</div><div class='hitzone'></div></div>\n\t\t\t\t</div>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var decodeFn = strDecode,
        __value = {
          DUDfB: function (soundParam, event, unusedParam) {
            return soundParam(event, unusedParam);
          },
          WCpLo: function (soundParam, event) {
            return soundParam(event);
          },
          wjYYv: "clipboard",
        };
      popupManager.$popup.find(".bt.mail").on("click", function (soundParam) {
        var decoder = decodeFn;
        soundParam.preventDefault();
        runOnce(function () {
          __value.DUDfB(shareViaChannel, _value, "mail");
        });
      });
      popupManager.$popup
        .find(".bt.color-facebook")
        .on("click", function (soundParam) {
          var decoder = decodeFn;
          soundParam.preventDefault();
          runOnce(function () {
            shareViaChannel(_value, "facebook");
          });
        });
      popupManager.$popup
        .find(".bt.color-twitter")
        .on("click", function (soundParam) {
          var decoder = decodeFn;
          soundParam.preventDefault();
          runOnce(function () {
            "mMySs" === "mMySs"
              ? shareViaChannel(_value, "twitter")
              : (paramValue.addClass("animate"), __value());
          });
        });
      popupManager.$popup.find(".bt.link").on("click", function (soundParam) {
        var decoder = decodeFn;
        "BEUob" === "FGWfX"
          ? ((paramValue.onended = __value), 0)
          : (soundParam.preventDefault(),
            runOnce(function () {
              shareViaChannel(_value, __value.wjYYv);
            }));
      });
      value.MKWdt("action", paramValue)
        ? popupManager.$icon.on(events.down, function () {
            popupManager.close();
            currentMod = null;
          })
        : popupManager.$icon.on(events.down, showMixSaved);
      hideLock();
    },
    onBoxCloseStart: function () {
      var toggleHud = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
    },
    onBoxCloseEnd: function () {
      var showFeatured = strDecode;
      spinnerLoader.reset();
    },
  });
}
function openEmailForm() {
  var strDecode = legacyDecoder;
  popupManager.open({
    name: "email-form",
    icntype: "action-back",
    class: hasMix ? "mini" : "",
    content:
      "\n\t\t\t<div class='title'>" +
      translateText("pop.formEmailTitle") +
      '</div>\n\t\t\t<div class=\'content\'>\n\t\t\t\t<form action=\'javascript:void(0)\' method=\'post\' target=\'_self\' autocomplete=\'off\'>\n\t\t\t\t\t<div class=\'formzone\'>\n\t\t\t\t \t\t<div class="formline ic-name"><div class="icn-box"><svg class="svg-box"><use xlink:href="#ic-user"></use></svg></div><input type="text" id="input-name" placeholder="' +
      translateText("txt.inputEmailSender") +
      '" value="' +
      (isDefined(user.djname) ? user.djname : "") +
      "\" maxlength=\"26\" autocorrect=\"off\" spellcheck=\"false\"/></div>\n\t\t\t\t\t\t<div class='formline ic-email'><div class='icn-box'><svg class='svg-box'><use xlink:href='#ic-at'></use></svg></div><input type='email' id='input-email' placeholder='" +
      translateText("txt.inputEmailRecipient") +
      "' value='' maxlength='254' autocorrect='off' spellcheck='false'/></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class='btzone'>\n\t\t\t\t\t\t<div class='bt bt-round bt-big valid'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div><div class='hitzone'></div></div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<input type='submit' style='visibility:hidden;position:absolute'/><div class='clear'></div>\n\t\t\t\t</form>\n\t\t\t</div>",
    onBoxOpenEnd: function () {
      var decoder = strDecode;
      popupManager.$icon.on(events.down, showGlobalShare);
      popupManager.$popup.find("form").on("submit", function (value) {
        value.preventDefault();
        runOnce(sendEmail);
      });
      popupManager.$popup.find(".bt.valid").on(events.down, function (value) {
        value.preventDefault();
        runOnce(sendEmail);
      });
    },
    onBoxCloseStart: function () {
      var bindBadges = strDecode;
      popupManager.$icon.off();
      popupManager.$popup.find("form").off();
      popupManager.$popup.find(".bt.valid").off();
      hideKeyboard();
    },
    onBoxCloseEnd: function () {
      isSaving = false;
    },
  });
}
function sendEmail() {
  var strDecode = legacyDecoder,
    value = {
      wvFqR: "success",
      vclme: function (exitParam, error) {
        return exitParam(error);
      },
    };
  if (
    !popupManager.$popup
      .find(".formzone .formline input")
      .hasClass("focused") &&
    !isSaving
  ) {
    isSaving = true;
    showLock();
    var _value = popupManager.$popup.find(".formzone #input-name"),
      paramValue = popupManager.$popup.find(".formzone #input-email"),
      __value = _value.val().substr(0, 26),
      soundParam = paramValue.val().substr(0, 254);
    __value = sanitizeName(__value, _value);
    soundParam = cleanText(soundParam);
    var event = __value.split(" ").join(""),
      unusedParam = soundParam.toLowerCase();
    if ("" == event || regexMap.classic.test(event)) flagInputInvalid(_value);
    else {
      if ("" != unusedParam && regexMap.email.test(unusedParam)) {
        popupManager.$popup.find(".formzone input").blur();
        hideKeyboard();
        var _unusedParam = popupManager.$popup.find(".bt.valid");
        spinnerLoader.add(_unusedParam);
        if (isOnline) {
          var __unusedParam = {};
          __unusedParam.expediteur = __value;
          __unusedParam.email = soundParam;
          __unusedParam.type = currentMod ? "invitation" : "composition";
          __unusedParam.djName = currentMod ? currentMod.crew : currentMix.name;
          __unusedParam.title = currentMod ? currentMod.name : currentMix.title;
          __unusedParam.url = currentMod
            ? baseUrl + "mod/share/" + currentMod.slug
            : baseUrl + "mix/" + currentMix.id;
          __unusedParam.src = window.electron
            ? "electron"
            : window.cordova
              ? "cordova"
              : "browser";
          __unusedParam.lang = langCode.split("-")[0];
          currentMod && (__unusedParam.mod = currentMod);
          $.ajax({
            type: "POST",
            url: baseUrl + "ph4/api.php?q=mail",
            data: __unusedParam,
            dataType: "json",
            crossdomain: true,
            success: function (exitParam) {
              var hiddenToggle = strDecode;
              executeAudio(exitParam);
              "success" == exitParam.state
                ? (spinnerLoader.reset(),
                  _unusedParam.addClass(value.wvFqR),
                  TweenMax.delayedCall(0.6, function () {
                    hideLock();
                    showGlobalShare();
                  }))
                : (messagePopup.open(
                    translateText("pop.shareErrorText"),
                    translateText("pop.shareErrorTitle"),
                    [translateText("bt.ok")],
                    [],
                  ),
                  spinnerLoader.reset(),
                  (isSaving = false),
                  hideLock());
            },
            error: function (exitParam) {
              var exitModal = strDecode;
              isSaving = false;
              messagePopup.open(
                translateText("pop.shareErrorText"),
                translateText("pop.shareErrorTitle"),
                [translateText("bt.ok")],
                [],
              );
              spinnerLoader.reset();
              hideLock();
            },
          });
        } else {
          isSaving = false;
          messagePopup.open(
            translateText("pop.noNetworkText"),
            translateText("pop.noNetworkTitle"),
            [translateText("bt.ok")],
            [],
          );
          spinnerLoader.reset();
          hideLock();
        }
      } else flagInputInvalid(paramValue);
    }
  }
}
async function saveMixOnline(value, _value, paramValue) {
  var decoder = legacyDecoder,
    __value = {
      ZymXm: "json",
    },
    soundParam = paramValue || _value,
    event = {
      ...getDeviceInfo(),
      ...getEnvInfo(),
    };
  event.mix = value;
  var unusedParam = baseUrl + "ph4/api.php?q=mix-save";
  $.ajax({
    type: "POST",
    url: unusedParam,
    data: event,
    dataType: __value.ZymXm,
    crossdomain: true,
    success: function (_unusedParam) {
      executeAudio(_unusedParam);
      if ("success" == _unusedParam.state) {
        delete savedDates.latest;
        var error,
          _paramValue = value.id;
        database.deleteMix("mix-" + _paramValue);
        error = database.deleteMix("fav-" + _paramValue);
        var ___value = _unusedParam.mix;
        ___value.id = parseInt(___value.id);
        ___value.online = true;
        ___value.mymix = true;
        database.saveMix(___value);
        error && database.saveMix(___value, true);
        currentMix = ___value;
        _value && _value();
      } else {
        soundParam && soundParam();
        emitEvent("mix", "save_db_failed");
      }
    },
    error: function (_unusedParam) {
      soundParam && soundParam();
    },
  });
}
function shareGlobalMix(value) {
  var _value = {
    VZRMa: "global",
  };
  shareMix(_value.VZRMa, value || $(this));
}
function shareClipboardMix(value) {
  shareMix("clipboard", value || $(this));
}
function openMixlistHome() {
  var value = {
    QnXZt: "mixlist",
  };
  quitToHome(function () {
    openMixlist(value.QnXZt, true, true);
  });
}
function shareMix(value, _value) {
  var strDecode = legacyDecoder,
    paramValue = {
      eLWVJ: function (soundParam) {
        return soundParam();
      },
      pmrxG: function (soundParam, event) {
        return soundParam + event;
      },
    };
  showLock();
  spinnerLoader.add(_value);
  if (isOnline)
    true === currentMix.mymix
      ? currentMix.online
        ? shareViaChannel("mix", value)
        : saveMixOnline(
            currentMix,
            function () {
              var overlapTarget = strDecode;
              mixListPanel.$scrollbox
                .find(".line[data-key='mix-" + currentMix.id + "']")
                .removeClass("isoffline");
              shareViaChannel("mix", value);
            },
            function (soundParam) {
              var soundLoad = strDecode;
              messagePopup.open(
                translateText("pop.noCoServerText"),
                translateText("pop.noCoServerTitle"),
                [translateText("bt.ok")],
                [],
              );
              spinnerLoader.reset();
              hideLock();
            },
          )
      : shareViaChannel("mix", value);
  else {
    var __value = mixListPanel.hasClass("show")
      ? translateText("pop.noCoShareText")
      : paramValue.pmrxG(
          translateText("pop.noCoShareText") + " ",
          translateText("pop.noCoShareText2"),
        );
    messagePopup.open(
      __value,
      translateText("pop.noNetworkTitle"),
      [translateText("bt.ok")],
      [],
    );
    spinnerLoader.reset();
    hideLock();
  }
}
function shareViaChannel(value, _value, paramValue) {
  var strDecode = legacyDecoder,
    __value = {
      scyhY: function (callback) {
        return callback();
      },
      JeZGx: function (callback, _error) {
        return callback(_error);
      },
      mkxWN: "0|4|2|1|3",
      xaasg: function (______value, _error) {
        return ______value !== _error;
      },
      Mvmdn: "pop.shareShareTop50",
      EpDiv: "dialog-clipboard",
      Mcoth: "fluid",
      spzPM: "global",
      vXKgz: function (callback) {
        return callback();
      },
    };
  if (
    null == paramValue &&
    window.cordova &&
    window.plugins &&
    window.plugins.socialsharing
  )
    return (
      TweenMax.delayedCall(0.5, shareViaChannel, [value, _value, true]),
      false
    );
  var soundParam = translateText("pop.shareSubject"),
    event = "",
    unusedParam = "",
    _unusedParam = "",
    __unusedParam = "#incredibox";
  if ("mix" == value) {
    var exitParam = __value.mkxWN.split("|"),
      error = 0;
    event = baseUrl + "mix/" + currentMix.id;
    urlImageHD = useInlineAssets
      ? getWorkshopMods().find((mod) => mod.version == appConfig.version).modio
          .logo.thumb_640x360
      : baseUrl + "img/share/share-v" + appConfig.version + "-en@2x.png";
    urlImage = useInlineAssets
      ? urlImageHD
      : baseUrl + "img/share/share-v" + appConfig.version + "-en.png";
    unusedParam = translateText("pop.sharePresentMix")
      .split("%{name}")
      .join(currentMix.name)
      .split("%{title}")
      .join(currentMix.title);
    _unusedParam = translateText("pop.shareTextBeCool");
  } else {
    if ("mod" != value) return (options("_w"), false);
    event = baseUrl + "mod/share/" + currentMod.slug;
    urlImageHD = useInlineAssets
      ? getWorkshopMods().find((mod) => mod.version == appConfig.version).modio
          .logo.thumb_640x360
      : baseUrl + "img/share/share-v" + appConfig.version + "-en@2x.png";
    urlImage = urlImageHD;
    unusedParam = translateText("pop.sharePresentMod")
      .split("%{modname}")
      .join(currentMod.name)
      .split("%{modcrew}")
      .join(currentMod.crew);
    _unusedParam = translateText("pop.shareLoveIt");
    __unusedParam += " #incredimods";
  }
  var _paramValue =
      unusedParam +
      "\n" +
      event +
      "\n\n" +
      _unusedParam +
      "\n\n---------------------------\n\nDownload the app: https://www.incredibox.com/info/store",
    ___value = _unusedParam + " " + __unusedParam,
    __paramValue = unusedParam + " " + _unusedParam + " " + __unusedParam,
    fbShareUrl =
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(event),
    ____value =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(___value) +
      "&url=" +
      encodeURIComponent(event) +
      "&hashtags=musicApp,beatbox,pumpItUp&related=incredibox_%3AThe%20Incredibox%20official%20Twitter%20account!";
  switch (_value) {
    case "mail":
      window.cordova && window.plugins && window.plugins.socialsharing
        ? window.plugins.socialsharing.shareViaEmail(
            _paramValue,
            soundParam,
            null,
            null,
            null,
            [urlImage],
            finishShare,
            options,
          )
        : openEmailForm();
      spinnerLoader.reset();
      break;
    case "facebook":
      window.electron
        ? openExternalUrl(fbShareUrl)
        : openPopupWindow(fbShareUrl, 560, 350, true);
      spinnerLoader.reset();
      break;
    case "twitter":
      window.electron
        ? openExternalUrl(____value)
        : openPopupWindow(____value, 560, 350, true);
      spinnerLoader.reset();
      break;
    case "clipboard":
      if (
        !isIOSOnMac &&
        window.cordova &&
        cordova.plugins &&
        cordova.plugins.clipboard
      )
        cordova.plugins.clipboard.copy(
          event,
          function () {
            var openMessage = strDecode;
            messagePopup.open(
              "" +
                translateText("pop.shareClipboard") +
                (currentMix?.["mymix"]
                  ? "<br>" + translateText("pop.shareShareTop50")
                  : ""),
              translateText("pop.infoTitle"),
              [translateText("bt.ok")],
              [],
              false,
              false,
              "dialog-clipboard",
            );
            finishShare();
            hideLock();
          },
          options,
        );
      else {
        if (__value.xaasg("mBvNq", "mBvNq"))
          try {
            __unusedParam = exitParam.context.getImageData(
              0,
              0,
              error.div.width,
              _paramValue.div.height,
            );
          } catch (_error) {}
        else {
          var _____value =
            "<div class='formline'><div class='selectarea'>" +
            event.replace("https://www.", "") +
            "</div></div>" +
            (currentMix?.["mymix"] ? "" + translateText(__value.Mvmdn) : "");
          messagePopup.open(
            _____value,
            translateText("bt.link"),
            [translateText("bt.ok")],
            [],
            false,
            false,
            __value.EpDiv,
          );
          messagePopup.$pop.addClass(__value.Mcoth);
          finishShare();
          hideLock();
        }
      }
      break;
    case __value.spzPM:
      window.plugins && window.plugins.socialsharing
        ? (window.plugins.socialsharing.shareWithOptions(
            {
              message: __paramValue,
              subject: soundParam,
              url: event,
              files: [urlImageHD],
            },
            (_error) => {},
            (_error) => {
              options(_error);
            },
          ),
          finishShare())
        : (showGlobalShare(), spinnerLoader.reset());
      break;
    case "download":
      openExternalUrl(event.replace("/mix/", "/file/"));
      finishShare();
  }
  function finishShare(___unusedParam) {
    var featuredCall = strDecode;
    spinnerLoader.reset();
    hideLock();
  }
  function options(___unusedParam) {
    var reportPayload = strDecode;
    showError({
      txt: translateText("pop.shareErrorText"),
      error: ___unusedParam,
    });
    spinnerLoader.reset();
    hideLock();
  }
}
function buildFeedbackEmail(value) {
  var decoder = legacyDecoder,
    _value = {
      fQfBN: " (iOS on Mac)",
      JaZJh: " - ",
      MLDHC: function (unusedParam, _unusedParam) {
        return unusedParam(_unusedParam);
      },
      RYIMU: function (unusedParam, _unusedParam) {
        return unusedParam + _unusedParam;
      },
    },
    paramValue = "feedback@incredibox.com",
    __value = value ? "Mod bug report" : "App feedback",
    soundParam = value ? "" + value : "";
  soundParam += "<br><br>----------";
  window.cordova
    ? (__value +=
        " - " +
        (deviceNameMap[device.model] || device.model) +
        " " +
        device.platform +
        " " +
        device.version +
        (isIOSOnMac ? _value.fQfBN : ""))
    : (__value +=
        _value.JaZJh +
        device.deviceModel +
        " " +
        device.osName +
        " " +
        device.osVersion);
  soundParam += "<br>Store : " + environment.store;
  soundParam +=
    "<br>From : " +
    capitalizeFirst(environment.platform) +
    " - " +
    environment.version +
    "\n\t\t\t\t\t" +
    (isAppMode
      ? "<br>Version : " + appConfig.name + " - " + appConfig.version
      : "") +
    "\n\t\t\t\t\t<br>DJ : " +
    user.djname +
    " - " +
    device.uuid +
    " - " +
    user.guid +
    (isCordova ? " - " + device.serial : "") +
    "\n\t\t\t\t\t<br>Lang : " +
    user.lang +
    " (" +
    langCode +
    ")\n\t\t\t\t\t<br>Device : " +
    device.deviceModel +
    " - " +
    document.body.clientWidth +
    "x" +
    document.body.clientHeight +
    " - " +
    (window.devicePixelRatio || 1) +
    "\n\t\t\t\t\t<br>System : " +
    device.osName +
    " - " +
    device.osVersion +
    (isIOSOnMac ? " - iOS on Mac" : "") +
    "\n\t\t\t\t\t<br>WV : " +
    device.browserFullVersion +
    "\n\t\t\t\t\t<br>Anime " +
    animeDensity +
    " - Density " +
    2 +
    "\n\t\t\t\t\t" +
    (isAppMode ? "<br>Format : " + appConfig.format.join(" | ") : "") +
    "\n\t\t\t\t\t<br>Evt : " +
    events.down +
    "\n\t\t\t\t\t<br>SPR : " +
    (window.audioCtx && window.audioCtx.sampleRate ? audioCtx.sampleRate : "") +
    " - " +
    (window.audioCtx && window.audioCtx.baseLatency
      ? audioCtx.baseLatency
      : "");
  if (window.cordova && window.plugins && window.plugins.socialsharing) {
    soundParam +=
      "<br>----------\n\t\t\t\t\t<br>App.device : " +
      (deviceNameMap[device.model] || device.model) +
      " - " +
      device.manufacturer +
      "\n\t\t\t\t\t<br>App.system : " +
      device.platform +
      " - " +
      device.version;
    window.plugins.socialsharing.shareViaEmail(
      "<br><br><br><i>" + soundParam + "</i>",
      __value,
      paramValue,
      null,
      null,
      [],
      () => {},
      (unusedParam) => {
        showError({
          txt: translateText("pop.shareErrorText"),
          errors: [unusedParam],
        });
      },
    );
  } else {
    soundParam = (soundParam = cleanText(soundParam)).replace(/<br>/g, "\r\n");
    var event =
      _value.RYIMU("mailto:", paramValue) +
      "?subject=" +
      __value +
      "&body=" +
      encodeURIComponent(soundParam);
    window.electron
      ? electron.ipc.openURL(event)
      : (window.location.href = event);
  }
}
function openModProfile(value, _value) {
  var paramValue =
    value ||
    modList.find((__value) => __value.version == appConfig.version).modio;
  paramValue &&
    paramValue?.["profile_url"] &&
    openExternalUrl(paramValue?.["profile_url"]);
  messagePopup && messagePopup.close();
}
var languageNames = {
  "en-US": "English",
  fr: "Français",
  es: "Español",
  "pt-BR": "Português",
  it: "Italiano",
  de: "Deutsch",
  no: "Norsk",
  pl: "Polski",
  uk: "Українська",
  ru: "Русский",
  ar: "العربية",
  tr: "Türkçe",
  ko: "한국어",
  ja: "日本語",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  "hi-IN": "हिंदी",
  th: "ไทย",
  vi: "Tiếng Việt",
  id: "Indonesia",
};
function renderLangPopup() {
  var value = {
    KAVue: "#pop-language .box-lang",
  };
  langCode = defaultLang = "en-US";
  var _value = "";
  for (var paramValue in languageNames) {
    _value +=
      '<div class="bt bt-soft" id="bt-lang-' +
      paramValue +
      '"><div class="bck"><div class="txt">' +
      languageNames[paramValue] +
      '</div></div><div class="hitzone"></div></div>';
  }
  $(value.KAVue).append(_value);
}
function normalizeLang(value) {
  var _value = {
      hgwHx: "en-US",
      lRtYL: function (__value, soundParam) {
        return __value > soundParam;
      },
      tadmF: "fr-",
      yYDJX: "it-",
      LJwRA: "zh-tw",
      tfSFO: function (__value, soundParam) {
        return __value == soundParam;
      },
      oCdZh: "pt-BR",
    },
    paramValue = value.toLowerCase();
  return paramValue.indexOf("en-") > -1
    ? _value.hgwHx
    : paramValue.indexOf("pt-") > -1
      ? "pt-BR"
      : _value.lRtYL(paramValue.indexOf(_value.tadmF), -1)
        ? "fr"
        : paramValue.indexOf("es-") > -1
          ? "es"
          : paramValue.indexOf(_value.yYDJX) > -1
            ? "it"
            : paramValue.indexOf("de-") > -1
              ? "de"
              : paramValue.indexOf("cn") > -1
                ? "zh-CN"
                : "zh-hant" == paramValue ||
                    "zh-hk" == paramValue ||
                    _value.LJwRA == paramValue
                  ? "zh-TW"
                  : "zh-hans" == paramValue || _value.tfSFO("zh-cn", paramValue)
                    ? "zh-CN"
                    : "en" == paramValue
                      ? "en-US"
                      : "pt" == paramValue
                        ? _value.oCdZh
                        : "zh" == paramValue
                          ? "zh-CN"
                          : "hi" == paramValue
                            ? "hi-IN"
                            : "nb" == paramValue || "nn" == paramValue
                              ? "no"
                              : value;
}
function lI() {}
function applyTranslations() {
  var decoder = legacyDecoder,
    value = {
      IprlX: function (soundParam, event) {
        return soundParam(event);
      },
      ZClkV: "#pop-info #pop-credit #team-faces .face:eq(2) .text",
      NltjX: function (soundParam, event) {
        return soundParam + event;
      },
      kYcxO: function (soundParam, event) {
        return soundParam(event);
      },
      lgqsQ: function (soundParam, event) {
        return soundParam(event);
      },
      IuKAh: function (soundParam, event) {
        return soundParam(event);
      },
      ZDhOi: "#pop-param #pop-setting #param-recover .label",
      PLkXD: function (soundParam, event) {
        return soundParam(event);
      },
      zORNg: "#mixlist .tab#tab-search .txt",
      EDdox: "#mixlist .tab-filter #bt-dedi .txt",
      Tzzjx: "#mixlist .tab-filter #bt-day .txt",
      bszXc: "#mixlist .scroll:not(#list-mymix) .infoListmix",
      zLYNb: "#page-splash #sp-baseline",
    },
    _value = translations.trad;
  $("#pop-param .tab#tab-tuto .txt").html(_value.bt.tuto);
  $("#pop-param #bloc-tuto1 .txt span").html(_value.txt.tuto1);
  $("#pop-param #bloc-tuto2 .txt span").html(_value.txt.tuto2);
  $("#pop-param #bloc-tuto3 .txt span").html(_value.txt.tuto3);
  $("#pop-param #bloc-tuto4 .txt span").html(_value.txt.tuto4);
  $("#pop-param #bloc-tuto5 .txt span").html(_value.txt.tuto5);
  $("#pop-info .tab#tab-credit .txt").html(_value.bt.credit);
  $("#pop-info #pop-credit #copy").html(_value.txt.copyright);
  var paramValue = _value.txt.team.split("<br>");
  $("#pop-info #pop-credit #team-faces .face:eq(0) .text").html(
    "Allan<br><span>" + paramValue[0] + "</span>",
  );
  $("#pop-info #pop-credit #team-faces .face:eq(1) .text").html(
    "Romain<br><span>" + paramValue[1] + "</span>",
  );
  $(value.ZClkV).html(value.NltjX("Paul<br><span>" + paramValue[2], "</span>"));
  $("#pop-info #pop-follow .title").html(_value.txt.stayTuned);
  $("#pop-info #pop-follow #bt-feedback .txt").html(_value.bt.feedback);
  $("#pop-info #pop-follow #bt-rating .txt").html(_value.bt.rate);
  $("#pop-info #pop-follow #bt-privacy .txt").html(_value.bt.privacy);
  $("#pop-info #pop-follow #bt-faq .txt").html(_value.bt.faq);
  $("#pop-info #pop-follow .title").html(_value.bt.git);
  $("#pop-info .tab#tab-follow .txt").html(_value.bt.links);
  $("#pop-info .tab#tab-merch .txt").html(_value.bt.merch);
  $("#pop-info #pop-merch .title#shop").html(_value.txt.visitShop);
  $("#pop-info #pop-merch #shop-apparel .bt .txt").html(_value.bt.apparel);
  $("#pop-info #pop-merch #shop-album .bt .txt").html(_value.bt.cdvinyl);
  $("#pop-param .tab#tab-language .txt").html(_value.txt.language);
  $("#pop-param .tab#tab-setting .txt").html(_value.bt.param);
  $("#pop-param #pop-setting #param-dark .label").html(_value.txt.modeDark);
  $("#pop-param #pop-setting #param-safe .label").html(_value.txt.modeSafe);
  $("#pop-param #pop-setting #param-reset .label").html(_value.txt.resetBonus);
  $("#pop-param #pop-setting #param-reset .bt .txt").html(_value.bt.reset);
  $(value.ZDhOi).html(_value.txt.recoverAllMix);
  $("#pop-param #pop-setting #param-recover .bt .txt").html(_value.bt.recover);
  $(".biglist form input[type=text]").attr("placeholder", _value.bt.search);
  $(".biglist form input[type=text]").val("");
  lastSearchTerm = "";
  resetSearchList();
  if (isAppMode) {
    useInlineAssets
      ? $("#home #box-version .txt").html(
          "INCREDIMOD by <span>" + appConfig.credit.crewname + "</span>",
        )
      : $("#home #box-version .txt").html(
          "INCREDIBOX <span>V" + appConfig.version + "</span>",
        );
    $("#home #box-title .txt").html(appConfig.name);
    $("#mixlist .tab#tab-latest .txt").html(_value.bt.latest);
    $("#mixlist .tab#tab-top50 .txt").html(_value.bt.top50);
    $(value.zORNg).html(_value.bt.search);
    $("#mixlist .tab#tab-mixlist .txt").html(_value.bt.myMix);
    $("#mixlist .tab-filter #bt-name .txt").html(_value.bt.djname);
    $("#mixlist .tab-filter #bt-title .txt").html(_value.bt.mixtitle);
    $(value.EDdox).html(_value.txt.dedicatedTo.split("%{name}").join(""));
    $("#mixlist .tab-filter #bt-mymix .txt").html(_value.bt.myMix);
    $("#mixlist .tab-filter #bt-myfav .txt").html(_value.bt.myFav);
    $(value.Tzzjx).html(_value.bt.day);
    $("#mixlist .tab-filter #bt-week .txt").html(_value.bt.week);
    $("#mixlist .tab-filter #bt-month .txt").html(_value.bt.month);
    $("#mixlist .tab-filter #bt-year .txt").html(_value.bt.year);
    $(value.bszXc).html(_value.txt.top50Info);
    mixStats.totalNbMix > 0
      ? $("#mixlist #latestbox .boxinfo").html(
          _value.txt.latestMixInfo
            .replace("%{mix_total}", formatThousands(mixStats.totalNbMix))
            .replace("%{version_name}", appConfig.name),
        )
      : $("#mixlist #latestbox .boxinfo").html(
          _value.txt.latestMixInfo.split("<br>")[0],
        );
    $("#mixlist #list-day .boxinfo").html(_value.txt.top50Info);
    $("#mixlist #list-week .boxinfo").html(_value.txt.top50Info);
    $("#mixlist #list-month .boxinfo").html(_value.txt.top50Info);
    $("#mixlist #list-year .boxinfo").html(_value.txt.top50Info);
    $("#mixlist .box-info .offline .txt").html(_value.txt.offline);
    $("#watch-info #bt-save .txt").html(_value.bt.save);
    $("#watch-info .offline .txt").html(_value.txt.offline);
    if (database && database.getMixlist) {
      var __value =
        0 == database.getMixlist().length
          ? translateText("txt.mixlistEmpty")
          : translateText("txt.mixlistInfo");
      $("#mixlist #list-mymix .boxinfo").html(__value);
    }
    $("#watch-info .date, .box-info .date").each(function () {
      if ($(this).attr("data-date")) {
        var soundParam = $(this).attr("data-date");
        $(this).html(formatDateTime(soundParam));
      }
    });
    $("#pop-switch .title").html(_value.txt.enjoyVersion);
  } else {
    $(value.zLYNb).html(translateText("txt.baseline"));
    $("#page-splash #sp-experience").html(translateText("txt.sp-experience"));
    $("#page-splash #sp-choose").html(translateText("txt.selectVersion"));
  }
  isDefined(popupManager) && popupManager.isOpen() && popupManager.refresh();
}
function loadLanguage(value) {
  var registryRef = legacyDecoder,
    _value = {
      XdHxw: function (unusedParam) {
        return unusedParam();
      },
      gFnnW: function (unusedParam, _unusedParam) {
        return unusedParam + _unusedParam;
      },
    },
    paramValue = value && value.lang ? value.lang : null,
    __value =
      isDefined(paramValue) && isDefined(languageNames[paramValue])
        ? paramValue
        : isDefined(user.lang) && "" != user.lang
          ? user.lang
          : "" != device.language
            ? device.language
            : defaultLang;
  isBrowser &&
    (__value = getUrlParam("lang") ? getUrlParam("lang") : device.language);
  window.electron &&
    isNil(paramValue) &&
    "" == user.lang &&
    isDefined(electron.vars.lang) &&
    (__value = normalizeLang(electron.vars.lang));
  __value = normalizeLang(__value);
  isNil(languageNames[__value]) && (__value = defaultLang);
  $("#pop-language .box-lang .bt-soft#bt-lang-" + __value).addClass("active");
  isDefined(translations) && $("body").removeClass("lang-" + langCode);
  var soundParam = new XMLHttpRequest();
  soundParam.addEventListener(
    "load",
    function () {
      var xhrResponse = registryRef;
      if (200 != this.status) return (event(), false);
      translations = parseJson(this.responseText);
      saveUserProfile({
        lang: (langCode = __value),
      });
      $("body").addClass("lang-" + langCode);
      value && value.cbck && value.cbck();
      emitEvent("language", "load_success", langCode);
    },
    false,
  );
  soundParam.addEventListener("error", event, false);
  function event() {
    var preClose = registryRef;
    return (value && value.fail ? value.fail() : handleLangLoadFail(), false);
  }
  soundParam.open("GET", _value.gFnnW("./lang/" + __value, ".json"));
  soundParam.send();
}
function handleLangLoadFail() {
  saveUserProfile({
    lang: defaultLang,
  });
  messagePopup.open(
    "Impossible to load language settings. Please reload or force to quit the app then retry.",
    "ERROR",
    ["Reload"],
    [navigateTo],
    true,
  );
}
function onLangBtnClick(value) {
  var _value = $(value.currentTarget),
    paramValue = _value.attr("id").replace("bt-lang-", "");
  if (!_value.hasClass("active")) {
    {
      $("#pop-language .box-lang .bt").removeClass("active");
      _value.addClass("active");
      loadLanguage({
        cbck: applyTranslations,
        lang: paramValue,
      });
    }
  }
}
function translateText(value) {
  var _value = {
    RMIxI: function (_unusedParam, __unusedParam) {
      return _unusedParam < __unusedParam;
    },
  };
  for (
    var paramValue = value.split("."),
      __value = translations.trad,
      soundParam = 0,
      event = paramValue.length;
    _value.RMIxI(soundParam, event);
    soundParam++
  ) {
    var unusedParam = paramValue[soundParam];
    if (!(unusedParam in __value)) return;
    __value = __value[unusedParam];
  }
  return __value;
}
var soundBank,
  spriteImages,
  animCount,
  bonusCount,
  sharedSlot,
  total,
  _animCount,
  moduleSlot,
  loadedCount,
  remainingLoads,
  loadQueue,
  queueIndex,
  assetBasePath,
  registry = {};
function initAssetLoader() {
  var value = {
    BeLYy: "gameFrontBot",
    phECT: function (exitParam, error) {
      return exitParam < error;
    },
    WgQrH: "sound",
    PEDSx: "sndB",
    nUbpt: function (exitParam, error) {
      return exitParam < error;
    },
    xxvTw: "bonus",
  };
  totalFrames = appConfig.totalframe;
  halfTotalFrames = totalFrames / 2;
  soundBank = {};
  spriteImages = [];
  animCount = (animCount = appConfig.animearray.length) > 20 ? 20 : animCount;
  bonusCount = appConfig.bonusarray.length;
  loadedCount = 0;
  remainingLoads =
    (sharedSlot =
      2 * animCount + (bonusCount = bonusCount > 3 ? 3 : bonusCount) + 1) +
    (total = bonusCount) +
    (_animCount = animCount) +
    (moduleSlot = animCount) +
    2;
  loadQueue = [];
  queueIndex = 0;
  assetBasePath = "./";
  var _value = 0,
    paramValue = "";
  soundBank.sound = [];
  for (_value = 0; _value < animCount; _value++) {
    soundBank.sound.push({
      sndA: 0,
      sndB: 0,
    });
    spriteImages.push({
      imgSprite: null,
      ratio: null,
      width: null,
      height: null,
      headWidth: null,
      headHeight: null,
      totalFrames: null,
      imgData: null,
      color: appConfig.animearray[_value].color,
    });
  }
  soundBank.bonus = [];
  for (_value = 0; _value < bonusCount; _value++)
    soundBank.bonus.push({
      snd: 0,
      predrop: 0,
    });
  soundBank.metro = [
    {
      snd: 0,
    },
  ];
  var __value = maybeAddLdSuffix(
      useInlineAssets
        ? "0_polo.png"
        : isAfs
          ? "polo-sprite-tshirt.png"
          : "polo-sprite.png",
    ),
    soundParam = useInlineAssets
      ? gameAssets["anime/" + __value].dataURL
      : "./img/" + __value,
    event = useInlineAssets
      ? gameAssets["image/game-bck.gif"]?.["dataURL"] ||
        gameAssets["image/game-bck.jpg"]?.["dataURL"]
      : "" + assetBasePath + appConfig.folder + "image/game-bck.jpg",
    unusedParam = useInlineAssets
      ? gameAssets["image/game-front-top.png"]?.["dataURL"]
      : null,
    _unusedParam = useInlineAssets
      ? gameAssets["image/game-front-bot.png"]?.["dataURL"]
      : null,
    __unusedParam = useInlineAssets
      ? gameAssets["image/game-picto.png"].dataURL
      : "" + assetBasePath + appConfig.folder + "image/game-picto.png";
  (loadQueue = []).push({
    func: loadImage,
    params: {
      keyname: "spritePolo",
      path: soundParam,
    },
  });
  loadQueue.push({
    func: loadImage,
    params: {
      keyname: "gameBck",
      path: event,
    },
  });
  loadQueue.push({
    func: loadImage,
    params: {
      keyname: "gamePicto",
      path: __unusedParam,
    },
  });
  unusedParam &&
    loadQueue.push({
      func: loadImage,
      params: {
        keyname: "gameFrontTop",
        path: unusedParam,
      },
    });
  _unusedParam &&
    loadQueue.push({
      func: loadImage,
      params: {
        keyname: value.BeLYy,
        path: _unusedParam,
      },
    });
  hasMix && 9 != versionIndex && loadQueue.pop();
  for (_value = 0; value.phECT(_value, animCount); _value++)
    appConfig.animearray[_value].uniqsnd
      ? (loadQueue.push({
          func: loadSound,
          params: [
            "sound",
            appConfig.animearray[_value].soundA,
            _value,
            "sndA",
            true,
          ],
        }),
        remainingLoads--)
      : (loadQueue.push({
          func: loadSound,
          params: [
            value.WgQrH,
            appConfig.animearray[_value].soundA,
            _value,
            "sndA",
          ],
        }),
        loadQueue.push({
          func: loadSound,
          params: [
            "sound",
            appConfig.animearray[_value].soundB,
            _value,
            value.PEDSx,
          ],
        }));
  for (_value = 0; value.nUbpt(_value, bonusCount); _value++) {
    loadQueue.push({
      func: loadSound,
      params: ["bonus", appConfig.bonusarray[_value].sound, _value, "snd"],
    });
    appConfig.bonusarray[_value].predrop &&
      loadQueue.push({
        func: loadSound,
        params: [
          value.xxvTw,
          appConfig.bonusarray[_value].predrop,
          _value,
          "predrop",
        ],
      });
    paramValue = maybeAddLdSuffix(appConfig.bonusarray[_value].name);
    loadQueue.push({
      func: loadBonusVideo,
      params: [paramValue, _value],
    });
  }
  for (_value = 0; _value < _animCount; _value++) {
    paramValue = appConfig.animearray[_value].animeData;
    loadQueue.push({
      func: loadAnimeFrames,
      params: [paramValue, _value],
    });
    paramValue = maybeAddLdSuffix(appConfig.animearray[_value].anime);
    loadQueue.push({
      func: loadAnimeSprite,
      params: [paramValue, _value],
    });
  }
  processQueue();
}
function processQueue() {
  updateLoadProgress();
  queueIndex < loadQueue.length &&
    (loadQueue[queueIndex].func(loadQueue[queueIndex].params), queueIndex++);
}
function updateLoadProgress() {
  loadedCount++;
  var paramValue = Math.round((loadedCount / remainingLoads) * 100);
  paramValue =
    (paramValue = paramValue < 5 ? 5 : paramValue) > 100 ? 100 : paramValue;
  loadBarEl.css({
    width: String(paramValue) + "%",
  });
  loadedCount == remainingLoads &&
    (setupGameControls(),
    finishLoading(),
    isEmbedded && dispatchAppEvent("appLoadingComplete"));
}
var fallbackTried = false,
  soundErrors = [];
function handleSoundError(value) {
  var _value = {
    CzSKI: function (soundParam, event) {
      return soundParam(event);
    },
  };
  if (
    !fallbackTried &&
    "mp3" == audioFormat &&
    appConfig.format.includes("ogg")
  ) {
    audioFormat = "ogg";
    loadSound(value);
  } else {
    var paramValue = [
        {
          txt: "Reload",
          func: () => {
            goToIndex(true);
          },
        },
      ],
      __value = soundErrors.map((soundParam) => soundParam + "[%]").join("");
    useInlineAssets &&
      !hasVersionParam &&
      paramValue.unshift({
        txt: "Report bug",
        func: () => {
          openModProfile(null, __value);
        },
      });
    showError({
      error: __value,
      buttons: paramValue,
    });
    soundErrors = [];
  }
}
function loadSound(value) {
  var decoder = legacyDecoder,
    _value = value[0],
    paramValue = value[1],
    __value = value[2],
    soundParam = value[3],
    event = !isNil(value[4]) && value[4],
    unusedParam =
      "" +
      assetBasePath +
      appConfig.folder +
      "sound/" +
      audioFormat +
      "/" +
      paramValue +
      "." +
      audioFormat;
  unusedParam = useInlineAssets
    ? gameAssets["sound/" + audioFormat + "/" + paramValue + "." + audioFormat]
        .dataURL
    : unusedParam;
  var _unusedParam = new XMLHttpRequest();
  _unusedParam.open("GET", unusedParam, true);
  _unusedParam.responseType = "arraybuffer";
  _unusedParam.onload = function () {
    audioCtx.decodeAudioData(
      _unusedParam.response,
      function (__unusedParam) {
        soundBank[_value][__value][soundParam] = __unusedParam;
        event && (soundBank[_value][__value].sndB = __unusedParam);
        fallbackTried || (fallbackTried = true);
        processQueue();
      },
      function (__unusedParam) {
        soundErrors.push(
          "decoding " + audioFormat + "/" + paramValue + "." + audioFormat,
        );
        handleSoundError(value);
      },
    );
  };
  _unusedParam.onerror = function (__unusedParam) {
    soundErrors.push(
      "XHR " + audioFormat + "/" + paramValue + "." + audioFormat,
    );
    handleSoundError(value);
  };
  _unusedParam.send();
}
function loadImage(value) {
  var registryRef = legacyDecoder,
    _value = new Image();
  _value.onload = function () {
    var dateSlot = registryRef;
    registry[value.keyname] = this;
    processQueue();
  };
  _value.onerror = function () {
    var langError = registryRef;
    showError({
      error: "load image " + value.path.replace(assetBasePath, ""),
      action: "reload",
    });
  };
  _value.src = value.path;
}
function loadAnimeFrames(value) {
  var registryRef = legacyDecoder,
    _value = {
      nFjtd: function (unusedParam, _unusedParam) {
        return unusedParam(_unusedParam);
      },
      lCxVt: "XHR ",
    },
    paramValue = value[0],
    __value = value[1],
    soundParam = useInlineAssets
      ? gameAssets["anime/" + paramValue].dataURL
      : "" + assetBasePath + appConfig.folder + "anime/" + paramValue,
    event = new XMLHttpRequest();
  event.open("GET", soundParam, true);
  event.responseType = "json";
  event.onload = function () {
    var deleteBugState = registryRef;
    for (
      var unusedParam = event.response,
        _unusedParam = unusedParam.arrayFrame,
        __unusedParam = _unusedParam.length,
        exitParam = [],
        error = 0;
      error < __unusedParam;
      error++
    ) {
      var _paramValue = _unusedParam[error].prop.split(",");
      exitParam.push([
        parseInt(_paramValue[0]),
        parseInt(_paramValue[1]),
        parseInt(_paramValue[2]),
        parseInt(_paramValue[3]),
      ]);
    }
    spriteImages[__value].imgData = exitParam;
    spriteImages[__value].width = Number(unusedParam.width);
    spriteImages[__value].height = Number(unusedParam.height);
    spriteImages[__value].headHeight = Number(unusedParam.headHeight);
    spriteImages[__value].version = unusedParam?.["version"]
      ? Number(unusedParam.version)
      : 0;
    spriteImages[__value].bat =
      "true" === unusedParam?.["bat"] || "1" === unusedParam?.["bat"];
    spriteImages[__value].gap = unusedParam?.["gap"]
      ? Number(unusedParam.gap)
      : 0;
    processQueue();
  };
  event.onerror = function () {
    var reloadError = registryRef;
    showError({
      error: _value.lCxVt + soundParam.replace(assetBasePath, ""),
      action: "reload",
    });
  };
  event.send();
}
function loadAnimeSprite(value) {
  var registryRef = legacyDecoder;
  var __value = value[0],
    soundParam = value[1],
    event = useInlineAssets
      ? gameAssets["anime/" + __value].dataURL
      : "" + assetBasePath + appConfig.folder + "anime/" + __value,
    unusedParam = new Image();
  unusedParam.crossOrigin = "anonymous";
  unusedParam.onload = function () {
    var audioSource = registryRef;
    spriteImages[soundParam].imgSprite = unusedParam;
    processQueue();
  };
  unusedParam.onerror = function () {
    var bufferError = registryRef;
    showError({
      error: "load " + event.replace(assetBasePath, ""),
      action: "reload",
    });
  };
  unusedParam.src = event;
}
function loadBonusVideo(value) {
  var registryRef = legacyDecoder,
    _value = {
      hNRcS: function (_unusedParam, __unusedParam) {
        return _unusedParam + __unusedParam;
      },
      hWTAQ: "video/",
      JXJiC: "GET",
    },
    paramValue = value[0],
    __value = "bonus/" + paramValue + "." + fileExt,
    soundParam = useInlineAssets
      ? gameAssets[__value]?.["dataURL"]
      : "" + assetBasePath + appConfig.folder + __value,
    event = value[1] + 1;
  if (isIOs && !isIOSOnMac && verCode >= 174)
    playVideo(paramValue, event, soundParam, value);
  else {
    var unusedParam = new XMLHttpRequest();
    unusedParam.onload = function () {
      var blobCreate = registryRef;
      const _unusedParam = this.response,
        __unusedParam = new Blob([_unusedParam], {
          type: _value.hNRcS(_value.hWTAQ, fileExt),
        }),
        exitParam = URL.createObjectURL(__unusedParam);
      playVideo(paramValue, event, exitParam, value);
    };
    unusedParam.onerror = function () {
      var fillStyle = registryRef;
      videoErrors.push("XHR " + __value);
      handleVideoError(value);
    };
    unusedParam.open(_value.JXJiC, soundParam);
    unusedParam.responseType = "blob";
    unusedParam.send();
  }
}
function playVideo(value, _value, paramValue, __value) {
  var registryRef = legacyDecoder,
    soundParam = {
      eJFgh: "webkit-playsinline",
    },
    event = document.createElement("video");
  event.src = paramValue;
  event.type = "video/" + fileExt;
  event.muted = true;
  event.setAttribute("playsinline", "playsinline");
  event.setAttribute(soundParam.eJFgh, "webkit-playsinline");
  event.setAttribute("muted", "");
  event.onerror = function (unusedParam) {
    var uuidLog = registryRef;
    videoErrors.push(
      "onerror " +
        value +
        "." +
        fileExt +
        " " +
        (2 == animeDensity ? "HD" : "LD"),
    );
    handleVideoError(__value);
  };
  event.oncanplaythrough = async function (unusedParam) {
    var videoSetup = registryRef;
    "NDetH" === "GzrjF"
      ? __value(() => {
          unusedParam(aj);
        })
      : ((videoPlayed = true),
        (event.oncanplaythrough = null),
        videoBoxEl.prepend(
          "<div class='video' id='video" + _value + "'></div>",
        ),
        videoBoxEl.find(".video#video" + _value).append(event),
        processQueue());
  };
  event.load();
}
var videoPlayed = false,
  videoErrors = [];
function handleVideoError(value) {
  var _value = {
    eaRTg: "mp4",
    UqYqH: "Report bug",
  };
  if (
    !videoPlayed &&
    _value.eaRTg == fileExt &&
    appConfig.format.includes("webm")
  ) {
    fileExt = "webm";
    loadBonusVideo(value);
  } else {
    var paramValue = [
        {
          txt: "Reload",
          func: () => {
            goToIndex(true);
          },
        },
      ],
      __value = videoErrors.map((soundParam) => soundParam + "[%]").join("");
    useInlineAssets &&
      !hasVersionParam &&
      paramValue.unshift({
        txt: _value.UqYqH,
        func: () => {
          openModProfile(null, __value);
        },
      });
    showError({
      error: __value,
      buttons: paramValue,
    });
    videoErrors = [];
  }
}
async function loadModConfig(value) {
  var decoder = legacyDecoder,
    _value = {
      BbqHx: "app.json",
      zuvxt: function (soundParam, event) {
        return soundParam(event);
      },
    };
  const paramValue = document.getElementById("fade-all");
  paramValue.innerHTML =
    '<div class="preload-mod"><svg class="svg-box kf-breathe"><path d="M46.1797,18.3269c-0.0698-0.0468-0.1465-0.0776-0.2218-0.1116c-0.0135-0.008-15.3828-6.3786-15.3828-6.3786c-0.3671-0.1523-0.7803-0.1523-1.1474,0c0,0-15.3673,6.3694-15.38,6.377c-0.0762,0.0342-0.1541,0.0657-0.2251,0.1133c-0.4164,0.2784-0.6665,0.7462-0.6665,1.2472l-0.0024,20.852c0,0.607,0.3657,1.1537,0.9263,1.3857l15.3453,6.3516c0.1836,0.0762,0.3789,0.1142,0.5736,0.1142c0.1949,0,0.3902-0.038,0.5738-0.1142l15.3453-6.3516c0.5604-0.2319,0.9263-0.7787,0.9263-1.3857l0.0019-20.852C46.8463,19.073,46.5962,18.6053,46.1797,18.3269z M30.0013,24.3021l-11.4233-4.728l11.4235-4.7281l11.423,4.7281L30.0013,24.3021z"/><path id="cog" d="M33.4068,41.4008c1.1468-0.6622,2.5255-0.5503,3.5392,0.1689c0.7825-0.8945,1.3934-1.9393,1.7857-3.0882c-1.1309-0.5178-1.9181-1.6565-1.9181-2.9816s0.7871-2.4638,1.9181-2.9816c-0.3923-1.1489-1.0033-2.1937-1.7857-3.0882c-1.0136,0.7192-2.3923,0.8311-3.5392,0.1689c-1.1489-0.6634-1.7417-1.9167-1.6228-3.1564c-0.5775-0.1131-1.1733-0.176-1.784-0.176s-1.2065,0.0628-1.784,0.176c0.1189,1.2397-0.4739,2.493-1.6228,3.1564c-1.1468,0.6622-2.5255,0.5503-3.5392-0.1689c-0.7825,0.8945-1.3934,1.9393-1.7857,3.0882c1.1309,0.5178,1.9181,1.6565,1.9181,2.9816s-0.7871,2.4638-1.9181,2.9816c0.3923,1.1489,1.0033,2.1937,1.7857,3.0882c1.0136-0.7192,2.3923-0.8311,3.5392-0.1689c1.1489,0.6634,1.7417,1.9167,1.6228,3.1564c0.5775,0.1131,1.1733,0.176,1.784,0.176s1.2065-0.0628,1.784-0.176C31.6651,43.3175,32.2579,42.0642,33.4068,41.4008z M26.7194,35.5c0-1.8118,1.4688-3.2806,3.2806-3.2806s3.2806,1.4688,3.2806,3.2806S31.8118,38.7806,30,38.7806S26.7194,37.3118,26.7194,35.5z"/></svg></div>';
  const __value = paramValue.querySelector(".preload-mod");
  __value.classList.add("fadeIn");
  __value.addEventListener(
    animEndEvt,
    async function () {
      var _decoder = decoder,
        soundParam = {
          pyDDL: function (unusedParam, _unusedParam) {
            return unusedParam(_unusedParam);
          },
        };
      const event = getUrlParam("v");
      await readFile({
        path: "incredimods",
        file: event + ".json",
      })
        .then((unusedParam) => {
          var verifyFrame = _decoder;
          if (!unusedParam.hasOwnProperty("data")) throw new Error();
          if (!(
            (gameAssets = unusedParam.data)["app.json"] &&
            gameAssets[_value.BbqHx].dataURL &&
            gameAssets["app.json"].dataURL.split(",").length > 1
          ))
            throw new Error();
          {
            const _unusedParam = decodeBase64(
              gameAssets["app.json"].dataURL.split(",")[1],
            );
            let __unusedParam = JSON.parse(_unusedParam);
            delete __unusedParam.folder;
            delete __unusedParam.version;
            __unusedParam.version = versionIndex;
            versionsData["v" + __unusedParam.version] = __unusedParam;
            document
              .querySelector("#fade-all .preload-mod")
              ?.["classList"]["add"]("svgChangeFill");
            value && value();
          }
        })
        .catch((unusedParam) => {
          var soloReport = _decoder;
          showError({
            error: "load " + event + ".json",
          });
        });
    },
    {
      once: true,
    },
  );
}
var MixSaver = function () {
    return (
      (this.sync = function (value) {
        isDefined(value);
      }),
      (this.save = noop),
      (this.remove = noop),
      this
    );
  },
  Storage = function () {
    var decoder = legacyDecoder,
      value = {
        cvjFY: " KB\n",
      },
      _value = this;
    return (
      (this.setItem = function (paramValue, __value, soundParam) {
        window.localStorage.setItem(paramValue, __value);
        soundParam && dataSync.save(paramValue, __value);
      }),
      (this.getItem = function (paramValue) {
        return window.localStorage.getItem(paramValue);
      }),
      (this.getAllItem = function () {
        return window.localStorage;
      }),
      (this.removeItem = function (paramValue, __value) {
        window.localStorage.removeItem(paramValue);
        __value && dataSync.remove(paramValue);
      }),
      (this.clear = function () {
        window.localStorage.clear();
      }),
      (this.weight = function () {
        var paramValue,
          __value,
          soundParam = window.localStorage,
          event = 0,
          unusedParam = "LS | --------------------------\n";
        for (__value in soundParam) {
          event += paramValue =
            2 * (soundParam[__value].length + __value.length);
          unusedParam +=
            "LS | " +
            __value.substr(0, 50) +
            " = " +
            (paramValue / 1024).toFixed(2) +
            " KB\n";
        }
        return (
          (unusedParam +=
            "LS | Total = " + (event / 1024).toFixed(2) + value.cvjFY),
          (unusedParam += "LS | --------------------------")
        );
      }),
      (this.restoreMixFromDB = function (paramValue) {
        var _decoder = decoder,
          __value = {
            HrTPy: "mix-",
            aEGrF: function (unusedParam, _unusedParam) {
              return unusedParam != _unusedParam;
            },
            ZHtmh: function (unusedParam, _unusedParam) {
              return unusedParam + _unusedParam;
            },
          },
          soundParam = paramValue || noop,
          event = getDeviceInfo();
        event.uuids = collectUuids();
        isOnline &&
          (event.uuids.length || event.guid) &&
          $.ajax({
            type: "GET",
            url: baseUrl + "ph4/api.php?q=mix-restore",
            data: event,
            dataType: "json",
            crossdomain: true,
            success: function (unusedParam) {
              var savedRef = _decoder;
              executeAudio(unusedParam);
              if ("success" == unusedParam.state) {
                _value.setTimerCall("restore");
                unusedParam.mixlist.forEach(function (error) {
                  var itemMark = savedRef;
                  error.synced = true;
                  error.online = true;
                  error.mymix = true;
                  database.deleteMix(__value.HrTPy + error.link);
                  database.deleteMix("mix-" + error.id);
                  var _paramValue = database.deleteMix("fav-" + error.link);
                  _paramValue =
                    !!database.deleteMix("fav-" + error.id) || _paramValue;
                  database.saveMix(error);
                  _paramValue && database.saveMix(error, true);
                });
                database.getAllMix().forEach(function (error) {
                  var itemValidate = savedRef;
                  error.mymix &&
                    error.online &&
                    !error.synced &&
                    (_value.removeItem("mix-" + error.link),
                    _value.removeItem("fav-" + error.link),
                    _value.removeItem("mix-" + error.id),
                    _value.removeItem("fav-" + error.id),
                    0);
                });
                var exitParam = collectUuids();
                exitParam.forEach(function (error) {
                  var pressButton = savedRef;
                  __value.aEGrF(
                    error.toUpperCase(),
                    device.uuid.toUpperCase(),
                  ) &&
                    !listContains(unusedParam.uuidlist, error, false) &&
                    (_value.removeItem("uuid-" + error, true), 0);
                });
                unusedParam.uuidlist.forEach(function (error) {
                  var uuidShare = savedRef;
                  _value.setItem(
                    __value.ZHtmh("uuid-", error.toUpperCase()),
                    "",
                    true,
                  );
                  0;
                });
                soundParam({
                  msg: "ok",
                  nb: unusedParam.mixlist.length,
                });
              } else
                soundParam({
                  msg: "bug",
                });
            },
            error: function (unusedParam) {
              var launchManage = _decoder;
              soundParam({
                msg: "error",
              });
            },
          });
      }),
      (this.setTimerCall = function (paramValue) {
        _value.setItem("timer-" + paramValue, new Date());
      }),
      (this.getTimerCall = function (paramValue) {
        return _value.getItem("timer-" + paramValue);
      }),
      (this.deleteTimerCall = function (paramValue) {
        _value.removeItem("timer-" + paramValue);
      }),
      (this.isTimerExpired = function (paramValue, __value) {
        let soundParam = _value.getItem("timer-" + paramValue);
        return (
          !soundParam ||
          new Date() - new Date(soundParam) >= 60 * __value * 1000
        );
      }),
      this
    );
  },
  Database = function () {
    var decoder = legacyDecoder,
      value = {
        TZVOc: function (paramValue, __value) {
          return paramValue(__value);
        },
        PBejW: "restore",
      },
      _value = this;
    this.saveMix = function (paramValue, __value) {
      var soundParam = !!isDefined(__value) && __value;
      if (isDefined(paramValue) && paramValue.id) {
        var event = (soundParam ? "fav-" : "mix-") + paramValue.id,
          unusedParam = jsonStringify(paramValue);
        return (storage.setItem(event, unusedParam), true);
      }
      return false;
    };
    this.deleteMix = function (paramValue) {
      if (isDefined(storage.getItem(paramValue)))
        return (storage.removeItem(paramValue, true), true);
      return false;
    };
    this.deleteMixById = function (paramValue) {
      var __value,
        soundParam = _value.getAllMix(true),
        event = _value.getAllMix(true, true);
      for (__value in soundParam)
        soundParam[__value].id == paramValue &&
          (_value.deleteMix("mix-" + soundParam[__value].id),
          _value.deleteMix("fav-" + soundParam[__value].id));
      for (__value in event)
        event[__value].id == paramValue &&
          (_value.deleteMix("fav-" + event[__value].id),
          _value.deleteMix("mix-" + event[__value].id));
    };
    this.getMix = function (paramValue) {
      return (
        !!isDefined(storage.getItem(paramValue)) &&
        parseJson(storage.getItem(paramValue))
      );
    };
    this.getAllMix = function (paramValue, __value) {
      var soundParam = !!isDefined(paramValue) && paramValue,
        event = !!isDefined(__value) && __value,
        unusedParam = [],
        _unusedParam = storage.getAllItem(),
        __unusedParam = event ? "fav-" : "mix-";
      for (var exitParam in _unusedParam)
        if (-1 != exitParam.indexOf(__unusedParam)) {
          var error = parseJson(_unusedParam[exitParam]);
          isNil(error.datedb) &&
            (error.datedb = isDefined(error.date)
              ? error.date
              : getDateTimeString());
          soundParam
            ? versionIndex &&
              error.version == versionIndex &&
              unusedParam.push(error)
            : unusedParam.push(error);
        }
      return unusedParam;
    };
    this.getMixlist = function () {
      var paramValue = _value.getAllMix(true, false);
      return _value.sortArrayMix(paramValue);
    };
    this.getFavlist = function (paramValue) {
      var __value = !!isDefined(paramValue) && paramValue,
        soundParam = _value.getAllMix(__value, true);
      return _value.sortArrayMix(soundParam);
    };
    this.sortArrayMix = function (paramValue, __value) {
      var _decoder = decoder;
      return (
        paramValue.sort(function (soundParam, event) {
          var compareDates = _decoder;
          return event.datedb > soundParam.datedb
            ? 1
            : event.datedb < soundParam.datedb
              ? -1
              : 0;
        }),
        true === __value && (paramValue = paramValue.reverse()),
        paramValue
      );
    };
    this.getLastMix = function () {
      var paramValue = _value.getAllMix(false),
        __value = paramValue.length;
      return __value > 0 ? paramValue[__value - 1] : null;
    };
    this.getLastDjName = function () {
      var paramValue = _value.getLastMix();
      return isDefined(paramValue) ? paramValue.name : "";
    };
    this.deleteAllMix = function () {
      var paramValue = storage.getAllItem();
      for (var __value in paramValue)
        (-1 == __value.indexOf("mix-") && -1 == __value.indexOf("fav-")) ||
          storage.removeItem(__value);
    };
    this.getOnlineMixIds = function () {
      var paramValue = _value.getAllMix(false),
        __value = [];
      for (var soundParam in paramValue) {
        var event = paramValue[soundParam];
        /^[0-9]+$/.test(event.id) &&
          /^[0-9]+$/.test(event.link) &&
          __value.push(event.id);
      }
      return __value;
    };
    this.getStatMixOnline = function (paramValue) {
      var _decoder = decoder,
        __value = {
          UaeSV: function (unusedParam, _unusedParam) {
            return unusedParam < _unusedParam;
          },
        },
        soundParam = _value.getOnlineMixIds(),
        event = getDeviceInfo();
      event.mixids = soundParam;
      soundParam.length
        ? $.ajax({
            type: "GET",
            url: baseUrl + "ph4/api.php?q=mix-stat",
            data: event,
            dataType: "json",
            crossdomain: true,
            success: function (unusedParam) {
              var __decoder = _decoder;
              executeAudio(unusedParam);
              if ("success" == unusedParam.state) {
                savedDates.mymix = new Date();
                var _paramValue = unusedParam.list,
                  ___value = [];
                _paramValue.forEach(function (__paramValue) {
                  var buildMix = __decoder;
                  ___value.push(parseInt(__paramValue.id));
                  var mixItem = _value.getMix("mix-" + __paramValue.link);
                  mixItem.id = __paramValue.id;
                  mixItem.newnbview = __paramValue.nbview;
                  mixItem.newnblike = __paramValue.nblike;
                  _value.saveMix(mixItem);
                });
                if (__value.UaeSV(___value.length, soundParam.length)) {
                  var exitParam = symmetricDifference(___value, soundParam);
                  for (var error of exitParam) _value.deleteMixById(error);
                }
                undefined !== paramValue && paramValue();
              }
            },
            error: function (unusedParam) {},
          })
        : undefined !== paramValue && paramValue();
    };
    this.getStatFavOnline = function (paramValue) {
      var _decoder = decoder,
        __value = {
          AZFAH: function (_unusedParam, __unusedParam) {
            return _unusedParam < __unusedParam;
          },
        },
        soundParam = _value.getFavlist(true),
        event = [];
      soundParam.forEach(function (_unusedParam) {
        var validateImage = _decoder;
        (_unusedParam.mymix && !_unusedParam.online) ||
          !isDefined(_unusedParam.id) ||
          event.push(parseInt(_unusedParam.id));
      });
      var unusedParam = getDeviceInfo();
      unusedParam.mixids = event;
      event.length
        ? $.ajax({
            type: "GET",
            url: baseUrl + "ph4/api.php?q=mix-stat",
            data: unusedParam,
            dataType: "json",
            crossdomain: true,
            success: function (_unusedParam) {
              var __decoder = _decoder;
              executeAudio(_unusedParam);
              if ("success" == _unusedParam.state) {
                savedDates.myfav = new Date();
                var __unusedParam = _unusedParam.list,
                  exitParam = [];
                __unusedParam.forEach(function (___value) {
                  var likedStats = __decoder;
                  exitParam.push(___value.id);
                  var ____value = _value.getMix("fav-" + ___value.id);
                  ____value.id = ___value.id;
                  ____value.nbview = ___value.nbview;
                  ____value.nblike = ___value.nblike;
                  _value.saveMix(____value, true);
                });
                if (__value.AZFAH(exitParam.length, event.length)) {
                  var error = symmetricDifference(exitParam, event);
                  for (var _paramValue of error)
                    _value.deleteMixById(_paramValue);
                }
                undefined !== paramValue && paramValue();
              }
            },
            error: function (_unusedParam) {},
          })
        : undefined !== paramValue && paramValue();
    };
    this.tryConnectDB = function () {
      var _decoder = decoder;
      isOnline &&
        storage.isTimerExpired(value.PBejW, 30) &&
        storage.restoreMixFromDB(function () {
          var vmCall = _decoder;
          _value.saveMixesOffline();
        });
    };
    this.deleteOldLocalMixes = function () {
      var paramValue,
        __value = _value.getFavlist();
      for (paramValue in __value) {
        var soundParam = __value[paramValue];
        soundParam.link &&
          /[0-9]/.test(soundParam.link) &&
          /[a-zA-Z]/.test(soundParam.link) &&
          _value.deleteMix("fav-" + soundParam.link);
      }
      var event = _value.getAllMix();
      for (paramValue in event) {
        {
          var unusedParam = event[paramValue];
          unusedParam.link &&
            /[0-9]/.test(unusedParam.link) &&
            /[a-zA-Z]/.test(unusedParam.link) &&
            _value.deleteMix("mix-" + unusedParam.link);
        }
      }
    };
    this.saveMixesOffline = function () {
      var paramValue = _value.getAllMix();
      if (paramValue.length)
        for (var __value in paramValue) {
          {
            var soundParam = paramValue[__value];
            /^[a-z]+$/.test(soundParam.id) && saveMixOnline(soundParam);
          }
        }
    };
    this.deleteOldLocalMixes();
  },
  ExitParam = function (value, _value, paramValue) {
    var decoder = legacyDecoder,
      __value = {
        HrJYX: function (helpers, _______value) {
          return helpers < _______value;
        },
        YIoOt: ".svg",
        xqmps: "unlock",
        ieQNL: function (helpers, _______value) {
          return helpers !== _______value;
        },
        ReKHQ: function (helpers) {
          return helpers();
        },
        JwzmX: "inprogress",
        IUXFZ: function (helpers, _______value) {
          return helpers(_______value);
        },
        FJyub: "showCircle",
        QrNAD: function (helpers, _______value) {
          return helpers && _______value;
        },
        wQkJw: function (helpers, _______value) {
          return helpers - _______value;
        },
        LDgZj: "bonus",
        NSeBv: "canvas-bt-bonus-",
      },
      soundParam,
      event = this,
      unusedParam = _value,
      _unusedParam = value + 1,
      __unusedParam = $("#bt-bonus-" + _unusedParam),
      exitParam = __unusedParam.find(".quarter"),
      error = $(".circle", __unusedParam),
      _paramValue = $("#box-video .video#video" + _unusedParam),
      ___value = $("#box-video .video#video" + _unusedParam + " video")[0],
      __paramValue = false,
      _isPlaying = false,
      ____value = new AudioChannel(__value.LDgZj + _unusedParam),
      _____value = new AudioChannel("predrop" + _unusedParam),
      sound = paramValue.snd,
      options = paramValue.predrop,
      codes = toIntArray(unusedParam.code),
      _error = codes.length,
      ___unusedParam = [],
      timestamp = 0,
      currentTime = 0;
    this.$div = _paramValue;
    this.tabSVG = ___unusedParam;
    this.video = ___value;
    this.found = false;
    this.unlock = false;
    event.cntCode = 0;
    event.nbLoop = unusedParam.loop;
    event.sound = ____value;
    this.init = function () {
      var helpers = appConfig.version,
        unlockedMax = storage.getItem("v" + helpers + "-bonus-complete") || 0;
      0 == event.getId() || event.getId() <= unlockedMax
        ? event.unlockme()
        : event.lockme();
      for (var index = 0; __value.HrJYX(index, _error); index++) {
        var item = {
          obj: $(".svg.q" + (index + 1), exitParam),
          col: $(".svg.q" + (index + 1) + " svg", exitParam).css("fill"),
        };
        ___unusedParam.push(item);
      }
      event.modeTouch();
    };
    this.reinit = function () {
      event.hideLoader();
      __unusedParam.removeClass("inprogress found bounce");
      exitParam.find(__value.YIoOt).removeClass("directshow show hide");
      event.found = false;
      event.inprogress = false;
      event.cntCode = 0;
      event.modeTouch();
    };
    this.modeTouch = function () {
      var helpers = {
        hBCdb: function (callback, arg) {
          return callback(arg);
        },
      };
      __unusedParam.off().on(events.down, event.touchStart);
    };
    this.modeClick = function () {
      __unusedParam.off().on(events.down, event.launchVideo);
    };
    this.unlockme = function () {
      __unusedParam.addClass("unlock");
      this.unlock = true;
    };
    this.lockme = function () {
      __unusedParam.removeClass(__value.xqmps);
      this.unlock = false;
    };
    this.getId = function () {
      return _unusedParam - 1;
    };
    this.getCode = function () {
      return codes;
    };
    var loaderZoneEl = __unusedParam.find(".box-loader .zone"),
      ______value = loaderZoneEl.find(".loader"),
      barEl = loaderZoneEl.find(".bar"),
      isLoading = false;
    this.showLoader = function () {
      isLoading = true;
      ______value.addClass("show");
      barEl.css({
        "animation-duration":
          roundToDecimals(getAnimDuration() / 1000, 2) + "s",
      });
      barEl.addClass("progress");
    };
    this.hideLoader = function () {
      isLoading &&
        ((isLoading = false),
        ______value.removeClass("show"),
        barEl.removeClass("progress"));
    };
    var _player = new LoaderRing(__value.NSeBv + _unusedParam);
    _player.init(43, 43, 1, 35, 16);
    this.playPredrop = function (helpers) {
      helpers = isDefined(helpers) ? helpers : 0;
      _____value.prepare(options, 0);
      _____value.play(helpers, true);
      _isPlaying = true;
    };
    this.stopPredrop = function () {
      if (__value.ieQNL("LYsVU", "LYsVU")) return _value.hasClass("show");
      else
        _isPlaying &&
          ("IvkXh" === "IvkXh"
            ? (_____value.stop(true), (_isPlaying = false))
            : (paramValue.$icon.off(),
              __value.$popup.find("#bt-more-info").off()));
    };
    this.hasCode = function (helpers) {
      return -1 != codes.indexOf(helpers);
    };
    this.checkCode = function (helpers, isShow) {
      var idx = codes.indexOf(helpers);
      idx > -1 && (isShow ? event.showQuarter(idx) : event.hideQuarter(idx));
    };
    this.showQuarter = function (helpers) {
      var ________value = {
        wiTvx: "show",
      };
      event.cntCode++;
      var quarterEl = ___unusedParam[helpers].obj,
        _______value = ___unusedParam[helpers].col;
      event.cntCode == _error && event.unlock && event.hasBeenFound();
      1 == event.cntCode &&
        ((event.inprogress = true), __unusedParam.addClass("inprogress"));
      error.addClass("show").one(animEndEvt, function (evt) {
        $(evt.target).removeClass(________value.wiTvx);
      });
      error.css({
        "border-color": _______value,
      });
      quarterEl.removeClass("hide").addClass("directshow show");
    };
    this.hideQuarter = function (helpers) {
      var self = decoder,
        quarterEl = ___unusedParam[helpers].obj;
      event.unlock
        ? quarterEl.addClass("hide").one(animEndEvt, function (evt) {
            var element = self;
            $(evt.target).removeClass("directshow show hide");
          })
        : quarterEl.removeClass("directshow show hide");
      event.cntCode == _error && (stopVideoOnError(), this.notFoundAnymore());
      event.cntCode--;
      event.cntCode < 0 && (event.cntCode = 0);
      0 == event.cntCode &&
        ((event.inprogress = false), __unusedParam.removeClass(__value.JwzmX));
    };
    this.hideClock = function () {
      _player.stop(true);
    };
    this.render = function () {
      _player.render();
    };
    this.hasBeenFound = function () {
      "gppSN" !== "tsqij"
        ? (!isReplay &&
            (__unusedParam.addClass("found bounce"), showBonusUnlock()),
          event.modeClick(),
          (event.found = true))
        : paramValue(__value);
    };
    this.notFoundAnymore = function () {
      isReplay || __unusedParam.removeClass("found bounce");
      event.found = false;
      event.hideClock();
      event.hideLoader();
      event.modeTouch();
    };
    this.touchStart = function (helpers) {
      helpers.preventDefault();
      if (event.unlock)
        !isVideoPlaying &&
          ("Lvagc" !== "gwVKH"
            ? ((soundParam = ~helpers.type.indexOf("touch")
                ? __unusedParam
                : bodyEl).on(events.up, event.touchEnd),
              (timestamp = getTimestamp()),
              updateTrackSelection(_unusedParam))
            : ((soundParam = false),
              event.isOpen() &&
                unusedParam({
                  error: "load modio " + _unusedParam,
                })));
      else showFindPrevBonusPopup();
    };
    this.touchEnd = function (helpers) {
      helpers.preventDefault();
      soundParam.off(events.up, event.touchEnd);
      delayReveal(timestamp);
    };
    this.launchVideo = function () {
      var self = decoder;
      if (__value.QrNAD(!_isVideoPlaying, !isVideoPlaying)) {
        var helpers = !appConfig.bonusloopA || isBonusLoop;
        if (!isWatchMode && msUntilLoopEnd() < 500 && helpers);
        else {
          0;
          event.modeTouch();
          event.showLoader();
          soundEngine.xmlAction("bonus", event);
          selectTrack(_unusedParam);
          __unusedParam.removeClass("bounce");
          error.addClass("showCircle").one(animEndEvt, function (evt) {
            var scope = self;
            $(evt.target).removeClass(__value.FJyub);
          });
          event.prepareVideo(1);
        }
      }
    };
    this.prepareVideo = function (helpers) {
      ___value.error && ___value.load();
      currentTime = (appConfig.looptime * __value.wQkJw(helpers, 1)) / 1000;
      ___value.currentTime = currentTime;
    };
    this.videoPlaying = function () {};
    this.videoEnded = function () {};
    this.play = function () {
      var self = decoder;
      0;
      __paramValue = true;
      _isPlaying = false;
      __unusedParam.addClass("playing");
      event.hideLoader();
      _player.start(loopTime * event.nbLoop, false);
      ____value.prepare(sound);
      ____value.play(currentTime);
      _paramValue.addClass("show");
      ___value
        .play()
        .then(function () {
          var element = self;
          isPaused && ___value.pause();
        })
        .catch((helpers) => {
          throw new Error(helpers);
        });
    };
    this.stop = function () {
      __unusedParam.removeClass("playing");
      isPlaying && event.found && event.modeClick();
      __paramValue && (____value.stop(true), _player.stop(true));
      event.stopPredrop();
      0;
      __paramValue = false;
      _paramValue.removeClass("show");
      ___value.pause();
    };
    this.pause = function () {
      __paramValue && ___value.pause();
      _player.pause();
    };
    this.resume = function () {
      __paramValue && ___value.play();
      _player.resume();
    };
    this.init();
  },
  LoaderRing = function (value) {
    var decoder = legacyDecoder,
      _value = {
        ktELO: function (_error, ___unusedParam) {
          return _error - ___unusedParam;
        },
        DccCa: function (_error, ___unusedParam) {
          return _error > ___unusedParam;
        },
        PpSQX: function (_error, ___unusedParam) {
          return _error - ___unusedParam;
        },
        gMRnC: function (_error, ___unusedParam) {
          return _error * ___unusedParam;
        },
        pqhKx: function (_error, ___unusedParam) {
          return _error + ___unusedParam;
        },
        fUkpD: function (_error, ___unusedParam) {
          return _error == ___unusedParam;
        },
        MLFNl: function (_error, ___unusedParam) {
          return _error == ___unusedParam;
        },
      },
      paramValue,
      __value,
      soundParam,
      event,
      unusedParam,
      _unusedParam,
      __unusedParam,
      exitParam,
      error,
      _paramValue,
      ___value,
      __paramValue = this,
      _ctx = $("#" + value)[0].getContext("2d"),
      ____value = 2 * Math.PI,
      _____value = Math.PI / 2,
      isStarted = false,
      options = false,
      pausedAt = 0;
    this.start = function (_error, ___unusedParam) {
      exitParam = isDarkMode() ? "#CCCCCC" : "#5A5A5A";
      _ctx.strokeStyle = exitParam;
      isStarted = true;
      options = false;
      ___value = ___unusedParam;
      _paramValue = 100 / _error;
      error = getTimestamp();
    };
    this.stop = function (_error) {
      {
        isStarted = false;
        if (_error) __paramValue.clear();
        else {
          options = true;
          paramValue = ___value ? 0 : 1;
        }
      }
    };
    this.pause = function () {
      pausedAt = getTimestamp();
    };
    this.resume = function () {
      var _error = getTimestamp() - pausedAt;
      error += _error;
    };
    this.render = function () {
      if (isStarted || options) {
        if (isStarted) {
          var _error = getTimestamp() - error;
          __value = (_error * _paramValue) / 100;
        } else options && (__value += 0.2 * _value.ktELO(paramValue, __value));
        __value < 0.001 && (__value = 0.001);
        _value.DccCa(__value, 0.999) && (__value = 0.999);
        var ___unusedParam = ___value
            ? -_____value
            : ____value * __value - _____value,
          endAngle = ___value ? ____value * __value - _____value : -_____value;
        __paramValue.clear();
        _ctx.beginPath();
        _ctx.arc(
          soundParam,
          event,
          _unusedParam,
          ___unusedParam,
          endAngle,
          false,
        );
        _ctx.stroke();
        options &&
          (0.001 == __value || 0.999 == __value) &&
          ((options = false), __paramValue.clear());
      }
    };
    this.clear = function () {
      _ctx.clearRect(
        _value.PpSQX(soundParam, _unusedParam) - __unusedParam / 2,
        event - _unusedParam - __unusedParam / 2,
        _value.gMRnC(2, _unusedParam) + __unusedParam,
        _value.pqhKx(_value.gMRnC(2, _unusedParam), __unusedParam),
      );
    };
    this.init = function (
      _error,
      ___unusedParam,
      alpha,
      radius,
      lineWidth,
      ______value,
    ) {
      soundParam = null == _error ? 0 : _error;
      event = _value.fUkpD(null, ___unusedParam) ? 0 : ___unusedParam;
      unusedParam = null == alpha ? 1 : alpha;
      _unusedParam = _value.MLFNl(null, radius) ? 18 : radius;
      __unusedParam = null == lineWidth ? 6 : lineWidth;
      exitParam = null == ______value ? "#FFFFFF" : ______value;
      _ctx.lineWidth = __unusedParam;
      _ctx.strokeStyle = exitParam;
      _ctx.globalAlpha = unusedParam;
    };
  },
  ProgressBar = function (value, _value, paramValue) {
    var decoder = legacyDecoder,
      __value = {
        IppRH: "open",
        quZZn: function (callback, options) {
          return callback(options);
        },
        PCKzf: function (callback, options, arg) {
          return callback(options, arg);
        },
        jmEAg: "replayTime",
        lnPto: "stop",
        ygkwn: function (num, options) {
          return num / options;
        },
        mIBDb: function (num, options) {
          return num / options;
        },
        pBEEc: function (callback, options, data) {
          return callback(options, data);
        },
        TAPGk: function (num, options) {
          return num + options;
        },
        CLZiW: "#reading-buffer",
      },
      soundParam,
      event = this,
      unusedParam = $(value),
      _unusedParam = $(__value.CLZiW, unusedParam),
      __unusedParam = cntRecord.find("#t-spent"),
      exitParam = cntRecord.find("#t-duration"),
      error = "00:00",
      _paramValue = false,
      ___value = 0,
      __paramValue = "record",
      _ctx = formatTime(appConfig.looptime * appConfig.recmaxloop),
      ____value = 0,
      _____value = 0;
    this.minLoop = _value;
    this.maxLoop = paramValue;
    this.maxTime = 0;
    this.cntLoop = 0;
    this.bonusList = [];
    this.onLoopsFinished = noop;
    this.onLooping = noop;
    this.isFinished = function () {
      return this.cntLoop == this.maxLoop;
    };
    this.isLastLoop = function () {
      return this.cntLoop + 1 == this.maxLoop;
    };
    this.open = function (mode, options) {
      return (
        (__paramValue = mode),
        event.createRecordBlock(options),
        (event.cntLoop = 0),
        (event.maxTime =
          "record" == __paramValue
            ? _ctx
            : formatTime(event.maxLoop * appConfig.looptime)),
        _unusedParam.css({
          transform: "scaleX(0)",
        }),
        (error = "00:00"),
        __unusedParam.text(error),
        exitParam.text(" / " + event.maxTime),
        (____value = 0),
        (_____value = 100 / progressBar.maxLoop),
        unusedParam.addClass(__value.IppRH),
        cntRecord.addClass("fadeIn"),
        dispatchAppEvent("replayTime", {
          state: "open",
          spent: error,
          duration: event.maxTime,
        }),
        event
      );
    };
    this.close = function () {
      var self = decoder;
      return (
        (event.onLoopsFinished = noop),
        (event.onLooping = noop),
        removeClassAnimated(unusedParam, "open", "transform", function () {
          var scope = self;
          _unusedParam.removeClass("progress");
          _unusedParam.css({
            transform: "scaleX(0)",
          });
          __value.quZZn($, "#reading-marker").empty();
          $("#reading-marker-bonus").empty();
          event.bonusList = [];
        }),
        cntRecord.removeClass("fadeIn cssdelay"),
        event
      );
    };
    this.start = function () {
      return (
        (_paramValue = true),
        (event.cntLoop = 0),
        (___value = 0),
        event.render(),
        (____value = Math.floor(___value + soundParam) / event.maxLoop),
        _unusedParam.css({
          transform: "scaleX(" + ____value / 100 + ")",
          "animation-duration":
            roundToDecimals((event.maxLoop * appConfig.looptime) / 1000, 2) +
            "s",
        }),
        _unusedParam.addClass("progress"),
        __value.PCKzf(dispatchAppEvent, __value.jmEAg, {
          state: "start",
          spent: error,
          duration: event.maxTime,
        }),
        event
      );
    };
    this.stop = function () {
      return (
        (_paramValue = false),
        dispatchAppEvent("replayTime", {
          state: __value.lnPto,
          spent: error,
          duration: event.maxTime,
        }),
        event
      );
    };
    this.froze = function () {
      _unusedParam.addClass("froze");
    };
    this.seek = function (count) {
      event.cntLoop = count;
      _unusedParam.removeClass("progress");
      restartAnimation(_unusedParam[0]);
      _unusedParam.css({
        transform: "scaleX(" + (_____value * event.cntLoop) / 100 + ")",
      });
      event.render();
    };
    this.unfroze = function () {
      _unusedParam.css({
        transform:
          "scaleX(" + __value.ygkwn(_____value * event.cntLoop, 100) + ")",
        "animation-duration":
          roundToDecimals(
            __value.mIBDb(
              (event.maxLoop - event.cntLoop) * appConfig.looptime,
              1000,
            ),
            2,
          ) + "s",
      });
      _unusedParam.removeClass("froze").addClass("progress");
    };
    this.openBig = function () {
      "MgJzJ" === "gQTrG"
        ? (paramValue.createEvent("TouchEvent"), (__value = true))
        : unusedParam.addClass("seeking");
    };
    this.openNormal = function () {
      unusedParam.removeClass("seeking");
    };
    this.loop = function () {
      return (
        event.cntLoop++,
        (___value += soundParam),
        event.isFinished()
          ? event.onLoopsFinished && event.onLoopsFinished()
          : event.onLooping && event.onLooping(),
        event
      );
    };
    this.render = function () {
      if (_paramValue) {
        soundParam = posPercent;
        var timeText = formatTime(loopElapsedMs() + loopTime * event.cntLoop);
        error != timeText &&
          ((error = timeText),
          __unusedParam.text(error),
          __value.pBEEc(dispatchAppEvent, "replayTime", {
            state: "render",
            spent: error,
            duration: event.maxTime,
          }));
      }
    };
    this.createRecordBlock = function (renderMarkers) {
      var _error =
          "record" == __paramValue ? "#D20A0A" : hasMix ? "#2C86FE" : "#36B460",
        ___unusedParam =
          "record" == __paramValue
            ? roundToDecimals(event.minLoop / event.maxLoop, 2)
            : 0;
      $("#reading-block", unusedParam).css({
        transform: __value.TAPGk("scale(" + ___unusedParam, ", 1)"),
      });
      $(cntRecord).css({
        color: _error,
      });
      _unusedParam.css({
        "background-color": _error,
      });
      if (true === renderMarkers) {
        var markersHtml = "",
          stepPct = 100 / event.maxLoop,
          index = 0;
        for (index = 0; index < event.maxLoop; index++)
          markersHtml +=
            "<div class='marker' style='left:" + stepPct * index + "%'></div>";
        $("#reading-marker").html(markersHtml);
        markersHtml = "";
        0;
        for (index = 0; index < event.bonusList.length; index++) {
          markersHtml +=
            "<div class='marker' style='left:" +
            stepPct * event.bonusList[index].loopIndex +
            "%; width:" +
            stepPct +
            "%'></div>";
        }
        $("#reading-marker-bonus").html(markersHtml);
      }
    };
    this.createRecordBlock();
  },
  Ticker = function (value) {
    var _value,
      paramValue = value || noop,
      __value = false;
    function soundParam(event) {
      paramValue();
      _value = requestAnimationFrame(soundParam);
    }
    this.start = function () {
      !__value && ((__value = true), soundParam());
    };
    this.stop = function () {
      __value && ((__value = false), cancelAnimationFrame(_value));
    };
  },
  spinnerLoader = {
    $bt: null,
    $svg: null,
    xlink: "",
    add: function (value) {
      isDefined(value) &&
        ((this.$bt = value),
        (this.$svg = this.$bt.find("svg use")),
        this.$svg.length > 0 &&
          ("gKMwk" === "vzKSL"
            ? (a8(), a9.close())
            : ((this.xlink = this.$svg.attr("xlink:href")),
              this.$svg.attr("xlink:href", "#ic-loader"))),
        this.$bt.addClass("spin"));
    },
    reset: function () {
      isDefined(this.$bt) && this.$bt.removeClass("spin");
      isDefined(this.$svg) &&
        this.$svg.length > 0 &&
        this.$svg.attr("xlink:href", this.xlink);
      this.$bt = null;
      this.$svg = null;
      this.xlink = "";
    },
  };
function attachSpinner(value) {
  var registryRef = legacyDecoder,
    _value = {
      XLScu: "xlink:href",
      uGjyP: "ANOdw",
      ZrJlm: "ontouch",
    },
    paramValue = value,
    __value = paramValue.find("svg"),
    soundParam = __value.find("use"),
    event = soundParam.attr("xlink:href"),
    unusedParam = false,
    _unusedParam = false;
  return (
    (paramValue.addSpinner = function () {
      var scope = registryRef;
      return (
        !unusedParam &&
          ((unusedParam = true),
          soundParam.attr(_value.XLScu, "#ic-loader"),
          __value.addClass("spin")),
        paramValue
      );
    }),
    (paramValue.removeSpinner = function () {
      var scope = registryRef;
      if ("ANOdw" === _value.uGjyP)
        return (
          unusedParam &&
            ((unusedParam = false),
            soundParam.attr("xlink:href", event),
            __value.removeClass("spin")),
          paramValue
        );
      else {
        paramValue.stop(true);
        __value = false;
      }
    }),
    (paramValue.addTouchAnimation = function () {
      var self = registryRef;
      return (
        _unusedParam && paramValue.removeClass("ontouch").get(0).offsetHeight,
        (_unusedParam = true),
        paramValue
          .addClass("ontouch")
          .one(animEndEvt, function (__unusedParam) {
            var scope = self;
            paramValue.removeClass(_value.ZrJlm);
            _unusedParam = false;
          }),
        paramValue
      );
    }),
    paramValue
  );
}
function CanvasCapture(value) {
  var registryRef = legacyDecoder,
    _value,
    paramValue = this;
  return (
    (this.id = value),
    (this.div = document.getElementById(value)),
    (this.context = this.div.getContext("2d")),
    (this.saveImage = function () {
      var scope = registryRef;
      try {
        _value = paramValue.context.getImageData(
          0,
          0,
          paramValue.div.width,
          paramValue.div.height,
        );
      } catch (__value) {}
    }),
    (this.showImage = function () {
      var scope = registryRef;
      _value &&
        (paramValue.clear(), paramValue.context.putImageData(_value, 0, 0));
    }),
    (this.clear = function () {
      var scope = registryRef;
      paramValue.context.clearRect(
        0,
        0,
        paramValue.div.width,
        paramValue.div.height,
      );
    }),
    this
  );
}
var modLoadQueue = [],
  prevLoadQueue = [],
  modIndex = -1,
  focusIndex = -1,
  formFields = null,
  pendingFocusEl = null;
function bindKeyboardEvents() {
  unbindKeyboardEvents();
  document.addEventListener("keydown", onKeyDown, false);
  $(document).on(events.down, clearFocusList);
}
function unbindKeyboardEvents() {
  document.removeEventListener("keydown", onKeyDown, false);
  $(document).off(events.down, clearFocusList);
}
function onKeyDown(value) {
  var _value = {
      ilxqk: function (__value, soundParam) {
        return __value + soundParam;
      },
      hFAGK: function (__value, soundParam) {
        return __value === soundParam;
      },
      xeTYa: "kmwyu",
    },
    paramValue = value.key.toLowerCase();
  if (value.shiftKey && 9 == value.keyCode);
  else {
    9 == value.keyCode && value.preventDefault();
    27 == value.keyCode && value.preventDefault();
    38 == value.keyCode && value.preventDefault();
    40 == value.keyCode && value.preventDefault();
    if (!$("input").is(":focus")) {
      if (_value.hFAGK("kmwyu", _value.xeTYa)) {
        13 == value.keyCode && value.preventDefault();
        37 == value.keyCode && value.preventDefault();
        39 == value.keyCode && value.preventDefault();
      } else return _value.ilxqk(this.cntLoop, 1) == this.maxLoop;
    }
    navigateByKey(paramValue);
  }
}
function navigateByKey(value) {
  var registryRef = legacyDecoder,
    _value = {
      AIfid: function (soundParam, event) {
        return soundParam + event;
      },
      dYLCW: function (soundParam, event) {
        return soundParam(event);
      },
      uZhnQ: ".img",
      NudyB: function (soundParam, event) {
        return soundParam !== event;
      },
      cDfBH: "input[type=text]",
      Rczci: function (soundParam, event, _unusedParam) {
        return soundParam(event, _unusedParam);
      },
      lDGdW: "mix",
      WjJfJ: "bonus",
      UkVAL: "HVlKU",
      IiRUE: "action",
      VbWzX: function (soundParam) {
        return soundParam();
      },
      UVQYc: ":focus",
      uAdnr: function (soundParam, event) {
        return soundParam == event;
      },
      rmiUP: "#pop-info #pop-merch .bt",
      npewJ: "tab-language",
      HzTSH: "#pop-param #pop-setting .bt-onoff, #pop-param #pop-setting .bt",
      eucYW: "modlist",
      EUWoi: ".bt:not(.icon)",
      Uqgwg: function (soundParam, event) {
        return soundParam == event;
      },
      JZEnI: function (soundParam, event) {
        return soundParam == event;
      },
    };
  if (lockAllEl.hasClass("show") || "0" != fadeAllEl.css("opacity"))
    return false;
  if (" " != value && isAppMode && isGameOpen && isPaused) return false;
  if ("escape" == value) {
    $("input").is(":focus") && hideKeyboard();
    if (
      (formFields && formFields.length) ||
      (messagePopup && messagePopup.isOpen())
    ) {
      if ("mlHcM" === _value.UkVAL) {
        paramValue /= 1024;
        __value++;
      } else return (clearFocusList(), false);
    }
    if (exitMenuPopup && exitMenuPopup.isOpen()) exitMenuPopup.close();
    else {
      if (infoPopup && infoPopup.isOpen()) infoPopup.close();
      else {
        if (popupManager && popupManager.isOpen())
          popupManager.$popup.hasClass(_value.IiRUE) ||
          popupManager.$popup.hasClass("action-back")
            ? popupManager.$icon.trigger(events.down)
            : popupManager.close();
        else {
          if (settingsPopup && settingsPopup.isOpen()) settingsPopup.close();
          else {
            if (switchPopup && switchPopup.isOpen()) switchPopup.close();
            else {
              if (
                tabsPanel &&
                tabsPanel.isOpen() &&
                tabsPanel.is(":visible") &&
                !lineEl
              )
                tabsPanel.close();
              else {
                if (
                  tabsPanel &&
                  tabsPanel.isOpen() &&
                  tabsPanel.is(":visible") &&
                  lineEl
                ) {
                  pendingFocusEl = lineEl;
                  lineEl.trigger(events.down).trigger(events.up);
                } else openExitMenu();
              }
            }
          }
        }
      }
    }
    return false;
  }
  if ("tab" == value && $("input").is(":focus"))
    return (hideKeyboard(), focusNextItem(), false);
  if ("enter" == value && formFields && formFields.length) {
    if ($("input").is(_value.UVQYc)) {
      hideKeyboard();
      focusNextItem();
      ("text" == formFields[0].type || "email" == formFields[0].type) &&
        formFields.focus();
    } else activateFocusedItem();
    return false;
  }
  if (" " == value && isGameOpen && isPlaying)
    return (clockBtnEl.trigger(events.down), false);
  if (
    !$("input").is(":focus") &&
    ["tab", "arrowright", "arrowdown", "arrowleft", "arrowup"].some((event) =>
      value.includes(event),
    )
  ) {
    modLoadQueue = [];
    if (messagePopup && messagePopup.isOpen())
      $("#pop-dialog .bt").each(function (event) {
        var scope = registryRef;
        modLoadQueue.push({
          toFocus: $(this),
        });
      });
    else {
      if (exitMenuPopup && exitMenuPopup.isOpen()) {
        exitMenuPopup.$popup.find(".bt:not(.icon)").each(function (event) {
          var scope = registryRef;
          modLoadQueue.push({
            toFocus: $(this),
          });
        });
        modLoadQueue.push({
          toFocus: exitMenuPopup.$icon,
        });
      } else {
        if (infoPopup && infoPopup.isOpen()) {
          $("#pop-info .box-tab .tab").each(function (event) {
            var scope = registryRef;
            modLoadQueue.push({
              toFocus: $(this),
            });
          });
          if ("tab-follow" == infoPopup.$popup.find(".tab.active").attr("id"))
            $("#pop-info #pop-follow .bt").each(function (event) {
              var scope = registryRef;
              modLoadQueue.push({
                toFocus: $(this),
              });
            });
          else
            _value.uAdnr(
              "tab-merch",
              infoPopup.$popup.find(".tab.active").attr("id"),
            ) &&
              ($(_value.rmiUP).each(function (event) {
                var scope = registryRef;
                modLoadQueue.push({
                  toFocus: $(this),
                });
              }),
              modLoadQueue.push({
                toFocus: $("#pop-info #pop-merch #img-shop"),
              }));
        } else {
          if (
            popupManager &&
            popupManager.isOpen() &&
            "safe-code" == popupManager.getName()
          ) {
            popupManager.$popup.find(".bt:not(.icon)").each(function (event) {
              modLoadQueue.push({
                toFocus: $(this),
              });
            });
            modLoadQueue.push({
              toFocus: popupManager.$icon,
            });
          } else {
            if (
              popupManager &&
              popupManager.isOpen() &&
              "convert-mix" == popupManager.getName()
            ) {
              var paramValue = popupManager.$popup.find("#bt-save-file");
              modLoadQueue.push({
                toFocus: paramValue,
                onEnter: function () {
                  var scope = registryRef;
                  paramValue[0].click();
                },
              });
              modLoadQueue.push({
                toFocus: popupManager.$icon,
              });
            } else {
              if (popupManager && popupManager.isOpen()) {
                popupManager.$popup
                  .find(".formzone .formline:visible input")
                  .each(function (event) {
                    var self = registryRef,
                      _unusedParam = $(this);
                    modLoadQueue.push({
                      toFocus: _unusedParam,
                      onEnter: function () {
                        var scope = self;
                        _unusedParam.focus();
                        "text" == _unusedParam[0].type &&
                          _unusedParam[0].setSelectionRange(
                            _unusedParam.val().length,
                            _unusedParam.val().length,
                          );
                      },
                    });
                  });
                modLoadQueue.push({
                  toFocus: popupManager.$popup.find(".bt-onofftext"),
                });
                popupManager.$popup.find(".bt").each(function (event) {
                  var scope = registryRef;
                  modLoadQueue.push({
                    toFocus: $(this),
                  });
                });
              } else {
                if (settingsPopup && settingsPopup.isOpen()) {
                  $("#pop-param .box-tab .tab").each(function (event) {
                    modLoadQueue.push({
                      toFocus: $(this),
                    });
                  });
                  "tab-tuto" ==
                  settingsPopup.$popup.find(".tab.active").attr("id")
                    ? $("#pop-param #pop-tuto .bt").each(function (event) {
                        var scope = registryRef,
                          _unusedParam = {
                            rNhGp: function (__unusedParam, ___unusedParam) {
                              return _value.AIfid(
                                __unusedParam,
                                ___unusedParam,
                              );
                            },
                            UybtP: function (__unusedParam, ___unusedParam) {
                              return __unusedParam + ___unusedParam;
                            },
                          };
                        "EUkwI" === "FEEYw"
                          ? ((av.soundA = aw.name + "_a"),
                            (ax.soundB = ay.uniqsnd
                              ? _unusedParam.rNhGp(az.name, "_a")
                              : _unusedParam.UybtP(aA.name, "_b")),
                            (aB.anime = _unusedParam.UybtP(aC.name, ".png")),
                            (aD.animeData = aE.name + ".json"))
                          : modLoadQueue.push({
                              toFocus: $(this),
                            });
                      })
                    : _value.npewJ ==
                        settingsPopup.$popup.find(".tab.active").attr("id")
                      ? $("#pop-param #pop-language .bt").each(
                          function (event) {
                            modLoadQueue.push({
                              toFocus: $(this),
                            });
                          },
                        )
                      : "tab-setting" ==
                          settingsPopup.$popup.find(".tab.active").attr("id") &&
                        $(_value.HzTSH).each(function (event) {
                          var scope = registryRef;
                          modLoadQueue.push({
                            toFocus: $(this),
                          });
                        });
                } else {
                  if (switchPopup && switchPopup.isOpen())
                    $("#pop-switch .vicon:not(.open)").each(function (event) {
                      var self = registryRef;
                      modLoadQueue.push({
                        toFocus: $(this).find(_value.uZhnQ),
                        onEnter: () => {
                          var item = self;
                          $(this).trigger(events.up);
                        },
                      });
                    });
                  else {
                    if (
                      tabsPanel &&
                      tabsPanel.isOpen() &&
                      tabsPanel.is(":visible")
                    ) {
                      if (lineEl)
                        lineEl.find(".box-action .bt").each(function (event) {
                          modLoadQueue.push({
                            toFocus: $(this),
                          });
                        });
                      else {
                        $(".tabbox .tab", tabsPanel).each(function (event) {
                          modLoadQueue.push({
                            toFocus: $(this),
                          });
                        });
                        var __value = $(".pagebox.show", tabsPanel);
                        __value
                          .find(".tab-filter:visible")
                          .find(".bt")
                          .each(function (event) {
                            var scope = registryRef;
                            modLoadQueue.push({
                              toFocus: $(this),
                            });
                          });
                        __value.find(".formline input[type=text]").length &&
                          (modLoadQueue.push({
                            toFocus: __value.find(".formline input[type=text]"),
                            onEnter: function () {
                              var scope = registryRef;
                              __value.find(".formline input").focus();
                            },
                          }),
                          modLoadQueue.push({
                            toFocus: __value.find(".bt.search"),
                          }));
                        _value.eucYW === tabsPanel.attr("id") &&
                          modLoadQueue.push({
                            toFocus: tabsPanel.find("input[type=text]"),
                            onEnter: function () {
                              var self = registryRef,
                                event = {
                                  XjRlE: "animateFadeOut",
                                };
                              if (_value.NudyB("DNAoq", "DNAoq")) {
                                if (az.hasClass("visible")) {
                                  aN.removeClass().addClass("show");
                                  aO[0].offsetHeight;
                                  if (aP.hasClass("bottomSlide")) {
                                    aZ.removeClass("bottomSlide");
                                    b0.one(b1, function () {
                                      var scope = self;
                                      b5.addClass("animateFadeOut").one(b6, b7);
                                    });
                                  } else aW.addClass(event.XjRlE).one(aX, aY);
                                } else aM();
                              } else tabsPanel.find(_value.cDfBH).focus();
                            },
                          });
                        tabsPanel.$scrollbox
                          .find(".boxline .line")
                          .each(function (event) {
                            var scope = registryRef;
                            {
                              var _unusedParam = $(this);
                              modLoadQueue.push({
                                toFocus: _unusedParam,
                                onEnter: function () {
                                  _unusedParam
                                    .trigger(events.down)
                                    .trigger(events.up);
                                },
                              });
                            }
                          });
                      }
                    } else {
                      if (isAppMode)
                        isAppMode && !isGameOpen
                          ? $("#home .bt").each(function (event) {
                              var scope = registryRef;
                              "kAjdr" !== "kAjdr"
                                ? (paramValue.setItem("visit_modlist", true),
                                  __value())
                                : modLoadQueue.push({
                                    toFocus: $(this),
                                  });
                            })
                          : isAppMode &&
                            isGameOpen &&
                            ($("#game #box-top #box-bt").hasClass("open")
                              ? $("#game #box-bt1 .bt").each(function (event) {
                                  modLoadQueue.push({
                                    toFocus: $(this),
                                  });
                                })
                              : modLoadQueue.push(
                                  {
                                    toFocus: $(
                                      "#game #box-top #box-bt #bt-tool",
                                    ),
                                  },
                                  {
                                    toFocus: $(
                                      "#game #box-top #box-bt #bt-clock",
                                    ),
                                  },
                                  {
                                    toFocus: $("#game #box-bottom #bt-save"),
                                  },
                                  {
                                    toFocus: $("#game #box-bottom #bt-like"),
                                  },
                                ));
                      else {
                        $("#page-splash .bt").each(function (event) {
                          var scope = registryRef;
                          "GkETl" !== "GkETl"
                            ? ((ak = false),
                              aq.start(),
                              (av.onLoopsFinished = () => {
                                aB();
                              }),
                              (ax.onLooping = () => {
                                var scopeAlias = scope;
                                aB.loop();
                              }),
                              az.start(),
                              aA(_value.lDGdW, "start_recording"))
                            : modLoadQueue.push({
                                toFocus: $(this),
                              });
                        });
                        $("#page-splash #sp-select .vicon:not(.open)").each(
                          function (event) {
                            var scope = registryRef;
                            modLoadQueue.push({
                              toFocus: $(this).find(".img"),
                              onEnter: () => {
                                $(this).trigger(events.up);
                              },
                            });
                          },
                        );
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  if (
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "backspace"].some(
      (event) => value.includes(event),
    )
  ) {
    if (
      !popupManager ||
      !popupManager.isOpen() ||
      "safe-code" != popupManager.getName()
    )
      return false;
    modLoadQueue = [];
    popupManager.$popup.find(_value.EUWoi).each(function () {
      modLoadQueue.push({
        toFocus: $(this),
      });
    });
    modLoadQueue.push({
      toFocus: popupManager.$icon,
    });
    if (_value.Uqgwg("1", value)) {
      modLoadQueue[0].toFocus.trigger(events.down);
      focusIndex = 0;
    } else {
      if ("2" == value) {
        modLoadQueue[1].toFocus.trigger(events.down);
        focusIndex = 1;
      } else {
        if ("3" == value) {
          modLoadQueue[2].toFocus.trigger(events.down);
          focusIndex = 2;
        } else {
          if ("4" == value) {
            modLoadQueue[3].toFocus.trigger(events.down);
            focusIndex = 3;
          } else {
            if ("5" == value) {
              modLoadQueue[4].toFocus.trigger(events.down);
              focusIndex = 4;
            } else {
              if ("6" == value) {
                modLoadQueue[5].toFocus.trigger(events.down);
                focusIndex = 5;
              } else {
                if ("7" == value) {
                  modLoadQueue[6].toFocus.trigger(events.down);
                  focusIndex = 6;
                } else {
                  if ("8" == value) {
                    modLoadQueue[7].toFocus.trigger(events.down);
                    focusIndex = 7;
                  } else {
                    if (_value.JZEnI("9", value)) {
                      modLoadQueue[8].toFocus.trigger(events.down);
                      focusIndex = 8;
                    } else {
                      if ("0" == value) {
                        modLoadQueue[9].toFocus.trigger(events.down);
                        focusIndex = 9;
                      } else
                        "backspace" == value &&
                          popupManager.$popup.find(".text").text("_ _ _ _");
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  if (modLoadQueue.length) {
    {
      !sameFocusItems(
        (modLoadQueue = filterVisibleItems(modLoadQueue)),
        prevLoadQueue,
      ) &&
        ((prevLoadQueue = [...modLoadQueue]),
        formFields && formFields.removeClass("focused"),
        (modIndex = -1));
      pendingFocusEl &&
        tabsPanel &&
        tabsPanel.isOpen() &&
        tabsPanel.is(":visible") &&
        (focusIndex = findQueueItemIndex(pendingFocusEl));
      pendingFocusEl = null;
      if (focusIndex >= 0) {
        modIndex = focusIndex;
        focusIndex = -1;
        updateFocus();
      } else
        ["tab", "arrowright", "arrowdown"].some((event) =>
          value.includes(event),
        )
          ? focusNextItem()
          : ["arrowleft", "arrowup"].some((event) => value.includes(event)) &&
            focusPrevItem();
    }
  }
}
function focusNextItem() {
  modIndex = ++modIndex > modLoadQueue.length - 1 ? 0 : modIndex;
  scrollToFocused();
  updateFocus();
}
function focusPrevItem() {
  modIndex = --modIndex < 0 ? modLoadQueue.length - 1 : modIndex;
  scrollToFocused(true);
  updateFocus();
}
function updateFocus() {
  formFields && (formFields.removeClass("focused"), (formFields = null));
  modLoadQueue.length > 0 &&
    (formFields = modLoadQueue[modIndex].toFocus).addClass("focused");
}
function clearFocusList(value) {
  if (value && 3 == value?.["isTrigger"]) return false;
  formFields && formFields.removeClass("focused");
  formFields = null;
  modLoadQueue = [];
  modIndex = -1;
}
function activateFocusedItem() {
  var value = {
    RqTDG: function (paramValue, __value) {
      return paramValue(__value);
    },
    kFyIg: "events",
  };
  if (
    isDefined(formFields) &&
    isDefined(modLoadQueue[modIndex]) &&
    !formFields.hasClass("disabled") &&
    !formFields.hasClass("disable")
  ) {
    if (isDefined(modLoadQueue[modIndex].onEnter))
      modLoadQueue[modIndex].onEnter();
    else {
      var _value =
        modLoadQueue[modIndex].toClick || modLoadQueue[modIndex].toFocus;
      null != $._data(_value[0], value.kFyIg)
        ? $._data(_value[0], "events").click
          ? _value.trigger("click")
          : _value.trigger(events.down)
        : _value[0].dispatchEvent(new Event(events.down));
    }
  }
}
function hideKeyboard() {
  tabsPanel && tabsPanel.find(".poplist form input[type=text]").trigger("blur");
  document && document.activeElement && document.activeElement.blur();
}
function initIOsFocusFix() {
  if (isIOs) {
    var value = false;
    document.addEventListener("focusin", function () {
      value = true;
    });
    document.addEventListener("focusout", function () {
      value = false;
      setTimeout(function () {
        value || window.scrollTo(0, 0);
      }, 250);
    });
  }
}
function sameFocusItems(value, _value) {
  if (value.length !== _value.length) return false;
  for (let paramValue = 0; paramValue < value.length; paramValue++)
    if (value[paramValue].toFocus[0] !== _value[paramValue].toFocus[0])
      return false;
  return true;
}
function findQueueItemIndex(value) {
  for (let _value = 0; _value < modLoadQueue.length; _value++)
    if (value[0] == modLoadQueue[_value].toFocus[0]) return _value;
  return -1;
}
function filterVisibleItems(value) {
  var _value = {
      FKuuw: function (soundParam, event) {
        return soundParam(event);
      },
    },
    paramValue = [];
  for (var __value in value)
    isItemVisible(value[__value]) && paramValue.push(value[__value]);
  return paramValue;
}
function isItemVisible(value) {
  var _value = {
    maJwo: function (__value, soundParam) {
      return __value(soundParam);
    },
    YNxqt: "none",
    eIzli: ":visible",
  };
  if (isDefined(value)) {
    var paramValue = isDefined(value.toClick) ? value.toClick : value.toFocus;
    return (
      !!paramValue.length &&
      "0" != paramValue.css("opacity") &&
      "hidden" != paramValue.css("visibility") &&
      _value.YNxqt != paramValue.css("display") &&
      !!paramValue.is(_value.eIzli)
    );
  }
  return false;
}
function scrollToFocused(value) {
  var _value = {
    SCxZE: ":visible",
  };
  if (
    !lineEl &&
    tabsPanel &&
    tabsPanel.isOpen() &&
    tabsPanel.is(_value.SCxZE)
  ) {
    var paramValue = tabsPanel.$scrollbox.find(".boxline .line.focused");
    if (paramValue.length) {
      var __value = paramValue.index();
      if (__value > 0) {
        var soundParam = paramValue.height(),
          event = __value * soundParam;
        event = value ? event - 2 * soundParam : event;
        tabsPanel.$scrollbox[0].scroll({
          top: event,
          left: 0,
          behavior: "smooth",
        });
      }
    }
  }
}
function initSettingsPanel() {
  var value = {
    ARZHS: "safemode",
    VLJhK: "#pop-setting #param-safe .bt-onoff",
  };
  isBrowser && isIOs && $("#home-bt-fs").hide();
  isHideDefaultOn() &&
    $("#pop-setting #param-hdef .bt-onoff").addClass("active");
  isDarkMode() &&
    ($("body").addClass("darkmode"),
    $("#pop-setting #param-dark .bt-onoff").addClass("active"));
  isSafeMode() &&
    ($("body").addClass(value.ARZHS),
    $("#pop-setting #param-safe .bt-onoff").addClass("active"));
  $("#pop-setting #param-hdef .bt-onoff")
    .on(events.down, toggleHideDefault)
    .parent()
    .find(".ic-info")
    .on(events.down, showHideDefaultInfo);
  $("#pop-setting #param-reset .bt")
    .on(events.down, handleResetClick)
    .parent()
    .find(".ic-info")
    .on(events.down, showResetInfo);
  $("#pop-setting #param-import-mod .bt")
    .on("click", handleImportMod)
    .parent()
    .find(".ic-info")
    .on(events.down, showModHowTo);
  $("#pop-setting #param-import-mod input#inputZipLocalMod").on(
    "change",
    handleModFileImport,
  );
  $("#pop-setting #param-dark .bt-onoff").on(events.down, toggleDarkMode);
  $(value.VLJhK)
    .on(events.down, handleSafeModeToggle)
    .parent()
    .find(".ic-info")
    .on(events.down, showSafeModeInfo);
  appConfig &&
    appConfig.format &&
    $("#pop-setting .text.mini").html(
      $("#pop-setting .text.mini").html() +
        " [ " +
        appConfig.name +
        " | " +
        appConfig.format.join(" | ") +
        " ]",
    );
}
function isDarkMode() {
  return (
    !(
      null == storage.getItem("param-dark") && !$("body").hasClass("darkmode")
    ) &&
    ("true" == storage.getItem("param-dark") || $("body").hasClass("darkmode"))
  );
}
function isSafeMode() {
  return null != storage.getItem("param-safe");
}
function isHideDefaultOn() {
  return (
    null != storage.getItem("param-hdef") &&
    "on" == storage.getItem("param-hdef")
  );
}
function enableHideDefault() {
  var value = {
    ydWrO: "#pop-setting #param-hdef .bt-onoff",
  };
  storage.setItem("param-hdef", "on");
  $(value.ydWrO).addClass("active");
}
function disableHideDefault() {
  storage.setItem("param-hdef", "off");
  $("#pop-setting #param-hdef .bt-onoff").removeClass("active");
}
function toggleHideDefault(value) {
  var self = legacyDecoder,
    _value = {
      BPEdg: function (paramValue) {
        return paramValue();
      },
    };
  value && value.preventDefault();
  isHideDefaultOn() ? disableHideDefault() : enableHideDefault();
  $("#fade-all").addClass("black");
  addClassAnimated($("#fade-all"), "fadeIn", "opacity", function () {
    var scope = self;
    location.reload();
  });
}
function enableSafeMode() {
  var value = {
    JxFEZ: "disable",
  };
  $("#pop-setting #param-hdef .bt-onoff").addClass(value.JxFEZ);
}
function showHideDefaultInfo(value) {
  value.preventDefault();
  var _value = isHideDefaultOn()
    ? translateText("bt.exitModeHD")
    : translateText("bt.enterModeHD");
  messagePopup.open(_value, "", [translateText("bt.gotit")], []);
}
function handleResetClick(value) {
  var self = legacyDecoder,
    _value = {
      mpnFV: "-popup-bonus-unlock",
    };
  value.preventDefault();
  storage.removeItem("popupDragViewed");
  for (const [paramValue, __value] of Object.entries(storage.getAllItem())) {
    paramValue.match("-popup-bonus-next") && storage.removeItem(paramValue);
    paramValue.match(_value.mpnFV) && storage.removeItem(paramValue);
    paramValue.match("-bonus-complete") && storage.removeItem(paramValue);
  }
  isAppMode
    ? addClassAnimated($("#fade-all"), "fadeIn", "opacity", function () {
        var scope = self;
        window.location.reload();
      })
    : $(value.currentTarget).addClass("disable");
}
function showResetInfo(value) {
  var _value = {
    IUMkF: function (paramValue, __value) {
      return paramValue(__value);
    },
    Sftgx: "bt.gotit",
  };
  value.preventDefault();
  messagePopup.open(
    translateText("pop.paramResetInfoText"),
    "",
    [translateText(_value.Sftgx)],
    [],
  );
}
function clearVersionPopups(value) {
  var _value = value || appConfig.version;
  storage.removeItem("v" + _value + "-popup-bonus-next");
  storage.removeItem("v" + _value + "-popup-bonus-unlock");
  storage.removeItem("v" + _value + "-bonus-complete");
}
function markBonusPopupsDone() {
  var self = legacyDecoder,
    value = appConfig.version;
  storage.setItem("v" + value + "-popup-bonus-next", "ok");
  storage.setItem("v" + value + "-popup-bonus-unlock", "ok");
  storage.setItem("v" + value + "-bonus-complete", "2");
  addClassAnimated($("#fade-all"), "fadeIn", "opacity", function () {
    var selfRef = self;
    window.location.reload();
  });
}
function handleImportMod() {
  var registryRef = legacyDecoder,
    value = {
      RgbqG: function (paramValue) {
        return paramValue();
      },
      nZihH: function (paramValue, __value) {
        return paramValue(__value);
      },
      foFeF: "disable with-icn spin",
    },
    _value = $(this);
  _value.addClass(value.foFeF);
  _value
    .find(".bck")
    .prepend(
      "<svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg>",
    );
  window.electron && window.showDirectoryPicker
    ? messagePopup.open(
        "What type of Mod files do you want to import?",
        "",
        [translateText("bt.cancel"), "Folder", "ZIP file"],
        [
          () => {
            var scope = registryRef;
            messagePopup.close();
          },
          () => {
            var scope = registryRef;
            fetchAndInstallMod();
            messagePopup.close();
          },
          () => {
            var scope = registryRef;
            document.getElementById("inputZipLocalMod").click();
            messagePopup.close();
          },
        ],
      )
    : document.getElementById("inputZipLocalMod").click();
  setTimeout(() => {
    var scope = registryRef;
    _value.removeClass("disable with-icn spin");
    _value.find(".bck svg").remove();
  }, 2000);
}
function handleModFileImport(value) {
  handleModFileSelected(value.target.files[0]);
  document.querySelector(
    "#pop-setting #param-import-mod input#inputZipLocalMod",
  ).value = "";
}
function showModHowTo(value) {
  var _value = {
    ubQNM: "bt.gotit",
  };
  value.preventDefault();
  messagePopup.open(
    "As a modder, you can import a local mod to test it before submit it to us",
    "",
    ["How to mod", translateText(_value.ubQNM)],
    [selectModTab],
  );
}
function toggleDarkMode(value) {
  value.preventDefault();
  isDarkMode()
    ? (storage.setItem("param-dark", false),
      bodyEl.removeClass("darkmode"),
      $("#pop-setting #param-dark .bt-onoff").removeClass("active"))
    : (storage.setItem("param-dark", true),
      bodyEl.addClass("darkmode"),
      $("#pop-setting #param-dark .bt-onoff").addClass("active"));
}
var scratchText = "";
function handleSafeModeToggle(value) {
  value.preventDefault();
  openSafeCodePopup();
}
function _enableSafeMode(value) {
  storage.setItem("param-safe", value);
  bodyEl.addClass("safemode");
  $("#pop-setting #param-safe .bt-onoff").addClass("active");
  useInlineAssets && reloadPage();
}
function disableSafeMode() {
  storage.removeItem("param-safe");
  bodyEl.removeClass("safemode");
  $("#pop-setting #param-safe .bt-onoff").removeClass("active");
}
function openSafeCodePopup() {
  var registryRef = legacyDecoder,
    value = {
      vTOVe: function (_value, paramValue) {
        return _value === paramValue;
      },
      cVIUn: function (_value) {
        return _value();
      },
      MQAJh: ".bt-number",
    };
  popupManager.open({
    name: "safe-code",
    icntype: "action",
    content: function () {
      var scope = registryRef;
      return (
        "<div class='title'>" +
        (isSafeMode()
          ? translateText("txt.codeEnter")
          : translateText("txt.codeChoose")) +
        "</div>\n\t\t\t\t<div class='text'>_ _ _ _</div>\n\t\t\t\t<div class='content'>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>1</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>2</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>3</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>4</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>5</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>6</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>7</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>8</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>9</div></div><div class='hitzone'></div></div>\n\t\t\t\t\t<div class='bt bt-round bt-soft bt-number'><div class='bck'><div class='txt'>0</div></div><div class='hitzone'></div></div><br>\n\t\t\t\t\t<br>\n\t\t\t\t\t<div class='bt bt-light' id='bt-valid-code'><div class='bck'><div class='txt'>" +
        translateText("bt.ok") +
        "</div></div><div class='hitzone'></div></div>\n\t\t\t\t</div>"
      );
    },
    onBoxOpenEnd: function () {
      var _registry = registryRef,
        _value = {
          WkuvO: "ontouch",
          KhBBo: function (__value, soundParam) {
            return __value(soundParam);
          },
          wVEdA: ".text",
          vwJGI: function (__value) {
            var scope = _registry;
            return __value();
          },
        },
        paramValue = "";
      isSafeMode();
      scratchText = "";
      popupManager.$icon.on(events.down, popupManager.close);
      popupManager.$popup.find(value.MQAJh).on(events.down, function (__value) {
        var self = _registry;
        __value.preventDefault();
        var soundParam = popupManager.$popup.find(".text"),
          event = soundParam.text(),
          unusedParam = event.indexOf("_");
        unusedParam > -1 &&
          soundParam.text(event.replaceAt(unusedParam, $(this).text()));
        "20090915" == (paramValue += $(this).text()) &&
          messagePopup.open(
            "Do you really want to clear all caches and local files?",
            "",
            ["No", "Yes"],
            [messagePopup.close, clearAllCaches],
          );
        if (
          isSafeMode() &&
          ("15092009" == (scratchText += $(this).text()) ||
            soundParam.text().replace(/ /g, "") ==
              storage.getItem("param-safe"))
        ) {
          if (value.vTOVe("VuQki", "VuQki")) {
            disableSafeMode();
            popupManager.close();
          } else {
            aw = (ax = ay()).length;
            var _unusedParam = 0;
            for (az = 0; aA < aB; aC++) {
              var exitParam = aH[aI];
              exitParam.getLoop() > 7 &&
                ++_unusedParam < aJ &&
                aK(exitParam, 0);
            }
          }
        }
        $(this).hasClass("ontouch") &&
          $(this).removeClass("ontouch").get(0).offsetHeight;
        $(this)
          .addClass("ontouch")
          .one(animEndEvt, function (__unusedParam) {
            var scope = self;
            $(__unusedParam.target).removeClass(_value.WkuvO);
          });
      });
      popupManager.$popup
        .find("#bt-valid-code")
        .on(events.down, function (__value) {
          var __registry = _registry,
            soundParam = popupManager.$popup
              .find(_value.wVEdA)
              .text()
              .replace(/ /g, "");
          if (-1 == soundParam.indexOf("_")) {
            if (isSafeMode()) {
              if (soundParam == storage.getItem("param-safe")) {
                _value.vwJGI(disableSafeMode);
                popupManager.close();
              } else
                popupManager.$popup
                  .find(".text")
                  .addClass("shake")
                  .one(animEndEvt, function (event) {
                    var scope = __registry;
                    scratchText = "";
                    $(event.target).text("_ _ _ _").removeClass("shake");
                  });
            } else {
              _enableSafeMode(soundParam.replace(/ /g, ""));
              useInlineAssets
                ? addClassAnimated(
                    $("#fade-all"),
                    "fadeIn",
                    "opacity",
                    function () {
                      var scope = __registry;
                      window.location.href = "index." + environment.htmlExt;
                    },
                  )
                : popupManager.close();
            }
          } else
            popupManager.$popup
              .find(".text")
              .addClass("shake")
              .one(animEndEvt, function (event) {
                var scope = __registry;
                "uohpC" === "qyPnE"
                  ? (paramValue.$icon.off(), __value.$popup.find(".bt").off())
                  : $(event.target).removeClass("shake");
              });
        });
    },
    onBoxCloseStart: function () {
      var scope = registryRef;
      popupManager.$icon.off();
      popupManager.$popup.find(".bt").off();
    },
  });
}
function showSafeModeInfo(value) {
  value.preventDefault();
  messagePopup.open(
    translateText("pop.paramSafeInfoText"),
    "",
    [translateText("bt.gotit")],
    [],
  );
}
function nF(value) {}
function nG(value) {}
async function clearAllCaches() {
  window.electron && electron.ipc.clearCache();
  localStorage && localStorage.clear();
  (window.electron || window.cordova) &&
    (await deleteFile({
      path: "incredimods",
      file: "",
    }).catch((value) => {}),
    await deleteFile({
      path: "",
      file: "incrediboxuser.json",
    }).catch((value) => {}));
  goToIndex(true);
}
var isFullScreenable = window.electron && window.electron.vars.isFullScreenable,
  isMinimizable = window.electron && window.electron.vars.isMinimizable;
function openExitMenu() {
  var strings = legacyDecoder,
    value = {
      CFLkt: "bt.quitApp",
      rmkZq: function (_value, paramValue) {
        return _value === paramValue;
      },
      NSlHM: "#bt-exit-fullscreen",
      NpMFc: ".bt",
    };
  exitMenuPopup.open({
    name: "menu-exit",
    icntype: "action",
    content: function () {
      var scope = strings,
        _value = isFullscreen()
          ? translateText("bt.fullscreenOff")
          : translateText("bt.fullscreenOn"),
        paramValue =
          "\n\t\t\t\t<div class='title'>Menu</div>\n\t\t\t\t<div class='content'>";
      return (
        isFullScreenable &&
          (paramValue +=
            '<div class="bt bt-light" id="bt-exit-fullscreen"><div class="bck"><div class="txt">' +
            _value +
            '</div></div><div class="hitzone"></div></div>'),
        isMinimizable &&
          (paramValue +=
            '<div class="bt bt-light" id="bt-minimize"><div class="bck"><div class="txt">' +
            translateText("bt.minimizeWindow") +
            '</div></div><div class="hitzone"></div></div>'),
        (paramValue +=
          '<div class="bt bt-light" id="bt-open-settings"><div class="bck"><div class="txt">' +
          translateText("bt.param") +
          '</div></div><div class="hitzone"></div></div>'),
        (window.cordova || window.electron) &&
          (paramValue +=
            '<div class="bt bt-light" id="bt-exit-app"><div class="bck"><div class="txt">' +
            translateText(value.CFLkt) +
            '</div></div><div class="hitzone"></div></div>'),
        (paramValue += "</div>")
      );
    },
    onBoxOpenEnd: function () {
      var scope = strings;
      value.rmkZq("iXGXE", "iXGXE")
        ? (isFullScreenable &&
            exitMenuPopup.$popup
              .find(value.NSlHM)
              .on(events.down, toggleFullscreen),
          isMinimizable &&
            exitMenuPopup.$popup
              .find("#bt-minimize")
              .on(events.down, handleMinimize),
          (window.cordova || window.electron) &&
            exitMenuPopup.$popup.find("#bt-exit-app").on(events.down, exitApp),
          exitMenuPopup.$popup
            .find("#bt-open-settings")
            .on(events.down, openSettings),
          exitMenuPopup.$icon.on(events.down, exitMenuPopup.close))
        : a8.open(a9);
    },
    onBoxCloseStart: function () {
      var scope = strings;
      exitMenuPopup.$icon.off();
      exitMenuPopup.$popup.find(value.NpMFc).off();
    },
  });
}
function isFullscreen() {}
function toggleFullscreen(value) {}
function handleMinimize(value) {}
function exitApp(value) {
  var self = legacyDecoder,
    _value = {
      vPYvf: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  isDefined(value) && value.preventDefault();
  window.electron
    ? electron.ipc.close()
    : window.cordova &&
      messagePopup.open(
        translateText("txt.quitAppConfirm"),
        "",
        [translateText("bt.yes"), translateText("bt.no")],
        [
          () => {
            var scope = self;
            navigator.app.exitApp();
          },
        ],
      );
  exitMenuPopup.close();
}
function openSettings() {
  exitMenuPopup.close();
  infoPopup.isOpen() && infoPopup.close();
  showSettingsPopup();
}
var storage,
  dataSync,
  bodyEl,
  appEl,
  globalBckEl,
  lockAllEl,
  lockPauseEl,
  fadeAllEl,
  watchInfoEl,
  mixListPanel,
  modListPopup,
  modboxTabEl,
  tabModio,
  tabLatest,
  top50TabEl,
  tabSearch,
  tabMixlist,
  homeEl,
  versionBoxEl,
  homeTitleEl,
  loadBoxEl,
  loadBarEl,
  btnEl,
  homeSpinner,
  ok,
  infoBtnEl,
  settingsBtnEl,
  modlistBtn,
  modCreditBtnEl,
  modShareBtnEl,
  fullscreenBtnEl,
  exportRef,
  pointerLockEl,
  videoBoxEl,
  fadeVideoEl,
  exportRef2,
  bonusBoxEl,
  exportRef3,
  pictoBoxEl,
  loaderBoxEl,
  toolsBtnEl,
  boxBtnEl,
  backBtnEl,
  homeBtnEl,
  saveBtnEl,
  likeBtnEl,
  helpBtnEl,
  switchBtnEl,
  stopBtnEl,
  recordBtnEl,
  randomBtnEl,
  clockBtnEl,
  cntRecord,
  messagePopup,
  exitMenuPopup,
  popupManager,
  infoPopup,
  settingsPopup,
  switchPopup,
  isAppMode = false;
document.addEventListener(
  window.cordova ? "deviceready" : "DOMContentLoaded",
  _initApp,
  false,
);
async function _initApp() {
  dataSync = new MixSaver();
  storage = new Storage();
  database = new Database();
  await detectMediaSupport();
  initApp();
  _noop();
  renderLangPopup();
  setupLayout();
  database.tryConnectDB();
  $(document).ready(function () {
    isEmbedded && isBrowser ? dispatchAppEvent("appIsReady") : initUi();
  });
}
function initUi() {
  var self = legacyDecoder,
    value = {
      ZVmzy: "reload",
      kLoPk: ".box-popup#pop-menu-exit",
    };
  bodyEl = $("body");
  exitMenuPopup = new InfoPopup(value.kLoPk);
  messagePopup = new Dialog("#pop-dialog");
  popupManager = new InfoPopup(".box-popup#pop-popup");
  if ("ok" != checkSupport())
    return (
      hideLoadingFade(),
      showError({
        error: checkSupport(),
        action: "kill",
      }),
      false
    );
  loadLanguage({
    cbck: function () {
      useInlineAssets ? loadModConfig(bootstrap) : bootstrap();
    },
    fail: function () {
      var scope = self;
      hideLoadingFade();
      showError({
        error: "no language found",
        action: value.ZVmzy,
      });
    },
  });
}
function bootstrap() {
  var value = {
    OVVfA: function (_value) {
      return _value();
    },
    yJSUo: function (_value) {
      return _value();
    },
  };
  isAppMode &&
    (initVersion(),
    applyHideDefault(),
    setMediaFormats(),
    useInlineAssets && applySnowing());
  setupElements();
  updateRootCssVars();
  bindKeyboardEvents();
  initSettingsPanel();
  initPopups();
  applyTranslations();
  initModPopup();
  startApp();
}
function startApp() {
  var value = {
    EtRZz: function (_value) {
      return _value();
    },
  };
  isAppMode ? __initApp() : launchWeb();
}
function onVersionSelect() {
  var decoder = legacyDecoder,
    value = {
      xxAQu: "HydhQ",
      bhLsN: function (__value) {
        return __value();
      },
      xQKLa: ".box-popup#pop-switch #icon",
      lsAMz: "open clicked",
    },
    _value = $(this).attr("id").split("icon").join(""),
    paramValue =
      "app." +
      routeName +
      "?v=" +
      _value +
      window.location.search.replace("?", "&");
  if (isFullMode && 9 != parseInt(_value)) promptLockedFeature();
  else
    _value != versionIndex &&
      ("CSvGQ" === "CSvGQ"
        ? (showLock(),
          isAppMode && $(value.xQKLa + versionIndex).addClass("close"),
          $(this)
            .addClass(value.lsAMz)
            .one(animEndEvt, function () {
              var _decoder = decoder,
                __value = {
                  PfulK: "GET",
                };
              addClassAnimated(fadeAllEl, "fadeIn", "opacity", function () {
                var __decoder = _decoder;
                if ("tzyHG" === value.xxAQu) {
                  var event = new ay();
                  event.onload = function () {
                    var closeState = __decoder;
                    const response = this.response,
                      blob = new event([response], {
                        type: "video/" + aM,
                      }),
                      objectUrl = aN.createObjectURL(blob);
                    aO(aP, aQ, objectUrl, aR);
                  };
                  event.onerror = function () {
                    var keyboardState = __decoder;
                    event.push("XHR " + aM);
                    aN(aO);
                  };
                  event.open(__value.PfulK, aK);
                  event.responseType = "blob";
                  event.send();
                } else navigateTo(paramValue);
              });
            }))
        : (aw.dedi &&
            "" != ax.dedi &&
            (aH("#home #home-dedicated").html(
              aI("txt.dedicatedTo").replace("%{name}", aJ.dedi),
            ),
            aK("#home #home-dedicated").addClass("animate")),
          aC.removeClass("fadeIn"),
          !aD(aE) && (aL(), aM())));
}
function setupElements() {
  var strings = legacyDecoder,
    value = {
      htNby: function (_value, paramValue) {
        return _value < paramValue;
      },
      HcZld: function (_value, paramValue) {
        return _value - paramValue;
      },
      ARwIq: function (_value, paramValue) {
        return _value(paramValue);
      },
      cqsXP: "body",
      bmIec: function (_value, paramValue) {
        return _value(paramValue);
      },
      EZAhF: function (_value, paramValue) {
        return _value(paramValue);
      },
      csnER: "#home #load-box",
      WwXmF: "#home #home-bt-play",
      bLPuW: function (_value, paramValue) {
        return _value(paramValue);
      },
      yzbFj: function (_value, paramValue) {
        return _value(paramValue);
      },
      ATSLS: "#bt-tool .bck",
      EGWCI: function (_value, paramValue) {
        return _value(paramValue);
      },
      xKWLk: "#box-stage",
      EdgpR: "#watch-info",
      eFoMj: function (_value, paramValue) {
        return _value(paramValue);
      },
    };
  bodyEl = $(value.cqsXP);
  fadeAllEl = $("#fade-all");
  lockAllEl = $("#lock-all").on(events.down, stopPropagation);
  globalBckEl = $("#bck-global");
  infoBtnEl = $("#home-bt-info");
  settingsBtnEl = $("#home-bt-param");
  modCreditBtnEl = $("#home-bt-modcredit");
  modShareBtnEl = $("#home-bt-modshare");
  fullscreenBtnEl = $("#home-bt-fs");
  modlistBtn = new attachSpinner($("#home-bt-modlist"));
  (modListPopup = $("#modlist")).isOpen = function () {
    var lineQueryState = strings;
    return modListPopup.hasClass("show");
  };
  isAppMode &&
    ((appEl = $("#app-incredibox")),
    (lockPauseEl = $("#lock-pause").on(events.down, function (_value) {
      var dropState = strings;
      _value.preventDefault();
      value.htNby(
        value.HcZld(_value.pageY, appEl[0].getBoundingClientRect().y),
        0.7 * appEl[0].getBoundingClientRect().height,
      ) && runOnce(checkHold);
    })),
    ((mixListPanel = $("#mixlist")).isOpen = function () {
      var lineClassState = strings;
      return mixListPanel.hasClass("show");
    }),
    (tabLatest = $("#tab-latest")),
    (top50TabEl = $("#tab-top50")),
    (tabSearch = $("#tab-search")),
    (tabMixlist = $("#tab-mixlist")),
    (homeEl = $("#home")),
    (exportRef = $("#home #img-bck")),
    (versionBoxEl = $("#home #box-version")),
    (homeTitleEl = $("#home #box-title")),
    (loadBoxEl = $(value.csnER)),
    (loadBarEl = $("#home #load-box #load-bar")),
    (btnEl = new attachSpinner($(value.WwXmF))),
    (homeSpinner = new attachSpinner($("#home #home-bt-list"))),
    (ok = $("#home #home-bt-switch")),
    (boxBtnEl = $("#box-bt")),
    (backBtnEl = $("#bt-back")),
    ((toolsBtnEl = $("#bt-tool")).$bck = $(value.ATSLS)),
    (toolsBtnEl.$svg = toolsBtnEl.$bck.find("svg use")),
    (toolsBtnEl.bounce = function () {
      var decoder = strings;
      this.addClass("animateBounce").one(animEndEvt, function (_value) {
        $(_value.target).removeClass("animateBounce");
      });
    }),
    (stopBtnEl = $("#bt-stop")),
    (randomBtnEl = $("#bt-random")),
    (recordBtnEl = $("#bt-record")),
    (homeBtnEl = $("#bt-home")),
    (helpBtnEl = $("#bt-help")),
    (switchBtnEl = $("#bt-switch")),
    (clockBtnEl = $("#bt-clock")),
    (cntRecord = $("#cnt-record")),
    (saveBtnEl = $("#bt-save")),
    (likeBtnEl = $("#bt-like")),
    (pointerLockEl = $(value.xKWLk)),
    (videoBoxEl = $("#box-video")),
    (fadeVideoEl = $("#fade-video")),
    (exportRef2 = $("#box-top")),
    (bonusBoxEl = $("#box-bt-bonus")),
    (exportRef3 = $("#box-bottom")),
    (pictoBoxEl = $("#box-picto")),
    (loaderBoxEl = $("#box-loader-polo")),
    ((watchInfoEl = $(value.EdgpR)).$title = $("#watch-info .title")),
    (watchInfoEl.$dj = $("#watch-info .dj")),
    (watchInfoEl.$name = $("#watch-info .name")),
    (watchInfoEl.$dedi = $("#watch-info .dedi")),
    (watchInfoEl.$date = $("#watch-info .date")),
    (switchPopup = new InfoPopup(".box-popup#pop-switch")),
    $(".box-popup#pop-switch #icon" + versionIndex).addClass("open"),
    $(".box-popup#pop-switch .vicon").on(events.up, onVersionSelect));
}
function hideLoadingFade() {
  (fadeAllEl = isNil(fadeAllEl) ? $("#fade-all") : fadeAllEl).hasClass(
    "fadeIn",
  ) && fadeAllEl.removeClass("fadeIn");
}
function handleBack() {
  isAppMode
    ? isGameOpen && isPlaying && !isPaused
      ? resetPlayback()
      : navigateTo("index.html?back=1")
    : exitApp();
}
function launchWeb() {
  var decoder = legacyDecoder,
    value = {
      VWyvO: "opacity",
    };
  window.electron && electron.ipc.clearCache();
  dataSync.sync(storage.manageMixAtLaunch);
  removeClassAnimated($("#fade-all"), "fadeIn", value.VWyvO, function () {
    window.cordova && $("#fade-all").removeClass("white");
  });
  if (getUrlParam("skipintro")) {
    showVersionSelect();
    bindHomeButtons();
  } else
    promptRating(function () {
      setTimeout(animateSplash, 1750);
    });
}
function animateSplash() {
  var strings = legacyDecoder,
    value = {
      blyTp: function (soundParam, event) {
        return soundParam(event);
      },
      AaSOm: function (soundParam, event) {
        return soundParam(event);
      },
      TlLek: "#page-splash #sp-baseline",
    };
  var __value = {
    gkIMF: function (soundParam, event) {
      var pointerState = strings;
      return soundParam(event);
    },
    cRAqm: "headphoneTweenUpHide",
  };
  $("#page-splash #sp-title").addClass("titleTweenUp");
  $(value.TlLek).addClass("baselineTweenUp");
  $("#page-splash #sp-experience")
    .html(translateText("txt.useHeadphones"))
    .addClass("experienceTweenUp");
  $("#page-splash #sp-headphone").addClass("headphoneTweenUp");
  setTimeout(function () {
    var tweenState = strings;
    __value.gkIMF($, "#page-splash #sp-title").addClass("titleTweenUpHide");
    $("#page-splash #sp-experience").addClass("experienceTweenUpHide");
    $("#page-splash #sp-choose")
      .html(translateText("txt.selectVersion"))
      .addClass("chooseTweenUp");
    $("#page-splash #sp-headphone")
      .addClass(__value.cRAqm)
      .one(animEndEvt, bindHomeButtons);
  }, 2500);
}
function showVersionSelect() {
  var value = {
    vrTEt: function (_value, paramValue) {
      return _value(paramValue);
    },
    AbgnR: "txt.selectVersion",
    FKWjT: "#page-splash #sp-headphone",
  };
  $("#page-splash #sp-title").hide();
  $("#page-splash #sp-baseline").hide();
  $("#page-splash #sp-experience").hide();
  $("#page-splash #sp-choose")
    .html(translateText(value.AbgnR))
    .addClass("chooseTweenUp");
  $(value.FKWjT).hide();
}
function bindHomeButtons() {
  var decoder = legacyDecoder;
  infoBtnEl.on(events.down, showInfoPopup).addClass("animate");
  settingsBtnEl.on(events.down, showSettingsPopup).addClass("animate");
  fullscreenBtnEl
    .on(events.down, function () {
      dispatchAppEvent("openFullscreen");
    })
    .addClass("animate");
  modlistBtn
    .on(events.down, function (value) {
      showLock();
      modlistBtn.addSpinner();
      openModBox();
    })
    .addClass("animate");
  $("#page-splash").addClass("enabled");
  $("#page-splash #sp-select .vicon")
    .addClass("iconTweenUp")
    .on(events.up, onVersionSelect);
}
var ratingShown = false;
function promptRating(value) {
  var decoder = legacyDecoder,
    _value = {
      ptuLb: function (__unusedParam, exitParam) {
        return __unusedParam == exitParam;
      },
      iVfAu: function (__unusedParam, exitParam) {
        return __unusedParam(exitParam);
      },
      CupHk: function (__unusedParam, exitParam) {
        return __unusedParam >= exitParam;
      },
    },
    paramValue,
    __value = 0;
  if (
    (window.cordova || window.electron) &&
    isOnline &&
    !isSafeMode() &&
    "steam" != environment.store
  ) {
    isNil(storage.getItem("ratemsg")) && storage.setItem("ratemsg", "true:0");
    if (!isNil((paramValue = storage.getItem("ratemsg")))) {
      var event = String(paramValue).split(":"),
        unusedParam = Boolean("true" == event[0]);
      __value = Number(event[1]);
      if (unusedParam) {
        if (_value.CupHk(++__value, 5)) {
          ratingShown = true;
          messagePopup.open(
            translateText("pop.rateText"),
            translateText("pop.rateTitle"),
            [
              translateText("bt.nope"),
              translateText("bt.later"),
              translateText("bt.sure"),
            ],
            [
              function () {
                _unusedParam(1);
              },
              function () {
                _unusedParam(2);
              },
              function () {
                _unusedParam(3);
              },
            ],
          );
        } else storage.setItem("ratemsg", "true:" + String(__value));
      }
    }
    ratingShown || value();
  } else value();
  function _unusedParam(__unusedParam) {
    if (_value.ptuLb(1, __unusedParam)) storage.setItem("ratemsg", "false:0");
    else {
      if (2 == __unusedParam) storage.removeItem("ratemsg");
      else {
        storage.removeItem("ratemsg");
        openExternalUrl(
          isIOs || (window.electron && isMacOs)
            ? environment.storeRateURL
            : environment.storeURL,
        );
      }
    }
    messagePopup.close();
    value();
  }
}
function markRatingSeen() {
  storage.setItem("ratemsg", "true:0");
}
var appConfig,
  clock,
  canvasCapture,
  ctx,
  database,
  mixParam = getUrlParam("mix"),
  hasMix = !!mixParam,
  _versionParam = hasVersionParam ? 111 : getUrlParam("v"),
  versionIndex =
    isNil(_versionParam) || isNaN(_versionParam) ? 0 : Number(_versionParam),
  homeBound = false,
  homeInitialized = false,
  isWatchMode = false,
  isQuitting = false,
  isGameOpen = false,
  isPlaying = false,
  isPaused = false;
function __initApp() {
  var strings = legacyDecoder;
  var paramValue = {
    wqfsr: function (__value) {
      return __value();
    },
  };
  disableContextMenu();
  noop2();
  initIOsFocusFix();
  noopStub();
  ctx = $("#cnv-stage")[0].getContext("2d");
  initAudioContext();
  __noop();
  if (returnFalse()) return false;
  homeEl.addClass("animate");
  homeEl[0].onanimationend = () => {
    var animateState = strings;
    homeEl.removeClass("animate");
  };
  if (isGame) return (fadeAllEl.empty(), showHome(), false);
  removeClassAnimated(fadeAllEl, "fadeIn", "opacity", function () {
    var animEndState = strings;
    fadeAllEl.empty();
    if (hasMix) handleMixReady();
    else {
      initMixListPanel();
      showHome();
    }
  });
}
var loopTime,
  blocCount,
  mixSelected = false,
  pendingCount = false;
function handlePendingStart() {}
function selectMix(value) {
  mixSelected = true;
  selectedMix = value;
}
function handleMixReady() {
  var value = {
    TGXYf: function (_value) {
      return _value();
    },
  };
  mixSelected
    ? (selectedMix.dedi &&
        "" != selectedMix.dedi &&
        ($("#home #home-dedicated").html(
          translateText("txt.dedicatedTo").replace("%{name}", selectedMix.dedi),
        ),
        $("#home #home-dedicated").addClass("animate")),
      fadeAllEl.removeClass("fadeIn"),
      !isNil(selectedMix) && (parseSelectedMix(), animateLoadBox()))
    : ((pendingCount = true), isEmbedded || handlePendingStart());
}
function showHome() {
  var strings = legacyDecoder,
    value = {
      XBedX: function (_value, paramValue) {
        return _value(paramValue);
      },
      FKXcX: "animate",
    };
  hideLock();
  clearScreenEdges();
  fadeAllEl.removeClass("fadeIn");
  homeTitleEl.addClass("animate");
  versionBoxEl.addClass("animate");
  hasMix && isAfs && (homeInitialized = true);
  !homeInitialized &&
    ((homeInitialized = true),
    homeBound ? bindHomePlayList() : animateLoadBox(),
    ok
      .on(events.down, function (_value) {
        runOnce(showSwitchPopup);
      })
      .addClass("animate"),
    infoBtnEl
      .on(events.down, function (_value) {
        _value.preventDefault();
        runOnce(showInfoPopup);
      })
      .addClass("animate"),
    settingsBtnEl
      .on(events.down, function (_value) {
        var predropState = strings;
        _value.preventDefault();
        runOnce(showSettingsPopup);
      })
      .addClass("animate"),
    fullscreenBtnEl
      .on(events.down, function (_value) {
        var predropHeaderState = strings;
        _value.preventDefault();
        dispatchAppEvent("openFullscreen");
      })
      .addClass(value.FKXcX),
    modlistBtn
      .on(events.down, function (_value) {
        var recordState = strings;
        showLock();
        modlistBtn.addSpinner();
        openModBox();
      })
      .addClass("animate"),
    useInlineAssets &&
      (modCreditBtnEl
        .on(events.down, function (_value) {
          var pupState = strings;
          _value.preventDefault();
          runOnce(openModCreditPopup);
        })
        .addClass("animate"),
      hasVersionParam || versionBoxEl.on(events.down, openModio)));
}
function animateLoadBox() {
  loadBoxEl.addClass("animate");
  initAssetLoader();
}
function finishLoading() {
  var value = {
    xXCSC: function (_value, paramValue) {
      return _value - paramValue;
    },
    iaqvg: "animate",
    FyhNA: function (_value) {
      return _value();
    },
  };
  loadBoxEl.removeClass(value.iaqvg);
  hasMix
    ? isAfs
      ? dispatchAppEvent("replayIsReady", {
          func: function () {
            isPlaying
              ? checkHold()
              : preloadAssets(function () {
                  var _value = {
                    CxQmD: function (paramValue, ___value) {
                      return paramValue + ___value;
                    },
                    Cplmu: function (paramValue, ___value) {
                      return value.xXCSC(paramValue, ___value);
                    },
                    prPMa: function (paramValue, ___value) {
                      return paramValue + ___value;
                    },
                    tNasz: function (paramValue, ___value) {
                      return paramValue + ___value;
                    },
                    mpqKw: "' mute='",
                    kjVLL: "' playing='true'/>\n",
                  };
                  openMix(selectedMix);
                });
          },
        })
      : prepareMix()
    : bindHomePlayList(true);
}
function prepareMix() {
  var strings = legacyDecoder,
    value = {
      rVLBY: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  btnEl.on(events.down, function () {
    var decoder = strings;
    btnEl.addSpinner();
    preloadAssets(function () {
      openMix(selectedMix);
      dispatchAppEvent("replayStart", selectedMix);
    });
  });
  btnEl.addClass("animate");
  var _value = 0;
  bodyEl.on(events.down, function (paramValue) {
    var iosState = strings,
      __value = {
        dlYun: function (soundParam) {
          return soundParam();
        },
      };
    "OgyAR" === "FEwQr"
      ? !aF &&
        ((aZ = true),
        (b0 = b1()),
        b2.addClass("pause"),
        b3(),
        b4 &&
          (bx && by(),
          bz && !bA && (bK.pause(), bL.pauseAll(), bM && bN.pause()),
          bF && bG(bH),
          bI.stop(),
          bJ()))
      : (_value = window.top.scrollY);
  });
  bodyEl.on(events.up, function (paramValue) {
    var macState = strings;
    window.top.scrollY == _value && isPlaying && checkHold();
  });
  lockPauseEl.off();
}
function bindHomePlayList(value) {
  var strings = legacyDecoder;
  btnEl.addClass("animate");
  homeSpinner.addClass("animate");
  btnEl.on(events.down, function () {
    var recordCompleteModule = strings;
    showLock();
    btnEl.addSpinner();
    preloadAssets(startNewGame);
  });
  homeSpinner.on(events.down, function () {
    var recordComplete2Module = strings;
    showLock();
    homeSpinner.addSpinner();
    preloadAssets(showMixlist);
  });
  isGame && homeEl.is(":visible") && startNewGame();
}
function showMixlist() {
  showLock();
  TweenMax.delayedCall(0.5, function () {
    hideLock();
    openMixlist();
  });
}
function openModBox() {
  openModbox(hasVersionParam ? "modbox" : "modio");
}
function startNewGame() {
  var decoder = legacyDecoder,
    value = {
      PYfDZ: function (_value, paramValue) {
        return _value(paramValue);
      },
    };
  isAfs && !hasMix && dispatchAppEvent("clickBtPlay");
  addClassAnimated(fadeAllEl, "fadeIn", "opacity", function () {
    invokeCallback("start", "new-game", startGame);
  });
}
function startGame() {
  var value = {
    HhmUx: "fadeIn",
  };
  showLock();
  setScreenEdges();
  noop3();
  isQuitting = false;
  isGameOpen = true;
  homeEl.hide();
  appEl.addClass("show");
  document.body.classList.remove("darkback");
  btnEl.removeSpinner();
  animLoop.start();
  isWatchMode
    ? (enterReplay(), raiseVolume(true))
    : (showEl(bonusBoxEl),
      showEl(pictoBoxEl),
      showEl(loaderBoxEl),
      lowerSliders());
  removeClassAnimated(fadeAllEl, value.HhmUx, "opacity", finalizeLaunch);
}
function quitToHome(value) {
  showLock();
  isQuitting = true;
  forceDropTouches();
  addClassAnimated(fadeAllEl, "fadeIn", "opacity", function () {
    goHome();
    value && value();
  });
}
function goHome() {
  document.body.classList.add("darkback");
  isGameOpen = false;
  resetPlayback();
  animLoop.stop();
  closeToolMenu();
  closePopupIfOpen();
  homeEl.show();
  appEl.removeClass("show");
  removeClassAnimated(fadeAllEl, "fadeIn", "opacity", showHome);
  isWatchMode && exitWatchMode();
}
function finalizeLaunch() {
  var decoder = legacyDecoder,
    value = {
      SgpRc: function (__value) {
        return __value();
      },
      Tyiow: "fadeIn",
      puDyp: function (__value) {
        return __value();
      },
      vnlqD: "BBXiU",
      SYfAm: function (__value, _paramValue) {
        return __value(_paramValue);
      },
      hXxzV: "popupDragViewed",
    };
  fadeAllEl.removeClass(value.Tyiow);
  if (isWatchMode) initPlayer();
  else {
    if ("BBXiU" === value.vnlqD) {
      hideLock();
      raiseVolume();
      isNil(storage.getItem(value.hXxzV)) && setTimeout(showDragDrop, 600);
    } else {
      aC(aD);
      aE();
      if ("success" == aF.state) {
        aT.latest = new aU();
        aV.totalNbMix = aW.total;
        aX.latest = aY.mixlist;
        aZ.latest.map(function (mixItem) {
          mixItem.mymix = false;
          mixItem.dateQuery = b5.created;
        });
        b1();
        null == b2.getItem("visit_mixlist") &&
          (b5.setItem("visit_mixlist", true), b6());
      } else aS();
    }
  }
  emitEvent("game", "launch");
}
var sliderControls,
  pictos,
  progressBar,
  loopAudio,
  soundEngine,
  player,
  trackList = [],
  items = [],
  soundQueue = [],
  mutedItems = [],
  slidersRaised = true,
  isRandomMode = false,
  showDragDropText = false,
  isReplay = false,
  awaitingDrop = false,
  pointerX = 0,
  pointerY = 0;
function setupGameControls() {
  var decoder = legacyDecoder,
    value = {
      gETsZ: function (_value, paramValue) {
        return _value + paramValue;
      },
      luYwI: function (_value, paramValue) {
        return _value - paramValue;
      },
      yZOSK: "metronome",
      LlnHl: "cnv-stage",
      MVGGs: function (_value) {
        return _value();
      },
    };
  homeBound = true;
  loopTime = appConfig.looptime;
  blocCount = 7;
  frameScale = halfTotalFrames / loopTime;
  percentPerMs = 100 / loopTime;
  soundBank.metro[0].snd = audioCtx.createBuffer(
    2,
    44100 * (appConfig.looptime / 1000),
    44100,
  );
  (metroPlayer = new AudioChannel(value.yZOSK)).setSilence();
  (clock = new LoaderRing("cnv-clock")).init(76, 76, 1, 68, 16);
  animLoop = new Ticker(resetTracks);
  canvasCapture = new CanvasCapture(value.LlnHl);
  hasMix
    ? (((soundEngine = function () {}).xmlAction = function () {}),
      (loopAudio = function () {}))
    : ((loopAudio = new autoMixController()),
      (soundEngine = new mixXmlBuilder()));
  player = new Player();
  progressBar = new ProgressBar(
    "#reading-bar",
    appConfig.recminloop,
    appConfig.recmaxloop,
  );
  sliderControls = createSliderControls();
  refreshActiveList();
  pictos = buildPictoGrid();
  appendBonusButtons();
  trackList = buildTrackList();
  document.getElementById("box-stage-bck").style.backgroundImage =
    "url(" + registry.gameBck.src + ")";
  registry.gameFrontTop &&
    (document.getElementById("box-stage-front-top").style.backgroundImage =
      "url(" + registry.gameFrontTop.src + ")");
  registry.gameFrontBot &&
    (document.getElementById("box-stage-front-bot").style.backgroundImage =
      "url(" + registry.gameFrontBot.src + ")");
  hasMix ||
    document.querySelectorAll(".picto .bck").forEach((_value, paramValue) => {
      _value.style.backgroundImage = "url(" + registry.gamePicto.src + ")";
      _value.style.backgroundPosition = value.gETsZ(
        (100 / value.luYwI(appConfig.animearray.length, 1)) * paramValue,
        "% 0%",
      );
    });
  bindToolbarEvents();
  setupLayout();
}
function buildPictoGrid() {
  var value = [],
    _value = "",
    paramValue = "",
    __value = 0,
    soundParam =
      spriteImages.length > 10 ? Math.ceil(spriteImages.length / 2) : 1000;
  for (__value = 0; __value < spriteImages.length; __value++) {
    var event =
      __value < animCount
        ? '<div class="picto" id="picto' +
          __value +
          '" data-picto-num="' +
          __value +
          '"><div class="bck"></div><div class="hitzone"></div></div>'
        : '<div class="picto empty"><div class="bck"></div><div class="hitzone"></div></div>';
    __value < soundParam ? (_value += event) : (paramValue += event);
  }
  pictoBoxEl.find(".pictoline.top").html(_value);
  pictoBoxEl.find(".pictoline.bot").html(paramValue);
  for (__value = 0; __value < animCount; __value++)
    value.push(new pictoItem(__value, pictoBoxEl));
  return value;
}
function createSliderControls() {
  var value = {
      VfRzO: function (event, unusedParam) {
        return event !== unusedParam;
      },
      RUZkr: "#box-loader-polo",
    },
    _value = [],
    paramValue = "",
    __value = "",
    soundParam = 0;
  for (soundParam = 0; soundParam < blocCount; soundParam++) {
    if (value.VfRzO("shCjn", "shCjn")) {
      const unusedParam = paramValue.modio.metadata_kvp?.["find"](
        (_unusedParam) => "rate" === _unusedParam.metakey,
      );
      return unusedParam ? __value(unusedParam.metavalue) : null;
    } else {
      paramValue +=
        '\n\t\t\t<div class="polo" data-polo-id="' +
        soundParam +
        '">\n\t\t\t\t<div class="ctrl">\n\t\t\t\t\t<div class="ctrlratio">\n\t\t\t\t\t\t<div class="ctrlflex">\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-mute"><svg class="svg-box"><use xlink:href="#ic-mute"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-solo"><svg class="svg-box"><use xlink:href="#ic-solo"></use></svg></div>\n\t\t\t\t\t\t\t<div class="cbt icon-game-bt-delete"><svg class="svg-box"><use xlink:href="#ic-close"></use></svg></div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t</div>';
      __value +=
        '\n\t\t\t<div class="zone" data-polo-id="' +
        soundParam +
        '">\n\t\t\t\t<div class="loader">\n\t\t\t\t\t<div class="bar"></div>\n\t\t\t\t</div>\n\t\t\t</div>';
    }
  }
  document.querySelector("#box-polo").innerHTML = paramValue;
  document.querySelector(value.RUZkr).innerHTML = __value;
  for (soundParam = 0; soundParam < blocCount; soundParam++)
    _value.push(new soundTrack(soundParam, ctx));
  return _value;
}
function buildTrackList() {
  var value = {
    hSFNZ: function (error, _paramValue) {
      return error + _paramValue;
    },
  };
  for (var _value = [], paramValue = 0; paramValue < total; paramValue++) {
    for (
      var __value = appConfig.bonusarray[paramValue],
        soundParam = __value.code,
        event = $("#bt-bonus-" + (paramValue + 1)),
        unusedParam = 0,
        _unusedParam = soundParam.length;
      unusedParam < _unusedParam;
      unusedParam++
    ) {
      var __unusedParam =
        appConfig.animearray[soundParam[unusedParam] - 1].color;
      $(value.hSFNZ(".svg.q", unusedParam + 1) + " svg", event).css({
        fill: __unusedParam,
      });
    }
    soundBank.bonus[paramValue].predrop ||
      (soundBank.bonus[paramValue].predrop = audioCtx.createBuffer(
        2,
        44100 * (appConfig.looptime / 1000),
        44100,
      ));
    var exitParam = new ExitParam(
      paramValue,
      __value,
      soundBank.bonus[paramValue],
    );
    _value.push(exitParam);
  }
  return _value;
}
function appendBonusButtons() {
  for (var value = "", _value = 1; _value <= total; _value++)
    value +=
      '\n\t\t\t<div class="bt-bonus" id="bt-bonus-' +
      _value +
      '">\n\t\t\t\t<div class="box-loader">\n\t\t\t\t\t<div class="zone"><div class="loader"><div class="bar"></div></div></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="circle"></div>\n\t\t\t\t<div class="quarter">\n\t\t\t\t\t<div class="svg q0"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72A42.83,42.83,0,1,0,86,43,43,43,0,0,0,83.88,29.72ZM43,58.64A15.69,15.69,0,0,1,27.36,43,15.64,15.64,0,1,1,52.18,55.64,15.52,15.52,0,0,1,43,58.64Z"/></svg></div>\n\t\t\t\t\t<div class="svg q1"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M57.87,38.17l26-8.45A43,43,0,0,0,43,0V27.36A15.65,15.65,0,0,1,57.87,38.17Z"/></svg></div>\n\t\t\t\t\t<div class="svg q2"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M83.88,29.72l-26,8.45a15.58,15.58,0,0,1-5.69,17.47L68.25,77.75a42.83,42.83,0,0,0,15.63-48Z"/></svg></div>\n\t\t\t\t\t<div class="svg q3"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M52.18,55.64a15.55,15.55,0,0,1-18.36,0L17.75,77.75a42.77,42.77,0,0,0,50.5,0Z"/></svg></div>\n\t\t\t\t\t<div class="svg q4"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M27.36,43a15.71,15.71,0,0,1,.77-4.83l-26-8.45a42.88,42.88,0,0,0,15.64,48L33.82,55.64A15.61,15.61,0,0,1,27.36,43Z"/></svg></div>\n\t\t\t\t\t<div class="svg q5"><svg x="0px" y="0px" width="86px" height="86px" viewBox="0 0 86 86"><path d="M43,27.36V0A43,43,0,0,0,2.11,29.72l26,8.45A15.65,15.65,0,0,1,43,27.36Z"/></svg></div>\n\t\t\t\t</div>\n\t\t\t\t<canvas id="canvas-bt-bonus-' +
      _value +
      '" width="86" height="86"></canvas>\n\t\t\t\t<div class="icon">\n\t\t\t\t\t<div class="icn-bck"></div>\n\t\t\t\t</div>\n\t\t\t\t<div class="hitzone"></div>\n\t\t\t</div>';
  bonusBoxEl.append(value);
}
var toolMenuOpen = false,
  toolMenuToggled = false;
function bindToolbarEvents() {
  var strings = legacyDecoder,
    value = {
      TICgc: ".bt.share",
      tuPNr: function (_value, paramValue) {
        return _value(paramValue);
      },
    };
  backBtnEl.on(events.down, function (_value) {
    var predrop149State = strings;
    _value.preventDefault();
    toolMenuToggled || runOnce(toggleToolMenu);
  });
  stopBtnEl.on(events.down, function (_value) {
    var predrop153State = strings;
    _value.preventDefault();
    !toolMenuToggled && isPlaying && runOnce(handleResetPlayback);
  });
  randomBtnEl.on(events.down, function (_value) {
    var predrop155State = strings;
    _value.preventDefault();
    toolMenuToggled || runOnce(startRandomMode);
  });
  recordBtnEl.on(events.down, function (_value) {
    var downloadState = strings,
      paramValue = {
        Zbthw: value.TICgc,
        HCbGm: ".bt.download",
      };
    "voYaY" === "QyBeh"
      ? (aC.$boxline.find(".bt.watch").on(aD.down, aE),
        aF.$boxline.find(paramValue.Zbthw).on(aG.down, aH),
        aI.$boxline.find(".bt.link").on(aJ.down, aK),
        aL.$boxline.find(".bt.fav").on(aM.down, aN),
        aO.$boxline.find(".bt.delete").on(aP.down, aQ),
        aR.$boxline.find(paramValue.HCbGm).on("click", aS))
      : (_value.preventDefault(),
        toolMenuToggled || runOnce(handleStartRecording));
  });
  homeBtnEl.on(events.down, function (_value) {
    _value.preventDefault();
    toolMenuToggled || runOnce(handleQuitToHome);
  });
  helpBtnEl.on(events.down, function (_value) {
    var pngTriggerState = strings;
    _value.preventDefault();
    toolMenuToggled || runOnce(quitToSettings);
  });
  switchBtnEl.on(events.down, function (_value) {
    var predrop158State = strings;
    _value.preventDefault();
    toolMenuToggled || runOnce(quitToSwitch);
  });
  bindToolBtn();
  bindTouchEvents();
}
function bindToolBtn() {
  toolsBtnEl.on(events.down, function (value) {
    value.preventDefault();
    toolMenuToggled || runOnce(toggleToolMenu);
  });
}
function toggleToolMenu() {
  toolMenuToggled = true;
  (toolMenuOpen ? closeToolMenu : openToolMenu)();
}
function openToolMenu() {
  document.body.addEventListener(events.down, onOutsidePointerDown);
  addClassAnimated(boxBtnEl, "open", "transform", resetToolLock, true);
  toolMenuOpen = true;
}
function closeToolMenu() {
  document.body.removeEventListener(events.down, onOutsidePointerDown);
  removeClassAnimated(boxBtnEl, "open", "transform", resetToolLock);
  toolMenuOpen = false;
}
function resetToolLock() {
  toolMenuToggled = false;
}
function onOutsidePointerDown(value) {
  boxBtnEl[0].contains(value.target) || toggleToolMenu();
}
function handleResetPlayback() {
  resetPlayback();
}
function handleQuitToHome() {
  quitToHome();
}
function startRandomMode() {
  var value = {
    wVwwd: function (_value) {
      return _value();
    },
  };
  enterRandomMode();
}
function handleStartRecording() {
  startRecording();
}
function quitToSettings() {
  quitToHome(showSettingsPopup);
}
function quitToSwitch() {
  quitToHome(showSwitchPopup);
}
function lowerSliders() {
  if (slidersRaised) {
    slidersRaised = false;
    for (var value = 0; value < blocCount; value++) {
      sliderControls[value].baisser();
    }
  }
}
function raiseVolume(value) {
  var _value = {
    cFRhV: function (__value, soundParam) {
      return __value * soundParam;
    },
  };
  if (!slidersRaised) {
    slidersRaised = true;
    for (var paramValue = 0; paramValue < blocCount; paramValue++) {
      sliderControls[paramValue].remonte(
        _value.cFRhV(0.03, paramValue),
        false,
        value,
      );
    }
  }
}
function setSoundSprite(value, _value, paramValue, __value) {
  var decoder = legacyDecoder;
  paramValue = isNil(paramValue) ? 0 : paramValue;
  var soundParam = value,
    event = _value,
    unusedParam = event.id,
    _unusedParam = spriteImages[unusedParam];
  soundParam.habiller(event, loopIndex, _unusedParam, paramValue, __value);
  if (isPlaying) {
    soundParam.showLoader();
    soundParam.activerClick();
  } else
    !audioLoading &&
      ((audioLoading = true),
      checkAudioClock()
        .then(() => {
          onAudioReady();
        })
        .catch((__unusedParam) => {
          var _decoder = decoder;
          resumeAudio()
            .then(() => {
              onAudioReady();
            })
            .catch(() => {
              var reloadState = _decoder;
              resetPlayback();
              showError({
                error: "rebuilding audio",
                action: "reload",
              });
            });
        }));
}
function onAudioReady() {
  audioLoading = false;
  fadeAudioIn();
  activateSliderClicks();
  runLoopCycle();
  awaitingDrop && playMix();
  enableHold();
}
function activateSliderClicks() {
  for (var value = 0; value < blocCount; value++) {
    var _value = sliderControls[value];
    _value.getBusy() && _value.activerClick();
  }
}
function pictoPress(value) {
  if (!isVideoPlaying && !isRandomMode) {
    var soundParam = value;
    soundParam.desactiverClick();
    msUntilLoopEnd() < 500
      ? soundQueue.push(soundParam)
      : stopPicto(soundParam);
    var __value = busyItems().length;
    (0 !== __value && __value != soundQueue.length) || stopPlayback();
  }
}
function muteSound(value) {
  value.mute();
}
function unmuteSound(value) {
  value.unmute();
}
function syncSoloMute() {
  for (
    var value = busyItems(), _value = value.length, paramValue = 0;
    paramValue < _value;
    paramValue++
  ) {
    var __value = value[paramValue];
    __value.getSolo() ? __value.unmute() : __value.mute();
  }
}
function setSoloExclusive(value) {
  for (
    var _value = busyItems(), paramValue = _value.length, __value = 0;
    __value < paramValue;
    __value++
  ) {
    var soundParam = _value[__value];
    soundParam.id != value.id
      ? (soundParam.setSolo(false), soundParam.mute())
      : (soundParam.setSolo(true), soundParam.unmute());
  }
}
function clearSolos() {
  for (
    var value = busyItems(), _value = value.length, paramValue = 0;
    paramValue < _value;
    paramValue++
  ) {
    var __value = value[paramValue];
    __value.setSolo(false);
    mutedItems.push(__value);
  }
  msUntilLoopEnd() > 500 && restoreMutes();
}
function restoreMutes() {
  var value = {
    eMVcu: function (__value, soundParam) {
      return __value < soundParam;
    },
  };
  for (
    var _value = 0, paramValue = mutedItems.length;
    value.eMVcu(_value, paramValue);
    _value++
  ) {
    mutedItems[_value].unmute();
  }
  mutedItems = [];
}
function countSolo() {
  for (
    var value = busyItems(), _value = value.length, paramValue = 0, __value = 0;
    __value < _value;
    __value++
  ) {
    value[__value].getSolo() && paramValue++;
  }
  return paramValue;
}
function rememberMuted() {
  for (
    var value = busyItems(), _value = value.length, paramValue = 0;
    paramValue < _value;
    paramValue++
  ) {
    var __value = value[paramValue];
    mutedItems.push(__value);
  }
  msUntilLoopEnd() > 500 && restoreMutes();
}
function unsoloAll() {
  for (
    var value = busyItems(), _value = value.length, paramValue = 0;
    paramValue < _value;
    paramValue++
  ) {
    value[paramValue].setSolo(false);
  }
}
function stopPicto(value, _value, paramValue) {
  checkBonusCodes(value.getPicto(), false);
  1 == countSolo() &&
    value.getSolo() &&
    (value.setSolo(false), rememberMuted());
  value.deshabiller(_value, isVideoPlaying);
  value.desactiverClick();
  value.stopSound(paramValue);
  var __value = busyItems();
  if (1 == __value.length) {
    {
      var soundParam = __value[0];
      soundParam.getSolo() &&
        isHoverDevice &&
        !isTouchDevice &&
        soundParam.setSolo(false);
    }
  }
}
function drainQueue(value) {
  for (
    var _value = soundQueue.length,
      paramValue = isVideoPlaying ? 0.01 : 0.03,
      __value = 0,
      soundParam = _value - 1;
    __value < _value;
    __value++, soundParam--
  )
    stopPicto(soundQueue[__value], soundParam * paramValue, value);
  soundQueue = [];
}
function setPictosLook() {
  for (var value = 0, _value = items.length; value < _value; value++)
    "hover" != items[value].state && items[value].mode("regarde");
}
function resetPictos() {
  for (var value = 0, _value = items.length; value < _value; value++)
    items[value].mode("normal");
}
function handlePictoHover(value) {
  for (
    var _value = 0, paramValue = items.length;
    _value < paramValue;
    _value++
  ) {
    var __value = items[_value];
    if (__value.hitTestPicto(value)) {
      __value.rollover();
      __value.pictoHoverId = value.id;
    } else
      __value.pictoHoverId == value.id &&
        (__value.rollout(), (__value.pictoHoverId = null));
  }
}
function handlePictoDrop(value, _value) {
  var paramValue = 0,
    __value = !!isDefined(_value) && _value,
    soundParam = items.length,
    event = false;
  if (!__value && !isQuitting) {
    for (paramValue = 0; paramValue < soundParam; paramValue++)
      if (!event) {
        var unusedParam = items[paramValue];
        unusedParam.hitTestPicto(value) &&
          ((event = true), absorbPicto(unusedParam, value));
      }
  }
  if (event) {
    refreshActiveList();
    soundParam = items.length;
  } else value.replacer();
}
function absorbPicto(value, _value, paramValue, __value) {
  var soundParam = {
    ZmHXL: function (
      event,
      unusedParam,
      _unusedParam,
      __unusedParam,
      exitParam,
    ) {
      return event(unusedParam, _unusedParam, __unusedParam, exitParam);
    },
  };
  _value.absorber(value);
  checkBonusCodes(_value, true);
  setSoundSprite(value, _value, paramValue, __value);
  countSolo() > 0 && value.mute();
}
function refreshActiveList() {
  var value = {
    jMYzz: function (__value, soundParam) {
      return __value < soundParam;
    },
  };
  items = [];
  for (var _value = 0; value.jMYzz(_value, blocCount); _value++) {
    var paramValue = sliderControls[_value];
    paramValue.getBusy() || items.push(paramValue);
  }
}
var lastHoldTime = 0;
function checkHold() {
  var value = {
    kCFab: function (_value, paramValue) {
      return _value > paramValue;
    },
    QeUGg: function (_value, paramValue) {
      return _value - paramValue;
    },
  };
  value.kCFab(value.QeUGg(getTimestamp(), lastHoldTime), 350) &&
    (handlePauseResume(), (lastHoldTime = getTimestamp()));
}
function enableHold() {
  clockBtnEl
    .off()
    .on(events.down, function (value) {
      value.preventDefault();
      runOnce(checkHold);
    })
    .addClass("enable");
}
function disableHold() {
  clockBtnEl.off().removeClass("enable");
}
var currentTrack = null;
function selectTrack(value) {
  _isVideoPlaying = true;
  currentTrack = trackList[(trackIndex = value) - 1];
  triggerPredrop(true);
  var _value = roundToDecimals(getAnimDuration() / 1000, 2) - 0.5;
  _value = _value < 0.5 ? 0 : _value;
  TweenMax.delayedCall(_value, revealVideo);
}
function stopVideoOnError() {
  var value = {
    dCoGt: function (_value) {
      return _value();
    },
  };
  _isVideoPlaying && stopVideoPlay();
}
function revealVideo() {
  videoBoxEl.addClass("visible");
  fadeVideoEl[0].offsetHeight;
  9 != parseInt(appConfig.version) && fadeVideoEl.addClass("animateFadeIn");
  !isReplay &&
    !isRandomMode &&
    !hasMix &&
    (hideEl(pictoBoxEl, true), hideEl(loaderBoxEl, true));
}
function hideVideo() {
  videoBoxEl.removeClass();
  fadeVideoEl.removeClass();
  !isReplay &&
    !isRandomMode &&
    !hasMix &&
    (pointerLockEl.removeClass("pointerlock"),
    showEl(pictoBoxEl, true),
    showEl(loaderBoxEl, true));
}
function showBottomSlide() {
  isBottomSlide && !hasMix && bodyEl.addClass("bottomSlide");
}
function startVideoPlay() {
  videoBoxEl.addClass("visible");
  pointerLockEl.addClass("pointerlock");
  fadeVideoEl.removeClass();
  forceDropTouches();
  showBottomSlide();
  currentTrack.play();
  _isVideoPlaying = false;
  isVideoPlaying = true;
}
function stopVideoPlay() {
  killVideoTween();
  currentTrack && currentTrack.stop();
  showVideo();
  _isVideoPlaying = false;
  isVideoPlaying = false;
  trackIndex = 0;
  loopCount = 0;
  currentTrack = null;
}
function showVideo() {
  var decoder = legacyDecoder;
  if (videoBoxEl.hasClass("visible")) {
    fadeVideoEl.removeClass().addClass("show");
    fadeVideoEl[0].offsetHeight;
    if (bodyEl.hasClass("bottomSlide")) {
      bodyEl.removeClass("bottomSlide");
      videoBoxEl.one(eventName, function () {
        fadeVideoEl.addClass("animateFadeOut").one(animEndEvt, hideVideo);
      });
    } else fadeVideoEl.addClass("animateFadeOut").one(animEndEvt, hideVideo);
  } else hideVideo();
}
function killVideoTween() {
  TweenMax.killTweensOf(revealVideo);
}
function checkBonusCodes(value, _value) {
  for (var paramValue = value.id + 1, __value = 0; __value < total; __value++) {
    trackList[__value].checkCode(paramValue, _value);
  }
}
function unlockBonus() {
  if (!isReplay && !isRandomMode) {
    var value = currentTrack.getId(),
      _value = "v" + appConfig.version + "-bonus-complete";
    if (value >= (storage.getItem(_value) || 0) && value < total - 1) {
      var paramValue = value + 1;
      storage.setItem(_value, paramValue);
      trackList[paramValue].unlockme();
      showBonusNext();
    }
  }
}
function showEl(value, _value, paramValue) {
  _value
    ? addClassAnimated(value, "fade", "opacity", paramValue)
    : value.removeClass("fade");
  value.removeClass("hide");
}
function hideEl(value, _value, paramValue) {
  _value
    ? addClassAnimated(value, "fade", "opacity", paramValue)
    : value.removeClass("fade");
  value.addClass("hide");
}
var startTime,
  loopElapsed,
  animLoop,
  metroPlayer,
  audioLoading = false,
  isVideoPlaying = false,
  _isVideoPlaying = false,
  videoMode = false,
  trackIndex = 0,
  isSuspended = false,
  isBonusLoop = true,
  loopIndex = 0,
  loopCount = 0,
  posPercent = 0,
  animFrameIdx = 0,
  totalFrames = 0,
  halfTotalFrames = 0,
  frameScale = 0,
  percentPerMs = 0,
  soundBankIdx = 0,
  _startTime = 0,
  pauseStartTime = 0;
function finalizePlayback() {
  drainQueue();
  restoreMutes();
  isRandomMode && loopAudio.loop();
  isReplay &&
    (player.waitForReloop &&
      loopCount == currentTrack.nbLoop &&
      ((player.waitForReloop = false), (player.reloop = true)),
    progressBar.loop());
  isPlaying && runLoopCycle();
  showDragDropText && progressBar.loop();
}
function runLoopCycle() {
  var value = {
    yaNSc: function (_value) {
      return _value();
    },
  };
  isVideoPlaying &&
    loopCount == currentTrack.nbLoop &&
    appConfig.bonusendloopA &&
    !isBonusLoop &&
    (isBonusLoop = true);
  0 == loopIndex && keepScreenAwake();
  _startTime = getTimestamp();
  isPlaying = true;
  animFrameIdx = 0;
  isBonusLoop
    ? ((totalCount = 0), (soundBankIdx = 0))
    : ((totalCount = halfTotalFrames), (soundBankIdx = 1));
  clock.start(loopTime, isBonusLoop);
  metroPlayer.prepare(soundBank.metro[0].snd);
  isReplay && progressBar.isLastLoop()
    ? metroPlayer.onComplete(progressBar.loop)
    : metroPlayer.onComplete(finalizePlayback);
  (_isVideoPlaying || isVideoPlaying) && handleBonusLoop();
  isVideoPlaying || checkSliderReloops();
  triggerPredrop();
  metroPlayer.play();
  loopIndex++;
  isBonusLoop = !isBonusLoop;
}
function triggerPredrop(value) {
  var _value = {
    CFZar: function (paramValue, __value) {
      return paramValue > __value;
    },
    NQLvw: function (paramValue, __value) {
      return paramValue / __value;
    },
  };
  _isVideoPlaying &&
    (value
      ? (isBonusLoop || !appConfig.bonusloopA) &&
        _value.CFZar(msUntilLoopEnd(), 600) &&
        currentTrack.playPredrop(
          roundToDecimals(_value.NQLvw(loopElapsedMs(), 1000), 2),
        )
      : isBonusLoop || currentTrack.playPredrop(0));
}
function stopPlayback() {
  var value = {
    EABDm: function (__value) {
      return __value();
    },
  };
  isPlaying = false;
  isBonusLoop = true;
  loopIndex = 0;
  soundBankIdx = 0;
  clock.stop();
  stopVideoPlay();
  drainQueue(isVideoPlaying);
  metroPlayer.stop();
  disableHold();
  showDragDropText && stopRecording();
  isReplay && stopMix();
  allowSleepAgain();
}
function handleBonusLoop() {
  var value = {
      OMaCS: function (paramValue) {
        return paramValue();
      },
      LAPyn: function (paramValue) {
        return paramValue();
      },
    },
    _value = !appConfig.bonusloopA || isBonusLoop;
  isReplay && (_value = !!player.waitForReloop || _value);
  _value && !isVideoPlaying && (startVideoPlay(), hideBusyLoaders());
  isVideoPlaying &&
    ++loopCount > currentTrack.nbLoop &&
    (unlockBonus(), stopVideoPlay());
}
function checkSliderReloops() {
  for (var value = 0; value < blocCount; value++) {
    var _value = sliderControls[value];
    if (_value.getBusy()) {
      if (_value.waitOneLoop) {
        _value.showLoader();
        _value.waitOneLoop = false;
      } else restartSliderSound(_value);
    }
  }
}
function restartSliderSound(value) {
  var __value = value,
    soundParam = 0 == soundBankIdx ? "sndA" : "sndB";
  __value.sound.prepare(soundBank.sound[__value.getAssetId()][soundParam]);
  __value.hideLoader();
  __value.getMute() || __value.getHide() || __value.mode("anime");
  __value.playSound();
}
function resetTracks() {
  var value = {
    rkeEV: function (paramValue, __value) {
      return paramValue * __value;
    },
    iWUcR: function (paramValue, __value) {
      return paramValue(__value);
    },
  };
  startTime = getTimestamp();
  loopElapsed = loopElapsedMs();
  progressCount = getRemainingLoopMs();
  posPercent = value.rkeEV(loopElapsed, percentPerMs);
  activeCount = appConfig.bonusloopA
    ? roundToDecimals(
        100 - (activeCount = msUntilLoopEnd(!isBonusLoop) * percentPerMs) / 2,
        2,
      )
    : posPercent;
  animFrameIdx = Math.floor(loopElapsed * frameScale);
  clock.render();
  progressBar.render();
  isNil(currentTrack) || (isVideoPlaying && currentTrack.render());
  if (!isVideoPlaying) {
    canvasCapture.clear();
    for (var _value = 0; _value < blocCount; _value++)
      sliderControls[_value].draw();
  }
}
function resetPlayback() {
  isRandomMode && stopRandom();
  forceDropTouches();
  var value,
    _value,
    paramValue = busyItems();
  for (value = 0, _value = paramValue.length; value < _value; value++) {
    var __value = paramValue[value];
    soundQueue.push(__value);
  }
  for (value = 0, _value = trackList.length; value < _value; value++) {
    trackList[value].reinit();
  }
  fadeAudioOut(stopPlayback);
}
function hideBusyLoaders() {
  for (
    var value = busyItems(), _value = 0, paramValue = value.length;
    _value < paramValue;
    _value++
  )
    value[_value].hideLoader();
}
var _isPaused = false;
function handlePauseResume() {
  var decoder = legacyDecoder,
    value = {
      nkpjt: function (_value, paramValue) {
        return _value(paramValue);
      },
      yMaol: "bt.yes",
      QfNin: "XbHGI",
    };
  isPaused
    ? "GyNwJ" === value.QfNin
      ? (ax(ay) && az.preventDefault(),
        aA.electron
          ? aB.ipc.close()
          : aC.cordova &&
            aD.open(
              aE("txt.quitAppConfirm"),
              "",
              [aF(value.yMaol), aG("bt.no")],
              [
                () => {
                  aJ.app.exitApp();
                },
              ],
            ),
        aI.close())
      : ((_isPaused = false), resumeGame())
    : ((_isPaused = true), pauseGame());
}
function pauseGame() {
  var value = {
    iMCcj: function (_value) {
      return _value();
    },
    mHGwN: function (_value, paramValue) {
      return _value(paramValue);
    },
  };
  !isPaused &&
    ((isPaused = true),
    (pauseStartTime = getTimestamp()),
    bodyEl.addClass("pause"),
    suspendAudioContext(),
    isGameOpen &&
      (toolMenuOpen && closeToolMenu(),
      isPlaying &&
        !isStopping &&
        (clock.pause(),
        TweenMax.pauseAll(),
        currentTrack && currentTrack.pause()),
      isStopping && clearTimeout(markLoopTimer),
      animLoop.stop(),
      forceDropTouches()));
}
function resumeGame() {
  var value = {
    nHlpX: function (_value) {
      return _value();
    },
  };
  isPaused &&
    ((isPaused = false),
    (_startTime += getTimestamp() - pauseStartTime),
    bodyEl.removeClass("pause"),
    resumeAudioContext(),
    isGameOpen &&
      (isPlaying &&
        !isStopping &&
        (clock.resume(),
        TweenMax.resumeAll(),
        currentTrack && currentTrack.resume()),
      isStopping && markLoop(),
      animLoop.start()));
}
function suspendPlayback() {
  pauseGame();
  isSuspended = true;
  showLock();
  TweenMax.killTweensOf(finishResume);
}
function resumePlayback() {
  isSuspended = false;
  preloadEnabled = true;
  TweenMax.killTweensOf(finishResume);
  TweenMax.delayedCall(0.25, finishResume);
}
function finishResume() {
  hideLock();
  isGameOpen &&
  null != messagePopup &&
  "dialogStillHere" != messagePopup.$div.attr("data-name")
    ? showStillHereDialog()
    : _isPaused || resumeGame();
}
function preloadAndResume() {
  showLock();
  preloadAssets(function () {
    var value = {
      xSRoR: "false",
    };
    {
      _isPaused || resumeGame();
      hideLock();
    }
  });
}
function suspendAudioContext() {
  var decoder = legacyDecoder,
    value = {
      ARfRP: function (_value, paramValue) {
        return _value(paramValue);
      },
    };
  fadeAudioOut(() => {
    audioCtx
      .suspend()
      .then(() => {})
      .catch((_value) => {});
  });
}
function resumeAudioContext() {
  audioCtx
    .resume()
    .then(() => {
      checkAudioClock()
        .then(() => {
          fadeAudioIn();
        })
        .catch((value) => {
          resetPlayback();
        });
    })
    .catch((value) => {
      resetPlayback();
    });
}
var audioCtx,
  isStopping = false;
function stopAllPlayback() {
  if (!isPaused && !isStopping) {
    isStopping = true;
    isPlaying = false;
    metroPlayer.stop();
    stopAllBusyItems();
    player.stop();
    progressBar.froze();
    animLoop.stop();
    clock.stop(true);
    canvasCapture.saveImage();
    canvasCapture.showImage();
    if (isDefined(currentTrack)) {
      if (_isVideoPlaying) stopVideoPlay();
      else
        isVideoPlaying &&
          (killVideoTween(),
          currentTrack.sound.stop(),
          currentTrack.pause(),
          (isVideoPlaying = false));
    }
  }
}
function resumeLoopCycle(value) {
  var _value = {
    OyYwQ: function (soundParam) {
      return soundParam();
    },
    ArYtr: "show animateFadeOut",
  };
  if (!isPaused && isStopping) {
    isStopping = false;
    var paramValue = currentTrack,
      __value = false;
    player.loop(value);
    animLoop.start();
    progressBar.unfroze();
    paramValue &&
      (videoMode
        ? currentTrack.getId() != paramValue.getId()
          ? paramValue.stop()
          : (__value = true)
        : stopVideoPlay());
    if (videoMode) {
      videoMode = false;
      player.waitForReloop = true;
      runLoopCycle();
      !__value &&
        (fadeVideoEl[0].offsetHeight,
        fadeVideoEl.removeClass().addClass(_value.ArYtr));
    } else canvasCapture.showImage();
  }
}
function stopAllBusyItems() {
  var value = {
    HFjrk: function (soundParam) {
      return soundParam();
    },
    Bcprh: function (soundParam, event, unusedParam) {
      return soundParam(event, unusedParam);
    },
  };
  for (
    var _value = busyItems(), paramValue = 0, __value = _value.length;
    paramValue < __value;
    paramValue++
  ) {
    checkBonusCodes(_value[paramValue].getPicto(), false);
    _value[paramValue].stopSound();
    _value[paramValue].deshabiller(0, true);
    _value[paramValue].desactiverClick();
  }
}
function launchTrackVideo(value, _value) {
  var paramValue = {
    GnpbQ: function (__value, soundParam) {
      return __value - soundParam;
    },
  };
  videoMode = true;
  _isVideoPlaying = true;
  (currentTrack = trackList[(trackIndex = value)]).prepareVideo(_value);
  loopCount = paramValue.GnpbQ(_value, 1);
}
function updateTrackSelection(value) {
  var _value = {
    ZHYhY: function (__unusedParam, exitParam) {
      return __unusedParam < exitParam;
    },
  };
  for (
    var paramValue = busyItems(),
      __value = trackList[value - 1],
      soundParam = [],
      event = 0,
      unusedParam = paramValue.length;
    _value.ZHYhY(event, unusedParam);
    event++
  ) {
    var _unusedParam = paramValue[event].getPicto().id;
    __value.hasCode(_unusedParam + 1) && soundParam.push(paramValue[event].id);
  }
  applyHideSelection(soundParam);
  refreshTrackCodes(value);
}
function applyHideSelection(value) {
  var _value = {
    dhzcO: function (unusedParam, _unusedParam) {
      return unusedParam > _unusedParam;
    },
  };
  TweenMax.killTweensOf(revealSelected);
  var paramValue = busyItems();
  if (_value.dhzcO(paramValue.length, 1))
    for (
      var __value = 0, soundParam = paramValue.length;
      __value < soundParam;
      __value++
    ) {
      var event = paramValue[__value];
      listContains(value, event.id)
        ? event.getHide() && event.stopHidingYourself()
        : event.hideYourself();
    }
}
function delayReveal(value) {
  var _value = {
      SKfDC: function (event, unusedParam) {
        return event < unusedParam;
      },
      slZxg: function (event, unusedParam, _unusedParam) {
        return event(unusedParam, _unusedParam);
      },
      jxMXL: function (event) {
        return event();
      },
    },
    paramValue = getHiddenItems(),
    __value = value || 0,
    soundParam = _value.SKfDC(
      roundToDecimals((getTimestamp() - __value) / 1000, 2),
      1,
    )
      ? 1
      : 0.1;
  TweenMax.delayedCall(soundParam, revealSelected, [paramValue]);
}
function revealSelected(value) {
  for (var _value = 0, paramValue = value.length; _value < paramValue; _value++)
    value[_value].stopHidingYourself();
  revealAll();
}
function refreshTrackCodes(value) {
  var _value = {
    ZHbEe: function (__unusedParam, exitParam) {
      return __unusedParam - exitParam;
    },
  };
  revealAll();
  for (
    var paramValue = trackList[_value.ZHbEe(value, 1)].getCode(),
      __value = paramValue.length,
      soundParam = 0,
      event = pictos.length;
    soundParam < event;
    soundParam++
  )
    for (
      var unusedParam = pictos[soundParam], _unusedParam = 0;
      _unusedParam < __value;
      _unusedParam++
    )
      listContains(paramValue, unusedParam.id + 1) ||
        unusedParam.hideYourself();
}
function revealAll() {
  for (var value = 0, _value = pictos.length; value < _value; value++)
    pictos[value].stopHiddingYourself();
}
function formatDateTime(value, _value) {
  var paramValue = {
    xKZLN: function (_paramValue, ___value) {
      return _paramValue + ___value;
    },
    RKiRx: function (_paramValue, ___value) {
      return _paramValue + ___value;
    },
    UwLES: function (_paramValue, ___value) {
      return _paramValue + ___value;
    },
  };
  value = -1 == value.indexOf("/") ? value.split("-").join("/") : value;
  var __value = new Date(value);
  if (_value) {
    var soundParam = __value.getHours(),
      event = __value.getMinutes(),
      unusedParam = __value.getSeconds();
    return (
      (soundParam =
        soundParam < 10
          ? (soundParam = String("0" + soundParam))
          : String(soundParam)),
      (event =
        event < 10
          ? (event = String(paramValue.xKZLN("0", event)))
          : String(event)),
      (unusedParam =
        unusedParam < 10
          ? (unusedParam = String(paramValue.RKiRx("0", unusedParam)))
          : String(unusedParam)),
      String(soundParam + ":" + event + ":" + unusedParam)
    );
  }
  var _unusedParam = __value.getDate(),
    __unusedParam = __value.getMonth(),
    exitParam = __value.getFullYear(),
    error =
      _unusedParam +
      " " +
      translateText("txt.months")[__unusedParam] +
      " " +
      exitParam;
  return (
    ("zh-cn" != langCode.toLowerCase() && "zh-tw" != langCode.toLowerCase()) ||
      (error =
        paramValue.RKiRx(
          paramValue.UwLES(exitParam + " 年 " + (__unusedParam + 1), " 月 "),
          _unusedParam,
        ) + " 日"),
    error
  );
}
function loopElapsedMs(value) {
  var _value = {
    hssAd: function (paramValue, __value) {
      return paramValue - __value;
    },
  };
  return isPlaying || value ? _value.hssAd(startTime, _startTime) : 0;
}
function getRemainingLoopMs() {
  var value = {
    LVgcf: function (_value, paramValue) {
      return _value - paramValue;
    },
  };
  return value.LVgcf(loopTime, loopElapsedMs());
}
function msUntilLoopEnd(value) {
  var _value = {
    oTvAX: function (paramValue) {
      return paramValue();
    },
  };
  return (value = undefined !== value && value)
    ? 2 * loopTime - (getTimestamp() - _startTime)
    : loopTime - (getTimestamp() - _startTime);
}
function getAnimDuration() {
  return msUntilLoopEnd(!!appConfig.bonusloopA && !isBonusLoop);
}
function drawRandom(value) {
  var _value = Math.floor(Math.random() * value.length);
  return value.splice(_value, 1)[0];
}
function busyItems() {
  for (var value = [], _value = 0; _value < blocCount; _value++) {
    var paramValue = sliderControls[_value];
    paramValue.getBusy() && value.push(paramValue);
  }
  return value;
}
function unmutedItems() {
  for (
    var value = [],
      _value = busyItems(),
      paramValue = 0,
      __value = _value.length;
    paramValue < __value;
    paramValue++
  ) {
    var soundParam = _value[paramValue];
    soundParam.getMute() || value.push(soundParam);
  }
  return value;
}
function idleItems() {
  var value = {
    RCZNS: function (soundParam, event) {
      return soundParam !== event;
    },
  };
  for (var _value = [], paramValue = 0; paramValue < blocCount; paramValue++) {
    if (value.RCZNS("bSwsv", "bSwsv"))
      ah.forEach(function (options) {
        ax == ay(az) + options + aA && (aB = true);
      });
    else {
      var __value = sliderControls[paramValue];
      __value.getBusy() || _value.push(__value);
    }
  }
  return _value;
}
function collectUsedPictos() {
  for (var value = [], _value = 0; _value < animCount; _value++) {
    var paramValue = pictos[_value];
    paramValue.used && value.push(paramValue);
  }
  return value;
}
function unusedItems() {
  var value = {
    XzHCL: function (soundParam, event) {
      return soundParam < event;
    },
  };
  for (
    var _value = [], paramValue = 0;
    value.XzHCL(paramValue, animCount);
    paramValue++
  ) {
    var __value = pictos[paramValue];
    __value.used || _value.push(__value);
  }
  return _value;
}
function getHiddenItems() {
  for (
    var value = [],
      _value = busyItems(),
      paramValue = 0,
      __value = _value.length;
    paramValue < __value;
    paramValue++
  ) {
    var soundParam = _value[paramValue];
    soundParam.getHide() && value.push(soundParam);
  }
  return value;
}
function showLock() {
  lockAllEl.addClass("show");
  forceDropTouches();
}
function hideLock() {
  lockAllEl.removeClass("show");
}
async function readFile(value) {
  var strings = legacyDecoder,
    _value = {
      WWHvu: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  value.path = value.path || "";
  value.file = value.file || "";
  if (window.cordova)
    return new Promise((paramValue, __value) => {
      var decoder = strings;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (soundParam) => {
              var _decoder = decoder;
              soundParam.getDirectory(
                value.path,
                {
                  create: false,
                },
                (event) => {
                  var __decoder = _decoder;
                  event.getFile(
                    value.file,
                    {
                      create: false,
                    },
                    (unusedParam) => {
                      var ___decoder = __decoder;
                      unusedParam.file((_unusedParam) => {
                        var ____decoder = ___decoder;
                        const __unusedParam = new FileReader();
                        __unusedParam.onload = (exitParam) => {
                          var fileReadState = ____decoder;
                          paramValue({
                            data: JSON.parse(exitParam.target.result),
                          });
                        };
                        __unusedParam.onerror = (exitParam) =>
                          __value(new Error("Read bug"));
                        __unusedParam.readAsText(_unusedParam);
                      });
                    },
                    (unusedParam) =>
                      paramValue({
                        notfound: true,
                      }),
                  );
                },
                (event) =>
                  paramValue({
                    notfound: true,
                  }),
              );
            },
            (soundParam) => __value(new Error("Root folder not found")),
          )
        : __value(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((paramValue, __value) => {
      var ipcState = strings;
      if (electron.ipc && electron.ipc.readUserFile) {
        var soundParam = electron.ipc.readUserFile({
          path: value.path,
          file: value.file,
        });
        soundParam.data
          ? paramValue({
              data: JSON.parse(soundParam.data),
            })
          : soundParam.notfound
            ? paramValue({
                notfound: 1,
              })
            : __value(new Error("IPC read"));
      } else __value(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function writeFile(value) {
  var strings = legacyDecoder;
  value.path = value.path || "";
  value.file = value.file || "";
  if (window.cordova)
    return new Promise((_value, paramValue) => {
      var decoder = strings;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (__value) => {
              var _decoder = decoder;
              __value.getDirectory(
                value.path,
                {
                  create: true,
                },
                (soundParam) => {
                  var __decoder = _decoder,
                    event = {
                      zwjot: "ojmqN",
                    };
                  soundParam.getFile(
                    value.file,
                    {
                      create: true,
                    },
                    (unusedParam) => {
                      var ___decoder = __decoder;
                      unusedParam.createWriter((_unusedParam) => {
                        var ____decoder = ___decoder;
                        "IqMbA" !== event.zwjot
                          ? ((_unusedParam.onwriteend = () =>
                              _value({
                                ok: true,
                              })),
                            (_unusedParam.onerror = (__unusedParam) =>
                              paramValue(new Error("File writer"))),
                            _unusedParam.write(
                              JSON.stringify(value.data, null, 2),
                            ))
                          : this.addClass("animateFadeOut").one(
                              paramValue,
                              function (exitParam) {
                                var actionState = ____decoder;
                                soundParam(exitParam.target).removeClass(
                                  "animateFadeIn animateFadeOut",
                                );
                              },
                            );
                      });
                    },
                    (unusedParam) => paramValue(new Error("Write file")),
                  );
                },
                (soundParam) => paramValue(new Error("Write folder")),
              );
            },
            (__value) => paramValue(new Error("Root folder not found")),
          )
        : paramValue(new Error("file plugin missing"));
    });
  if (window.electron)
    return new Promise((_value, paramValue) => {
      var appendState = strings;
      if (electron.ipc && electron.ipc.writeUserFile) {
        var __value = electron.ipc.writeUserFile({
          path: value.path,
          file: value.file,
          data: JSON.stringify(value.data, null, 2),
        });
        __value.ok
          ? _value({
              ok: true,
            })
          : paramValue(new Error(__value.msg));
      } else paramValue(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function deleteFile(value) {
  var strings = legacyDecoder,
    _value = {
      yglOu: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  value.path = value.path || "";
  value.file = value.file || "";
  if (window.cordova)
    return new Promise((paramValue, __value) => {
      var decoder = strings;
      if (
        window.hasOwnProperty("resolveLocalFileSystemURL") &&
        cordova.hasOwnProperty("file")
      ) {
        let soundParam =
          cordova.file.dataDirectory +
          value.path +
          (value.file ? "/" + value.file : "");
        window.resolveLocalFileSystemURL(
          soundParam,
          (event) => {
            event.isFile
              ? event.remove(
                  () =>
                    paramValue({
                      ok: 1,
                    }),
                  (unusedParam) => __value(new Error("Delete file")),
                )
              : event.isDirectory
                ? event.removeRecursively(
                    () =>
                      paramValue({
                        ok: 1,
                      }),
                    (unusedParam) => __value(new Error("Delete folder")),
                  )
                : __value(new Error("Unknown entry type"));
          },
          (event) => __value(new Error("Root folder not found")),
        );
      } else __value(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((paramValue, __value) => {
      var wvState = strings;
      if (electron.ipc && electron.ipc.deleteUserFile) {
        var soundParam = electron.ipc.deleteUserFile({
          path: value.path,
          file: value.file,
        });
        soundParam.ok
          ? paramValue({
              ok: 1,
            })
          : soundParam.notfound
            ? __value(new Error("Not found"))
            : __value(new Error(soundParam.msg));
      } else __value(new Error("IPC missing"));
    });
  throw new Error("Env bug");
}
async function listUserFiles(value) {
  var strings = legacyDecoder,
    _value = {
      TJtwR: "Env bug",
    };
  if (window.cordova)
    return new Promise((paramValue, __value) => {
      var decoder = strings;
      window.hasOwnProperty("resolveLocalFileSystemURL") &&
      cordova.hasOwnProperty("file")
        ? window.resolveLocalFileSystemURL(
            cordova.file.dataDirectory,
            (soundParam) => {
              var _decoder = decoder;
              soundParam.getDirectory(
                value.path,
                {
                  create: false,
                },
                (event) => {
                  var __decoder = _decoder,
                    unusedParam = {
                      ETqrx: function (error) {
                        return error();
                      },
                    };
                  const _unusedParam = event.createReader(),
                    __unusedParam = [],
                    exitParam = () => {
                      var decoderRef = __decoder;
                      _unusedParam.readEntries(
                        (error) => {
                          var _lookup = lookup,
                            _paramValue = {
                              CuxoT: "pop.noCoServerText",
                            };
                          {
                            if (error.length > 0) {
                              error.forEach((___value) => {
                                var lookupRef = _lookup;
                                __unusedParam.push({
                                  name: ___value.name,
                                  isDirectory: ___value.isDirectory,
                                  isFile: ___value.isFile,
                                });
                              });
                              exitParam();
                            } else paramValue(__unusedParam);
                          }
                        },
                        (error) => __value(new Error("Read bug")),
                      );
                    };
                  exitParam();
                },
                (event) => __value(new Error("Folder not found")),
              );
            },
            (soundParam) => __value(new Error("Root not found")),
          )
        : __value(new Error("File plugin missing"));
    });
  if (window.electron)
    return new Promise((paramValue, __value) => {
      var stringsRef = strings;
      electron.ipc && electron.ipc.deleteUserFile
        ? paramValue(
            electron.ipc.listUserFiles({
              path: value.path,
            }),
          )
        : __value(new Error("IPC missing"));
    });
  throw new Error(_value.TJtwR);
}
var gainNode, deferredFn;
function resumeAudio() {
  var value = {
    zQcNO: function (_value) {
      return _value();
    },
  };
  return new Promise(function (_value, paramValue) {
    unlockAudio();
    initAudioContext();
    audioCtx
      .resume()
      .then(() => {
        _value();
      })
      .catch((__value) => {
        paramValue(__value);
      });
  });
}
function initAudioContext() {
  (audioCtx = new AudioContext()).onstatechange = handleAudioStateChange;
  audioCtx.hasOwnProperty("sampleRate");
  audioCtx.hasOwnProperty("baseLatency");
  (gainNode = audioCtx.createGain()).connect(audioCtx.destination);
  gainNode.gain.value = 0;
}
function unlockAudio() {
  var value = {
    AXTkI: function (__value, soundParam) {
      return __value / soundParam;
    },
  };
  if (audioCtx) {
    var _value = audioCtx.createBuffer(2, value.AXTkI(44100, 2), 44100),
      paramValue = audioCtx.createBufferSource();
    paramValue.buffer = _value;
    paramValue.connect(audioCtx.destination);
    paramValue.start(0);
    paramValue.disconnect();
    audioCtx.close();
    audioCtx = null;
  }
}
function fadeAudioOut(value) {
  var decoder = legacyDecoder;
  gainNode.gain.cancelScheduledValues(audioCtx.currentTime);
  gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.015);
  setTimeout(() => {
    gainNode.gain.value = 0;
    value && value();
  }, 90);
}
function fadeAudioIn(value) {
  var decoder = legacyDecoder;
  gainNode.gain.cancelScheduledValues(audioCtx.currentTime);
  gainNode.gain.setTargetAtTime(1, audioCtx.currentTime, 0.015);
  setTimeout(() => {
    gainNode.gain.value = 1;
    value && value();
  }, 90);
}
function handleAudioStateChange() {
  var value = {
    JPxUq: function (_value) {
      return _value();
    },
  };
  audioCtx &&
    "running" != audioCtx.state &&
    isGameOpen &&
    isPlaying &&
    !isPaused &&
    !isSuspended &&
    (suspendPlayback(), resumePlayback());
}
function checkAudioClock() {
  var value = {
    JCVYL: function (_value, paramValue, __value) {
      return _value(paramValue, __value);
    },
  };
  return new Promise(function (_value, paramValue) {
    var _lookup = lookup;
    if (audioCtx && audioCtx.currentTime) {
      var __value = audioCtx.currentTime;
      setTimeout(() => {
        var callbackRef = _lookup;
        __value == audioCtx.currentTime
          ? paramValue(new Error("audioCtx.currentTime is stuck"))
          : _value();
      }, 150);
    } else paramValue(new Error("audioCtx or audioCtx.currentTime is null"));
  });
}
var preloadEnabled = true;
function preloadAssets(value) {
  var decoder = legacyDecoder;
  if (!preloadEnabled) return (value && value(), false);
  preloadEnabled = false;
  var _value = new AudioChannel();
  _value.setSilence();
  _value.prepare(soundBank.sound[0].sndA);
  _value.play();
  _value.stop();
  if (trackList.length) {
    var paramValue = 0;
    trackList.forEach(function (__value) {
      var _decoder = decoder,
        soundParam = __value.video.currentTime;
      __value.video
        .play()
        .then(function () {
          var responseRef = _decoder;
          __value.video.pause();
          __value.video.currentTime = soundParam;
          ++paramValue == trackList.length && value && value();
        })
        .catch(function (event) {
          var errorResponse = _decoder;
          showError({
            error: "force video play",
          });
          throw new Error(event);
        });
    });
  } else value && value();
}
function __noop() {}
function noop2() {}
function noop3() {}
function returnFalse() {
  return false;
}
var AudioChannel = function (value) {
    var decoder = legacyDecoder,
      _value = {
        XGbHg: function (error, _paramValue) {
          return error - _paramValue;
        },
        wmvAr: function (error, _paramValue) {
          return error !== _paramValue;
        },
        wfbPT: "Aucun AudioContxt n'a été déclaré",
      };
    if ("object" != typeof audioCtx || !audioCtx) throw new Error(_value.wfbPT);
    var paramValue = this,
      __value = null,
      soundParam = null,
      event = null,
      unusedParam = 0,
      _unusedParam = false,
      __unusedParam = false,
      exitParam = false;
    this.getMute = function () {
      return _unusedParam;
    };
    this.getDuration = function () {
      return null != soundParam ? soundParam.duration : 0;
    };
    this.getCurrentTime = function () {
      return null != __value && null != __value.context
        ? __value.context.currentTime
        : 0;
    };
    this.setSilence = function () {
      exitParam = true;
    };
    this.setVolume = function (error) {
      event.gain.setValueAtTime(error, audioCtx.currentTime);
    };
    this.onComplete = function (error) {
      __value.onended = error;
      0;
    };
    this.prepare = function (error, _paramValue) {
      soundParam = error;
      event = audioCtx.createGain();
      (__value = audioCtx.createBufferSource()).buffer = soundParam;
      var ___value = 0 == _paramValue || _unusedParam || exitParam ? 0 : 1;
      paramValue.setVolume(___value);
      __value.connect(event);
      event.connect(gainNode);
      gainNode.connect(audioCtx.destination);
    };
    this.play = function (error, _paramValue) {
      __unusedParam = true;
      unusedParam =
        (unusedParam =
          (unusedParam = roundToDecimals(error, 3) || 0) >
          paramValue.getDuration()
            ? _value.XGbHg(roundToDecimals(paramValue.getDuration(), 2), 0.01)
            : unusedParam) < 0
          ? 0
          : unusedParam;
      __value.start(0, unusedParam);
      _value.wmvAr(true, _paramValue) ||
        _unusedParam ||
        exitParam ||
        paramValue.fadeIn();
    };
    this.stop = function (error) {
      error || null == __value || !__unusedParam || exitParam || _unusedParam
        ? paramValue.stopSource()
        : paramValue.fadeOut(true);
    };
    this.stopSource = function () {
      null != __value &&
        __unusedParam &&
        (__value.stop(0), (__value.onended = null));
      __value = null;
      event = null;
      _unusedParam = false;
      unusedParam = 0;
      0;
      __unusedParam = false;
    };
    this.fadeOut = function (error) {
      event.gain.setTargetAtTime(0, audioCtx.currentTime, 0.015);
      error &&
        (__value.stop(audioCtx.currentTime + 0.09),
        (__value.onended = paramValue.stopSource));
    };
    this.fadeIn = function () {
      event.gain.setTargetAtTime(1, audioCtx.currentTime, 0.015);
    };
    this.mute = function () {
      __value && !exitParam && paramValue.fadeOut();
      _unusedParam = true;
    };
    this.unmute = function () {
      __value && !exitParam && paramValue.fadeIn();
      _unusedParam = false;
    };
  },
  dropQueue = [];
function bindTouchEvents() {
  document.body.addEventListener(events.down, handlePointerDown);
  document.body.addEventListener(events.up, handleTouchEnd);
  document.body.addEventListener(events.cancel, handleTouchEnd);
  document.body.addEventListener(events.leave, handleTouchEnd);
  document.body.addEventListener(events.move, handlePointerMove);
}
function handlePointerDown(value) {
  var decoder = legacyDecoder,
    _value = {
      BeqIC: "liked",
      tqUer: function (_unusedParam, __unusedParam) {
        return _unusedParam || __unusedParam;
      },
      bPOec: "cdnUy",
      LYBFp: "QXypg",
    };
  if (isHitzone(value)) {
    var paramValue = "targetTouches" in value ? value.targetTouches[0] : value,
      __value = paramValue.target.parentNode.dataset.pictoNum,
      soundParam = pictos[__value];
    if (!soundParam.locked) {
      if (_value.bPOec === "xIUnp") {
        !(function () {
          var _decoder = decoder;
          unusedParam.addClass(_value.BeqIC);
          aq.delayedCall(0.5, function () {
            var elRef = _decoder;
            aw.removeClass("disabled");
          });
        })();
        aj("nblike");
      } else {
        pointerX = paramValue.pageX;
        pointerY = paramValue.pageY;
        if (!soundParam.onDrag && -1 == findTouchIndex("pictoNum", __value)) {
          if (_value.LYBFp === "QXypg") {
            var event = {
              event: value,
              uniqueId:
                "identifier" in paramValue
                  ? paramValue.identifier
                  : paramValue.pointerId,
              picto: soundParam,
              pictoNum: __value,
              dropForced: false,
            };
            if (soundParam.used) soundParam.usedTouchStart();
            else {
              soundParam.startDrag();
              soundParam.moveDrag(paramValue.pageX, paramValue.pageY);
              setPictosLook();
            }
            dropQueue.push(event);
          } else {
            ah = _value.tqUer(aj, "id");
            for (var unusedParam in unusedParam)
              if (aq == av[unusedParam][aw]) return true;
            return false;
          }
        }
      }
    }
  }
}
function handleTouchEnd(value) {
  var _value = {
    XmxAs: function (soundParam, event) {
      return soundParam >= event;
    },
    IZdtV: function (soundParam, event, unusedParam) {
      return soundParam(event, unusedParam);
    },
  };
  if (dropQueue.length) {
    var paramValue = findTouchIndex(
      "uniqueId",
      (value = "changedTouches" in value ? value.changedTouches[0] : value)[
        "identifier" in value ? "identifier" : "pointerId"
      ],
    );
    if (_value.XmxAs(paramValue, 0)) {
      var __value = dropQueue[paramValue].picto;
      if (__value.used) __value.usedTouchEnd();
      else {
        __value.stopDrag();
        handlePictoDrop(__value, dropQueue[paramValue].dropForced);
      }
      1 == dropQueue.length && resetPictos();
      dropQueue.splice(paramValue, 1);
    }
  }
}
function forceDropTouches() {
  for (; dropQueue.length;) {
    var value = dropQueue[0];
    value.dropForced = true;
    handleTouchEnd(value.event);
  }
}
function handlePointerMove(value) {
  var decoder = legacyDecoder,
    _value = {
      mfAzJ: function (soundParam, _event) {
        return soundParam(_event);
      },
      owSRD: "#mixlist #latestbox .boxinfo",
      UUKAQ: "targetTouches",
      bpdyk: function (soundParam, _event) {
        return soundParam in _event;
      },
      MEfOB: "identifier",
      SwRkz: function (soundParam, _event) {
        return soundParam !== _event;
      },
      VWeHt: "gautS",
    };
  if (dropQueue.length) {
    var paramValue = findTouchIndex(
      "uniqueId",
      (value = _value.UUKAQ in value ? value.targetTouches[0] : value)[
        _value.bpdyk("identifier", value) ? _value.MEfOB : "pointerId"
      ],
    );
    if (paramValue >= 0) {
      if (_value.SwRkz(_value.VWeHt, "TrQQt")) {
        var __value = dropQueue[paramValue].picto;
        __value.onDrag &&
          (__value.moveDrag(value.pageX, value.pageY),
          handlePictoHover(__value),
          (pointerX = dropQueue[dropQueue.length - 1].picto.pointerAxis.px),
          (pointerY = dropQueue[dropQueue.length - 1].picto.pointerAxis.py));
      } else {
        bI
          ? bJ("#home #box-version .txt").html(
              "INCREDIMOD by <span>" + bK.credit.crewname + "</span>",
            )
          : bL("#home #box-version .txt").html(
              "INCREDIBOX <span>V" + bM.version + "</span>",
            );
        bN("#home #box-title .txt").html(bO.name);
        bP("#mixlist .tab#tab-latest .txt").html(bQ.bt.latest);
        bR("#mixlist .tab#tab-top50 .txt").html(bS.bt.top50);
        bT("#mixlist .tab#tab-search .txt").html(bU.bt.search);
        bV("#mixlist .tab#tab-mixlist .txt").html(bW.bt.myMix);
        bX("#mixlist .tab-filter #bt-name .txt").html(bY.bt.djname);
        bZ("#mixlist .tab-filter #bt-title .txt").html(c0.bt.mixtitle);
        c1("#mixlist .tab-filter #bt-dedi .txt").html(
          c2.txt.dedicatedTo.split("%{name}").join(""),
        );
        c3("#mixlist .tab-filter #bt-mymix .txt").html(c4.bt.myMix);
        c5("#mixlist .tab-filter #bt-myfav .txt").html(c6.bt.myFav);
        c7("#mixlist .tab-filter #bt-day .txt").html(c8.bt.day);
        c9("#mixlist .tab-filter #bt-week .txt").html(cb.bt.week);
        cg("#mixlist .tab-filter #bt-month .txt").html(ch.bt.month);
        cj("#mixlist .tab-filter #bt-year .txt").html(ck.bt.year);
        cq("#mixlist .scroll:not(#list-mymix) .infoListmix").html(
          cv.txt.top50Info,
        );
        cw.totalNbMix > 0
          ? cx("#mixlist #latestbox .boxinfo").html(
              cy.txt.latestMixInfo
                .replace("%{mix_total}", cz(cA.totalNbMix))
                .replace("%{version_name}", cB.name),
            )
          : cC(_value.owSRD).html(cD.txt.latestMixInfo.split("<br>")[0]);
        cE("#mixlist #list-day .boxinfo").html(cF.txt.top50Info);
        cG("#mixlist #list-week .boxinfo").html(cH.txt.top50Info);
        cI("#mixlist #list-month .boxinfo").html(cJ.txt.top50Info);
        cK("#mixlist #list-year .boxinfo").html(cL.txt.top50Info);
        cM("#mixlist .box-info .offline .txt").html(cN.txt.offline);
        cO("#watch-info #bt-save .txt").html(cP.bt.save);
        cQ("#watch-info .offline .txt").html(cR.txt.offline);
        if (cS && cT.getMixlist) {
          var event =
            0 == d5.getMixlist().length
              ? d6("txt.mixlistEmpty")
              : d7("txt.mixlistInfo");
          d8("#mixlist #list-mymix .boxinfo").html(event);
        }
        cY("#watch-info .date, .box-info .date").each(function () {
          if (event(this).attr("data-date")) {
            var dateStr = dj(this).attr("data-date");
            dk(this).html(dq(dateStr));
          }
        });
        d3("#pop-switch .title").html(d4.txt.enjoyVersion);
      }
    }
  }
}
function isHitzone(value) {
  return (
    value.target.classList.contains("hitzone") &&
    value.target.parentNode.classList.contains("picto")
  );
}
function findTouchIndex(value, _value) {
  return dropQueue.findIndex((paramValue) => paramValue[value] == _value);
}
var activeTabEl,
  activeFilterBtnEl,
  pageBoxEl,
  pictoItem = function (value, _value) {
    var decoder = legacyDecoder,
      paramValue = {
        dKdvI: "ZKmGG",
        zDvQu: "AJJUX",
        OBeqG: function (__unusedParam, exitParam) {
          return __unusedParam + exitParam;
        },
      },
      __value,
      soundParam = this,
      event = _value.find("#picto" + value),
      unusedParam = 0,
      _unusedParam = isSmallScreen ? 1.1 : 1.2;
    this.id = value;
    this.used = false;
    this.locked = false;
    this.onDrag = false;
    this.polo = null;
    this.pointerAxis = {
      px: 0,
      py: 0,
    };
    this.startDrag = function () {
      __value = event[0].getBoundingClientRect();
      soundParam.onDrag = true;
      event.removeClass("flashme");
      event.addClass("drag");
    };
    this.moveDrag = function (__unusedParam, exitParam) {
      soundParam.setTranslation(__unusedParam, exitParam);
    };
    this.stopDrag = function () {
      soundParam.onDrag = false;
      event.removeClass("drag");
    };
    this.replacer = function () {
      soundParam.locked = true;
      event.addClass("replacer").one(animEndEvt, soundParam.replacerFini);
    };
    this.absorber = function (__unusedParam) {
      event.css({
        transform: "translate3d(0px, 0px, 0px)",
      });
      event.removeClass("replacer");
      event.addClass("griser");
      soundParam.used = true;
      soundParam.polo = __unusedParam;
    };
    this.reactiver = function (__unusedParam) {
      var _decoder = decoder;
      {
        soundParam.locked = true;
        var exitParam = !!isDefined(__unusedParam) && __unusedParam;
        event.removeClass("griser");
        soundParam.polo = null;
        !exitParam || isRandomMode || isReplay
          ? soundParam.replacerFini()
          : event.addClass("flashme").one(animEndEvt, function (error) {
              var stateRef = _decoder;
              $(error.target).removeClass("flashme");
              soundParam.replacerFini();
            });
      }
    };
    this.replacerFini = function () {
      event.removeClass("replacer");
      event.css({
        transform: "translate3d(0px, 0px, 0px)",
      });
      soundParam.used = false;
      soundParam.locked = false;
      soundParam.pointerAxis = {
        px: 0,
        py: 0,
      };
    };
    this.usedTouchStart = function () {
      unusedParam = getTimestamp();
      applyHideSelection([soundParam.polo.id]);
    };
    this.usedTouchEnd = function () {
      paramValue.dKdvI !== paramValue.zDvQu
        ? (delayReveal(unusedParam), (unusedParam = 0))
        : !__value && ((unusedParam = true), _unusedParam());
    };
    this.checkusedTouchStart = function () {
      0 != unusedParam && soundParam.usedTouchEnd();
    };
    this.hideYourself = function () {
      event.addClass("hideYourself");
    };
    this.stopHiddingYourself = function () {
      event.removeClass("hideYourself");
    };
    this.setTranslation = function (__unusedParam, exitParam) {
      soundParam.pointerAxis = {
        px: __unusedParam,
        py: exitParam,
      };
      var error = __unusedParam - __value.x,
        _paramValue = exitParam - __value.y;
      error -= __value.width / 2;
      _paramValue -= __value.width / _unusedParam;
      event.css({
        transform:
          paramValue.OBeqG("translate3d(" + error + "px, ", _paramValue) +
          "px, 0px)",
      });
    };
  },
  soundTrack = function (value, _value) {
    var decoderRef = legacyDecoder,
      paramValue = {
        RMCLZ: function (x, y) {
          return x * y;
        },
        JwUpP: function (x, y) {
          return x * y;
        },
        bPfZb: function (x, y) {
          return x * y;
        },
        xDKgY: function (x, y) {
          return x * y;
        },
        rekTp: function (x, y) {
          return x + y;
        },
        bqdnD: "anime",
        YRHYj: function (x, y) {
          return x / y;
        },
        ukbsw: function (fn, arg, arg2) {
          return fn(arg, arg2);
        },
        MzCBa: "unhide",
        HtOtt: "mute",
        KcqYw: function (a, b) {
          return a * b;
        },
        eUwVK: function (a, b) {
          return a - b;
        },
        WeYLs: function (a, b) {
          return a - b;
        },
        cQEbE: "'/>\n",
        CSUhg: "\t\t\t<polo id='",
        TvKcZ: function (fn) {
          return fn();
        },
        STpMi: function (a, b) {
          return a < b;
        },
        iVkWI: "normal",
        kxRkf: function (a, b) {
          return a + b;
        },
        WyIvZ: function (a, b) {
          return a > b;
        },
        mkagZ: function (fn) {
          return fn();
        },
        BQqXg: function (fn) {
          return fn();
        },
        ZXsct: function (fn, arg) {
          return fn(arg);
        },
        dohGt: function (fn) {
          return fn();
        },
        PgAdX: function (x, y) {
          return x + y;
        },
        FjvpW: ".loader",
      };
    this.sound = new AudioChannel(paramValue.PgAdX("polo", value));
    var __value,
      soundParam,
      event,
      unusedParam,
      _unusedParam,
      __unusedParam,
      exitParam,
      error,
      _paramValue,
      ___value,
      __paramValue,
      isBusy,
      ____value,
      _____value,
      isAnime,
      options,
      isHidden,
      _error = this,
      ___unusedParam = $("#box-polo").find(
        ".polo[data-polo-id='" + value + "']",
      ),
      zonesEl = $("#box-loader-polo").find(
        ".zone[data-polo-id='" + value + "']",
      ),
      zoneEl = zonesEl.find(paramValue.FjvpW),
      barsEl = zonesEl.find(".bar"),
      ______value = false,
      canvasCtx = _value,
      bgColor = "",
      isAnimating = false,
      helpers = registry.spritePolo,
      drawFn = drawBody,
      alpha = 0,
      _______value = false;
    this.id = value;
    this.state = paramValue.iVkWI;
    var ________value,
      destY,
      srcX,
      srcY,
      __startTime,
      _________value,
      ctrlEl = ___unusedParam.find(".ctrl");
    this.$btcMute = ___unusedParam.find(".icon-game-bt-mute");
    this.$btcSolo = ___unusedParam.find(".icon-game-bt-solo");
    this.$btcStop = ___unusedParam.find(".icon-game-bt-delete");
    this.pictoHoverId = null;
    this.reinit = function () {
      startBlinkTimer();
      _error.draw();
      _______value = false;
      _error.pictoHoverId = null;
      _error.poloGapY = 0;
      __value = soundParam = event = 0;
      bgColor =
        unusedParam =
        _unusedParam =
        __unusedParam =
        exitParam =
        error =
          null;
      _paramValue =
        ___value =
        __paramValue =
        isBusy =
        ____value =
        _____value =
        isAnime =
        options =
        isHidden =
          false;
    };
    this.getPicto = function () {
      return unusedParam;
    };
    this.getAssetId = function () {
      return _unusedParam;
    };
    this.getMoment = function () {
      return __value;
    };
    this.getLoop = function () {
      return soundParam;
    };
    this.getEnabled = function () {
      return __paramValue;
    };
    this.getBusy = function () {
      return isBusy;
    };
    this.getHover = function () {
      return _______value;
    };
    this.getDeleting = function () {
      return _____value;
    };
    this.getPlaying = function () {
      return ____value;
    };
    this.getDiv = function () {
      return ___unusedParam;
    };
    this.getMute = function () {
      return isAnime;
    };
    this.getHide = function () {
      return isHidden;
    };
    this.getSolo = function () {
      return options;
    };
    this.setSolo = function (isSolo) {
      (options = isSolo)
        ? _error.$btcSolo.addClass("light")
        : _error.$btcSolo.removeClass("light");
    };
    this.setLoop = function (isLoop) {
      soundParam = isLoop;
    };
    this.setMoment = function (isMoment) {
      __value = isMoment;
    };
    this.setPlaying = function (_isPlaying) {
      ____value = _isPlaying;
    };
    this.checkState = function () {
      _____value &&
        !isAnimating &&
        (TweenMax.killTweensOf(_error), _error.remonte(0, true, false));
    };
    this.habiller = function (charObj, ___________value, item, delay, instant) {
      var _decoderRef = decoderRef;
      _error.checkState();
      unusedParam = charObj;
      _unusedParam = charObj.id;
      __value = ___________value;
      __unusedParam = item.imgData;
      exitParam = item.imgSprite;
      error = item;
      item.height = 0 == item.version ? 380 : item.height;
      error.cropH = item.height * animeDensity;
      error.cropW = item.width * animeDensity;
      error.cropH = item.height * animeDensity;
      error.drawW = paramValue.RMCLZ(item.width, spriteScale) * 2;
      error.drawH = item.height * spriteScale * 2;
      error.cropGap = item.gap * animeDensity;
      error.headWidth = item.width;
      error.drawHeadW = item.headWidth;
      error.cropHeadW = item.headWidth * animeDensity;
      error.drawHeadH = item.headHeight;
      error.cropHeadH = paramValue.JwUpP(item.headHeight, animeDensity);
      bgColor = item.color;
      _paramValue = item.bat;
      event = __unusedParam.length;
      isBusy = true;
      barsEl.css({
        "background-color": bgColor,
      });
      isAnimating
        ? (_paramValue && TweenMax.killTweensOf(_error),
          _error.resize(),
          _error.mode("waiting"))
        : ((___value = true),
          TweenMax.delayedCall(delay, function () {
            var stateRef = _decoderRef;
            _error.resize();
            _error.rebond(instant);
          }));
      soundEngine.xmlAction("append", _error);
    };
    this.rebond = function (skipAnim) {
      var _decoderRef = decoderRef,
        isBelow =
          _error.drawPoloY - paramValue.bPfZb(bounceHeight, spriteScale) <
          poloHeight - error.drawH,
        targetY = isBelow
          ? poloHeight - error.drawH
          : _error.drawPoloY - paramValue.xDKgY(bounceHeight, spriteScale);
      _error.poloGapY = isBelow
        ? randomInRange(0, maxRandomY) * spriteScale
        : _error.poloGapY;
      var nextTargetY = isBelow
        ? paramValue.rekTp(poloHeight - error.drawH, _error.poloGapY)
        : _error.drawPoloY - (bounceHeight / 2) * spriteScale;
      targetY = _paramValue
        ? 0 - bounceHeight * spriteScale - _error.poloGapY
        : targetY;
      nextTargetY = _paramValue ? 0 - _error.poloGapY : nextTargetY;
      var modeName = _error.getMute()
        ? "mute"
        : ____value
          ? paramValue.bqdnD
          : "waiting";
      _error.mode(modeName);
      TweenMax.to(_error, skipAnim ? 0 : 0.1, {
        drawPoloY: targetY,
        ease: Quint.easeOut,
        overwrite: true,
        onComplete: () => {
          var stateRef = _decoderRef;
          TweenMax.to(_error, skipAnim ? 0 : 0.2, {
            drawPoloY: nextTargetY,
            ease: Back.easeOut,
            overwrite: true,
          });
        },
      });
      ___value = false;
    };
    this.deshabiller = function (delay, instant) {
      ___value && ((___value = false), TweenMax.killTweensOf(_error));
      _____value = true;
      isBusy = false;
      var duration = instant ? 0 : 0.3,
        poloY = _paramValue ? -sprAnimH : poloHeight;
      TweenMax.to(_error, duration, {
        drawPoloY: poloY,
        ease: Quint.easeIn,
        onComplete: _error.remonte,
        onCompleteParams: [0, true, instant],
        delay: delay,
        overwrite: true,
      });
      this.hideLoader();
      soundEngine.xmlAction("remove", _error);
    };
    this.baisser = function () {
      _error.drawPoloY = poloHeight;
    };
    this.remonte = function (delay, isReset, instant) {
      isAnimating = true;
      if (true === isReset) {
        var isActive = !isReplay && !isRandomMode && !isWatchMode;
        unusedParam.reactiver(isActive);
        _error.reinit();
        refreshActiveList();
      }
      _error.mode("normal");
      _error.drawPoloY = poloHeight;
      _error.drawPoloX =
        xSpacing * _error.id * 2 +
        (poloBlocGapX * 2) / 2 -
        paramValue.YRHYj((error?.["drawW"] || animWidth) - animWidth, 2);
      _error.poloGapY = randomInRange(0, maxRandomY) * spriteScale;
      var targetY =
          poloHeight - _poloHeight + 75 * spriteScale + _error.poloGapY,
        duration = instant ? 0 : 0.4,
        _delay = instant ? 0 : delay;
      TweenMax.to(_error, duration, {
        drawPoloY: targetY,
        ease: Back.easeOut,
        delay: _delay,
        overwrite: true,
        onComplete: function () {
          isAnimating = false;
        },
      });
    };
    this.showLoader = function () {
      ______value = true;
      zoneEl.addClass("show");
      barsEl.css({
        "animation-duration": roundToDecimals(msUntilLoopEnd() / 1000, 2) + "s",
      });
      barsEl.addClass("progress");
    };
    this.hideLoader = function () {
      ______value &&
        ((______value = false),
        zoneEl.removeClass("show"),
        barsEl.removeClass("progress"));
    };
    this.hideYourself = function () {
      (____value || isBusy) &&
        ((isHidden = true),
        (alpha = isAnime ? 0.7 : alpha),
        _error.mode("hide"));
    };
    this.stopHidingYourself = function () {
      (____value || isBusy) && _error.mode(paramValue.MzCBa);
    };
    this.stopHidingYourselfComplete = function () {
      isHidden = false;
      isAnime
        ? _error.mode(paramValue.HtOtt)
        : ____value
          ? _error.mode("anime")
          : _error.mode("waiting");
    };
    this.drawPoloX = 0;
    this.drawPoloY = 0;
    this.poloGapY = 0;
    this.resize = function () {
      _error.drawPoloX =
        xSpacing * _error.id * 2 +
        (poloBlocGapX * 2) / 2 -
        ((error?.["drawW"] || animWidth) - animWidth) / 2;
      _error.drawPoloY = poloTopY + _error.poloGapY;
      error &&
        ((error.drawW = error.width * spriteScale * 2),
        (error.drawH = error.height * spriteScale * 2),
        (error.drawHeadW = error.headWidth * spriteScale * 2),
        (error.drawHeadH = paramValue.KcqYw(error.headHeight * spriteScale, 2)),
        TweenMax.killTweensOf(_error),
        (_error.drawPoloY =
          paramValue.eUwVK(poloHeight, error.drawH) + _error.poloGapY),
        (_error.drawPoloY = _paramValue
          ? paramValue.WeYLs(0, _error.poloGapY)
          : _error.drawPoloY));
      ___unusedParam[0].style.left =
        xSpacing * _error.id +
        poloBlocGapX / 2 +
        (spriteConfig.polo.overlapW * spriteScale) / 2 +
        "px";
      ___unusedParam[0].style.width =
        _poloWidth - spriteConfig.polo.overlapW * spriteScale + "px";
      zonesEl[0].style.left = ___unusedParam[0].style.left;
      zonesEl[0].style.width =
        _poloWidth - spriteConfig.polo.overlapW * spriteScale + "px";
    };
    this.draw = function () {
      drawFn();
    };
    function drawBodyBase() {
      canvasCtx.globalAlpha = 1;
      canvasCtx.drawImage(
        helpers,
        0,
        0,
        sprWidth,
        sprHeightPx,
        _error.drawPoloX,
        _error.drawPoloY,
        poloWidth,
        _poloHeight,
      );
    }
    function drawSpritePart(x, y) {
      canvasCtx.drawImage(
        helpers,
        x,
        y,
        sprEyesW,
        eyesHeightPx,
        _error.drawPoloX,
        _error.drawPoloY + poloEyesTopY,
        poloEyesW,
        poloEyesH,
      );
    }
    function drawBodyDim() {
      canvasCtx.globalAlpha = 0.5;
      canvasCtx.drawImage(
        helpers,
        sprWidth,
        0,
        sprWidth,
        sprHeightPx,
        _error.drawPoloX,
        _error.drawPoloY,
        poloWidth,
        _poloHeight,
      );
    }
    function drawBody() {
      drawBodyBase();
      drawSpritePart(eyesXPx, sprEyesY);
      drawBodyDim();
    }
    function drawContentPicture() {
      canvasCtx.globalAlpha = 1;
      canvasCtx.save();
      if (_paramValue) {
        canvasCtx.translate(
          _error.drawPoloX + error.drawW,
          _error.drawPoloY + error.drawH,
        );
        canvasCtx.rotate(Math.PI);
      } else canvasCtx.translate(_error.drawPoloX, _error.drawPoloY);
      canvasCtx.drawImage(
        exitParam,
        error.cropGap,
        error.cropGap,
        error.cropW,
        error.cropH,
        0,
        0,
        error.drawW,
        error.drawH,
      );
      canvasCtx.restore();
    }
    function drawHeadPicture() {
      canvasCtx.save();
      if (_paramValue) {
        canvasCtx.translate(
          _error.drawPoloX + error.drawW,
          _error.drawPoloY + error.drawH,
        );
        canvasCtx.rotate(Math.PI);
      } else canvasCtx.translate(_error.drawPoloX, _error.drawPoloY);
      canvasCtx.drawImage(
        exitParam,
        3 * error.cropGap + 2 * error.cropW,
        error.cropGap,
        error.cropW,
        error.cropH,
        0,
        0,
        error.drawW,
        error.drawH,
      );
      canvasCtx.restore();
    }
    function drawMute() {
      drawContentPicture();
      canvasCtx.globalAlpha = 0.7;
      drawHeadPicture();
    }
    function drawHide() {
      alpha = 1;
      canvasCtx.globalAlpha = alpha;
      drawHeadPicture();
    }
    function drawUnhide() {
      drawContentPicture();
      var targetAlpha = isAnime ? 0.7 : 0;
      alpha =
        alpha <= targetAlpha ? targetAlpha : roundToDecimals(alpha - 0.1, 2);
      canvasCtx.globalAlpha = alpha;
      drawHeadPicture();
      alpha <= targetAlpha && _error.stopHidingYourselfComplete();
    }
    function drawAnime() {
      if (___value) drawBody();
      else {
        _error.anime();
        canvasCtx.globalAlpha = 1;
        canvasCtx.save();
        if (_paramValue) {
          canvasCtx.translate(
            _error.drawPoloX + error.drawW,
            paramValue.rekTp(_error.drawPoloY, error.drawH),
          );
          canvasCtx.rotate(Math.PI);
        } else canvasCtx.translate(_error.drawPoloX, _error.drawPoloY);
        canvasCtx.drawImage(
          exitParam,
          2 * error.cropGap + error.cropW,
          error.cropGap,
          error.cropW,
          error.cropH,
          0,
          0,
          error.drawW,
          error.drawH,
        );
        canvasCtx.drawImage(
          exitParam,
          srcX,
          srcY + 1,
          error.cropHeadW,
          error.cropHeadH - 1,
          ________value,
          destY + 1,
          error.drawHeadW,
          paramValue.WeYLs(error.drawHeadH, 1),
        );
        canvasCtx.restore();
      }
    }
    function drawBlink() {
      var elapsed = startTime - __startTime,
        frameIndex = Math.floor(elapsed * speedFactor);
      frameIndex =
        frameIndex > _________value - 1 ? _________value - 1 : frameIndex;
      drawBodyBase();
      drawSpritePart(eyesXPx, frames[frameIndex] * eyesHeightPx);
      drawBodyDim();
      frameIndex >= _________value - 1 && _error.mode("normal");
    }
    function drawPupIcons() {
      if (_____value) drawAnime();
      else {
        drawBodyBase();
        var leftPupPos = _error.getPupPos(poloPup1X, poloPup1Y),
          rightPupPos = _error.getPupPos(poloPup2X, poloPup2Y);
        canvasCtx.drawImage(
          helpers,
          0,
          pupYPx,
          pupilW,
          pupilW,
          leftPupPos[0],
          leftPupPos[1],
          spriteWidth,
          spriteWidth,
        );
        canvasCtx.drawImage(
          helpers,
          0,
          pupYPx,
          pupilW,
          pupilW,
          rightPupPos[0],
          rightPupPos[1],
          spriteWidth,
          spriteWidth,
        );
        var offsetY = (pointerY - rect.top) * 2;
        offsetY < _error.drawPoloY + 90 * spriteScale * 2
          ? drawSpritePart(eyelidX, sprEyelid4Y)
          : offsetY >= _error.drawPoloY + 90 * spriteScale * 2 &&
              paramValue.STpMi(
                offsetY,
                _error.drawPoloY + 130 * spriteScale * 2,
              )
            ? drawSpritePart(eyelidX, sprEyelid3Y)
            : offsetY >= _error.drawPoloY + 170 * spriteScale * 2
              ? drawSpritePart(eyelidX, sprEyelid2Y)
              : drawSpritePart(eyelidX, sprEyelid1Y);
      }
    }
    function drawLook() {
      drawPupIcons();
      drawBodyDim();
    }
    function drawHover() {
      drawPupIcons();
    }
    this.mode = function (newState) {
      if (newState != _error.state) {
        TweenMax.killTweensOf(__________value);
        _error.state = newState;
        switch (_error.state) {
          case paramValue.iVkWI:
            drawFn = drawBody;
            startBlinkTimer();
            break;
          case "cligne":
            drawFn = drawBlink;
            break;
          case "regarde":
            drawFn = drawLook;
            break;
          case "hover":
            drawFn = drawHover;
            break;
          case "waiting":
            drawFn = drawContentPicture;
            break;
          case paramValue.bqdnD:
            drawFn = drawAnime;
            break;
          case "mute":
            drawFn = drawMute;
            break;
          case "hide":
            drawFn = drawHide;
            break;
          case "unhide":
            drawFn = drawUnhide;
        }
      }
    };
    this.anime = function () {
      var frameIndex = animFrameIdx;
      isBonusLoop && event == totalFrames && (frameIndex += halfTotalFrames);
      srcX =
        __unusedParam[
          (frameIndex =
            (frameIndex = frameIndex >= event - 1 ? event - 1 : frameIndex) < 0
              ? 0
              : frameIndex)
        ][0] * animeDensity;
      srcY = __unusedParam[frameIndex][1] * animeDensity;
      ________value = __unusedParam[frameIndex][2] * spriteScale * 2;
      destY = __unusedParam[frameIndex][3] * spriteScale * 2;
    };
    this.getPupPos = function (_posX, _posY) {
      var dx = (pointerX - rect.left) * 2,
        dy = (pointerY - rect.top) * 2,
        relX = dx - _posX - _error.drawPoloX - spriteWidth / 2,
        relY = dy - _posY - _error.drawPoloY - spriteWidth / 2,
        angle = Math.atan2(relY, relX);
      return [
        paramValue.kxRkf(
          paramValue.KcqYw(pupilMoveY, Math.cos(angle)),
          _error.drawPoloX + _posX,
        ),
        pupilMoveY * Math.sin(angle) + (_error.drawPoloY + _posY),
      ];
    };
    var speedFactor = 0,
      frames = [],
      patterns = [
        [0, 1, 2, 2, 1, 0],
        [0, 3, 4, 5, 6, 7, 8, 0],
        [0, 3, 4, 4, 3, 0],
        [
          0, 1, 2, 2, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10,
          10, 10, 10, 10, 10, 10, 10, 10, 10, 1, 2, 2, 2, 2, 0,
        ],
        [
          0, 1, 2, 2, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 1, 2, 2, 9, 9,
          9, 9, 2, 2, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9,
          0,
        ],
        [
          0, 1, 2, 2, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 2, 2, 2, 10, 10, 10, 10, 10,
          10, 10, 10, 10, 10, 1, 2, 2, 10, 10, 10, 10, 10, 2, 2, 0,
        ],
      ];
    function startBlinkTimer() {
      var delay = randomInt(7) + 2;
      TweenMax.delayedCall(delay, __________value);
    }
    function __________value() {
      __startTime = getTimestamp();
      var index = randomInt(patterns.length - 1);
      frames = patterns[index];
      _________value = frames.length;
      speedFactor = _________value / (36 * _________value);
      _error.mode("cligne");
    }
    var by = 0,
      curX = 0,
      startY = 0,
      curY = 0;
    this.activerClick = function () {
      "vTsrf" !== "lcepc"
        ? !__paramValue &&
          ((__paramValue = true),
          ___unusedParam[0].addEventListener(events.down, _error.touchStart),
          _error.activerCtrl())
        : (_paramValue(___value, !__paramValue),
          isBusy(____value, !_____value),
          isAnime(options, !isHidden),
          _error.removeClass("mode-replay"),
          ___unusedParam.removeClass("pointerlock"));
    };
    this.desactiverClick = function () {
      __paramValue &&
        ((__paramValue = false),
        TweenMax.killTweensOf(_error.touchLong),
        ___unusedParam[0].removeEventListener(events.down, _error.touchStart),
        ___unusedParam[0].removeEventListener(events.move, _error.touchMove),
        ___unusedParam[0].removeEventListener(events.up, _error.touchEnd),
        _error.desactiverCtrl());
    };
    this.touchStart = function (evt) {
      evt.preventDefault();
      0;
      var touch = "targetTouches" in evt ? evt.targetTouches[0] : evt;
      by = curX = touch.pageX;
      startY = curY = touch.pageY;
      TweenMax.delayedCall(0.25, _error.touchLong, [evt]);
      ___unusedParam[0].removeEventListener(events.down, _error.touchStart);
      ___unusedParam[0].addEventListener(events.move, _error.touchMove);
      ___unusedParam[0].addEventListener(events.up, _error.touchEnd);
    };
    this.touchMove = function (evt) {
      evt.preventDefault();
      var hasTouch = "targetTouches" in evt,
        touch = hasTouch ? evt.targetTouches[0] : evt,
        xThreshold = hasTouch ? 60 : 20,
        yThreshold = hasTouch ? 60 : 20;
      curX = touch.pageX;
      ((paramValue.WyIvZ((curY = touch.pageY), startY + yThreshold) &&
        Math.abs(curX - by) < xThreshold) ||
        (_paramValue &&
          curY < startY - yThreshold &&
          Math.abs(curX - by) < xThreshold)) &&
        (TweenMax.killTweensOf(_error.touchLong), pictoPress(_error));
    };
    this.touchLong = function (evt) {
      evt.preventDefault();
      TweenMax.killTweensOf(_error.touchLong);
      options = true;
      syncSoloMute();
      _error.$btcSolo.addClass("light");
    };
    this.touchEnd = function (evt) {
      evt.preventDefault();
      0;
      TweenMax.killTweensOf(_error.touchLong);
      ___unusedParam[0].removeEventListener(events.move, _error.touchMove);
      ___unusedParam[0].removeEventListener(events.up, _error.touchEnd);
      ___unusedParam[0].addEventListener(events.down, _error.touchStart);
      if (options) {
        1 == countSolo() ? rememberMuted() : _error.mute();
        options = false;
        _error.$btcSolo.removeClass("light");
      } else _error.switchMute();
    };
    this.activerCtrl = function () {
      ctrlEl.addClass("visible").on(events.down, stopPropagation);
      _error.$btcMute.on(events.down, handleMuteClick);
      _error.$btcSolo.on(events.down, handleSoloClick);
      _error.$btcStop.on(events.down, handleStopClick);
    };
    this.desactiverCtrl = function () {
      ctrlEl.removeClass("visible").off();
      _error.$btcMute.off().removeClass("light");
      _error.$btcSolo.off().removeClass("light");
      _error.$btcStop.off().removeClass("light");
    };
    function handleMuteClick(onMuteClick) {
      isDefined(onMuteClick) && onMuteClick.preventDefault();
      if (options) {
        1 == countSolo() ? rememberMuted() : _error.mute();
        options = false;
      } else _error.switchMute();
      isAnime || options || unsoloAll();
    }
    function handleStopClick(onStopClick) {
      isDefined(onStopClick) && onStopClick.preventDefault();
      pictoPress(_error);
    }
    function handleSoloClick(onSoloClick) {
      isDefined(onSoloClick) && onSoloClick.preventDefault();
      options
        ? ((options = false), clearSolos(_error))
        : "auNfv" !== "XfwmN"
          ? ((options = true), setSoloExclusive(_error))
          : (___value.addClass("visible").on(__paramValue.down, isBusy),
            ____value.$btcMute.on(_____value.down, isAnime),
            options.$btcSolo.on(isHidden.down, _error),
            ___unusedParam.$btcStop.on(zonesEl.down, zoneEl));
    }
    this.playSound = function () {
      ____value = true;
      this.sound.play();
      soundParam++;
    };
    this.stopSound = function (soundName) {
      ____value = false;
      this.sound.stop(soundName);
    };
    this.mute = function () {
      isAnime = true;
      !isHidden &&
        ("lAiIp" !== "ROxjT"
          ? (_error.mode("mute"), _error.$btcMute.addClass("light"))
          : _value.off().removeClass("enable"));
      _error.sound.mute();
      soundEngine.xmlAction("mute", _error);
    };
    this.unmute = function () {
      isAnime = false;
      !isHidden &&
        (____value ? this.mode("anime") : this.mode("waiting"),
        _error.$btcMute.removeClass("light"));
      this.sound.unmute();
      soundEngine.xmlAction("unmute", _error);
    };
    this.switchMute = function () {
      isAnime ? _error.unmute() : _error.mute();
    };
    this.hitTest = function (x, y) {
      var hitX = (x - rect.left) * 2,
        hitY = (y - rect.top) * 2,
        margin = (marginX * 2) / 2;
      return (
        hitX > _error.drawPoloX + margin &&
        hitX < _error.drawPoloX + poloWidth - margin &&
        hitY > _error.drawPoloY &&
        hitY < rect.height * 2
      );
    };
    this.hitTestPicto = function (evt) {
      return (
        !isBusy &&
        !_____value &&
        _error.hitTest(
          Math.round(evt.pointerAxis.px),
          Math.round(evt.pointerAxis.py),
        )
      );
    };
    this.rollover = function () {
      !_______value && ((_______value = true), _error.mode("hover"));
    };
    this.rollout = function (evt) {
      if (!!isDefined(evt) && evt) {
        _______value = false;
        _error.mode("normal");
      } else _______value && ((_______value = false), _error.mode("regarde"));
    };
    this.resize();
    this.reinit();
  },
  tabsPanel = null,
  lineEl = null,
  dragEl = null,
  scrollPos = 0,
  savedDates = {};
function onTabClick() {
  var value = {
    ZnSqZ: "tab-",
  };
  hideKeyboard();
  if ($(this).hasClass("active")) tabsPanel.$scrollbox.scrollTop(0);
  else showTabPage($(this).attr("id").replace(value.ZnSqZ, ""));
}
function showTabPage(value, _value) {
  var paramValue = {
    ipzeJ: "show",
    teICr: "top50",
  };
  hideKeyboard();
  tabsPanel.$scrollbox.find(".spinner-box").removeClass("spin");
  tabsPanel.$scrollbox.find(".spinner-box").hide();
  tabsPanel.$boxinfo.empty();
  tabsPanel.$pop.find(".tabbox .tab").removeClass("active");
  (activeTabEl = tabsPanel.$pop.find(".tabbox .tab#tab-" + value)).addClass(
    "active",
  );
  clearMixList();
  tabsPanel.$pop.find(".pagebox").removeClass("show");
  (pageBoxEl = tabsPanel.$pop.find(".pagebox#box-" + value)).addClass(
    paramValue.ipzeJ,
  );
  switch (value) {
    case "latest":
      loadLatestMixes();
      break;
    case paramValue.teICr:
      selectFilter("day");
      break;
    case "search":
      clearSearchInput();
      selectFilter("name");
      break;
    case "mixlist":
      selectFilter("mymix");
      break;
    case "modio":
      fetchModioList(_value);
      break;
    case "modbox":
      clearAllFilters();
  }
}
function onFilterClick() {
  hideKeyboard();
  if ($(this).hasClass("active")) tabsPanel.$scrollbox.scrollTop(0);
  else selectFilter($(this).attr("id").replace("bt-", ""));
}
function selectFilter(value) {
  var _value = {
    eGSRz: function (soundParam) {
      return soundParam();
    },
    PQmZA: function (soundParam) {
      return soundParam();
    },
  };
  hideKeyboard();
  tabsPanel.$pop.find(".tab-filter .bt").removeClass("active");
  (activeFilterBtnEl = tabsPanel.$pop.find(
    ".tab-filter .bt#bt-" + value,
  )).addClass("active");
  if (mixListPanel && mixListPanel.isOpen()) {
    if (["day", "week", "month", "year"].includes(value)) {
      clearMixList();
      loadTop50Mixes();
    } else {
      if (["name", "title", "dedi"].includes(value)) {
        clearMixList();
        submitSearch();
      } else
        ["mymix", "myfav"].includes(value) &&
          (clearMixList(), updateMixListPanel());
    }
  }
  if (modListPopup && modListPopup.isOpen()) {
    if ("filter-best" == value) {
      clearMixList();
      showFeaturedMods();
    } else {
      if ("filter-all" == value) {
        clearMixList();
        showAllMods();
      } else {
        if ("filter-count" == value) {
          clearMixList();
          showBestMods();
        } else {
          if ("filter-installed" == value) {
            if (isBrowser) return (promptLockedFeature(), false);
            clearMixList();
            showWorkshopMods();
          }
        }
      }
    }
  }
}
function clearMixList() {
  tabsPanel &&
    tabsPanel.$boxline &&
    (tabsPanel.$scrollbox.scrollTop(0),
    resetLineAnimate(lineEl),
    unbindLineHandlers(),
    tabsPanel.$boxline.empty(),
    tabsPanel.$boxinfo.empty(),
    tabsPanel.find(".boxtop").remove());
}
function bindLineHandlers() {
  var value = {
    zcheG: ".box-action",
  };
  lineEl = null;
  tabsPanel.$boxline.find(".line").on(events.down, handleLineDown);
  tabsPanel.$boxline.find(".line").on(events.up, handleLineUp);
  tabsPanel.$boxline.find(value.zcheG).on(events.down, stopPropagation);
  tabsPanel.$boxline.find(".box-action").on(events.up, stopPropagation);
  tabsPanel.bindLines();
}
function unbindLineHandlers() {
  tabsPanel.$boxline.find(".line").off();
  tabsPanel.$boxline.find(".line .box-action").off();
  tabsPanel.$boxline.find(".line .box-action .bt").off();
}
function unbindActions(value) {
  value.off();
  value.find(".box-action").off();
  value.find(".box-action .bt").off();
}
function getActiveTabId() {
  return activeTabEl && activeTabEl.length
    ? activeTabEl.attr("id").replace("tab-", "")
    : "";
}
function getActiveFilterId() {
  return pageBoxEl.find(".tab-filter").length &&
    activeFilterBtnEl &&
    activeFilterBtnEl.length
    ? activeFilterBtnEl.attr("id").replace("bt-", "")
    : "";
}
function toggleLineSelection(value) {
  var _value = {
      QIaEU: function (soundParam, event) {
        return soundParam(event);
      },
    },
    paramValue = $(value),
    __value = null !== lineEl ? lineEl.index() : -1;
  animateLineToggle(lineEl);
  __value != paramValue.index() && animateLineToggle(paramValue);
}
function animateLineToggle(value) {
  var decoder = legacyDecoder;
  if (null !== value)
    value.hasClass("animateOpen")
      ? (value
          .removeClass("animateOpen")
          .addClass("animateClose")
          .one(animEndEvt, function () {
            value.removeClass("animateClose");
          }),
        (lineEl = null))
      : (value.removeClass("animateClose").addClass("animateOpen"),
        (lineEl = value));
}
function resetLineAnimate(value) {
  null !== value &&
    (value.removeClass("animateOpen").removeClass("animateClose"),
    (lineEl = null));
}
function showSpinner(value) {
  value.addClass("spin");
  value.find("svg use").attr("xlink:href", "#ic-loader");
  tabsPanel.$scrollbox
    .find(".spinner-box")
    .find("svg use")
    .attr("xlink:href", "#ic-loader");
  tabsPanel.$scrollbox.find(".spinner-box").addClass("spin");
  tabsPanel.$scrollbox.find(".spinner-box").show();
}
function hideSpinner(value, _value) {
  var paramValue = {
    PAmEL: "spin",
  };
  value.removeClass("spin");
  value.find("svg use").attr("xlink:href", _value);
  tabsPanel.$scrollbox.find(".spinner-box").removeClass(paramValue.PAmEL);
  tabsPanel.$scrollbox.find(".spinner-box").hide();
}
function handleLineDown(value) {
  var _value = $(value.currentTarget).parent().parent();
  scrollPos = _value.scrollTop();
  dragEl = $(value.currentTarget);
}
function handleLineUp(value) {
  dragEl &&
    $(value.currentTarget).parent().parent().scrollTop() == scrollPos &&
    dragEl.attr("data-key") == $(value.currentTarget).attr("data-key") &&
    toggleLineSelection(value.currentTarget);
  dragEl = null;
}
function _cooldownPassed(value, _value, paramValue) {
  var __value = {
    OeLoX: function (__unusedParam, exitParam) {
      return __unusedParam(exitParam);
    },
  };
  if (isNil(savedDates[paramValue])) return !_value || value;
  var soundParam = 60 * value,
    event = new Date(),
    unusedParam = savedDates[paramValue].getTime() - event.getTime(),
    _unusedParam = Math.round(Math.abs(unusedParam / 1000));
  return true === _value
    ? formatTime(1000 * (soundParam - _unusedParam))
    : _unusedParam >= soundParam;
}
function collectListMarkup(value, _value, paramValue) {
  var __value = {
    PMJwB: function (exitParam, error, _paramValue, ___value) {
      return exitParam(error, _paramValue, ___value);
    },
  };
  for (
    var soundParam = "",
      event = [],
      unusedParam = 0,
      _unusedParam = value.length;
    unusedParam < _unusedParam;
    unusedParam++
  ) {
    var __unusedParam = value[unusedParam];
    event.push(__unusedParam);
    soundParam += _value(__unusedParam, unusedParam, paramValue);
  }
  return [soundParam, event];
}
var selectedMix = null,
  currentMix = null,
  flashFirstLine = false,
  mixStats = {
    latest: [],
    search: [],
    top50: {
      day: [],
      week: [],
      month: [],
      year: [],
    },
    totalNbMix: 0,
  };
function initMixListPanel() {
  var registryRef = legacyDecoder,
    value = {
      OjTPM: ".pagebox .tab-filter .bt",
      pygug: "#tab-top50",
    };
  mixListPanel.$pop = mixListPanel.find(".poplist");
  mixListPanel.$bck = mixListPanel.find(".bac");
  mixListPanel.$bck.fadeIn = function () {
    var stateRef = registryRef;
    this.addClass("animateFadeIn");
  };
  mixListPanel.$bck.fadeOut = function () {
    var _registry = registryRef;
    "EYLte" !== "EYLte"
      ? ((aq = true),
        (av = true),
        (aw = ax[(ay = az)]).prepareVideo(aA),
        (aB = aC - 1))
      : this.addClass("animateFadeOut").one(animEndEvt, function (paramValue) {
          var stateRef = _registry;
          $(paramValue.target).removeClass("animateFadeIn animateFadeOut");
        });
  };
  mixListPanel.$scrollbox = mixListPanel.$pop.find(".scrollbox");
  mixListPanel.$boxinfo = mixListPanel.$scrollbox.find(".boxinfo");
  mixListPanel.$boxline = mixListPanel.$scrollbox.find(".boxline");
  mixListPanel.find(".tabbox .tab").on(events.down, onTabClick);
  mixListPanel.find(value.OjTPM).on(events.down, onFilterClick);
  mixListPanel.find("form[name=form-search-mix]").on("submit", submitSearch);
  mixListPanel
    .find(".pagebox#box-search .bt.search")
    .on(events.down, submitSearch);
  mixListPanel.bindLines = function () {
    var stateRef = registryRef;
    "YFpjP" === "YFpjP"
      ? (mixListPanel.$boxline
          .find(".bt.watch")
          .on(events.down, handleWatchBtn),
        mixListPanel.$boxline.find(".bt.share").on(events.down, handleShareBtn),
        mixListPanel.$boxline.find(".bt.link").on(events.down, handleLinkBtn),
        mixListPanel.$boxline.find(".bt.fav").on(events.down, handleFavBtn),
        mixListPanel.$boxline
          .find(".bt.delete")
          .on(events.down, handleDeleteBtn),
        mixListPanel.$boxline
          .find(".bt.download")
          .on("click", handleDownloadBtn))
      : a8(null, a9);
  };
  mixListPanel.close = closeMixListPanel;
  tabLatest = $("#tab-latest");
  top50TabEl = $(value.pygug);
  tabSearch = $("#tab-search");
  tabMixlist = $("#tab-mixlist");
}
function openMixlist(value, _value, paramValue) {
  var __value = {
    gpBCX: function (unusedParam, _unusedParam) {
      return unusedParam(_unusedParam);
    },
    ZWHGu: function (unusedParam) {
      return unusedParam();
    },
    WfydC: "#ic-network-off",
    iNXec: "svg use",
  };
  tabsPanel = mixListPanel;
  showLock();
  flashFirstLine = true === paramValue;
  mixListPanel.addClass("show");
  mixListPanel.$bck.fadeIn();
  _value
    ? finishOpenMixlist()
    : mixListPanel.$pop.addClass("open").one(animEndEvt, finishOpenMixlist);
  !isOnline &&
    (tabLatest.find("svg use").attr("xlink:href", "#ic-network-off"),
    top50TabEl.find("svg use").attr("xlink:href", __value.WfydC),
    tabSearch.find(__value.iNXec).attr("xlink:href", __value.WfydC));
  if ("mixlist" == value || !isOnline || isSafeMode()) {
    delete savedDates.mymix;
    showTabPage("mixlist");
  } else showTabPage("top50" == value ? "top50" : "latest");
}
function finishOpenMixlist() {
  var registryRef = legacyDecoder,
    value = {
      pFjZw: ".pagebox#box-search input#input-search",
      xwJMI: "blur",
    };
  hideLock();
  homeSpinner.removeSpinner();
  mixListPanel.$pop.addClass("opened");
  mixListPanel.$bck.on(events.down, mixListPanel.close);
  mixListPanel
    .find(".pagebox#box-search input#input-search")
    .on(events.down, function (_value) {
      var stateRef = registryRef;
      _value.stopPropagation();
      $(this).parent().find(".input-loader").addClass("spin").show();
    });
  mixListPanel
    .find(".pagebox#box-search input#input-search")
    .on("input", function () {
      var stateRef = registryRef;
      $(this).parent().find(".input-loader").removeClass("spin").hide();
    });
  mixListPanel.find(value.pFjZw).on("focus", function () {
    var stateRef = registryRef;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  mixListPanel
    .find(".pagebox#box-search input#input-search")
    .on(value.xwJMI, function () {
      var stateRef = registryRef;
      $(this).parent().find(".input-loader").removeClass("spin").hide();
    });
}
function closeMixListPanel() {
  var value = {
    xUVXG: ".pagebox#box-search input#input-search",
  };
  tabsPanel = null;
  showLock();
  mixListPanel.$bck.off();
  mixListPanel.$bck.fadeOut();
  mixListPanel.find(value.xUVXG).off();
  mixListPanel.$pop
    .removeClass("opened")
    .addClass("close")
    .one(animEndEvt, resetMixListPanel);
}
function resetMixListPanel() {
  var value = {
    WOBDb: function (_value, paramValue, __value) {
      return _value(paramValue, __value);
    },
  };
  resetLineAnimate(lineEl);
  mixListPanel.$pop.removeClass("open close");
  mixListPanel.removeClass("show");
  $(".poplist .tab", mixListPanel).removeClass("active");
  activeTabEl = null;
  pageBoxEl = null;
  activeFilterBtnEl = null;
  hideKeyboard();
  hideLock();
}
function handleWatchBtn(value) {
  preloadAssets(() => {
    openMix(value);
  });
}
function handleShareBtn(value) {
  var _value = {
    DQCkX: function (soundParam, event) {
      return soundParam(event);
    },
  };
  value.stopPropagation();
  var paramValue = $(this),
    __value = paramValue.parent().parent().attr("data-key").replace("mix-", "");
  if (isDefined((currentMix = findMixByKey(__value))))
    shareMix("global", paramValue);
  else {
    messagePopup.open(
      translateText("pop.notFoundText"),
      translateText("pop.notFoundTitle"),
      [translateText("bt.ok")],
      [],
    );
    spinnerLoader.reset();
  }
}
function handleLinkBtn(value) {
  var _value = {
    epzyP: function (soundParam, event) {
      return soundParam(event);
    },
    OtEUY: function (soundParam, event, unusedParam) {
      return soundParam(event, unusedParam);
    },
  };
  value.stopPropagation();
  var paramValue = $(this),
    __value = paramValue.parent().parent().attr("data-key").replace("mix-", "");
  if (isDefined((currentMix = findMixByKey(__value))))
    shareMix("clipboard", paramValue);
  else {
    messagePopup.open(
      translateText("pop.notFoundText"),
      translateText("pop.notFoundTitle"),
      [translateText("bt.ok")],
      [],
    );
    spinnerLoader.reset();
  }
}
function handleFavBtn(value) {
  var decoder = legacyDecoder,
    _value = {
      NbLNH: "fav-",
      HiELP: function (_unusedParam, __unusedParam) {
        return _unusedParam == __unusedParam;
      },
      oWIfv: "isfavoris",
      JBLLd: function (_unusedParam, __unusedParam) {
        return _unusedParam(__unusedParam);
      },
    };
  value.stopPropagation();
  var paramValue = $(this).parent().parent(),
    __value = paramValue.attr("data-key"),
    soundParam = __value.replace("mix-", ""),
    event = __value.replace("mix-", _value.NbLNH),
    unusedParam = findMixByKey(soundParam);
  if (isDefined(unusedParam)) {
    if (isInFavlist(unusedParam)) {
      paramValue.removeClass("isfavoris");
      database.deleteMix(event);
      if (_value.HiELP("myfav", getActiveFilterId())) {
        {
          unbindActions(paramValue);
          resetLineAnimate(paramValue);
          paramValue.remove();
        }
      }
    } else {
      paramValue.addClass(_value.oWIfv);
      database.saveMix(unusedParam, true);
      tabMixlist.find("svg use").attr("xlink:href", "#ic-rate");
      tabMixlist
        .removeClass("animateFavIcon")
        .addClass("animateFavIcon")
        .one(animEndEvt, function () {
          tabMixlist.find("svg use").attr("xlink:href", "#ic-mixlist");
          tabMixlist.removeClass("animateFavIcon");
        });
    }
  } else
    showError({
      error: translateText("pop.notFoundTitle"),
    });
}
function handleDeleteBtn(value) {
  var registryRef = legacyDecoder,
    _value = {
      hwGpB: function (event, unusedParam) {
        return event(unusedParam);
      },
      VuWYj: function (event, unusedParam) {
        return event != unusedParam;
      },
      lEyEM: function (event, unusedParam) {
        return event !== unusedParam;
      },
      lFyIN: function (event, unusedParam) {
        return event === unusedParam;
      },
      kKYVk: function (event, unusedParam) {
        return event(unusedParam);
      },
      GitrE: "mix-",
      adKBO: "pop.deleteText",
      pjuvV: "bt.yes",
      gLzvQ: "pop.deleteTitle",
    };
  value.stopPropagation();
  var paramValue = $(this),
    __value = paramValue.parent().parent(),
    soundParam = findMixByKey(
      __value.attr("data-key").replace(_value.GitrE, ""),
    );
  spinnerLoader.add(paramValue);
  soundParam.online
    ? isOnline
      ? messagePopup.open(
          translateText(_value.adKBO),
          translateText("pop.deleteTitle"),
          [translateText(_value.pjuvV), translateText("bt.no")],
          [
            function () {
              var stateRef = registryRef;
              {
                removeMix(paramValue, __value, soundParam);
                messagePopup.close();
              }
            },
            function () {
              var stateRef = registryRef;
              hideLock();
              spinnerLoader.reset();
              messagePopup.close();
            },
          ],
        )
      : messagePopup.open(
          translateText("pop.noNetworkText"),
          translateText("pop.noNetworkTitle"),
          [translateText("bt.ok")],
          [
            function () {
              var stateRef = registryRef;
              hideLock();
              spinnerLoader.reset();
              messagePopup.close();
            },
          ],
        )
    : messagePopup.open(
        translateText("pop.deleteText"),
        translateText(_value.gLzvQ),
        [translateText("bt.yes"), translateText("bt.no")],
        [
          function () {
            var stateRef = registryRef;
            if (_value.lFyIN("sCWYL", "sCWYL")) {
              removeMix(paramValue, __value, soundParam);
              messagePopup.close();
            } else
              return (
                _value.VuWYj(null, paramValue) &&
                _value.lEyEM("undefined", __value)
              );
          },
          function () {
            var stateRef = registryRef,
              event = {
                IysKb: "#ic-eye",
              };
            {
              hideLock();
              spinnerLoader.reset();
              messagePopup.close();
            }
          },
        ],
      );
}
function removeMix(value, _value, paramValue) {
  var registryRef = legacyDecoder,
    __value = {
      ThFlL: "mix",
      eiuoH: function (unusedParam, _unusedParam) {
        return unusedParam === _unusedParam;
      },
      uWfuS: function (unusedParam, _unusedParam, __unusedParam, exitParam) {
        return unusedParam(_unusedParam, __unusedParam, exitParam);
      },
      VLVSk: function (unusedParam, _unusedParam) {
        return unusedParam + _unusedParam;
      },
      NglKj: function (unusedParam, _unusedParam) {
        return unusedParam(_unusedParam);
      },
      BmTrv: "POST",
    };
  if (database.deleteMix("mix-" + paramValue.id)) {
    database.deleteMix(__value.VLVSk("fav-", paramValue.id));
    unbindActions(_value);
    resetLineAnimate(_value);
    _value.addClass("bckFlash2").one(animEndEvt, function (unusedParam) {
      var stateRef = registryRef;
      $(unusedParam.target).remove();
    });
    var soundParam = database.getMixlist().length;
    soundParam <= 5 && mixListPanel.$scrollbox.scrollTop(0);
    0 == soundParam &&
      mixListPanel.$boxinfo.html(translateText("txt.mixlistEmpty"));
  } else
    messagePopup.open(
      translateText("pop.deleteBugText"),
      translateText("pop.notFoundTitle"),
      [translateText("bt.ok")],
      [],
    );
  hideLock();
  spinnerLoader.reset();
  var event = getDeviceInfo();
  event.uuids = collectUuids();
  event.mixid = paramValue.id;
  paramValue.online &&
    $.ajax({
      type: __value.BmTrv,
      url: baseUrl + "ph4/api.php?q=delete-mix",
      data: event,
      dataType: "json",
      crossdomain: true,
      success: function (unusedParam) {
        var stateRef = registryRef;
        executeAudio(unusedParam);
        "success" == unusedParam.state
          ? emitEvent(__value.ThFlL, "delete_db", paramValue.id)
          : emitEvent("mix", "delete_db_failed", paramValue.id);
      },
      error: function (unusedParam) {
        var stateRef = registryRef;
        __value.eiuoH("UfWTi", "UfWTi")
          ? emitEvent("mix", "delete_db_error", paramValue.id)
          : __value.cordova &&
            "object" == typeof soundParam &&
            event.setPreferredEdges(
              ["top", "bottom"],
              function () {},
              function (_unusedParam) {},
            );
      },
    });
}
function handleDownloadBtn(value) {
  var decoder = legacyDecoder,
    _value = {
      qJhIu: "download",
      aIUtD: function (soundParam, event) {
        return soundParam(event);
      },
    };
  value.stopPropagation();
  if (isBrowser) return (promptLockedFeature(), false);
  var paramValue = $(this),
    __value = paramValue.parent().parent().attr("data-key").replace("mix-", "");
  isDefined((currentMix = findMixByKey(__value)))
    ? supportsWorker()
      ? showConvertMix()
      : shareMix(_value.qJhIu, paramValue)
    : messagePopup.open(
        translateText("pop.notFoundText"),
        translateText("pop.notFoundTitle"),
        [translateText("bt.ok")],
        [
          function () {
            spinnerLoader.reset();
            messagePopup.close();
          },
        ],
      );
}
var isLoadingLatest = false;
function loadLatestMixes() {
  var decoder = legacyDecoder,
    value = {
      lfblh: function (paramValue) {
        return paramValue();
      },
      cRBvy: function (paramValue, __value) {
        return paramValue == __value;
      },
      kTpuB: "xlink:href",
      sXSnJ: function (paramValue, __value) {
        return paramValue(__value);
      },
    };
  if (isLoadingLatest) return false;
  if (!isOnline)
    return (
      mixListPanel.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr(value.kTpuB, "#ic-network-off"),
      mixListPanel.$boxinfo.html(translateText("pop.noNetworkText")),
      false
    );
  if (!_cooldownPassed(1, false, "latest")) return (renderLatestList(), false);
  isLoadingLatest = true;
  showSpinner(tabLatest);
  var _value = getDeviceInfo();
  _value.v = appConfig.version;
  $.ajax({
    type: "GET",
    url: baseUrl + "ph4/api.php?q=live",
    data: _value,
    dataType: "json",
    crossdomain: true,
    success: function (paramValue) {
      var _decoder = decoder;
      executeAudio(paramValue);
      clearLatestLoading();
      if (value.cRBvy("success", paramValue.state)) {
        savedDates.latest = new Date();
        mixStats.totalNbMix = paramValue.total;
        mixStats.latest = paramValue.mixlist;
        mixStats.latest.map(function (__value) {
          var stateRef = _decoder;
          __value.mymix = false;
          __value.dateQuery = paramValue.created;
        });
        renderLatestList();
        null == localStorage.getItem("visit_mixlist") &&
          (localStorage.setItem("visit_mixlist", true), showMixlistPreview());
      } else showLatestError();
    },
    error: function (paramValue) {
      showLatestError();
    },
  });
}
function clearLatestLoading() {
  isLoadingLatest = false;
  hideSpinner(tabLatest, "#ic-live");
}
function showLatestError() {
  var value = {
    tnmII: function (_value, paramValue) {
      return _value(paramValue);
    },
  };
  clearLatestLoading();
  mixListPanel.isOpen() &&
    tabLatest.hasClass("active") &&
    messagePopup.open(
      translateText("pop.noCoServerText"),
      translateText("pop.noCoServerTitle"),
      [translateText("bt.ok")],
    );
}
function renderLatestList() {
  if (mixListPanel.isOpen() && tabLatest.hasClass("active")) {
    var value = collectListMarkup(mixStats.latest, buildMixItem, "latest");
    mixListPanel.$boxline.html(value[0]);
    mixStats.totalNbMix > 0
      ? mixListPanel.$boxinfo.html(
          translateText("txt.latestMixInfo")
            .replace("%{mix_total}", formatThousands(mixStats.totalNbMix))
            .replace("%{version_name}", appConfig.name),
        )
      : mixListPanel.$boxinfo.html(
          translateText("txt.latestMixInfo").split("<br>")[0],
        );
    bindLineHandlers();
  }
}
var isLoadingTop50 = false;
function loadTop50Mixes() {
  var decoder = legacyDecoder,
    value = {
      UeIld: "pop.noNetworkText",
      bABYt: "json",
    };
  if (isLoadingTop50) return false;
  if (!isOnline)
    return (
      mixListPanel.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr("xlink:href", "#ic-network-off"),
      mixListPanel.$boxinfo.html(translateText(value.UeIld)),
      false
    );
  if (!_cooldownPassed(10, false, "top50")) return (renderTop50List(), false);
  isLoadingTop50 = true;
  showSpinner(top50TabEl);
  var __value = getDeviceInfo();
  __value.v = appConfig.version;
  $.ajax({
    type: "GET",
    url: baseUrl + "ph4/api.php?q=top",
    data: __value,
    dataType: value.bABYt,
    crossdomain: true,
    success: function (soundParam) {
      executeAudio(soundParam);
      if ("success" == soundParam.state) {
        resetTop50Loading();
        mixStats.top50 = {
          day: soundParam.listDay,
          week: soundParam.listWeek,
          month: soundParam.listMonth,
          year: soundParam.listYear,
        };
        mixStats.top50.day.map((event) => (event.mymix = false));
        mixStats.top50.week.map((event) => (event.mymix = false));
        mixStats.top50.month.map((event) => (event.mymix = false));
        mixStats.top50.year.map((event) => (event.mymix = false));
        renderTop50List();
        hideSpinner(top50TabEl, "#ic-trophy");
      } else showTop50Error();
    },
    error: function (soundParam) {
      showTop50Error();
    },
  });
}
function resetTop50Loading() {
  isLoadingTop50 = false;
  hideSpinner(top50TabEl, "#ic-trophy");
  savedDates.top50 = new Date();
}
function showTop50Error() {
  resetTop50Loading();
  mixListPanel.isOpen() &&
    top50TabEl.hasClass("active") &&
    mixListPanel.$boxinfo.html(translateText("pop.noCoServerText"));
}
function renderTop50List() {
  var value = {
    mIsTY: "week",
  };
  if (mixListPanel.isOpen() && top50TabEl.hasClass("active")) {
    var _value = getActiveFilterId(),
      paramValue = [];
    if ("day" == _value) {
      paramValue = collectListMarkup(mixStats.top50.day, buildMixItemTop50);
      mixListPanel.$boxline.html(paramValue[0]);
      mixStats.top50.day = paramValue[1];
    } else {
      if (value.mIsTY == _value) {
        paramValue = collectListMarkup(mixStats.top50.week, buildMixItemTop50);
        mixListPanel.$boxline.html(paramValue[0]);
        mixStats.top50.week = paramValue[1];
      } else {
        if ("month" == _value) {
          paramValue = collectListMarkup(
            mixStats.top50.month,
            buildMixItemTop50,
          );
          mixListPanel.$boxline.html(paramValue[0]);
          mixStats.top50.month = paramValue[1];
        } else
          "year" == _value &&
            ((paramValue = collectListMarkup(
              mixStats.top50.year,
              buildMixItemTop50,
            )),
            mixListPanel.$boxline.html(paramValue[0]),
            (mixStats.top50.year = paramValue[1]));
      }
    }
    mixListPanel.$boxinfo.html(translateText("txt.top50Info"));
    bindLineHandlers();
  }
}
var isSearching = false,
  lastSearchTime = "",
  lastSearchTerm = "",
  isSearchLinkedToMix = false;
function searchSelectedMix() {
  selectedMix &&
    !selectedMix.mymix &&
    isOnline &&
    ((isSearchLinkedToMix = true),
    mixListPanel.find("#tab-search").trigger(events.down),
    mixListPanel
      .find("form[name=form-search-mix] #input-search")
      .val(selectedMix.name),
    mixListPanel.find("form[name=form-search-mix] .bt").trigger(events.down),
    stopMix());
}
function submitSearch() {
  var value = {
    PmBoY: "spin",
    bGeMs: function (_unusedParam, __unusedParam) {
      return _unusedParam == __unusedParam;
    },
  };
  hideKeyboard();
  if (isSearching) return false;
  isOnline ||
    mixListPanel.$scrollbox
      .find(".spinner-box")
      .removeClass(value.PmBoY)
      .show()
      .find("svg use")
      .attr("xlink:href", "#ic-network-off");
  var _value = mixListPanel.$pop.find("form #input-search"),
    paramValue = getActiveFilterId(),
    __value = _value.val(),
    soundParam = "";
  if (__value.includes("incredibox.com/mix/")) {
    soundParam = __value
      .replace("https://", "")
      .replace("http://", "")
      .replace("www.", "");
    _value.val(soundParam);
    soundParam = soundParam.replaceAll(".", "-").replaceAll("/", "-");
  } else soundParam = sanitizeName((soundParam = _value.val().substr(0, 26)));
  var event = soundParam.split(" ").join(""),
    unusedParam = regexMap.search;
  if ("" == event) {
    lastSearchTerm = "";
    resetSearchList();
  } else {
    if (
      lastSearchTerm == soundParam.toLowerCase() &&
      value.bGeMs(lastSearchTime, paramValue)
    );
    else {
      if (unusedParam.test(event)) flagInputInvalid(_value);
      else {
        if (isOnline) {
          lastSearchTerm = soundParam.toLowerCase();
          lastSearchTime = paramValue;
          showSpinner(tabSearch);
          spinnerLoader.add(mixListPanel.$pop.find(".bt.search"));
          sendSearchRequest(soundParam, paramValue);
        } else
          messagePopup.open(
            translateText("pop.noNetworkText"),
            translateText("pop.noNetworkTitle"),
            [translateText("bt.ok")],
          );
      }
    }
  }
}
function renderSearchResults() {
  var value = {
    HHLZu: "active",
    CaCss: "search",
  };
  if (tabSearch.hasClass(value.HHLZu)) {
    {
      var _value = collectListMarkup(
        mixStats.search,
        buildMixItem,
        value.CaCss,
      );
      mixListPanel.$boxline.html(_value[0]);
      bindLineHandlers();
    }
  }
}
function sendSearchRequest(value, _value) {
  var registryRef = legacyDecoder,
    paramValue = getDeviceInfo();
  paramValue.v = appConfig.version;
  paramValue.uuids = collectUuids();
  paramValue.str = encodeURIComponent(value);
  paramValue.f = encodeURIComponent(_value);
  isSearchLinkedToMix &&
    ((paramValue.djmixes = selectedMix.id), (isSearchLinkedToMix = false));
  $("#mixlist .poplist #list-search .spinner-box").show();
  isSearching = true;
  resetSearchList();
  $.ajax({
    type: "GET",
    url: baseUrl + "ph4/api.php?q=mix-search",
    data: paramValue,
    dataType: "json",
    crossdomain: true,
    success: function (__value) {
      var _registry = registryRef;
      executeAudio(__value);
      if ("success" == __value.state) {
        searchDone();
        var soundParam =
          __value.mixlist.length <= 1 &&
          isDefined(translateText("txt.result.one"))
            ? translateText("txt.result.one")
            : translateText("txt.result.other");
        mixListPanel.$boxinfo.html(
          soundParam.replace("%{count}", __value.mixlist.length),
        );
        __value.mixlist.length &&
          (__value.mixlist.forEach(function (event, unusedParam) {
            var stateRef = _registry;
            event.dateQuery = __value.now;
          }),
          (mixStats.search = __value.mixlist),
          renderSearchResults());
      } else showSearchError();
    },
    error: function (__value) {
      var stateRef = registryRef,
        soundParam = {
          fwKrI: "fadeIn",
          vycyQ: function (event) {
            return event();
          },
        };
      showSearchError();
    },
  });
}
function searchDone() {
  isSearching = false;
  hideSpinner(tabSearch, "#ic-search");
  spinnerLoader.reset();
}
function showSearchError() {
  var value = {
    HlfLa: "active",
  };
  searchDone();
  mixListPanel.isOpen() &&
    tabSearch.hasClass(value.HlfLa) &&
    messagePopup.open(
      translateText("pop.noCoServerText"),
      translateText("pop.noCoServerTitle"),
      [translateText("bt.ok")],
    );
}
function clearSearchInput() {
  var value = {
    fpTdR: function (_value, paramValue) {
      return _value(paramValue);
    },
    MkGcd: "#box-search #input-search",
  };
  lastSearchTime = "";
  lastSearchTerm = "";
  $(value.MkGcd).val("");
}
function resetSearchList() {
  clearMixList();
  mixStats.search = [];
}
function updateMixListPanel() {
  database.getMixlist().length || database.getFavlist(true).length
    ? renderMixListContent()
    : mixListPanel.$boxinfo.html(translateText("txt.mixlistEmpty"));
}
function renderMixListContent() {
  var decoder = legacyDecoder,
    value = {
      yJXhZ: function (unusedParam, _unusedParam) {
        return unusedParam > _unusedParam;
      },
      yHKSV: function (unusedParam, _unusedParam) {
        return unusedParam == _unusedParam;
      },
    };
  if (mixListPanel.isOpen() && tabMixlist.hasClass("active")) {
    var _value = getActiveFilterId(),
      paramValue = [];
    if ("mymix" == _value) {
      var __value = database.getMixlist();
      if (__value.length) {
        paramValue = collectListMarkup(__value, buildMixItem, "mymix");
        mixListPanel.$boxline.html(paramValue[0]);
        if (isOnline)
          mixListPanel.$boxinfo.html(
            translateText("txt.mixlistInfo").replace("%{date_time}", 2),
          );
        else {
          mixListPanel.$scrollbox
            .find(".spinner-box")
            .removeClass("spin")
            .show()
            .find("svg use")
            .attr("xlink:href", "#ic-network-off");
          mixListPanel.$boxinfo.html(translateText("txt.mixlistNoCo"));
        }
        _cooldownPassed(2, false, "mymix") &&
          !isSafeMode() &&
          database.getStatMixOnline();
        if (flashFirstLine) {
          flashFirstLine = false;
          var soundParam = mixListPanel.$boxline.find(".line").first();
          soundParam.addClass("bckFlash").one(animEndEvt, function () {
            soundParam.removeClass("bckFlash");
          });
        }
      }
    } else {
      if (value.yHKSV("myfav", _value)) {
        var event = database.getFavlist(true);
        event.length &&
          ((paramValue = collectListMarkup(event, buildMixItem, "myfav")),
          mixListPanel.$boxline.html(paramValue[0]),
          mixListPanel.$boxinfo.empty(),
          _cooldownPassed(2, false, "myfav") && database.getStatFavOnline());
      }
    }
    bindLineHandlers();
  }
}
function buildMixItemTop50(value, _value) {
  return buildMixItem(value, _value, "top50");
}
function buildMixItem(value, _value, paramValue) {
  var __value = {
      SxcGs: function (___unusedParam, val) {
        return ___unusedParam || val;
      },
      ELiLP: function (___unusedParam, val) {
        return ___unusedParam || val;
      },
      wLhwy: "latest",
      kqWJS: function (___unusedParam, val) {
        return ___unusedParam(val);
      },
      UfLaM: " isfavoris",
      bEiqg: function (___unusedParam, val) {
        return ___unusedParam + val;
      },
      PjbXI: "</span>",
      WVXqc:
        "<div class='boxstat mymix'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>",
    },
    soundParam = __value.SxcGs(value, {}),
    event = _value + 1 || 0,
    unusedParam = __value.ELiLP(paramValue, ""),
    _unusedParam = "",
    __unusedParam = "top50" === unusedParam,
    exitParam =
      "top50" === unusedParam ||
      "latest" === unusedParam ||
      "search" === unusedParam,
    error = __value.wLhwy === unusedParam || "search" === unusedParam,
    _paramValue = "mymix" === unusedParam && !soundParam.online,
    ___value = "1" == soundParam.private,
    __paramValue = "mymix" === unusedParam,
    isMyMix = "mymix" === unusedParam,
    ____value =
      ("mymix" === unusedParam || "search" === unusedParam) &&
      isInTop50(soundParam),
    _____value =
      ("mymix" === unusedParam || "search" === unusedParam) &&
      isInLatest(soundParam),
    isFav = "myfav" === unusedParam || isInFavlist(soundParam),
    options = isInMixlist(soundParam),
    dateStr = isDefined(soundParam.datedb)
      ? soundParam.datedb
      : getDateTimeString(),
    _error = "line";
  return (
    (_error += _paramValue ? " isoffline" : ""),
    (_error += ___value ? " isprivate" : ""),
    (_error += isFav ? __value.UfLaM : ""),
    (_error += options ? " ismymix" : ""),
    (_error += ____value ? " istop50" : ""),
    (_error += _____value ? " islatest" : ""),
    (_unusedParam =
      __value.bEiqg("<div data-key='mix-", soundParam.id) +
      "' class='" +
      _error +
      "'>"),
    (_unusedParam +=
      "<div class='mixbanner box-info" +
      (__unusedParam ? " rating" : "") +
      "'>"),
    (_unusedParam += __unusedParam
      ? "<div class='rating'>" + event + "</div>"
      : ""),
    (_unusedParam += "<div class='info'>"),
    (_unusedParam += "<span class='title'>" + soundParam.title + __value.PjbXI),
    (_unusedParam += "<div class='dj'>"),
    (_unusedParam += exitParam
      ? "<div class='box-flag'><div class='fflag fflag-" +
        soundParam.country.toUpperCase() +
        "'></div></div>"
      : ""),
    (_unusedParam += "<span class='name'>" + soundParam.name + "</span>"),
    (_unusedParam += "</div>"),
    (_unusedParam += "</div>"),
    (_unusedParam += "<div class='data'>"),
    (_unusedParam += "<div class='stat'>"),
    (_unusedParam += __value.WVXqc),
    (_unusedParam +=
      "<div class='boxstat private'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div></div>"),
    (_unusedParam +=
      "<div class='boxstat myfav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div></div>"),
    (_unusedParam +=
      "<div class='boxstat top50'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>"),
    (_unusedParam +=
      "<div class='boxstat latest'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-live'></use></svg></div></div>"),
    (_unusedParam +=
      "<div class='boxstat offline'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-offline'></use></svg></div></div>"),
    (_unusedParam += isSafeMode()
      ? ""
      : "<div class='boxstat liked'><div class='txt'>" +
        formatThousands(soundParam.nblike) +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>"),
    (_unusedParam += isSafeMode()
      ? ""
      : "<div class='boxstat viewed'><div class='txt'>" +
        formatThousands(soundParam.nbview) +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div></div>"),
    (_unusedParam += "</div>"),
    (_unusedParam +=
      "<span class='date' data-date='" +
      dateStr +
      "'>" +
      (error
        ? formatRelativeDate(dateStr, soundParam.dateQuery)
        : formatDateTime(dateStr)) +
      "</span>"),
    (_unusedParam += "</div>"),
    (_unusedParam += "</div>"),
    (_unusedParam += "<div class='box-action'>"),
    (_unusedParam +=
      "<div class='bt bt-round bt-big watch color-green'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div><div class='hitzone'></div></div>"),
    (_unusedParam +=
      useInlineAssets || useSelfSound
        ? ""
        : "<div class='bt bt-round bt-big share color-blue'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-share'></use></svg></div><div class='hitzone'></div></div>"),
    (_unusedParam +=
      useInlineAssets || useSelfSound
        ? "<div class='bt bt-round bt-big link color'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-link'></use></svg></div><div class='hitzone'></div></div>"
        : ""),
    (_unusedParam +=
      "<div class='bt bt-round bt-big fav'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-rate'></use></svg></div><div class='hitzone'></div></div>"),
    (_unusedParam += isMyMix
      ? "<div class='bt bt-round bt-big download hoverLocked'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div><div class='ic-locked'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"
      : ""),
    (_unusedParam += __paramValue
      ? "<div class='bt bt-round bt-big delete'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>"
      : ""),
    (_unusedParam += "</div>"),
    (_unusedParam += "</div>")
  );
}
function isInMixlist(value) {
  return listContainsId(value.id, database.getMixlist());
}
function isInFavlist(value) {
  return containsItem(value.id, "id", database.getFavlist(true));
}
function isInTop50(value) {
  var _value = {
    JjLdS: function (paramValue, __value, soundParam) {
      return paramValue(__value, soundParam);
    },
  };
  return (
    !(value.mymix && !value.online) &&
    (!!listContainsId(value.id, mixStats.top50.day) ||
      !!listContainsId(value.id, mixStats.top50.week) ||
      !!listContainsId(value.id, mixStats.top50.month) ||
      !!listContainsId(value.id, mixStats.top50.year))
  );
}
function isInLatest(value) {
  return (
    !(value.mymix && !value.online) && listContainsId(value.id, mixStats.latest)
  );
}
function listContainsId(value, _value, paramValue) {
  var __value = {
    HeySX: function (event, unusedParam) {
      return event || unusedParam;
    },
  };
  paramValue = __value.HeySX(paramValue, "id");
  for (var soundParam in _value)
    if (value == _value[soundParam][paramValue]) return true;
  return false;
}
function findByIdInList(value, _value, paramValue) {
  paramValue = paramValue || "id";
  for (var __value in _value)
    if (value == _value[__value][paramValue]) return _value[__value];
}
function findMixByKey(value) {
  var _value = {
      ARXsh: function (unusedParam, _unusedParam, __unusedParam, exitParam) {
        return unusedParam(_unusedParam, __unusedParam, exitParam);
      },
    },
    paramValue,
    __value = getActiveTabId(),
    soundParam = getActiveFilterId(),
    event = value.replace("mix-", "");
  switch (__value) {
    case "latest":
      paramValue = findByIdInList(event, mixStats.latest, "id");
      break;
    case "top50":
      switch (soundParam) {
        case "day":
          paramValue = findByIdInList(event, mixStats.top50.day, "id");
          break;
        case "week":
          paramValue = findByIdInList(event, mixStats.top50.week, "id");
          break;
        case "month":
          paramValue = findByIdInList(event, mixStats.top50.month, "id");
          break;
        case "year":
          paramValue = findByIdInList(event, mixStats.top50.year, "id");
      }
      break;
    case "mixlist":
      switch (soundParam) {
        case "mymix":
          paramValue = findByIdInList(event, database.getMixlist(), "id");
          break;
        case "myfav":
          paramValue = findByIdInList(event, database.getFavlist(true), "id");
      }
      break;
    case "search":
      paramValue = findByIdInList(event, mixStats.search, "id");
  }
  return paramValue;
}
var mods = [],
  modItems = [],
  modList = [],
  gameAssets = [],
  currentMod = null;
function initModPopup() {
  var registryRef = legacyDecoder,
    value = {
      HIcKK: "spin",
      ciNhk: ".bt.playmodbox",
      RudKH: ".bt.downloadmodio",
      JVrum: ".bt.modiocreator",
      FBGkl: "blur",
      PFBCg: function (_value, paramValue) {
        return _value(paramValue);
      },
      bSlAX: function (_value, paramValue) {
        return _value(paramValue);
      },
      vzYrL: function (_value) {
        return _value();
      },
    };
  modListPopup.$pop = modListPopup.find(".poplist");
  modListPopup.$bck = modListPopup.find(".bac");
  modListPopup.$bck.fadeIn = function () {
    var stateRef = registryRef;
    this.addClass("animateFadeIn");
  };
  modListPopup.$bck.fadeOut = function () {
    var _registry = registryRef,
      _value = {
        RMQIM: function (paramValue, __value) {
          return paramValue(__value);
        },
      };
    this.addClass("animateFadeOut").one(animEndEvt, function (paramValue) {
      var elRef = _registry;
      $(paramValue.target).removeClass("animateFadeIn animateFadeOut");
    });
  };
  modListPopup.$formSearch = modListPopup.$pop
    .find("form[name=form-search-mod]")
    .on("submit", blurSearchInput);
  modListPopup.$inputSearch = modListPopup.$formSearch.find(
    "input[name=input-search-mod]",
  );
  modListPopup.$inputSearch.on(events.down, function (_value) {
    var stateRef = registryRef;
    modListPopup.$inputSearch
      .parent()
      .find(".input-loader")
      .addClass(value.HIcKK)
      .show();
  });
  modListPopup.$inputSearch.on("input", function (_value) {
    var stateRef = registryRef;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
    filterModsBySearch($(this));
  });
  modListPopup.$inputSearch.on("focus", function () {
    var stateRef = registryRef;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  modListPopup.$inputSearch.on(value.FBGkl, function () {
    var stateRef = registryRef;
    $(this).parent().find(".input-loader").removeClass("spin").hide();
  });
  modListPopup.$scrollbox = modListPopup.$pop.find(".scrollbox");
  modListPopup.$boxinfo = modListPopup.$scrollbox.find(".boxinfo");
  modListPopup.$boxline = modListPopup.$scrollbox.find(".boxline");
  modListPopup.find(".tabbox .tab").on(events.down, onTabClick);
  modListPopup.find(".pagebox .tab-filter .bt").on(events.down, onFilterClick);
  modListPopup
    .find(".pagebox .tab-filter .bt.bt-back-to-list")
    .off()
    .on(events.down, resetFilters);
  modListPopup
    .find(".pagebox .tab-filter .bt.bt-search-in-list")
    .off()
    .on(events.down, toggleSearchForm);
  modListPopup.bindLines = function () {
    var stateRef = registryRef;
    if (isBrowser)
      modListPopup.$boxline.find(".bt").on(events.down, promptLockedFeature);
    else {
      modListPopup.$boxline
        .find(value.ciNhk)
        .on(events.down, handleModLineClick);
      modListPopup.$boxline
        .find(".bt.deletemodbox")
        .on(events.down, handleDeleteMod);
      modListPopup.$boxline
        .find(value.RudKH)
        .on(events.down, handleInstallClick);
      modListPopup.$boxline
        .find(".bt.updatemodio")
        .on(events.down, handleUpdateClick);
    }
    modListPopup.$boxline
      .find(value.JVrum)
      .off()
      .on(events.down, handleAuthorClick);
    modListPopup.$boxline
      .find(".bt.modioseries")
      .off()
      .on(events.down, handleSeriesClick);
  };
  modListPopup.close = closeModPopup;
  modboxTabEl = $("#tab-modbox");
  tabModio = $("#tab-modio");
  loadLocalMods();
}
function getLocalMods() {
  var decoder = legacyDecoder;
  return modList.filter((value) => {
    {
      if (false === value.modio) return value;
    }
  });
}
function getWorkshopMods() {
  var decoder = legacyDecoder;
  return modList.filter((value) => {
    if (value.modio && "object" == typeof value.modio) return value;
  });
}
function getModsByAuthor(value) {
  return [...mods]
    .filter((_value) => _value.modio.submitted_by.id == value)
    .sort(
      (_value, paramValue) =>
        _value.modio.date_live - paramValue.modio.date_live,
    );
}
function getModsBySeries(value) {
  return [...mods]
    .filter((_value) =>
      _value.modio.metadata_kvp.some(
        (paramValue) => paramValue.metavalue === value,
      ),
    )
    .sort(
      (_value, paramValue) =>
        Math.min(
          ..._value.modio.metadata_kvp
            .filter((__value) => "series" === __value.metakey)
            .map((__value) => parseInt(__value.metavalue)),
        ) -
        Math.min(
          ...paramValue.modio.metadata_kvp
            .filter((__value) => "series" === __value.metakey)
            .map((__value) => parseInt(__value.metavalue)),
        ),
    );
}
function openModbox(value, _value) {
  tabsPanel = modListPopup;
  showLock();
  modListPopup.addClass("show");
  modListPopup.$bck.fadeIn();
  modListPopup.$pop.addClass("open").one(animEndEvt, onModPopupOpened);
  (0 == getLocalMods().length && modboxTabEl.hide()) ||
    (getLocalMods().length > 0 && modboxTabEl.show());
  showTabPage(value || "modio", _value);
}
function onModPopupOpened() {
  hideLock();
  modlistBtn.removeSpinner();
  modListPopup.$pop.addClass("opened");
  modListPopup.$bck.on(events.down, modListPopup.close);
}
function closeModPopup() {
  tabsPanel = null;
  showLock();
  modListPopup.$bck.off();
  modListPopup.$bck.fadeOut();
  modListPopup.$pop
    .removeClass("opened")
    .addClass("close")
    .one(animEndEvt, onModPopupClosed);
  modListPopup.$boxline.off();
}
function onModPopupClosed() {
  var value = {
    esANd: "show",
  };
  resetLineAnimate(lineEl);
  modListPopup.$pop.removeClass("open close");
  modListPopup.removeClass(value.esANd);
  $(".poplist .tab", modListPopup).removeClass("active");
  clearSearch();
  restoreFilters();
  restoreSeriesFilters();
  activeTabEl = null;
  pageBoxEl = null;
  activeFilterBtnEl = null;
  hideKeyboard();
  hideLock();
}
function updateModLineLogo(value, _value) {
  var decoder = legacyDecoder,
    paramValue = {
      lFgYQ: ".bkg-icon",
    };
  modListPopup.$boxline.find(".line").each(function (__value, soundParam) {
    var _decoder = decoder,
      event = value.find(
        (exitParam) =>
          exitParam.version.toString() === $(soundParam).attr("data-mod-v"),
      ),
      unusedParam = event?.["modio"]?.["logo"]?.["thumb_320x180"] || "",
      _unusedParam = $(soundParam).find(".rating");
    if (event.img) {
      _unusedParam.find(".spinner-box").remove();
      _unusedParam.find(paramValue.lFgYQ).css({
        backgroundImage: "url(" + event.img.src,
        opacity: 1,
      });
    } else {
      _unusedParam.append(
        "<div class='spinner-box spin'><svg class='svg-box col-version'><use xlink:href='#ic-loader'></use></svg></div>",
      );
      var __unusedParam = new Image();
      __unusedParam.onload = function () {
        var decoderRef = _decoder;
        _unusedParam.find(".spinner-box").remove();
        _unusedParam
          .find(paramValue.lFgYQ)
          .css("background-image", "url(" + __unusedParam.src + ")")
          .addClass("fadeIn");
        event.img = __unusedParam;
      };
      __unusedParam.src = unusedParam;
    }
  });
}
function buildModItem(value, _value, paramValue) {
  var __value = {
      UOJBs: "modio",
      OMOWa:
        "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-check'></use></svg></div>",
    },
    soundParam =
      modList.find((____value) => ____value.version == value.version) || false,
    event =
      mods.find((____value) => ____value.version == value.version) || false,
    unusedParam = !!value.modio,
    _unusedParam =
      (event &&
        event.modio?.["date_updated"] >
          soundParam?.["modio"]?.["date_updated"]) ||
      false,
    __unusedParam = useInlineAssets && getUrlParam("v") == value.version,
    exitParam =
      __value.UOJBs == paramValue &&
      value.modio?.["tags"]["some"](
        (____value) => "Featured" === ____value.name,
      ),
    error =
      "modio" == paramValue &&
      value.modio.metadata_kvp.some(
        (____value) => "series" === ____value.metakey,
      ),
    _paramValue = "<div class='bul'></div>";
  _paramValue = __unusedParam ? __value.OMOWa : _paramValue;
  _paramValue =
    unusedParam && _unusedParam
      ? "<div class='bul color-bck-red1'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div>"
      : _paramValue;
  var ___value = "line";
  ___value += __unusedParam && "modbox" != paramValue ? " selected" : "";
  ___value += "modio" == paramValue ? " modio" : "";
  ___value += exitParam ? " isfeatured" : "";
  ___value += error ? " isseries" : "";
  ___value += "modbox" == paramValue && !unusedParam ? " isusermod" : "";
  ___value += soundParam && unusedParam ? " ismodinstalled" : "";
  var __paramValue =
      unusedParam && !soundParam
        ? value?.["modio"]?.["logo"]?.["thumb_320x180"]
        : unusedParam && soundParam
          ? modList.find((____value) => ____value.version == value.version).icon
          : value.icon,
    sizeLabel = value.size ? formatBytes(value.size) + "&nbsp;" : "";
  return (
    "<div data-mod-v='" +
    value.version +
    "' data-zip-url='" +
    (value.modio?.["modfile"]?.["download"]?.["binary_url"] || "") +
    "' class='" +
    ___value +
    "'>\n\t\t\t\t\t\t<div class='mixbanner box-info'>\n\t\t\t\t\t\t\t<div class='rating'>\n\t\t\t\t\t\t\t\t<div class='bkg-icon' style='background-image:url(" +
    __paramValue +
    ")'></div>\n\t\t\t\t\t\t\t\t" +
    _paramValue +
    "\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='info'>\n\t\t\t\t\t\t\t\t<span class='title'>" +
    value.name +
    "</span>\n\t\t\t\t\t\t\t\t<div class='dj'><span class='name'>" +
    value.crew +
    "</span></div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class='data'>\n\t\t\t\t\t\t\t\t<div class='stat'>\n\t\t\t\t\t\t\t\t\t<div class='boxstat modinstalled'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-ok'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat featured'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-trophy'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat series'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-serie'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t<div class='boxstat usermod'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-user'></use></svg></div></div>\n\t\t\t\t\t\t\t\t\t" +
    (event
      ? "<div class='boxstat download'><div class='txt'>" +
        event.modio?.["stats"]?.["downloads_total"] +
        "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-download'></use></svg></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<span class='date'>" +
    sizeLabel +
    "</span>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div class='box-action'>\n\t\t\t\t\t\t\t" +
    (unusedParam && !soundParam
      ? "<div class='bt bt-round bt-big downloadmodio hoverLocked'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-mod-down'></use></svg></div><div class='ic-locked  mini'><svg class='svg-box'><use xlink:href='#ic-lock'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (!soundParam || _unusedParam || __unusedParam
      ? ""
      : "<div class='bt bt-round bt-big playmodbox'><div class='bck color-bck-green1'><svg class='svg-box'><use xlink:href='#ic-play'></use></svg></div><div class='hitzone'></div></div>") +
    "\n\t\t\t\t\t\t\t" +
    (unusedParam && _unusedParam
      ? "<div class='bt bt-round bt-big updatemodio'><div class='bck color-bck-blue1'><svg class='svg-box'><use xlink:href='#ic-reset'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (unusedParam && !isAuthorBest
      ? "<div class='bt bt-round bt-big modiocreator'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-modder'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (unusedParam && error && !isSeriesView
      ? "<div class='bt bt-round bt-big modioseries'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-serie'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    (unusedParam && soundParam
      ? "<div class='bt bt-round bt-big deletemodbox'><div class='bck'><svg class='svg-box'><use xlink:href='#ic-mod-delete'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t\t" +
    ("modbox" == paramValue && soundParam
      ? "<div class='bt bt-round bt-big deletemodbox'><div class='bck color-bck-red1'><svg class='svg-box'><use xlink:href='#ic-trash'></use></svg></div><div class='hitzone'></div></div>"
      : "") +
    "\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>"
  );
}
function setRatingIcon(value, _value) {
  var paramValue = value.find(".rating .bul");
  paramValue.length
    ? paramValue.find(".svg-box use").attr("xlink:href", "#ic-" + _value)
    : value
        .find(".rating")
        .append(
          "<div class='bul'><svg class='svg-box'><use xlink:href='#ic-" +
            _value +
            "'></use></svg></div>",
        );
}
function clearRatingIcon(value) {
  var _value = value.find(".rating .bul");
  _value.length && _value.empty();
}
function shareCurrentMod() {
  currentMod = {
    name: appConfig.name,
    crew: appConfig.credit.crewname,
  };
  showLock();
  spinnerLoader.add(modShareBtnEl);
  shareViaChannel("mod", "clipboard");
}
function filterModsBySearch(value) {
  var decoder = legacyDecoder,
    _value = {
      TXFpS: "modio",
      ZtUAO: function (__value) {
        return __value();
      },
    },
    paramValue = sanitizeName(value.val().substr(0, 50)).toLowerCase();
  (_value.TXFpS == getActiveTabId() ? mods : getLocalMods()).forEach(
    function (__value) {
      [__value.name, __value?.["crew"], ...__value?.["modders"]].filter(
        (soundParam) => soundParam.toLowerCase().startsWith(paramValue),
      ).length
        ? modListPopup.$boxline
            .find(".line[data-mod-v=" + __value.version + "]")
            .show()
        : modListPopup.$boxline
            .find(".line[data-mod-v=" + __value.version + "]")
            .hide();
    },
  );
}
function blurSearchInput() {
  modListPopup.$inputSearch.trigger("blur");
}
var isModioLoading = false;
async function fetchModioList(value) {
  var registryRef = legacyDecoder,
    _value = {
      teDAh: function (paramValue, ___value) {
        return paramValue < ___value;
      },
      KOKld: function (paramValue, ___value) {
        return paramValue === ___value;
      },
      BqCsw: "#ic-network-off",
      aQOXT: function (paramValue, ___value) {
        return paramValue(___value);
      },
      CRprY: "visit_modlist",
    };
  if (isModioLoading) return false;
  if (!isOnline) {
    if (_value.KOKld("spzZE", "spzZE"))
      return (
        tabModio.find("svg use").attr("xlink:href", _value.BqCsw),
        selectFilter("filter-installed"),
        false
      );
    else (a9 || ab) && ag.mode("unhide");
  }
  if (!mods.length) {
    const ___value = await readFile({
      path: "incredimods",
      file: "modio.json",
    });
    if (___value.data) {
      const event = (getTimestamp() - ___value.data.ts) / 1000;
      mods = _value.teDAh(event, 600) ? ___value.data.list : [];
    }
  }
  if (mods.length)
    return (selectFilter("filter-best"), value && value(), false);
  isModioLoading = true;
  showSpinner(tabModio);
  await new Promise((unusedParam) => setTimeout(unusedParam, 250));
  try {
    const unusedParam = new URLSearchParams(getDeviceInfo()).toString(),
      _unusedParam = baseUrl + "ph4/api.php?q=modio&" + unusedParam,
      __unusedParam = await fetch(_unusedParam);
    if (!__unusedParam.ok)
      throw new Error("HTTP error " + __unusedParam.status);
    const exitParam = await __unusedParam.json();
    exitParam.modio_json =
      exitParam?.["modslist"]?.["data"] || exitParam?.["data"];
    clearModioLoading();
    const error = exitParam.modio_json.map((paramValue) => ({
      modders: "",
      version: paramValue.id,
      name: paramValue.name,
      date: formatDateShort(paramValue.modfile.date_added),
      crew: paramValue.submitted_by.username,
      modio: paramValue,
    }));
    if (error)
      return (
        executeAudio(error),
        (isModioLoading = false),
        ((mods = error).timestamp = getTimestamp()),
        selectFilter("filter-best"),
        await writeFile({
          path: "incredimods",
          file: "modio.json",
          data: {
            ts: getTimestamp(),
            list: mods,
          },
        }),
        null == localStorage.getItem("visit_modlist") &&
          ("venat" === "venat"
            ? (localStorage.setItem(_value.CRprY, true), showModlistPreview())
            : ((exitParam = "Opera"),
              (error = aw.substring(ax + 6)),
              -1 != (ay = uaStr.indexOf("Version")) &&
                (__value = aB.substring(aC + 8)))),
        value && value(),
        true
      );
    isModioLoading = false;
  } catch (___value) {
    if (false) {
      if (a8) {
        var uaStr = ab.toString(),
          __value = uaStr.indexOf(".");
        return uaStr.replace(
          /\d(?=(?:\d{3})+(?:\.|$))/g,
          function (____value, offset) {
            var registryRefCopy = registryRef;
            return _value.teDAh(__value, 0) || offset < __value
              ? ____value + " "
              : ____value;
          },
        );
      }
      return 0;
    } else {
      isModioLoading = false;
      modListPopup.isOpen() &&
        showError({
          error: "load modio " + ___value,
        });
    }
  }
}
function clearModioLoading() {
  isModioLoading = false;
  hideSpinner(tabModio, "#ic-mod-down");
}
function showNoCoServerPopup() {
  var value = {
    VEDJB: "active",
    sbMES: "pop.noCoServerText",
    anXoS: "bt.ok",
  };
  clearModioLoading();
  modListPopup.isOpen() &&
    tabModio.hasClass(value.VEDJB) &&
    messagePopup.open(
      translateText(value.sbMES),
      translateText("pop.noCoServerTitle"),
      [translateText(value.anXoS)],
    );
}
function renderModioList(value) {
  var _value = {
    UXwXq: "<br>",
    bIfaM: "#ic-network-off",
  };
  if (modListPopup.isOpen() && tabModio.hasClass("active")) {
    if (isOnline || "filter-installed" == getActiveFilterId()) {
      var soundParam = collectListMarkup(
        value || modItems,
        buildModItem,
        "modio",
      );
      modListPopup.$boxline.html(soundParam[0]);
      modListPopup.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .hide()
        .find("svg use")
        .attr("xlink:href", "#ic-loading");
      modListPopup.$boxinfo.html(
        translateText("txt.modlistInfo1") +
          _value.UXwXq +
          translateText("txt.modlistInfo2"),
      );
      bindLineHandlers();
    } else {
      modListPopup.$scrollbox
        .find(".spinner-box")
        .removeClass("spin")
        .show()
        .find("svg use")
        .attr("xlink:href", _value.bIfaM);
      modListPopup.$boxinfo.html(translateText("pop.noNetworkText"));
    }
  }
}
async function loadLocalMods() {
  var registryRef = legacyDecoder;
  await readFile({
    path: "incredimods",
    file: "localmods.json",
  })
    .then((value) => {
      var config = registryRef;
      if (!value.hasOwnProperty("data") && !value.hasOwnProperty("notfound"))
        throw new Error();
      modList = value.data || [];
    })
    .catch((value) => {
      var config = registryRef;
      modListPopup &&
        modListPopup.isOpen() &&
        showError({
          error: "load local mods",
        });
    });
}
function renderModboxList() {
  const value = getLocalMods();
  if (modListPopup.isOpen() && $("#tab-modbox").hasClass("active")) {
    {
      var _value = collectListMarkup(value, buildModItem, "modbox");
      modListPopup.$boxline.html(_value[0]);
      modListPopup.$boxinfo.html("");
      bindLineHandlers();
    }
  }
}
function handleModLineClick() {
  var decoder = legacyDecoder,
    value = {
      TIhjr: function (paramValue, __value) {
        return paramValue(__value);
      },
    },
    _value = $(this).closest(".line");
  modList.find((paramValue) => paramValue.version == _value.attr("data-mod-v"));
  showLock();
  fadeAllEl.removeClass("white");
  addClassAnimated(fadeAllEl, "fadeIn", "opacity", function () {
    navigateTo("app." + routeName + "?v=" + _value.attr("data-mod-v"));
  });
}
function handleDeleteMod() {
  var registryRef = legacyDecoder,
    value = $(this),
    _value = value.closest(".line"),
    paramValue = _value.attr("data-mod-v"),
    __value = /^[0-9]+$/.test(paramValue);
  spinnerLoader.add(value);
  __value
    ? messagePopup.open(
        "Do you want to uninstall this Mod?",
        "Uninstall",
        [translateText("bt.yes"), translateText("bt.no")],
        [
          function () {
            var featuredState = registryRef;
            installMod(_value);
            spinnerLoader.reset();
            messagePopup.close();
          },
          function () {
            var featuredState = registryRef;
            spinnerLoader.reset();
            messagePopup.close();
          },
        ],
      )
    : messagePopup.open(
        translateText("pop.deleteText"),
        translateText("pop.deleteTitle"),
        [translateText("bt.yes"), translateText("bt.no")],
        [
          function () {
            installMod(_value);
            spinnerLoader.reset();
            messagePopup.close();
          },
          function () {
            var featuredState = registryRef;
            spinnerLoader.reset();
            messagePopup.close();
          },
        ],
      );
}
async function installMod(value) {
  var decoder = legacyDecoder,
    _value = {
      PyXCK: function (event, unusedParam) {
        return event(unusedParam);
      },
      btEUb: function (event) {
        return event();
      },
    },
    paramValue = value.attr("data-mod-v"),
    __value = paramValue == getUrlParam("v"),
    soundParam = /^[0-9]+$/.test(paramValue);
  try {
    await removeMod(paramValue);
    unbindActions(value);
    resetLineAnimate(value);
    clearVersionPopups(paramValue);
    if (__value)
      addClassAnimated($("#fade-all"), "fadeIn", "opacity", reloadPage);
    else {
      if (soundParam) {
        "filter-installed" == getActiveFilterId() &&
          (modItems = getWorkshopMods());
        renderModioList();
      } else
        value.addClass("bckFlash2").one(animEndEvt, (event) => {
          $(event.target).remove();
        });
    }
  } catch (event) {
    showError({
      error: event.explainError || event.message || event,
    });
  }
}
async function removeMod(value) {
  try {
    if (!modList.find((paramValue) => paramValue.version == value))
      throw new Error("Mod ID not found");
    var _value = modList
      .map((paramValue) => {
        const { img: __value, ...soundParam } = paramValue;
        return soundParam;
      })
      .filter((paramValue) => paramValue.version != value);
    if (
      (
        await writeFile({
          path: "incredimods",
          file: "localmods.json",
          data: _value,
        })
      ).ok
    )
      return (
        await deleteFile({
          path: "incredimods",
          file: value + ".json",
        }),
        (modList = _value),
        true
      );
  } catch (paramValue) {
    throw new Error("Delete Mod " + paramValue);
  }
}
var isAuthorBest = false,
  isSeriesView = false,
  savedFilterId = "";
function showAllMods() {
  clearSearch();
  modItems = mods;
  renderModioList();
}
function showFeaturedMods() {
  var decoder = legacyDecoder;
  clearSearch();
  let value = [...mods].filter((event) =>
    event.modio.tags?.["some"](
      (unusedParam) => "Featured" === unusedParam.name,
    ),
  );
  const _value = (event) => {
      const unusedParam = event.modio.metadata_kvp?.["find"](
        (_unusedParam) => "rate" === _unusedParam.metakey,
      );
      return unusedParam ? parseFloat(unusedParam.metavalue) : null;
    },
    paramValue = value
      .filter((event) => null !== _value(event))
      .sort((event, unusedParam) => _value(unusedParam) - _value(event)),
    __value = value.filter((event) => null === _value(event));
  for (let event = __value.length - 1; event > 0; event--) {
    const unusedParam = Math.floor(Math.random() * (event + 1));
    [__value[event], __value[unusedParam]] = [
      __value[unusedParam],
      __value[event],
    ];
  }
  const soundParam = [...paramValue, ...__value];
  modItems = soundParam;
  renderModioList();
}
function showBestMods() {
  clearSearch();
  const value = [...mods]
    .sort(
      (_value, paramValue) =>
        _value.modio.date_live - paramValue.modio.date_live,
    )
    .sort(
      (_value, paramValue) =>
        paramValue.modio.stats.downloads_total -
        _value.modio.stats.downloads_total,
    );
  modItems = value;
  renderModioList();
}
function showWorkshopMods() {
  clearSearch();
  modItems = getWorkshopMods();
  renderModioList();
}
function clearAllFilters() {
  restoreFilters();
  restoreSeriesFilters();
  clearSearch();
  renderModboxList();
}
function handleAuthorClick(value) {
  value && value.stopPropagation();
  var _value = $(this).closest(".line").attr("data-mod-v");
  showAuthorBest(mods.find((paramValue) => paramValue.version == _value).modio);
}
function showAuthorBest(value) {
  var _value = {
    zzctb: ".pagebox#box-modio .tab-filter #bt-filter-best",
  };
  isAuthorBest = true;
  savedFilterId = getActiveFilterId() || "filter-best";
  restoreSeriesFilters();
  clearSearch();
  modListPopup.find(_value.zzctb).hide();
  modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide();
  modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide();
  modListPopup
    .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
    .hide();
  modListPopup
    .find(".pagebox#box-modio .tab-filter .bt-back-to-list .txt")
    .text(value.submitted_by.username);
  modListPopup.find(".pagebox#box-modio .tab-filter .bt-back-to-list").show();
  clearMixList();
  modItems = getModsByAuthor(value.submitted_by.id);
  renderModioList();
}
function openModio() {
  var decoder = legacyDecoder,
    value = {
      vEeOG: function (__value, soundParam) {
        return __value(soundParam);
      },
    };
  if (!hasVersionParam) {
    var _value = versionIndex || getUrlParam("v"),
      paramValue = modList.find((__value) => __value.version == _value);
    openModbox("modio", () => {
      showAuthorBest(paramValue.modio);
    });
  }
}
function restoreFilters() {
  isAuthorBest &&
    (modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-count").show(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
      .show(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter .bt-back-to-list")
      .hide());
  isAuthorBest = false;
}
function handleSeriesClick(value) {
  var _value = {
    Lgpgs: "data-mod-v",
  };
  value && value.stopPropagation();
  var paramValue = $(this).closest(".line").attr(_value.Lgpgs);
  showSeriesMods(mods.find((__value) => __value.version == paramValue).modio);
}
function showSeriesMods(value) {
  var _value = {
    irvpu: "filter-best",
  };
  isSeriesView = true;
  savedFilterId = getActiveFilterId() || _value.irvpu;
  restoreFilters();
  clearSearch();
  modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-best").hide();
  modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide();
  modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide();
  modListPopup
    .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
    .hide();
  modListPopup.find(".pagebox#box-modio .tab-filter .bt-back-to-list").show();
  clearMixList();
  const paramValue = value.metadata_kvp.find(
    (soundParam) => "seriesname" === soundParam.metakey,
  ).metavalue;
  modItems = getModsBySeries(paramValue);
  const __value = modItems[0]?.["modio"]?.["logo"]?.["thumb_1280x720"] || "";
  modListPopup
    .find(".pagebox#box-modio .tab-filter .bt-back-to-list .txt")
    .text(paramValue + " Series");
  __value &&
    modListPopup
      .find(".scrollbox")
      .prepend(
        "<div class='boxtop' style='background-image:url(" +
          __value +
          ")'></div>",
      );
  renderModioList();
}
function restoreSeriesFilters() {
  var value = {
    cvObu: ".pagebox#box-modio .tab-filter #bt-filter-count",
  };
  isSeriesView &&
    (modListPopup.find(".scrollbox .boxtop").remove(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    modListPopup.find(value.cvObu).show(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
      .show(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter .bt-back-to-list")
      .hide());
  isSeriesView = false;
}
function toggleSearchForm() {
  var value = {
    Fshmn: "modio",
    VMQBB: function (_value) {
      return _value();
    },
  };
  modListPopup.$formSearch.hasClass("show")
    ? (value.Fshmn == getActiveTabId() && selectFilter(getActiveFilterId()),
      clearSearch())
    : (restoreSeriesFilters(),
      restoreFilters(),
      renderModioList("modio" == getActiveTabId() ? mods : getLocalMods()),
      showSearchForm());
}
function showSearchForm() {
  modListPopup.$formSearch.addClass("show");
  modListPopup
    .find(".pagebox .tab-filter .bt.bt-search-in-list .svg-box use")
    .attr("xlink:href", "#ic-close");
  !isAuthorBest &&
    !isSeriesView &&
    (modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-best").hide(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").hide(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-count").hide(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
      .hide());
}
function clearSearch() {
  var value = {
    ghopu: "xlink:href",
    bZPnd: ".line",
  };
  modListPopup.$inputSearch.val("");
  modListPopup.$inputSearch.trigger("blur");
  modListPopup.$formSearch.removeClass("show");
  modListPopup
    .find(".pagebox .tab-filter .bt.bt-search-in-list .svg-box use")
    .attr(value.ghopu, "#ic-search");
  modListPopup.$boxline.find(value.bZPnd).show();
  !isAuthorBest &&
    !isSeriesView &&
    (modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-best").show(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-all").show(),
    modListPopup.find(".pagebox#box-modio .tab-filter #bt-filter-count").show(),
    modListPopup
      .find(".pagebox#box-modio .tab-filter #bt-filter-installed")
      .show());
}
function resetFilters() {
  clearMixList();
  restoreFilters();
  restoreSeriesFilters();
  selectFilter(savedFilterId);
  savedFilterId = "";
}
function selectModTab() {
  openSocialLink("mod");
}
function handleInstallClick() {
  downloadAndInstall(this, false);
}
function handleUpdateClick() {
  downloadAndInstall(this, true);
}
function resetPendingState() {
  isDownloading = false;
  allowSleepAgain();
  spinnerLoader.reset();
}
function finalizeInstall(value, _value) {
  spinnerLoader.reset();
  modListPopup.isOpen() &&
    "modio" == getActiveTabId() &&
    (clearSearch(), renderModioList());
  resetPendingState();
  handleModDownloadSuccess(value, _value);
}
var isDownloading = false;
async function downloadAndInstall(value, _value) {
  var decoder = legacyDecoder,
    paramValue = {
      BRsAa: "Report bug",
    };
  const __value = $(value),
    soundParam = __value.closest(".line").attr("data-mod-v"),
    event = mods.find(
      (_unusedParam) => _unusedParam.version == soundParam,
    ).modio;
  keepScreenAwake();
  try {
    spinnerLoader.add(__value);
    showDownloadMod(_value);
    isDownloading = true;
    const _unusedParam = await downloadZip(
      event.modfile.download.binary_url,
      (exitParam) => {
        updateDownloadProgress("Downloading ZIP", exitParam / 2);
      },
    );
    if (!isDownloading) return false;
    const __unusedParam = await extractZip(_unusedParam, (exitParam) => {
      updateDownloadProgress("Unzipping", 50 + exitParam / 5);
    });
    if (!isDownloading) return false;
    await verifyAndInstall(__unusedParam, _value, event);
    spinnerLoader.reset();
  } catch (exitParam) {
    var unusedParam = exitParam.explainError || exitParam.message || exitParam;
    showError({
      error: unusedParam,
      buttons: [
        {
          txt: paramValue.BRsAa,
          func: () => {
            openModProfile(event, unusedParam);
          },
        },
        {
          txt: translateText("bt.close"),
          func: messagePopup.close,
        },
      ],
      showError: true,
    });
    popupManager.isOpen() &&
      "download-mod" == popupManager.getName() &&
      popupManager.close();
    resetPendingState();
  }
}
async function handleModFileSelected(value) {
  var decoder = legacyDecoder,
    _value = {
      upRON: function (__value, soundParam, event) {
        return __value(soundParam, event);
      },
      uKgNf: function (__value, soundParam) {
        return __value(soundParam);
      },
      WqqfN: function (__value, soundParam) {
        return __value(soundParam);
      },
    };
  try {
    var paramValue =
      ".apk" === value.name.toLowerCase().slice(value.name.lastIndexOf("."));
    if (paramValue) return false;
    showDownloadMod();
    const __value = await value.arrayBuffer();
    updateDownloadProgress("ZIP convert", 50);
    const soundParam = await extractZip(
      __value,
      (event) => {
        updateDownloadProgress("Unzipping", 50 + event / 5);
      },
      paramValue,
    );
    await verifyAndInstall(soundParam);
  } catch (event) {
    showDownloadError(event);
  }
}
async function fetchAndInstallMod() {
  var value = {
    yjIdb: "user aborted",
  };
  try {
    const _value = await fetchModData();
    showDownloadMod();
    await verifyAndInstall(_value);
  } catch (paramValue) {
    (paramValue instanceof DOMException &&
      paramValue.message.includes(value.yjIdb)) ||
      showDownloadError(paramValue);
  }
}
function showDownloadError(value) {
  var _value = {
    sfZDR: function (paramValue, __value) {
      return paramValue(__value);
    },
    CJAoD: "download-mod",
  };
  showError({
    error: value.explainError || value.message || value,
    buttons: [
      {
        txt: "Read the doc",
        func: selectModTab,
      },
      {
        txt: translateText("bt.close"),
        func: messagePopup.close,
      },
    ],
    showError: true,
  });
  popupManager.isOpen() &&
    _value.CJAoD == popupManager.getName() &&
    popupManager.close();
}
async function verifyAndInstall(value, _value, paramValue) {
  const __value = await verifyMod(value);
  updateDownloadProgress("Verification", 85);
  const soundParam = await readModFiles(__value);
  updateDownloadProgress("Reading files", 90);
  _value && paramValue && (await removeMod(paramValue?.["id"]));
  const event = await writeModFiles(
    soundParam,
    __value["app.json"].file,
    paramValue,
  );
  updateDownloadProgress("Writing files", 100);
  modList = event.modslist;
  await new Promise((unusedParam) => setTimeout(unusedParam, 500));
  finalizeInstall(event.modfile, _value);
}
function fetchModData() {
  return false;
}
async function downloadZip() {
  return false;
}
async function processDownloadData() {
  return false;
}
async function verifyMod() {
  return false;
}
async function readModFiles() {
  return false;
}
async function writeModFiles() {
  return false;
}
const fileExtensions = [
  ".svg",
  ".json",
  ".js",
  ".png",
  ".jpg",
  ".gif",
  ".mp3",
  ".ogg",
  ".mp4",
  ".webm",
  ".apk",
];
async function downloadZip(value, _value) {
  return await processDownloadData(value, _value);
}
async function processDownloadData(value, _value) {
  var paramValue = {
    AXeuS: "ZIP fetch",
    nioSO: "Content-Length",
  };
  const __value = await fetch(value);
  if (!__value.ok) throw new Error(__value?.["status"] || paramValue.AXeuS);
  const soundParam = __value.headers.get(paramValue.nioSO),
    event = soundParam ? parseInt(soundParam, 10) : null,
    unusedParam = __value.body.getReader(),
    _unusedParam = [];
  let __unusedParam = 0;
  for (;;) {
    const { done: _paramValue, value: ___value } = await unusedParam.read();
    if (_paramValue) break;
    _unusedParam.push(___value);
    __unusedParam += ___value.length;
    event &&
      "function" == typeof _value &&
      _value(((__unusedParam / event) * 100).toFixed(2));
  }
  const exitParam = new Uint8Array(__unusedParam);
  let error = 0;
  for (const _paramValue of _unusedParam) {
    exitParam.set(_paramValue, error);
    error += _paramValue.length;
  }
  return exitParam.buffer;
}
async function extractZip(value, _value, paramValue) {
  var decoder = legacyDecoder,
    __value = {};
  let soundParam = 0;
  const event = await JSZip.loadAsync(value, {
      onProgress: (__unusedParam) => {
        var exitParam = __unusedParam.percent.toFixed(2);
        _value(exitParam);
      },
    }),
    unusedParam = Object.values(event.files);
  let _unusedParam = "";
  if (!(isIOs && verCode < 174) && !paramValue) {
    for (const __unusedParam of unusedParam)
      if (!__unusedParam.dir && __unusedParam.name.endsWith(".apk")) {
        updateDownloadProgress("Extracting APK", 70);
        const exitParam = await __unusedParam.async("blob"),
          error = await exitParam.arrayBuffer();
        return await extractZip(error, _value, true);
      }
  }
  for (const _paramValue of unusedParam)
    if (_paramValue.name.endsWith("app.json")) {
      _unusedParam = _paramValue.name.slice(0, -8);
      break;
    }
  for (const ___value of unusedParam) {
    if (___value.dir) continue;
    if (___value.name.startsWith("._") || ___value.name.startsWith("__MACOSX"))
      continue;
    if (
      !fileExtensions.includes(
        ___value.name.toLowerCase().slice(___value.name.lastIndexOf(".")),
      )
    )
      continue;
    const _paramValue = await ___value.async("blob"),
      relPath = ___value.name.replace(_unusedParam, ""),
      ____value = relPath.split("/").pop(),
      _____value = getMimeType(____value);
    _paramValue.size;
    soundParam += new File([_paramValue], ____value, {
      type: _____value,
    }).size;
    if (soundParam > 262144000) throw new Error("files exceed " + 250 + "MB");
    __value[relPath] = {
      name: ____value,
      kind: "file",
      type: _____value,
      path: relPath,
      data: _paramValue,
    };
  }
  return (paramValue && (__value = await normalizeModPaths(__value)), __value);
}
async function normalizeModPaths(value) {
  var decoder = legacyDecoder,
    _value = {
      zeSDr: "sound/",
      zjvmR: "/mipmap",
      dTnva: "popup-album",
      eRFIw: function (____value, _____value, arg) {
        return ____value(_____value, arg);
      },
      hxwKf: "mod-asset/app.js",
      WfOlf: function (____value, _____value, arg) {
        return ____value(_____value, arg);
      },
      rLkmY: "home-screen",
      hflJm: "image/",
      zYzjq: function (____value, _____value) {
        return ____value != _____value;
      },
    },
    paramValue,
    __value,
    soundParam,
    event,
    unusedParam,
    _unusedParam = "",
    __unusedParam = false;
  function exitParam(____value, _____value, filterText) {
    var options = {
      DqHYm: function (callback, _error) {
        return callback(_error);
      },
    };
    {
      for ([paramValue, __value] of Object.entries(value))
        paramValue.includes(____value) &&
          (!filterText || paramValue.includes(filterText)) &&
          ((soundParam = paramValue.replaceAll(____value, _____value)),
          (value[soundParam] = __value),
          (value[soundParam].path = soundParam),
          (value[soundParam].name = __value.name.replaceAll(
            ____value,
            _____value,
          )),
          delete value[paramValue]);
    }
  }
  for ([paramValue, __value] of Object.entries(value))
    [
      "app.js",
      "apps.js",
      "app.json",
      "anime/",
      _value.zeSDr,
      "video/",
      _value.zjvmR,
      "game-bck",
      "game-picto",
      "home-screen",
      "homescreen",
      "polo-sprite",
      "icon.",
      _value.dTnva,
    ].some((____value) => paramValue.includes(____value)) ||
      delete value[paramValue];
  exitParam("/asset-v1/", "/mod-asset/");
  for ([paramValue, __value] of Object.entries(value))
    paramValue.includes("/asset-v") && delete value[paramValue];
  for ([paramValue, __value] of Object.entries(value))
    if (paramValue.endsWith("js/apps.js")) {
      var error = paramValue.replace("js/apps.js", _value.hxwKf);
      value[error] = __value;
      value[error].path = error;
      value[error].name = "app.js";
      delete value[paramValue];
      break;
    }
  for ([paramValue, __value] of Object.entries(value))
    if (paramValue.endsWith("/app.js")) {
      var _paramValue = await loadAppConfig(__value),
        ___value = paramValue.replace("app.js", "app.json"),
        __paramValue = __value.name.replace("app.js", "app.json");
      value[___value] = __value;
      value[___value].name = __paramValue;
      value[___value].path = ___value;
      value[___value].type = getMimeType("json");
      value[___value].data = new Blob([JSON.stringify(_paramValue)], {
        type: "application/json",
      });
      delete value[paramValue];
      __unusedParam = true;
      break;
    }
  if (!__unusedParam) return [];
  for ([paramValue, __value] of Object.entries(value))
    [".png", ".jpg", ".gif", ".mp4", ".webm"].some((____value) =>
      paramValue.includes(____value),
    ) &&
      ((unusedParam = paramValue
        .toLowerCase()
        .slice(paramValue.lastIndexOf("."))),
      !paramValue.includes("@2x.") &&
        !paramValue.includes("-hd.") &&
        !paramValue.includes("-ld.") &&
        ((soundParam = paramValue.replace(
          "" + unusedParam,
          "-ld" + unusedParam,
        )),
        (value[soundParam] = __value),
        (value[soundParam].path = soundParam),
        (value[soundParam].name = __value.name.replace(
          "" + unusedParam,
          "-ld" + unusedParam,
        )),
        delete value[paramValue]));
  exitParam(" ", "_");
  exitParam("@2x.", "-hd.");
  exitParam("-hd.", ".");
  exitParam("homescreen", _value.rLkmY);
  exitParam("-sprite", "", "anime/");
  exitParam("img/", _value.hflJm);
  exitParam("splash/", _value.hflJm);
  exitParam("video/", "bonus/");
  for ([paramValue, __value] of Object.entries(value)) {
    unusedParam = paramValue.toLowerCase().slice(paramValue.lastIndexOf("."));
    var isIcon = false;
    if (
      paramValue.includes("/icon-ld") ||
      paramValue.includes("/ic_launcher-ld")
    ) {
      isIcon = true;
      soundParam = "image/icon" + unusedParam;
      event = "icon" + unusedParam;
    } else {
      if (paramValue.includes("image/polo-sprite")) {
        isIcon = true;
        soundParam = paramValue.includes("-ld.")
          ? "anime/0_polo-ld.png"
          : "anime/0_polo.png";
        event = paramValue.includes("-ld.") ? "0_polo-ld.png" : "0_polo.png";
      } else
        paramValue.includes("popup-album") &&
          ((isIcon = true),
          (soundParam = "image/crew" + unusedParam),
          (event = "crew" + unusedParam));
    }
    isIcon &&
      ((value[soundParam] = __value),
      (value[soundParam].path = soundParam),
      (value[soundParam].name = event),
      delete value[paramValue]);
  }
  for ([paramValue, __value] of Object.entries(value))
    if (!paramValue.startsWith("anime/") && paramValue.includes("anime/")) {
      _unusedParam = paramValue.split("anime/")[0];
      break;
    }
  if (_value.zYzjq("", _unusedParam)) {
    for ([paramValue, __value] of Object.entries(value))
      if (!paramValue.startsWith("sound/") && paramValue.includes("sound/")) {
        _unusedParam = paramValue.split("sound/")[0];
        break;
      }
  }
  return (exitParam(_unusedParam, ""), (value.fromapk = true), value);
}
async function verifyMod(value) {
  var stateRef = legacyDecoder,
    _value = {
      HQbfC: "object",
      BHyUv: function (__unusedParam, _exitParam) {
        return __unusedParam(_exitParam);
      },
      ecrLD: "app.json",
      fjdlu: function (__unusedParam, _exitParam, error) {
        return __unusedParam(_exitParam, error);
      },
      tlaET: function (__unusedParam, _exitParam) {
        return __unusedParam(_exitParam);
      },
      gNchS: "custom error",
      obhRK: "WKAAs",
      VcGTK: "date",
      imUfZ: "ogg",
      qCJBS: ".mp4",
      bqIuu: "webm",
      LkMTS: "anime/",
      hBWZT: "audio files missing",
      RHCCu: "image/icon.jpg",
      ylaGe: "image/game-bck.gif",
      dpaKj: "image/game-front-top.png",
      SBEiQ: "animation",
    },
    paramValue = value,
    __value = [];
  function soundParam(__unusedParam) {
    var _stateRef = stateRef;
    if (!paramValue[__unusedParam])
      return (
        __value.push("file <b>" + __unusedParam + "</b> is missing"),
        false
      );
    if (!paramValue[__unusedParam].type)
      return (
        __value.push("file <b>" + __unusedParam + "</b> type missing"),
        false
      );
    if (
      !(function (_exitParam) {
        var context = _stateRef,
          error = _exitParam.toLowerCase().slice(_exitParam.lastIndexOf(".")),
          _paramValue = getMimeType(error);
        if (_value.HQbfC == typeof paramValue[_exitParam].type) {
          if (paramValue[_exitParam].type.type !== _paramValue) return false;
        } else {
          if ("string" != typeof paramValue[_exitParam].type)
            return (
              __value.push("file type <b>" + _exitParam + "</b> bug"),
              false
            );
          if (paramValue[_exitParam].type !== _paramValue) return false;
        }
        return true;
      })(__unusedParam)
    )
      return (
        __value.push("file <b>" + __unusedParam + "</b> must be " + _type),
        false
      );
    paramValue[__unusedParam].keep = true;
  }
  try {
    if (_value.obhRK === "OTkIc") {
      var exitParam = ak.ipc.readUserFile({
        path: exitParam.path,
        file: av.file,
      });
      exitParam.data
        ? aw({
            data: ax.parse(exitParam.data),
          })
        : exitParam.notfound
          ? ay({
              notfound: 1,
            })
          : az(new aA("IPC read"));
    } else {
      if (!paramValue["app.json"]) throw new Error("app.json file is missing");
      var event = await new Promise((_exitParam, error) => {
        var stateRef = stateRef;
        const _paramValue = new FileReader();
        _paramValue.onload = () => _exitParam(_paramValue.result);
        _paramValue.onerror = () => error(new Error("reading app.json bug"));
        _paramValue.readAsText(paramValue[_value.ecrLD].data);
      });
      ("string" == typeof event || event instanceof String) &&
        (event = DOMPurify.sanitize(event, {
          ALLOWED_TAGS: [],
          ALLOWED_ATTR: [],
        }));
      try {
        appJson = JSON.parse(event);
        appJson.format = [];
        const _exitParam = [
          "name",
          _value.VcGTK,
          "looptime",
          "totalframe",
          "bonusloopA",
          "bonusendloopA",
          "animearray",
          "credit",
        ].filter((error) => !(error in appJson));
        _exitParam.length > 0 &&
          _exitParam.forEach((error) => {
            var stateRef = stateRef;
            __value.push("missing key <b>" + error + "</b> in app.json");
          });
      } catch (error) {
        throw new Error("invalid app.json");
      }
      if (__value.length)
        throw (() => {
          var stateRef = stateRef;
          const _paramValue = new Error("custom error");
          return (
            (_paramValue.modFilesError = true),
            (_paramValue.explainError = __value
              .map((___value) => ___value + "[%]")
              .join("")),
            _paramValue
          );
        })();
      for (let [_paramValue, ___value] of Object.entries(value)) {
        _paramValue.includes("sound/") &&
          _paramValue.includes(".mp3") &&
          appJson.format.push("mp3");
        _paramValue.includes("sound/") &&
          _paramValue.includes(".ogg") &&
          appJson.format.push(_value.imUfZ);
        _paramValue.includes("bonus/") &&
          _paramValue.includes(_value.qCJBS) &&
          appJson.format.push("mp4");
        _paramValue.includes("bonus/") &&
          _paramValue.includes(".webm") &&
          appJson.format.push(_value.bqIuu);
        _paramValue.includes("bonus/") &&
          _paramValue.includes("-ld.") &&
          appJson.format.push("ld");
        _paramValue.includes("bonus/") &&
          (_paramValue.includes(".mp4") || _paramValue.includes(".webm")) &&
          !_paramValue.includes("-ld.") &&
          appJson.format.push("hd");
        _paramValue.includes("anime/") &&
          _paramValue.includes("-ld.png") &&
          appJson.format.push("ld");
        _paramValue.includes(_value.LkMTS) &&
          _paramValue.includes(".png") &&
          !_paramValue.includes("-ld.png") &&
          appJson.format.push("hd");
      }
      appJson.format = [...new Set(appJson.format)];
      if (
        !appJson.format.includes("mp3") &&
        !appJson.format.includes(_value.imUfZ)
      )
        throw new Error(_value.hBWZT);
      if (
        !appJson.format.includes("mp3") &&
        appJson.format.includes("ogg") &&
        !canPlayOgg
      )
        throw new Error("OGG not supported");
      if (
        !appJson.format.includes("ogg") &&
        appJson.format.includes("mp3") &&
        !canPlayMp3
      )
        throw new Error("MP3 not supported");
      if (!appJson.format.includes("ld") && !appJson.format.includes("hd"))
        throw new Error("image files missing");
      if (
        appJson.bonusarray &&
        appJson.bonusarray.length &&
        !appJson.format.includes("mp4") &&
        !appJson.format.includes("webm")
      )
        throw new Error("video files missing");
      soundParam("app.json");
      appJson.animearray &&
        appJson.animearray.forEach((anime) => {
          var stateRef = stateRef;
          if (anime.name) {
            {
              const ___value = "anime/" + anime.name + ".json",
                ____value = "anime/" + anime.name + ".png",
                ldImgPath = "anime/" + anime.name + "-ld.png",
                options = "sound/mp3/" + anime.name + "_a.mp3",
                soundBPath = "sound/mp3/" + anime.name + "_b.mp3",
                error = "sound/ogg/" + anime.name + "_a.ogg",
                __unusedParam = "sound/ogg/" + anime.name + "_b.ogg";
              soundParam(___value);
              appJson.format.includes("hd") && soundParam(____value);
              appJson.format.includes("ld") && soundParam(ldImgPath);
              appJson.format.includes("mp3") && soundParam(options);
              appJson.format.includes("ogg") && soundParam(error);
              !anime.uniqsnd &&
                appJson.format.includes("mp3") &&
                soundParam(soundBPath);
              !anime.uniqsnd &&
                appJson.format.includes("ogg") &&
                soundParam(__unusedParam);
            }
          }
        });
      appJson.bonusarray &&
        appJson.bonusarray.forEach((bonus) => {
          var stateRef = stateRef;
          if (bonus.name) {
            const ______value = "bonus/" + bonus.name + ".mp4",
              _______value = "bonus/" + bonus.name + "-ld.mp4",
              webmPath = "bonus/" + bonus.name + ".webm",
              options = "bonus/" + bonus.name + "-ld.webm",
              svgPath = "bonus/" + bonus.name + ".svg",
              error = "sound/mp3/" + bonus.sound + ".mp3",
              __unusedParam = "sound/mp3/" + bonus.predrop + ".mp3",
              oggSoundPath = "sound/ogg/" + bonus.sound + ".ogg",
              oggPredropPath = "sound/ogg/" + bonus.predrop + ".ogg";
            bonus.svg || soundParam(svgPath);
            appJson.format.includes("mp4") &&
              appJson.format.includes("hd") &&
              soundParam(______value);
            appJson.format.includes("mp4") &&
              appJson.format.includes("ld") &&
              soundParam(_______value);
            appJson.format.includes("webm") &&
              appJson.format.includes("hd") &&
              soundParam(webmPath);
            appJson.format.includes("webm") &&
              appJson.format.includes("ld") &&
              soundParam(options);
            if (appJson.format.includes("mp3")) {
              {
                soundParam(error);
                bonus.predrop && soundParam(__unusedParam);
              }
            }
            if (appJson.format.includes("ogg")) {
              {
                soundParam(oggSoundPath);
                bonus.predrop && soundParam(oggPredropPath);
              }
            }
          }
        });
      appJson.format.includes("hd") && soundParam("anime/0_polo.png");
      appJson.format.includes("ld") && soundParam("anime/0_polo-ld.png");
      paramValue.fromapk
        ? (paramValue["image/crew.jpg"]
            ? soundParam("image/crew.jpg")
            : paramValue["image/crew.png"] && soundParam("image/crew.png"),
          paramValue["image/icon.jpg"]
            ? soundParam(_value.RHCCu)
            : paramValue["image/icon.png"] && soundParam("image/icon.png"))
        : (soundParam("image/crew.jpg"), soundParam("image/icon.jpg"));
      paramValue["image/game-bck.gif"]
        ? soundParam(_value.ylaGe)
        : soundParam("image/game-bck.jpg");
      paramValue[_value.dpaKj] && soundParam(_value.dpaKj);
      paramValue["image/game-front-bot.png"] &&
        soundParam("image/game-front-bot.png");
      soundParam("image/home-screen.jpg");
      soundParam("image/game-picto.png");
      (!appJson.colors || appJson.colors.length < 6) &&
        (appJson.colors = versionsData.v1.colors);
      if (appJson.credit) {
        var unusedParam = [];
        for (var _unusedParam in appJson.credit)
          ["process", "music", "design", _value.SBEiQ].includes(_unusedParam) &&
            unusedParam.push(...appJson.credit[_unusedParam]);
        appJson.modders = unusedParam;
      }
      !canPlayBigMp4 &&
        appJson.format.includes("mp4") &&
        (appJson.format.includes("webm")
          ? (appJson.format = appJson.format.filter(
              (format) => "mp4" !== format,
            ))
          : appJson.format.includes("ld")
            ? (appJson.format = appJson.format.filter(
                (format) => "hd" !== format,
              ))
            : __value.push("missing webm format or low definition mp4"));
      if (__value.length)
        throw (() => {
          var stateRef = stateRef;
          const error = new Error(_value.gNchS);
          return (
            (error.modFilesError = true),
            (error.explainError = __value
              .map((___value) => ___value + "[%]")
              .join("")),
            error
          );
        })();
      return (
        (paramValue["app.json"].file = appJson),
        (paramValue["app.json"].data = new Blob([JSON.stringify(appJson)], {
          type: "application/json",
        })),
        paramValue
      );
    }
  } catch (err) {
    throw err;
  }
}
async function readModFiles(value) {
  var decoder = legacyDecoder,
    _value = {
      daSiG: function (soundParam, event) {
        return soundParam !== event;
      },
    };
  const paramValue = {},
    __value = [];
  for (const soundParam in value) {
    const event = value[soundParam];
    if (true === event.keep) {
      const unusedParam = event.data,
        _unusedParam = new Promise((__unusedParam, exitParam) => {
          var _decoder = decoder;
          const error = new FileReader();
          error.onload = (_paramValue) => {
            var stateRef = _decoder,
              ___value = {
                jhUoH: "found bounce",
              };
            _value.daSiG("jmwMN", "jXoZD")
              ? ((paramValue[soundParam] = {
                  dataURL: _paramValue.target.result,
                }),
                __unusedParam())
              : (paramValue.addClass(___value.jhUoH), __value());
          };
          error.onerror = (_paramValue) => {
            exitParam(new Error('Unable to load "' + soundParam + '"'));
          };
          error.readAsDataURL(unusedParam);
        });
      __value.push(_unusedParam);
    }
  }
  try {
    return (await Promise.all(__value), paramValue);
  } catch (unusedParam) {
    throw unusedParam;
  }
}
async function writeModFiles(value, _value, paramValue) {
  var __value = {
    GiFtD: "image/icon.png",
    WNvZF: function (___value, __paramValue) {
      return ___value(__paramValue);
    },
    lpHOY: "incredimods",
    mtTCG: "write files",
  };
  const soundParam = jsonByteLength(JSON.stringify(value));
  _value.size = soundParam;
  let event =
    "data:application/json;base64," + encodeBase64(JSON.stringify(_value));
  value["app.json"].dataURL = event;
  var unusedParam = [],
    _unusedParam = false,
    __unusedParam = {
      version: paramValue?.["id"] || randomId(),
      name: _value.name,
      crew: _value.credit.crewname,
      modders: _value.modders,
      date: _value.date,
      icon:
        value["image/icon.jpg"]?.["dataURL"] ||
        value[__value.GiFtD]?.["dataURL"] ||
        "",
      format: _value.format,
      size: soundParam,
      modio: paramValue || false,
    };
  if (!window.cordova && !window.electron)
    throw new Error("writing not supported");
  try {
    var exitParam = await readFile({
      path: "incredimods",
      file: "localmods.json",
    });
    if (
      !exitParam.hasOwnProperty("data") &&
      !exitParam.hasOwnProperty("notfound")
    )
      throw new Error("read localmods");
    (unusedParam = exitParam.data ? exitParam.data : unusedParam).unshift(
      __unusedParam,
    );
    var error = await writeFile({
        path: "incredimods",
        file: "localmods.json",
        data: unusedParam,
      }),
      _paramValue = await writeFile({
        path: __value.lpHOY,
        file: __unusedParam.version + ".json",
        data: value,
      });
    if (!error.ok || !_paramValue.ok) throw new Error("write mod.json file");
    _unusedParam = true;
  } catch (___value) {
    throw ___value;
  }
  if (_unusedParam)
    return {
      modfile: __unusedParam,
      modslist: unusedParam,
    };
  throw new Error(__value.mtTCG);
}
async function fetchModData() {
  var decoder = legacyDecoder,
    value = {
      iuSGr: "data",
      MxwAD: function (__value, soundParam) {
        return __value(soundParam);
      },
      AJvih: "file",
      sZpCB: "feature not supported",
    };
  if (!window.showDirectoryPicker || !window.electron)
    throw new Error(value.sZpCB);
  var _value = {};
  let paramValue = 0;
  try {
    const __value = await window.showDirectoryPicker({
      desktop: "desktop",
    });
    return (
      await (async function soundParam(event, unusedParam = "") {
        var stateRef = decoder;
        for await (const _unusedParam of event.values()) {
          {
            const __unusedParam = unusedParam
              ? unusedParam + "/" + _unusedParam.name
              : _unusedParam.name;
            if (
              value.AJvih === _unusedParam.kind &&
              fileExtensions.includes(
                _unusedParam.name
                  .toLowerCase()
                  .slice(_unusedParam.name.lastIndexOf(".")),
              )
            ) {
              const exitParam = await _unusedParam.getFile();
              paramValue += exitParam.size;
              if (paramValue > 262144000)
                throw new Error("files exceed " + 250 + "MB");
              _value[__unusedParam] = {
                name: _unusedParam.name,
                kind: _unusedParam.kind,
                type: exitParam.type,
                path: __unusedParam,
                data: exitParam,
              };
            } else
              "directory" === _unusedParam.kind &&
                (await soundParam(_unusedParam, __unusedParam));
          }
        }
      })(__value),
      _value
    );
  } catch (event) {
    throw event;
  }
}
async function loadAppConfig(value) {
  var _value = {
    FPveK: "con",
    dpuzR: "tmpvar.v",
    jqpQg: "app.js not defined",
  };
  if (!(value.data instanceof Blob)) throw new Error("app.js not blob");
  let paramValue = extractCodeBlock(await value.data.text());
  paramValue = paramValue.replace(/\/\*[\s\S]*?\*\//g, "");
  paramValue = paramValue.replace(/\/\/.*$/gm, "");
  paramValue = paramValue.replace(
    new RegExp(
      "(?:" +
        [_value.FPveK, "sole"].join("") +
        "\\s*\\([^;]*?\\);?|" +
        ["con", "sole"].join("") +
        "\\s*\\.[a-zA-Z]+\\s*\\([^;]*?\\);?|" +
        ["al", "ert"].join("") +
        "\\s*\\([^;]*?\\);?|" +
        ["debug", "ger"].join("") +
        "\\s*;?)",
      "g",
    ),
    "",
  );
  paramValue = paramValue.replaceAll("var app", "tmpvar");
  paramValue = paramValue.replaceAll("versions.v", _value.dpuzR);
  const __value = Function(
    "let tmpvar = {};" + paramValue + ";return tmpvar;",
  )();
  if (!__value || "object" != typeof __value) throw new Error(_value.jqpQg);
  let soundParam = JSON.parse(JSON.stringify(__value));
  return (
    (soundParam = soundParam.v1 || soundParam),
    (soundParam.credit = {
      crewname: "Unknown",
      process: ["Unknown"],
    }),
    (soundParam.colors = [
      soundParam?.["col0"] || versionsData.v1.colors[0],
      soundParam?.["col1"] || versionsData.v1.colors[1],
      soundParam?.["col2"] || versionsData.v1.colors[2],
      soundParam?.["col3"] || versionsData.v1.colors[3],
      soundParam?.["col4"] || versionsData.v1.colors[4],
      soundParam?.["colBck"] || versionsData.v1.colors[5],
    ]),
    soundParam.animearray &&
      soundParam.animearray.forEach((event) => {
        var stateRef = stateRef;
        event.name = event.name.replaceAll(" ", "_");
      }),
    soundParam.bonusarray &&
      soundParam.bonusarray.forEach((event, unusedParam) => {
        var stateRef = stateRef;
        event.title = event.name;
        event.name = event.src
          .replaceAll(" ", "_")
          .replace(".mp4", "")
          .replace(".webm", "");
        event.code =
          "string" == typeof event.code
            ? event.code.split(",").map(Number)
            : event.code;
        event.loop = event.loop || 1;
        event.svg = versionsData.v1.bonusarray[unusedParam].svg;
        event.aspire && (event.predrop = event.aspire);
      }),
    soundParam
  );
}
function extractCodeBlock(value) {
  var _value = {
    nAFFC: function (__value, soundParam) {
      return __value === soundParam;
    },
  };
  const paramValue = [
    {
      label: "app",
      regex: /var\s+app\s*=\s*(new\s+)?function\s*\(\)\s*{/g,
    },
    {
      label: "version",
      regex: /versions\.v[^\s=]*\s*=\s*{/g,
    },
  ];
  for (const { label: __value, regex: soundParam } of paramValue) {
    const event = soundParam.exec(value);
    if (event) {
      let unusedParam = soundParam.lastIndex,
        _unusedParam = 1,
        __unusedParam = false,
        exitParam = "",
        error = false;
      for (; unusedParam < value.length;) {
        const _paramValue = value[unusedParam];
        if (__unusedParam) {
          error || _paramValue !== exitParam || (__unusedParam = false);
          error = !error && "\\" === _paramValue;
        } else {
          if ('"' === _paramValue || "'" === _paramValue) {
            __unusedParam = true;
            exitParam = _paramValue;
          } else {
            if ("{" === _paramValue) _unusedParam++;
            else {
              if ("}" === _paramValue) {
                _unusedParam--;
                if (_value.nAFFC(0, _unusedParam))
                  return value.slice(event.index, unusedParam + 1);
              }
            }
          }
        }
        unusedParam++;
      }
    }
  }
  return "";
}
function enterRandomMode() {
  isRandomMode = true;
  bodyEl.addClass("mode-random");
  showLock();
  closeToolMenu();
  hideEl(bonusBoxEl);
  hideEl(pictoBoxEl, true);
  hideEl(loaderBoxEl, true);
  toolsBtnEl.off().on(events.down, function (value) {
    value.preventDefault();
    runOnce(stopRandom);
  });
  toolsBtnEl.bounce();
  toolsBtnEl.$svg.attr("xlink:href", "#ic-random");
  globalBckEl.addClass("fadeIn");
  pointerLockEl.addClass("pointerlock");
  TweenMax.delayedCall(0.4, finishRandomIntro);
}
function showRandomWatchInfo() {
  watchInfoEl.$title.html(translateText("txt.randomTitle"));
  watchInfoEl.$name.html(translateText("txt.randomText"));
  watchInfoEl.addClass("fadeIn");
}
function finishRandomIntro() {
  var value = {
    tOyNP: function (_value) {
      return _value();
    },
    mZICB: "game",
  };
  showRandomWatchInfo();
  loopAudio.start(isPlaying);
  hideLock();
  emitEvent(value.mZICB, "random");
}
function stopRandom() {
  var value = {
    oYIlm: function (_value) {
      return _value();
    },
  };
  isRandomMode = false;
  bodyEl.removeClass("mode-random");
  loopAudio.stop();
  toolsBtnEl.off();
  toolsBtnEl.bounce();
  bindToolBtn();
  globalBckEl.removeClass("fadeIn");
  toolsBtnEl.$svg.attr("xlink:href", "#ic-burger");
  watchInfoEl.removeClass("fadeIn");
  TweenMax.delayedCall(0.4, showGameElements);
}
function showGameElements() {
  var value = {
    gteDi: function (_value, paramValue, __value) {
      return _value(paramValue, __value);
    },
  };
  showEl(bonusBoxEl, true);
  !isVideoPlaying && (showEl(pictoBoxEl, true), showEl(loaderBoxEl, true));
  pointerLockEl.removeClass("pointerlock");
}
var autoMixController = function (value) {
  var legacyDecoderRef = legacyDecoder,
    _value = {
      KHjFy: function (__value, soundParam) {
        return __value(soundParam);
      },
      YAeyv: "#page-splash #sp-experience",
      JvBDF: function (__value, soundParam) {
        return __value(soundParam);
      },
      NxZUx: function (__value, soundParam) {
        return __value - soundParam;
      },
      uYAmc: function (__value, soundParam) {
        return __value != soundParam;
      },
    },
    paramValue = this;
  this.start = function () {
    var stateRef = legacyDecoderRef;
    paramValue.loop();
    paramValue.checkIfPoloMuted();
  };
  this.stop = function () {};
  this.checkIfPoloMuted = function () {
    var stateRef = legacyDecoderRef;
    for (
      var __value = busyItems(), soundParam = 0, event = __value.length;
      soundParam < event;
      soundParam++
    ) {
      var unusedParam = __value[soundParam];
      unusedParam.getMute() && unusedParam.unmute();
    }
  };
  this.loop = function () {
    var stateRef = legacyDecoderRef,
      __value,
      soundParam = idleItems(),
      event = busyItems(),
      unusedParam = unusedItems(),
      _unusedParam = soundParam.length,
      __unusedParam = event.length,
      exitParam = 0,
      error = randomInt(6),
      _paramValue = randomInt(5),
      ___value = randomInt(2),
      __paramValue = randomInt(5) < 4 ? 2 : 1,
      isLastLoop = false,
      ____value = 0,
      _____value = "ajouter";
    _____value = ___value > error ? "rien" : _____value;
    _____value =
      _paramValue > error || 0 === _unusedParam ? "enlever" : _____value;
    _____value = !isPlaying || __unusedParam <= 1 ? "ajouter" : _____value;
    __paramValue = !isPlaying || __unusedParam <= 1 ? 1 : __paramValue;
    _____value = value ? "ajouter" : _____value;
    _____value = value && 0 === _unusedParam ? "rien" : _____value;
    if (isVideoPlaying || _isVideoPlaying) {
      _____value = "bonus";
      loopCount == currentTrack.nbLoop &&
        ((isLastLoop = true), (_____value = "enlever"));
    } else
      for (exitParam = 0; exitParam < total; exitParam++) {
        var trackItem = trackList[exitParam];
        if (trackItem.found) {
          _____value = "bonus";
          trackItem.launchVideo();
          break;
        }
      }
    if ("ajouter" == _____value) {
      ____value = Math.round((randomInt(_unusedParam - 1) + 1) / __paramValue);
      var options = [];
      for (exitParam = 0; exitParam < ____value; exitParam++) {
        __value = drawRandom(soundParam);
        options.push(__value.id);
      }
      options.sort();
      for (exitParam = 0; exitParam < ____value; exitParam++) {
        absorbPicto(
          (__value = sliderControls[options[exitParam]]),
          drawRandom(unusedParam),
          0.03 * exitParam,
        );
        refreshActiveList();
      }
    } else {
      if ("enlever" == _____value) {
        ____value = Math.round(
          (randomInt(_value.NxZUx(__unusedParam, 2)) + 1) / __paramValue,
        );
        ____value =
          isLastLoop && __unusedParam - ____value > 4
            ? __unusedParam - 4
            : ____value;
        for (exitParam = 0; exitParam < ____value; exitParam++)
          ((__value = drawRandom(event)).getLoop() > 2 || isLastLoop) &&
            stopPicto(__value, 0);
      }
    }
    if (_value.uYAmc("bonus", _____value)) {
      {
        __unusedParam = (event = busyItems()).length;
        var stoppedCount = 0;
        for (exitParam = 0; exitParam < __unusedParam; exitParam++) {
          var _error = event[exitParam];
          _error.getLoop() > 7 &&
            ++stoppedCount < __unusedParam &&
            stopPicto(_error, 0);
        }
      }
    }
  };
};
function startRecording() {
  var legacyDecoderRef = legacyDecoder,
    value = {
      iuyPo: "xlink:href",
    };
  if (isVideoPlaying) showBonusPlayingPopup();
  else {
    showLock();
    showDragDropText = true;
    bodyEl.addClass("mode-record");
    awaitingDrop = false;
    soundEngine.init();
    progressBar.maxLoop = appConfig.recmaxloop;
    progressBar.open("record");
    closeToolMenu();
    toolsBtnEl.off().on(events.down, function (_value) {
      var registryRef = legacyDecoderRef;
      _value.preventDefault();
      runOnce(stopRecording);
    });
    toolsBtnEl.bounce();
    toolsBtnEl.$svg.attr(value.iuyPo, "#ic-record");
    playOrPromptDrop();
  }
}
function playOrPromptDrop() {
  if (isPlaying) playMix();
  else {
    awaitingDrop = true;
    showDragDrop();
  }
  hideLock();
}
function playMix() {
  var legacyDecoderRef = legacyDecoder,
    value = {
      TFFhM: function (_value) {
        return _value();
      },
    };
  awaitingDrop = false;
  progressBar.start();
  progressBar.onLoopsFinished = () => {
    stopRecording();
  };
  progressBar.onLooping = () => {
    var stateRef = legacyDecoderRef;
    soundEngine.loop();
  };
  soundEngine.start();
  emitEvent("mix", "start_recording");
}
function stopRecording(value) {
  var _value = {
    zCSSf: function (paramValue) {
      return paramValue();
    },
  };
  popupManager &&
    popupManager.isOpen() &&
    "too-short" == popupManager.getName() &&
    ((value = true), popupManager.close());
  if (!value && progressBar.cntLoop < progressBar.minLoop && !awaitingDrop) {
    TweenMax.delayedCall(0.25, showTooShortPopup, [isPlaying]);
    if (isPlaying) return false;
  }
  showDragDropText = false;
  awaitingDrop = false;
  bodyEl.removeClass("mode-record");
  progressBar.stop();
  progressBar.close();
  soundEngine.stop();
  toolsBtnEl.$svg.attr("xlink:href", "#ic-burger");
  toolsBtnEl.off();
  toolsBtnEl.bounce();
  bindToolBtn();
  !value &&
    progressBar.cntLoop >= progressBar.minLoop &&
    !awaitingDrop &&
    (showLock(), forceDropTouches(), resetPlayback(), showRecordComplete());
}
var markLoopTimer,
  mixXmlBuilder = function () {
    var _legacyDecoder = legacyDecoder,
      value = {
        gHXcJ: function (__unusedParam, exitParam) {
          return __unusedParam + exitParam;
        },
        FigRI: "\t\t\t<bonus id='",
        NsVwE: function (__unusedParam, exitParam) {
          return __unusedParam - exitParam;
        },
        mWtdB: function (__unusedParam, exitParam) {
          return __unusedParam + exitParam;
        },
        ZxfLw: "\t\t</action>\n",
        dhSAs: function (__unusedParam, exitParam, error) {
          return __unusedParam(exitParam, error);
        },
        IMBLR: "\t\t\t<user type='",
      },
      _value,
      paramValue,
      __value,
      soundParam,
      event,
      unusedParam = this,
      _unusedParam = roundToDecimals(loopTime / 1000, 2);
    this.init = function () {
      _value = "";
      paramValue = "";
      __value = false;
      soundParam = 0;
      event = {};
    };
    this.setData = function (__unusedParam) {
      event = __unusedParam;
    };
    this.getData = function () {
      return event;
    };
    this.getXML = function () {
      return _value;
    };
    this.start = function () {
      var stateRef = _legacyDecoder;
      unusedParam.init();
      __value = true;
      unusedParam.xmlOpen();
    };
    this.loop = function () {
      var stateRef = _legacyDecoder;
      unusedParam.xmlCloseAction();
      unusedParam.xmlCloseLoop();
      soundParam++;
      unusedParam.xmlOpenLoop();
      unusedParam.xmlOpenAction();
    };
    this.stop = function () {
      var stateRef = _legacyDecoder;
      {
        __value = false;
        unusedParam.xmlClose();
      }
    };
    this.xmlOpen = function () {
      var stateRef = _legacyDecoder;
      _value =
        "<mix version='" +
        environment.version +
        "' control='true' looptime='" +
        appConfig.looptime +
        "'>\n";
      unusedParam.xmlOpenLoop();
      unusedParam.xmlOpenAction();
    };
    this.xmlClose = function () {
      var stateRef = _legacyDecoder;
      unusedParam.xmlCloseAction();
      unusedParam.xmlCloseLoop();
      _value += "</mix>\n";
    };
    this.xmlOpenLoop = function () {
      var stateRef = _legacyDecoder;
      paramValue =
        "\t<loop boucleA='" + !isBonusLoop + "' count='" + soundParam + "'>\n";
      paramValue += "\t\t<stage>\n";
      if (isVideoPlaying)
        paramValue +=
          value.gHXcJ("\t\t\t<bonus id='", trackIndex - 1) +
          "' playing='true' cntBoucle='" +
          loopCount +
          "' />\n";
      else {
        _isVideoPlaying &&
          soundParam > 0 &&
          (paramValue +=
            value.gHXcJ(value.FigRI, value.NsVwE(trackIndex, 1)) +
            "' waiting='true'/>\n");
        for (
          var __unusedParam = 0;
          __unusedParam < blocCount;
          __unusedParam++
        ) {
          var exitParam = sliderControls[__unusedParam];
          if (exitParam.getBusy()) {
            var error = "";
            error =
              exitParam.getPlaying() ||
              0 !== exitParam.getMoment() ||
              0 !== exitParam.getLoop()
                ? value.mWtdB("\t\t\t<polo id='", exitParam.id) +
                  "' picto='" +
                  exitParam.getPicto().id +
                  "' mute='" +
                  exitParam.getMute() +
                  "' playing='" +
                  exitParam.getPlaying() +
                  "'/>\n"
                : value.mWtdB(
                    "\t\t\t<polo id='" +
                      exitParam.id +
                      "' picto='" +
                      exitParam.getPicto().id +
                      "' mute='" +
                      exitParam.getMute(),
                    "' playing='true'/>\n",
                  );
            paramValue += error;
          }
        }
      }
      paramValue += "\t\t</stage>\n";
    };
    this.xmlCloseLoop = function () {
      var stateRef = _legacyDecoder;
      _value += paramValue += "\t</loop>\n";
    };
    this.xmlOpenAction = function () {
      var stateRef = _legacyDecoder;
      paramValue += "\t\t<action>\n";
      0 === soundParam &&
        _isVideoPlaying &&
        soundEngine.xmlAction("bonus", trackList[trackIndex - 1], true);
    };
    this.xmlCloseAction = function () {
      var stateRef = _legacyDecoder;
      paramValue += value.ZxfLw;
    };
    this.xmlAction = function (__unusedParam, exitParam, error) {
      var stateRef = _legacyDecoder;
      if (__value) {
        error = undefined !== error && error;
        var _paramValue = roundToDecimals(loopElapsedMs(true) / 1000, 2),
          ___value = "";
        if ("bonus" == __unusedParam)
          ___value += error
            ? value.IMBLR +
              __unusedParam +
              "' bonus='" +
              exitParam.getId() +
              "' when='0.1'/>\n"
            : "\t\t\t<user type='" +
              __unusedParam +
              "' bonus='" +
              exitParam.getId() +
              "' when='" +
              _paramValue +
              "'/>\n";
        else {
          _paramValue =
            _paramValue > _unusedParam - 0.5 ? _unusedParam : _paramValue;
          ___value +=
            "\t\t\t<user type='" +
            __unusedParam +
            "' polo='" +
            exitParam.id +
            "' picto='" +
            exitParam.getPicto().id +
            "' when='" +
            _paramValue +
            "'/>\n";
        }
        paramValue += ___value;
      }
    };
  };
function enterReplay() {
  var value = {
    eEtpP: function (_value) {
      return _value();
    },
    nVMaA: function (_value, paramValue, __value) {
      return _value(paramValue, __value);
    },
    xmEKr: "#ic-close",
    qrtHZ: "txt.replayText",
  };
  isReplay = true;
  bodyEl.addClass("mode-replay");
  showLock();
  closeToolMenu();
  toolsBtnEl.off().on(events.down, function (_value) {
    _value.preventDefault();
    runOnce(stopMix);
  });
  toolsBtnEl.bounce();
  hideEl(bonusBoxEl, !isWatchMode);
  hideEl(pictoBoxEl, !isWatchMode);
  hideEl(loaderBoxEl, !isWatchMode);
  toolsBtnEl.$svg.attr("xlink:href", value.xmEKr);
  saveBtnEl.off().on(events.down, function (_value) {
    _value.preventDefault();
    runOnce(function () {
      spinnerLoader.add(saveBtnEl);
      stopMix(true);
    });
  });
  hasVersionParam && saveBtnEl.hide();
  pointerLockEl.addClass("pointerlock");
  isWatchMode
    ? (bodyEl.addClass("mode-watch"),
      mixListPanel.hide(),
      watchInfoEl.addClass("fadeIn"))
    : "RvoEn" === "DyvKc"
      ? ((ah = false),
        !aj &&
          (ax ? this.mode("anime") : this.mode("waiting"),
          ay.$btcMute.removeClass("light")),
        this.sound.unmute(),
        av.xmlAction("unmute", aw))
      : (watchInfoEl.addClass("fadeIn"),
        watchInfoEl.$title.html(translateText("txt.replayTitle")),
        watchInfoEl.$name.html(translateText(value.qrtHZ)),
        hasVersionParam && watchInfoEl.$name.empty(),
        watchInfoEl.$dedi.empty(),
        saveBtnEl.find(".txt").html(translateText("bt.save")));
}
function initPlayer() {
  var legacyDecoderRef = legacyDecoder;
  var paramValue = isWatchMode
    ? null != selectedMix.xml
      ? selectedMix.xml
      : selectedMix.mix
    : soundEngine.getXML();
  player = new Player(paramValue);
  progressBar.maxLoop = player.getTotalLoop();
  progressBar.bonusList = player.getBonusList();
  TweenMax.delayedCall(0.4, function () {
    var capturedDecoderRef = legacyDecoderRef;
    progressBar.open("play", player.control);
    progressBar.onLoopsFinished = () => {
      stopMix();
    };
    progressBar.onLooping = () => {
      var stateRef = capturedDecoderRef;
      player.loop();
    };
    progressBar.start();
    player.start();
  });
  TweenMax.delayedCall(0.6, function () {
    hideLock();
  });
}
function stopMix(value) {
  if (!isStopping) {
    unbindSeekControls();
    toolsBtnEl.off();
    isReplay = false;
    progressBar.stop();
    progressBar.close();
    player.stop();
    if (isWatchMode) {
      hasMix && resetPlayback();
      quitToHome();
    } else {
      {
        resetPlayback();
        toolsBtnEl.bounce();
        toolsBtnEl.$svg.attr("xlink:href", "#ic-burger");
        watchInfoEl.removeClass("fadeIn");
        if (true === value) {
          spinnerLoader.reset();
          showSaveForm();
        } else showRecordComplete();
        TweenMax.delayedCall(0.4, resetReplayUI);
      }
    }
    bindToolBtn();
  }
}
function resetReplayUI() {
  showEl(bonusBoxEl, !isWatchMode);
  showEl(pictoBoxEl, !isWatchMode);
  showEl(loaderBoxEl, !isWatchMode);
  bodyEl.removeClass("mode-replay");
  pointerLockEl.removeClass("pointerlock");
}
function exitWatchMode() {
  var value = {
    lGZyg: "mode-watch",
  };
  resetReplayUI();
  isWatchMode = false;
  bodyEl.removeClass(value.lGZyg);
  toolsBtnEl.$svg.attr("xlink:href", "#ic-burger");
  watchInfoEl.removeClass();
  mixListPanel.show();
}
function openMix(value) {
  var _value = {
    PYbAv: "data-key",
    XXpnp: "data-date",
    OWuon: function (__unusedParam, exitParam) {
      return __unusedParam + exitParam;
    },
    RJizj: " islatest",
    eOpmV: "nbview",
    Unxoz: function (__unusedParam) {
      return __unusedParam();
    },
  };
  undefined !== value.type && value.stopPropagation();
  var paramValue,
    __value = undefined === value.type ? value : null,
    soundParam = isNil(__value);
  soundParam &&
    (__value = findMixByKey(
      (paramValue = $(value.currentTarget).parent().parent())
        .attr(_value.PYbAv)
        .replace("mix-", ""),
    ));
  if (isNil(__value))
    messagePopup.open(
      translateText("pop.notFoundText"),
      translateText("pop.notFoundTitle"),
      [translateText("bt.ok")],
    );
  else {
    isWatchMode = true;
    selectedMix = __value;
    watchInfoEl.$title.html(__value.title);
    watchInfoEl.$name.html(
      translateText("txt.createdBy").split("%{name}").join(__value.name),
    );
    watchInfoEl.$dedi.html(
      "" == __value.dedi
        ? ""
        : translateText("txt.dedicatedTo").split("%{name}").join(__value.dedi),
    );
    watchInfoEl.$date.html(formatDateTime(__value.datedb));
    watchInfoEl.$date.attr(_value.XXpnp, __value.datedb);
    watchInfoEl.find(".mixbanner").attr("class", "mixbanner");
    watchInfoEl.find(".stat").empty();
    if (soundParam) {
      var event = paramValue.find(".stat").html();
      watchInfoEl.find(".stat").html(event);
      var unusedParam = watchInfoEl.find(".dj .box-flag");
      __value.country
        ? unusedParam
            .find(".fflag")
            .removeClass()
            .addClass(
              _value.OWuon("fflag fflag-", __value.country.toUpperCase()),
            )
        : unusedParam.hide();
      var _unusedParam = "";
      _unusedParam += paramValue.hasClass("ismymix") ? " ismymix" : "";
      _unusedParam += paramValue.hasClass("isfavoris") ? " isfavoris" : "";
      _unusedParam += paramValue.hasClass("istop50") ? " istop50" : "";
      _unusedParam += paramValue.hasClass("islatest") ? _value.RJizj : "";
      _unusedParam += paramValue.hasClass("isprivate") ? " isprivate" : "";
      watchInfoEl.find(".mixbanner").addClass(_unusedParam);
      !paramValue.hasClass("ismymix") &&
        !selectedMix.mymix &&
        watchInfoEl.$dj.addClass("enabled") &&
        watchInfoEl.$dj.off().on(events.down, searchSelectedMix);
    } else
      watchInfoEl
        .find(".stat")
        .html(
          "\n\t\t\t\t<div class='boxstat liked'><div class='txt'>" +
            formatThousands(__value.nblike) +
            "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-like'></use></svg></div></div>\n\t\t\t\t<div class='boxstat viewed'><div class='txt'>" +
            formatThousands(__value.nbview) +
            "</div><div class='bck'><svg class='svg-box'><use xlink:href='#ic-eye'></use></svg></div></div>\n\t\t\t",
        );
    !selectedMix.mymix &&
      (likeBtnEl.removeClass("liked already disabled"),
      likeBtnEl.off().on(events.down, handleLikeClick),
      __value.liked && likeBtnEl.addClass("liked"),
      hasMix || saveStat(_value.eOpmV));
    startNewGame();
  }
}
function handleLikeClick(value) {
  var legacyDecoderRef = legacyDecoder,
    _value = {
      Qjvmp: "zngyq",
      RpTmF: "pop.noNetworkVotedText",
    };
  value.preventDefault();
  if (likeBtnEl.hasClass("disabled")) return false;
  if (isOnline) {
    likeBtnEl.addClass("disabled");
    spinnerLoader.add(likeBtnEl);
    TweenMax.delayedCall(0.5, function () {
      var _ctx = legacyDecoderRef;
      selectedMix.liked
        ? (!(function () {
            var capturedDecoderRef = _ctx;
            likeBtnEl.removeClass("liked");
            TweenMax.delayedCall(0.5, function () {
              var stateRef = capturedDecoderRef;
              likeBtnEl.removeClass("disabled");
            });
          })(),
          saveStat("nbunlike"))
        : "pxije" === _value.Qjvmp
          ? ((aC = aD.replaceAll(aE, aF)),
            (aG[aH] = aI),
            (aJ[aK].path = aL),
            (aM[aN].name = aO.name.replaceAll(aP, aQ)),
            delete aR[aS])
          : (!(function () {
              var capturedDecoderRef = _ctx;
              "sWlTO" !== "gMNWV"
                ? (likeBtnEl.addClass("liked"),
                  TweenMax.delayedCall(0.5, function () {
                    var stateRef = capturedDecoderRef;
                    "tUnXv" === "tUnXv"
                      ? likeBtnEl.removeClass("disabled")
                      : !aw &&
                        ((aH = ~aI.type.indexOf("touch") ? aJ : aK).on(
                          aL.up,
                          aM.touchEnd,
                        ),
                        (aN = aO()),
                        aP(aQ));
                  }))
                : (_value.addClass("unlock"), (this.unlock = true));
            })(),
            saveStat("nblike"));
    });
  } else
    messagePopup.open(
      translateText(_value.RpTmF),
      translateText("pop.noNetworkTitle"),
      [translateText("bt.ok")],
    );
}
function saveStat(value) {
  var legacyDecoderRef = legacyDecoder,
    _value = {
      QgRmY: function (__value, soundParam) {
        return __value(soundParam);
      },
      FEmPD: "pop.alreadyVotedText",
      eFYru: "popIn",
      aGfCj: "POST",
    },
    paramValue = getDeviceInfo();
  paramValue.mixid = selectedMix.id;
  paramValue.row = value;
  isOnline &&
    $.ajax({
      type: _value.aGfCj,
      url: baseUrl + "ph4/api.php?q=mix-save-stat",
      data: paramValue,
      dataType: "json",
      crossdomain: true,
      success: function (__value) {
        var capturedDecoderRef = legacyDecoderRef;
        executeAudio(__value);
        switch (__value.info) {
          case "view ok":
            selectedMix.viewed = true;
            break;
          case "like ok":
            selectedMix.liked = true;
            selectedMix.nblike++;
            break;
          case "unlike ok":
            delete selectedMix.liked;
            selectedMix.nblike--;
            selectedMix.nblike =
              selectedMix.nblike < 0 ? 0 : selectedMix.nblike;
            break;
          case "already liked":
            messagePopup.open(
              translateText(_value.FEmPD),
              translateText("pop.alreadyVotedTitle"),
              [translateText("bt.ok")],
            );
            likeBtnEl.addClass("already liked");
            selectedMix.liked = true;
        }
        ("nblike" == __value.row || "nbunlike" == __value.row) &&
          (spinnerLoader.reset(),
          (watchInfoEl.$like = watchInfoEl.find(".stat .liked")),
          watchInfoEl.$like
            .find(".bck")
            .addClass(_value.eFYru)
            .one(animEndEvt, function (soundParam) {
              var stateRef = capturedDecoderRef;
              $(soundParam.target).removeClass(_classname);
            }),
          watchInfoEl.$like
            .find(".txt")
            .text(formatThousands(selectedMix.nblike)),
          hasMix ||
            lineEl
              .find(".stat .liked .txt")
              .text(formatThousands(selectedMix.nblike)));
      },
      error: function (__value) {},
    });
}
var markLoopActive = false;
function bindSeekControls() {
  pointerLockEl[0].addEventListener(events.down, onPointerDown);
}
function onPointerDown(value) {
  var _value = {
    qZTti: function (soundParam, event) {
      return soundParam(event);
    },
  };
  value.preventDefault();
  if (!markLoopActive) {
    clearTimeout(markLoopTimer);
    pointerLockEl[0].removeEventListener(events.move, seek);
    pointerLockEl[0].addEventListener(events.move, seek);
    document.body.removeEventListener(events.up, onPointerUp);
    document.body.addEventListener(events.up, onPointerUp);
    progressBar.openBig();
    seek(value);
    stopAllPlayback();
  }
}
function onPointerUp(value) {
  value.preventDefault();
  clearTimeout(markLoopTimer);
  pointerLockEl[0].removeEventListener(events.move, seek);
  document.body.removeEventListener(events.up, onPointerUp);
  progressBar.openNormal();
  markLoopTimer = setTimeout(markLoop, 400);
}
function markLoop() {
  markLoopActive = true;
  resumeLoopCycle((marker = progressBar.cntLoop));
  setTimeout(function () {
    markLoopActive = false;
  }, 200);
}
function seek(value) {
  value = "targetTouches" in value ? value.targetTouches[0] : value;
  var _value = appEl[0].offsetLeft,
    paramValue = value.pageX - _value,
    __value = Math.floor(
      (progressBar.maxLoop * paramValue) /
        (document.body.clientWidth - 2 * _value),
    );
  __value =
    (__value = __value < 0 ? 0 : __value) > progressBar.maxLoop - 1
      ? progressBar.maxLoop - 1
      : __value;
  progressBar.seek(__value);
}
function unbindSeekControls() {
  watchInfoEl.$dj.off();
  watchInfoEl.$dj.removeClass("enabled");
  pointerLockEl[0].removeEventListener(events.down, onPointerDown);
  pointerLockEl[0].removeEventListener(events.move, seek);
  document.body.removeEventListener(events.up, onPointerUp);
  marker = 0;
  clearTimeout(markLoopTimer);
}
var Player = function (value) {
  var _legacyDecoder = legacyDecoder,
    _value = {
      cBUnL: function (___value, __paramValue, callback) {
        return ___value(__paramValue, callback);
      },
      SGsdG: "ueWQF",
      SgDdU: function (___value, __paramValue) {
        return ___value(__paramValue);
      },
      oWjYv: function (___value, __paramValue) {
        return ___value == __paramValue;
      },
      Wzpnb: function (___value, __paramValue) {
        return ___value(__paramValue);
      },
      bwnCr: function (___value, __paramValue) {
        return ___value === __paramValue;
      },
      zvVBQ: function (___value, __paramValue) {
        return ___value(__paramValue);
      },
    },
    paramValue,
    __value,
    soundParam,
    event,
    unusedParam,
    _unusedParam,
    __unusedParam,
    exitParam,
    error = this;
  this.control = true;
  this.reloop = false;
  this.waitForReloop = false;
  this.init = function () {
    var legacyDecoderRef = _legacyDecoder;
    {
      paramValue = $.parseXML(value);
      if ((__value = $(paramValue)).find("compo").length > 0) {
        event = true;
        var ___value = parseMixXML(value);
        paramValue = $.parseXML(___value);
        __value = $(paramValue);
      }
      soundParam = __value.find("mix");
      unusedParam =
        (!isBrowser || !hasMix) && "true" === soundParam.attr("control");
      _unusedParam = soundParam.children().length;
      __unusedParam = roundToDecimals(loopTime / 1000, 2);
      exitParam = 0;
      if (unusedParam) {
        var __paramValue = [];
        __value.find("user[type=bonus]").each(function () {
          var stateRef = legacyDecoderRef;
          __paramValue.push(parseInt($(this).attr("bonus")));
        });
        (__paramValue = unique(__paramValue)).length <=
        appConfig.bonusarray.length
          ? bindSeekControls()
          : (unusedParam = false);
      }
      this.control = unusedParam;
      this.reloop = false;
      this.waitForReloop = false;
    }
  };
  this.getTotalLoop = function () {
    return _unusedParam;
  };
  this.start = function () {
    var stateRef = _legacyDecoder;
    error.loop();
  };
  this.stop = function () {
    var stateRef = _legacyDecoder;
    "ueWQF" === _value.SGsdG
      ? (TweenMax.killTweensOf(error.appendPolo),
        TweenMax.killTweensOf(error.removePolo),
        TweenMax.killTweensOf(error.mutePolo),
        TweenMax.killTweensOf(error.unmutePolo),
        TweenMax.killTweensOf(error.launchBonus),
        TweenMax.killTweensOf(error.soloPolo),
        (this.control = false),
        (error.reloop = false),
        (error.waitForReloop = false))
      : (__value.preventDefault(), soundParam(event));
  };
  this.loop = function (___value) {
    var stateRef = _legacyDecoder,
      __paramValue = {
        utyJk: function (callback) {
          return callback();
        },
        pUzDh: function (callback, _error) {
          return callback === _error;
        },
        HZxAV: function (callback, _error) {
          return callback(_error);
        },
        sGNAM: "playing",
        DrBnt: function (callbackFn, _error) {
          return callbackFn(_error);
        },
      };
    isDefined(___value) && ((exitParam = ___value), (error.reloop = true));
    if (exitParam == _unusedParam) stopMix();
    else {
      {
        var loopEl = __value.find('loop[count="' + exitParam + '"]');
        if (0 === exitParam || error.reloop) {
          isBonusLoop = _value.oWjYv("true", loopEl.attr("boucleA"));
          var ____value = loopEl.find("stage"),
            _____value = 0;
          $(____value)
            .children()
            .each(function (_error) {
              var decoderRef = stateRef,
                ___unusedParam = {
                  IskIb: "https://www.",
                  MWFsL: function (________value) {
                    var uxRef = decoderRef;
                    return ________value();
                  },
                  yYOjS: "fluid",
                  aRIym: "bt.ok",
                },
                tagName = this.tagName;
              if ("polo" == tagName) {
                if (__paramValue.pUzDh("KIHIg", "KIHIg")) {
                  var elId = Number($(this).attr("id")),
                    pictoIndex = Number($(this).attr("picto")),
                    ______value = "true" == $(this).attr("mute"),
                    sliderEl =
                      -1 == elId
                        ? sliderControls[_error]
                        : sliderControls[elId],
                    pictoEl = pictos[pictoIndex],
                    poloDelay = error.reloop ? 0 : 0.03,
                    helpers = !!error.reloop;
                  error.appendPolo(
                    sliderEl,
                    pictoEl,
                    _____value * poloDelay,
                    helpers,
                  );
                  "false" == $(this).attr(__paramValue.sGNAM) &&
                    (sliderEl.waitOneLoop = true);
                  ______value && error.mutePolo(sliderEl);
                  _____value++;
                } else {
                  var dialogHtml =
                    "<div class='formline'><div class='selectarea'>" +
                    exitParam.replace(___unusedParam.IskIb, "") +
                    "</div></div>" +
                    (error?.["mymix"]
                      ? "" + _paramValue("pop.shareShareTop50")
                      : "");
                  ___value.open(
                    dialogHtml,
                    __paramValue("bt.link"),
                    [loopEl(___unusedParam.aRIym)],
                    [],
                    false,
                    false,
                    "dialog-clipboard",
                  );
                  ____value.$pop.addClass(___unusedParam.yYOjS);
                  _____value();
                  ___unusedParam.MWFsL(_unmutedItems);
                }
              }
              if (exitParam > 0 && "bonus" == tagName) {
                var poloId = Number($(this).attr("id")),
                  _isPlaying = "true" === $(this).attr("playing"),
                  isWaiting = "true" === $(this).attr("waiting"),
                  _______value = Number($(this).attr("cntBoucle"));
                isWaiting
                  ? TweenMax.delayedCall(0.1, error.launchBonus, [poloId])
                  : _isPlaying && error.launchBonus(poloId, _______value, true);
              }
            });
          if (event) {
            var _unmutedItems = unmutedItems();
            1 == _unmutedItems.length &&
              busyItems().length > 1 &&
              _unmutedItems[0].setSolo(true);
          }
          error.reloop = false;
        }
        var options = loopEl.find("action");
        $(options)
          .children()
          .each(function () {
            var stateRefCopy = stateRef;
            if ("user" == this.tagName) {
              var _error = $(this).attr("type"),
                ___unusedParam = roundToDecimals(
                  Number($(this).attr("when")),
                  2,
                );
              ___unusedParam =
                ___unusedParam > __unusedParam ? __unusedParam : ___unusedParam;
              if ("bonus" == _error) {
                var _bonusCount = Number($(this).attr("bonus"));
                _bonusCount = event ? _bonusCount - 1 : _bonusCount;
                ___unusedParam = 0 === ___unusedParam ? 0.1 : ___unusedParam;
                ___unusedParam =
                  audioLoading && ___unusedParam < 0.5
                    ? ___unusedParam + 0.5
                    : ___unusedParam;
                TweenMax.delayedCall(___unusedParam, error.launchBonus, [
                  _bonusCount,
                ]);
              } else {
                var sliderIndex = Number($(this).attr("polo")),
                  pictoIndex = Number($(this).attr("picto")),
                  ______value =
                    -1 == sliderIndex
                      ? {
                          fromFlash: true,
                        }
                      : sliderControls[sliderIndex],
                  pictoEl = pictos[pictoIndex];
                "append" == _error
                  ? TweenMax.delayedCall(___unusedParam, error.appendPolo, [
                      ______value,
                      pictoEl,
                    ])
                  : "remove" == _error
                    ? TweenMax.delayedCall(___unusedParam, error.removePolo, [
                        ______value,
                        pictoEl,
                      ])
                    : "mute" == _error
                      ? TweenMax.delayedCall(___unusedParam, error.mutePolo, [
                          ______value,
                          pictoEl,
                        ])
                      : "unmute" == _error &&
                        TweenMax.delayedCall(___unusedParam, error.unmutePolo, [
                          ______value,
                          pictoEl,
                        ]);
                event &&
                  "solo" == _error &&
                  TweenMax.delayedCall(___unusedParam, error.soloPolo, [
                    pictoEl,
                  ]);
              }
            }
          });
        exitParam++;
      }
    }
  };
  this.getBonusList = function () {
    var decoderRef = _legacyDecoder,
      ___value = [];
    return (
      $(__value)
        .find("bonus[playing='true']")
        .each(function () {
          var stateRef = decoderRef;
          ___value.push({
            id: parseInt($(this).attr("id")),
            loopIndex: parseInt($(this).parent().parent().attr("count")),
          });
        }),
      ___value
    );
  };
  this.appendPolo = function (___value, __paramValue, delay, ____value) {
    var stateRef = _legacyDecoder;
    true === ___value.fromFlash && (___value = idleItems()[0]);
    absorbPicto(___value, __paramValue, delay, ____value);
    refreshActiveList();
  };
  this.removePolo = function (___value, __paramValue) {
    var stateRef = _legacyDecoder;
    _value.bwnCr(true, ___value.fromFlash) && (___value = __paramValue.polo);
    ___value.getBusy() && pictoPress(___value);
  };
  this.mutePolo = function (___value, __paramValue) {
    var stateRef = _legacyDecoder;
    true === ___value.fromFlash && (___value = __paramValue.polo);
    ___value.getBusy() && (muteSound(___value), event && _paramValue());
  };
  this.unmutePolo = function (___value, __paramValue) {
    var stateRef = _legacyDecoder;
    true === ___value.fromFlash && (___value = __paramValue.polo);
    ___value.getBusy() && (unmuteSound(___value), event && _paramValue());
  };
  this.launchBonus = function (___value, __paramValue, launchTrack) {
    var stateRef = _legacyDecoder;
    isDefined(trackList[___value]) &&
      (launchTrack
        ? launchTrackVideo(___value, __paramValue)
        : trackList[___value].launchVideo());
  };
  this.soloPolo = function (___value) {
    var stateRef = _legacyDecoder;
    {
      if (event) {
        var __paramValue = ___value.polo;
        if (__paramValue.getBusy()) {
          if (__paramValue.getSolo()) {
            __paramValue.setSolo(false);
            rememberMuted();
          } else {
            for (
              var busyList = busyItems(),
                ____value = 0,
                _____value = busyList.length;
              ____value < _____value;
              ____value++
            )
              busyList[____value].setSolo(false);
            __paramValue.setSolo(true);
            syncSoloMute();
          }
        }
      }
    }
  };
  function _paramValue() {
    var stateRef = _legacyDecoder,
      ___value,
      __paramValue = busyItems(),
      tracks = unmutedItems();
    if (tracks.length > 1) {
      for (___value in __paramValue) __paramValue[___value].setSolo(false);
    } else {
      if (1 == __paramValue.length) __paramValue[0].setSolo(false);
      else {
        if (__paramValue.length > 1 && _value.oWjYv(1, tracks.length)) {
          for (___value in __paramValue) __paramValue[___value].setSolo(false);
          tracks[0].setSolo(true);
        }
      }
    }
  }
  isDefined(value) && this.init();
};
function parseMixXML(value) {
  var decoderRef = legacyDecoder,
    _value = {
      FgvdO: '" mute="',
      XQhlW: "boucle",
      hZFYo: '<mix version="flash">\n',
    },
    paramValue = $.parseXML(value),
    __value = $(paramValue).find("compo"),
    soundParam = "true" === __value.attr(_value.XQhlW),
    event = _value.hZFYo;
  return (
    __value.children().each(function (unusedParam) {
      var _decoderRef = decoderRef,
        _unusedParam = {
          eHeew: function (_paramValue, ___value) {
            return _paramValue === ___value;
          },
          ElHwW: function (_paramValue, ___value) {
            return _paramValue(___value);
          },
          KSoXz: function (_paramValue, ___value) {
            return _paramValue === ___value;
          },
          PNyUY: function (_paramValue, ___value) {
            return _paramValue != ___value;
          },
          FpCfc: function (_paramValue, ___value) {
            return _paramValue(___value);
          },
          CyRMd: _value.FgvdO,
          rtXBC: '" />\n',
          VjaIW: '" polo="-1" picto="',
        },
        __unusedParam =
          '\t<loop boucleA="' + soundParam + '" count="' + unusedParam + '">\n',
        exitParam = "\t\t<stage>\n",
        error = "\t\t<action>\n";
      $(this)
        .children()
        .each(function (_paramValue) {
          var stateRef = _decoderRef,
            ___value = $(this),
            __paramValue = ___value.find("polo"),
            typeAttr = ___value.attr("type"),
            ____value = __paramValue.attr("picto"),
            _____value = _unusedParam.eHeew("0", __paramValue.attr("vol")),
            hasLoops = __paramValue.attr("nbBoucle") > 0,
            options = ___value.find("moment").attr("seconde"),
            bonusValue = "";
          options = roundToDecimals(Number(options), 2).toString();
          bonusValue =
            (typeAttr =
              "mute" ===
                (typeAttr =
                  "mute" !==
                    (typeAttr =
                      "supprimer" ===
                      (typeAttr = _unusedParam.KSoXz("ajouter", typeAttr)
                        ? "append"
                        : typeAttr)
                        ? "remove"
                        : typeAttr) || _____value
                    ? typeAttr
                    : "mute") && _____value
                ? "unmute"
                : typeAttr).indexOf("bonus") > -1
              ? typeAttr.split("bonus").join("")
              : bonusValue;
          typeAttr = _unusedParam.PNyUY("", bonusValue) ? "bonus" : typeAttr;
          ____value = Number(____value.split("picto").join(""));
          if (2 == Number(versionIndex))
            switch (____value) {
              case 0:
                ____value = 5;
                break;
              case 1:
                ____value = 6;
                break;
              case 2:
                ____value = 7;
                break;
              case 3:
                ____value = 8;
                break;
              case 4:
                ____value = 9;
                break;
              case 5:
                ____value = 0;
                break;
              case 6:
                ____value = 1;
                break;
              case 7:
                ____value = 2;
                break;
              case 8:
                ____value = 3;
                break;
              case 9:
                ____value = 4;
            }
          if (0 == unusedParam && "0" === options)
            exitParam +=
              '\t\t\t<polo id="-1" picto="' +
              ____value +
              _unusedParam.CyRMd +
              _____value +
              '" playing="' +
              hasLoops +
              _unusedParam.rtXBC;
          else {
            {
              var _error =
                '\t\t\t<user type="' +
                typeAttr +
                _unusedParam.VjaIW +
                ____value +
                '" when="' +
                options +
                _unusedParam.rtXBC;
              error += _error =
                "bonus" === typeAttr
                  ? '\t\t\t<user type="' +
                    typeAttr +
                    '" bonus="' +
                    bonusValue +
                    '" when="' +
                    options +
                    '" />\n'
                  : _error;
            }
          }
        });
      __unusedParam +=
        (exitParam += "\t\t</stage>\n") + (error += "\t\t</action>\n");
      event += __unusedParam += "\t</loop>\n";
      soundParam = !soundParam;
    }),
    cleanText((event += "</mix>"))
  );
}
function parseSelectedMix() {
  var stateRef = legacyDecoder,
    value = {
      rxzfX: function (__paramValue, threshold) {
        return __paramValue > threshold;
      },
      OnqpI: "compo",
      qSMyE: "dAsAS",
    },
    _value = selectedMix.xml || selectedMix.mix,
    paramValue = $.parseXML(_value),
    __value = $(paramValue),
    soundParam = __value.find("mix"),
    event = false;
  value.rxzfX(__value.find(value.OnqpI).length, 0) &&
    ("UssQv" !== value.qSMyE
      ? ((event = true),
        (_value = parseMixXML(selectedMix.xml)),
        (selectedMix.xml = _value),
        (paramValue = $.parseXML(_value)),
        (soundParam = (__value = $(paramValue)).find("mix")))
      : _value.app.exitApp());
  var unusedParam = [],
    _unusedParam = [],
    __unusedParam = [];
  soundParam.children().each(function (index) {
    var decoderRef = stateRef;
    0 === index &&
      $(this)
        .find("stage")
        .each(function (____value) {
          $(this)
            .children()
            .each(function (_____value) {
              exitParam($(this));
            });
        });
    $(this)
      .find("action")
      .each(function (____value) {
        var stateRef = decoderRef;
        $(this)
          .children()
          .each(function (_____value) {
            exitParam($(this));
          });
      });
  });
  function exitParam(el) {
    var stateRef = stateRef;
    if ("bonus" === el.attr("type")) {
      var ____value = Number(el.attr("bonus"));
      listContains(
        _unusedParam,
        (____value = event ? ____value - 1 : ____value),
      ) || _unusedParam.push(____value);
    } else {
      var _____value = Number(el.attr("picto"));
      listContains(unusedParam, _____value) || unusedParam.push(_____value);
    }
  }
  unusedParam = unusedParam.sort(function (leftVal, ____value) {
    return leftVal - ____value;
  });
  _unusedParam = _unusedParam.sort(function (leftVal, ____value) {
    return leftVal - ____value;
  });
  var error,
    _paramValue,
    ___value = appConfig.animearray[unusedParam[0]];
  for (
    error = 0, _paramValue = appConfig.animearray.length;
    error < _paramValue;
    error++
  )
    listContains(unusedParam, error) ||
      (appConfig.animearray[error] = ___value);
  for (
    error = 0, _paramValue = _unusedParam.length;
    error < _paramValue;
    error++
  )
    __unusedParam.push(appConfig.bonusarray[_unusedParam[error]]);
}
var posX,
  posY,
  animStopped = false,
  anim = null;
function stubFalse() {
  return false;
}
function _stubFalse() {
  return false;
}
function stubFalse() {
  isDefined(anim) ? anim.terminate() : (animStopped = true);
}
function _stubFalse(value, _value) {
  var decoderRef = legacyDecoder,
    paramValue = {
      yyWrZ: function (factor, options) {
        return factor * options;
      },
      umyDB: function (leftVal, options) {
        return leftVal < options;
      },
      MNbWW: function (callback, options) {
        return callback(options);
      },
      LiojN: "#bt-save-file",
      IPjsi: function (addend, options) {
        return addend + options;
      },
    },
    __value = new AudioContext();
  animStopped = false;
  anim = null;
  var soundParam,
    event,
    unusedParam = $($.parseXML(value.xml)).find("mix"),
    _unusedParam = _value.find("#convert-loader-box"),
    __unusedParam = _unusedParam.find(".progress-bar"),
    exitParam = _value.find(paramValue.LiojN),
    error = _value.find(".spinner-box"),
    _paramValue = [],
    bonuses = [],
    ___value =
      "incredibox-v" +
      appConfig.version +
      "-" +
      slugify(value.title) +
      "-320kbps" +
      (value.online ? "-" + value.id : "") +
      "." +
      "mp3";
  ___value = useInlineAssets
    ? paramValue.IPjsi(
        "incredimod-" + slugify(appConfig.name) + "-" + slugify(value.title),
        "-320kbps",
      ) +
      (value.online ? "-" + value.id : "") +
      "." +
      "mp3"
    : ___value;
  var ____value = 0;
  for (____value = 0; ____value < animCount; ____value++)
    _paramValue.push([
      soundBank.sound[____value].sndA,
      soundBank.sound[____value].sndB,
    ]);
  for (____value = 0; ____value < bonusCount; ____value++)
    bonuses.push([
      soundBank.bonus[____value].snd,
      soundBank.bonus[____value].predrop,
    ]);
  !(function () {
    var decoderRef = decoderRef,
      whenUtil = {
        FgBeP: "when",
        vrsex: function (_____value, factor) {
          return paramValue.yyWrZ(_____value, factor);
        },
      },
      options,
      whenValue,
      _error = [],
      ___unusedParam = 0,
      bonusTriggered = false,
      inLoop = false;
    $(unusedParam).children().length;
    $(unusedParam)
      .children()
      .each(function (_____value) {
        var _decoderRef = decoderRef,
          helperOps = {
            dMFzn: function (______value, _______value) {
              return ______value > _______value;
            },
            XDyds: function (______value, _______value) {
              return ______value >= _______value;
            },
            FMXyJ: "TKshV",
            pjHVo: function (______value, _______value) {
              return ______value(_______value);
            },
          },
          isLoopA = "true" == $(this).attr("boucleA"),
          stageEls = $(this).find("stage"),
          helpers = $(this).find("action"),
          _items = [],
          valueIndex = isLoopA ? 0 : 1,
          bonusLoopAllowed = !appConfig.bonusloopA || isLoopA;
        bonusTriggered &&
          bonusLoopAllowed &&
          ((bonusTriggered = false),
          (inLoop = true),
          _error.push(bonuses[options][0]));
        inLoop &&
          ++___unusedParam > appConfig.bonusarray[options].loop &&
          ((___unusedParam = 0),
          (inLoop = false),
          (options = undefined),
          (whenValue = undefined));
        !inLoop &&
          (stageEls.children().each(function (______value) {
            var _legacyDecoder = _decoderRef;
            if ("polo" == this.tagName) {
              var _______value = Number($(this).attr("picto")),
                _isPlaying = "true" == $(this).attr("playing"),
                isMuted = "true" == $(this).attr("mute"),
                _events = [];
              if (_isPlaying) {
                var src = _paramValue[_______value][valueIndex];
                isMuted &&
                  _events.push({
                    when: 0,
                    type: "mute",
                  });
                helpers
                  .find("user[picto='" + _______value + "']")
                  .each(function (________value) {
                    var stateRef = _legacyDecoder,
                      type = $(this).attr("type"),
                      eventWhen = Number($(this).attr("when"));
                    "append" != type &&
                      _events.push({
                        when: eventWhen,
                        type: type,
                      });
                  });
                _events.length > 0 &&
                  (src = (function (________value, startMuted, __events) {
                    var localDecoder = _legacyDecoder;
                    for (
                      var numChannels = ________value.numberOfChannels,
                        duration = ________value.duration,
                        newBuffer = __value.createBuffer(
                          numChannels,
                          __value.sampleRate * duration,
                          __value.sampleRate,
                        ),
                        chanIdx = 0;
                      chanIdx < numChannels;
                      chanIdx++
                    ) {
                      for (
                        var destChannelData = newBuffer.getChannelData(chanIdx),
                          srcChannelData =
                            ________value.getChannelData(chanIdx),
                          sampleCount = srcChannelData.length,
                          matchIdx = 0,
                          _isMuted = startMuted,
                          originalMuted = _isMuted,
                          __items = [],
                          evIdx = 0;
                        evIdx < __events.length;
                        evIdx++
                      ) {
                        var eventTime = __events[evIdx].when,
                          samplePos = Math.round(
                            (eventTime * sampleCount) / duration,
                          );
                        __items.push([samplePos, __events[evIdx].type]);
                      }
                      for (
                        var handlingEvents = helperOps.dMFzn(__items.length, 0),
                          index = 0;
                        index < sampleCount;
                        index++
                      ) {
                        handlingEvents &&
                          helperOps.XDyds(index, __items[matchIdx][0]) &&
                          ((_isMuted =
                            "mute" == __items[matchIdx][1] ||
                            "remove" == __items[matchIdx][1]),
                          ++matchIdx >= __items.length &&
                            (helperOps.FMXyJ !== "qvenI"
                              ? ((handlingEvents = false),
                                Math.round((100 * index) / sampleCount) > 95 &&
                                  (_isMuted = originalMuted))
                              : (__unusedParam.$popup
                                  .find(".formzone .formline:visible input")
                                  .each(function (_________value) {
                                    var by = ____value(this);
                                    whenUtil.push({
                                      toFocus: by,
                                      onEnter: function () {
                                        by.focus();
                                        "text" == by[0].type &&
                                          by[0].setSelectionRange(
                                            by.val().length,
                                            by.val().length,
                                          );
                                      },
                                    });
                                  }),
                                "mp3".push({
                                  toFocus: (320).$popup.find(".bt-onofftext"),
                                }),
                                _paramValue.$popup
                                  .find(".bt")
                                  .each(function (_________value) {
                                    var stateRef = localDecoder;
                                    ____value.push({
                                      toFocus: whenUtil(this),
                                    });
                                  }))),
                          (originalMuted = _isMuted));
                        _isMuted
                          ? (destChannelData[index] = 0)
                          : (destChannelData[index] += srcChannelData[index]);
                      }
                    }
                    return newBuffer;
                  })(src, isMuted, _events));
                _items.push(src);
              }
            }
          }),
          helpers.find("user[type='bonus']").each(function (______value) {
            var stateRef = _decoderRef;
            bonusTriggered = true;
            options = Number($(this).attr("bonus"));
            whenValue = Number($(this).attr("when"));
          }),
          bonusTriggered &&
            (helpers.find("user[type='remove']").each(function (______value) {
              var stateDecoder = _decoderRef,
                _______value = Number($(this).attr("picto"));
              Number($(this).attr(whenUtil.FgBeP)) > whenValue &&
                (function (codeValue, codeArray) {
                  var stateRef = stateDecoder;
                  for (var idx = 0; idx < codeArray.length; idx++)
                    if (codeValue == codeArray[idx]) return true;
                  return false;
                })(_______value + 1, appConfig.bonusarray[options].code) &&
                ((bonusTriggered = false), (whenValue = undefined));
            }),
            (whenValue = 0)),
          bonusTriggered &&
            ((appConfig.bonusloopA && isLoopA) ||
              _items.push(bonuses[options][1])),
          _error.push(
            (function (______value) {
              var stateRef = _decoderRef;
              for (
                var _______value = ______value.length,
                  maxChannels = 0,
                  maxDuration = 0,
                  index = 0;
                index < _______value;
                index++
              ) {
                ______value[index].numberOfChannels > maxChannels &&
                  (maxChannels = ______value[index].numberOfChannels);
                ______value[index].duration > maxDuration &&
                  (maxDuration = ______value[index].duration);
              }
              for (
                var _mergedBuffer = __value.createBuffer(
                    maxChannels,
                    whenUtil.vrsex(__value.sampleRate, maxDuration - 0),
                    __value.sampleRate,
                  ),
                  ________value = 0;
                ________value < _______value;
                ________value++
              )
                for (
                  var chanIdx = 0;
                  chanIdx < ______value[________value].numberOfChannels;
                  chanIdx++
                )
                  for (
                    var channelSamples = _mergedBuffer.getChannelData(chanIdx),
                      srcChannelData =
                        ______value[________value].getChannelData(chanIdx),
                      _index = 0;
                    _index < srcChannelData.length;
                    _index++
                  )
                    channelSamples[_index] += srcChannelData[_index];
              return _mergedBuffer;
            })(_items),
          ));
      });
    if (!animStopped) {
      var mergedBuffer = (function (_____value) {
        for (
          var trackCount = _____value.length,
            channelList = [],
            totalDuration = 0,
            helpers = 0;
          helpers < trackCount;
          helpers++
        ) {
          channelList.push(_____value[helpers].numberOfChannels);
          totalDuration += _____value[helpers].duration;
        }
        totalDuration = Math.ceil(totalDuration);
        for (
          var minChannels = channelList.reduce(
              function (minSoFar, currentChannels) {
                return Math.min(minSoFar, currentChannels);
              },
            ),
            audioBuffer = __value.createBuffer(
              minChannels,
              paramValue.yyWrZ(__value.sampleRate, totalDuration),
              __value.sampleRate,
            ),
            channelIndex = 0;
          channelIndex < minChannels;
          channelIndex++
        )
          for (
            var ______value = audioBuffer.getChannelData(channelIndex),
              _______value = 0,
              bufferIdx = 0;
            paramValue.umyDB(bufferIdx, trackCount);
            bufferIdx++
          ) {
            var channelData =
              _____value[bufferIdx].getChannelData(channelIndex);
            ______value.set(channelData, _______value);
            _______value += channelData.length;
          }
        return audioBuffer;
      })(_error);
      !(function (_____value, clipThreshold) {
        {
          for (
            var channelCount = _____value.numberOfChannels, channelIdx = 0;
            channelIdx < channelCount;
            channelIdx++
          )
            for (
              var helpers = _____value.getChannelData(channelIdx),
                peakSample = 0,
                minSample = 0,
                index = 0,
                ______value = helpers.length;
              index < ______value;
              index++
            ) {
              helpers[index] > peakSample && (peakSample = helpers[index]);
              helpers[index] < minSample && (minSample = helpers[index]);
              helpers[index] > clipThreshold &&
                ((helpers[index] = clipThreshold), 0);
              helpers[index] < -clipThreshold &&
                ((helpers[index] = -clipThreshold), 0);
            }
        }
      })(mergedBuffer, 0.9);
      !(function (_____value) {
        var decoderHandle = decoderRef,
          helperOps = {
            nUlyC: "zFzQa",
            BqhmL: "hide",
            VusWn: function (leftValue, rightValue) {
              return leftValue < rightValue;
            },
          },
          numChannels = 0;
        anim = new Worker("js/libs/convert-worker.js");
        var helpers = {
          sampleR: _____value.sampleRate,
          numberC: _____value.numberOfChannels,
          leftData: _____value.getChannelData(0),
          rightData: _____value.getChannelData(1),
          lng: _____value.length,
          kbps: 320,
          typeToExport: "mp3",
        };
        anim.postMessage([helpers]);
        anim.onmessage = function (msgEvent) {
          var decoderHandleCopy = decoderHandle,
            msgData = msgEvent.data;
          if ("msg" == msgData.type) {
            numChannels++;
            var progressPercent = Math.floor((100 * numChannels) / 40);
            progressPercent =
              (progressPercent = helperOps.VusWn(progressPercent, 5)
                ? 5
                : progressPercent) > 100
                ? 100
                : progressPercent;
            __unusedParam.css({
              width: progressPercent + "%",
            });
          } else {
            anim.terminate();
            !(function (______value) {
              var decoderHandleDeep = decoderHandleCopy;
              soundParam = new Blob(______value, {
                type: "audio/mp3",
              });
              window.cordova && cordova.plugins && cordova.plugins.saveDialog
                ? (popupManager.$icon.trigger(events.down),
                  cordova.plugins.saveDialog
                    .saveFile(soundParam, ___value)
                    .then((_______value) => {})
                    .catch((_______value) => {
                      var stateRef = decoderHandleDeep;
                      "The dialog has been cancelled" != _______value &&
                        showError({
                          error: "file plugin failed",
                        });
                    }))
                : "zFzQa" !== helperOps.nUlyC
                  ? __value[soundParam].getSolo() && event++
                  : ((event = window.URL.createObjectURL(soundParam)),
                    _unusedParam.addClass(helperOps.BqhmL),
                    exitParam
                      .attr("href", event)
                      .attr("download", ___value)
                      .addClass("enabled"));
            })(msgData.val);
            anim = null;
            __value.close();
            __value = null;
          }
        };
      })(mergedBuffer);
      error.addClass("hide");
      _unusedParam.addClass("show");
    }
  })();
}
function noopStub() {}
function invokeCallback(value, _value, paramValue) {
  paramValue && paramValue();
}
function _noop() {}
function emitEvent(value, _value, paramValue) {}
function applySnowing() {
  appConfig && appConfig.custom && appConfig.custom.snowing && startSnowfall();
}
function startSnowfall() {
  var stateRef = legacyDecoder,
    value = {
      sGgAQ: function (event, unusedParam) {
        return event * unusedParam;
      },
      BqxHB: function (event, unusedParam) {
        return event + unusedParam;
      },
      SvlVK: "iJiFR",
    };
  const _value = document.createElement("canvas"),
    paramValue = _value.getContext("2d");
  _value.style.position = "fixed";
  _value.style.top = "0";
  _value.style.left = "0";
  _value.style.pointerEvents = "none";
  _value.width = window.innerWidth;
  _value.height = window.innerHeight;
  document.body.appendChild(_value);
  window.addEventListener("resize", () => {
    var stateRef = stateRef;
    _value.width = window.innerWidth;
    _value.height = window.innerHeight;
  });
  class ___value {
    constructor() {
      var stateRef = stateRef;
      this.radius = 3 * Math.random() + 1;
      this.x = Math.random() * _value.width;
      this.y = Math.random() * -_value.height;
      this.speed = value.sGgAQ(1, Math.random()) + 0.5;
      this.wind = 0.5 * Math.random() - 0.25;
      this.opacity = value.BqxHB(0.6 * Math.random(), 0.4);
    }
    ["update"]() {
      var stateRef = stateRef;
      {
        this.x += this.wind;
        this.y += this.speed;
        this.y - this.radius > _value.height &&
          (value.SvlVK === "UdTzx"
            ? (paramValue.$icon.off(), __value())
            : ((this.y = -this.radius),
              (this.x = Math.random() * _value.width)));
        this.x - this.radius > _value.width
          ? (this.x = -this.radius)
          : this.x + this.radius < 0 && (this.x = _value.width + this.radius);
      }
    }
    ["draw"]() {
      var stateRef = stateRef;
      paramValue.beginPath();
      paramValue.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
      paramValue.fillStyle = "rgba(255, 255, 255, " + this.opacity + ")";
      paramValue.fill();
    }
  }
  const soundParam = Array.from(
    {
      length: 100,
    },
    () => new __value(),
  );
  !(function event() {
    var legacyDecoderRef = stateRef;
    paramValue.clearRect(0, 0, _value.width, _value.height);
    soundParam.forEach((unusedParam) => {
      var stateRef = legacyDecoderRef;
      unusedParam.update();
      unusedParam.draw();
    });
    requestAnimationFrame(event);
  })();
}
